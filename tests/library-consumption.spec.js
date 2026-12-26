const fs = require('node:fs');
const path = require('node:path');
const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;
const previews = JSON.parse(fs.readFileSync(path.join(__dirname,'../previews.json'),'utf8'));
const catalog = JSON.parse(fs.readFileSync(path.join(__dirname,'../catalog.json'),'utf8'));

test('library separates eight canonical references from fourteen illustrated drafts and searches both', async ({page})=>{
  await page.goto('/');
  await expect(page.locator('#catalog-cards [data-contract-id]')).toHaveCount(catalog.entries.length);
  await expect(page.locator('#preview-cards [data-preview-id]')).toHaveCount(previews.entries.length);
  for(const entry of previews.entries){
    await expect(page.locator('[data-preview-id="'+entry.id+'"] a')).toHaveAttribute('href',entry.reference);
    expect(catalog.entries.some(c=>c.id===entry.id)).toBe(false);
  }
  await page.getByLabel('Find a building block').fill('pricing');
  await expect(page.getByRole('heading',{name:'Pricing Card',exact:true})).toBeVisible();
  await expect(page.locator('#contract-group')).toBeHidden();
  await page.getByLabel('Find a building block').fill('nav');
  await expect(page.getByRole('heading',{name:'Help people navigate',exact:true})).toBeVisible();
  await expect(page.getByRole('heading',{name:'Drawer / Off-Canvas',exact:true})).toBeVisible();
  await page.getByLabel('Find a building block').fill('');
  await expect(page.locator('#previews')).toBeVisible();
  await expect(page.locator('#contract-group')).toBeVisible();
});

test('public consumer navigation does not promote participation; legacy route still works and is noindex', async ({page})=>{
  for(const route of ['/','/build/?id=product-card','/build/product-card/']){
    await page.goto(route);
    await expect(page.locator('a[href*="open-calls/"]')).toHaveCount(0);
  }
  await page.goto('/open-calls/');
  await expect(page.locator('meta[name=robots]')).toHaveAttribute('content','noindex,follow');
  await expect(page.locator('#task-list article')).toHaveCount(7);
});

for (const entry of previews.entries) {
  test(entry.id+' illustrative page is usable and honestly distinguishes the draft from Build DNA at 320px',async({page,request})=>{
    await page.setViewportSize({width:320,height:900});
    await page.goto('/'+entry.reference);
    await expect(page.getByRole('heading',{level:1})).toHaveText(entry.title);
    await expect(page.locator('[data-illustrative-example]')).toBeVisible();
    await expect(page.locator('#draft-prompt')).toHaveValue(/kein(?:en)? eigenen freigegebenen Build-DNA-Vertrag/);
    await expect(page.locator('link[type="application/json"][href*="build-dna.json"]')).toHaveCount(0);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(321);
    const variants=await (await request.get('/'+entry.reference+'examples/variants.json')).json();
    expect(variants.variants.filter(v=>v.example!==null).map(v=>v.id)).toEqual([entry.variant]);
    expect(variants.status).toBe('illustrative-preview');
    const results=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();
    expect(results.violations,JSON.stringify(results.violations,null,2)).toEqual([]);
  });
}

for(const [id,buttonName] of [['modal','Beispieldialog öffnen'],['lightbox','Bild vergrößern']]){
  test(id+' native illustration opens, closes on Escape and returns focus', async ({page})=>{
    const entry=previews.entries.find(e=>e.id===id);
    await page.goto('/'+entry.reference);
    const trigger=page.getByRole('button',{name:buttonName});
    await trigger.click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await expect(trigger).toBeFocused();
  });
}

test('draft instruction can be copied without claiming to be a contract',async({page,context})=>{
  await context.grantPermissions(['clipboard-read','clipboard-write']);
  await page.goto('/blocks/card/');
  await page.getByRole('button',{name:'Bauanregung kopieren'}).click();
  await expect(page.locator('#copy-status')).toContainText('Bauanregung kopiert');
  const content=await page.evaluate(()=>navigator.clipboard.readText());
  expect(content).toContain('kein');
  expect(content).toContain('Bauanregung (Entwurf)');
});
