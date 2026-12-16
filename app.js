const SERVER_IP='135.148.164.122:23424';
const playBtn=document.getElementById('playBtn');
playBtn.addEventListener('click',()=>{
  // Android clients may register this URI scheme; otherwise copy the address.
  window.location.href='samp://'+SERVER_IP;
  setTimeout(()=>{navigator.clipboard?.writeText(SERVER_IP).catch(()=>{});},500);
  document.getElementById('statusText').textContent='Si no abre el juego, copia la IP';
});
document.getElementById('copyIp').addEventListener('click',async()=>{
  try{await navigator.clipboard.writeText(SERVER_IP);document.getElementById('copyIp').textContent='IP COPIADA ✓';}
  catch(e){window.prompt('Copia la IP del servidor:',SERVER_IP);}
});
document.getElementById('storeLink').addEventListener('click',e=>{e.preventDefault();alert('La tienda oficial se añadirá aquí cuando confirmemos su enlace.');});
let deferredPrompt;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredPrompt=e;const b=document.getElementById('installBtn');b.hidden=false;b.onclick=async()=>{deferredPrompt.prompt();deferredPrompt=null;b.hidden=true;};});
if('serviceWorker' in navigator) window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
