# how-to-web

**See it. Name it. Specify it. Rebuild it.**

how-to-web is a visual and machine-readable reference for web building blocks.

For humans it explains elements, blocks, organisms, patterns and cross-cutting concerns: what they are, which decisions matter, what current best practices say and how to review the result.

For coding agents it provides **Build DNA**: a portable reconstruction contract that describes purpose, composition, behavior, responsive rules, accessibility and constraints without binding the implementation to a framework.

## Public library and workbench

- Start by browsing the [public library](https://blame76.github.io/how-to-web/).
- [Product Card builder](build/product-card/index.html): select requirements, export an offline-capable self-contained build brief or review brief, and run a manual acceptance checklist.
- [Generic build & review brief](build/index.html) for every existing catalog entry: full contract, selected decisions, explicit unknowns and a manual checklist. The [machine-readable catalog](catalog.json) contains nine current references.
- [Shared Build DNA envelope](schemas/build-dna.schema.json), [Build Brief format](schemas/build-brief.schema.json), [Open Calls format](schemas/open-calls.schema.json) and [retrieval pack format notes](docs/architecture/WORKBENCH.md).
- [Illustrated example catalog](previews.json): 134 study drafts (14 existing illustrations plus 120 former empty topic paths) offer concrete examples, draft instructions, decisions and review checks. These are not canonical Build DNA. The 120 new studies distinguish native HTML, local interaction and static illustration; browse ten categories or search by task. See [draft library sources and review notes](docs/library-drafts/RESEARCH.md).
- Maintainer resources: [archived open calls](open-calls/index.html) and [machine-readable task manifest](open-calls/tasks.json) are preserved but not promoted in the public navigation. No sharing/transfer of tokens or keys.
- [Contribution rules](CONTRIBUTING.md) and [agent working agreement](AGENTS.md).
- [Reconstruction benchmark protocol](docs/architecture/RECONSTRUCTION-BENCHMARK.md) — prepare isolated Product Card and Form Submission inputs with the local script. No independent runs or efficacy claim yet.

The workbench is an additional user-facing layer. Existing canonical references and Build DNA remain authoritative. Product Card is the first specialized builder; all nine references have a generic build/review export. An envelope-valid contract is not proof of semantic correctness or reconstruction effectiveness.

## Project integration

Start with the [single agent onboarding prompt](integration/START.md). The consumer's own coding agent establishes and maintains a project-local quality baseline. The portable CLI supports pinning exact contract snapshots, offline resolution, integrity verification and explicitly reviewed updates; see the [lock format and lifecycle](integration/LOCK.md). Existing target-project tests and decisions remain authoritative. A first documented field test provides limited evidence of continuity; no general cross-agent efficacy claim.

[Integration guide](integration/index.html): add the reusable AGENTS.md rule and project profile; resolve concepts with the provider-independent Python CLI. The target-project Playwright template executes explicit mapped scenarios, not automatic conformance certification.

## Website Foundation

[Website Foundation](concerns/website-foundation/) supplies twelve cross-cutting quality domains (ready-for-review). The initial consumer workflow pins this contract and then only the necessary specific contracts. Existing candidates are not promoted. [Portfolio field-test packet](benchmarks/field-test/) and [Laborbericht 001](benchmarks/field-test/report/): the first field test is documented, including the initial access failure, baseline integration, later changes, and independently repeated local checks. The technical fixture is a separate limited reference; the field test does not establish general efficacy.

## Project library expansion

- [Projektkonfigurator](project/index.html): combines complete, hash-checked contracts, with explicit opt-in for drafts and offline text/JSON exports.
- [Agent index](agents/index.json): nine canonical contracts (Website Foundation is ready-for-review) and 134 individual unapproved candidates. [Authoring and review rules](docs/contracts/README.md).
- [Practical reconstruction probe](benchmarks/practice/index.html): integrated AI-authored example for all eight; [scope and limitations](benchmarks/practice/REPORT.md). No independent A/B claim.

## Reference feature

### Product Card

- Human reference: `blocks/product-card/index.html`
- LLM-friendly reference: `blocks/product-card/index.md`
- Build DNA: `blocks/product-card/build-dna.json`
- Agent discovery: `blocks/product-card/llms.txt`
- Research: `blocks/product-card/RESEARCH.md`
- Examples: `blocks/product-card/examples/` (`premium-retail`, `technical-retail`, `compact`)

Public target:

```text
https://blame76.github.io/how-to-web/blocks/product-card/
```

A coding-agent request should be able to stay this small:

```text
Baue mir eine Product Card nach
https://blame76.github.io/how-to-web/blocks/product-card/
```

The agent should discover the Build DNA from the page and reconstruct the component for the requested stack instead of copying the reference HTML.

### Navbar

- Human reference: `elements/navigation/navbar/index.html`
- LLM-friendly reference: `elements/navigation/navbar/index.md`
- Build DNA: `elements/navigation/navbar/build-dna.json`
- Agent discovery: `elements/navigation/navbar/llms.txt`
- Research: `elements/navigation/navbar/RESEARCH.md`
- Examples: `elements/navigation/navbar/examples/` (`simple`, `with-disclosures`, `utility-plus-primary`)

Public target:

```text
https://blame76.github.io/how-to-web/elements/navigation/navbar/
```

### Carousel

- Human reference: `elements/interactive/carousel/index.html`
- LLM-friendly reference: `elements/interactive/carousel/index.md`
- Build DNA: `elements/interactive/carousel/build-dna.json`
- Agent discovery: `elements/interactive/carousel/llms.txt`
- Research: `elements/interactive/carousel/RESEARCH.md`
- Examples: `elements/interactive/carousel/examples/` (`editorial-story`, `content-rail`, `media-gallery`)
- Full-Bleed demo: `elements/interactive/carousel/examples/editorial-story.html`

### Dialog

- Human reference: `elements/interactive/dialog/index.html`
- LLM-friendly reference: `elements/interactive/dialog/index.md`
- Build DNA: `elements/interactive/dialog/build-dna.json`
- Agent discovery: `elements/interactive/dialog/llms.txt`
- Research: `elements/interactive/dialog/RESEARCH.md`
- Examples: `elements/interactive/dialog/examples/` (`information`, `form`, `confirmation`)

### Mega Menu

- Human reference: `elements/navigation/mega-menu/index.html`
- LLM-friendly reference: `elements/navigation/mega-menu/index.md`
- Build DNA: `elements/navigation/mega-menu/build-dna.json`
- Agent discovery: `elements/navigation/mega-menu/llms.txt`
- Research: `elements/navigation/mega-menu/RESEARCH.md`
- Examples: `elements/navigation/mega-menu/examples/` (`grouped-links`, `task-based`, `featured-content`)

### Combobox

- Human reference: `elements/interactive/combobox/index.html`
- LLM-friendly reference: `elements/interactive/combobox/index.md`
- Build DNA: `elements/interactive/combobox/build-dna.json`
- Agent discovery: `elements/interactive/combobox/llms.txt`
- Research: `elements/interactive/combobox/RESEARCH.md`
- Examples: `elements/interactive/combobox/examples/` (`free-text`, `restricted`, `rich-suggestions`)

### Form Submission

- Human reference: `patterns/form-submission/index.html`
- LLM-friendly reference: `patterns/form-submission/index.md`
- Build DNA: `patterns/form-submission/build-dna.json`
- Agent discovery: `patterns/form-submission/llms.txt`
- Research: `patterns/form-submission/RESEARCH.md`
- Example: `patterns/form-submission/examples/contact-message.html`

This is the first reference **pattern** in the series. Its Build DNA emphasizes task flow, error classes, recovery and retry instead of component anatomy.

## Build DNA

Build DNA is the how-to-web machine-readable layer.

It separates:

- **what must survive reconstruction** — purpose, semantics, behavior, constraints, accessibility;
- **what may adapt** — framework, CSS architecture, design tokens and visual styling;
- **example data** — concrete content used only to demonstrate the component.

See `docs/architecture/BUILD-DNA.md` for the current contract and `docs/architecture/TAXONOMY.md` for the learning taxonomy.

## Agent discovery

The repository publishes `llms.txt`. Individual component paths may provide a more specific `llms.txt`; agents should prefer the most specific applicable file.

## Testing

Playwright is the local pre-merge browser gate for reference features.

```bash
npm ci
npx playwright install chromium
npm run gate
```

See `TESTING.md` for focused runs and the manual human-review gate.

## Status

Product Card, Navbar, Carousel, Dialog, Mega Menu, Combobox, Form Submission and Page Metadata are reference features for the series. New features should reuse the same human-reference, Build-DNA, Markdown and agent-discovery structure.


