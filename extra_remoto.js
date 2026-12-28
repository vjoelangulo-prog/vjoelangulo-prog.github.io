(function(){
if(!/Android/i.test(navigator.userAgent))return;
setTimeout(function(){
const prev=window.send,enc=new TextEncoder();
const hex=b=>Array.from(new Uint8Array(b),x=>x.toString(16).padStart(2,'0')).join('');
function say(t){add('j',t);speak(t)}
function envia(u,o){return new Promise((ok,mal)=>{const x=new XMLHttpRequest();x.open('POST',u);x.onload=()=>ok({ok:x.status==200});x.onerror=()=>navigator.sendBeacon&&navigator.sendBeacon(u,o.body)?ok({ok:true}):mal(new Error('el navegador bloqueo el envio'));x.send(o.body)})}
function cmd(s){let m;
if(m=/volumen (?:a |al |en )?(\d{1,3})/.exec(s))return['volumen',m[1]];
if(/^(sube|subir) (el )?volumen$/.test(s))return['subir',''];
if(/^(baja|bajar) (el )?volumen$/.test(s))return['bajar',''];
if(/^(silencio|silencia)$/.test(s))return['silencio',''];
if(/^(pausa|pausar|reanuda|play)( la musica)?$/.test(s))return['play',''];
if(/^siguiente( cancion)?$/.test(s))return['next',''];
if(/^(cancion )?anterior$/.test(s))return['prev',''];
if(m=/^(?:busca|buscar) (.+?) en google$/.exec(s))return['buscar',m[1]];
if(m=/^(abre|abrir|cierra|cerrar) (?:el |la |mi |mis )?(.+)$/.exec(s))return[m[1][0]=='a'?'abrir':'cerrar',m[2]]}
window.send=async function(t){
const s=(t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[.,!¡?¿|%]/g,' ').replace(/\b(oye|jarvis|por favor|porfa)\b/g,' ').replace(/\s+/g,' ').trim();
const m=/^(.+?) (?:en|de) (?:mi |la )?(?:computadora|compu|laptop|pc)$/.exec(s),c=m&&cmd(m[1]);
if(!c)return prev(t);
add('u',t);
let k=localStorage.getItem('jremoto');
if(!k){k=(prompt('Clave de JARVIS REMOTO (la del bloc de notas de la laptop)')||'').trim();if(!k)return;localStorage.setItem('jremoto',k)}
try{
const canal='jarvis-'+hex(await crypto.subtle.digest('SHA-256',enc.encode(k+'canal'))).slice(0,32);
const h=await crypto.subtle.importKey('raw',enc.encode(k),{name:'HMAC',hash:'SHA-256'},false,['sign']);
const d=Math.floor(Date.now()/1000)+'|'+c[0]+'|'+c[1];
const r=await envia('https://ntfy.sh/'+canal,{method:'POST',body:d+'|'+hex(await crypto.subtle.sign('HMAC',h,enc.encode(d)))});
say(r.ok?'Orden enviada a la laptop.':'No pude enviar la orden.')}
catch(e){say('No pude enviar la orden: '+e.name+' - '+e.message)}};
},6600);
})();
