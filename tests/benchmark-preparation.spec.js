const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const crypto = require('node:crypto');
const { execFileSync } = require('node:child_process');
const { test, expect } = require('@playwright/test');

const repo = path.resolve(__dirname,'..');
const digest = value => crypto.createHash('sha256').update(value).digest('hex');
const scenarios = [
  ['HTW-001','HTML/CSS/JS','blocks/product-card/build-dna.json','product.json'],
  ['HTW-002','React','blocks/product-card/build-dna.json','product.json'],
  ['HTW-007','HTML/CSS/JS','patterns/form-submission/build-dna.json','contact-sandbox.json']
];
for (const [task,stack,contract,fixture] of scenarios) {
  test(task+' prepares isolated and identical inputs without executing an LLM',()=>{
    const scratch=fs.mkdtempSync(path.join(os.tmpdir(),'htw-benchmark-'));
    const output=path.join(scratch,'run');
    try{
      const source=execFileSync('git',['rev-parse','HEAD'],{cwd:repo,encoding:'utf8'}).trim();
      const cmdArgs=['bin/prepare-reconstruction','--task',task,'--stack',stack,'--run-id','ci-validation-only','--output',output,'--source-commit',source];
      execFileSync('python3',cmdArgs,{cwd:repo});
      const a=path.join(output,'baseline-input'),b=path.join(output,'contract-input');
      expect(fs.existsSync(path.join(a,'build-dna.json'))).toBe(false);
      expect(fs.readFileSync(path.join(b,'build-dna.json')).equals(fs.readFileSync(path.join(repo,contract)))).toBe(true);
      expect(fs.existsSync(path.join(a,'fixture',fixture))).toBe(true);
      for(const file of fs.readdirSync(path.join(a,'fixture'))){
        expect(fs.readFileSync(path.join(a,'fixture',file)).equals(fs.readFileSync(path.join(b,'fixture',file)))).toBe(true);
      }
      const baseline=fs.readFileSync(path.join(a,'PROMPT.md'));
      const augmented=fs.readFileSync(path.join(b,'PROMPT.md'),'utf8');
      expect(augmented.startsWith(baseline.toString())).toBe(true);
      const prep=JSON.parse(fs.readFileSync(path.join(output,'preparation.json'),'utf8'));
      const result=JSON.parse(fs.readFileSync(path.join(output,'results.template.json'),'utf8'));
      expect(prep.contract_sha256).toBe(digest(fs.readFileSync(path.join(repo,contract))));
      expect(result.source_commit).toBe(source);
      expect(result.conditions.baseline.prompt_sha256).toBe(digest(baseline));
      expect(result.human_review).toBe('PENDING');
      for(const condition of Object.values(result.conditions)){
        expect(condition.status).toBe('NOT_RUN');
        expect(condition.tests.every(t=>t.status==='NOT_TESTED')).toBe(true);
      }
      expect(()=>execFileSync('python3',cmdArgs,{cwd:repo,stdio:'pipe'})).toThrow();
    } finally { fs.rmSync(scratch,{recursive:true,force:true}); }
  });
}
