(function(){
const RE=/^\s*(?:jarvis[,\s]+)?(?:por favor[,\s]+)?(?:abre(?:me)?|abrir)\s+(?:el\s+|mi\s+)?(?:whats?app|wasap|guasap)(?:\s+(.+?))?[\s.!]*$/i;
const BIZ=/business|empresa|negocio/i,NOR=/normal|personal|verde/i;
const PK={normal:'com.whatsapp',business:'com.whatsapp.w4b'};
let wait=false,box=null;
function say(t){add('j',t);speak(t)}
function close(){wait=false;if(box){box.remove();box=null}}
function open(k){close();say('Abriendo WhatsApp '+(k=='business'?'Business':'normal')+'.');
location.href='intent:#Intent;action=android.intent.action.MAIN;category=android.intent.category.LAUNCHER;package='+PK[k]+';end'}
function ask(){close();wait=true;box=document.createElement('div');
box.style.cssText='position:fixed;left:0;right:0;bottom:0;z-index:30;background:#07111f;padding:16px;display:flex;gap:10px';
[['normal','WHATSAPP NORMAL'],['business','BUSINESS']].forEach(function(o){const b=document.createElement('button');
b.textContent=o[1];b.style.cssText='flex:1;padding:14px;background:#0a1626;border:1px solid #1d3550;color:#cfe8ff';
b.onclick=function(){open(o[0])};box.appendChild(b)});
document.body.appendChild(box);say('¿El normal o el Business?')}
const prev=window.send;
window.send=async function(t){
const s=(t||'').trim();
if(wait){const k=BIZ.test(s)?'business':NOR.test(s)?'normal':'';
if(k){add('u',s);return open(k)}close()}
const m=RE.exec(s);
if(m&&/Android/i.test(navigator.userAgent)){const r=m[1]||'';
if(!r){add('u',s);return ask()}
if(BIZ.test(r)){add('u',s);return open('business')}
if(NOR.test(r)){add('u',s);return open('normal')}}
return prev(t)};
})();
