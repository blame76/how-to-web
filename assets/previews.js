'use strict';
const copy = document.querySelector('#copy-draft');
const promptField = document.querySelector('#draft-prompt');
const status = document.querySelector('#copy-status');
if (copy && promptField && status) {
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(promptField.value); status.textContent = 'Bauanregung kopiert.'; }
    catch { promptField.focus(); promptField.select(); status.textContent = 'Zwischenablage nicht verfügbar. Kopiere den ausgewählten Text manuell.'; }
  });
}
const trigger = document.querySelector('[data-dialog-open]');
const dialog = document.querySelector('dialog.preview-dialog');
if (trigger && dialog && typeof dialog.showModal === 'function') {
  trigger.hidden = false;
  trigger.addEventListener('click', () => { if (!dialog.open) dialog.showModal(); });
  dialog.addEventListener('close', () => trigger.focus());
}
