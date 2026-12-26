# Validation
Local selected source copy:
- python3 bin/sync-build-dna --check-all: PASS (three inline mirrors).
- python3 bin/check-workbench: PASS (eight canonical contracts, 134 previews, seven archived calls).
- python3 bin/render-library-drafts --check: PASS (120 deterministic drafts).
- node --check assets/library-drafts.js; node --check assets/catalog.js; node --check tests/library-consumption.spec.js: PASS.
- Browser gate: pending CI. Manual accessibility, assistive technology and independent reconstruction: NOT RUN.

Initial [GitHub browser gate](https://github.com/blame76/how-to-web/actions/runs/51944536682) on 902457bc262af92dc6548a0b747c9c8d1c8403d8: 212 PASS, 1 FAIL (1.3m). Axe scrollable-region-focusable on the Code draft. Corrected the actual pre region to be keyboard-focusable and named; updated its authored guidance. Added a focused keyboard assertion. Also preserve mounted live status regions and correct responsive image sizes estimate. Full retest pending. The [Build DNA contract workflow](https://github.com/blame76/how-to-web/actions/runs/51944536692) passed.
