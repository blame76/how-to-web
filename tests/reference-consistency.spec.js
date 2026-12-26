// Adapted from the existing reference-consistency proposal in PR #14
// (a98a22b2f8b31fd67c83345b5997dd01f530695c).
const fs = require('node:fs');
const path = require('node:path');
const { test, expect } = require('@playwright/test');

const repositoryRoot = path.resolve(__dirname, '..');
const catalog = JSON.parse(fs.readFileSync(path.join(repositoryRoot,'catalog.json'),'utf8'));
const localMarkdownLinks = markdown => [...markdown.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)]
  .map(([, target]) => target.split(/[?#]/, 1)[0])
  .filter(target => target && !/^(?:https?:|mailto:|tel:)/i.test(target));

for (const entry of catalog.entries) {
  test(entry.id + ' has consistent local and published discovery targets', async ({page,request}) => {
    const directory = path.resolve(repositoryRoot,entry.reference);
    const dna = JSON.parse(fs.readFileSync(path.join(directory,'build-dna.json'),'utf8'));
    expect(dna.format).toBe('how-to-web-build-dna');
    expect(dna.id).toBe(entry.id);
    expect(dna.title).toBe(entry.title);
    expect(dna.purpose).toBeTruthy();
    expect(dna.reconstruction_priority).toEqual(expect.any(Array));
    expect(dna.adaptation_contract.must_preserve).toEqual(expect.any(Array));
    expect(dna.adaptation_contract.may_change).toEqual(expect.any(Array));
    expect(dna.agent_contract).toBeTruthy();
    expect(dna.acceptance.length).toBeGreaterThan(0);
    for (const [key,target] of Object.entries(dna.public)) {
      if (key === 'source_repository') continue;
      expect(fs.existsSync(path.resolve(directory,target)), entry.id + ' public.' + key).toBe(true);
    }
    for (const example of dna.examples) {
      for (const key of ['human','data']) {
        if (example[key] === undefined) continue;
        expect(fs.existsSync(path.resolve(directory,example[key])), entry.id + ' example ' + example.id + '.' + key).toBe(true);
      }
    }
    for (const filename of ['index.md','llms.txt']) {
      const markdown = fs.readFileSync(path.join(directory,filename),'utf8');
      for (const target of localMarkdownLinks(markdown)) {
        expect(fs.existsSync(path.resolve(directory,target)), entry.id + '/' + filename + ' -> ' + target).toBe(true);
      }
    }
    await page.goto('/' + entry.reference);
    const links = [
      ['link[rel~="alternate"][type="text/markdown"]', dna.public.markdown],
      ['link[rel~="describedby"]', dna.public.llms],
      ['link[rel~="alternate"][type="application/json"]', dna.public.build_dna]
    ];
    for (const [selector,target] of links) {
      const link = page.locator(selector);
      await expect(link).toHaveCount(1);
      await expect(link).toHaveAttribute('href',target);
      const response = await request.get(new URL(target,page.url()).toString());
      expect(response.ok(),entry.id+' discovery target '+target).toBe(true);
    }
  });
}
