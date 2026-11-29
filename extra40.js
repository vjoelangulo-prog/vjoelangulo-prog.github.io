/*J28LOADER3*/
(function(){
const $=i=>document.getElementById(i);
const LK='jlock28k',BK='jlock28b',LG='jlock28log',FILE='extra40c.js',IDLE=600000;
let started=false,openUntil=0,bad=0,until=0,strikes=0,bypass=false;
const hex=b=>[...b].map(x=>x.toString(16).padStart(2,'0')).join('');
const unhex=h=>new Uint8Array((String(h).match(/../g)||[]).map(x=>parseInt(x,16)));
const unb64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.style.cssText=c;if(x!=null)e.textContent=x;return e};
const drop=id=>{const e=$(id);if(e&&e.remove)e.remove()};
const isOpen=()=>Date.now()<openUntil;
window.__jopen=isOpen;
async function derive(pw,salt,it){const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(pw),'PBKDF2',false,['deriveBits']);return new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:salt,iterations:it},k,512))}
async function open(blob,km){
const hk=b=>crypto.subtle.importKey('raw',b,{name:'HMAC',hash:'SHA-256'},false,['sign','verify']);
const nonce=unhex(blob.n),ct=unb64(blob.c),ek=await hk(km.slice(0,32)),mk=await hk(km.slice(32,64));
const msg=new Uint8Array(nonce.length+ct.length);msg.set(nonce);msg.set(ct,nonce.length);
if(!await crypto.subtle.verify('HMAC',mk,unhex(blob.m),msg))return null;
const nb=Math.ceil(ct.length/32);
const ks=await Promise.all(Array.from({length:nb},(_,i)=>{const d=new Uint8Array(nonce.length+8);d.set(nonce);new DataView(d.buffer).setUint32(nonce.length+4,i);return crypto.subtle.sign('HMAC',ek,d)}));
const out=new Uint8Array(ct.length);
ks.forEach((b,i)=>{const k=new Uint8Array(b);for(let j=0;j<32&&i*32+j<ct.length;j++)out[i*32+j]=ct[i*32+j]^k[j]});
return new TextDecoder().decode(out)}
async function getBlob(){
try{const r=await fetch(FILE+'?v='+Date.now(),{cache:'no-store'});if(!r.ok)throw new Error('HTTP '+r.status);
const t=await r.text();const j=JSON.parse(t);try{localStorage.setItem(BK,t)}catch(e){}return j}
catch(e){let c=null;try{c=localStorage.getItem(BK)}catch(x){}if(c)return JSON.parse(c);throw e}}
const logFail=()=>{try{const a=JSON.parse(localStorage.getItem(LG)||'[]');a.push(Date.now());while(a.length>20)a.shift();localStorage.setItem(LG,JSON.stringify(a))}catch(e){}};
const reportFails=()=>{try{const a=JSON.parse(localStorage.getItem(LG)||'[]');
if(a.length){localStorage.removeItem(LG);add('j','⚠️ Hubo '+a.length+' intento(s) fallido(s) de entrar a CÓDIGO desde tu último acceso (el último a las '+new Date(a[a.length-1]).toLocaleTimeString()+').',Date.now(),false)}}catch(e){}};
function startPayload(code){
if(started)return;started=true;
try{new Function(code)()}catch(e){try{add('j','No pude iniciar la auto-construcción: '+e.message,Date.now(),false)}catch(x){}}}
async function tryPw(pw){
const n=Date.now();if(n<until)return 'Espera '+Math.ceil((until-n)/1000)+' s antes de intentar otra vez';
pw=String(pw||'').trim();if(!pw)return 'Escribe la clave';
try{const blob=await getBlob();const km=await derive(pw,unhex(blob.s),blob.i||200000);const code=await open(blob,km);
if(code){try{localStorage.setItem(LK,hex(km))}catch(e){}
openUntil=Date.now()+IDLE;bad=0;strikes=0;reportFails();startPayload(code);sweep();return ''}
logFail();bad++;if(bad>=5){strikes++;until=Date.now()+Math.min(900000,60000*Math.pow(2,strikes-1));bad=0}
return 'Clave incorrecta'}
catch(e){return 'No pude verificar la clave: '+(e.message||e)}}
(async()=>{
let st=null;try{st=localStorage.getItem(LK)}catch(e){}
if(!st)return;
try{const blob=await getBlob();const code=await open(blob,unhex(st));
if(code)startPayload(code);else{try{localStorage.removeItem(LK)}catch(e){}}}catch(e){}})();
const PT=/^\s*c[oó]digo\s*$/i;
const isProt=b=>!!b&&PT.test(b.textContent||'')&&!(b.closest&&b.closest('#lockdlg28'));
function codeTab(){const bs=document.querySelectorAll('button,[data-t]');for(let i=0;i<bs.length;i++){if(isProt(bs[i]))return bs[i]}return null}
function codePanel(){const b=codeTab();return(b&&b.dataset&&b.dataset.t)?$(b.dataset.t):null}
function css(){
if($('jlockcss'))return;
const s=el('style');s.id='jlockcss';s.textContent='.jlocked>*:not(#lockscreen28){display:none!important}';
(document.head||document.body).append(s)}
function lockScreen(){
const bx=el('div','padding:26px 6px;text-align:center');bx.id='lockscreen28';
const pw=el('input','width:100%;background:#0a1626;border:1px solid #1d3550;color:#cfe8ff;padding:14px;font:15px ui-monospace,monospace;margin:16px 0 8px');
pw.type='password';pw.placeholder='clave del dueño';pw.autocomplete='off';
const msg=el('div','font-size:12px;min-height:18px;color:#ff4f6d;margin-bottom:10px');
const ok=el('button','width:100%;padding:14px','🔓 DESBLOQUEAR');ok.className='hb';
ok.onclick=async()=>{ok.textContent='VERIFICANDO…';msg.textContent='';const r=await tryPw(pw.value);ok.textContent='🔓 DESBLOQUEAR';pw.value='';if(r)msg.textContent=r};
bx.append(el('div','font-size:20px;letter-spacing:3px;color:#ff4f6d','🔒 ZONA DEL DUEÑO'),
el('div','font-size:12px;line-height:1.7;color:#5b7a99;margin-top:12px','Aquí está todo lo de código de Jarvis: auto-construcción, GitHub y Termux. Escribe tu clave para entrar. Se vuelve a bloquear sola tras 10 minutos sin usarla.'),pw,msg,ok);
return bx}
const MOVE=/PUENTE CON TERMUX/i;
function relocate(cp){
const root=$('ps')||document.body;
[].forEach.call(root.querySelectorAll('label,div,span,b,h3,h4'),n=>{
if(n.children&&n.children.length)return;
const t=n.textContent||'';if(t.length>90||!MOVE.test(t))return;
let c=n;while(c.parentElement&&!(c.parentElement.classList&&c.parentElement.classList.contains('tp')))c=c.parentElement;
if(c.parentElement&&c.parentElement!==cp)cp.append(c)});
const mp=$('mods28');if(mp&&mp.parentElement!==cp)cp.append(mp)}
function modal(after){
if($('lockdlg28'))return;
const ov=el('div','position:fixed;left:0;top:0;right:0;bottom:0;z-index:99999;background:rgba(0,0,0,.85);display:flex;align-items:center;justify-content:center;padding:24px');ov.id='lockdlg28';
const bx=el('div','width:100%;max-width:360px;background:#07111f;border:1px solid #1d3550;padding:22px;text-align:center');
const pw=el('input','width:100%;background:#0a1626;border:1px solid #1d3550;color:#cfe8ff;padding:14px;font:15px ui-monospace,monospace;margin:14px 0 8px');
pw.type='password';pw.placeholder='clave del dueño';pw.autocomplete='off';
const msg=el('div','font-size:12px;min-height:18px;color:#ff4f6d;margin-bottom:10px');
const ok=el('button','width:100%;padding:14px;margin-bottom:8px','🔓 DESBLOQUEAR');ok.className='hb';
const no=el('button','width:100%;padding:12px','CANCELAR');no.className='hb';
ok.onclick=async()=>{ok.textContent='VERIFICANDO…';msg.textContent='';const r=await tryPw(pw.value);ok.textContent='🔓 DESBLOQUEAR';pw.value='';
if(r){msg.textContent=r;return}drop('lockdlg28');if(after)after()};
no.onclick=()=>drop('lockdlg28');
bx.append(el('div','font-size:18px;letter-spacing:3px;color:#ff4f6d','🔒 SOLO EL DUEÑO'),pw,msg,ok,no);
ov.append(bx);document.body.append(ov)}
document.addEventListener('click',ev=>{
if(bypass||isOpen()||codePanel())return;
const b=ev.target&&ev.target.closest?ev.target.closest('button,[data-t]'):null;
if(!isProt(b))return;
ev.preventDefault();ev.stopPropagation();if(ev.stopImmediatePropagation)ev.stopImmediatePropagation();
modal(()=>{bypass=true;try{b.click()}finally{bypass=false}})},true);
const HIDE=[/PUENTE CON TERMUX/i,/CONEXI[ÓO]N CON GITHUB/i,/MAPA DE MI C[ÓO]DIGO/i];
function guard(lock){
const root=$('ps')||document.body;
[].forEach.call(root.querySelectorAll('label,div,span,b,h3,h4'),n=>{
if(n.children&&n.children.length)return;
const t=n.textContent||'';if(t.length>90||!HIDE.some(r=>r.test(t)))return;
let c=n;while(c.parentElement&&!(c.parentElement.classList&&c.parentElement.classList.contains('tp')))c=c.parentElement;
if(lock){c.style.display='none';c.dataset.jl='1'}else if(c.dataset&&c.dataset.jl){c.style.display='';delete c.dataset.jl}})}
function sweep(){try{
const open=isOpen(),cp=codePanel();
if(cp){
css();relocate(cp);
if(open){cp.classList.remove('jlocked');drop('lockscreen28')}
else{cp.classList.add('jlocked');if(!$('lockscreen28'))cp.insertBefore(lockScreen(),cp.firstChild)}
}else guard(!open)}catch(e){}}
function touch(){if(isOpen())openUntil=Date.now()+IDLE}
['click','touchstart','keydown'].forEach(e=>document.addEventListener(e,touch,true));
const ps=window.send;
if(typeof ps=='function')window.send=function(t){
if(!started&&typeof t=='string'&&/^\s*(?:jarvis[,:]?\s*)?(?:quiero que tengas|prog[rá]mate|cr[eé]ate|agr[eé]gate|(?:comienza|empieza|inicia|activa)\s+(?:el\s+)?(?:proceso|modo)\s+(?:de\s+)?auto)/i.test(t)){
try{add('u',t);add('j','🔒 La auto-construcción es solo del dueño. Se desbloquea en Ajustes → CÓDIGO con su clave.',Date.now(),false)}catch(e){}return}
return ps.apply(this,arguments)};
setInterval(sweep,800);
window.addEventListener('load',sweep);
sweep();
window.__jlock=function(){return{open:isOpen(),started:started}};
})();
