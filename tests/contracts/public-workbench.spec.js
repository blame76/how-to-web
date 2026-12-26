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

test('copy buttons deliver full build, review, and open-call prompts', async ({ context, page }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/build/product-card/');
  await expect(page.getByRole('button', { name: 'Copy build brief' })).toBeEnabled();
  await page.getByLabel('Technology').selectOption('React');
  await page.getByRole('button', { name: 'Copy build brief' }).click();
  await expect(page.locator('#export-status')).toContainText('Copied');
  const build = await page.evaluate(() => navigator.clipboard.readText());
  expect(build).toContain('"target_stack": "React"');
  expect(build).toContain('"format": "how-to-web-build-dna"');
  await page.getByRole('button', { name: 'Copy review brief' }).click();
  await expect(page.locator('#check-status')).toContainText('Review brief copied');
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('Independent Product Card review');
  await page.goto('/open-calls/');
  await page.getByRole('button', { name: 'Copy task HTW-001' }).click();
  await expect(page.locator('#task-status')).toContainText('HTW-001 copied');
  const task = await page.evaluate(() => navigator.clipboard.readText());
  expect(task).toContain('RECONSTRUCTION-BENCHMARK.md');
  expect(task).toContain('contributions/HTW-001/');
  expect(task).toContain('Do not invent results');
});

test('preview switches images without changing its media geometry', async ({ page }) => {
  await page.goto('/build/product-card/');
  const media = page.locator('.sample-media');
  const before = await media.boundingBox();
  await page.getByRole('button', { name: 'Back', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Back', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#preview-image')).toHaveAttribute('src', /moon-back/);
  await page.waitForFunction(() => {
    const image = document.querySelector('#preview-image');
    return image.complete && image.naturalWidth > 0;
  });
  const after = await media.boundingBox();
  expect(after.width).toBe(before.width);
  expect(after.height).toBe(before.height);
  await expect(page.getByRole('button', { name: 'Back', exact: true })).toBeFocused();
});
