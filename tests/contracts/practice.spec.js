const {test,expect}=require('@playwright/test');
const AxeBuilder=require('@axe-core/playwright').default;
test.beforeEach(async({page})=>{await page.setViewportSize({width:320,height:900});await page.goto('/benchmarks/practice/');});
test('product card: alternate view and geometry, actual link',async({page})=>{
  const card=page.locator('.card');const before=await card.boundingBox();
  const button=page.getByRole('button',{name:'Seitenansicht'});await button.focus();await page.keyboard.press('Space');
  await expect(button).toHaveAttribute('aria-pressed','true');await expect(button).toBeFocused();
  expect((await card.boundingBox()).width).toBe(before.width);
  await expect(page.locator('#product-image')).toHaveAttribute('src',/side-480/);
  await expect(page.getByRole('link',{name:'Details zur Harbour Canvas Bag'})).toHaveAttribute('href','#details');
});
test('navbar and mega menu: expanded, escape, focus departure',async({page})=>{
 const trigger=page.getByRole('button',{name:'Bereiche'});await trigger.focus();await page.keyboard.press('Enter');
 await expect(trigger).toHaveAttribute('aria-expanded','true');await page.keyboard.press('Tab');await expect(page.getByRole('link',{name:'Produkt',exact:true})).toBeFocused();
 await page.keyboard.press('Escape');await expect(trigger).toBeFocused();await expect(trigger).toHaveAttribute('aria-expanded','false');
 await trigger.click();await page.locator('#query').focus();await expect(trigger).toHaveAttribute('aria-expanded','false');
});
test('combobox: active option is not committed; escape then enter',async({page})=>{
 const q=page.getByRole('combobox',{name:'Bereich',exact:true});await q.fill('N');await q.press('ArrowDown');await expect(q).toHaveAttribute('aria-activedescendant',/option/);await expect(q).toBeFocused();await expect(page.locator('#selection')).toHaveText('Keine Auswahl.');
 await q.press('Escape');await expect(q).not.toHaveAttribute('aria-activedescendant',/./);await expect(q).toHaveValue('N');
 await q.press('ArrowDown');await q.press('Enter');await expect(page.locator('#selection')).toContainText('Ausgewählt:');await expect(q).toBeFocused();
});
test('dialog: safe initial focus and escape; carousel: stable focus and hidden slides',async({page})=>{
 const opener=page.locator('#dialog-open');await opener.click();await expect(page.getByRole('button',{name:'Abbrechen'})).toBeFocused();await page.keyboard.press('Escape');await expect(opener).toBeFocused();
 const next=page.locator('#next');await next.click();await expect(next).toBeFocused();await expect(page.locator('#position')).toHaveText('Einblick 2 von 3');await expect(page.locator('[data-slide]:visible')).toHaveCount(1);
});
test('form simulation: invalid, service failure, success and unknown outcome preserve data',async({page})=>{
 const note=page.locator('#note'),submit=page.locator('#submit');
 await note.fill('Fiktive Notiz');for(const [scenario,message] of [['invalid','Eingabe korrigieren'],['failure','Dienstfehler'],['success','erfolgreich'],['unknown','Ausgang ungewiss']]){
  await page.locator('#scenario').selectOption(scenario);await submit.click();await expect(page.locator('#form-status')).toContainText(message);await expect(note).toHaveValue('Fiktive Notiz');
 }
 await expect(submit).toHaveAttribute('aria-disabled','true');
});
test('metadata, narrow viewport and automated Axe',async({page})=>{
 await expect(page).toHaveTitle('Werkstatt – Rekonstruktionsprobe');await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href',/benchmarks\/practice\//);
 await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content',/benchmarks\/practice\//);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(321);
 const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();expect(result.violations,JSON.stringify(result.violations)).toEqual([]);
});
