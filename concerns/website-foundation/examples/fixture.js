'use strict';
const form=document.querySelector('#test-form');
const fields=document.querySelector('#fields');
const topic=document.querySelector('#topic');
const error=document.querySelector('#topic-error');
const status=document.querySelector('#status');
form.addEventListener('submit',event=>{
  event.preventDefault();
  status.textContent='';
  const value=topic.value.trim();
  if(!value){
    topic.setAttribute('aria-invalid','true');
    error.textContent='Gib ein Testthema ein.';
    topic.focus();
    status.textContent='Die lokale Prüfung konnte nicht abgeschlossen werden.';
    return;
  }
  topic.removeAttribute('aria-invalid');
  error.textContent='';
  status.textContent='Lokale Prüfung erfolgreich. Es wurde nichts versendet.';
});
form.noValidate=true;
fields.disabled=false;
