import { assertProfile } from './project-profile.js';
import { assertCanonical, copyToClipboard, downloadText } from './brief-core.js';
const $=id=>document.getElementById(id);
const base=new URL('../',location.href);
const allowedPath=/^(?:(?:blocks|elements|patterns|concerns)\/(?:[a-z0-9-]+\/)+build-dna\.json|contract-drafts\/[a-z0-9-]+\.json)$/;
let entries=[], selected=new Set(), payload=null, revision=0;
function invalidate(){
  revision++; payload=null; $('output').value=''; $('export-status').textContent='';
  for(const id of ['copy','download','json']) $(id).disabled=true;
  $('status').textContent='';
}
function render(){
  const query=$('search').value.toLocaleLowerCase('de').trim().split(/\s+/).filter(Boolean);
  const rows=entries.filter(e=>($('allow-drafts').checked||e.maturity==='canonical')&&query.every(q=>[e.id,e.title,e.intent,...e.keywords].join(' ').toLocaleLowerCase('de').includes(q)));
  $('choices').replaceChildren();
  for(const e of rows){
    const row=document.createElement('div'); row.className='choice';
    const input=document.createElement('input'); input.type='checkbox'; input.id='select-'+e.id; input.checked=selected.has(e.id);
    input.addEventListener('change',()=>{if(input.checked)selected.add(e.id);else selected.delete(e.id);invalidate();renderSelected();});
    const label=document.createElement('label'); label.htmlFor=input.id; label.append(e.title);
    const small=document.createElement('small'); small.textContent=e.intent+' · '+(e.maturity==='draft'?'Entwurf (nicht freigegeben)':'Verbindlicher Vertrag');label.append(small);
    const link=document.createElement('a'); link.href=new URL(e.reference,base);link.textContent='Referenz';link.setAttribute('aria-label','Referenz: '+e.title);
    row.append(input,label,link);$('choices').append(row);
  }
  $('results').textContent=rows.length+' verfügbare Bausteine.';
  renderSelected();
}
function renderSelected(){
  $('selected').replaceChildren();
  for(const e of entries.filter(e=>selected.has(e.id))){
    const li=document.createElement('li');li.textContent=e.title+(e.maturity==='draft'?' (Entwurf)':'');
    const remove=document.createElement('button');remove.type='button';remove.textContent='Entfernen';remove.setAttribute('aria-label',e.title+' entfernen');remove.addEventListener('click',()=>{selected.delete(e.id);invalidate();render();$('search').focus();});li.append(' ',remove);$('selected').append(li);
  }
  if(!selected.size){const li=document.createElement('li');li.textContent='Keine ausgewählt.';$('selected').append(li);}
  for(const id of ['clear','generate','review']) $(id).disabled=!selected.size;
}
function makeText(data){
  const review=data.mode==='review';
  return [review?'# Projektprüfung':'# Projektbauanleitung',
  'Verwende die vollständigen Verträge unten in der angegebenen Reife. Entwürfe sind keine freigegebenen Verträge; prüfe sie einzeln vor produktiver Nutzung. Kläre offene Entscheidungen und Widersprüche, statt zu raten. Führe gemeinsame Zustands-, Daten-, Tastatur- und Umbruchregeln zusammen; überschreibe niemals einen verbindlichen Vertrag durch einen Entwurf. Keine erfundenen Daten, Ziele, Backend-Garantien oder Prüfergebnisse.',
  review?'Bewerte jedes Abnahmekriterium einzeln: BESTANDEN, NICHT BESTANDEN, NICHT ANWENDBAR oder NICHT GEPRÜFT mit Begründung und konkretem Nachweis.':'Erstelle einen Integrationsplan, implementiere die ausgewählten Bausteine in der Zieltechnik und liefere ausgeführte Tests und offene Entscheidungen. Prüfe insbesondere Fokusübergänge, konkurrierende Navigation, gemeinsame Datenquellen und Fehlerbehandlung.',
  '## Projektkontext\n'+JSON.stringify(data.context,null,2),
  ...data.contracts.map(c=>'## '+c.build_dna.title+' – '+(c.maturity==='draft'?'NICHT FREIGEGEBENER ENTWURF':'Verbindlicher Vertrag')+'\nQuelle: '+c.source+'\nSHA-256: '+c.sha256+'\n'+JSON.stringify(c.build_dna,null,2))].join('\n\n');
}
function currentProfile(){
 return assertProfile({format:'how-to-web-project-profile',version:'0.1',project:$('project-name').value.trim(),goal:$('goal').value.trim(),stack:$('stack').value.trim(),decisions:$('decisions').value.trim(),design_tokens:$('tokens').value.trim()?JSON.parse($('tokens').value):{},constraints:$('constraints').value.split('\n').map(s=>s.trim()).filter(Boolean)});
}
let profileRevision=0;
$('save-profile').addEventListener('click',()=>{
 try{downloadText('how-to-web.config.json',JSON.stringify(currentProfile(),null,2),'application/json');$('profile-status').textContent='Projektprofil zum Herunterladen bereit.';}catch(err){$('profile-status').textContent='Profil nicht gespeichert: '+err.message;}
});
$('profile-file').addEventListener('change',async()=>{
 const ticket=++profileRevision;const file=$('profile-file').files[0];if(!file)return;
 try{
  if(file.size>200000)throw Error('Datei ist zu groß.');
  const p=assertProfile(JSON.parse(await file.text()));if(ticket!==profileRevision)return;
  $('project-name').value=p.project;$('goal').value=p.goal;$('stack').value=p.stack;$('decisions').value=p.decisions;$('tokens').value=JSON.stringify(p.design_tokens,null,2);$('constraints').value=p.constraints.join('\n');
  invalidate();$('profile-status').textContent='Projektprofil geladen.';
 }catch(err){if(ticket===profileRevision)$('profile-status').textContent='Profil nicht geladen: '+err.message;}
});
async function generate(mode){
  invalidate();const ticket=revision; const snapshot=entries.filter(e=>selected.has(e.id));
  let profile;try{profile=currentProfile();}catch(err){$('status').textContent='Ungültiges Projektprofil: '+err.message;return;}
  const context={ziel:profile.goal||null,zieltechnik:profile.stack||null,entscheidungen:profile.decisions||null,projektprofil:profile};
  $('status').textContent='Verträge werden geladen und geprüft …';
  try{
    const contracts=await Promise.all(snapshot.map(async e=>{
      if(!allowedPath.test(e.contract))throw Error('Ungültiger Pfad');
      const source=new URL(e.contract,base);const res=await fetch(source);if(!res.ok)throw Error('Abruf fehlgeschlagen: '+e.title);
      const bytes=await res.arrayBuffer();const actual=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),v=>v.toString(16).padStart(2,'0')).join('');
      if(actual!==e.sha256)throw Error('Veraltete oder widersprüchliche Vertragsdatei: '+e.title);
      const dna=assertCanonical(JSON.parse(new TextDecoder().decode(bytes)),e.id);
      if(dna.status!==e.status || (e.maturity==='draft')!==(dna.status==='draft'))throw Error('Unklarer Vertragsstatus: '+e.title);
      return {id:e.id,maturity:e.maturity,source:source.href,sha256:actual,related:e.related,build_dna:dna};
    }));
    if(ticket!==revision)return;
    payload={format:'how-to-web-project-brief',version:'0.1',mode,context,contracts};
    $('output').value=makeText(payload);
    for(const id of ['copy','download','json'])$(id).disabled=false;
    $('status').textContent=contracts.length+' vollständige Dokumente geladen, davon '+contracts.filter(c=>c.maturity==='draft').length+' ungeprüfte Entwürfe.';
  }catch(error){if(ticket===revision)$('status').textContent='Keine Anleitung erstellt. '+error.message+' Bitte erneut versuchen.';}
}
$('search').addEventListener('input',render);
$('allow-drafts').addEventListener('change',()=>{if(!$('allow-drafts').checked)for(const e of entries)if(e.maturity==='draft')selected.delete(e.id);invalidate();render();});
$('clear').addEventListener('click',()=>{selected.clear();invalidate();render();$('search').focus();});
for(const id of ['project-name','goal','stack','decisions','tokens','constraints'])$(id).addEventListener('input',()=>{profileRevision++;invalidate();});
$('generate').addEventListener('click',()=>generate('build'));
$('review').addEventListener('click',()=>generate('review'));
$('copy').addEventListener('click',async()=>{if(payload)$('export-status').textContent=await copyToClipboard($('output').value)?'Anleitung kopiert.':'Kopieren nicht möglich. Markiere den Text manuell oder lade ihn herunter.';});
$('download').addEventListener('click',()=>{if(payload)downloadText('projektanleitung.txt',$('output').value,'text/plain;charset=utf-8');});
$('json').addEventListener('click',()=>{if(payload)downloadText('projektanleitung.json',JSON.stringify(payload,null,2),'application/json');});
try{
  const res=await fetch(new URL('agents/index.json',base));if(!res.ok)throw Error();
  const index=await res.json();if(index.format!=='how-to-web-agent-index'||index.version!=='0.1'||!Array.isArray(index.entries))throw Error();
  entries=index.entries;
  const ids=new URLSearchParams(location.search).getAll('id');
  for(const e of entries)if(ids.includes(e.id)&&e.maturity==='canonical')selected.add(e.id);
  if(entries.some(e=>ids.includes(e.id)&&e.maturity==='draft')){$('search').value=ids.filter(id=>entries.some(e=>e.id===id&&e.maturity==='draft'))[0];}
  render();
}catch{$('results').textContent='Bibliothek konnte nicht geladen werden. Lade die Seite erneut.';}
