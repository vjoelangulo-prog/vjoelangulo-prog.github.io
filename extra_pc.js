(function(){
if(!/Windows/i.test(navigator.userAgent))return;
const K=[[/^(pausa|pausar|reanuda|continua|play)( la musica)?$/,'play'],[/^siguiente( cancion)?$/,'next'],[/^(cancion )?anterior$/,'prev'],
[/^(sube|subir)( el)? volumen$/,'subir'],[/^(baja|bajar)( el)? volumen$/,'bajar'],[/^(silencio|silencia|quita el silencio)$/,'silencio']];
function say(t){add('j',t);speak(t)}
function cmd(s){
let T=/^(?:(abre|abrir)(?: una)? (?:nueva pestana|pestana nueva)|(cierra|cerrar)(?: la| esta)? pestana|(siguiente) pestana|pestana (siguiente)|(anterior) pestana|pestana (anterior)|(regresa|regresar|vuelve|volver)(?: a)?(?: la)? pestana(?: anterior)?|(recupera|reabre)(?: la)? pestana)$/.exec(s);
if(T)return{a:'tab',n:T[1]?'nueva':T[2]?'cerrar':T[3]||T[4]?'siguiente':T[5]||T[6]||T[7]?'anterior':'recuperar'};
if(/^(?:regresa|regresar|vuelve|volver)(?: a)?(?: la)? pestana(?: anterior)?$/.test(s))return{a:'tab',n:'anterior'};
let m=/^(?:(?:sube|subir|baja|bajar|pon|poner)(?:me)? )?(?:el )?volumen (?:a |al |en )?(\d{1,3}) ?(?:%|por ?ciento)?$/.exec(s);
if(m)return{a:'volumen',n:m[1]};
for(const [re,a] of K)if(re.test(s))return{a:a,n:''};
m=/^(?:busca|buscar|buscame) (.+?) en (?:google|internet|chrome)$/.exec(s);
if(m)return{a:'buscar',n:m[1]};
m=/^(?:cierra|cerrar|cierrame) (?:el |la |los |las |mi |mis )?(.+)$/.exec(s);
if(m)return{a:'cerrar',n:m[1]};
m=/^(?:cambia|cambiar|cambiate|ve|ir) (?:a |al )(?:la ventana (?:de )?)?(.+)$/.exec(s);
if(m)return{a:'cambiar',n:m[1]};
m=/^(?:abre|abreme|abrir) (?:el |la |los |las |mi |mis )?(.+)$/.exec(s);
if(m){let n=m[1].replace(/^(app|aplicacion|programa) (de )?/,'');
return{a:'abrir',n:{'bloc de notas':'bloc','wasap':'whatsapp','guasap':'whatsapp'}[n]||n}}}
setTimeout(function(){const prev=window.send;
window.send=async function(t){
const s=(t||'').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/^jarvis[,\s]+/,'').replace(/[.!¡]+/g,'').trim();
const c=cmd(s);if(!c)return prev(t);
let k=localStorage.getItem('jpckey');
if(!k){k=(prompt('Clave de la ventana JARVIS PC')||'').trim();if(!k)return;localStorage.setItem('jpckey',k)}
try{const r=await fetch('http://localhost:8765/?a='+c.a+'&n='+encodeURIComponent(c.n),{headers:{'X-Token':k}});
if(r.status==404)return prev(t);
add('u',t);
if(r.status==403){localStorage.removeItem('jpckey');return say('La clave no es correcta. Repite la orden.')}
say(r.ok?'Hecho.':'No pude hacerlo en la laptop.')}
catch(e){add('u',t);say('No encuentro Jarvis PC. Abre el archivo en la laptop.')}};},4000);
})();
