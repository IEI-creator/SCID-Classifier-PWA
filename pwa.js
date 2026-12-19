(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const el=$('pwaStatus'), install=$('installApp'), help=$('installHelp'), share=$('shareApp'), sharePanel=$('sharePanel'), updateButton=$('checkUpdate'), notice=$('updateNotice');
  const link='https://iei-creator.github.io/SCID-Classifier-PWA/';
  const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
  const ua=navigator.userAgent||'';
  const ios=/iPhone|iPad|iPod/i.test(ua)||(/Mac/i.test(ua)&&navigator.maxTouchPoints>1);
  const android=/Android/i.test(ua), mac=/Mac/i.test(ua)&&!ios;
  let promptEvent=null, reg=null, failure='', updateMessage='';
  const show=()=>{
    const ready=!!navigator.serviceWorker?.controller;
    el.textContent='PWA 3.2 · '+(standalone()?'App installata':'Browser')+' · '+(ready?'Offline disponibile':'Offline non ancora disponibile')+(failure?' · '+failure:'')+(updateMessage?' · '+updateMessage:'');
    install.hidden=standalone();
    notice.hidden=!reg?.waiting;
    updateButton.disabled=!reg;
  };
  window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();promptEvent=e;show();});
  window.addEventListener('appinstalled',()=>{promptEvent=null;help.hidden=true;show();});
  const mq=matchMedia('(display-mode: standalone)');
  if(mq.addEventListener)mq.addEventListener('change',show);
  function instructions(){
    if(ios)return 'iPhone / iPad: apri il sito in Safari, tocca Condividi, poi Aggiungi alla schermata Home, attiva Apri come app web (se presente) e conferma. Non serve App Store.';
    if(android)return 'Android: apri il sito in Chrome, tocca il menu ⋮ e scegli Installa app oppure Aggiungi alla schermata Home. Se la voce manca, verifica il browser e la connessione.';
    if(mac&&/Safari/i.test(ua)&&!/Chrome|Chromium|Edg/i.test(ua))return 'Mac: in Safari compatibile scegli File → Aggiungi al Dock. In alternativa usa Chrome o Edge.';
    return 'PC / Mac: in Chrome o Edge cerca l’icona di installazione nella barra degli indirizzi oppure la voce Installa app nel menu del browser. Se non disponibile, continua nel browser.';
  }
  install.onclick=async()=>{
    if(promptEvent){const event=promptEvent;promptEvent=null;try{await event.prompt();await event.userChoice;}catch(e){help.textContent=instructions();help.hidden=false;}show();return;}
    help.textContent=instructions();help.hidden=false;
  };
  share.onclick=()=>{sharePanel.hidden=!sharePanel.hidden;share.setAttribute('aria-expanded',String(!sharePanel.hidden));};
  $('copyAppLink').onclick=async()=>{try{await navigator.clipboard.writeText(link);$('shareStatus').textContent='Link copiato.';}catch(e){$('shareStatus').textContent='Copia manualmente il link mostrato sopra.';}};
  if(typeof navigator.share==='function'){$('nativeShare').hidden=false;$('nativeShare').onclick=async()=>{try{await navigator.share({title:'SCID Classifier – IPINet–AIEOP',url:link});}catch(e){if(e.name!=='AbortError')$('shareStatus').textContent='Condivisione non disponibile: copia il link.';}};}
  updateButton.onclick=async()=>{if(!reg)return;updateMessage='Controllo in corso…';show();try{await reg.update();updateMessage=reg.waiting?'Nuova versione pronta':reg.installing?'Download della versione in corso':'Controllo completato';}catch(e){updateMessage='Verifica non riuscita: controlla la connessione.';}show();};
  if(!window.isSecureContext||!('serviceWorker' in navigator)){failure='Usare HTTPS in un browser compatibile.';show();return;}
  navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).then(r=>{
    reg=r;const watch=()=>{if(reg.installing)reg.installing.addEventListener('statechange',()=>{if(reg.waiting)updateMessage='Nuova versione pronta';show();});show();};
    reg.addEventListener('updatefound',watch);navigator.serviceWorker.addEventListener('controllerchange',show);navigator.serviceWorker.ready.then(show);watch();
    window.addEventListener('focus',()=>{if(navigator.onLine)reg.update().catch(()=>{});show();});
  }).catch(()=>{failure='Installazione offline non riuscita.';show();});
  show();
})();
