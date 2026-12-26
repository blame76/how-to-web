# Foundation run — baseline

Date: 2026-12-26. Task: extend HOW-TO-WEB's approved public workbench direction and make the project easier to take over, verify and contribute to. No autonomous release.

- Main: `2633f16241dea1b67f9ff251429b7d09289c0f93`.
- Public workbench PR #16: `fd8f4cf8516078daa20b626eb72ef2c412f3fb84`; draft, mergeable, no publication. Build DNA workflow and full browser gate passed (41 tests, nine new workbench tests).
- Other existing work: PR #14 / issue #13 (Copilot), head `a98a22b2f8b31fd67c83345b5997dd01f530695c`, draft. Its lockfile and reference-consistency test are valuable and overlap with today's goal. Do not edit that branch or imply it was reviewed.
- This run branches from the pinned #16 head into `feature/workbench-foundation`, to protect its published task references and allow isolated contributor work.
- Eight indexed contracts, all format how-to-web-build-dna version 0.1: Product Card, Navbar, Mega Menu, Carousel, Dialog, Combobox, Form Submission, Page Metadata. Status is defined by each canonical file; two are ready-for-review.
- Existing docs require human gate after automated checks. Independent LLM reconstruction remains NOT RUN. The public builder only supports Product Card. Existing catalog lacks a single machine-readable inventory. A lockfile exists in #14 but not #16.
- Available tools: repository connector, local shell for source and static validation, GitHub Actions for actual browser tests. Local Chromium unavailable; no independent model run performed. Selected model version and token usage are not externally verified.
