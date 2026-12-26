'use strict';
// All demo actions are local, never contact a backend; feature-specific controls only.
const sample = document.querySelector('.demo-sample');
if (sample) {
  const status = sample.querySelector('[data-demo-status]');
  const announce = (text) => { if (status) status.textContent = text; };
  const form = sample.querySelector('[data-demo-form]');
  if (form) {
    // No named fields or external action: submission is local only.
    form.addEventListener('submit', event => { event.preventDefault(); announce('Lokale Prüfung erfolgreich. Es wurde nichts versendet.'); });
    form.addEventListener('reset', () => announce('Beispiel zurückgesetzt.'));
  }
  const range = sample.querySelector('[data-demo-range], [data-demo-panel-size]');
  if (range) range.addEventListener('input', () => {
    const output = sample.querySelector('[data-demo-value]');
    if (output) output.value = range.value + ' %';
    if (range.hasAttribute('data-demo-panel-size')) sample.querySelector('.demo-resize').style.setProperty('--demo-left', range.value + '%');
  });
  const filter = sample.querySelector('[data-demo-filter]');
  if (filter) filter.addEventListener('input', () => {
    const query = filter.value.trim().toLocaleLowerCase('de');
    let count = 0;
    for (const item of sample.querySelectorAll('[data-demo-items] li')) { item.hidden = !item.textContent.toLocaleLowerCase('de').includes(query); if (!item.hidden) count++; }
    announce(count + ' Treffer. Keine Aktion ausgeführt.');
  });
  sample.addEventListener('click', async event => {
    const button = event.target.closest('button[data-demo-action]');
    if (!button || !sample.contains(button)) return;
    switch (button.dataset.demoAction) {
      case 'message': announce(button.dataset.message); break;
      case 'toast': announce('Demo: Meldung angezeigt.'); break;
      case 'toggle': {
        const next = button.getAttribute('aria-pressed') !== 'true';
        button.setAttribute('aria-pressed', String(next)); announce(next ? 'An' : 'Aus'); break;
      }
      case 'copy': {
        const value = sample.querySelector('#demo-copy-value');
        try { await navigator.clipboard.writeText(value.value); announce('Beispieltext kopiert.'); }
        catch { value.focus(); value.select(); announce('Nicht kopiert. Bitte manuell kopieren.'); }
        break;
      }
      case 'swap': {
        const list = sample.querySelector('[data-demo-sort]');
        list.append(list.firstElementChild);
        announce('Neue Reihenfolge: ' + [...list.children].map(el => el.textContent).join(', ')); break;
      }
      case 'more': {
        const list = sample.querySelector('[data-demo-list]');
        for (let i=0;i<2;i++) { const item = document.createElement('li'); item.textContent = 'Beispieleintrag ' + (list.children.length + 1); list.append(item); }
        button.disabled = true; announce('Zwei Einträge hinzugefügt. Ende der lokalen Beispielliste.'); break;
      }
      case 'sort': {
        const head = button.closest('th');
        const asc = head.getAttribute('aria-sort') !== 'ascending';
        const body = sample.querySelector('tbody');
        [...body.rows].sort((a,b) => (Number(a.cells[1].textContent) - Number(b.cells[1].textContent)) * (asc ? 1 : -1)).forEach(row => body.append(row));
        head.setAttribute('aria-sort', asc ? 'ascending' : 'descending'); announce(asc ? 'Aufsteigend' : 'Absteigend'); break;
      }
      case 'page': {
        const texts = {1:'Werkstattnotiz',2:'Materialliste',3:'Auftragsübersicht'};
        const n = button.dataset.page;
        if (!Object.hasOwn(texts,n)) break;
        sample.querySelector('[data-demo-page]').textContent = 'Seite ' + n + ': ' + texts[n];
        for (const item of sample.querySelectorAll('[data-demo-action=page]')) item === button ? item.setAttribute('aria-current','page') : item.removeAttribute('aria-current');
        announce('Seite ' + n + ' von 3.'); break;
      }
    }
  });
  const tabs = sample.querySelector('[data-demo-tabs]');
  if (tabs) {
    const buttons = [...tabs.querySelectorAll('[role=tab]')];
    const select = (tab) => {
      for (const button of buttons) {
        const active = button === tab;
        button.setAttribute('aria-selected', String(active)); button.tabIndex = active ? 0 : -1;
        document.getElementById(button.getAttribute('aria-controls')).hidden = !active;
      }
    };
    for (const button of buttons) {
      button.addEventListener('click', () => select(button));
      button.addEventListener('keydown', event => {
        let i = buttons.indexOf(button);
        if (event.key === 'ArrowRight') i = (i+1)%buttons.length;
        else if (event.key === 'ArrowLeft') i = (i+buttons.length-1)%buttons.length;
        else if (event.key === 'Home') i=0;
        else if (event.key === 'End') i=buttons.length-1;
        else return;
        event.preventDefault(); select(buttons[i]); buttons[i].focus();
      });
    }
  }
  const confirmDialog = sample.querySelector('dialog');
  if (confirmDialog) {
    sample.querySelector('[data-dialog-open]').addEventListener('click', () => { confirmDialog.returnValue = ''; });
    confirmDialog.addEventListener('close', () => announce(confirmDialog.returnValue === 'confirm' ? 'Verwerfen bestätigt (Demo). Keine Daten verändert.' : 'Beispiel abgebrochen.'));
  }
}
