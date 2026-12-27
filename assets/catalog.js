'use strict';
const search = document.querySelector('#catalog-search');
const groups = [
  { element: document.querySelector('#contract-group'), cards: [...document.querySelectorAll('#catalog-cards [data-search]')] },
  { element: document.querySelector('#previews'), cards: [...document.querySelectorAll('#preview-cards [data-search]')] }
];
const status = document.querySelector('#catalog-status');
const topics = [...document.querySelectorAll('[data-topic-group]')];
let savedOpen = null;
const normalize = text => text.toLocaleLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
function filterCatalog() {
  const tokens = normalize(search.value).trim().split(/\s+/).filter(Boolean);
  if (tokens.length && savedOpen === null) savedOpen = topics.map(topic => topic.open);
  let count = 0;
  for (const group of groups) {
    let visible = 0;
    for (const card of group.cards) {
      const text = normalize(card.dataset.search + ' ' + card.textContent);
      card.hidden = !tokens.every(token => text.includes(token));
      if (!card.hidden) visible++;
    }
    group.element.hidden = visible === 0;
    count += visible;
  }
  for (const [i, topic] of topics.entries()) {
    topic.hidden = !topic.querySelector('article:not([hidden])');
    if (tokens.length) topic.open = !topic.hidden;
    else if (savedOpen !== null) topic.open = savedOpen[i];
  }
  if (!tokens.length) savedOpen = null;
  status.textContent = tokens.length ? count + ' Treffer' : groups[0].cards.length + ' dokumentierte Bausteine · ' + groups[1].cards.length + ' Anschauungsbeispiele';
}
search.addEventListener('input', filterCatalog);
filterCatalog();
// Deep links from a study page open its collection, even when originally collapsed.
function revealTopic() {
  const id = location.hash.slice(1);
  const target = document.getElementById(id);
  if (target && target.matches('[data-topic-group]')) target.open = true;
}
window.addEventListener('hashchange', revealTopic);
revealTopic();

// The plain text prompt remains selectable without JavaScript or clipboard access.
const startPrompt=document.querySelector('#start-prompt');
const copyStart=document.querySelector('#copy-start');
if(startPrompt && copyStart){
  copyStart.hidden=false;
  copyStart.addEventListener('click',async()=>{
    try{
      await navigator.clipboard.writeText(startPrompt.value);
      document.querySelector('#start-status').textContent='Startprompt kopiert.';
    }catch{
      startPrompt.focus();startPrompt.select();
      document.querySelector('#start-status').textContent='Bitte den markierten Startprompt manuell kopieren.';
    }
  });
}
