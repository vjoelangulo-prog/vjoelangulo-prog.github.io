(function(){
if(!/Windows/i.test(navigator.userAgent))return;
const L=[[/^(abre|abrir) (chrome|spotify|youtube|whatsapp|la calculadora|el bloc de notas|mis archivos)$/,null],
[/^(pausa|pausar|reanuda|continúa|continua|play)( la música| la musica)?$/,'play'],
[/^siguiente( canción| cancion)?$/,'next'],[/^(canción |cancion )?anterior$/,'prev'],
[/^(sube|subir)( el)? volumen$/,'subir'],[/^(baja|bajar)( el)? volumen$/,'bajar'],[/^(silencio|silencia|quita el silencio)$/,'silencio']];
const N={'la calculadora':'calculadora','el bloc de notas':'bloc','mis archivos':'archivos'};
function say(t){add('j',t);speak(t)}
const prev=window.send;
window.send=async function(t){
const s=(t||'').trim().toLowerCase().replace(/^jarvis[,\s]+/,'').replace(/[.!¡]/g,'');
for(const [re,a] of L){const m=re.exec(s);if(!m)continue;
add('u',t);
let k=localStorage.getItem('jpckey');
if(!k){k=(prompt('Clave de la ventana JARVIS PC')||'').trim();if(!k)return;localStorage.setItem('jpckey',k)}
try{const r=await fetch('http://localhost:8765/?a='+(a||N[m[2]]||m[2]),{headers:{'X-Token':k}});
if(r.status==403){localStorage.removeItem('jpckey');return say('La clave no es correcta. Repite la orden.')}
say(r.ok?'Hecho.':'No pude hacerlo en la laptop.')}
catch(e){say('No encuentro Jarvis PC. Abre el archivo en la laptop.')}
return}
return prev(t)};
})();
