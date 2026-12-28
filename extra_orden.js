(function(){
if(!/Windows/i.test(navigator.userAgent))return;
setTimeout(function(){
const prev=window.send;
function say(t){add('j',t);speak(t)}
function cmd(s){let m;
if(m=/^(?:busca|buscame|encuentra|dame|muestrame) (?:los |el |un |mis )?(?:archivos?|documentos?) (?:sobre|del tema|que hablen? de|que contengan?|con) (.+)$/.exec(s))return['tema',m[1]];
if(m=/^(?:junta|juntame|reune|traeme) (?:los |mis )?(?:archivos|documentos) (?:sobre|de|del tema|que hablen de|que contengan) (.+)$/.exec(s))return['juntar',m[1]];
if(m=/^(?:renombra|cambia(?:le)? (?:el )?nombre (?:a|al|de|del)) (?:el )?(?:archivo )?(.+?) (?:a|por) (.+)$/.exec(s))return['renombrar',m[1]+'|'+m[2],'¿Renombrar "'+m[1]+'" a "'+m[2]+'"?'];
if(/^(?:ordena|organiza) (?:mis |las |mi )?(?:archivos de )?(?:descargas|archivos)$/.test(s))return['ordenar','','¿Ordeno tus Descargas en carpetas por tipo? Se puede deshacer.'];
if(/^(?:deshaz|deshacer) (?:el )?orden$/.test(s))return['deshacer','']}
window.send=async function(t){
const s=(t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[.,!¡?¿]/g,' ').replace(/\b(oye|jarvis|por favor|porfa)\b/g,' ').replace(/\s+/g,' ').trim();
const c=cmd(s);if(!c)return prev(t);
add('u',t);
const k=localStorage.getItem('jpckey');
if(!k)return say('Primero di: abre calculadora, y pega la clave.');
if(c[2]&&!confirm(c[2]))return say('Cancelado.');
try{const r=await fetch('http://localhost:8765/?a='+c[0]+'&n='+encodeURIComponent(c[1]),{headers:{'X-Token':k}});
if(r.status==404)return say('No encontré nada.');
if(!r.ok)return say('No pude hacerlo en la laptop.');
say(await r.text())}
catch(e){say('No encuentro Jarvis PC en la laptop.')}};
},5600);
})();
