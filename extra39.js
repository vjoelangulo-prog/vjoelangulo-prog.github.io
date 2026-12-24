(function(){
const $=i=>document.getElementById(i);
function build(){
const box=$('el11box');
if(!box){setTimeout(build,500);return}
if($('el39b'))return;
const css='width:100%;margin-top:8px;padding:10px;background:#0a1626;border:1px solid #1d3550;color:#cfe8ff';
const b=document.createElement('button');b.id='el39b';b.className='hb';b.textContent='VER VOCES DE HOMBRE';b.style.marginTop='8px';
const s=document.createElement('select');s.style.cssText=css;s.hidden=true;
const m=document.createElement('div');m.style.cssText='font-size:12px;margin-top:8px;color:#cfe8ff';
box.append(b,s,m);
b.onclick=async()=>{
const key=$('el11k').value.trim();
if(!key){m.textContent='Primero pega tu clave.';return}
m.textContent='Buscando...';
try{
const r=await fetch('https://api.elevenlabs.io/v2/voices?page_size=100',{headers:{'xi-api-key':key}});
if(!r.ok)throw new Error('Error '+r.status+' (revisa que la clave tenga permiso de lectura en Voices)');
const list=(await r.json()).voices.filter(v=>v.labels&&v.labels.gender==='male'&&v.category!=='premade');
if(!list.length){s.hidden=true;m.textContent='Tu cuenta no tiene voces de hombre que sigan vigentes. Crea una con Voice Design en elevenlabs.io y vuelve a tocar este botón.';return}
s.innerHTML='';s.add(new Option('Elige una voz...',''));
list.forEach(v=>s.add(new Option(v.name,v.voice_id)));
s.hidden=false;m.textContent='Elige una y la escucharás.';
}catch(e){m.textContent=e.message||String(e)}};
s.onchange=()=>{
if(!s.value)return;
$('el11v').value=s.value;$('el11s').click();
cfg.vmode='11labs';sv();const vm=$('vm');if(vm)vm.value='11labs';
m.textContent='Guardado. Motor: ElevenLabs.';
window.speak('Hola, soy Jarvis. Esta es mi nueva voz.')};
}
if(document.readyState==='complete')setTimeout(build,200);else addEventListener('load',()=>setTimeout(build,200));
})();
