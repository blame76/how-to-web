# Foundation run — validation

Local validation before uploading:
- `python3 bin/sync-build-dna --check-all`: PASS, three existing inline DNA copies match.
- `python3 bin/check-workbench`: PASS, eight indexed contracts and seven open calls; common fields, local targets, source paths and static catalog.
- Python jsonschema Draft 2020-12 validation: PASS for eight canonical DNA records and new open-call manifest; both prepared benchmark result templates validated in local preparation runs.
- JavaScript parser: PASS for shared core, two builders, open-call script, and added test files.
- Local source copy is not a full repository checkout; no local Chromium binary available; not a substitute for CI.

## GitHub Actions — actual results

- First implementation commit `aba93e1f1a383b3d640b7d9d3399d466c9a2bd1b`: [browser gate](https://github.com/blame76/how-to-web/actions/runs/51933469460) PASS, 66/66 tests; [Build DNA contract](https://github.com/blame76/how-to-web/actions/runs/51933469467) PASS.
- Final implementation commit `cad853f519f73ce7a30fc71152d61bdea72e41fa`: [browser gate](https://github.com/blame76/how-to-web/actions/runs/51933644952) PASS, **67/67 tests** in 22.7 s (Chromium; includes 26 new tests compared with PR #16); [Build DNA contract](https://github.com/blame76/how-to-web/actions/runs/51933644940) PASS. The locked install, inline sync, catalog/manifest consistency, independent input preparation and browser checks completed successfully. These are preparation and implementation tests, not independent LLM efficacy experiments.
- Follow-up hardening rejects a rendered HTML response for non-HTML source paths and makes the visible source-pack button label match its accessible name; the added regression test passed.
- CI warnings: checkout/setup-node v4 target deprecated Node.js 20 (runner forced Node.js 24); transitive punycode deprecation. These did not fail the tests. Toolchain modernization is separate work.
- The documentation-only handoff commits after the final implementation SHA do not change production code or tests.

## Remaining gates

- Human visual/keyboard/assistive technology review: PENDING. Automated Axe and reflow tests are not proof of WCAG conformance.
- Independent reconstruction: NOT_RUN; no measured model advantage, token count, or external provider calls.
- GitHub Pages live verification: PENDING; static HTTP-server checks are not a deployment verification. If a host delivers rendered pages instead of raw Markdown, use pinned repository source as described in WORKBENCH.md. The draft has not been published.

