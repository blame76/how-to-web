# Validation
Local selected source copy:
- python3 bin/sync-build-dna --check-all: PASS (three inline mirrors).
- python3 bin/check-workbench: PASS (eight canonical contracts, 134 previews, seven archived calls).
- python3 bin/render-library-drafts --check: PASS (120 deterministic drafts).
- node --check assets/library-drafts.js; node --check assets/catalog.js; node --check tests/library-consumption.spec.js: PASS.
- Browser gate: pending CI. Manual accessibility, assistive technology and independent reconstruction: NOT RUN.
