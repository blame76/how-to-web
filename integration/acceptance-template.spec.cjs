/**
 * Kopiere diese Vorlage in das Testverzeichnis des Zielprojekts.
 * Konfiguration über HTW_TEST_CONFIG; benötigt @playwright/test und @axe-core/playwright.
 * Nur tatsächlich definierte Szenarien werden ausgeführt. Kein vollständiger Konformitätsnachweis.
 */
const fs = require('node:fs');
const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;
const location = process.env.HTW_TEST_CONFIG;
if (!location) throw new Error('HTW_TEST_CONFIG muss auf die eigene Prüfkonfiguration zeigen.');
const config = JSON.parse(fs.readFileSync(location,'utf8'));
if (config.format !== 'how-to-web-target-test' || config.version !== '0.1' || typeof config.url !== 'string' || typeof config.root !== 'string' || !Array.isArray(config.scenarios) || !config.scenarios.length) throw new Error('Ungültige oder leere Prüfkonfiguration.');
const url = new URL(config.url);
if (!['http:','https:'].includes(url.protocol)) throw new Error('HTTP(S)-Testziel erforderlich.');
test.beforeEach(async({page})=>{
  await page.goto(url.href);
  await expect(page.locator(config.root)).toBeVisible();
});
test('Schmale Ansicht: kein unbeabsichtigter Seitenüberlauf',async({page})=>{
  await page.setViewportSize({width:320,height:900});
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(321);
});
test('Automatisch erkennbare Barrierefreiheitsverstöße (keine WCAG-Zertifizierung)',async({page})=>{
  const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();
  expect(result.violations,JSON.stringify(result.violations)).toEqual([]);
});
const supported=new Set(['click','press','fill','select','focus','visible','hidden','text','attribute','focused','value']);
for(const scenario of config.scenarios){
  if(typeof scenario.id!=='string'||!scenario.id.trim()||typeof scenario.criterion!=='string'||!scenario.criterion.trim()||!Array.isArray(scenario.steps)||!scenario.steps.some(s=>['visible','hidden','text','attribute','focused','value'].includes(s.op)))throw new Error('Szenario braucht ID, Kriterium und mindestens eine echte Prüfung.');
  test(scenario.id+' – '+scenario.criterion,async({page})=>{
    for(const step of scenario.steps){
      if(!supported.has(step.op)||typeof step.selector!=='string'||!step.selector.trim())throw new Error('Unbekannter oder unvollständiger Prüfschritt.');
      const target=page.locator(step.selector);
      switch(step.op){
        case 'click':await target.click();break;
        case 'press':await target.press(step.value);break;
        case 'fill':await target.fill(step.value);break;
        case 'select':await target.selectOption(step.value);break;
        case 'focus':await target.focus();break;
        case 'visible':await expect(target).toBeVisible();break;
        case 'hidden':await expect(target).toBeHidden();break;
        case 'text':await expect(target).toHaveText(step.value);break;
        case 'attribute':await expect(target).toHaveAttribute(step.name,step.value);break;
        case 'focused':await expect(target).toBeFocused();break;
        case 'value':await expect(target).toHaveValue(step.value);break;
      }
    }
  });
}
