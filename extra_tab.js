(function(){
setTimeout(function(){
let last=0;
const prev=window.send;
function frase(s){
const ctx=Date.now()-last<180000,P=/\bpestanas?\b/.test(s);
const resto=s.replace(/\b(pestanas?|la|el|una|un|esta|esa|otra|a|de|por favor|porfa|ahora|actual)\b/g,' ').replace(/\s+/g,' ').trim();
const es=re=>(P||ctx)&&re.test(resto);
if(es(/^(recupera|recuperala|reabre|reabrela|restaura|restaurala|deshaz)( cerrada)?$/))return'recupera la pestaña';
if(es(/^(cierra|cierrala|cerrar|elimina|eliminala|eliminar|quita|quitala|borra|borrala)$/))return'cierra la pestaña';
if(es(/^((regresa|regresar|vuelve|volver|anda|ve|pasa|cambia|retrocede)( al?)? ?)?(anterior|atras)$|^(regresa|regresar|vuelve|retrocede)$/))return'pestaña anterior';
if(es(/^((avanza|anda|ve|pasa|cambia)( al?)? ?)?(siguiente|adelante)$|^avanza$/))return'siguiente pestaña';
if(P&&/^(crea|crear|creame|abre|abrir|abreme|anade|agrega|pon|nueva)( nueva)?$|^nueva$/.test(resto))return'abre una pestaña nueva';
return null}
window.send=async function(t){
const s=(t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[.,!¡?¿]/g,' ').replace(/\b(oye|jarvis)\b/g,' ').replace(/\s+/g,' ').trim();
const f=/Windows/i.test(navigator.userAgent)&&frase(s);
if(f){last=Date.now();return prev(f)}
return prev(t)};
},4800);
})();
