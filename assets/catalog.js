'use strict';
const search = document.querySelector('#catalog-search');
const cards = [...document.querySelectorAll('#catalog-cards [data-search]')];
const status = document.querySelector('#catalog-status');
function filterCatalog() {
  const tokens = search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  let count = 0;
  for (const card of cards) {
    const text = (card.dataset.search + ' ' + card.textContent).toLowerCase();
    card.hidden = !tokens.every(token => text.includes(token));
    if (!card.hidden) count++;
  }
  status.textContent = tokens.length ? count + (count === 1 ? ' result' : ' results') : '';
}
search.addEventListener('input', filterCatalog);
filterCatalog();
