const $=id=>document.getElementById(id);
function collapse(){ $('mega').hidden=true;$('mega-toggle').setAttribute('aria-expanded','false'); }
$('mega-toggle').addEventListener('click',()=>{$('mega').hidden=!$('mega').hidden;$('mega-toggle').setAttribute('aria-expanded',String(!$('mega').hidden));});
$('nav').addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('mega').hidden){collapse();$('mega-toggle').focus();}});
$('nav').addEventListener('focusout',e=>{if(!$('nav').contains(e.relatedTarget))collapse();});
for(const button of document.querySelectorAll('[data-view]'))button.addEventListener('click',()=>{
  const view=button.dataset.view;const image=$('product-image');
  image.src='../product-card/fixture/'+view+'-480.svg';image.srcset='../product-card/fixture/'+view+'-240.svg 240w, ../product-card/fixture/'+view+'-480.svg 480w';
  image.alt='Fiktive Tasche, '+button.textContent;
  for(const other of document.querySelectorAll('[data-view]'))other.setAttribute('aria-pressed',String(other===button));
});
const values=['Zuschnitt','Nähen','Kontrolle'];let active=-1,committed=null;const q=$('query'),options=$('options');
function close(){options.hidden=true;q.setAttribute('aria-expanded','false');q.removeAttribute('aria-activedescendant');active=-1;}
function populate(){options.replaceChildren();active=-1;q.removeAttribute('aria-activedescendant');
 for(const value of values.filter(v=>v.toLowerCase().includes(q.value.toLowerCase()))){
   const li=document.createElement('li');li.id='option-'+values.indexOf(value);li.setAttribute('role','option');li.setAttribute('aria-selected',String(committed===value));li.textContent=value;
   li.addEventListener('pointerdown',e=>e.preventDefault());li.addEventListener('click',()=>choose(li));options.append(li);
 }options.hidden=!options.children.length;q.setAttribute('aria-expanded',String(!options.hidden));}
function choose(li){committed=li.textContent;q.value=committed;$('selection').textContent='Ausgewählt: '+committed;close();}
q.addEventListener('input',()=>{committed=null;$('selection').textContent='Keine Auswahl.';populate();});
q.addEventListener('keydown',e=>{
 if(e.key==='Escape'){close();return;}
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){
  if(options.hidden)populate();if(options.hidden)return;e.preventDefault();
  const items=Array.from(options.children);active=e.key==='ArrowDown'?Math.min(active+1,items.length-1):active<0?items.length-1:Math.max(active-1,0);
  items.forEach((item,i)=>item.classList.toggle('active',i===active));q.setAttribute('aria-activedescendant',items[active].id);items[active].scrollIntoView({block:'nearest'});
 }else if(e.key==='Enter'&&!options.hidden&&active>=0){e.preventDefault();choose(options.children[active]);}
});
q.addEventListener('blur',close);
$('dialog-open').addEventListener('click',()=>$('dialog').showModal());
$('dialog').addEventListener('close',()=>{if($('dialog').returnValue==='confirm'){q.value='';committed=null;$('selection').textContent='Keine Auswahl.';close();}$('dialog').returnValue='';$('dialog-open').focus();});
let position=0;const slides=Array.from(document.querySelectorAll('[data-slide]'));
function rotate(delta){position=(position+delta+slides.length)%slides.length;slides.forEach((slide,i)=>slide.hidden=i!==position);$('position').textContent='Einblick '+(position+1)+' von '+slides.length;}
$('previous').addEventListener('click',()=>rotate(-1));$('next').addEventListener('click',()=>rotate(1));
let pending=false,unknown=false;
$('request').addEventListener('submit',async e=>{
 e.preventDefault();if(pending||unknown)return;const snapshot={note:$('note').value,scenario:$('scenario').value};pending=true;
 $('note').readOnly=true;$('scenario').disabled=true;$('submit').setAttribute('aria-disabled','true');$('note').removeAttribute('aria-invalid');$('field-error').textContent='';$('form-status').textContent='Lokale Prüfung läuft …';
 // A deliberately simulated local service, not a production server.
 await new Promise(resolve=>setTimeout(resolve,250));
 pending=false;$('note').readOnly=false;$('scenario').disabled=false;$('submit').removeAttribute('aria-disabled');
 if(snapshot.scenario==='invalid'){$('note').setAttribute('aria-invalid','true');$('field-error').textContent='Der Testdienst verlangt eine andere Notiz.';$('form-status').textContent='Eingabe korrigieren.';}
 else if(snapshot.scenario==='failure')$('form-status').textContent='Dienstfehler. Keine Verarbeitung; bewusst erneut versuchen möglich.';
 else if(snapshot.scenario==='unknown'){unknown=true;$('submit').setAttribute('aria-disabled','true');$('form-status').textContent='Ausgang ungewiss; nicht erneut senden. Prüfe den Zustand des Dienstes außerhalb dieser Demo.';}
 else $('form-status').textContent='Fiktive Testanfrage erfolgreich abgeschlossen.';
});
