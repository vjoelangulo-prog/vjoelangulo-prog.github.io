(function(){
let logs=[];
function dbg(){
if(typeof state==='undefined')return;
logs.push('state='+state+' hf='+(typeof cfg!=='undefined'?cfg.hf:'?')+' wOn='+(typeof wOn!=='undefined'?wOn:'?')+' hfFails='+(typeof hfFails!=='undefined'?hfFails:'?'));
if(logs.length>=8){
const box=document.getElementById('log');
if(box){const d=document.createElement('div');d.className='msg j';d.style.cssText='font-size:11px;opacity:.7;background:#1a1a1a;padding:8px;border-radius:8px;margin:6px 0';
d.innerHTML='<b>DIAGNÓSTICO MANOS LIBRES</b><br>'+logs.join('<br>');
box.appendChild(d);box.scrollTop=box.scrollHeight}
logs=[]}}
window.__jarvisDebugOn=false;
window.startJarvisDebug=function(){window.__jarvisDebugOn=true;logs=[];setInterval(()=>{if(window.__jarvisDebugOn)dbg()},1500)};
})();
(function(){
const prev=window.send;
window.send=async function(t){
t=(t||'').trim();
if(/activa(?:me)? el diagn[oó]stico/i.test(t)){add('u',t);window.startJarvisDebug();window.__jarvisDebugOn=true;const m='Diagnóstico activado, voy a mostrarte los datos en el chat.';add('j',m);speak(m);return}
if(/desactiva(?:me)? el diagn[oó]stico/i.test(t)){add('u',t);window.__jarvisDebugOn=false;const m='Diagnóstico desactivado.';add('j',m);speak(m);return}
return prev(t)};
})();
