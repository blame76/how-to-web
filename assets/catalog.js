'use strict';
const search = document.querySelector('#catalog-search');
const groups = [
  { element: document.querySelector('#contract-group'), cards: [...document.querySelectorAll('#catalog-cards [data-search]')] },
  { element: document.querySelector('#previews'), cards: [...document.querySelectorAll('#preview-cards [data-search]')] }
];
const status = document.querySelector('#catalog-status');
function filterCatalog() {
  const tokens = search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  let count = 0;
  for (const group of groups) {
    let visible = 0;
    for (const card of group.cards) {
      const text = (card.dataset.search + ' ' + card.textContent).toLowerCase();
      card.hidden = !tokens.every(token => text.includes(token));
      if (!card.hidden) visible++;
    }
    group.element.hidden = visible === 0;
    count += visible;
  }
  status.textContent = tokens.length ? count + (count === 1 ? ' result' : ' results') : groups[0].cards.length + ' documented building blocks · ' + groups[1].cards.length + ' illustrated examples';
}
search.addEventListener('input', filterCatalog);
filterCatalog();
