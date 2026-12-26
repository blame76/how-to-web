const {test,expect}=require('@playwright/test');
const AxeBuilder=require('@axe-core/playwright').default;
test('integration discovery, downloads and 320px layout',async({page})=>{
  await page.setViewportSize({width:320,height:900});await page.goto('/');
  await page.getByRole('link',{name:'Projekt einbinden',exact:true}).click();
  await expect(page.getByRole('heading',{level:1})).toContainText('Einmal einbinden');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(321);
  const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();
  expect(result.violations,JSON.stringify(result.violations)).toEqual([]);
  const dl=page.waitForEvent('download');await page.getByRole('link',{name:'AGENTS.md-Regel herunterladen'}).click();expect((await dl).suggestedFilename()).toBe('AGENTS.snippet.md');
});
test('profile roundtrip and invalid profile fails without replacing context',async({page})=>{
  await page.goto('/project/?id=form-submission');
  const profile={format:'how-to-web-project-profile',version:'0.1',project:'Werkbank',goal:'Kontakt',stack:'PHP',design_tokens:{primary:'--primary'},constraints:['Mobile-first'],decisions:'Keine Demo-Daten'};
  await page.locator('#profile-file').setInputFiles({name:'profile.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(profile))});
  await expect(page.locator('#profile-status')).toHaveText('Projektprofil geladen.');
  await expect(page.getByLabel('Zieltechnik (optional)')).toHaveValue('PHP');
  await page.getByRole('button',{name:'Projektanleitung erstellen'}).click();
  await expect(page.locator('#output')).toHaveValue(/--primary/);
  await expect(page.locator('#output')).toHaveValue(/Mobile-first/);
  const dl=page.waitForEvent('download');await page.getByRole('button',{name:'Projektprofil herunterladen'}).click();expect((await dl).suggestedFilename()).toBe('how-to-web.config.json');
  await page.locator('#profile-file').setInputFiles({name:'bad.json',mimeType:'application/json',buffer:Buffer.from('{}')});
  await expect(page.locator('#profile-status')).toContainText('Profil nicht geladen');
  await expect(page.getByLabel('Zieltechnik (optional)')).toHaveValue('PHP');
  await page.locator('#tokens').fill('[]');await page.getByRole('button',{name:'Projektanleitung erstellen'}).click();
  await expect(page.locator('#status')).toContainText('Ungültiges Projektprofil');await expect(page.locator('#output')).toHaveValue('');
});
