import { fetchCanonical, makeBrief, formatBuildBrief, formatReviewBrief, copyToClipboard, downloadText } from '../../assets/brief-core.js';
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
  payload = makeBrief(dna, source, s);
  brief.value = formatBuildBrief(payload);
}
async function copyText(value, fallbackElement) {
  if (await copyToClipboard(value)) status.textContent = 'Copied. Paste into your preferred AI or share with a developer.';
  else {
    fallbackElement.focus(); fallbackElement.select();
    status.textContent = 'Clipboard unavailable. The text is selected; copy it manually.';
  }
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
    dna = await fetchCanonical(ref, 'product-card');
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
byId('download-brief').addEventListener('click', () => downloadText('product-card-build-brief.md', brief.value, 'text/markdown;charset=utf-8'));
byId('download-json').addEventListener('click', () => downloadText('product-card-build-brief.json', JSON.stringify(payload, null, 2), 'application/json;charset=utf-8'));
byId('copy-review').addEventListener('click', async () => {
  const review = formatReviewBrief(dna);
  if (await copyToClipboard(review)) {
    byId('check-status').textContent = 'Review brief copied.';
  } else {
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

