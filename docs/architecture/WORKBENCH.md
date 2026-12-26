# Public Workbench — architecture 0.1

The public library and workbench are a dependency-free layer for people who explore and develop web features with an assistant. The library separates canonical references from illustrated draft ideas; contribution tooling is preserved at its old URL as an unlisted, noindex maintainer resource. It is not a new reference system, code generator, or model provider.

## Source hierarchy

1. **Canonical Build DNA**: existing feature-local `build-dna.json`, normative for reconstruction. The current source version / status is exported unchanged.
2. **Catalog**: `catalog.json` indexes public contracts and routes. It does not redefine behaviour or quality. Separately, `previews.json` indexes illustrated prior sketches; these have draft prompts but no canonical Build DNA. A preview must not enter the contract catalog or generic builder until its own contract has been reviewed. Real demonstrated variants are linked; other variants are explicitly planned.
3. **Project choices**: the generic builder and specialized Product Card builder collect user decisions in plain language. Unknowns remain explicit, and decisions cannot override the contract.
4. **Build Brief**: portable JSON and Markdown include the whole canonical DNA + project decisions. No need for the downstream model to browse. The exported source URL is a reference locator, not a claim that the current draft is deployed.
5. **Review Brief**: full contract and acceptance criteria; manual checklist is personal guidance, not recorded proof or certification.

The generic builder obtains contract questions directly from known fields (selection gate, task/data/retry and page identity), avoiding invented universal product decisions. Form Submission is a lifecycle; it is not a complete form, fields or backend contract. The specialized Product Card retains its live fictional illustrative preview.

## Machine formats

- `schemas/build-dna.schema.json`: shared 0.1 structural envelope. Kind-specific additions are allowed; this does not change the existing canonical contracts or validate semantic consistency.
- `schemas/build-brief.schema.json`: common portable export envelope, with format/version, source, decisions, contract version, embedded DNA.
- `schemas/open-calls.schema.json`: contribution task manifest structure.
- `schemas/reconstruction-results.schema.json`: paired experiment evidence structure.

The local `bin/check-workbench` checks common fields, ID/path consistency, public/example pointers, catalog coverage, static cards and task input/output paths without extra dependencies. It is not a general JSON Schema implementation. JSON Schema drafts can be validated independently with an appropriate validator. Browser consistency checks are adapted from PR #14 and use the catalog rather than a second manually maintained list.

## Privacy and offline use

The builder only fetches static catalog/contract files and does not transmit user-entered context, telemetry or credentials. Answers exist in the page until copied/downloaded explicitly. No model is called from the site.

Open-call source packs include the requested text files plus AGENTS.md and CONTRIBUTING.md. They contain instruction, path, source URL and SHA-256 per source when Web Crypto is available; absent hashing is null, never invented. The browser does not know the deployed Git commit, so `source_commit` is null until pinned by a human/coordinator. Source packs fail closed if a file is missing, invalid UTF-8, returned as rendered HTML for a non-HTML source path, or exceeds a 512 KiB combined byte limit. Markdown/JSON Build Brief exports embed the canonical contract rather than relying on URL retrieval. No credentials or token transfers are supported. If hosting does not serve the raw source files unchanged, use the concise task instruction and retrieve the listed sources directly from the pinned Git commit; do not treat rendered pages as raw source.

Benchmark packs are **coordinator-only**. The baseline generation condition must not see the canonical contract, preparation info or assessment template. Use `bin/prepare-reconstruction` for the two isolated inputs. The command performs no model execution; templates say NOT_RUN.

## Adding another specialized builder

1. Confirm the target canonical contract and catalog entry; don't revise its decisions just to add a user-facing service.
2. Use `assets/brief-core.js` for identity validation, canonical fetching, export format, download, and review brief.
3. Make UI choices subordinate to the contract; surface missing domain decisions. Do not send project context to a server.
4. Leave the generic builder available, add specialized route to catalog and static homepage card, test 320px and keyboard paths.
5. Run the existing full gate, then independent human review. Do not claim conformance or publication based on a CI badge.
