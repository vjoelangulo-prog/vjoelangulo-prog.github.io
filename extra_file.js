(function(){
if(!/Windows/i.test(navigator.userAgent))return;
setTimeout(function(){
const prev=window.send;
function say(t){add('j',t);speak(t)}
window.send=async function(t){
const s=(t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[.,!¡?¿]/g,' ').replace(/\b(oye|jarvis|por favor|porfa)\b/g,' ').replace(/\s+/g,' ').trim();
let a='archivo',m=/^(?:abre|abreme|abrir|busca|buscar|buscame) (?:el |la |mi |un |una )?(?:archivo|documento) (?:de |llamado )?(.+)$/.exec(s),n=m&&m[1];
if(!n){m=/^(?:abre|abreme|abrir|busca|buscar|buscame) (?:el |la |mi |un |una )?((?:pdf|foto|imagen|video|audio) .+)$/.exec(s);n=m&&m[1]}
if(!n){m=/^(?:abre|abreme|abrir)(?: el)?(?: numero)? ([1-5])$/.exec(s);if(m){a='numero';n=m[1]}}
if(!n||/ en (google|internet|youtube|chrome)$/.test(s))return prev(t);
add('u',t);
const k=localStorage.getItem('jpckey');
if(!k)return say('Primero di: abre calculadora, y pega la clave.');
try{const r=await fetch('http://localhost:8765/?a='+a+'&n='+encodeURIComponent(n),{headers:{'X-Token':k}});
if(r.status==404)return say('No encontré ese archivo.');
if(!r.ok)return say('No pude hacerlo en la laptop.');
say((await r.text())||'Hecho.')}
catch(e){say('No encuentro Jarvis PC en la laptop.')}};
},5200);
})();
