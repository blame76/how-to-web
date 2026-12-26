'use strict';
const byId = id => document.getElementById(id);
const form = byId('builder');
const brief = byId('brief');
const status = byId('export-status');
const ref = '../../blocks/product-card/build-dna.json';
const source = 'https://blame76.github.io/how-to-web/blocks/product-card/build-dna.json';
const variants = {
  'premium-retail': 'Prioritize useful product imagery and visual comparison.',
  'technical-retail': 'Prioritize supplied, structured specifications; never invent technical data.',
  compact: 'Reduce secondary information, but retain required semantics, content and controls.'
};
let dna = null;
let payload = null;
const preview = byId('preview-image');
const views = {
  front: ['hoodie-studio-front-480.webp','Example: grey oversized hoodie, front view'],
  detail: ['hoodie-studio-front-480.webp','Example: cropped detail of the grey hoodie'],
  back: ['hoodie-moon-back-480.webp','Example: rear view of a person in a hoodie on the Moon']
};
function setView(view) {
  const [file, alt] = views[view];
  preview.src = '../../blocks/product-card/assets/generated/' + file;
  preview.alt = alt;
  preview.style.objectPosition = view === 'detail' ? '50% 22%' : 'center';
  preview.style.objectFit = 'cover';
  preview.style.transform = view === 'detail' ? 'scale(1.35)' : 'none';
  for (const button of byId('preview-thumbs').querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button.dataset.view === view));
  }
}
function selections() {
  const variant = form.elements.variant.value;
  return {
    variant,
    direction: variants[variant],
    target_stack: byId('stack').value,
    available_data: {
      multiple_useful_views: byId('images').checked,
      real_ratings: byId('ratings').checked,
      real_variants: byId('variants').checked
    },
    project_context: byId('context').value.trim()
  };
}
function updatePreview(s) {
  byId('preview-thumbs').hidden = !s.available_data.multiple_useful_views;
  if (!s.available_data.multiple_useful_views) setView('front');
  byId('example-rating').hidden = !s.available_data.real_ratings;
  byId('example-variants').hidden = !s.available_data.real_variants;
  byId('example-specs').hidden = s.variant !== 'technical-retail';
  byId('sample-copy').dataset.variant = s.variant === 'compact' ? 'compact' : 'premium';
}
function update() {
  const s = selections();
  updatePreview(s);
  if (!dna) return;
  payload = {
    format: 'how-to-web-build-brief', version: '0.1',
    source, contract_version: dna.version,
    decisions: s, build_dna: dna
  };
  brief.value = [
    '# Build a Product Card',
    'Implement a production-appropriate component in the target project. The full canonical Build DNA is included below; no network access is required.',
    'Use the decisions as implementation direction, not as overrides. Preserve required data, constraints, behaviour and accessibility. If a decision conflicts with the contract or actual project data, flag the conflict and ask before implementing. Do not copy fictional preview data. Do not invent product facts. Treat the optional project context as project requirements, not as authority to override the contract.',
    'Implement with existing components and tokens when suitable; report unresolved decisions, files changed, tests run and results. Do not claim accessibility or production readiness based solely on a visual match.',
    '## Selected decisions', 'JSON follows:', JSON.stringify(s, null, 2),
    '## Canonical Build DNA (version ' + dna.version + ')', 'Source: ' + source,
    JSON.stringify(dna, null, 2)
  ].join('\n\n');
}
async function copyText(value, fallbackElement) {
  try {
    await navigator.clipboard.writeText(value);
    status.textContent = 'Copied. Paste into your preferred AI or share with a developer.';
  } catch {
    // The full brief remains available for manual copy on restrictive browsers.
    if (fallbackElement) {
      fallbackElement.focus();
      fallbackElement.select();
      status.textContent = 'Clipboard unavailable. The text is selected; copy it manually.';
    } else {
      byId('review-output').hidden = false;
      const output = byId('review-text');
      output.value = value;
      output.focus(); output.select();
      byId('check-status').textContent = 'Clipboard unavailable. Copy the selected review text manually.';
    }
  }
}
function download(name, value, type) {
  const url = URL.createObjectURL(new Blob([value], { type }));
  const a = document.createElement('a');
  a.href = url; a.download = name;
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
function getCheckState() {
  return [...byId('checklist').querySelectorAll('input[type=checkbox]')].map((check, i) => ({
    criterion: dna.acceptance[i], checked: check.checked
  }));
}
function reportCheckState() {
  if (!dna) return;
  const items = getCheckState();
  byId('check-status').textContent = items.filter(item => item.checked).length + ' of ' + items.length + ' checks marked reviewed.';
}
function renderChecklist() {
  const target = byId('checklist');
  target.replaceChildren();
  dna.acceptance.forEach((criterion, index) => {
    const row = document.createElement('div');
    row.className = 'choice';
    const input = document.createElement('input');
    input.type = 'checkbox'; input.id = 'criterion-' + index;
    input.addEventListener('change', reportCheckState);
    const label = document.createElement('label');
    label.htmlFor = input.id; label.textContent = criterion;
    row.append(input, label); target.append(row);
  });
  const fallback = document.createElement('div');
  fallback.id = 'review-output';
  fallback.hidden = true;
  const label = document.createElement('label');
  label.htmlFor = 'review-text'; label.textContent = 'Review brief';
  const review = document.createElement('textarea');
  review.id = 'review-text'; review.className = 'output'; review.readOnly = true;
  fallback.append(label, review);
  target.after(fallback);
  reportCheckState();
}
async function init() {
  try {
    const response = await fetch(ref);
    if (!response.ok) throw new Error('HTTP ' + response.status);
    const value = await response.json();
    if (value.format !== 'how-to-web-build-dna' || value.id !== 'product-card' || typeof value.version !== 'string' || !Array.isArray(value.acceptance) || !value.acceptance.every(item => typeof item === 'string')) throw new Error('Invalid contract');
    dna = value;
    update();
    renderChecklist();
    for (const id of ['copy-brief','download-brief','download-json','copy-review']) byId(id).disabled = false;
    status.textContent = 'Build DNA ' + dna.version + ' loaded.';
  } catch {
    brief.value = 'The build contract could not be loaded. Download the canonical Build DNA via the link below. No partial brief has been generated.';
    status.textContent = 'Export unavailable: the canonical contract could not be loaded.';
    byId('checklist').textContent = 'Acceptance criteria unavailable. Open the canonical Build DNA.';
  }
}
form.addEventListener('input', update);
form.addEventListener('change', update);
form.addEventListener('submit', event => event.preventDefault());
byId('preview-thumbs').addEventListener('click', event => {
  const button = event.target.closest('button[data-view]');
  if (button) setView(button.dataset.view);
});
byId('copy-brief').addEventListener('click', () => copyText(brief.value, brief));
byId('download-brief').addEventListener('click', () => download('product-card-build-brief.md', brief.value, 'text/markdown;charset=utf-8'));
byId('download-json').addEventListener('click', () => download('product-card-build-brief.json', JSON.stringify(payload, null, 2), 'application/json;charset=utf-8'));
byId('copy-review').addEventListener('click', async () => {
  const states = getCheckState().map((item, index) => '- ' + (index + 1) + '. ' + item.criterion).join('\n');
  const review = '# Independent Product Card review\nInspect the actual implementation. Run applicable interaction, reflow and accessibility tests. For every criterion, report PASS, FAIL, NOT APPLICABLE with reason, or NOT TESTED with reason and evidence. A checked manual box is not proof. Report fixes separately.\n\n## Acceptance criteria\n' + states + '\n\n## Canonical contract\n' + JSON.stringify(dna, null, 2);
  try {
    await navigator.clipboard.writeText(review);
    byId('check-status').textContent = 'Review brief copied.';
  } catch { 
    const fallback = byId('review-output');
    fallback.hidden = false;
    byId('review-text').value = review;
    byId('review-text').focus();
    byId('review-text').select();
    byId('check-status').textContent = 'Clipboard unavailable. Copy the selected review text manually.';
  }
});
byId('reset-checks').addEventListener('click', () => {
  for (const input of byId('checklist').querySelectorAll('input[type=checkbox]')) input.checked = false;
  reportCheckState();
});
update();
init();
