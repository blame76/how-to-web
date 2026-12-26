const fs = require('node:fs');
const path = require('node:path');
const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;
const previews = JSON.parse(fs.readFileSync(path.join(__dirname,'../previews.json'),'utf8'));
const catalog = JSON.parse(fs.readFileSync(path.join(__dirname,'../catalog.json'),'utf8'));

test('library separates canonical references from illustrated drafts and searches both', async ({page})=>{
  await page.goto('/');
  await expect(page.locator('#catalog-cards [data-contract-id]')).toHaveCount(catalog.entries.length);
  await expect(page.locator('#preview-cards [data-preview-id]')).toHaveCount(previews.entries.length);
  for(const entry of previews.entries){
    await expect(page.locator('[data-preview-id="'+entry.id+'"] a')).toHaveAttribute('href',entry.reference);
    expect(catalog.entries.some(c=>c.id===entry.id)).toBe(false);
  }
  await page.getByLabel('Baustein suchen').fill('pricing');
  await expect(page.getByRole('heading',{name:'Preiskarte',exact:true})).toBeVisible();
  await expect(page.locator('#contract-group')).toBeHidden();
  await page.getByLabel('Baustein suchen').fill('nav');
  await expect(page.getByRole('heading',{name:'Orientierung ermöglichen',exact:true})).toBeVisible();
  await expect(page.getByRole('heading',{name:'Aufklappbare Seitenleiste',exact:true})).toBeVisible();
  await page.getByLabel('Baustein suchen').fill('');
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
    await expect(page.locator('html')).toHaveAttribute('lang','de');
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

test('all 120 study drafts occur in exactly ten browseable collections and search opens matching sections',async({page})=>{
  const expansion=previews.entries.filter(e=>e.draft_source);
  expect(expansion).toHaveLength(120);
  expect(new Set(expansion.map(e=>e.draft_source)).size).toBe(10);
  await page.goto('/');
  const topic=page.locator('#topic-forms');
  await expect(topic).not.toHaveAttribute('open','');
  await topic.locator('summary').click();
  await expect(topic.locator('[data-preview-id="datepicker"]')).toBeVisible();
  await topic.locator('summary').click();
  await page.getByLabel('Baustein suchen').fill('datepicker');
  await expect(topic.locator('[data-preview-id="datepicker"]')).toBeVisible();
  await expect(page.locator('#topic-layout')).toBeHidden();
  await page.getByLabel('Baustein suchen').fill('');
  await expect(topic).not.toHaveAttribute('open','');
  await page.goto('/#topic-forms');
  await expect(topic.locator('[data-preview-id="datepicker"]')).toBeVisible();
});

test('native form and local form submission do not send data',async({page})=>{
  await page.goto('/elements/forms/form/');
  const url=page.url();
  const form=page.locator('[data-demo-form]');
  await form.getByRole('button',{name:'Lokal prüfen'}).click();
  expect(await form.locator('input').evaluate(input=>input.validity.valueMissing)).toBe(true);
  await form.getByLabel('Thema (Pflichtfeld)').fill('Beispiel');
  await form.getByRole('button',{name:'Lokal prüfen'}).click();
  await expect(form.locator('[data-demo-status]')).toContainText('nichts versendet');
  expect(page.url()).toBe(url);
});

test('tab navigation supports arrow keys and updates panel and focus',async({page})=>{
  await page.goto('/elements/interactive/tabs/');
  const first=page.getByRole('tab',{name:'Übersicht'}), second=page.getByRole('tab',{name:'Details'});
  await first.focus();
  await page.keyboard.press('ArrowRight');
  await expect(second).toBeFocused();
  await expect(second).toHaveAttribute('aria-selected','true');
  await expect(first).toHaveAttribute('aria-selected','false');
  await expect(page.getByRole('tabpanel',{name:'Details'})).toBeVisible();
  await expect(page.getByRole('tabpanel',{name:'Übersicht'})).toHaveCount(0);
});

test('local sorting and accessible drag alternative update actual data state',async({page})=>{
  await page.goto('/elements/interactive/sortable-table/');
  await page.getByRole('button',{name:'Anzahl sortieren'}).click();
  await expect(page.locator('th[aria-sort]')).toHaveAttribute('aria-sort','descending');
  await expect(page.locator('tbody tr').first()).toContainText('12');
  await page.goto('/elements/interactive/drag-and-drop/');
  await page.getByRole('button',{name:'Reihenfolge tauschen'}).click();
  await expect(page.locator('[data-demo-sort] li').first()).toHaveText('Skizze');
});

test('local status controls, list expansion, pagination, popover and confirmation stay honest',async({page})=>{
  await page.goto('/elements/interactive/toggle-button/');
  const toggle=page.getByRole('button',{name:'Kompakte Ansicht'});
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-pressed','true');
  await expect(page.locator('[data-demo-status]')).toHaveText('An');
  await page.goto('/elements/interactive/load-more/');
  await page.getByRole('button',{name:'Weitere 2 anzeigen'}).click();
  await expect(page.locator('[data-demo-list] li')).toHaveCount(4);
  await expect(page.locator('[data-demo-status]')).toContainText('Ende');
  await page.goto('/elements/navigation/pagination/');
  await page.getByRole('button',{name:'2', exact:true}).click();
  await expect(page.locator('[data-demo-page]')).toContainText('Materialliste');
  await expect(page.getByRole('button',{name:'2', exact:true})).toHaveAttribute('aria-current','page');
  await page.goto('/elements/interactive/popover/');
  await page.getByRole('button',{name:'Zusatzinformationen'}).click();
  await expect(page.locator('#demo-popover')).toBeVisible();
  await page.getByRole('button',{name:'Schließen',exact:true}).click();
  await expect(page.locator('#demo-popover')).toBeHidden();
  await page.goto('/elements/interactive/confirm-dialog/');
  const trigger=page.getByRole('button',{name:'Entwurf verwerfen (Demo)'});
  await trigger.click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
  await expect(page.locator('[data-demo-status]')).toContainText('abgebrochen');
});

test('native controls stay usable without JavaScript',async({browser})=>{
  const context=await browser.newContext({javaScriptEnabled:false,viewport:{width:320,height:900}});
  const page=await context.newPage();
  await page.goto('/elements/forms/checkbox/');
  const choice=page.getByRole('checkbox',{name:'CSV'});
  await choice.check();
  await expect(choice).toBeChecked();
  await page.goto('/elements/interactive/disclosure/');
  await page.getByText('Materialdetails anzeigen',{exact:true}).click();
  await expect(page.getByText('Fiktives Produkt: Baumwolle.',{exact:false})).toBeVisible();
  await page.goto('/');
  await page.locator('#topic-forms summary').click();
  await expect(page.locator('[data-preview-id="datepicker"]')).toBeVisible();
  await context.close();
});

test('all expansion drafts expose local Markdown, agent index and actual example mode',async({request})=>{
  for (const entry of previews.entries.filter(e=>e.draft_source)) {
    const md=await request.get('/'+entry.reference+entry.markdown);
    expect(md.ok()).toBeTruthy();
    expect(await md.text()).toContain('keinen eigenen freigegebenen Build-DNA-Vertrag');
    const llms=await request.get('/'+entry.reference+entry.llms);
    expect(llms.ok()).toBeTruthy();
    const manifest=await (await request.get('/'+entry.reference+'examples/variants.json')).json();
    expect(manifest.variants[0].mode).toBe(entry.example_mode);
  }
});

test('scrollable code sample is named and keyboard focusable at 320px',async({page})=>{
  await page.setViewportSize({width:320,height:900});
  await page.goto('/elements/text/code/');
  const region=page.getByRole('region',{name:'Scrollbares Codebeispiel'});
  await expect(region).toHaveAttribute('tabindex','0');
  await region.focus();
  await expect(region).toBeFocused();
  expect(await region.evaluate(el=>el.scrollWidth>el.clientWidth)).toBe(true);
});
