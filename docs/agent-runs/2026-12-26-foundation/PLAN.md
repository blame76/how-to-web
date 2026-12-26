# Foundation run — work plan

## EXECUTE
1. Preserve existing branches, reference contracts and inline copies. Adopt compatible lockfile from #14 with provenance; use deterministic CI install.
2. Publish one machine-readable contract catalog (eight existing contracts); add envelope/manifest consistency checks, browser discovery tests including Page Metadata, and a light schema that describes genuinely shared fields only. Do not require kind-specific fields or make semantic decisions through validation.
3. Add a generic build/review brief for all catalog entries, retaining the specialized Product Card builder. Explicitly surface open decisions, existing contract identity/version and source status; fail closed if contract cannot load. For form submission, do not invent back-end policy or task fields.
4. Harden contributor workflow without putting user credentials or paid API calls in the project. Provide reproducible, model-neutral benchmark fixture, two isolated prompts per run and results structure with evidence/status. Provide coordination and a backlog/maintainer guide; independent experimental runs stay NOT RUN.
5. Update agent discovery, docs, and validation; run full CI and address relevant regressions. Independent human/assistive technology review remains a separate gate.

## BLOCKED / OUT OF SCOPE
- No merging #14, #16, or the follow-up without human review; no automatic publishing or action through another model provider.
- No taxonomy reorganization, blanket contract version changes, or resolution of media ratio, priority precedence, new required data, legal compliance or form backend decisions without review.
- No new frameworks, dependencies, generator platform, telemetry, account or token marketplace.
- No claim of independent efficacy; later human/agent runs can use the prepared benchmark.
