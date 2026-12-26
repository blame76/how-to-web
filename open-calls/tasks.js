'use strict';
const list = document.querySelector('#task-list');
const status = document.querySelector('#task-status');
function elem(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}
function makePrompt(manifest, task) {
  return [
    '# Open call ' + task.id + ': ' + task.title,
    'Repository: ' + manifest.repository,
    manifest.instructions,
    'Before starting, retrieve or ask for these exact source files. A website URL is not a substitute for the files if your tool cannot browse: ' + task.input.join(', '),
    'Task: ' + task.work,
    'Permitted output: ' + task.output,
    'Acceptance criteria:\n' + task.acceptance.map(item => '- ' + item).join('\n'),
    'Do not invent results. If you have no repository write access, return a Markdown report that I can save at the permitted path.'
  ].join('\n\n');
}
async function init() {
  try {
    const response = await fetch('tasks.json');
    if (!response.ok) throw new Error('HTTP ' + response.status);
    const manifest = await response.json();
    if (manifest.format !== 'how-to-web-open-calls' || !Array.isArray(manifest.tasks)) throw new Error('Invalid manifest');
    list.replaceChildren();
    for (const task of manifest.tasks) {
      const article = elem('article', '', 'tile task-card');
      const title = elem('h3', task.title); title.id = task.id;
      article.setAttribute('aria-labelledby', task.id);
      article.append(elem('p', task.id + ' · ' + task.type, 'task-id'), title, elem('p', task.scope), elem('p', task.work));
      const details = elem('details');
      details.append(elem('summary', 'Acceptance criteria'));
      const criteria = elem('ul');
      for (const criterion of task.acceptance) criteria.append(elem('li', criterion));
      details.append(criteria, elem('p', 'Output: ' + task.output, 'code-link'));
      const button = elem('button', 'Copy task', 'primary');
      button.type = 'button'; button.setAttribute('aria-label', 'Copy task ' + task.id);
      button.addEventListener('click', async () => {
        const prompt = makePrompt(manifest, task);
        try {
          await navigator.clipboard.writeText(prompt);
          status.textContent = task.id + ' copied.';
        } catch {
          document.querySelector('#manual-copy').hidden = false;
          const output = document.querySelector('#task-text');
          output.value = prompt; output.focus(); output.select();
          status.textContent = 'Clipboard unavailable. Copy the selected task manually.';
        }
      });
      article.append(details,button);
      list.append(article);
    }
    status.textContent = manifest.tasks.length + ' work packets available.';
  } catch {
    list.textContent = 'Could not load tasks. Use the machine-readable tasks link above.';
    status.textContent = 'Task list unavailable.';
  }
}
init();
