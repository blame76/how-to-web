# Validation
Local checks (selected source material from pinned main, not a full clone):
- `python3 bin/sync-build-dna --check-all`: PASS, 3 inline copies unchanged.
- `python3 bin/check-workbench`: PASS, 8 canonical contracts, 14 illustrations, 7 archived open calls.
- Node parser: PASS for catalog search, preview interaction and new browser test source.
- HTML parser: PASS for unique IDs and matching in-page anchors on the home page and all 14 illustrative pages.
- Full browser CI: PENDING. Manual accessibility review, independent LLM reconstruction and live deployment remain pending. A working illustration and automated tests are not a canonical contract or proof of conformance.
