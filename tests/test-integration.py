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
        for phrase,ident in [('Formular','form-submission'),('Kontaktformular','form-submission'),('Navigation','navbar'),('Produktkarte','product-card'),('Mega Menü','mega-menu'),('Suchvorschläge','combobox'),('Dialog','dialog'),('Karussell','carousel'),('SEO','page-metadata')]:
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
if __name__=='__main__':unittest.main()
