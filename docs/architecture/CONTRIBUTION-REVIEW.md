# Open calls — coordination and review

The manifest `open-calls/tasks.json` is the canonical work queue. Issues/PRs coordinate human and model work; there is no automated worker, shared account, quota collection or payment mechanism.

## Claim a packet
1. Search current issues/PRs for the packet ID and active run IDs.
2. Open or comment on an issue with packet ID, run ID, pinned source commit, task scope and intended output. Don't post credentials, private prompts, provider balances, or account details. Benchmarks may intentionally run multiple isolated comparisons, each with a unique run ID.
3. Use your own tool and authorized allowance. A chat-only model can receive the source pack, but it must report what it could not execute. Benchmark source packs are for the coordinator, not independent generation.
4. Create a separate branch for results and only write to its permitted packet directory. Submit findings as a draft PR or issue (see CONTRIBUTING.md). Use unique run IDs to avoid file conflicts.

Suggested coordination comment:

```text
Packet: HTW-003
Run ID: YYYY-MM-DD-nickname-unique
Source SHA: <40-character verified commit>
Scope: findings only
Output: contributions/HTW-003/<run-id>/report.md
Expected handoff: <estimate or unknown>
```

## Maintainer review
- Identity/provenance: task and source SHA, complete inputs, exact prompts/conditions, fixture hashes where appropriate, contributor/tool/version if known.
- Scope/licence/privacy: authorized materials, MIT-compatible submission, no secrets, real user records or unlicensed third-party assets. Models' output is not automatically publishable or trustworthy.
- Reproducibility: actual test logs, command and environment; evidence per assertion. Separate NOT_RUN/BLOCKED/NOT_TESTED from genuine PASS or FAIL. Reject fabricated results, but keep meaningful negative findings.
- Contracts: proposals that alter canonical semantics, accessibility, taxonomy, data or business constraints require explicit human decision. Keep source guidance normative and examples informative.
- Experiments: confirm independent contexts and conditions. A same-agent review is not an independent experiment. Compare like-for-like fixtures and stack. Do not aggregate exploratory results into a general effectiveness claim.
- Write review outcome (accepted evidence, change requested, rejected with reason) on the issue/PR. Explicitly review source paths and application behaviour, then use CI and separate human keyboard/zoom/visual review for production changes. Do not auto-merge.

## Known overlapping work
Existing PR #14 contains prior contract-discovery and consistency work; PR #16 contains the initial workbench. The follow-up PR is stacked on #16 and adopts only verified reusable lockfile/consistency-test parts from #14. The original Copilot branch remains unchanged. Its other proposals need integration review; do not merge both browser workflows blindly or apply old contract edits over more recent ones.
