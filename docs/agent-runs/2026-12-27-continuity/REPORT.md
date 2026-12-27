# Continuity baseline — 2026-12-27

Source: main f7ee996a3ee8d3528b03307be31cac7a016f32c1.

## Scope

User goal: a strong, durable, usable foundation for web projects, not a particular creative appearance. One start prompt sent to the user's own coding agent; the agent performs and documents integration. Preserve existing project rules, stack, design decisions and regression tests across agents. No provider binding, new dependencies, backend, hosting or draft promotion.

Changes: prominent static homepage prompt, direct agent start instructions, lock format and lifecycle, explicit pin/verify/offline resolve and update preview, managed rule upgrade, integration docs, offline and lifecycle tests. Existing eight canonical and 134 draft contracts remain unchanged.

## Local verification

`python3 tests/test-integration.py` — 7 unittest methods passed. Includes new project, second CLI process without library, additional contract, source drift, explicit update preview, exact-byte tamper detection, draft opt-in, preservation of unmanaged instructions. The local workspace has a bounded checkout of relevant files; full browser/structural gate is delegated to PR CI, not claimed locally.

## Independent agent qualification (not run)

A. Discovery: give a fresh agent (one browser/text-only and one coding agent) only the public root URL and ask how to integrate it in its own project. Record whether it finds START.md, the local baseline, maturity policy and target tests without hints.

B. Application: give an independent coding agent the root URL, a fresh repository and a realistic request for a simple business website. Record selections, decisions, local files, locked hashes, actual target tests, manual checks and gaps. No reference implementation copied.

C. Continuity: hand that repository, without prior chat, to a different coding agent. Request a design change and a functional extension. Check that existing rules, hashes, design tokens and mapped regression tests survive, that new contracts are explicitly pinned, and that failing criteria are reported. Simulate an upstream change; verify the agent does not silently alter the existing baseline. Use the same evaluation criteria across agents. Document model/tool, environment and limitations. Do not equate resolver tests or CI with an independently successful agent handoff.

D. Missing capabilities: agent without Python uses direct HTTP retrieval and a project's available hashing/runtime; without file/network access it must report limits rather than claim integration. Verify any alternate workflow rather than inferring compatibility.

No independent LLM efficacy, cross-agent interoperability or real-world security/conformance claim has been established.
