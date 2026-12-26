# Build DNA reconstruction benchmark — pilot protocol 0.1

Question: does supplying the canonical Build DNA improve a coding assistant's functional reconstruction versus a concise natural-language task? This is an exploratory benchmark, not yet evidence of superiority.

## Fixed inputs
- Pin the source commit; use canonical blocks/product-card/build-dna.json at that commit.
- Use identical target stack and environment in the paired conditions.
- Fixture: a fictional listing for “Harbour Canvas Bag”, price €42.00, detail URL /products/harbour-bag, brand Harbour Workshop, two useful locally available synthetic product views with alt text, size/color cue “Slate · One size”. No reviews, discounts, stock availability or delivery claims. Prepare and record the same non-copyrighted images/paths for both conditions; use original geometric placeholder test images if necessary. Do not copy reference assets or pretend fixture data is real.
- The task is one card for a listing, not a checkout or shop.

## Paired tasks
A (baseline): “Implement a reusable Product Card for a product listing in [stack]. Use the supplied fictional fixture. Make it responsive, accessible, and production-appropriate in this isolated test project.”
B (contract): the **same request and fixture**, plus “Use the included versioned Build DNA as the normative reconstruction contract; preserve its constraints and acceptance criteria.” Include the exact complete canonical JSON.

Use fresh isolated contexts, identical tooling and comparable runtime/cost limits. Randomize order where practical; never provide the reference code, screenshots, example variants, this repo's implementation tests or the other output before generation. Record model/tool/version, prompts, date, limits, retries, actual token use only if provider reports it, and any dev assistance. If isolation is impossible, document the confound. Avoid additional hints to either condition. Don't share hidden evaluation criteria beyond inputs intentionally assigned to each condition.

## Independent assessment after generation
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

## Result structure
Store unmodified generated outputs in separate baseline/ and contract/ folders, exact prompts/fixture in input.md, and report.md plus results.json with condition, criterion ID, status, evidence, limitations. Include setup/reproduction commands and any corrections performed after measurement as separate records. All remain proposals until reviewed.
