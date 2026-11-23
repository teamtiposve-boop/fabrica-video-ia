'use strict';
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icons={home:"M3 11l9-8 9 8v9H3z",styles:"M12 2v20M2 12h20M5 5l14 14M19 5L5 19",formats:"M4 3h16v18H4zM8 7h8m-8 4h8m-8 4h5",board:"M3 3h18v18H3zM12 3v18M3 12h18",room:"M4 4h16v16H4zM8 15v-4m4 4V8m4 7v-5",idea:"M9 18h6m-5 4h4M8 15c0-2-3-3-3-7a7 7 0 1114 0c0 4-3 5-3 7"};
icons.library="M4 4h16v16H4zM4 9h16m-10 0v11";
const icon=n=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[n]+'"/></svg>';
const styles=[
 ['paper','Papel recortado','Planos superpuestos, cantos de papel y sombras de taller.','#26231e','#d6b275','#9fd6aa','Explorar profundidad','Montar las capas','Unir la forma'],
 ['optic','Geometría de taller','Retícula, mecanismo animado y color para guiar la mirada.','#102629','#74d6cf','#e5a562','Seguir el barrido','Alinear las piezas','Mostrar la convergencia'],
 ['pop','Cómic pop','Paneles en diagonal, contraste y puntos de semitono.','#321a31','#e68a9c','#f5bd65','Abrir la viñeta','Cruzar el panel','Cerrar con impacto']
];
const formats=[['vertical','Reel explicativo','9:16','Gancho → demostración → cierre','Ejemplo 60–80 s'],['horizontal','Pieza horizontal','16:9','Contexto → transformación → revelación','Duración a definir']];
const nav=[['home','Inicio'],['styles','Estilos'],['formats','Formatos'],['board','Storyboard'],['library','Biblioteca'],['room','Producción']];
const blank={idea:'',style:'',format:'vertical',note:'',rev:0};
function read(){try{const v=JSON.parse(localStorage.getItem('fabrica.fstudio.preview.v1'));return v?{...blank,...v}:{...blank};}catch{return {...blank}}}
let p=read(), refName='', refURL='';
function save(){try{localStorage.setItem('fabrica.fstudio.preview.v1',JSON.stringify(p));}catch{}}
function getStyle(){return styles.find(s=>s[0]===p.style)}
function getFormat(){return formats.find(s=>s[0]===p.format)||formats[0]}
function go(route){if(location.hash==='#/'+route) render();else location.hash='#/'+route}
function art(s,stage=0){
 const [key,label,desc,bg,a,b]=s;
 let graphic=key==='paper'?'<path d="M25 166 110 90 168 124 260 47 370 124 407 86 480 143V212H25Z" fill="'+a+'"/><path d="M25 182 130 153 258 186 362 116 480 168V212H25Z" fill="'+b+'"/><path d="M205 138l60 -68 80 35 -61 66z" fill="#ede4c1" transform="translate('+stage*19+' '+(-stage*10)+')"/>':key==='optic'?'<ellipse cx="266" cy="120" rx="153" ry="68" fill="#183b3e" stroke="'+a+'"/><ellipse cx="'+(230+stage*30)+'" cy="119" rx="37" ry="65" fill="none" stroke="'+b+'" stroke-width="8"/><path d="M45 80 451 120 45 160M45 103l406 17-406 17" fill="none" stroke="'+a+'" stroke-width="3"/><circle cx="451" cy="120" r="12" fill="'+b+'"/>':'<path d="M36 57l126-15 30 150H36zM184 43l138 4-20 145H208zM341 47l121 13v132H328z" fill="'+b+'"/><path d="M246 61l28 32 44-14-15 40 36 19-45 13-5 40-36-24-35 21 3-41-40-17 40-9-8-43z" fill="'+a+'" stroke="#36182c" stroke-width="6" transform="translate('+stage*30+' 0)"/>';
 return '<svg viewBox="0 0 500 220" class="pv-art'+(stage?' pv-art--shot':'')+'" role="img" aria-label="'+label+' · ilustración de ejemplo"><rect width="500" height="220" fill="'+bg+'"/><path d="M0 25H500M0 75H500M0 125H500M0 175H500M50 0V220M100 0V220M150 0V220M200 0V220M250 0V220M300 0V220M350 0V220M400 0V220M450 0V220" stroke="#fff" opacity=".13"/>'+graphic+'</svg>'
}
const head=(k,t,sub)=>'<header class="pv-head"><div class="pv-k">'+k+'</div><h1>'+t+'</h1><p>'+sub+'</p></header>';
const btn=(id,t,primary=false)=>'<a class="btn '+(primary?'btn--primary':'')+'" href="#/'+id+'">'+t+'</a>';
const entry=(i,n,txt,route,cta)=>'<article class="pv-entry">'+icon(i)+'<h2>'+n+'</h2><p>'+txt+'</p>'+btn(route,cta,true)+'</article>';
function home(){return '<header class="pv-lead"><div class="pv-k">FÁBRICA.INK / STUDIO VISUAL</div><h1>Da forma a tu próximo video.</h1><p>Parte de una idea o de un lenguaje visual. Los dos caminos llegan al mismo proyecto, donde puedes revisar la propuesta antes de producir.</p></header><div class="pv-entries">'+entry('idea','Tengo una idea','Describe lo que quieres mostrar. Si tienes una referencia propia, añádela a la vista previa.','create','Empezar con mi idea')+entry('styles','Quiero este estilo visual','Explora la galería. El estilo pasa contigo al brief y al storyboard.','styles','Explorar estilos')+'</div><section class="pv-block"><div class="pv-panelrow"><div><div class="pv-k">TU ESPACIO</div><h2>'+(p.rev?'Proyecto en curso':'Organiza el trabajo antes del render')+'</h2></div><div class="pv-row">'+btn('formats','Ver formatos')+btn(p.rev?'board':'room',p.rev?'Continuar proyecto':'Ver sala de producción')+'</div></div><p class="pv-muted">Crea fichas de personajes y locaciones y asígnalas a cada plano. Solo se guardan en este navegador.</p></section>'}
function gallery(){return head('CATÁLOGO VISUAL','Estilos visuales','Elige cómo se va a ver tu idea. Todas las ilustraciones de esta vista están hechas para la prueba.')+'<div class="sty-grid pv-styles">'+styles.map(s=>'<button class="sty pv-card" data-style="'+s[0]+'" aria-pressed="'+(s[0]===p.style)+'"><div class="sty__media">'+art(s)+'<span class="sty__badge">EJEMPLO LOCAL</span></div><div class="sty__body"><h3 class="sty__title">'+s[1]+'</h3><p class="sty__text">'+s[2]+'</p><span class="btn btn--sm">Elegir estilo</span></div></button>').join('')+'</div>'}
function allFormats(){return head('FORMATO','Estructuras de video','El formato cambia el encuadre y la secuencia de la propuesta. Puedes cambiarlo sin perder la idea.')+'<div class="pv-two">'+formats.map(f=>'<button class="fmt pv-card" data-format="'+f[0]+'" aria-pressed="'+(f[0]===p.format)+'"><div class="fmt__stage"><span class="pv-aspect">'+f[2]+'</span></div><div class="fmt__body pv-fmt"><h3>'+f[1]+'</h3><div class="beats"><span class="beats__seg"><span class="beats__l">'+f[3]+'</span></span></div><small>'+f[4]+'</small><span class="btn btn--sm">Usar formato</span></div></button>').join('')+'</div>'}
function create(){return head('BRIEF DE PROYECTO','Tu idea y sus referencias','Describe qué debe verse y qué debería entender quien lo mira.')+'<form id="project" class="pv-block"><label for="idea">¿Qué quieres mostrar?<textarea id="idea" required minlength="12" maxlength="500" placeholder="Ej.: quiero mostrar cómo una hoja se convierte en una estructura que se sostiene.">'+esc(p.idea)+'</textarea></label><div class="pv-two"><label>Estilo visual<select id="style" required><option value="">Elegir estilo</option>'+styles.map(s=>'<option value="'+s[0]+'" '+(s[0]===p.style?'selected':'')+'>'+s[1]+'</option>').join('')+'</select></label><label>Formato<select id="format">'+formats.map(s=>'<option value="'+s[0]+'" '+(s[0]===p.format?'selected':'')+'>'+s[1]+' · '+s[2]+'</option>').join('')+'</select></label></div><label>Referencia propia opcional<input id="ref" type="file" accept="image/jpeg,image/png,image/webp"><small class="pv-muted">Vista local en esta pestaña; no se sube ni se guarda el archivo.</small></label><div id="ref-place">'+reference()+'</div><div class="pv-row"><button class="btn btn--primary" type="submit">Preparar storyboard</button>'+btn('styles','Explorar estilos')+'</div></form>'}
function reference(){return refURL?'<figure class="pv-preview"><img src="'+refURL+'" alt="Referencia seleccionada" style="max-height:120px;max-width:100%;border-radius:8px"><figcaption>'+esc(refName)+'</figcaption></figure>':''}
function empty(){return '<section class="pv-block"><h2>Todavía no hay un brief listo</h2><p class="pv-muted">Define una idea, un estilo y un formato para abrir el storyboard.</p><div class="pv-row">'+btn('create','Preparar brief',true)+btn('styles','Elegir estilo')+'</div></section>'}
function board(){const s=getStyle(),f=getFormat();
return head('DESARROLLO','Storyboard','Tres momentos para discutir la dirección antes de producir.')+(!p.rev||!s?empty():'<section class="pv-block"><div class="pv-panelrow"><div><div class="pv-k">'+esc(s[1])+' · '+esc(f[2])+' · V'+p.rev+'</div><h2>Propuesta de estructura</h2></div>'+btn('create','Editar brief')+'</div><p class="pv-limit">'+esc(p.idea)+'</p>'+reference()+'<p class="pv-muted">Previsualización ilustrativa de la estructura, no son planos generados a partir de la idea.</p></section><div class="sp-board sp-board--grid">'+[0,1,2].map((n)=>'<article class="sp-card">'+art(s,n+1)+'<div class="pv-shotbody"><span class="pv-k">PLANO 0'+(n+1)+'</span><h3>'+s[n+6]+'</h3><p class="pv-muted">'+(f[0]==='vertical'?['Gancho','Demostración','Cierre']:['Contexto','Transformación','Revelación'])[n]+'</p>'+castFor(n)+'</div></article>').join('')+'</div><form class="pv-block" id="adjust"><label>Ajustes del proyecto<textarea id="note" maxlength="400" placeholder="Describe qué cambiar en el próximo pase">'+esc(p.note)+'</textarea></label><div class="pv-row"><button class="btn" type="submit">Guardar ajustes</button>'+btn('room','Abrir sala de producción',true)+'</div><p class="pv-muted" id="note-status" role="status"></p></form>')}
function room(){return head('FLUJO DEL PROYECTO','Sala de producción','Aquí se separa lo revisable de lo que todavía no está conectado.')+(!p.rev||!getStyle()?empty():'<section class="pv-block"><div class="pv-k">V'+p.rev+' · VISTA PREVIA</div><h2>Estado del proyecto</h2><p class="pv-limit">'+esc(p.idea)+'</p><div class="pv-two"><article><h3>Brief y storyboard</h3><p class="pv-muted">Listos para revisar · '+esc(getStyle()[1])+' · '+esc(getFormat()[2])+'</p></article><article><h3>Render y exportación</h3><p class="pv-muted">No conectados en esta vista. No se ha puesto nada en cola.</p></article></div><p class="pv-muted">'+(p.note?'Ajustes: '+esc(p.note):'Todavía no hay ajustes guardados.')+'</p><div class="pv-row">'+btn('board','Revisar storyboard',true)+btn('create','Volver al brief')+'</div></section>')}
function render(){const route=(location.hash.split('/')[1]||'home'); const page=({home,styles:gallery,formats:allFormats,create,board,room,library})[route]||home;
 for(const id of ['rail-nav','bottom-nav']) $('#'+id).innerHTML=nav.map(([k,v])=>'<a class="pv-nav" '+(route===k?'aria-current="page"':'')+' href="#/'+k+'">'+icon(k)+'<span>'+v+'</span></a>').join('');
 $('#crumbs').innerHTML='<span class="pv-breadcrumb">Studio visual&nbsp; / &nbsp;'+(nav.find(n=>n[0]===route)?.[1]||'Proyecto')+'</span>';
 $('#main').innerHTML='<div class="pv-inner">'+page()+'</div>';
 document.querySelectorAll('[data-style]').forEach(b=>b.onclick=()=>{p.style=b.dataset.style;save();go('create')});
 document.querySelectorAll('[data-format]').forEach(b=>b.onclick=()=>{p.format=b.dataset.format;save();go('create')});
 if($('#project')){
 const snapshot=()=>{p.idea=$('#idea').value;p.style=$('#style').value;p.format=$('#format').value;save()};
 $('#project').addEventListener('input',snapshot);
 $('#ref').onchange=()=>{const f=$('#ref').files[0];if(refURL)URL.revokeObjectURL(refURL);refURL='';refName='';if(f&&/^(image\/(jpeg|png|webp))$/.test(f.type)&&f.size<=8e6){refURL=URL.createObjectURL(f);refName=f.name}$('#ref-place').innerHTML=refURL?reference():f?'<p role="alert">Usa JPEG, PNG o WebP de hasta 8 MB.</p>':''};
 $('#project').onsubmit=e=>{e.preventDefault();snapshot();if(p.idea.trim().length<12){$('#idea').setCustomValidity('Escribe una idea de al menos 12 caracteres.');$('#idea').reportValidity();return}p.rev++;save();go('board')};
 $('#idea').oninput=()=>$('#idea').setCustomValidity('');
 }
 if($('#adjust'))$('#adjust').onsubmit=e=>{e.preventDefault();p.note=$('#note').value;save();$('#note-status').textContent='Ajustes guardados localmente. El storyboard de ejemplo no se ha regenerado.'};
 bindLibrary(); window.scrollTo(0,0);
}
const libraryKey='fabrica.fstudio.preview.library.v1';
const categories={cast:'Personajes',place:'Locaciones'};
let lib={entries:[],links:[{}, {}, {}]}, editing='', notice='';
try{
 const old=JSON.parse(localStorage.getItem(libraryKey));
 if(old&&Array.isArray(old.entries)&&Array.isArray(old.links))lib=old;
}catch{}
const readEntries=k=>lib.entries.filter(e=>e&&e.kind===k);
const getEntry=id=>lib.entries.find(e=>e&&e.id===id);
function storeLibrary(){try{localStorage.setItem(libraryKey,JSON.stringify(lib));return true}catch{return false}}
function library(){
 const row=getEntry(editing), kind=row?.kind||'cast';
 return head('CONTINUIDAD','Personajes y locaciones','Guarda fichas de continuidad y asígnalas a los planos del storyboard.')+
 '<section class="pv-block"><h2>'+(row?'Editar ficha':'Nueva ficha')+'</h2><form class="pv-libform" id="libform"><div class="pv-two"><label>Tipo de ficha<select id="libkind" '+(row?'disabled':'')+'><option value="cast" '+(kind==='cast'?'selected':'')+'>Personaje</option><option value="place" '+(kind==='place'?'selected':'')+'>Locación</option></select></label><label>Nombre<input id="libname" maxlength="60" required value="'+esc(row?.name)+'"></label></div><label>Rasgos o detalles de continuidad<textarea id="libdetail" maxlength="240" placeholder="Ej.: misma ropa y tono en cada plano.">'+esc(row?.detail)+'</textarea></label><div class="pv-row"><button class="btn btn--primary" type="submit">'+(row?'Guardar cambios':'Crear ficha')+'</button>'+(row?'<button class="btn" type="button" id="libcancel">Cancelar</button>':'')+btn('board','Ir al storyboard')+'</div></form><p role="status" class="pv-muted" id="libstatus">'+esc(notice)+'</p><small class="pv-muted">Vista de muestra, sin cuenta. Se guarda solo en este navegador. No incluyas datos privados.</small></section>'+
 '<div class="pv-two">'+Object.keys(categories).map(k=>'<section class="pv-block"><h2>'+categories[k]+'</h2>'+ (readEntries(k).map(e=>'<article class="pv-libentry"><h3>'+esc(e.name)+'</h3><p class="pv-muted">'+esc(e.detail||'Sin observaciones.')+'</p><button type="button" class="btn btn--sm" data-entry-edit="'+esc(e.id)+'">Editar ficha</button></article>').join('')||'<p class="pv-muted">Todavía no hay fichas.</p>')+'</section>').join('')+'</div>';
}
function castFor(n){
 const linked=lib.links[n]||{};
 return '<fieldset class="pv-assign"><legend>Continuidad del plano '+(n+1)+'</legend>'+Object.keys(categories).map(k=>'<label>'+categories[k]+'<select data-slot="'+n+'" data-kind="'+k+'"><option value="">Sin asignar</option>'+readEntries(k).map(e=>'<option value="'+esc(e.id)+'" '+(linked[k]===e.id?'selected':'')+'>'+esc(e.name)+'</option>').join('')+'</select></label>').join('')+'<small class="pv-muted" data-assign-status="'+n+'" role="status"></small>'+btn('library','Gestionar fichas')+'</fieldset>';
}
function bindLibrary(){
 const form=$('#libform');
 if(form){
  const name=$('#libname'); name.oninput=()=>name.setCustomValidity('');
  form.onsubmit=e=>{e.preventDefault();const title=name.value.trim(),detail=$('#libdetail').value.trim(), old=getEntry(editing);
   if(!title){name.setCustomValidity('Escribe un nombre.');name.reportValidity();return}
   if(!old&&lib.entries.length>=40){$('#libstatus').textContent='Límite de la vista previa: 40 fichas.';return}
   const kind=old?.kind||$('#libkind').value;
   if(!Object.hasOwn(categories,kind))return;
   if(old){old.name=title;old.detail=detail}else lib.entries.push({id:'f'+Date.now().toString(36)+Math.random().toString(36).slice(2),kind,name:title,detail});
   notice=storeLibrary()?'Ficha guardada en este navegador.':'Guardado no disponible. La ficha solo permanece en esta pestaña.';editing='';render();$('#libstatus').scrollIntoView({block:'nearest'});
  };
  document.querySelectorAll('[data-entry-edit]').forEach(b=>b.onclick=()=>{editing=b.dataset.entryEdit;notice='';render();$('#libname').focus()});
  if($('#libcancel'))$('#libcancel').onclick=()=>{editing='';notice='';render();$('#libname').focus()};
 }
 document.querySelectorAll('[data-slot][data-kind]').forEach(el=>el.onchange=()=>{const i=Number(el.dataset.slot),k=el.dataset.kind; if(!Object.hasOwn(categories,k)||i<0||i>2)return;
  if(!lib.links[i])lib.links[i]={};if(el.value&&getEntry(el.value)?.kind!==k)return;
  lib.links[i][k]=el.value;document.querySelector('[data-assign-status="'+i+'"]').textContent=storeLibrary()? 'Continuidad guardada.':'Actualizado solo en esta pestaña.';
 });
}
window.addEventListener('hashchange',()=>{render();$('#main').focus({preventScroll:true})});
render();
