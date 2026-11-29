(function(){
const A=()=>(typeof cfg!=='undefined'&&cfg.addr)||'señor';
let lastJText='';
const oadd=window.add;
window.add=function(w,t,ts,sv2){const r=oadd(w,t,ts,sv2);if(w=='j')lastJText=String(t||'');return r};

const ACK=/^(ok(ey)?|vale|dale|genial|perfecto|excelente|buena idea|me parece bien|suena bien|listo|bien|correcto|de acuerdo|entendido|ya veo|ya entend[ií]|comprendido)[.!,]*$/i;
const THANKS=/^(gracias|muchas gracias|mil gracias|te lo agradezco)[.!,]*$/i;
const REPEAT=/^(repite (eso|lo que dijiste|por favor)|qu[eé] dijiste|puedes repetir(lo)?|otra vez(,? por favor)?|no te escuch[eé])[.?!]*$/i;

const ACKR=['Dale.','Perfecto.','Listo.','Ahí quedó.','Anotado.','De acuerdo.'];
const THANKR=()=>['De nada, '+A()+'.','Para eso estoy, '+A()+'.','Un gusto, '+A()+'.','Cuando quieras, '+A()+'.'];
let lastPick=-1;
function pick(arr){if(arr.length==1)return arr[0];let i;do{i=Math.floor(Math.random()*arr.length)}while(i===lastPick);lastPick=i;return arr[i]}

const prev=window.send;
window.send=async function(t){
t=(t||'').trim();if(!t)return prev(t);
if(REPEAT.test(t)){add('u',t);if(lastJText){add('j',lastJText,Date.now(),false);speak(lastJText)}else{const m='Todavía no le he dicho nada, '+A()+'.';add('j',m);speak(m)}return}
if(THANKS.test(t)&&t.split(/\s+/).length<=4){add('u',t);const m=pick(THANKR());add('j',m);speak(m);return}
if(ACK.test(t)&&t.split(/\s+/).length<=3){add('u',t);const m=pick(ACKR);add('j',m);speak(m);return}
return prev(t)};

const CORR=/(no (me refer[ií]a|es (lo que|a lo que) (pregunt|dije)|entendiste|es eso)|no quise decir eso|te equivocaste|eso no es lo que ped[ií])/i;
const oc=window.call;
window.call=function(b){
try{if(b&&b.systemInstruction&&Array.isArray(b.contents)&&!(b.generationConfig&&b.generationConfig.responseMimeType)){
const last=b.contents[b.contents.length-1],txt=(last&&last.parts&&last.parts[0]&&last.parts[0].text)||'';
if(CORR.test(txt)){const s=JSON.parse(JSON.stringify(b.systemInstruction));
s.parts[0].text+=' El usuario te está corrigiendo porque no entendiste bien lo que pidió antes. Reconócelo en una frase corta sin disculpas largas, y pregúntale con precisión qué necesita, o respóndele exactamente a eso si ya quedó claro.';
b=Object.assign({},b,{systemInstruction:s})}}}catch(e){}
return oc(b)};
})();
