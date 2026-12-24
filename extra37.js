(function(){
const $=i=>document.getElementById(i);
const mk=(t,c,x)=>{const e=document.createElement(t);if(c)e.style.cssText=c;if(x!=null)e.textContent=x;return e};
const A=()=>(typeof cfg!=='undefined'&&cfg.addr)||'señor';
const say=t=>{add('j',t);speak(t)};

let screenStream=null,screenVideo=null,screenCanvas=null;

function badge(on){let b=$('scrbadge');
if(on){if(!b){b=mk('div','position:fixed;top:10px;right:10px;z-index:55;background:#0a1626;border:1px solid var(--a);border-radius:14px;padding:5px 10px;font:11px system-ui,sans-serif;color:var(--a)','👁 viendo tu pantalla');b.id='scrbadge';document.body.append(b)}}
else if(b)b.remove()}

function stopScreen(silent){
if(screenStream){try{screenStream.getTracks().forEach(tr=>tr.stop())}catch(e){}}
screenStream=null;screenVideo=null;badge(false);
const card=$('scrcard');if(card)card.remove();
if(!silent){const m='Dejé de ver tu pantalla, '+A()+'.';add('j',m);speak(m)}}

async function startScreen(){
try{screenStream=await navigator.mediaDevices.getDisplayMedia({video:{frameRate:5},audio:false})}
catch(e){add('j','No pude conectarme a tu pantalla, '+A()+'. Error del navegador: '+(e.name||'')+' '+(e.message||e),Date.now(),false);return false}
screenVideo=document.createElement('video');screenVideo.srcObject=screenStream;screenVideo.muted=true;screenVideo.playsInline=true;
await screenVideo.play().catch(()=>{});
screenStream.getVideoTracks()[0].onended=()=>stopScreen(false);
badge(true);
const m='Ya veo tu pantalla, '+A()+'. Pregúntame lo que quieras sobre lo que ves ahí.';add('j',m);speak(m);return true}

function grabFrame(){
if(!screenVideo||!screenStream)return null;
if(!screenCanvas)screenCanvas=document.createElement('canvas');
const w=screenVideo.videoWidth,h=screenVideo.videoHeight;if(!w||!h)return null;
const sc=Math.min(1,1280/w);screenCanvas.width=Math.round(w*sc);screenCanvas.height=Math.round(h*sc);
const ctx=screenCanvas.getContext('2d');ctx.drawImage(screenVideo,0,0,screenCanvas.width,screenCanvas.height);
return screenCanvas.toDataURL('image/jpeg',0.6).split(',')[1]}

function showCard(){
if($('scrcard'))return;
if(!navigator.mediaDevices||!navigator.mediaDevices.getDisplayMedia){
add('j','Compartir pantalla no está disponible aquí, '+A()+'. Esto solo funciona en una computadora, en Chrome, Brave o Edge.',Date.now(),false);return}
const card=mk('div','position:fixed;left:0;right:0;bottom:0;z-index:56;background:#07111ffa;border-top:2px solid var(--a);padding:18px;text-align:center');
card.id='scrcard';
card.append(mk('div','font-size:14px;margin-bottom:12px;color:#cfe8ff','Toca para dejarme ver tu pantalla'));
const b=mk('button','','COMPARTIR PANTALLA');b.className='hb';
b.onclick=async()=>{card.remove();await startScreen()};
const c=mk('button','margin-left:8px','',  'Cancelar');c.className='hb';c.textContent='Cancelar';
c.onclick=()=>{card.remove();const m='Entendido, '+A()+'.';add('j',m);speak(m)};
card.append(b,c);document.body.append(card)}

const oc=window.call;
window.call=function(b){
if(screenStream&&b&&b.systemInstruction&&Array.isArray(b.contents)&&!(b.generationConfig&&b.generationConfig.responseMimeType)){
const frame=grabFrame();
if(frame){
b=Object.assign({},b);
const li=b.contents.length-1,last=b.contents[li];
const parts=[{inlineData:{mimeType:'image/jpeg',data:frame}}].concat((last&&last.parts)||[]);
b.contents=b.contents.slice();b.contents[li]={role:'user',parts:parts};
const s=JSON.parse(JSON.stringify(b.systemInstruction));
s.parts[0].text+=' Estás viendo la pantalla del usuario en tiempo real: la imagen adjunta es justo lo que se ve ahora mismo en su computadora. Analízala con atención y responde directamente a lo que pregunte sobre ella.';
b.systemInstruction=s}}
return oc(b)};

const SHOW=/(mira mi pantalla|vea(s)? mi pantalla|quiero que veas mi pantalla|comparte mi pantalla|observa mi pantalla|ve lo que (hago|tengo) en (la|mi) pantalla)/i;
const HIDE=/(deja de ver mi pantalla|ya no veas mi pantalla|det[eé]n(te)? de ver mi pantalla|para de ver mi pantalla|desconecta(te)? de mi pantalla)/i;

const prev=window.send;
window.send=async function(t){
t=(t||'').trim();if(!t)return prev(t);
if(HIDE.test(t)&&screenStream){add('u',t);stopScreen(false);return}
if(SHOW.test(t)&&!screenStream){add('u',t);showCard();return}
return prev(t)};
})();
