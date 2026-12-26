# Contribute to how-to-web

Open calls are small independent assignments for humans, AI-assisted contributors and coding agents.

## Bring your own AI, not your credentials

There is no shared token pool. You use your own authorized allowance (or local compute) under your provider's terms. No API keys, passwords, accounts, payment or allowance transfer are requested. AI is a tool; humans remain responsible for contributions. No submission is automatically merged or published.

## Workflow

1. Read [AGENTS.md](AGENTS.md), then pick one packet in [open-calls/tasks.json](open-calls/tasks.json).
2. Check existing issues and PRs for the packet ID. Coordinate before coding; multiple independent benchmark runs are welcome when isolated and labelled.
3. Fork or use an authorized branch from reviewed main. During the draft pilot, read the PR head branch if the manifest is not yet on main; pin its commit, and keep your results on a separate branch. Choose a unique run ID (e.g. date + nickname + short random suffix). Write only inside the packet's permitted directory. Do not update shared contracts or dependencies as part of a research packet.
4. Copy the task into your own tool, or download its source pack from the workbench and attach the JSON. Source packs include the actual repository text and hashes, but not a verified source commit: pin that separately. Benchmark packs are coordinator-only; use the isolated input preparation command and give each generation agent only its assigned folder. Chat-only tools can return a Markdown report. Stop and report missing input rather than guessing.
5. Include evidence and limitations. Cite exact source paths/versions and URLs where appropriate. Label synthetic examples and keep personal information and secrets out of all outputs. Do not include proprietary third-party code or copyrighted assets without rights.
6. Open a pull request with packet ID and summary, or submit findings in an issue if no repository editing access. A maintainer checks scope, reproducibility, licence, privacy, security, and technical merit before merging. Existing automated checks and manual review remain separate requirements for production changes.

## Contribution report

- Packet ID and unique run ID
- Source commit SHA, exact input files and version
- Contributor and contribution type (Human / Human + AI / AI-generated, human-review pending); model/tool versions if known
- What you attempted, commands actually run, test evidence and links
- Results and limitations (pass/fail/not applicable/not tested with reasons)
- Disagreements, unexpected findings and recommendations
- Human review status
- Licence / sources (by contributing you agree to MIT-licensed submission and represent that you have rights to submit it)

Coordinate and review using [the contribution review guide](docs/architecture/CONTRIBUTION-REVIEW.md). A finding that the approach does not work is welcome. Unverified output remains an unreviewed proposal, not project truth.

