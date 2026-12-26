const fs = require('node:fs');
const path = require('node:path');
const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;

const catalog = JSON.parse(fs.readFileSync(path.join(__dirname,'../../catalog.json'),'utf8'));

test('all catalog entries have a static reference and generic build link',async({page})=>{
  await page.goto('/');
  await expect(page.locator('#catalog-cards [data-contract-id]')).toHaveCount(catalog.entries.length);
  for(const entry of catalog.entries){
    const card=page.locator('[data-contract-id="'+entry.id+'"]');
    await expect(card).toHaveCount(1);
    await expect(card.locator('a[href="'+entry.reference+'"]')).toHaveCount(1);
    await expect(card.locator('a[href="build/?id='+entry.id+'"]')).toHaveCount(1);
  }
});
for(const entry of catalog.entries){
  test(entry.id+' generic brief preserves complete DNA and every acceptance criterion',async({page,request})=>{
    const dna=await (await request.get('/'+entry.reference+'build-dna.json')).json();
    await page.goto('/build/?id='+entry.id);
    await expect(page.getByRole('button',{name:'Bauanleitung kopieren'})).toBeEnabled();
    await expect(page.locator('#contract-title')).toHaveText(dna.title);
    await expect(page.locator('#contract-status')).toContainText(dna.status);
    const text=await page.locator('#brief').inputValue();
    await expect(page.locator('html')).toHaveAttribute('lang','de');
    expect(text).toContain('# Umsetzung: ' + dna.title);
    expect(text).toContain(JSON.stringify(dna,null,2));
    await expect(page.locator('#review-checklist input')).toHaveCount(dna.acceptance.length);
    await expect(page.locator('#reference-link')).toHaveAttribute('href',new RegExp(entry.reference+'$'));
  });
}
test('form submission preserves unknown decisions and does not invent backend guarantees',async({page,context})=>{
  await context.grantPermissions(['clipboard-read','clipboard-write']);
  await page.goto('/build/?id=form-submission');
  await expect(page.locator('#copy-brief')).toBeEnabled();
  await page.getByLabel('Was sollen Menschen erreichen?').fill('Contact a support team');
  await page.getByLabel('Technik').selectOption('HTML, CSS und JavaScript');
  await page.locator('#contract-questions summary').click();
  await page.getByLabel('Aufgabenentscheidung: Welches Ziel das Absenden erfüllen soll.').fill('Send a message');
  const download=page.waitForEvent('download');
  await page.getByRole('button',{name:'JSON herunterladen'}).click();
  const file=await download;
  const data=JSON.parse(fs.readFileSync(await file.path(),'utf8'));
  expect(data.decisions.goal).toBe('Contact a support team');
  expect(data.decisions.answers.find(a=>a.question==='Welches Ziel das Absenden erfüllen soll.').answer).toBe('Send a message');
  expect(data.decisions.unresolved).toContain('Entscheidung zur Wiederholung: Kann der Server wiederholte Versuche erkennen oder deduplizieren?');
  expect(data.build_dna.id).toBe('form-submission');
  await page.getByRole('button',{name:'Prüfanleitung kopieren'}).click();
  await expect(page.locator('#review-status')).toContainText('Prüfanleitung kopiert');
  expect(await page.evaluate(()=>navigator.clipboard.readText())).toContain('Ungewisse Ergebnisse');
  await page.locator('#criterion-0').check();
  await page.getByLabel('Was möchtest du bauen?').selectOption('dialog');
  await expect(page.locator('#contract-title')).toHaveText('Dialog');
  await expect(page.locator('#goal')).toHaveValue('');
  await expect(page.locator('#criterion-0')).not.toBeChecked();
  const next=await page.locator('#brief').inputValue();
  expect(next).not.toContain('Send a message');
  expect(next).toContain('"id": "dialog"');
});
test('unknown, unavailable, or mismatched contracts cannot export',async({page})=>{
  await page.goto('/build/?id=not-an-id');
  await expect(page.locator('#load-status')).toContainText('Unbekannter Vertrag');
  await expect(page.locator('#copy-brief')).toBeDisabled();
  await page.route('**/blocks/product-card/build-dna.json',route=>route.fulfill({status:503,body:'unavailable'}));
  await page.getByLabel('Was möchtest du bauen?').selectOption('product-card');
  await expect(page.locator('#load-status')).toContainText('Vertrag nicht verfügbar');
  await expect(page.locator('#copy-brief')).toBeDisabled();
  await page.unroute('**/blocks/product-card/build-dna.json');
  await page.route('**/elements/interactive/dialog/build-dna.json',route=>route.fulfill({status:200,json:{format:'how-to-web-build-dna',version:'0.1',id:'evil'}}));
  await page.getByLabel('Was möchtest du bauen?').selectOption('dialog');
  await expect(page.locator('#load-status')).toContainText('Vertrag nicht verfügbar');
  await expect(page.locator('#copy-brief')).toBeDisabled();
});
test('generic brief reflows with expanded decision fields at 320 CSS px and passes automated Axe A/AA checks',async({page})=>{
  await page.setViewportSize({width:320,height:900});
  await page.goto('/build/?id=form-submission');
  await expect(page.locator('#copy-brief')).toBeEnabled();
  await page.locator('#contract-questions summary').click();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(321);
  const results=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();
  expect(results.violations,JSON.stringify(results.violations,null,2)).toEqual([]);
});

test('open calls export exact source texts and mark benchmark packs coordinator-only', async ({page,request}) => {
  await page.goto('/open-calls/');
  const button=page.getByRole('button',{name:'Download source pack HTW-003'});
  await expect(button).toBeEnabled();
  const promise=page.waitForEvent('download');
  await button.click();
  const downloaded=await promise;
  const packet=JSON.parse(fs.readFileSync(await downloaded.path(),'utf8'));
  expect(packet.coordinator_only).toBe(false);
  expect(packet.source_commit).toBeNull();
  const dna=packet.sources.find(source=>source.path==='blocks/product-card/build-dna.json');
  expect(dna.content).toBe(await (await request.get('/blocks/product-card/build-dna.json')).text());
  expect(dna.sha256).toMatch(/^[a-f0-9]{64}$/);
  expect(packet.sources.map(s=>s.path)).toContain('AGENTS.md');
  expect(packet.instruction).toContain('HTW-003');
  const benchmarkPromise=page.waitForEvent('download');
  await page.getByRole('button',{name:'Download source pack HTW-001'}).click();
  const benchmark=JSON.parse(fs.readFileSync(await (await benchmarkPromise).path(),'utf8'));
  expect(benchmark.coordinator_only).toBe(true);
  expect(benchmark.instruction).toContain('baseline must not see the canonical contract');
});
test('source pack fails closed on a missing file',async({page})=>{
  await page.route('**/docs/architecture/BUILD-DNA.md',route=>route.fulfill({status:503,body:'unavailable'}));
  await page.goto('/open-calls/');
  await page.getByRole('button',{name:'Download source pack HTW-003'}).click();
  await expect(page.locator('#task-status')).toContainText('No partial pack was exported');
  await expect(page.getByRole('button',{name:'Download source pack HTW-003'})).toBeEnabled();
});

test('source pack rejects rendered HTML for a raw Markdown source',async({page})=>{
  await page.route('**/docs/architecture/BUILD-DNA.md',route=>route.fulfill({
    status:200,contentType:'text/html',body:'<!doctype html><title>Rendered document, not raw source</title>'
  }));
  await page.goto('/open-calls/');
  await page.getByRole('button',{name:'Download source pack HTW-003'}).click();
  await expect(page.locator('#task-status')).toContainText('Expected raw source, received HTML');
  await expect(page.locator('#task-status')).toContainText('No partial pack was exported');
});
