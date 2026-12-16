const SERVER_IP='15.204.150.91:24101';
const DISCORD_INVITE='https://discord.gg/mTVTYkVdg';
const STORE_URL='https://agent-6b10aaedb09e83f--riocityrp.netlify.app/';
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];

function toast(msg){
  let t=document.getElementById('toast');
  if(!t){
    t=document.createElement('div');
    t.id='toast';
    t.style.cssText='position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#111;color:#fff;padding:10px 16px;border-radius:10px;z-index:9999';
    document.body.appendChild(t);
  }
  t.textContent=msg;
  t.style.display='block';
  setTimeout(()=>t.style.display='none',2000);
}

const discordBtn=document.getElementById('discordBtn');
if(discordBtn){discordBtn.href=DISCORD_INVITE;}

const tiles=document.querySelectorAll('a.tile');
tiles.forEach(t=>{if(t.href && t.href.includes('discord.gg')) t.href=DISCORD_INVITE;});

const storeLink=document.getElementById('storeLink');
if(storeLink){storeLink.href=STORE_URL;}

const yearEl=document.getElementById('year');
if(yearEl){yearEl.textContent=new Date().getFullYear();}

function copyIpAddress(){
  const ipAddress=SERVER_IP;
  if(navigator.clipboard){
    navigator.clipboard.writeText(ipAddress).then(()=>toast('IP copiada: '+ipAddress));
  }else{
    const ta=document.createElement('textarea');
    ta.value=ipAddress;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
    toast('IP copiada: '+ipAddress);
  }
}

const copyBtn=document.getElementById('copyIp');
if(copyBtn){copyBtn.addEventListener('click',copyIpAddress);}

const playBtn=document.getElementById('playBtn');
if(playBtn){
  playBtn.addEventListener('click',function(){
    copyIpAddress();
    window.location.href='fivem://connect/'+SERVER_IP;
  });
}

window.__RIO={copyIpAddress:copyIpAddress,SERVER_IP:SERVER_IP};