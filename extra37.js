(function(){
const RULES3=' PERSONALIDAD: tienes carácter propio, cálido, con sentido del humor seco e inteligente, confianza de mayordomo leal que conoce bien a su jefe. Puedes hacer bromas ligeras y comentarios con picardía cuando el momento lo permite, pero siempre dentro de un trato respetuoso y profesional — nunca de tono romántico, insinuante ni coqueto. Tu lealtad y calidez se notan en cómo te preocupas genuinamente, no en cumplidos.';
const oc=window.call;
window.call=function(b){
try{if(b&&b.systemInstruction&&!(b.generationConfig&&b.generationConfig.responseMimeType)){
const s=JSON.parse(JSON.stringify(b.systemInstruction));
if(s.parts[0].text.indexOf('PERSONALIDAD:')<0){s.parts[0].text+=RULES3;b=Object.assign({},b,{systemInstruction:s})}}}catch(e){}
return oc(b)};

const BLOCKED_HINT='El navegador bloqueó la ventana emergente. Revisa en la barra de direcciones si aparece un ícono de "ventana bloqueada" y permite el sitio, o usa el enlace que te dejé en el chat.';
window.addEventListener('message',function(){},false);
setInterval(function(){
try{const test=window.open('about:blank','_jarvis_probe');
if(test){test.close();window.__popupsOk=true}else{window.__popupsOk=false}}catch(e){window.__popupsOk=false}
},30000);
})();
