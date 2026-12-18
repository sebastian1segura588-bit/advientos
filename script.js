/* ====== CONTENIDO DEL CALENDARIO ======
   Edita aquí el texto, la flor (rosa, margarita, girasol, tulipan) y la foto o video de cada día.
   Los archivos van en la carpeta media/. */
const DIAS = {
 "1": {
  "flor": "margarita",
  "texto": "Hola mi niña hermosa, es nuestra primer navidad juntos y te obsequio este pequeño detalle que va con todo mi corazón y quiero ya oficializarnos con tus papis sobre nuestra relación, te amo con todo mi corazón \n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\ny perdón por no ser tan caballeroso como ayer dijiste en el restaurante al Mateo",
  "media": {
   "tipo": "foto",
   "archivo": "media/dia01.jpg"
  }
 },
 "2": {
  "flor": "rosa",
  "texto": "Que este mes te regale tantas sonrisas como las que me provocas sin siquiera intentarlo.\nPalabra sorpresa es 'P', y síguelas uniendo",
  "media": {
   "tipo": "foto",
   "archivo": "media/dia02.jpg"
  }
 },
 "3": {
  "flor": "margarita",
  "texto": "Entre luces, frío y villancicos, mi lugar favorito para refugiarme siempre es a tu lado."
 },
 "4": {
  "flor": "girasol",
  "texto": "Hoy te recuerdo algo simple: me encanta la persona que eres y lo que construimos día a día."
 },
 "5": {
  "flor": "tulipan",
  "texto": "Si diciembre tuviera banda sonora, la mía sería tu risa.",
  "media": {
   "tipo": "foto",
   "archivo": "media/dia05.jpg"
  }
 },
 "6": {
  "flor": "rosa",
  "texto": "Respira profundo hoy; si el día pesa, aquí estoy para hacerte la vida un poquito más ligera.\nSiguiente palabra 'A'",
  "media": {
   "tipo": "foto",
   "archivo": "media/dia06.jpg"
  }
 },
 "7": {
  "flor": "girasol",
  "texto": "Me fascinan los pequeños momentos contigo, incluso los que no tienen ningún plan especial.",
  "media": {
   "tipo": "foto",
   "archivo": "media/dia07.jpg"
  }
 },
 "8": {
  "flor": "tulipan",
  "texto": "Gracias por darle color a mis días y hacer que todo se sienta más cercano y real."
 },
 "9": {
  "flor": "rosa",
  "texto": "Hoy te mando un abrazo largo de esos que reinician el ánimo mi niña hermosa."
 },
 "10": {
  "flor": "girasol",
  "texto": "Ya vamos a la tercera parte del mes y sigo eligiendo tu compañía cada vez.",
  "media": {
   "tipo": "foto",
   "archivo": "media/dia10.jpg"
  }
 },
 "11": {
  "flor": "girasol",
  "texto": "Admiro tu fuerza, tu forma de ver el mundo y lo auténtica que eres.\nsiguiente palabra 'N'"
 },
 "12": {
  "flor": "girasol",
  "texto": "Prometo seguir siendo tu cómplice en los planes locos y tu apoyo en los días tranquilos.\nesos días como trataba de que me amaras como antes, pero estábamos en tiempo algo que nunca debió suceder",
  "media": {
   "tipo": "foto",
   "archivo": "media/dia12.jpg"
  }
 },
 "13": {
  "flor": "rosa",
  "texto": "Dicen que diciembre es mágico, pero contigo cualquier mes tiene su propio encanto."
 },
 "14": {
  "flor": "margarita",
  "texto": "Hoy vale un vale mental (o real) por un detalle extra: una charla larga, un postre o un plan solo nuestro."
 },
 "15": {
  "flor": "rosa",
  "texto": "Este día tan especial quiero compartirlo contigo, por la razón de que hoy se cumple 6 meses de nuestra relación, te agradezco por el amor y la paciencia que me has tenido, así que hoy ponte bonita que te tengo una SORPRESA, te amo con toda mi vida mi niña hermosa y quiero que sepas que soy el hombre más afortunado por tenerte, y agradezco a los manes que no te han valorado para que estuvieras conmigo o como era jaja, te amo mi niña hermosa\nA mitad de diciembre, mi deseo más claro es seguir compartiendo etapas contigo.",
  "media": {
   "tipo": "foto",
   "archivo": "media/dia15.jpg"
  }
 },
 "16": {
  "flor": "rosa",
  "texto": "Me gusta cómo haces que lo cotidiano se sienta especial con un gesto o una palabra.\nsiguiente palabra 'D'"
 },
 "17": {
  "flor": "rosa",
  "texto": "Te amo y te amare con todo mi corazón como el primer día, quiero que sepas que siempre me tendrás a tu lado, apoyándote en lo que necesites y celebrando tus logros mi amor"
 },
 "18": {
  "flor": "margarita",
  "texto": "Si hoy el clima está frío, imagina que este mensaje es un café caliente o una cobija extra.\nmua"
 },
 "19": {
  "flor": "margarita",
  "texto": "Cada día contigo suma algo bueno; gracias por estar tan presente."
 },
 "20": {
  "flor": "margarita",
  "texto": "Ya casi llega la Nochebuena y me alegra muchísimo vivir estas fechas sabiendo que te tengo."
 },
 "21": {
  "flor": "girasol",
  "texto": "Llega el solsticio y con él mis mejores deseos para ti: paz, salud y alegría.\nSiguiente palabra 'O'"
 },
 "22": {
  "flor": "tulipan",
  "texto": "Gracias por tu paciencia, por tu cariño y por hacerme sentir en casa.",
  "media": {
   "tipo": "video",
   "archivo": "media/dia22.mp4"
  }
 },
 "23": {
  "flor": "margarita",
  "texto": "Hoy celebramos lo bonito que es quererse bien, sin prisa y con ganas."
 },
 "24": {
  "flor": "girasol",
  "texto": "¡Feliz Nochebuena, amor! Que esta noche te abrace con muchísima paz y cariño.\nSiguiente palabra 'R'\ny ya creo que sabes lo que es verdad",
  "media": {
   "tipo": "foto",
   "archivo": "media/dia24.jpg"
  }
 },
 "25": {
  "flor": "girasol",
  "texto": "¡Feliz Navidad! Ojalá hoy sientas devuelto todo lo bueno que sueles dar.\nTe amo con todo mi ser mi niña hermosa, espero que la pases bonito en este día y que tengamos un tiempo solo los dos mi amor, que te parece"
 },
 "26": {
  "flor": "girasol",
  "texto": "Pasada la tormenta de regalos y cenas, sigo pensando que lo mejor de estas fechas eres tú."
 },
 "27": {
  "flor": "rosa",
  "texto": "Me encanta mirar atrás en este año y ver que compartimos momentos inolvidables."
 },
 "28": {
  "flor": "rosa",
  "texto": "Hoy te celebro por ser tú, tal como eres, sin máscaras ni poses."
 },
 "29": {
  "flor": "rosa",
  "texto": "Vamos cerrando el año y mi balance es claro: tenerte en mi vida ha sido un gran acierto.",
  "media": {
   "tipo": "foto",
   "archivo": "media/dia29.jpg"
  }
 },
 "30": {
  "flor": "girasol",
  "texto": "Penúltimo día del año: gracias por cada risa, cada apoyo y cada instante compartido."
 },
 "31": {
  "flor": "tulipan",
  "texto": "¡Feliz Año Nuevo! Brindemos por lo vivido y por todo lo bonito que aún nos falta por descubrir juntos.",
  "media": {
   "tipo": "video",
   "archivo": "media/dia31.mp4"
  }
 }
};

/* ====== LÓGICA ====== */
const $ = id => document.getElementById(id);
const FLORES = {rosa:'Rosa', margarita:'Margarita', girasol:'Girasol', tulipan:'Tulipán'};
function florSVG(t){
  const petalos=(n,rx,ry,c,d,o=0)=>Array.from({length:n},(_,i)=>`<ellipse cx="50" cy="${50-d}" rx="${rx}" ry="${ry}" fill="${c}" stroke="#00000022" transform="rotate(${i*360/n+o} 50 50)"/>`).join('');
  let s='';
  if(t==='rosa') s=petalos(5,22,20,'#c42d56',22)+petalos(5,16,15,'#e04b72',13,36)+'<circle cx="50" cy="50" r="13" fill="#a81e45"/><path d="M43 50a8 8 0 1 1 8 8a5 5 0 1 1 3-9" fill="none" stroke="#f593ab" stroke-width="3"/>';
  if(t==='margarita') s=petalos(12,8,22,'#fff',25)+'<circle cx="50" cy="50" r="15" fill="#f2b51d"/>';
  if(t==='girasol') s=petalos(14,8,23,'#f6bd12',27)+petalos(14,6,17,'#e79a0c',21,13)+'<circle cx="50" cy="50" r="19" fill="#6b3d17"/>';
  if(t==='tulipan') s='<path d="M50 55V96" stroke="#3f9158" stroke-width="7"/><path d="M50 92Q20 88 20 58Q48 66 50 92" fill="#4fa868"/><path d="M24 14L38 30L50 8L62 30L76 14Q86 62 50 66Q14 62 24 14Z" fill="#e8557f" stroke="#00000022"/>';
  return `<svg viewBox="0 0 100 100" aria-hidden="true">${s}</svg>`;
}
const pad = n => String(n).padStart(2,'0');
const hoyClave = () => new Intl.DateTimeFormat('en-CA',{timeZone:'America/Guayaquil',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const llego = n => hoyClave() >= `2026-12-${pad(n)}`;
const semana = n => ['dom','lun','mar','mié','jue','vie','sáb'][new Date(Date.UTC(2026,11,n)).getUTCDay()];

const datos=DIAS, preparando=false, cargado=true, editor=false;
let vistos=new Set();
try{vistos=new Set(JSON.parse(localStorage.getItem('adv26-vistos')||'[]'))}catch(e){}

function pintar(){
  const hoy=hoyClave();
  $('grid').replaceChildren(...Array.from({length:31},(_,i)=>{
    const n=i+1, d=datos[n]||{}, ok=llego(n), b=document.createElement('button');
    b.className='dia'+(ok?'':' cerrado')+(hoy===`2026-12-${pad(n)}`?' hoy':'')+(ok&&vistos.has(n)?' visto':'');
    const etiqueta = ok ? (vistos.has(n)?'Abierto':'Abrir') : '🔒';
    b.innerHTML=`<small>${semana(n)}</small><span class="n">${n}</span><small>${etiqueta}</small>`+(FLORES[d.flor]?`<span class="flor">${florSVG(d.flor)}</span>`:'');
    b.setAttribute('aria-label',`${n} de diciembre, ${ok?'disponible':'bloqueado'}`);
    b.onclick=()=>tocar(n,b);
    return b;
  }));
}
function tocar(n,b){
  if(!llego(n)){
    $('msg').textContent=`El día ${n} se abre el ${n} de diciembre de 2026. Todavía no 💝`;
    b.classList.remove('mueve'); void b.offsetWidth; b.classList.add('mueve');
    return;
  }
  $('msg').textContent='';
  $('titulo').textContent=`${n} de diciembre`;
  ver(n);
  $('dlg').showModal();
}
function el(tag,props={},...hijos){const e=Object.assign(document.createElement(tag),props);e.append(...hijos);return e}
function nodoMedia(url,tipo){return tipo==='video'?el('video',{src:url,controls:true,playsInline:true}):el('img',{src:url,alt:'Foto del día'})}

function ver(n){
  const d=datos[n]||{}, c=$('cuerpo'); c.replaceChildren();
  if(FLORES[d.flor]){const r=el('div',{className:'ramo'});r.innerHTML=florSVG(d.flor).repeat(3);c.append(r);lluvia(d.flor)}
  if(d.media) c.append(nodoMedia(d.media.archivo,d.media.tipo));
  if(d.texto) c.append(el('p',{textContent:d.texto}));
  if(!d.texto&&!d.media) c.append(el('p',{textContent:'Este día todavía no tiene sorpresa. Vuelve más tarde.'}));
  if(d.texto||d.media||d.flor){
    vistos.add(n); try{localStorage.setItem('adv26-vistos',JSON.stringify([...vistos]))}catch(e){}
    pintar();
  }
}
function lluvia(t){
  for(let i=0;i<14;i++){const p=el('div',{className:'petalo'});p.innerHTML=florSVG(t);p.style.left=Math.random()*90+'%';p.style.animationDelay=Math.random()*1.5+'s';$('dlg').append(p);setTimeout(()=>p.remove(),5200)}
}

$('cerrar').onclick=()=>$('dlg').close();
$('dlg').addEventListener('close',()=>{$('cuerpo').replaceChildren();document.querySelectorAll('.petalo').forEach(p=>p.remove())});
let ultimo=hoyClave(); pintar();
setInterval(()=>{if(hoyClave()!==ultimo){ultimo=hoyClave();pintar()}},30000);
