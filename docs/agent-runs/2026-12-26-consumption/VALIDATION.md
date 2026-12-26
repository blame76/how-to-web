# Validation
Local checks (selected source material from pinned main, not a full clone):
- `python3 bin/sync-build-dna --check-all`: PASS, 3 inline copies unchanged.
- `python3 bin/check-workbench`: PASS, 8 canonical contracts, 14 illustrations, 7 archived open calls.
- Node parser: PASS for catalog search, preview interaction and new browser test source.
- HTML parser: PASS for unique IDs and matching in-page anchors on the home page and all 14 illustrative pages.
- Full browser CI on `a06d7e4307ec59d551d15d08fb4bc73a2ab9b2cf`: **PASS, 86/86** in 26.7 s (Chromium, 2 workers). [Actual workflow](https://github.com/blame76/how-to-web/actions/runs/51939043869). Includes 19 added tests: separate browse/search, no participation link in consumer routes, noindex legacy route, all 14 illustrative pages at 320 CSS px with automated Axe A/AA tags, two native dialog focus/escape checks, and real clipboard output.
- [Build DNA contract workflow](https://github.com/blame76/how-to-web/actions/runs/51939043850): PASS. Canonical contract JSON and placeholder trees unchanged.
- CI warnings: checkout/setup-node v4 target deprecated Node.js 20 (runner uses Node.js 24); transitive punycode deprecation. These did not fail the tests.
- Manual accessibility review, independent LLM reconstruction and live deployment remain pending. A working illustration and automated tests are not a canonical contract or proof of conformance.
