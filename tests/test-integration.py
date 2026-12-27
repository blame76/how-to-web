"""Portable CLI integration checks; no network and no external dependencies."""
import hashlib
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

ROOT=Path(__file__).resolve().parents[1]
SCRIPT=ROOT/'integration/how-to-web.py'

def cli(*args,cwd=ROOT,library=ROOT):
    return subprocess.run([sys.executable,str(SCRIPT),'--library',str(library),*args],cwd=cwd,text=True,capture_output=True)

class Integration(unittest.TestCase):
    def test_keywords_and_explicit_reuse(self):
        for phrase,ident in [('Formular','form-submission'),('Kontaktformular','form-submission'),('Navigation','navbar'),('Produktkarte','product-card'),('Mega Menü','mega-menu'),('Suchvorschläge','combobox'),('Dialog','dialog'),('Karussell','carousel'),('SEO','page-metadata'),('Website Foundation','website-foundation')]:
            result=cli('resolve',phrase)
            self.assertEqual(result.returncode,0,result.stderr)
            data=json.loads(result.stdout)
            self.assertEqual([x['id'] for x in data['contracts']],[ident])
            self.assertTrue(all(c['status']=='NOT_TESTED' and c['evidence']==[] for c in data['contracts'][0]['checks']))
        result=cli('resolve','Formular','Navigation','Formulare')
        self.assertEqual([x['id'] for x in json.loads(result.stdout)['contracts']],['form-submission','navbar'])
        self.assertIn('form', [d['id'] for d in json.loads(result.stdout)['related_drafts']])
    def test_no_drafts_without_opt_in(self):
        for terms in [('id:form',),('textarea',),('Akkordeon',),('unbekannt',)]:
            result=cli('resolve',*terms)
            self.assertNotEqual(result.returncode,0)
            self.assertEqual(result.stdout,'')
        draft=json.loads(cli('resolve','id:form','--include-drafts').stdout)
        self.assertEqual(draft['contracts'][0]['maturity'],'draft')
    def test_profile_and_init_preserve_existing(self):
        with tempfile.TemporaryDirectory() as tmp:
            root=Path(tmp);(root/'AGENTS.md').write_text('# Eigene Regeln\n')
            dry=cli('init','--dry-run',cwd=root);self.assertEqual(dry.returncode,0,dry.stderr)
            self.assertFalse((root/'how-to-web.config.json').exists())
            self.assertEqual((root/'AGENTS.md').read_text(),'# Eigene Regeln\n')
            result=cli('init',cwd=root);self.assertEqual(result.returncode,0,result.stderr)
            old=(root/'AGENTS.md').read_bytes();self.assertTrue(old.startswith(b'# Eigene Regeln\n'))
            config=root/'how-to-web.config.json';data=json.loads(config.read_text());data['stack']='Vue';data['design_tokens']={'primary':'--primary'};config.write_text(json.dumps(data))
            second=cli('init',cwd=root);self.assertEqual(second.returncode,0,second.stderr)
            self.assertEqual((root/'AGENTS.md').read_bytes(),old);self.assertEqual(json.loads(config.read_text()),data)
            pack=json.loads(cli('resolve','Formular',cwd=root).stdout)
            self.assertEqual(pack['profile']['stack'],'Vue');self.assertEqual(pack['profile']['design_tokens'],{'primary':'--primary'})
            config.write_text('{}');self.assertNotEqual(cli('resolve','Formular',cwd=root).returncode,0)
    def test_hash_and_bad_document(self):
        idx=(ROOT/'agents/index.json').read_bytes();h=hashlib.sha256(idx).hexdigest()
        self.assertEqual(cli('--index-sha256',h,'resolve','Formular').returncode,0)
        self.assertNotEqual(cli('--index-sha256','0'*64,'resolve','Formular').returncode,0)
        with tempfile.TemporaryDirectory() as tmp:
            root=Path(tmp)
            for path in ('agents/index.json','integration/aliases.json','patterns/form-submission/build-dna.json'):
                dst=root/path;dst.parent.mkdir(parents=True,exist_ok=True);dst.write_bytes((ROOT/path).read_bytes())
            (root/'patterns/form-submission/build-dna.json').write_text('{}')
            result=cli('resolve','Formular',library=root)
            self.assertNotEqual(result.returncode,0);self.assertIn('Hashabweichung',result.stderr);self.assertFalse(result.stdout)
    def test_persistent_project_lifecycle(self):
        with tempfile.TemporaryDirectory() as tmp:
            root=Path(tmp); project=root/'project'; project.mkdir()
            lib=root/'library'; lib.mkdir()
            for path in ('agents/index.json','integration/aliases.json','patterns/form-submission/build-dna.json','elements/navigation/navbar/build-dna.json','contract-drafts/form.json'):
                dst=lib/path;dst.parent.mkdir(parents=True,exist_ok=True);dst.write_bytes((ROOT/path).read_bytes())
            self.assertEqual(cli('init',cwd=project).returncode,0)
            lock=project/'how-to-web.lock.json'
            dry=cli('pin','Formular','--dry-run',cwd=project,library=lib)
            self.assertEqual(dry.returncode,0,dry.stderr);self.assertFalse(lock.exists())
            pinned=cli('pin','Formular',cwd=project,library=lib)
            self.assertEqual(pinned.returncode,0,pinned.stderr)
            old=lock.read_bytes();data=json.loads(old)
            item=data['entries'][0]
            self.assertEqual(item['source_utf8'].encode(),(lib/'patterns/form-submission/build-dna.json').read_bytes())
            self.assertEqual(hashlib.sha256(item['source_utf8'].encode()).hexdigest(),item['entry']['sha256'])
            # New agent, nonexistent library: no remote/local library IO needed.
            verified=cli('verify',cwd=project,library=root/'missing')
            self.assertEqual(verified.returncode,0,verified.stderr)
            self.assertEqual(json.loads(verified.stdout)['status'],'INTEGRITY_OK')
            pack=cli('resolve','Kontaktformular',cwd=project,library=root/'missing')
            self.assertEqual(pack.returncode,0,pack.stderr)
            result=json.loads(pack.stdout)
            self.assertEqual(result['source_mode'],'pinned')
            self.assertEqual(result['contracts'][0]['sha256'],item['entry']['sha256'])
            self.assertTrue(all(c['status']=='NOT_TESTED' for c in result['contracts'][0]['checks']))
            self.assertNotEqual(cli('resolve','Navigation',cwd=project,library=lib).returncode,0)
            self.assertNotEqual(cli('pin','id:form',cwd=project,library=lib).returncode,0)
            # Add a new contract without changing the existing source snapshot.
            added=cli('pin','Navigation',cwd=project,library=lib)
            self.assertEqual(added.returncode,0,added.stderr)
            old=lock.read_bytes();data=json.loads(old)
            self.assertEqual(data['entries'][0],item)
            # Upstream changes cannot silently change the target project.
            dna_path=lib/'patterns/form-submission/build-dna.json'
            dna=json.loads(dna_path.read_bytes());dna['acceptance'].append('Neue Anforderung (Testfixture)')
            dna_path.write_text(json.dumps(dna),encoding='utf-8')
            index=lib/'agents/index.json';idx=json.loads(index.read_bytes())
            for e in idx['entries']:
                if e['id']=='form-submission':e['sha256']=hashlib.sha256(dna_path.read_bytes()).hexdigest()
            index.write_text(json.dumps(idx),encoding='utf-8')
            refused=cli('pin','Formular',cwd=project,library=lib)
            self.assertNotEqual(refused.returncode,0);self.assertEqual(lock.read_bytes(),old)
            still_old=json.loads(cli('resolve','Formular',cwd=project,library=lib).stdout)
            self.assertEqual(still_old['contracts'][0]['sha256'],item['entry']['sha256'])
            preview=cli('pin','Formular','--update','--dry-run',cwd=project,library=lib)
            self.assertEqual(preview.returncode,0,preview.stderr);self.assertEqual(lock.read_bytes(),old)
            update=cli('pin','Formular','--update',cwd=project,library=lib)
            self.assertEqual(update.returncode,0,update.stderr)
            refreshed=json.loads(lock.read_bytes())
            self.assertEqual(refreshed['entries'][1],data['entries'][1])
            self.assertNotEqual(refreshed['entries'][0]['entry']['sha256'],item['entry']['sha256'])
            self.assertEqual(cli('verify',cwd=project,library=root/'missing').returncode,0)
            refreshed['entries'][0]['source_utf8']+=' '
            lock.write_text(json.dumps(refreshed))
            for command in [('verify',),('resolve','Formular'),('pin','Navigation')]:
                bad=cli(*command,cwd=project,library=lib)
                self.assertNotEqual(bad.returncode,0);self.assertIn('Hashabweichung',bad.stderr)
    def test_upgrade_preserves_unmanaged_rules(self):
        with tempfile.TemporaryDirectory() as tmp:
            root=Path(tmp); rules=root/'AGENTS.md'
            rules.write_text('Eigene Regeln\n<!-- HOW-TO-WEB:START -->\nalt\n<!-- HOW-TO-WEB:END -->\nWeitere Regeln\n')
            old=rules.read_bytes()
            self.assertEqual(cli('init','--upgrade','--dry-run',cwd=root).returncode,0)
            self.assertEqual(rules.read_bytes(),old)
            self.assertEqual(cli('init',cwd=root).returncode,0)
            self.assertEqual(rules.read_bytes(),old)
            self.assertEqual(cli('init','--upgrade',cwd=root).returncode,0)
            self.assertTrue(rules.read_text().startswith('Eigene Regeln\n'))
            self.assertTrue(rules.read_text().endswith('\nWeitere Regeln\n'))
            self.assertIn('how-to-web.lock.json',rules.read_text())
    def test_draft_pin_requires_explicit_opt_in(self):
        with tempfile.TemporaryDirectory() as tmp:
            root=Path(tmp);lock=root/'how-to-web.lock.json'
            self.assertNotEqual(cli('pin','id:form',cwd=root).returncode,0)
            self.assertFalse(lock.exists())
            draft=cli('pin','id:form','--include-drafts',cwd=root)
            self.assertEqual(draft.returncode,0,draft.stderr)
            result=cli('resolve','id:form',cwd=root,library=root/'missing')
            self.assertEqual(result.returncode,0,result.stderr)
            self.assertEqual(json.loads(result.stdout)['contracts'][0]['maturity'],'draft')
if __name__=='__main__':unittest.main()
