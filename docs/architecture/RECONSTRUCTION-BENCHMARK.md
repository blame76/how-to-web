# Build DNA reconstruction benchmark — pilot protocol 0.1

Question: does supplying the canonical Build DNA improve a coding assistant's functional reconstruction versus a concise natural-language task? This is an exploratory benchmark, not yet evidence of superiority.

## Fixed inputs
- Pin the source commit; use canonical blocks/product-card/build-dna.json at that commit.
- Use identical target stack and environment in the paired conditions.
- Fixture: a fictional listing for “Harbour Canvas Bag”, price €42.00, detail URL /products/harbour-bag, brand Harbour Workshop, two useful locally available synthetic product views with alt text, size/color cue “Slate · One size”. No reviews, discounts, stock availability or delivery claims. Use the supplied original geometric fixture assets for both conditions and record their hashes. If testing an intentionally different fixture, report it as a different experiment rather than pooling results. Do not copy reference assets or pretend fixture data is real.
- The task is one card for a listing, not a checkout or shop.

## Ready-to-run isolated inputs

The fixture is versioned under `benchmarks/product-card/fixture/`: the fictional Harbour Canvas Bag and four original synthetic SVG test images (two views at 240 and 480 intrinsic pixels). The supplied fixture—not the reference shop—must be identical across conditions.

Prepare the two packets in a clean checkout:

```bash
python3 bin/prepare-reconstruction --task HTW-001 --stack 'HTML/CSS/JS' --run-id 2026-12-26-example --output /tmp/htw-study-001
```

For React or Vue use HTW-002 and change the stack; if Git is unavailable, supply the verified `--source-commit` explicitly. The command never calls a model or overwrites an existing output folder. It produces separate `baseline-input/` and `contract-input/`, input hashes and a prefilled NOT_RUN results template. Give each independent generation session only its own input folder. Keep the results template and source metadata out of the generation sessions.

For a second, task-level experiment use HTW-007. The [contact-sandbox.json](../../benchmarks/form-submission/fixture/contact-sandbox.json) is a fictional local mock-service protocol, not a real endpoint. Run `python3 bin/prepare-reconstruction --task HTW-007 --stack 'HTML/CSS/JS' --run-id 2026-12-26-form --output /tmp/htw-study-form`. Both conditions receive the same sandbox facts; only condition B gets the complete canonical Form Submission DNA. No live messages, personal data or production credentials are allowed.

The report schema is [reconstruction-results.schema.json](../../schemas/reconstruction-results.schema.json). It is a structural format, not a result or certification.

## Paired tasks
A (baseline): “Implement a reusable Product Card for a product listing in [stack]. Use the supplied fictional fixture. Make it responsive, accessible, and production-appropriate in this isolated test project.”
B (contract): the **same request and fixture**, plus “Use the included versioned Build DNA as the normative reconstruction contract; preserve its constraints and acceptance criteria.” Include the exact complete canonical JSON.

Use fresh isolated contexts, identical tooling and comparable runtime/cost limits. Randomize order where practical; never provide the reference code, screenshots, example variants, this repo's implementation tests or the other output before generation. Record model/tool/version, prompts, date, limits, retries, actual token use only if provider reports it, and any dev assistance. If isolation is impossible, document the confound. Avoid additional hints to either condition. Don't share hidden evaluation criteria beyond inputs intentionally assigned to each condition.

## Independent assessment after generation (Product Card)
Apply the same checks to both outputs. Ideally blind the assessor to condition labels. Record PASS / FAIL / NOT APPLICABLE / NOT TESTED with concrete evidence, command, viewport, reason, and artifact paths. Never mark a missed or unexecuted check pass.
- Product name, price, media, detail link present and meaningful.
- Useful alternate views keyboard reachable, visible focus, active state available programmatically; focus remains on activated button, no hover dependency.
- Media geometry and card width stable on view changes.
- No page-level horizontal overflow at 320 CSS px; usable at 200% browser zoom (manual).
- Responsive image candidates and intrinsic dimensions appropriate for supplied image fixture (if fixture supports multiple sizes).
- No unsupported commercial claims; no invented ratings/stock or price changes.
- Real detail link; no pseudo-link across the whole card or nested interactive links.
- Record automated Axe results if run; supplement with manual keyboard and zoom checks. Do not assert full WCAG compliance.

Record each criterion individually for both conditions, not an unexplained quality score. A single paired run cannot establish causal general superiority. Results may favor the baseline; publish failures and inconclusive outcomes.

## Independent assessment after generation (Form Submission)

Use every canonical Form Submission acceptance criterion with the same evidence rules. Exercise the six supplied sandbox scenarios. Verify server-side validation authority, recoverable input preservation, truthful completion, pending request snapshots, avoidance of duplicate intent/focus loss, and safe recovery for known failure versus unknown outcome. Repeated processing in the fixture is not guaranteed harmless; never invent deduplication. No automatic retry. Test actual keyboard/status/reflow behaviour and distinguish simulated sandbox behaviour from unverified production integration. The contact fields and server semantics belong to this fictional fixture, not the general pattern.

## Result structure
Store unmodified generated outputs in separate baseline/ and contract/ folders, exact prompts/fixture in input.md, and report.md plus results.json with condition, criterion ID, status, evidence, limitations. Include setup/reproduction commands and any corrections performed after measurement as separate records. All remain proposals until reviewed.

