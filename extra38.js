(function(){
const $=i=>document.getElementById(i);
const mk=(t,c,x)=>{const e=document.createElement(t);if(c)e.style.cssText=c;if(x!=null)e.textContent=x;return e};
if(!cfg.el11)cfg.el11={key:'',voice:'JBFqnCBsd6RMkjVDRZzb',model:'eleven_flash_v2_5'};
cfg.el11.voice=cfg.el11.voice||'JBFqnCBsd6RMkjVDRZzb';
cfg.el11.model=cfg.el11.model||'eleven_flash_v2_5';
const A=()=>cfg.addr||'señor';
let audioEl=null,gen11=0,warned11=false;

function clean11(t){
t=String(t);
if(/\x60{3}/.test(t)){t=t.replace(/\x60{3}[\s\S]*?\x60{3}/g,' ').replace(/\x60{3}[\s\S]*$/,' ');t=(t.trim()?t.trim()+' ':'')+'El código está en el chat.'}
t=t.replace(/\$\$[\s\S]*?\$\$|\\\[[\s\S]*?\\\]|\\\([\s\S]*?\\\)|\$[^$\n]*\$/g,' una fórmula, está en pantalla ')
 .replace(/\\[a-zA-Z]+/g,' ').replace(/[{}\\]/g,' ').replace(/[*_#~>|]/g,' ');
if(window.esErr&&/high demand|API key|API_KEY|quota|exhausted|overloaded|Failed to fetch|NetworkError|is not defined|Uncaught|Permission denied/i.test(t))t=window.esErr(t);
if(t.length>420){const cut=t.slice(0,420),i=Math.max(cut.lastIndexOf('. '),cut.lastIndexOf('? '),cut.lastIndexOf('! '));t=(i>150?cut.slice(0,i+1):cut)+' El resto está en el chat.'}
return t.replace(/\s+/g,' ').trim()}

const prevSpeak=window.speak;
function phoneFallback(t){const m=cfg.vmode;cfg.vmode='phone';try{prevSpeak(t)}finally{cfg.vmode=m}}
function stop11(){gen11++;if(audioEl){try{audioEl.pause()}catch(e){}try{URL.revokeObjectURL(audioEl.src)}catch(e){}audioEl=null}}

async function fetchMp3(text){
const r=await fetch('https://api.elevenlabs.io/v1/text-to-speech/'+encodeURIComponent(cfg.el11.voice)+'?output_format=mp3_44100_128',{
method:'POST',headers:{'xi-api-key':cfg.el11.key,'content-type':'application/json'},
body:JSON.stringify({text:text,model_id:cfg.el11.model,voice_settings:{stability:0.5,similarity_boost:0.75}})});
if(!r.ok){let msg='Error de ElevenLabs ('+r.status+')';try{const j=await r.json();if(j&&j.detail)msg=(j.detail.message||j.detail)}catch(e){}throw new Error(msg)}
return await r.blob()}

window.speak=function(t){
if(cfg.vmode!=='11labs')return prevSpeak(t);
if(!cfg.el11.key){if(!warned11){warned11=true;add('j','Falta tu clave de ElevenLabs, '+A()+'. Pégala en Ajustes, Voz.',Date.now(),false)}return phoneFallback(t)}
stop11();const my=++gen11,text=clean11(t);
if(!text){S('','TOCA PARA HABLAR');return}
S('speaking','HABLANDO // TOCA PARA INTERRUMPIR');
fetchMp3(text).then(blob=>{
if(my!==gen11)return;
const url=URL.createObjectURL(blob),a=new Audio(url);a.playbackRate=+cfg.rate||1;audioEl=a;
a.onended=()=>{if(my===gen11){audioEl=null;if(state=='speaking')S('','TOCA PARA HABLAR')}};
a.onerror=()=>{if(my===gen11){audioEl=null;phoneFallback(t)}};
a.play().catch(()=>{if(my===gen11)phoneFallback(t)})
}).catch(e=>{
if(my!==gen11)return;
if(!warned11){warned11=true;add('j','ElevenLabs falló: '+(e.message||e)+'. Uso la voz del celular.',Date.now(),false)}
phoneFallback(t)})};

document.addEventListener('pointerdown',e=>{
if(state!='speaking'||!audioEl)return;
if(e.target.closest&&e.target.closest('button,input,select,textarea,#core,.p'))return;
stop11();S('','TOCA PARA HABLAR')},true);

function buildUI(){
const t2=$('t2');if(!t2)return;
const IN='width:100%;background:#0a1626;border:1px solid #1d3550;color:#cfe8ff;padding:10px;font:13px ui-monospace,monospace;margin-bottom:8px';
const vm=$('vm');
if(vm&&!vm.querySelector('option[value="11labs"]')){const op=document.createElement('option');op.value='11labs';op.textContent='Natural (ElevenLabs)';vm.append(op);if(cfg.vmode==='11labs')vm.value='11labs'}
if($('el11box'))return;
const box=mk('div');box.id='el11box';box.className='row';
box.innerHTML='<label>ELEVENLABS</label>'+
'<input id="el11k" type="password" placeholder="clave de API de ElevenLabs" style="'+IN+'">'+
'<input id="el11v" placeholder="voice id de tu cuenta de ElevenLabs" style="'+IN+'">'+
'<select id="el11m" style="'+IN+'"><option value="eleven_flash_v2_5">Rápida (eleven_flash_v2_5)</option><option value="eleven_multilingual_v2">Más expresiva, más lenta (eleven_multilingual_v2)</option></select>'+
'<div style="display:flex;gap:8px"><button class="hb" id="el11t">▶ PROBAR</button><button class="hb" id="el11s">GUARDAR</button></div>'+
'<div id="el11msg" style="font-size:11px;color:#5b7a99;margin-top:8px;line-height:1.5"></div>';
if(vm&&vm.closest('.row'))vm.closest('.row').after(box);else t2.append(box);
$('el11k').value=cfg.el11.key;$('el11v').value=cfg.el11.voice;$('el11m').value=cfg.el11.model;
const msg=(t,c)=>{const e=$('el11msg');e.style.color=c?'#2fffa0':(c===false?'#ff4f6d':'#5b7a99');e.textContent=t};
function save(){cfg.el11.key=$('el11k').value.trim();cfg.el11.voice=$('el11v').value.trim()||'JBFqnCBsd6RMkjVDRZzb';cfg.el11.model=$('el11m').value;sv();warned11=false}
$('el11s').onclick=()=>{save();msg('Guardado',true)};
$('el11t').onclick=async()=>{save();if(!cfg.el11.key){msg('Pega tu clave primero',false);return}msg('Probando…');
try{const blob=await fetchMp3('Hola, soy Jarvis. Así sueno con ElevenLabs.');const url=URL.createObjectURL(blob);new Audio(url).play();msg('✔ Funciona',true)}catch(e){msg(e.message||String(e),false)}}}
if(document.readyState=='complete')setTimeout(buildUI,60);else addEventListener('load',()=>setTimeout(buildUI,60));
})();
