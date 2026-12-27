(function(){
const A=()=>(typeof cfg!=='undefined'&&cfg.addr)||'señor';
const say=t=>{add('j',t);speak(t)};
if(typeof cfg!=='undefined'){cfg.music=cfg.music||{likes:[],history:[]};}

function openUrl(u){try{const myTab=window;const w=window.open(u,'_blank');
if(w){setTimeout(()=>{try{myTab.focus()}catch(e){}},80)}if(!w)say('No pude abrir la pestaña, '+A()+'. Revisa si el navegador bloqueó la ventana emergente.')}catch(e){say('No pude abrir eso, '+A()+'.')}}
const ytSearch=q=>'https://www.youtube.com/results?search_query='+encodeURIComponent(q);
const spSearch=q=>'https://open.spotify.com/search/'+encodeURIComponent(q);

const SITES={
 whatsapp:{re:/whats?app/i,url:'https://web.whatsapp.com/',name:'WhatsApp Web'},
 spotify:{re:/spotify/i,url:'https://open.spotify.com/',name:'Spotify'},
 calendario:{re:/calendari[oa]/i,url:'https://calendar.google.com/',name:'Calendario'},
 correo:{re:/correo|gmail|\bmail\b/i,url:'https://mail.google.com/',name:'Correo'},
 drive:{re:/drive/i,url:'https://drive.google.com/',name:'Drive'},
 youtube:{re:/youtube/i,url:'https://www.youtube.com/',name:'YouTube'}
};
const OPEN_RE=/^(?:jarvis[,\s]+)?(?:por favor[,\s]+)?(?:abre(?:me)?|entra(?:me)? a|[ée]ntra(?:me)? a|ingresa(?:me)? a|p[oó]n(?:me)?|m[eé]tete a|m[eé]teme a|necesito|quiero (?:entrar|ir) a|ll[eé]vame a|ve(?:te)? a|abre(?:me)? la p[aá]gina de)\s+(.+)/i;
const MUSIC_SEARCH=/(?:busca|ponme)\s+(?:canciones|m[uú]sica)\s+de\s+(.+?)(?:\s+en\s+(youtube|spotify))?$/i;
const MUSIC_PLAY=/^(?:jarvis[,\s]+)?(?:pon|reproduce|p[oó]ngame|p[oó]name|quiero escuchar)\s+(.+)/i;
const MOOD_SAD=/(me siento triste|estoy triste|quiero m[uú]sica triste)/i;
const BORED=/(estoy aburrid[oa]|no s[eé] qu[eé] escuchar|no s[eé] qu[eé] poner|no s[eé] qu[eé] m[uú]sica)/i;

function learnTaste(q){if(!cfg.music)return;const n=q.trim();if(n&&!cfg.music.likes.includes(n))cfg.music.likes.push(n);
cfg.music.history.unshift({q:n,t:Date.now()});cfg.music.history=cfg.music.history.slice(0,40);sv()}

let pending=null;
function askPlatform(query,label){
if(cfg.musicPlat){const plat=cfg.musicPlat,u=plat==='spotify'?spSearch(query):ytSearch(query);
openUrl(u,label+' en '+(plat==='spotify'?'Spotify':'YouTube'));
say('Ahí tienes '+label+' en '+(plat==='spotify'?'Spotify':'YouTube')+', '+A()+'.');return}
pending={query,label};say('¿En qué lo pongo, '+A()+': Spotify o YouTube? Di siempre Spotify o siempre YouTube si quieres que lo recuerde.')}

const prev=window.send;
window.send=async function(t){
t=(t||'').trim();if(!t)return prev(t);

if(pending){
 if(/spotify/i.test(t)){const p=pending;pending=null;add('u',t);openUrl(spSearch(p.query));
if(/siempre/i.test(t)){cfg.musicPlat='spotify';sv();say('Listo, siempre lo pondré en Spotify, '+A()+'. Ahí tienes '+p.label+'.')}
else say('Ahí tienes '+p.label+' en Spotify, '+A()+'.');return}
 if(/youtube/i.test(t)){const p=pending;pending=null;add('u',t);openUrl(ytSearch(p.query));
if(/siempre/i.test(t)){cfg.musicPlat='youtube';sv();say('Listo, siempre lo pondré en YouTube, '+A()+'. Ahí tienes '+p.label+'.')}
else say('Ahí tienes '+p.label+' en YouTube, '+A()+'.');return}
 pending=null}

if(MOOD_SAD.test(t)){add('u',t);askPlatform('música triste','música triste');return}
if(BORED.test(t)){add('u',t);const recent=(cfg.music&&cfg.music.likes.slice(-3).join(', '))||'';
const q=recent?('música parecida a '+recent):'música recomendada';
askPlatform(q,recent?('algo parecido a '+recent):'algo para escuchar');return}

let m=MUSIC_SEARCH.exec(t);
if(m){add('u',t);const artist=m[1].trim(),plat=m[2];learnTaste(artist);const q=artist+' música';
if(plat&&/youtube/i.test(plat)){openUrl(ytSearch(q));say('Buscando '+artist+' en YouTube, '+A()+'.');return}
if(plat&&/spotify/i.test(plat)){openUrl(spSearch(q));say('Buscando '+artist+' en Spotify, '+A()+'.');return}
askPlatform(q,'canciones de '+artist);return}

m=MUSIC_PLAY.exec(t);
if(m&&!/whats?app|spotify|correo|gmail|drive|calendari/i.test(m[1])){
const song=m[1].trim();add('u',t);learnTaste(song);askPlatform(song,song);return}

m=OPEN_RE.exec(t);
if(m){const target=m[1].trim();
for(const k in SITES){if(SITES[k].re.test(target)){add('u',t);
if(k==='youtube'){const rest=target.replace(SITES.youtube.re,'').trim();ok=openUrl(rest?ytSearch(rest):SITES.youtube.url)}
else openUrl(SITES[k].url);
if(ok!==false)say('✅ Abrí '+SITES[k].name+' en una pestaña nueva, '+A()+'.');return}}}

return prev(t)};
})();
