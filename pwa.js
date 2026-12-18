(() => {
  const el=document.getElementById('pwaStatus');
  const mode=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true?'App installata':'Browser';
  const show=(ready,waiting=false)=>{el.textContent=mode()+' · '+(ready?'Offline disponibile':'Offline non ancora disponibile')+(waiting?' · Aggiornamento pronto: salva il backup e chiudi tutte le finestre dell’app prima di riaprirla.':'');};
  if(!window.isSecureContext||!('serviceWorker' in navigator)){el.textContent='Offline non disponibile: aprire il sito via HTTPS in un browser compatibile.';return;}
  navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).then(reg=>{
    const update=()=>show(!!navigator.serviceWorker.controller,!!reg.waiting);
    navigator.serviceWorker.addEventListener('controllerchange',update);
    reg.addEventListener('updatefound',()=>{if(reg.installing)reg.installing.addEventListener('statechange',update);});
    navigator.serviceWorker.ready.then(update);
    update();
  }).catch(()=>{el.textContent='Installazione offline non riuscita. Controllare HTTPS e la disponibilità dei file del sito.';});
})();
