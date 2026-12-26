# Testing

The test suite is a **pre-merge human gate**, not an autonomous release decision.

Current baseline:

1. Build DNA drift check
2. Catalog, envelope and local-path consistency (dependency-free Python checker)
3. Playwright smoke, discovery, benchmark-preparation and interaction-contract tests
4. automated Axe checks
5. manual human review

## First local setup

Use a currently supported Node.js release. Then:

```bash
npm ci
npx playwright install chromium
```

Use the committed lockfile. Do not silently regenerate it; dependency changes require review. The lockfile originated in PR #14 and was checked against the unchanged pinned dependency versions.

## Normal gate

```bash
npm run gate
```

This runs:

```text
python3 bin/sync-build-dna --check-all
→ python3 bin/check-workbench
→ playwright test
```

Playwright starts a local Python HTTP server automatically on `127.0.0.1:4173`.

## Useful focused runs

```bash
npm run test:smoke
npm run test:contracts
npm run test:consistency
npm run test:a11y
npm run test:headed
npm run test:ui
```

## What the suite proves

The contract tests cover behavior that how-to-web explicitly teaches, for example:

- focus return and Escape for Dialog / Mega Menu / Navbar,
- active-option versus committed-value behavior for Combobox,
- controlled slide state for Carousel,
- stable image switching for Product Card,
- validation, service failure, unknown outcome and pending behavior for Form Submission.

Workbench checks cover the canonical export, missing/wrong contracts, open decisions, source packs and copy/download behavior; preparation checks verify identical A/B fixtures and that only the contract folder has Build DNA, without running a model. Axe catches automatically detectable accessibility defects. It does **not** replace manual accessibility review.

## Human gate

After automated tests are green, manually inspect the feature changed by the branch.

At minimum check:

- keyboard path,
- visible focus,
- narrow viewport around 320 CSS px,
- 200% browser zoom,
- wording and learning flow,
- the interaction that the Build DNA says must be preserved.

Only then merge.

