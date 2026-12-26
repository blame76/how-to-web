# Foundation run — validation

Local validation before uploading:
- `python3 bin/sync-build-dna --check-all`: PASS, three existing inline DNA copies match.
- `python3 bin/check-workbench`: PASS, eight indexed contracts and seven open calls; common fields, local targets, source paths and static catalog.
- Python jsonschema Draft 2020-12 validation: PASS for eight canonical DNA records and new open-call manifest; both prepared benchmark result templates validated in local preparation runs.
- JavaScript parser: PASS for shared core, two builders, open-call script, and added test files.
- Local source copy is not a full repository checkout; no local Chromium binary available; not a substitute for CI.

Full repository browser/Playwright gate: PENDING until an actual workflow run. Record link, tested SHA and precise result below. Human visual/keyboard/assistive technology review and independent model benchmark: PENDING / NOT_RUN.
