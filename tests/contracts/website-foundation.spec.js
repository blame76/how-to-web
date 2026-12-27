const {test,expect}=require('@playwright/test');
const AxeBuilder=require('@axe-core/playwright').default;
const fs=require('node:fs');
const path=require('node:path');
const dna=JSON.parse(fs.readFileSync(path.join(__dirname,'../../concerns/website-foundation/build-dna.json'),'utf8'));
const tags=['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa'];
const fixture='/concerns/website-foundation/examples/foundation-fixture.html';

test('foundation is discoverable, ready-for-review and has twelve individually mapped domains',async({page,request})=>{
  expect(dna.status).toBe('ready-for-review');
  expect(dna.foundation_domains).toHaveLength(12);
  expect(new Set(dna.foundation_domains.map(d=>d.id)).size).toBe(12);
  for(const [i,d] of dna.foundation_domains.entries()){
    expect(d.criterion).toBe('website-foundation:A'+String(i+1).padStart(2,'0'));
    expect(dna.acceptance[i]).toBe(d.review);
    expect(d.requirements.length).toBeGreaterThan(1);
  }
  await page.goto('/');
  await page.getByRole('link',{name:'Website Foundation',exact:true}).click();
  await expect(page.getByRole('heading',{level:1,name:'Website Foundation'})).toBeVisible();
  for(const d of dna.foundation_domains)await expect(page.locator('#'+d.id)).toContainText(d.review);
  const index=await (await request.get('/agents/index.json')).json();
  const entry=index.entries.find(e=>e.id===dna.id);
  expect(entry.status).toBe('ready-for-review');
  expect(entry.maturity).toBe('canonical');
  const start=await (await request.get('/integration/START.md')).text();
  expect(start).toContain('website-foundation');
  await page.getByRole('link',{name:'Unabhängiger Praxisversuch'}).click();
  await expect(page.getByText('Status: erster Praxisversuch dokumentiert.')).toBeVisible();
  await page.getByRole('link',{name:'Laborbericht 001 lesen'}).click();
  await expect(page.getByRole('heading',{level:1,name:'Vom ersten Prompt zur nächsten Version.'})).toBeVisible();
  await expect(page.getByRole('link',{name:'Live-Demo öffnen'})).toHaveAttribute('href','https://benjamin-lam.github.io/how-to-web-lab/');
  await expect(page.getByRole('link',{name:'Quellcode und Historie'})).toHaveAttribute('href','https://github.com/benjamin-lam/how-to-web-lab');
  await expect(page.getByRole('heading',{name:'So kannst du den Versuch selbst nachbauen'})).toBeVisible();
});
for(const p of ['/concerns/website-foundation/',fixture,'/benchmarks/field-test/','/benchmarks/field-test/report/']){
  test(p+' narrow reflow and automatic accessibility checks',async({page})=>{
    await page.setViewportSize({width:320,height:900});
    await page.goto(p);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(321);
    const result=await new AxeBuilder({page}).withTags(tags).analyze();
    expect(result.violations,JSON.stringify(result.violations)).toEqual([]);
  });
}
test('fixture has meaningful landmarks, working skip link, image text and explicit dimensions',async({page})=>{
  await page.goto(fixture);
  await expect(page.getByRole('banner')).toHaveCount(1);
  await expect(page.getByRole('main')).toHaveCount(1);
  await expect(page.getByRole('contentinfo')).toHaveCount(1);
  await expect(page.getByRole('navigation',{name:'Prüfseitennavigation'})).toHaveCount(1);
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link',{name:'Zum Hauptinhalt'})).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('main')).toBeFocused();
  const img=page.getByRole('img',{name:'Schematische Tasche als künstliche Testgrafik'});
  await expect(img).toHaveAttribute('width','240');
  await expect(img).toHaveAttribute('height','240');
  expect(await img.evaluate(el=>el.complete&&el.naturalWidth>0)).toBeTruthy();
  for(const width of [320,768,1280]){
    await page.setViewportSize({width,height:900});
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
  }
});
test('local form rejects empty input, restores focus, and never sends requests',async({page})=>{
  const writes=[];
  page.on('request',req=>{if(req.method()!=='GET')writes.push(req.url());});
  await page.goto(fixture);
  const url=page.url();
  const field=page.getByRole('textbox',{name:'Thema (Pflichtfeld)'});
  const btn=page.getByRole('button',{name:'Lokal prüfen'});
  await btn.click();
  await expect(field).toBeFocused();
  await expect(field).toHaveAttribute('aria-invalid','true');
  await expect(page.locator('#topic-error')).toContainText('Gib ein Testthema ein');
  await expect(page.getByRole('status')).toContainText('nicht abgeschlossen');
  await field.fill('Fiktiver Test');
  await btn.click();
  await expect(page.getByRole('status')).toContainText('Es wurde nichts versendet');
  await expect(field).toHaveValue('Fiktiver Test');
  await expect(field).not.toHaveAttribute('aria-invalid','true');
  expect(page.url()).toBe(url);
  expect(writes).toEqual([]);
});
test('fixture without JS exposes content and disables local form',async({browser})=>{
  const context=await browser.newContext({javaScriptEnabled:false,viewport:{width:320,height:900}});
  try{
    const page=await context.newPage();await page.goto(fixture);
    await expect(page.getByRole('heading',{name:'Prüfgrenzen'})).toBeVisible();
    await expect(page.getByRole('button',{name:'Lokal prüfen'})).toBeDisabled();
    await expect(page.getByText(/Die lokale Formularprobe benötigt JavaScript/)).toBeVisible();
  }finally{await context.close();}
});
