{
/* ---------- utilidades ---------- */
const $=i=>document.getElementById(i),MAX=6,DECK=60,SEATS=8,SIZES=[3,4,5,6,5,4];
const COL=['#e8604a','#f0b94a','#7cc4b0','#e59ab4','#8fb7de','#f1e3c4','#b79ad6','#c59a6b'];
const BOTS=['Nerea','Bruno','Iria','Teo','Vega','Lúa','Gael'];
const EV=['calma','baja','niebla','temporal','viento','resaca','puerto','faro'];
const LOCAL=new URLSearchParams(location.search).get('red')==='local'; // pruebas entre pestañas, sin internet
// ?prueba permite ser otro jugador en otra pestaña del mismo navegador, con la conexión real
const db=LOCAL||new URLSearchParams(location.search).has('prueba')?sessionStorage:localStorage;
const load=k=>{try{return JSON.parse(db.getItem(k))}catch(e){return null}};
const store=(k,v)=>{try{v==null?db.removeItem(k):db.setItem(k,JSON.stringify(v))}catch(e){}};
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const clean=t=>String(t??'').replace(/[<>&"'`]/g,'').trim().slice(0,12);
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const rnd=n=>Math.random()*n|0,rid=()=>Array.from({length:4},()=>Math.random().toString(36).slice(2,8)).join('');
const newCode=()=>Array.from({length:5},()=>'ABCDEFGHJKLMNPQRSTUVWXYZ'[rnd(24)]).join('');
const fixCode=t=>String(t||'').toUpperCase().replace(/[^A-Z]/g,'').slice(0,5);
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
let UID=load('ap-uid');if(!UID){UID=rid();store('ap-uid',UID)}

/* Textos del juego. El rótulo dibujado de cada idioma está en art.js */
const NOMBRE={es:'A Pique',en:'Sunk'};
const s1=(n,a,b)=>n+' '+(Math.abs(n)===1?a:b),bz=n=>s1(n,'baza','bazas'),gt=n=>s1(n,'grieta','grietas'),tk=n=>s1(n,'trick','tricks'),lk=n=>s1(n,'crack','cracks');
const TXT={
es:{

tetoca:'¡Te toca!',
apique:'¡A pique!',atierra:'¡Tierra!',ganastu:'¡Has ganado!',salta:'Toca para saltar',
nowhost:'Ahora eres el anfitrión',newhost:n=>`${n} es ahora el anfitrión`,tomo:'Seguir sin el anfitrión',sure:c=>`¿Salir de la partida ${c}?`,sureh:'Si hay alguien más conectado, pasará a ser el anfitrión y la ronda empezará de nuevo.',sureg:'Los demás siguen jugando. Tu barco lo llevará el móvil.',stay:'Me quedo',del:c=>`Borrar la partida ${c}`,ev:[['Mar en calma','Todo normal: gana la carta más alta.'],['Marea baja','Al revés: el número más bajo gana la baza.'],['Niebla','Dices tu número sin ver el de los demás. Luego se enseñan.'],['Temporal','Los fallos cuentan el doble: dos grietas por cada uno.'],['Viento cruzado','Tras decir tu número, das una carta al siguiente y te dan otra.'],['Resaca','La última baza de la ronda cuenta como 2.'],['Puerto seguro','Si aciertas tu número, tapas una grieta.'],['Faro encendido','Ves la carta más alta de cada rival.']],
desc:'Juego de cartas de bazas para 2 a 8 personas, cada una con su móvil.',info:'Info',infoA:'Info: normas de esta ronda y ejemplo',leaks:gt,
kicked:'El anfitrión te ha sacado de la partida.',noenter:'No se ha podido entrar.',started:'Esa partida ya ha empezado.',full:'La partida está llena.',
round:(r,n,e)=>`Ronda ${r}, ${n} cartas. Evento: ${t('ev')[e][0]}. ${t('ev')[e][1]}`,
choosing:n=>`${n} está eligiendo su número`,lastbid:(n,x)=>`Eres el último: no puedes decir ${n}, porque la suma daría justo ${x}`,yourbid:'Te toca: di cuántas bazas ganarás',sum:(a,b)=>`Entre todos queréis ganar ${a} y se juegan ${b}`,
passing:'Esperando a que todos pasen carta',passto:n=>`Elige una carta para ${n}`,got:(n,c)=>`${n} te pasa un ${c}`,plays:n=>`Juega ${n}`,playx2:'Última baza: ¡quien la gane se apunta 2!',play:'Te toca: elige una carta',trickto:n=>`Baza para ${n}`,trickme:'Te llevas la baza',
opening:'Abriendo la partida…',entering:c=>`Entrando en ${c}…`,noans:'No hay respuesta. Revisa el código y que el anfitrión tenga el juego abierto.',recon:'Reconectando… Comprueba que el anfitrión tiene el juego abierto.',
noconn:'No se ha podido conectar. Revisa internet y prueba otra vez.',
nobid:'sin apuesta',high:n=>`Alta: ${n}`,howmany:'¿Cuántas bazas ganarás?',bidA:n=>`Apostar ${n}`,need:n=>`Te ${n===1?'falta':'faltan'} ${bz(n)}`,over:n=>`Te ${n===1?'sobra':'sobran'} ${bz(n)}`,exact:'Vas clavado: no ganes ninguna más',
off:n=>`${n} no tiene conexión.`,sub:'Que juegue solo',cardA:n=>`Carta ${n}`,wait:n=>`Esperando a que ${n} continúe…`,code:'Código de la partida',share:'Compartir enlace',you:'tú',bot:'automático',offl:'sin conexión',kick:'Quitar',kickA:n=>`Quitar a ${n}`,addbot:'Añadir rival automático',waitp:'Esperando jugadores…',start:n=>`Empezar con ${n}`,leave:'Salir',
tie:n=>`Empatan ${n}`,youwin:'¡Ganas la travesía!',wins:n=>`Gana ${n}`,wreck:n=>`¡Naufragio! A pique: ${n}`,nailed:'¡Clavado!',water:'Entra agua',said:(a,b)=>`Dijo ${a}, ganó ${b}`,plug:'tapa una',dry:'Intacto',again:'Otra partida',next:'Siguiente ronda',inforules:'Info y normas',
moment:'Un momento',shareT:c=>`Entra en mi partida de ${NOMBRE.es}. Código: ${c}`,copied:'Enlace copiado',aloud:c=>`Di el código en voz alta: ${c}`,
guia:[['Gana la carta más alta','Eso es ganar una baza. Ojo: un evento puede cambiarlo.'],['Di cuántas ganarás','Mira tus cartas y elige un número antes de jugar.'],['Acierta justo','Ni una más ni una menos. Cada fallo es una grieta.'],['Cada ronda, un evento','Cambia una norma. Toca uno para verlo.'],['¡Con 6 grietas, a pique!','Se acaba la partida. Gana quien tenga menos.']],
bocadillo:'Ganaré 2',dijo:'Dijo 2',gano:n=>`Ganó ${n}`,sig:'Siguiente',ant:'Anterior',ajugar:'¡Entendido!',paso:(a,b)=>`Paso ${a} de ${b}`,fina:'Letra pequeña',
rules:[['Cartas por ronda:','3, 4, 5, 6, 5, 4 y vuelta a empezar.'],['El último en elegir número','no puede hacer que la suma cuadre con las bazas que hay. Así siempre falla alguien. Con Niebla no se aplica.'],['Barco con 1/2:','ha ganado 1 y dijo 2.']],
ex:['Salen 21, 38, 9 y 46. Gana la baza el <b>46</b>, el más alto.','Salen 21, 38, 9 y 46. Gana la baza el <b>9</b>, el más bajo. Tus cartas bajas son las buenas.','Luis, Mar y Ana ya han dicho su número, pero tú solo ves «?». Eliges mirando únicamente tus cartas. Después se enseñan todos y se juega como siempre.','Dijiste 2 y ganaste 1. Fallas por 1, pero te llevas <b>2 grietas</b>.','Tienes 12, 41 y 57 y dices «ganaré 2». Regalas el 12 al siguiente y el anterior te da un 30. Juegas con 30, 41 y 57, y tu número <b>sigue siendo 2</b>.','Quien gana la <b>última baza</b> se apunta <b>2</b> en vez de 1. Las demás valen 1, como siempre.<br><br><b>Dijiste 2</b> y solo ganas la última: ¡clavado!<br><b>Dijiste 1</b> y solo ganas la última: te pasas por 1.<br><br>Piensa bien qué carta te guardas para el final.','Tienes 3 grietas. Dijiste 2 y ganaste 2: aciertas y te quedas con <b>2 grietas</b>.','Debajo de cada barco ves su carta más alta. Si tu mejor carta es un 41, el rival del <b>49</b> puede ganarte.'],
give:'Das',take:'Te dan',trickn:n=>`Baza ${n}`,lastt:'Última',
plan:(b,w,d,low)=>`Dijiste ${b} y llevas ${w}. `+(d>0?`Te ${d===1?'falta':'faltan'} ${bz(d)}: te ayudan las cartas ${low?'bajas':'altas'}.`:(d===0?'Ya estás clavado':`Te has pasado por ${-d}`)+`: intenta no ganar más, con cartas ${low?'altas':'bajas'}.`),
nres:'La ronda ha terminado. Mirad las grietas de cada uno.',nend:'La partida ha terminado. Gana quien tenga menos grietas.',nlob:'La partida aún no ha empezado.',nbid:(x,no)=>`<b>Te toca.</b> Di cuántas bazas vas a ganar, de 0 a ${x}.`+(no!=null?` No puedes decir ${no}: eres el último y la suma daría justo ${x}.`:''),npass:n=>`<b>Te toca.</b> Elige la carta que regalas a ${n}. Tu número no cambia.`,nplay:'<b>Te toca jugar una carta.</b>',nturn:n=>`Es el turno de ${n}.`,nlook:'Mira tus cartas y piensa cuántas bazas puedes ganar.',
evof:n=>`Evento de la ronda ${n}`,evex:'Ejemplo de evento',example:'Ejemplo',now:'Ahora mismo',backg:'Volver al juego',leaveg:'Salir de la partida',
typename:'Escribe tu nombre',yourname:'Tu nombre',tag:'Di cuántas bazas vas a ganar. Acierta y sigue seco; falla y entra agua.',resume:c=>`Volver a la partida ${c}`,newg:'Nueva partida',join:'Unirme con un código',how:'Cómo se juega',back:'Volver',joint:'Únete a la partida',codel:'Código',joinb:'Unirme',create:'Crear partida',lang:'Idioma'},
en:{

tetoca:'Your turn!',
apique:'Going down!',atierra:'Land ahoy!',ganastu:'You win!',salta:'Tap to skip',
nowhost:'You are the host now',newhost:n=>`${n} is the host now`,tomo:'Carry on without the host',sure:c=>`Leave game ${c}?`,sureh:'If anyone else is connected, they become the host and the round starts again.',sureg:'The others keep playing. The computer takes over your boat.',stay:'Stay',del:c=>`Delete game ${c}`,ev:[['Calm sea','Nothing changes: the highest card wins.'],['Low tide','Reversed: the lowest number wins the trick.'],['Fog','You call your number without seeing the others. Then they are revealed.'],['Storm','Misses count double: two cracks for each one.'],['Crosswind','After calling your number, you give a card to the next player and get one too.'],['Undertow','The last trick of the round counts as 2.'],['Safe harbour','Hit your number exactly and you patch one crack.'],['Lighthouse','You can see each rival\'s highest card.']],
desc:'A trick-taking card game for 2 to 8 players, each on their own phone.',info:'Info',infoA:'Info: this round\'s rules and an example',leaks:lk,
kicked:'The host removed you from the game.',noenter:'Could not join.',started:'That game has already started.',full:'The game is full.',
round:(r,n,e)=>`Round ${r}, ${n} cards. Event: ${t('ev')[e][0]}. ${t('ev')[e][1]}`,
choosing:n=>`${n} is choosing a number`,lastbid:(n,x)=>`You are last: you can't say ${n}, because the total would be exactly ${x}`,yourbid:'Your turn: how many tricks will you win?',sum:(a,b)=>`Together you want ${a}, and there are ${b}`,
passing:'Waiting for everyone to pass a card',passto:n=>`Choose a card for ${n}`,got:(n,c)=>`${n} gives you a ${c}`,plays:n=>`${n} to play`,playx2:'Last trick: whoever wins it scores 2!',play:'Your turn: choose a card',trickto:n=>`Trick to ${n}`,trickme:'You win the trick',
opening:'Opening the game…',entering:c=>`Joining ${c}…`,noans:'No answer. Check the code and that the host has the game open.',recon:'Reconnecting… Check that the host has the game open.',
noconn:'Could not connect. Check your internet and try again.',
nobid:'no call yet',high:n=>`High: ${n}`,howmany:'How many tricks will you win?',bidA:n=>`Call ${n}`,need:n=>`You need ${s1(n,'more trick','more tricks')}`,over:n=>`You are ${tk(n)} over`,exact:'Spot on: don\'t win any more',
off:n=>`${n} is offline.`,sub:'Let the computer play',cardA:n=>`Card ${n}`,wait:n=>`Waiting for ${n} to continue…`,code:'Game code',share:'Share link',you:'you',bot:'computer',offl:'offline',kick:'Remove',kickA:n=>`Remove ${n}`,addbot:'Add a computer rival',waitp:'Waiting for players…',start:n=>`Start with ${n}`,leave:'Leave',
tie:n=>`Tie: ${n}`,youwin:'You win the voyage!',wins:n=>`${n} wins`,wreck:n=>`Shipwreck! Sunk: ${n}`,nailed:'Spot on!',water:'Taking on water',said:(a,b)=>`Called ${a}, won ${b}`,plug:'patches one',dry:'Intact',again:'Play again',next:'Next round',inforules:'Info and rules',
moment:'One moment',shareT:c=>`Join my ${NOMBRE.en} game. Code: ${c}`,copied:'Link copied',aloud:c=>`Read the code out loud: ${c}`,
guia:[['The highest card wins','That is winning a trick. Watch out: an event can change it.'],['Call how many you\'ll win','Look at your cards and pick a number before playing.'],['Hit it exactly','Not one more, not one less. Each miss is a crack.'],['Every round, an event','It changes one rule. Tap one to see it.'],['6 cracks and you sink!','The game ends. Whoever has the fewest wins.']],
bocadillo:'I\'ll win 2',dijo:'Called 2',gano:n=>`Won ${n}`,sig:'Next',ant:'Previous',ajugar:'Got it!',paso:(a,b)=>`Step ${a} of ${b}`,fina:'Small print',
rules:[['Cards per round:','3, 4, 5, 6, 5, 4, then start over.'],['The last player to call','can\'t make the total match the tricks available. That way someone always misses. This does not apply in Fog.'],['A boat showing 1/2:','has won 1 and called 2.']],
ex:['The cards are 21, 38, 9 and 46. The <b>46</b> wins the trick because it is the highest.','The cards are 21, 38, 9 and 46. The <b>9</b> wins the trick because it is the lowest. Your low cards are the good ones.','Luis, Mar and Ana have already called, but you only see "?". You choose using just your own cards. Then all numbers are revealed and you play as usual.','You called 2 and won 1. You missed by 1, but you take <b>2 cracks</b>.','You have 12, 41 and 57 and call 2. You give the 12 to the next player, and the previous one gives you a 30. You play with 30, 41 and 57, and your number <b>is still 2</b>.','Whoever wins the <b>last trick</b> scores <b>2</b> instead of 1. The others count 1, as usual.<br><br><b>You called 2</b> and win only the last one: spot on!<br><b>You called 1</b> and win only the last one: you are 1 over.<br><br>Think about which card you save for the end.','You have 3 cracks. You called 2 and won 2: spot on, so you are left with <b>2 cracks</b>.','Under each boat you see its highest card. If your best card is a 41, the rival with the <b>49</b> can beat you.'],
give:'You give',take:'You get',trickn:n=>`Trick ${n}`,lastt:'Last',
plan:(b,w,d,low)=>`You called ${b} and have won ${w}. `+(d>0?`You need ${s1(d,'more trick','more tricks')}: your ${low?'low':'high'} cards help.`:(d===0?'You are spot on':`You are ${-d} over`)+`: try not to win any more, using ${low?'high':'low'} cards.`),
nres:'The round is over. Check everyone\'s cracks.',nend:'The game is over. Whoever has the fewest cracks wins.',nlob:'The game has not started yet.',nbid:(x,no)=>`<b>Your turn.</b> Call how many tricks you will win, from 0 to ${x}.`+(no!=null?` You can't say ${no}: you are last and the total would be exactly ${x}.`:''),npass:n=>`<b>Your turn.</b> Choose the card you give to ${n}. Your number does not change.`,nplay:'<b>Your turn to play a card.</b>',nturn:n=>`It is ${n}'s turn.`,nlook:'Look at your cards and think how many tricks you can win.',
evof:n=>`Round ${n} event`,evex:'Sample event',example:'Example',now:'Right now',backg:'Back to the game',leaveg:'Leave the game',
typename:'Type your name',yourname:'Your name',tag:'Call how many tricks you will win. Hit it and stay dry; miss and you take on water.',resume:c=>`Return to game ${c}`,newg:'New game',join:'Join with a code',how:'How to play',back:'Back',joint:'Join the game',codel:'Code',joinb:'Join',create:'Create game',lang:'Language'}};
let LANG=load('ap-lang');if(!TXT[LANG])LANG=/^(es|ca|gl|eu)/i.test(navigator.language||'es')?'es':'en';
const t=(k,...a)=>{const v=TXT[LANG][k];return typeof v==='function'?v(...a):v};
/* los avisos viajan como [clave, datos] y cada móvil los lee en su idioma */
const tr=m=>Array.isArray(m)&&Object.hasOwn(TXT.es,m[0])?String(t(m[0],...m.slice(1))):'';
function setLang(l){if(TXT[l]){LANG=l;store('ap-lang',l)}document.documentElement.lang=LANG;document.title=NOMBRE[LANG];document.querySelector('meta[name=description]').content=t('desc');$('menu').textContent=t('info');$('menu').setAttribute('aria-label',t('infoA'));$('parte').setAttribute('aria-label',t('infoA'))}
const langs=(corto=false)=>`<div class="langs" role="group" aria-label="${t('lang')}">${[['es','Español'],['en','English']].map(([k,n])=>`<button data-lang="${k}" lang="${k}" aria-pressed="${k===LANG}" aria-label="${n}">${corto?k.toUpperCase():n}</button>`).join('')}</div>`;

/* ---------- red ----------
   Mismo sistema que La Urna: los mensajes pasan por un servidor MQTT público, cifrados con una
   clave que sale del código. No hay conexión directa entre móviles, así que funciona con datos y wifi.
   Para no depender de terceros, cambia BROKERS por un servidor propio. */
const BROKERS=['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt'];
const u8=new TextEncoder(),t8=new TextDecoder(),hex=b=>Array.from(b,x=>x.toString(16).padStart(2,'0')).join('');
const brokerOf=c=>c.charCodeAt(0)%BROKERS.length;
async function cifra(code){
 const base=await crypto.subtle.importKey('raw',u8.encode(code),'PBKDF2',false,['deriveBits','deriveKey']);
 const prm=s=>({name:'PBKDF2',hash:'SHA-256',iterations:150000,salt:u8.encode('a-pique/'+s)});
 const key=await crypto.subtle.deriveKey(prm('clave'),base,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
 const sala=hex(new Uint8Array(await crypto.subtle.deriveBits(prm('sala'),base,80)));
 return{sala,
  async cierra(m){const iv=crypto.getRandomValues(new Uint8Array(12)),d=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},key,u8.encode(JSON.stringify(m)))),o=new Uint8Array(12+d.length);o.set(iv);o.set(d,12);return o},
  async abre(b){return JSON.parse(t8.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b.subarray(0,12)},key,b.subarray(12))))}}}
/* paquete MQTT 3.1.1: tipo, longitud variable y contenido */
function paquete(tipo,...ps){let n=ps.reduce((a,p)=>a+p.length,0);const h=[tipo];do{h.push(n%128|(n>=128?128:0));n=Math.floor(n/128)}while(n);const o=new Uint8Array(h.length+ps.reduce((a,p)=>a+p.length,0));o.set(h);let i=h.length;for(const p of ps){o.set(p,i);i+=p.length}return o}
const campo=s=>{const b=u8.encode(s);return Uint8Array.of(b.length>>8,b.length&255,...b)};
/* enlace con el servidor; se rehace solo si se corta. Conserva el orden de los mensajes */
function enlace(code,buzon,cb){
 let ws=null,lista=false,cerrado=false,fallos=0,oido=0,rt=0,c=null,sale=Promise.resolve(),entra=Promise.resolve();
 const conecta=()=>{
  if(cerrado)return;clearTimeout(rt);let buf=new Uint8Array(0),s;
  try{s=ws=new WebSocket(BROKERS[brokerOf(code)],'mqtt')}catch(e){cb.err('red');return}
  oido=Date.now();s.binaryType='arraybuffer';
  s.onopen=()=>s.send(paquete(0x10,campo('MQTT'),Uint8Array.of(4,2,0,30),campo('apique-'+rid().slice(0,14))));
  s.onmessage=e=>{
   oido=Date.now();const a=new Uint8Array(e.data),j=new Uint8Array(buf.length+a.length);j.set(buf);j.set(a,buf.length);buf=j;
   for(;;){
    let n=0,i=1,sh=0,b=128;while(b&128){if(i>=buf.length||i>4)return;b=buf[i++];n+=(b&127)<<sh;sh+=7}
    if(buf.length<i+n)return;
    const tipo=buf[0]>>4,qos=buf[0]>>1&3,x=buf.slice(i,i+n);buf=buf.slice(i+n);
    if(tipo===2){if(x[1]===0)s.send(paquete(0x82,Uint8Array.of(0,1),campo(c.sala0+buzon),Uint8Array.of(0)));else s.close()}
    else if(tipo===9){lista=true;fallos=0;cb.open()}
    else if(tipo===3){const d=x.slice(2+(x[0]<<8|x[1])+(qos?2:0));entra=entra.then(()=>c.abre(d)).then(m=>{if(!cerrado)cb.msg(m)}).catch(()=>{})}}};
  s.onclose=()=>{if(ws!==s)return;lista=false;if(cerrado)return;if(++fallos>2)cb.err('red');if(!cerrado)rt=setTimeout(conecta,Math.min(8000,500*2**fallos))};
  s.onerror=()=>s.close()};
 const rehace=()=>{const v=ws;ws=null;lista=false;v?.close();conecta()};
 const ping=setInterval(()=>{if(lista&&ws?.readyState===1)ws.send(paquete(0xc0));if(ws&&Date.now()-oido>25000)rehace()},10000);
 const despierta=()=>{if(c&&!document.hidden&&(!ws||ws.readyState>1||Date.now()-oido>12000))rehace()};
 document.addEventListener('visibilitychange',despierta);addEventListener('online',despierta);
 cifra(code).then(k=>{c=k;c.sala0='apique/1/'+k.sala+'/';conecta()}).catch(()=>cb.err('red'));
 return{send(a,m){sale=sale.then(()=>c.cierra(m)).then(d=>{if(lista&&ws?.readyState===1)ws.send(paquete(0x30,campo(c.sala0+a),d))}).catch(()=>{})},
  close(){cerrado=true;clearInterval(ping);clearTimeout(rt);document.removeEventListener('visibilitychange',despierta);removeEventListener('online',despierta);ws?.close()}}}
const mqttNet={
 host(code,cb){const cs={},l=enlace(code,'h',{open:cb.open,err:cb.err,msg(m){
   const f=String(m?.f||'');if(!/^[a-z0-9]{8,40}$/.test(f))return;
   cs[f]??={send:d=>l.send('g/'+f,d),close(){}};cb.msg(cs[f],m.d)}}),yo=rid();l.soy=m=>l.send('h',{f:yo,d:m});return l},
 join(code,cb){const yo=rid(),l=enlace(code,'g/'+yo,cb);return{send:d=>l.send('h',{f:yo,d}),close:()=>l.close()}}};
const PRE='a-pique-v1-';
const localNet={
 host(code,cb){
  const ch=new BroadcastChannel(PRE+code),cs={},yo=rid();
  ch.onmessage=({data:{to,from,d}})=>{if(to!=='H')return;cs[from]??={send:m=>ch.postMessage({to:from,d:m}),close(){}};
   if(d==='+')ch.postMessage({to:from,d:'+'});else if(d==='-')cb.close(cs[from]);else cb.msg(cs[from],d)};
  setTimeout(()=>cb.open(),0);return{close:()=>ch.close(),soy:m=>ch.postMessage({to:'H',from:yo,d:m})}},
 join(code,cb){
  const ch=new BroadcastChannel(PRE+code),me=rid();let cerrado=false;
  ch.onmessage=({data:{to,d}})=>{if(to===me)d==='+'?cb.open():cb.msg(d)};
  ch.postMessage({to:'H',from:me,d:'+'});
  return{send:m=>{if(!cerrado)ch.postMessage({to:'H',from:me,d:m})},close(){if(cerrado)return;cerrado=true;ch.postMessage({to:'H',from:me,d:'-'});ch.close()}}}};
const net=LOCAL?localNet:mqttNet;

/* ---------- anfitrión: reparte, arbitra y manda a cada uno solo lo suyo ---------- */
let role=null,G=null,link=null,game=0,qid=0,goNext=null,timer=0;
const is=k=>EV[G.parte]===k,total=()=>G.size+(is('resaca')?1:0),pw=c=>is('baja')?DECK+1-c:c;
const libre=()=>{let c=0;while(G.P.some(p=>p.c===c))c++;return c};
const seat=(n,uid,bot,c=0)=>({n,uid,c,bot:!!bot,conn:null,seen:0,lk:0,hand:[],bid:null,won:0,q:null,m:''});
const online=(p,i)=>i===0||p.bot||!!p.conn;
function view(i){
 const me=G.P[i];
 return{code:G.code,phase:G.phase,you:i,R:G.R,parte:G.parte,size:G.size,total:total(),trick:G.trick,win:G.win,turn:G.turn,msg:me.m||G.msg,hand:me.hand,
  ask:me.q?{id:me.q.id,k:me.q.k,no:me.q.no}:null,rows:G.rows,
  P:G.P.map((p,j)=>({n:p.n,c:p.c,lk:p.lk,won:p.won,bid:G.secret&&j!==i&&p.bid!=null?'?':p.bid,on:online(p,j),bot:p.bot,top:G.phase==='play'&&is('faro')&&p.hand.length?Math.max(...p.hand):0}))}}
const manda=(p,i)=>p.conn.send({t:'v',v:view(i),s:p.seq,g:snap()});
function push(){G.P.forEach((p,i)=>{if(i===0)render(view(0));else if(p.conn){p.seq=(p.seq|0)+1;manda(p,i)}})}
/* copia de la partida al empezar la ronda: sirve para volver o para que otro siga como anfitrión */
function snap(){const on=G.phase==='play'||G.phase==='res';return{ep:G.ep,on,R:!on?0:G.phase==='play'?G.R-1:G.R,lead:G.lead,P:G.P.map(p=>({n:p.n,uid:p.uid,bot:p.bot,c:p.c,lk:on?p.lk:0}))}}
const keep=()=>store('ap-ses',{role:'host',code:G.code,g:snap()});
/* la misma partida con otro anfitrión: se conserva el orden de turno y el color de cada barco */
function heredar(g,uid,fuera){
 let P=g.P.map(p=>({...p})),L=P[g.lead]||P[0];
 if(fuera){if(L.uid===fuera)L=P[(P.indexOf(L)+1)%P.length];P=P.filter(p=>p.uid!==fuera)}
 const k=P.findIndex(p=>p.uid===uid);if(k<0)return null;
 P=[...P.slice(k),...P.slice(0,k)];P[0].bot=false;
 const on=g.on&&P.length>1;if(!on)P.forEach(p=>p.lk=0);
 return{ep:g.ep+1,on,R:on?g.R:0,lead:Math.max(0,P.indexOf(L)),P}}

/* rivales automáticos: solo usan su mano y lo que está a la vista */
function botBid(p,no){
 const e=p.hand.reduce((s,c)=>s+Math.pow((pw(c)-1)/(DECK-1),G.P.length-1),0)*total()/G.size+(Math.random()-.5)*.5;
 let b=Math.max(0,Math.min(total(),Math.round(e)));
 if(b===no)b=b===0?1:b===total()?b-1:e>b?b+1:b-1;
 return b}
function botCard(p){
 const N=G.P.length,h=[...p.hand].sort((a,b)=>pw(a)-pw(b)),top=Math.max(0,...G.trick.map(t=>pw(t.c))),last=G.trick.length===N-1,need=p.bid-p.won;
 const up=h.filter(c=>pw(c)>top),dn=h.filter(c=>pw(c)<top);
 if(need>0){
  if(!up.length)return h[0];
  if(last)return up[0];
  const best=up[up.length-1];
  return need>=h.length||Math.pow(pw(best)/DECK,N-1-G.trick.length)>.45?best:h[0]}
 if(dn.length)return dn[dn.length-1];
 return last?h[h.length-1]:h[0]}
const botPass=p=>{const h=[...p.hand].sort((a,b)=>pw(a)-pw(b));return p.bid/G.size>1/G.P.length?h[0]:h[h.length-1]};
const botDo=(p,k,no)=>k==='bid'?botBid(p,no):k==='pass'?botPass(p):botCard(p);
async function ask(i,k,no=null){
 const p=G.P[i];
 if(p.bot){push();await wait(700);return botDo(p,k,no)}
 return new Promise(r=>{p.q={id:++qid,k,no,r};push()})}
function reply(p,v){const q=p.q;p.q=null;q.r(v)}
function setBot(p,on){p.bot=on;if(on&&p.q)reply(p,botDo(p,p.q.k,p.q.no));push()}

function handle(i,m){
 const p=G.P[i];if(!p||!m)return;
 if(m.t==='ans'){
  const q=p.q;if(!q||q.id!==m.q||!Number.isInteger(m.v))return;
  if(q.k==='bid'?m.v<0||m.v>total()||m.v===q.no:!p.hand.includes(m.v))return;
  reply(p,m.v);return}
 if(i)return;
 const o=G.P[m.i];
 if(m.t==='bot'&&G.phase==='lobby'&&G.P.length<SEATS){G.P.push(seat(BOTS.find(b=>!G.P.some(x=>x.n===b))||'Rival',null,true,libre()));keep();push()}
 if(m.t==='kick'&&G.phase==='lobby'&&m.i>0&&o){o.conn?.send({t:'no',m:['kicked']});G.P.splice(m.i,1);keep();push()}
 if(m.t==='start'&&G.phase==='lobby'&&G.P.length>1){G.lead=rnd(G.P.length);play(++game)}
 if(m.t==='sub'&&m.i>0&&o&&!o.conn)setBot(o,true);
 if(m.t==='next'&&goNext){const r=goNext;goNext=null;r()}}

async function play(g){
 const live=()=>g===game,N=G.P.length;
 while(live()){
  G.phase='play';G.R++;keep();G.size=SIZES[(G.R-1)%SIZES.length];
  const old=G.parte;do G.parte=G.R===1?0:rnd(EV.length);while(G.R>1&&G.parte===old);
  const d=shuffle(Array.from({length:DECK},(_,i)=>i+1));
  for(const p of G.P){p.hand=d.splice(0,G.size).sort((a,b)=>a-b);p.bid=null;p.won=0;p.q=null;p.m=''}
  G.trick=[];G.win=G.turn=-1;G.secret=is('niebla');G.rows=null;
  G.msg=['round',G.R,G.size,G.parte];push();await wait(4500);if(!live())return;
  let sum=0;
  for(let k=0;k<N;k++){
   const i=G.turn=(G.lead+k)%N,p=G.P[i],r=total()-sum,no=k===N-1&&!G.secret&&r>=0?r:null;
   G.msg=['choosing',p.n];p.m=no!=null?['lastbid',no,total()]:['yourbid'];
   const b=await ask(i,'bid',no);if(!live())return;p.bid=b;p.m='';sum+=b}
  G.secret=false;G.turn=-1;G.msg=['sum',sum,total()];push();await wait(2200);if(!live())return;
  if(is('viento')){
   G.msg=['passing'];
   const out=await Promise.all(G.P.map(async(p,i)=>{p.m=['passto',G.P[(i+1)%N].n];const c=await ask(i,'pass');p.m='';if(live())push();return c}));
   if(!live())return;
   G.P.forEach((p,i)=>{p.hand=p.hand.filter(c=>c!==out[i])});
   G.P.forEach((p,i)=>{const j=(i+N-1)%N;p.hand.push(out[j]);p.hand.sort((a,b)=>a-b);p.m=['got',G.P[j].n,out[j]]});
   push();await wait(3600);if(!live())return;G.P.forEach(p=>p.m='')}
  let first=G.lead;
  for(let z=0;z<G.size;z++){
   G.trick=[];G.win=-1;const worth=is('resaca')&&z===G.size-1?2:1;
   for(let k=0;k<N;k++){
    const i=G.turn=(first+k)%N,p=G.P[i];
    G.msg=['plays',p.n];p.m=worth===2?['playx2']:['play'];
    const c=await ask(i,'card');if(!live())return;
    p.m='';p.hand=p.hand.filter(x=>x!==c);G.trick.push({i,c})}
   const w=G.trick.reduce((a,b)=>pw(b.c)>pw(a.c)?b:a);G.win=first=w.i;G.turn=-1;G.P[w.i].won+=worth;
   G.msg=['trickto',G.P[w.i].n];G.P[w.i].m=['trickme'];push();await wait(2000);if(!live())return;G.P[w.i].m=''}
  G.rows=G.P.map(p=>{const e=Math.abs(p.bid-p.won),b=p.lk;p.lk=e?b+e*(is('temporal')?2:1):is('puerto')?Math.max(0,b-1):b;return{bid:p.bid,won:p.won,d:p.lk-b}});
  G.lead=(G.lead+1)%N;G.trick=[];G.win=-1;G.msg='';
  const over=G.P.some(p=>p.lk>=MAX);G.phase=over?'end':'res';if(!over)keep();
  push();await new Promise(r=>goNext=r);if(!live())return;
  if(over){lobby();return}}}
function lobby(){G.P.forEach(p=>Object.assign(p,{lk:0,hand:[],bid:null,won:0,q:null,m:''}));Object.assign(G,{phase:'lobby',R:0,trick:[],win:-1,turn:-1,rows:null,msg:'',parte:0,size:0,secret:false});keep();push()}

/* alguien se va: en la sala desaparece; a mitad de partida su barco lo lleva el móvil */
function fuera(p){p.conn=null;if(G.phase==='lobby')G.P.splice(G.P.indexOf(p),1);else setBot(p,true);keep();push()}
function hostGame(name,ses){
 let tries=0;role='host';
 const blank={ep:0,phase:'lobby',R:0,lead:0,parte:0,size:0,trick:[],win:-1,turn:-1,secret:false,msg:'',rows:null};
 G={...blank,code:ses?ses.code:newCode(),P:ses?ses.g.P.map(s=>Object.assign(seat(s.n,s.uid,s.bot,s.c??0),{lk:s.lk})):[seat(name,UID)]};
 if(ses){G.ep=ses.g.ep|0;G.R=ses.g.R;G.lead=ses.g.lead}
 let opened=false;
 const go=()=>{busy(t('opening'));const mio=link=net.host(G.code,{
  open(){if(opened)return;opened=true;awake();keep();if(ses?.g.on)play(++game);else push();
   timer=setInterval(()=>{let ch=false;for(const p of G.P)if(p.conn&&Date.now()-p.seen>13000){p.conn=null;ch=true}if(ch)push();mio.soy({t:'soy',ep:G.ep,uid:UID})},3000)},
  msg(c,m){
   if(!G||link!==mio||!m||typeof m!=='object')return;
   // si otro ya lleva esta partida (porque yo no estaba), entro como invitado
   if(m.t==='soy'){if(m.uid!==UID&&(m.ep>G.ep||m.ep===G.ep&&m.uid<UID)){const c=G.code,n=G.P[0].n;clearInterval(timer);game++;goNext=null;link=null;role=null;G=null;mio.close();joinGame(c,n)}return}
   if(m.t==='bye'&&m.uid){const p=G.P.find((x,i)=>i&&x.uid===m.uid);if(p)fuera(p);return}
   let p=G.P.find(x=>x.conn===c);
   if(m.t==='hi'){
    const uid=String(m.uid||'');if(uid.length<12||uid===UID)return c.send({t:'no',m:['noenter']});
    p=G.P.find(x=>x.uid===uid);
    if(!p){
     if(G.phase!=='lobby')return c.send({t:'no',m:['started']});
     if(G.P.length>=SEATS)return c.send({t:'no',m:['full']});
     let n=clean(m.n)||'Jugador',b=n,k=2;while(G.P.some(x=>x.n===n))n=b.slice(0,10)+' '+k++;
     p=seat(n,uid,false,libre());G.P.push(p)}
    p.conn=c;p.seen=Date.now();p.bot=false;keep();push();return}
   if(!p){if(m.t==='p')c.send({t:'re'});return}
   p.seen=Date.now();
   if(m.t==='p')return c.send(m.s===p.seq?{t:'p'}:{t:'v',v:view(G.P.indexOf(p)),s:p.seq,g:snap()});
   if(m.t==='bye'){fuera(p);return}
   if(m.t==='ans')handle(G.P.indexOf(p),m)},
  close(c){if(!G||link!==mio)return;const p=G.P.find(x=>x.conn===c);if(p){p.conn=null;push()}},
  err(e){
   if(opened||!G||link!==mio&&link)return;
   link?.close();
   if(!ses&&++tries<3){const b=brokerOf(G.code);do G.code=newCode();while(brokerOf(G.code)===b);setTimeout(()=>role==='host'&&go(),200);return}
   role=null;home(why(e))}})};
 go()}

/* ---------- invitado ---------- */
let last=0,ever=false,seq=0,pend=null,copia=null;
function joinGame(code,name){
 role='guest';ever=false;last=Date.now();
 const go=()=>{
  link?.close();const mine={};joinGame.cur=mine;
  link=net.join(code,{
   open(){if(joinGame.cur===mine)link.send({t:'hi',uid:UID,n:name})},
   msg(m){
    if(joinGame.cur!==mine||!m)return;last=Date.now();
    if(m.t==='re')link.send({t:'hi',uid:UID,n:name});
    if(m.t==='v'){seq=m.s;copia=m.g;if(!ever){ever=true;awake()}store('ap-ses',{role:'guest',code,name});render(m.v)}
    if(m.t==='host'&&m.g?.P?.[0]?.uid===UID){tomar(m.g);return}
    if(m.t==='no'){quit();home(tr(m.m))}},
   close(){if(joinGame.cur===mine)last=0},
   err(e){if(joinGame.cur!==mine)return;if(!ever){quit(true);home(why(e))}}})};
 busy(t('entering',code));go();let began=Date.now(),retry=Date.now();
 timer=setInterval(()=>{
  link?.send({t:'p',s:seq});if(pend&&V?.ask?.id===pend.q)link?.send(pend);
  if(Date.now()-last>11000&&Date.now()-retry>6000){retry=Date.now();
   if(!ever&&Date.now()-began>20000){quit(true);home(t('noans'));return}
   if(ever)busy(t('recon'),true,copia);go()}},3000)}
const why=()=>t('noconn');
/* paso a ser el anfitrión de la partida en la que estaba */
function tomar(g){const c=V?.code||load('ap-ses')?.code;if(!g||!c)return;clearInterval(timer);joinGame.cur=null;link?.close();link=null;role=null;helping=false;pend=null;hostGame('',{role:'host',code:c,g});aviso(t('nowhost'))}
function quit(keepSes){clearInterval(timer);game++;goNext=null;joinGame.cur=null;const l=link;link=null;
 if(role==='guest'&&!keepSes)l?.send({t:'bye',uid:UID});
 if(role==='host'&&G){const o=G.P.find((p,i)=>i&&p.conn&&p.uid);if(o){const c=o.conn,g=heredar(snap(),o.uid,UID);for(const ms of[0,400,900])setTimeout(()=>c.send({t:'host',g}),ms)}}
 setTimeout(()=>l?.close(),1700);role=null;G=null;V=null;copia=null;pend=null;if(!keepSes)store('ap-ses',null)}
/* borrar desde la portada una partida en la que ya no estoy conectado: aviso a los demás y me voy */
function despide(ses){
 const fin=ms=>setTimeout(()=>l.close(),ms);let l,hecho=false,otro=false,quien=null;
 if(ses.role==='guest'||!ses.g){l=net.join(ses.code,{open(){l.send({t:'bye',uid:UID});setTimeout(()=>l.send({t:'bye',uid:UID}),600)},msg(){},close(){},err(){}});fin(7000);return}
 l=net.host(ses.code,{open(){if(hecho)return;hecho=true;setTimeout(function da(n=0){if(otro)return;const g=quien&&heredar(ses.g,quien.uid,UID);if(g)for(const ms of[0,400,900])setTimeout(()=>quien.c.send({t:'host',g}),ms);else if(n!==9)setTimeout(da,1000,(+n||0)+1)},3800)},
  msg(c,m){if(m?.t==='soy'&&m.uid!==UID&&!otro){otro=true;l.soy({t:'bye',uid:UID})}
   if(m?.t==='p'&&!quien)c.send({t:'re'});
   if(m?.t==='hi'&&m.uid!==UID&&ses.g.P.some(p=>p.uid===m.uid))quien={c,uid:m.uid}},close(){},err(){}});fin(17000)}
const act=m=>role==='host'?handle(0,m):link?.send(m);
let lock=null;async function awake(){try{lock=await navigator.wakeLock?.request('screen')}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&role)awake()});

/* ---------- pantalla ---------- */
let V=null,helping=false,sent=0;
const card=(c,tag='div',at='')=>`<${tag} class="card" ${at}>${ART.card(+c)}</${tag}>`;
function backdrop(k,hz){const id=k+hz;if($('bg').dataset.k!==id){$('bg').dataset.k=id;$('bg').innerHTML=ART.scene(k,1.9,hz)}}
function boat(i){
 const p=V.P[i],lk=+p.lk||0,b=p.bid==null?'':p.bid==='?'?'?':`${+p.won}/${+p.bid}`;
 return `<div class="boat ${V.turn===i?'on':''} ${p.on?'':'off'}"><svg viewBox="0 0 120 112" role="img" aria-label="${esc(p.n)}: ${b||t('nobid')}, ${t('leaks',lk)}">${ART.boat(COL[(p.c??i)%8],b,Math.min(lk,MAX),i)}</svg><span class="nm">${esc(p.n)}</span><div class="lk">${Array.from({length:MAX},(_,k)=>ART.drop(k<lk)).join('')}</div>${p.top&&i!==V.you?`<div class="faro">${t('high',+p.top)}</div>`:''}</div>`}
const dot=i=>`<svg viewBox="0 0 120 112" aria-hidden="true">${ART.boat(COL[(V?.P[i]?.c??i)%8])}</svg>`;
function aviso(x){const e=$('aviso');e.textContent=x;e.className='on';clearTimeout(aviso.z);aviso.z=setTimeout(()=>e.className='',4500)}
/* final animado: se hunde quien llega a 6 y el ganador toca tierra. Se salta con un toque */
let visto='',relojes=[];
function cierraFinal(){relojes.forEach(clearTimeout);relojes=[];$('final').hidden=true;$('final').innerHTML=''}
function final(v){
 const min=Math.min(...v.P.map(p=>p.lk)),G1=v.P.filter(p=>p.lk===min),H=v.P.filter(p=>p.lk>=MAX),col=p=>COL[(p.c??v.P.indexOf(p))%8],nom=a=>a.map(p=>p.n).join(', ');
 if(matchMedia('(prefers-reduced-motion:reduce)').matches||!H.length)return;
 const pon=(dib,a,b)=>{$('final').innerHTML=`<svg viewBox="0 0 540 960" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${dib}</svg><div class="ft" role="status"><strong>${esc(a)}</strong><span>${esc(b)}</span></div><em>${t('salta')}</em>`};
 cierraFinal();$('final').hidden=false;
 pon(ART.naufragio(H.map(col)),t('apique'),nom(H));
 relojes=[setTimeout(()=>$('final').classList.add('tapa'),4300),setTimeout(()=>{pon(ART.tierra(G1.map(col)),t('atierra'),G1.length===1&&G1[0]===v.P[v.you]?t('ganastu'):t(G1.length>1?'tie':'wins',nom(G1)));$('final').classList.remove('tapa')},4600),setTimeout(cierraFinal,11500)]}
$('final').onclick=()=>{$('final').classList.remove('tapa');cierraFinal()};
/* cartas que pasan de un barco a otro (Viento cruzado) */
let dada=null,porLlegar=0,llego=0,toque=0,salio=0;
const quieto=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const barcoDe=i=>$('fleet').children[i<V.you?i:i-1]?.querySelector('svg');
function vuela(c,de,a,entra,espera=0){
 const e=document.createElement('div');e.className='vuelo';e.innerHTML=ART.card(+c);const W=Math.max(de.width,a.width);e.style.width=W+'px';document.body.append(e);
 const H=W*1.48,pos=(q,k,g)=>`translate(${q.left+q.width/2-W/2}px,${q.top+q.height/2-H/2}px) scale(${k}) rotate(${g}deg)`,m={left:(de.left+a.left)/2,width:(de.width+a.width)/2,top:Math.min(de.top,a.top)+Math.abs(de.top-a.top)*.35,height:(de.height+a.height)/2};
 const ch=.34;return e.animate([{transform:pos(de,entra?ch:1,0),opacity:entra?0:1},{transform:pos(de,entra?ch*1.5:1.16,entra?-8:-6),opacity:1,offset:.18},{transform:pos(m,entra?1.05:.95,entra?16:-18),opacity:1,offset:.6},{transform:pos(a,entra?1:ch,0),opacity:entra?1:.15}],{duration:950,delay:espera,easing:'cubic-bezier(.45,.05,.3,1)',fill:'both'}).finished.catch(()=>{}).then(()=>e.remove())}
function manda1(c){const e=$('hand').querySelector(`[data-c="${c}"]`),b=barcoDe((V.you+1)%V.P.length);dada={c,R:V.R};if(!e||!b||quieto())return;salio=Date.now();vuela(c,e.getBoundingClientRect(),b.getBoundingClientRect(),false);b.parentNode.classList.add('recibe');setTimeout(()=>barcoDe((V?.you+1)%V?.P.length)?.parentNode.classList.add('recibe'),60)}
function llega(c){
 const e=$('hand').querySelector(`[data-c="${+c}"]`),b=barcoDe((V.you+V.P.length-1)%V.P.length);if(!e||!b||quieto())return;
 const d=Math.max(0,900-(Date.now()-salio));e.style.visibility='hidden';porLlegar=+c;
 vuela(c,b.getBoundingClientRect(),e.getBoundingClientRect(),true,d).then(()=>{porLlegar=0;const x=$('hand').querySelector(`[data-c="${+c}"]`);if(x){x.style.visibility='';x.classList.add('nueva')}})}
function render(v){if(v.phase!=='end'){if(!$('final').hidden)cierraFinal();visto=''}if(V&&v.you&&V.P[0].n!==v.P[0].n&&V.code===v.code)aviso(t('newhost',v.P[0].n));V=v;document.body.className='';if(!helping)paint();else if($('ahora'))$('ahora').innerHTML=nowText()}
function paint(){
 const v=V;if(v.phase==='end'&&visto!==v.code+v.R){visto=v.code+v.R;final(v)}
 const me=v.P[v.you],host=v.you===0,ek=EV[v.parte]||EV[0],pt=t('ev')[v.parte]||t('ev')[0],ask=v.ask&&v.ask.id!==sent?v.ask:null;
 $('fleet').innerHTML=v.P.map((_,i)=>i===v.you?'':boat(i)).join('');
 $('parte').innerHTML=`${ART.emb(ek)}<div><b>${pt[0]}</b><span>${pt[1]}</span></div>`;backdrop(ek,300);
 $('tr').innerHTML=v.trick.map((x,k)=>`<div class="pl ${v.win===x.i?'win':''}" ${k<v.trick.length-1||v.win>=0?'style="animation:none"':''}>${card(x.c)}${esc(v.P[x.i].n)}</div>`).join('');
 $('msg').textContent=tr(v.msg);
 let side='';const d=me.bid-me.won;
 const ya=ask&&v.phase==='play';document.body.classList.toggle('turno',!!ya);if(!ya)$('toca').classList.remove('on');
 if(ya&&toque!==ask.id){toque=ask.id;const e=$('toca');e.textContent=t('tetoca');e.classList.remove('on');void e.offsetWidth;e.classList.add('on');try{navigator.vibrate?.(70)}catch(x){}}
 if(ask?.k==='bid')side=`${t('howmany')}<div id="bids">${Array.from({length:+v.total+1},(_,b)=>`<button data-b="${b}" ${b===ask.no?'disabled':''} aria-label="${t('bidA',b)}">${b}</button>`).join('')}</div>`;
 else if(me.bid!=null)side=d>0?t('need',d):d?t('over',-d):t('exact');
 const off=v.phase==='play'?v.P.findIndex(p=>!p.on&&!p.bot):-1;
 if(off>0)side+=`<div class="offmsg">${esc(t('off',v.P[off].n))}${host?` <button data-sub="${off}">${t('sub')}</button>`:''}</div>`;
 $('me').innerHTML=boat(v.you)+`<div class="sd">${ya?`<b class="tt">${t('tetoca')}</b>`:''}${side}</div>`;
 $('hand').className=ask&&ask.k!=='bid'?'go':'';
 if(dada&&(v.msg?.[0]==='got'||v.R!==dada.R||v.phase!=='play'))dada=null;
 $('hand').innerHTML=v.hand.filter(c=>!dada||c!==dada.c).map(c=>card(c,'button',`data-c="${+c}" aria-label="${t('cardA',+c)}"`)).join('');
 if(porLlegar){const x=$('hand').querySelector(`[data-c="${porLlegar}"]`);if(x)x.style.visibility='hidden'}
 if(v.msg?.[0]==='got'&&v.phase==='play'&&llego!==v.R){llego=v.R;llega(v.msg[2])}
 const wt=`<p><b>${esc(t('wait',v.P[0].n))}</b></p>`;
 if(v.phase==='lobby'){
  panel(`<h2>${t('code')}</h2><div class="code" id="code">${esc(v.code)}</div>${host?`<button class="cta alt" data-do="share">${t('share')}</button>`:''}${v.P.map((p,i)=>`<div class="row">${dot(i)}<span><b>${esc(p.n)}</b>${i===v.you?` (${t('you')})`:''}${p.bot?' · '+t('bot'):p.on?'':' · '+t('offl')}</span>${host&&i?`<button class="kick" data-kick="${i}" aria-label="${esc(t('kickA',p.n))}">${t('kick')}</button>`:''}</div>`).join('')}${host?`${v.P.length<SEATS?`<button class="cta alt" data-do="bot">${t('addbot')}</button>`:''}<button class="cta" id="go" data-do="start" ${v.P.length<2?'disabled':''}>${v.P.length<2?t('waitp'):t('start',v.P.length)}</button>`:wt}<button class="link" data-do="leave">${t('leave')}</button>`);
 }else if(v.phase==='res'||v.phase==='end'){
  const end=v.phase==='end',o=v.P.map((p,i)=>({...p,i,r:v.rows[i]}));let h,sub='';
  if(end){o.sort((a,b)=>a.lk-b.lk);const top=o.filter(p=>p.lk===o[0].lk);h=top.length>1?esc(t('tie',top.map(p=>p.n).join(', '))):top[0].i===v.you?t('youwin'):esc(t('wins',top[0].n));const sunk=o.filter(p=>p.lk>=MAX).map(p=>p.n).join(', ');sub=`<p class="err">${esc(t('wreck',sunk))}</p>`}
  else h=me.bid===me.won?t('nailed'):t('water');
  panel(`<h2>${h}</h2>${sub}${o.map(p=>`<div class="row">${dot(p.i)}<span><b>${esc(p.n)}</b><br>${t('said',+p.r.bid,+p.r.won)}${p.r.d>0?` · +${t('leaks',+p.r.d)}`:p.r.d<0?' · '+t('plug'):''}</span><div class="n" role="img" aria-label="${t('leaks',+p.lk)}">${ART.drop(1).repeat(Math.min(12,+p.lk))||t('dry')}</div></div>`).join('')}${host?`<button class="cta" id="go" data-do="next">${end?t('again'):t('next')}</button>`:wt}<button class="link" data-do="info">${t('inforules')}</button>`);
 }else{$('ov').hidden=true;cur=''}}
let cur='';
function panel(h){if(cur===h&&!$('ov').hidden)return;cur=h;$('box').innerHTML=h;$('ov').hidden=false}
function busy(x,ses,toma){helping=false;panel(`<h2>${t('moment')}</h2><p>${esc(x)}</p>${toma?`<button class="cta alt" data-do="toma">${t('tomo')}</button>`:''}<button class="link" data-do="${ses?'pause':'leave'}">${t('leave')}</button>`)}
/* confirmar antes de salir */
function salir(code,anf,si,no){helping=true;document.body.classList.remove('portada');panel(`<h2>${t('sure',esc(code))}</h2><p>${anf?t('sureh'):t('sureg')}</p><button class="cta" id="si">${t('leave')}</button><button class="cta alt" id="no">${t('stay')}</button>`);$('si').onclick=si;$('no').onclick=no}
const answer=v=>{if(V?.ask&&V.ask.id!==sent){const q=sent=V.ask.id;if(V.ask.k==='pass')manda1(v);const m={t:'ans',q,v};act(m);if(role==='guest'){pend=m;paint();setTimeout(()=>{if(V?.ask?.id===q&&sent===q){sent=0;if(!helping)paint()}},15000)}}};
$('me').onclick=e=>{const b=e.target.closest('[data-b]'),s=e.target.closest('[data-sub]');if(b&&!b.disabled)answer(+b.dataset.b);if(s)act({t:'sub',i:+s.dataset.sub})};
$('hand').onclick=e=>{const b=e.target.closest('[data-c]');if(b&&V?.ask&&V.ask.k!=='bid')answer(+b.dataset.c)};
$('box').onclick=async e=>{
 const b=e.target.closest('button');if(!b)return;const k=b.dataset.do;
 if(b.dataset.lang){setLang(b.dataset.lang);if(V){cur='';info()}else home();return}
 if(b.dataset.kick)act({t:'kick',i:+b.dataset.kick});
 if(k==='bot'||k==='start'||k==='next')act({t:k});
 if(k==='leave'){if(V&&V.phase!=='lobby'||role==='host'&&V?.P.length>1)salir(V.code,role==='host',()=>{quit();home()},()=>{helping=false;cur='';if(V)paint();else home()});else{quit();home()}}
 if(k==='toma'&&copia){const g=heredar(copia,UID);if(g){g.P.forEach(p=>{if(p.uid===copia.P[0].uid)p.bot=true});tomar(g)}}
 if(k==='pause'){quit(true);home()}
 if(k==='info')info();
 if(k==='guia')guia(info);
 if(k==='back'){helping=false;cur='';if(V)paint();else home()}
 if(k==='share'){const url=location.href.split('#')[0]+'#'+V.code;
  try{if(navigator.share)await navigator.share({title:NOMBRE[LANG],text:t('shareT',V.code),url});else{await navigator.clipboard.writeText(url);b.textContent=t('copied')}}catch(x){if(x.name!=='AbortError')b.textContent=t('aloud',V.code)}}};
const RULES=()=>`<ul>${t('rules').map(([a,b])=>`<li><b>${a}</b> ${b}</li>`).join('')}</ul>`;
/* guía de tarjetas: un dibujo y una frase en cada una */
function guia(volver){
 const bt=(c,b,lk)=>`<svg viewBox="0 0 120 118" aria-hidden="true">${ART.boat(c,b,lk)}</svg>`,G=t('guia'),n=G.length;
 const dib=[
  `<div class="gc">${[21,38,9,46].map(c=>`<div class="${c===46?'si':'no'}">${card(c)}</div>`).join('')}</div>`,
  `<div class="gm"><b class="boc">${t('bocadillo')}</b><div class="gc mano">${[12,41,57].map(c=>`<div>${card(c)}</div>`).join('')}</div></div>`,
  `<div class="gb"><div class="bien">${bt(COL[2],'2/2',0)}<span>${t('dijo')}<br>${t('gano',2)}</span><b>${t('dry')}</b></div><div class="mal">${bt(COL[0],'1/2',2)}<span>${t('dijo')}<br>${t('gano',1)}</span><b>${ART.drop(1)}${t('leaks',1)}</b></div></div>`,
  `<div class="ge">${EV.map((k,i)=>`<button data-ev="${i}" aria-label="${t('ev')[i][0]}" aria-pressed="${i===1}">${ART.emb(k)}</button>`).join('')}</div><p class="gev" role="status"></p>`,
  `<div class="gh">${bt(COL[0],'',6)}<div class="olas"></div><div class="gg">${ART.drop(1).repeat(6)}</div></div>`];
 panel(`<div class="guia" tabindex="0" aria-label="${t('how')}">${G.map((g,i)=>`<section aria-label="${t('paso',i+1,n)}"><div class="dib d${i}">${dib[i]}</div><h2>${g[0]}</h2><p>${g[1]}</p>${i===n-1?`<details><summary>${t('fina')}</summary>${RULES()}</details>`:''}</section>`).join('')}</div><div class="gp" aria-hidden="true">${G.map(()=>'<i></i>').join('')}</div><div class="gn"><button class="cta alt" id="gant" aria-label="${t('ant')}">‹</button><button class="cta" id="gsig"></button></div>`);
 const q=$('box').querySelector('.guia'),ev=i=>{q.querySelectorAll('[data-ev]').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));q.querySelector('.gev').innerHTML=`<b>${t('ev')[i][0]}</b>${t('ev')[i][1]}`};
 let at=0;const pinta=()=>{$('box').querySelectorAll('.gp i').forEach((e,i)=>e.className=i===at?'on':'');$('gant').hidden=!at;$('gant').parentNode.classList.toggle('uno',!at);$('gsig').textContent=at===n-1?t('ajugar'):t('sig')};
 const ir=i=>{at=Math.max(0,Math.min(n-1,i));q.scrollTo({left:at*q.clientWidth,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});pinta()};
 let fin=0;q.onscroll=()=>{clearTimeout(fin);fin=setTimeout(()=>{at=Math.round(q.scrollLeft/q.clientWidth);pinta()},70)};
 q.onclick=e=>{const b=e.target.closest('[data-ev]');if(b)ev(+b.dataset.ev)};
 q.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();ir(at+d)}};
 $('gant').onclick=()=>ir(at-1);$('gsig').onclick=()=>at===n-1?volver():ir(at+1);ev(1);pinta();$('box').scrollTop=0}
/* info: norma de la ronda con ejemplo y qué toca hacer ahora */
const exCards=(a,win)=>`<div class="ex">${a.map(c=>`<div class="${c===win?'si':'no'}">${card(c)}</div>`).join('')}</div>`;
const exBoats=a=>`<div class="ex">${a.map(([n,b],i)=>`<div><svg viewBox="0 0 120 112" aria-hidden="true">${ART.boat(COL[i+1],b)}</svg><b>${n}</b></div>`).join('')}</div>`;
const exDrops=(n,m=n)=>`<div class="ex gotas">${Array.from({length:m},(_,i)=>ART.drop(i<n)).join('')}</div>`;
const EX=[
()=>exCards([21,38,9,46],46),()=>exCards([21,38,9,46],9),
()=>exBoats([['Luis','?'],['Mar','?'],['Ana','?']]),()=>exDrops(2),
()=>`<div class="ex"><div><b>${t('give')}</b>${card(12)}</div><div><b>${t('take')}</b>${card(30)}</div></div>`,
()=>`<div class="ex vale"><div>${t('trickn',1)}<b>+1</b></div><div>${t('trickn',2)}<b>+1</b></div><div class="si">${t('lastt')}<b>+2</b></div></div>`,
()=>exDrops(2,3),()=>exBoats([33,8,49].map(n=>[t('high',n),'']))];
function nowText(){
 const v=V,me=v.P[v.you],a=v.ask,next=v.P[(v.you+1)%v.P.length],plan=me.bid==null?'':t('plan',+me.bid,+me.won,me.bid-me.won,EV[v.parte]==='baja');
 if(v.phase==='res')return t('nres');
 if(v.phase==='end')return t('nend');
 if(v.phase!=='play')return t('nlob');
 if(a?.k==='bid')return t('nbid',+v.total,a.no!=null?+a.no:null);
 if(a?.k==='pass')return t('npass',esc(next.n));
 if(a)return t('nplay')+' '+plan;
 return (v.turn>=0&&v.turn!==v.you?t('nturn',esc(v.P[v.turn].n))+' ':'')+(plan||t('nlook'))}
function info(){
 if(!V)return;helping=true;const i=EV[V.parte]?V.parte:0,p=t('ev')[i];
 panel(`<div class="ih">${ART.emb(EV[i])}<div><span>${V.R?t('evof',+V.R):t('evex')}</span><h2>${p[0]}</h2></div></div><p class="regla">${p[1]}</p><h3>${t('example')}</h3>${EX[i]()}<p>${t('ex')[i]}</p><h3>${t('now')}</h3><p class="ahora" id="ahora" role="status">${nowText()}</p><button class="cta" data-do="back">${t('backg')}</button>
<button class="cta alt" data-do="guia">${t('how')}</button>${langs()}<button class="link" data-do="leave">${t('leaveg')}</button>`);$('box').scrollTop=0}
$('menu').onclick=$('parte').onclick=()=>{if($('ov').hidden)info()};

const askName=()=>{const n=clean($('name').value);if(!n){$('name').focus();$('name').placeholder=t('typename');return null}store('ap-name',n);return n};
const nameField=()=>`<label for="name">${t('yourname')}</label><input id="name" maxlength="12" autocomplete="off" value="${esc(load('ap-name')||'')}">`;
function scene(){
 cierraFinal(); document.body.className='inicio';backdrop('calma',470);helping=false;cur='';
 V={P:[{n:'',lk:0,won:0,bid:null,on:true}],turn:-1,you:0};$('tr').innerHTML=`<div class="logo">${ART.logo(0,LANG==='en')}</div>`+ART.fondo()+boat(0);V=null;
 $('fleet').innerHTML=$('me').innerHTML=$('hand').innerHTML='';$('msg').textContent=''}
function home(err){
 scene();document.body.classList.add('portada');const ses=load('ap-ses');
 panel(`${ses||err?'':`<p class="lema">${t('tag')}</p>`}${err?`<p class="err" role="alert">${esc(err)}</p>`:''}<div class="escala">${ses?`<div class="fila"><button class="cta alt fina" id="resume">${esc(t('resume',ses.code))}</button><button id="borra" aria-label="${esc(t('del',ses.code))}"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 4l12 12M16 4L4 16" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg></button></div>`:''}<button class="cta gorda" id="make">${ART.flotador()}<span>${t('newg')}</span></button><button class="cta alt" id="tojoin">${t('join')}</button></div><div class="pie"><button id="how"><i>?</i>${t('how')}</button>${langs(true)}</div>`);
 $('make').onclick=()=>form(false);$('tojoin').onclick=()=>form(true);
 $('how').onclick=()=>{document.body.classList.remove('portada');guia(home)};
 if(ses)$('borra').onclick=()=>salir(ses.code,ses.role==='host',()=>{store('ap-ses',null);despide(ses);home()},()=>home());
 if(ses)$('resume').onclick=()=>ses.role==='host'?hostGame('',ses):joinGame(ses.code,ses.name)}
function form(join){
 scene();
 panel(`<h2>${join?t('joint'):t('newg')}</h2>${join?`<label for="join">${t('codel')}</label><input id="join" maxlength="5" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="ABCDE" value="${fixCode(location.hash.slice(1))}">`:''}${nameField()}<button class="cta" id="enter">${join?t('joinb'):t('create')}</button><button class="link" id="bk">${t('back')}</button>`);
 $('bk').onclick=()=>home();
 $('enter').onclick=()=>{
  if(join){const c=fixCode($('join').value);if(c.length<5){$('join').focus();return}const n=askName();if(n)joinGame(c,n)}
  else{const n=askName();if(n)hostGame(n)}};
 $('box').querySelectorAll('input').forEach(x=>x.onkeydown=e=>{if(e.key==='Enter')$('enter').click()})}
setLang();
/* un enlace con #CODIGO abre directamente la pantalla de unirse */
if(fixCode(location.hash.slice(1)).length===5&&load('ap-ses')?.code!==fixCode(location.hash.slice(1)))form(true);else home();
}
