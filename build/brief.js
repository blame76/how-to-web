import { nonEmptyText, fetchCanonical, makeBrief, formatBuildBrief, formatReviewBrief, copyToClipboard, downloadText } from '../assets/brief-core.js';

const byId = id => document.getElementById(id);
const select = byId('contract-select');
const form = byId('decision-form');
const controls = ['copy-brief','download-brief','download-json','copy-review','download-review','reset-review'];
const publishedRoot = 'https://blame76.github.io/how-to-web/';
const root = new URL('../', location.href);
let entries = new Map(), current = null, payload = null, requestController = null;
let questionFields = [];

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function safePath(value) {
  // Catalog assets are intentionally limited to relative directories within the repository.
  return typeof value === 'string' && /^(?:[a-z0-9][a-z0-9-]*\/)+$/.test(value);
}

function assertCatalog(data) {
  if (!data || data.format !== 'how-to-web-catalog' || data.version !== '0.1' ||
      !Array.isArray(data.entries) || !data.entries.length) throw new Error('Invalid catalog');
  const map = new Map();
  for (const entry of data.entries) {
    if (!entry || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(entry.id) ||
        !nonEmptyText(entry.title) || !nonEmptyText(entry.intent) || !safePath(entry.reference) ||
        (entry.specialized_builder !== undefined && !safePath(entry.specialized_builder)) ||
        map.has(entry.id)) throw new Error('Invalid catalog entry');
    map.set(entry.id, entry);
  }
  return map;
}

function setEnabled(enabled) {
  for (const id of controls) byId(id).disabled = !enabled;
}

function clear(message) {
  current = null; payload = null; questionFields = [];
  setEnabled(false);
  byId('contract-summary').hidden = true;
  byId('decisions').hidden = true;
  byId('question-list').replaceChildren();
  byId('review-checklist').replaceChildren(element('p','Wähle einen Vertrag, um seine Abnahmekriterien zu sehen.'));
  byId('brief').value = message || 'Wähle einen Vertrag, um eine Anleitung zu erstellen.';
  byId('export-status').textContent = '';
  byId('review-status').textContent = '';
  byId('review-fallback').hidden = true;
}

function questionsFor(dna) {
  // Only surface existing contractual questions/data. No new required domain decisions.
  const groups = [
    ['Musterauswahl', dna.selection_gate?.question ? [dna.selection_gate.question] : []],
    ['Aufgabenentscheidung', dna.task_contract?.required_decisions],
    ['Benötigte Daten', dna.data_contract?.required],
    ['Entscheidung zur Wiederholung', dna.retry_contract?.required_decisions],
    ['Seitenidentität', dna.identity_contract?.required]
  ];
  return groups.flatMap(([group, items]) => Array.isArray(items) ?
    items.filter(nonEmptyText).map(question => ({ group, question })) : []);
}

function renderQuestions(dna) {
  const area = byId('question-list');
  area.replaceChildren();
  questionFields = questionsFor(dna).map((question, index) => {
    const id = 'decision-' + index;
    const field = element('div', '', 'field');
    const label = element('label', question.group + ': ' + question.question);
    label.htmlFor = id;
    const input = document.createElement('textarea');
    input.id = id; input.rows = 2; input.maxLength = 1000;
    input.placeholder = 'Unbekannt / vor Umsetzung nachfragen';
    field.append(label, input); area.append(field);
    return { ...question, input };
  });
  byId('contract-questions').hidden = questionFields.length === 0;
}

function decisions() {
  const goal = byId('goal').value.trim(), stack = byId('technology').value, context = byId('context').value.trim();
  const answers = questionFields.map(q => ({
    group: q.group, question: q.question, answer: q.input.value.trim() || null
  }));
  const unresolved = [];
  if (!goal) unresolved.push('Projektziel / tatsächliche Aufgabe');
  if (!stack || stack === 'Andere – im Kontext angeben' && !context) unresolved.push('Zieltechnik oder bestehendes Projekt');
  for (const answer of answers) if (!answer.answer) unresolved.push(answer.group + ': ' + answer.question);
  return { goal: goal || null, target_stack: stack || null, project_context: context || null, answers, unresolved };
}

function updateBrief() {
  if (!current) return;
  const selected = decisions();
  payload = makeBrief(current.dna, publishedRoot + current.entry.reference + 'build-dna.json', selected);
  byId('brief').value = formatBuildBrief(payload);
  byId('open-decisions').textContent = selected.unresolved.length + ' offene Entscheidung(en) im Export.';
}

function reviewProgress() {
  const inputs = byId('review-checklist').querySelectorAll('input[type="checkbox"]');
  byId('review-status').textContent = Array.from(inputs).filter(input => input.checked).length + ' von ' + inputs.length + ' Prüfungen als geprüft markiert.';
}

function renderChecklist(dna) {
  const target = byId('review-checklist');
  target.replaceChildren();
  dna.acceptance.forEach((criterion,index) => {
    const row = element('div','','choice');
    const input = document.createElement('input'); input.type = 'checkbox'; input.id = 'criterion-' + index;
    input.addEventListener('change', reviewProgress);
    const label = element('label',criterion); label.htmlFor = input.id;
    row.append(input,label); target.append(row);
  });
  reviewProgress();
}

async function load(id) {
  requestController?.abort();
  const controller = new AbortController();
  requestController = controller;
  clear();
  const entry = entries.get(id);
  if (!entry) {
    byId('load-status').textContent = id ? 'Unbekannter Vertrag. Wähle einen verfügbaren Baustein.' : 'Wähle einen Baustein.';
    return;
  }
  byId('load-status').textContent = 'Verbindlicher Vertrag wird geladen …';
  try {
    const reference = new URL(entry.reference,root);
    const dna = await fetchCanonical(new URL('build-dna.json',reference),entry.id,controller.signal);
    if (controller.signal.aborted) return;
    if (dna.title !== entry.title) throw new Error('Catalog title mismatch');
    current = { entry,dna };
    byId('contract-title').textContent = dna.title;
    byId('contract-purpose').textContent = dna.purpose;
    byId('contract-status').textContent = 'Vertrag ' + dna.version + ' · ' + dna.status + '. Der Status ist keine Zertifizierung; prüfe die Zielimplementierung.';
    byId('reference-link').href = reference;
    byId('contract-link').href = new URL('build-dna.json',reference);
    byId('specialized-link').hidden = !entry.specialized_builder;
    if (entry.specialized_builder) byId('specialized-link').href = new URL(entry.specialized_builder,root);
    byId('contract-summary').hidden = false;
    byId('decisions').hidden = false;
    byId('load-status').textContent = 'Vollständiger verbindlicher Vertrag geladen.';
    renderQuestions(dna); renderChecklist(dna); updateBrief(); setEnabled(true);
  } catch {
    if (controller.signal.aborted) return;
    clear('Der verbindliche Vertrag konnte nicht geladen oder validiert werden. Es wurde keine unvollständige Anleitung erstellt.');
    byId('load-status').textContent = 'Vertrag nicht verfügbar. Export deaktiviert.';
  }
}

async function init() {
  try {
    const response = await fetch(new URL('catalog.json',root));
    if (!response.ok) throw new Error('Catalog unavailable');
    entries = assertCatalog(await response.json());
    for (const entry of entries.values()) {
      const option = element('option', entry.intent);
      option.value = entry.id;
      select.append(option);
    }
    select.disabled = false;
    const requested = new URLSearchParams(location.search).get('id') || '';
    if (entries.has(requested)) select.value = requested;
    load(requested);
  } catch {
    clear('Der Katalog ist nicht verfügbar. Es wurde keine Anleitung erstellt.');
    byId('load-status').textContent = 'Katalog nicht verfügbar. Lies stattdessen die ursprünglichen Referenzen.';
  }
}
select.addEventListener('change', () => {
  // Never reuse task-specific answers or checks after switching the canonical contract.
  form.reset();
  load(select.value);
});
form.addEventListener('input', updateBrief);
form.addEventListener('change', updateBrief);
form.addEventListener('submit', event => event.preventDefault());

byId('copy-brief').addEventListener('click', async () => {
  if (!payload) return;
  if (await copyToClipboard(byId('brief').value)) byId('export-status').textContent = 'Bauanleitung kopiert.';
  else { byId('brief').focus(); byId('brief').select(); byId('export-status').textContent = 'Zwischenablage nicht verfügbar. Kopiere den ausgewählten Text manuell.'; }
});
byId('download-brief').addEventListener('click', () => {
  if (payload) downloadText(current.dna.id + '-build-brief.md',byId('brief').value,'text/markdown;charset=utf-8');
});
byId('download-json').addEventListener('click', () => {
  if (payload) downloadText(current.dna.id + '-build-brief.json',JSON.stringify(payload,null,2),'application/json;charset=utf-8');
});
byId('copy-review').addEventListener('click', async () => {
  if (!current) return;
  const review = formatReviewBrief(current.dna);
  if (await copyToClipboard(review)) byId('review-status').textContent = 'Prüfanleitung kopiert.';
  else {
    byId('review-fallback').hidden = false;
    byId('review-text').value = review; byId('review-text').focus(); byId('review-text').select();
    byId('review-status').textContent = 'Zwischenablage nicht verfügbar. Kopiere die ausgewählte Prüfanleitung manuell.';
  }
});
byId('download-review').addEventListener('click', () => {
  if (current) downloadText(current.dna.id + '-review.md',formatReviewBrief(current.dna),'text/markdown;charset=utf-8');
});
byId('reset-review').addEventListener('click', () => {
  for (const item of byId('review-checklist').querySelectorAll('input[type="checkbox"]')) item.checked = false;
  if (current) reviewProgress();
});
init();
