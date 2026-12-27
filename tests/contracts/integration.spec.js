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
test('one visible prompt and direct machine discovery from homepage',async({page,request,context})=>{
  await context.grantPermissions(['clipboard-read','clipboard-write']);
  await page.goto('/');
  const prompt=page.getByLabel('Startprompt',{exact:true});
  await expect(prompt).toBeVisible();
  const value=await prompt.inputValue();
  expect(value).toContain('https://blame76.github.io/how-to-web/');
  expect(value).toContain('dauerhafte, überprüfbare Qualitätsbaseline');
  await page.getByRole('button',{name:'Startprompt kopieren'}).click();
  await expect(page.locator('#start-status')).toHaveText('Startprompt kopiert.');
  expect(await page.evaluate(()=>navigator.clipboard.readText())).toBe(value);
  const start=await request.get('/integration/START.md');
  expect(start.ok()).toBeTruthy();expect(await start.text()).toContain(value);
  expect(await page.getByRole('link',{name:'Agentenauftrag lesen'}).getAttribute('href')).toBe('integration/START.md');
  const lock=await request.get('/integration/LOCK.md');expect(lock.ok()).toBeTruthy();
});
test('start prompt is discoverable without JavaScript',async({browser})=>{
  const context=await browser.newContext({javaScriptEnabled:false,viewport:{width:320,height:900}});
  try{
    const page=await context.newPage();await page.goto('/');
    await expect(page.getByLabel('Startprompt',{exact:true})).toBeVisible();
    await expect(page.getByRole('link',{name:'Agentenauftrag lesen'})).toBeVisible();
    await expect(page.getByRole('button',{name:'Startprompt kopieren'})).toBeHidden();
  }finally{await context.close();}
});
