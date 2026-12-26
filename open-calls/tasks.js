import { copyToClipboard, downloadText } from '../assets/brief-core.js';

const list = document.querySelector('#task-list');
const status = document.querySelector('#task-status');
const MAX_PACK_BYTES = 512 * 1024;
const root = new URL('../',location.href);
const safetyFiles = ['AGENTS.md','CONTRIBUTING.md'];
function elem(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}
function makePrompt(manifest, task) {
  const lines = [
    '# Open call ' + task.id + ': ' + task.title,
    'Repository: ' + manifest.repository,
    manifest.instructions,
    'Before starting, retrieve or ask for these exact source files. A website URL is not a substitute for the files if your tool cannot browse: ' + task.input.join(', '),
    'Task: ' + task.work,
    'Permitted output: ' + task.output,
    'Acceptance criteria:\n' + task.acceptance.map(item => '- ' + item).join('\n'),
    'Do not invent results. If you have no repository write access, return a Markdown report that I can save at the permitted path.'
  ];
  if (task.type === 'benchmark') lines.push('Coordinator only: do not give this task or source packet to either generation condition. Prepare isolated input folders and share only the assigned folder; baseline must not see the canonical contract or other output.');
  return lines.join('\n\n');
}
function manualCopy(text, message) {
  document.querySelector('#manual-copy').hidden = false;
  const output = document.querySelector('#task-text');
  output.value = text; output.focus(); output.select();
  status.textContent = message;
}
function safeFile(path) {
  return typeof path === 'string' && path.split('/').every(part => /^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(part) && part !== '.' && part !== '..');
}
async function loadPack(manifest,task) {
  const paths = [...new Set([...safetyFiles,...task.input])];
  if (!paths.every(safeFile)) throw new Error('Invalid source path');
  let bytes = 0;
  const sources = [];
  for (const path of paths) {
    const url = new URL(path,root);
    if (url.origin !== root.origin || !url.href.startsWith(root.href)) throw new Error('Source outside project');
    const response = await fetch(url);
    if (!response.ok) throw new Error('Could not load ' + path);
    if (response.redirected && !response.url.startsWith(root.href)) throw new Error('Source redirected outside project');
    // A static host may return a rendered page or an HTML fallback for a source path.
    // Never pass that off as the exact Markdown, JSON, script or fixture requested.
    const mime = (response.headers.get('content-type') || '').toLowerCase();
    if (!/\.html?$/i.test(path) && mime.includes('text/html')) {
      throw new Error('Expected raw source, received HTML for ' + path + '. Retrieve it directly from the pinned repository commit.');
    }
    const buffer = await response.arrayBuffer();
    bytes += buffer.byteLength;
    if (bytes > MAX_PACK_BYTES) throw new Error('Source pack exceeds 512 KiB. Choose the concise task or retrieve sources separately.');
    const content = new TextDecoder('utf-8',{fatal:true}).decode(buffer);
    const digest = globalThis.crypto?.subtle ? await crypto.subtle.digest('SHA-256',buffer) : null;
    const sha256 = digest ? Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('') : null;
    sources.push({path,source_url:url.href,sha256,content});
  }
  return {
    format:'how-to-web-task-pack',version:'0.1', task_id:task.id,
    repository:manifest.repository, coordinator_only:task.type==='benchmark',
    source_commit:null, source_note:'Hashes refer to the retrieved bytes. The browser does not know the deployed Git commit; the coordinator must pin the source independently.',
    instruction:makePrompt(manifest,task),
    sources
  };
}
async function init() {
  try {
    const response = await fetch('tasks.json');
    if (!response.ok) throw new Error('HTTP ' + response.status);
    const manifest = await response.json();
    if (manifest.format !== 'how-to-web-open-calls' || manifest.version !== '0.1' || !Array.isArray(manifest.tasks)) throw new Error('Invalid manifest');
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
        if (await copyToClipboard(prompt)) status.textContent = task.id + ' copied.';
        else manualCopy(prompt,'Clipboard unavailable. Copy the selected task manually.');
      });
      const pack = elem('button', 'Download source pack');
      pack.type='button';
      pack.setAttribute('aria-label','Download source pack '+task.id);
      pack.addEventListener('click',async()=>{
        pack.disabled=true;
        status.textContent='Loading all required sources for '+task.id+'…';
        try {
          const packet=await loadPack(manifest,task);
          downloadText(task.id+'-source-pack.json',JSON.stringify(packet,null,2),'application/json;charset=utf-8');
          status.textContent=task.id+' complete source pack prepared.';
        } catch (error) {
          status.textContent=task.id+' source pack unavailable. '+error.message+' No partial pack was exported.';
        } finally { pack.disabled=false; }
      });
      if(task.type==='benchmark') article.append(elem('p','Coordinator pack includes the canonical DNA. Never share it with a baseline generation agent.','note'));
      article.append(details,button,pack);
      list.append(article);
    }
    status.textContent = manifest.tasks.length + ' work packets available.';
  } catch {
    list.textContent = 'Could not load tasks. Use the machine-readable tasks link above.';
    status.textContent = 'Task list unavailable.';
  }
}
init();
