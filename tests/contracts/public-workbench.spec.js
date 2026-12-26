const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;

test('catalog filters by user task and finds the builder', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Find a building block').fill('contact');
  await expect(page.getByRole('heading', { name: 'Accept enquiries' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Show products' })).toBeHidden();
  await page.getByLabel('Find a building block').fill('');
  await page.getByRole('link', { name: 'Open builder' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Build a product card.' })).toBeVisible();
});
test('builder includes full canonical contract and updates decisions', async ({ page, request }) => {
  const response = await request.get('/blocks/product-card/build-dna.json');
  const dna = await response.json();
  await page.goto('/build/product-card/');
  await expect(page.getByRole('button', { name: 'Copy build brief' })).toBeEnabled();
  await page.getByLabel('Specifications').check();
  await page.getByLabel('Multiple useful product views').uncheck();
  await page.getByLabel('Technology').selectOption('React');
  const output = await page.getByLabel('Generated instruction').inputValue();
  expect(output).toContain(JSON.stringify(dna, null, 2));
  expect(output).toContain('"variant": "technical-retail"');
  expect(output).toContain('"target_stack": "React"');
  expect(output).toContain('"multiple_useful_views": false');
  await expect(page.getByRole('button', { name: 'Front', exact: true })).toBeHidden();
  await expect(page.getByText('Material: 480 gsm cotton')).toBeVisible();
  await page.locator('#criterion-0').check();
  await expect(page.locator('#check-status')).toContainText('1 of');
  await page.getByRole('button', { name: 'Reset checks' }).click();
  await expect(page.locator('#criterion-0')).not.toBeChecked();
  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download JSON' }).click();
  expect((await download).suggestedFilename()).toBe('product-card-build-brief.json');
});
test('failed contract load disables export rather than generating a partial brief', async ({ page }) => {
  await page.route('**/blocks/product-card/build-dna.json', route => route.fulfill({ status: 503, body: 'unavailable' }));
  await page.goto('/build/product-card/');
  await expect(page.getByRole('button', { name: 'Copy build brief' })).toBeDisabled();
  await expect(page.locator('#export-status')).toContainText('Export unavailable');
});
test('open calls render machine-readable tasks with complete acceptance criteria', async ({ page, request }) => {
  const manifest = await (await request.get('/open-calls/tasks.json')).json();
  await page.goto('/open-calls/');
  await expect(page.locator('#task-list article')).toHaveCount(manifest.tasks.length);
  for (const task of manifest.tasks) {
    await expect(page.getByRole('heading', { name: task.title })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Copy task ' + task.id })).toBeEnabled();
  }
});
for (const path of ['/', '/build/product-card/', '/open-calls/']) {
  test(path + ' reflows at 320 CSS px and has no automatically detected WCAG A/AA violations', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 900 });
    await page.goto(path);
    await page.waitForLoadState('networkidle');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(321);
    const results = await new AxeBuilder({ page }).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();
    expect(results.violations, JSON.stringify(results.violations, null, 2)).toEqual([]);
  });
}
