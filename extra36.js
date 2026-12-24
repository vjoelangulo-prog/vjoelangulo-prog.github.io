(function(){
const A=()=>(typeof cfg!=='undefined'&&cfg.addr)||'señor';
const say=t=>{add('j',t);speak(t)};
const RESEARCH=/^(?:jarvis[,\s]+)?(?:busca|investiga|invest[ií]gam[e]?|averigua|b[uú]scame informaci[oó]n sobre|qu[eé] sabes sobre)\s+(.+)/i;

async function research(q){
const ks=[];if(typeof key!=='undefined'&&key)ks.push(key);
try{JSON.parse(localStorage.getItem('jkeys')||'[]').forEach(o=>{if(o&&o.k&&ks.indexOf(o.k)<0)ks.push(o.k)})}catch(e){}
if(!ks.length)throw new Error('No tengo ninguna clave de Gemini guardada, '+A()+'.');
const body={contents:[{role:'user',parts:[{text:'Investiga y responde con información actual y verificada: '+q+'. Da una respuesta clara en máximo 5 frases, cita de dónde sacaste lo más importante si aplica.'}]}],tools:[{google_search:{}}],generationConfig:{maxOutputTokens:900}};
let err=null;
for(const k of ks){
try{const r=await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent',{method:'POST',headers:{'x-goog-api-key':k,'content-type':'application/json'},body:JSON.stringify(body)});
const j=await r.json();
if(j.error){err=new Error(j.error.message);continue}
const parts=(j.candidates&&j.candidates[0]&&j.candidates[0].content&&j.candidates[0].content.parts)||[];
const txt=parts.filter(p=>p.text&&!p.thought).map(p=>p.text).join('').trim();
if(txt)return txt;
err=new Error('no encontré información')}catch(e){err=e}}
throw err||new Error('no pude investigar eso')}

const prev=window.send;
window.send=async function(t){
t=(t||'').trim();if(!t)return prev(t);
const m=RESEARCH.exec(t);
if(m&&m[1].trim().length>2&&!/canci[oó]n|m[uú]sica/i.test(m[1])){
add('u',t);S('thinking','INVESTIGANDO...');
try{const ans=await research(m[1].trim());S('','TOCA PARA HABLAR');say(ans)}
catch(e){S('','TOCA PARA HABLAR');say('No pude investigar eso, '+A()+': '+(e.message||e))}
return}
return prev(t)};
})();
