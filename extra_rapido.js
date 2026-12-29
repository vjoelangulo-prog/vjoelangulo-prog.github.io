(function(){
setTimeout(function(){
if(!cfg.rapido1){cfg.silence=1200;cfg.rapido1='1';sv()}
const prevCall=window.call;
window.call=function(b){
let t=0;
try{const g=b.generationConfig||{},c=b.contents||[],q=((c[c.length-1]||{}).parts||[]).map(p=>p.text||'').join(' ');
if(!g.responseMimeType&&(g.maxOutputTokens||0)<700&&q.length<160&&!/explica|analiza|resume|compara|investiga|paso a paso|redacta|calcula/i.test(q))b=Object.assign({},b,{generationConfig:Object.assign({},g,{thinkingConfig:{thinkingLevel:'minimal'}})});
else if(!g.responseMimeType)t=setTimeout(()=>{try{const u=new SpeechSynthesisUtterance('Un momento.');u.lang='es-ES';speechSynthesis.speak(u)}catch(e){}},2500)}catch(e){}
return Promise.resolve(prevCall(b)).finally(()=>clearTimeout(t))};
const prev=window.send;
window.send=async function(x){
const s=(x||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[.,!¡?¿]/g,'').replace(/^(oye |jarvis )+/,'').trim();
let r='';const d=new Date();
if(/^(que hora es|dime la hora|la hora)$/.test(s))r='Son las '+d.toLocaleTimeString('es',{hour:'numeric',minute:'2-digit'})+'.';
else if(/^(que (dia|fecha) es( hoy)?|a cuanto estamos)$/.test(s))r='Hoy es '+d.toLocaleDateString('es',{weekday:'long',day:'numeric',month:'long'})+'.';
else if(/^(gracias|muchas gracias)$/.test(s))r='A la orden.';
if(r){add('u',x);add('j',r);speak(r);return}
return prev(x)};
},3000);
})();
