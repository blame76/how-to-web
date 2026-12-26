#!/usr/bin/env python3
"""Portable, standard-library HOW-TO-WEB resolver. No installation or provider account."""
import argparse
import hashlib
import json
from pathlib import Path
import re
import sys
import unicodedata
from urllib.request import build_opener, HTTPRedirectHandler, Request

BASE = 'https://blame76.github.io/how-to-web/'
FORMAT = 'how-to-web-project-profile'
PATH = re.compile(r'(?:(?:blocks|elements|patterns|concerns)/(?:[a-z0-9-]+/)+build-dna\.json|contract-drafts/[a-z0-9-]+\.json)\Z')
HEX = re.compile(r'[0-9a-f]{64}\Z')
MAX_BYTES = 2_000_000

class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):
        return None

def read_source(library, path):
    if library:
        root = library.resolve()
        dest = (root / path).resolve()
        if not dest.is_relative_to(root):
            raise ValueError('Pfad verlässt die Bibliothek.')
        raw = dest.read_bytes()
    else:
        with build_opener(NoRedirect()).open(Request(BASE + path, headers={'User-Agent':'how-to-web-resolver/0.1','Accept':'application/json'}), timeout=15) as result:
            raw = result.read(MAX_BYTES + 1)
    if len(raw) > MAX_BYTES:
        raise ValueError('Dokument überschreitet die Abrufgrenze.')
    return raw

def digest(raw):
    return hashlib.sha256(raw).hexdigest()

def norm(s):
    return ' '.join(unicodedata.normalize('NFKC', s).casefold().replace('-', ' ').split())

def profile(path):
    if not path:
        return None
    data = json.loads(path.read_text(encoding='utf-8'))
    limits = {'project':120,'goal':4000,'stack':1000,'decisions':4000}
    expected = {'format','version','design_tokens','constraints',*limits}
    if not isinstance(data, dict) or set(data)!=expected or data['format']!=FORMAT or data['version']!='0.1':
        raise ValueError('Ungültiges Projektprofil (Format, Version oder Felder).')
    if not all(isinstance(data[k],str) and len(data[k])<=v for k,v in limits.items()):
        raise ValueError('Ungültige Textfelder im Projektprofil.')
    tokens, constraints = data['design_tokens'],data['constraints']
    if not isinstance(tokens,dict) or len(tokens)>100 or not all(isinstance(v,str) and len(v)<=500 for v in tokens.values()):
        raise ValueError('Gestaltungsvariablen müssen ein Objekt mit Textwerten sein.')
    if not isinstance(constraints,list) or len(constraints)>100 or not all(isinstance(v,str) and len(v)<=500 for v in constraints):
        raise ValueError('Projektregeln müssen eine Textliste sein.')
    return data

def validated_index(value):
    if value.get('format')!='how-to-web-agent-index' or value.get('version')!='0.1' or value.get('base')!='../':
        raise ValueError('Unbekannter Vertragsindex.')
    entries={}
    for e in value['entries']:
        i=e['id']
        if i in entries or not PATH.fullmatch(e['contract']) or not HEX.fullmatch(e['sha256']):
            raise ValueError('Ungültiger Indexeintrag: '+i)
        if e['maturity'] not in ('canonical','draft') or (e['status']=='draft')!=(e['maturity']=='draft'):
            raise ValueError('Widersprüchliche Vertragsreife: '+i)
        if (e['maturity']=='draft')!=e['contract'].startswith('contract-drafts/'):
            raise ValueError('Widersprüchlicher Vertragspfad: '+i)
        entries[i]=e
    return entries

def alias_map(value, entries):
    if value.get('format')!='how-to-web-concept-aliases' or value.get('version')!='0.1':
        raise ValueError('Unbekannter Begriffsindex.')
    out={}
    for concept in value['concepts']:
        for term in concept['terms']:
            n=norm(term)
            if n in out or not n: raise ValueError('Doppelter Begriff: '+term)
            out[n]=concept
        for ident in concept['contracts']:
            if ident not in entries or entries[ident]['maturity']!='canonical': raise ValueError('Ungültiges kanonisches Begriffsziel: '+ident)
        for ident in concept['related_drafts']:
            if ident not in entries or entries[ident]['maturity']!='draft': raise ValueError('Ungültiger Entwurfshinweis: '+ident)
    return out

def resolve(terms, entries, aliases, allow):
    chosen=[]; related=[]; matches=[]
    for term in terms:
        n=norm(term)
        if term.startswith('id:'):
            targets=[term[3:]]
        elif n in aliases:
            targets=aliases[n]['contracts']
            related.extend(aliases[n]['related_drafts'])
        elif term in entries:
            targets=[term]
        else:
            targets=[i for i,e in entries.items() if norm(e['title'])==n]
            if len(targets)!=1:
                suggestions=[i for i,e in entries.items() if n and n in norm(' '.join([i,e['title'],e['intent'],*e['keywords']]))]
                raise ValueError('Begriff nicht eindeutig: '+term+'. Mögliche IDs: '+(', '.join(suggestions[:15]) or 'keine')+'. Nutze id:BAUSTEIN oder kläre die Auswahl.')
        for ident in targets:
            if ident not in entries: raise ValueError('Unbekannte ID: '+ident)
            if entries[ident]['maturity']=='draft' and not allow:
                raise ValueError('Entwurf '+ident+' ist nicht freigegeben. Nur nach Zustimmung --include-drafts nutzen.')
        chosen.extend(targets)
        matches.append({'term':term,'ids':targets})
    return list(dict.fromkeys(chosen)),[i for i in dict.fromkeys(related) if i not in chosen],matches

def main():
    parser=argparse.ArgumentParser(description='HOW-TO-WEB: Fachbegriffe in vollständige Verträge übersetzen.')
    parser.add_argument('--library',type=Path,help='Lokaler Bibliotheksordner statt HTTPS; ermöglicht Offline-Betrieb.')
    parser.add_argument('--profile',type=Path,help='Projektprofil; Standard: how-to-web.config.json im Arbeitsordner, falls vorhanden.')
    parser.add_argument('--index-sha256',help='Optional: erwarteter SHA-256 des Vertragsindex; bei Abweichung abbrechen.')
    sub=parser.add_subparsers(dest='command',required=True)
    res=sub.add_parser('resolve',help='Begriffe auflösen und vollständige Verträge als JSON ausgeben.')
    res.add_argument('terms',nargs='+')
    res.add_argument('--include-drafts',action='store_true',help='Nur nach ausdrücklicher Zustimmung Entwürfe direkt abrufen.')
    init=sub.add_parser('init',help='Projektregel ergänzen und fehlendes Profil anlegen; keine Dateien überschreiben.')
    init.add_argument('--dry-run',action='store_true',help='Nur anzeigen, welche Dateien geändert würden.')
    args=parser.parse_args()
    try:
        if args.command=='init':
            marker='<!-- HOW-TO-WEB:START -->'
            end='<!-- HOW-TO-WEB:END -->'
            agents=Path('AGENTS.md')
            config=Path('how-to-web.config.json')
            for dest in (agents,config):
                if dest.is_symlink() or (dest.exists() and not dest.is_file()): raise ValueError('Kein regulärer Dateipfad: '+str(dest))
            old=agents.read_text(encoding='utf-8') if agents.exists() else ''
            if old.count(marker)!=old.count(end) or old.count(marker)>1: raise ValueError('Vorhandener HOW-TO-WEB-Block ist uneindeutig.')
            snippet=read_source(args.library,'integration/AGENTS.snippet.md').decode('utf-8')
            new_profile=read_source(args.library,'integration/how-to-web.config.example.json')
            if not config.exists():
                if not args.dry_run:
                    with config.open('xb') as f: f.write(new_profile)
                print('Projektprofil '+('würde erstellt' if args.dry_run else 'erstellt')+'.')
            else: print('Vorhandenes Projektprofil bleibt unverändert.')
            if marker not in old:
                if not args.dry_run:
                    with agents.open('a',encoding='utf-8') as f: f.write(('\n\n' if old else '')+marker+'\n'+snippet.rstrip()+'\n'+end+'\n')
                print('AGENTS.md '+('würde ergänzt' if args.dry_run else 'ergänzt')+'.')
            else: print('HOW-TO-WEB-Regel bereits vorhanden; unverändert.')
            return 0
        index_raw=read_source(args.library,'agents/index.json')
        if args.index_sha256 and digest(index_raw)!=args.index_sha256: raise ValueError('Vertragsindex stimmt nicht mit dem erwarteten Hash überein.')
        entries=validated_index(json.loads(index_raw))
        alias_raw=read_source(args.library,'integration/aliases.json')
        aliases=alias_map(json.loads(alias_raw),entries)
        path=args.profile or (Path('how-to-web.config.json') if Path('how-to-web.config.json').is_file() else None)
        context=profile(path)
        chosen, related, matches=resolve(args.terms,entries,aliases,args.include_drafts)
        contracts=[]
        for ident in chosen:
            e=entries[ident]
            raw=read_source(args.library,e['contract'])
            if digest(raw)!=e['sha256']: raise ValueError('Hashabweichung: '+ident)
            dna=json.loads(raw)
            if dna['format']!='how-to-web-build-dna' or dna['id']!=ident or dna['version']!='0.1' or dna['status']!=e['status']:
                raise ValueError('Vertragsidentität stimmt nicht: '+ident)
            if not isinstance(dna['acceptance'],list) or not dna['acceptance'] or not all(isinstance(c,str) for c in dna['acceptance']):
                raise ValueError('Abnahmekriterien fehlen: '+ident)
            checks=[{'id':f'{ident}:A{n:02d}','criterion':criterion,'status':'NOT_TESTED','evidence':[]} for n,criterion in enumerate(dna['acceptance'],1)]
            contracts.append({'id':ident,'maturity':e['maturity'],'status':e['status'],'source':BASE+e['contract'],'sha256':e['sha256'],'build_dna':dna,'checks':checks})
        data={'format':'how-to-web-resolved-project','version':'0.1','source_mode':'local' if args.library else 'https','index_sha256':digest(index_raw),'aliases_sha256':digest(alias_raw),'profile':context,'matches':matches,'contracts':contracts,'related_drafts': [{'id':i,'title':entries[i]['title'],'maturity':'draft'} for i in related],
              'guidance':'Projektprofil und Verträge zusammen nutzen. Entwürfe sind keine freigegebenen Verträge; ready-for-review erfordert zusätzliche Prüfung. Alle Prüfkriterien beginnen ungeprüft. Keine Prüfergebnisse erfinden; manuelle Prüfungen dokumentieren.'}
        print(json.dumps(data,ensure_ascii=False,indent=2))
    except (OSError,ValueError,TypeError,KeyError,AttributeError) as err:
        print('HOW-TO-WEB: '+str(err),file=sys.stderr)
        return 2
    return 0
if __name__=='__main__': sys.exit(main())
