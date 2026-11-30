'use strict';
const $=id=>document.getElementById(id);
const canvas=$('world'), ctx=canvas.getContext('2d'), panel=$('panel');
const key='kotoba.valle.v1', defaults={sagaWeek:0,sagaStep:0,routeLoot:'',routePending:'',badges:0,trialPending:0,academy:"",music:false,lang:"es",seals:"",region:0,chapter:0,actor:"vody",stage:0,x:243,started:false,name:'Sara',dedication:'Feliz cumpleaños, Sara',coat:0,sound:true};
let state={...defaults}, storageOK=true;
try{const s=JSON.parse(localStorage.getItem(key)||'{}');
  for(const k of Object.keys(defaults))if(typeof s[k]===typeof defaults[k])state[k]=s[k];
}catch{storageOK=false}
if(!Object.hasOwn(languageNames,state.lang))state.lang='es';
if(![0,1,2].includes(state.stage))state.stage=0;
if(!story.coats[state.coat])state.coat=0;
state.x=Math.min(1180,Math.max(20,state.x));
if(!Number.isInteger(state.chapter)||state.chapter<0||state.chapter>quests.length||state.stage<2)state.chapter=0;
if(!Number.isInteger(state.region)||state.region<0||state.region>(state.stage<2?0:(quests[state.chapter]?.r||6)))state.region=0;
if(state.actor!=='odette'||state.chapter<5)state.actor='vody';
let dest=null,keys=new Set(),last=0,walking=false,age=0,lastSaved=state.x,review=false;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function persist(){try{localStorage.setItem(key,JSON.stringify(state));storageOK=true}catch{storageOK=false}
  lastSaved=state.x;$('save').textContent=storageOK?'Guardado en este navegador':'Partida en memoria · guardado inaccesible'}
function target(){if(state.region){const q=localQuest();return q&&Math.abs(q.x-state.x)<52?q.npc:''}if(Math.abs(state.x-530)<43)return 'Nao';if(Math.abs(state.x-1080)<43)return 'Farol';return ''}
function hud(){
  $('dedication').textContent=state.dedication;$('intro').hidden=state.started;
  $('objective').textContent=story.objectives[state.stage];
  for(const id of ['left','right'])$(id).disabled=!state.started;
  $('mission').hidden=!state.started;document.querySelector('.controls').hidden=!state.started;
  const near=target();$('act').disabled=!state.started||!near;$('act').textContent=near==='Nao'?'Hablar · E':near==='Farol'?'Farol · E':'Interactuar · E';
  $('marker').hidden=!state.started;$('marker').textContent=near|| (state.stage===0?(state.x<530?'Nao →':'← Nao'):state.stage===1?(state.x<1080?'Farol →':'← Farol'):'✦ Farol encendido');
  updateAdventure();
}
function modal(tag,title){
  const nao=tag.startsWith('NAO')||tag.startsWith('CONVERSACIÓN');
  const reward=tag==='PRÓLOGO COMPLETADO';
  const face=nao?(title==='La chispa del saludo'||title==='Un primer encuentro'?'nao-feliz':'nao-sereno'):reward?'cristal':'';
  showPortrait(face);panel.classList.toggle('reward',reward);
  keys.clear();dest=null;$('tag').textContent=tag;$('title').textContent=title;$('body').replaceChildren();$('actions').replaceChildren();if(!panel.open)panel.showModal()}
function showPortrait(name){const img=$('portrait');img.hidden=!name;if(name)img.src='assets/'+name+'.webp';else img.removeAttribute('src')}
function el(type,text,cls){const node=document.createElement(type);node.textContent=text;if(cls)node.className=cls;return node}
function para(text,cls){$('body').append(el('p',text,cls))}
function btn(text,fn,primary=false){const b=el('button',text,primary?'gold':'');b.onclick=fn;$('actions').append(b);return b}
function close(){panel.close()}
$('close').onclick=close;
let ac;
function chime(){if(!state.sound)return;try{ac??=new AudioContext();ac.resume().catch(()=>{});[523,659,784].forEach((f,i)=>{const o=ac.createOscillator(),v=ac.createGain(),t=ac.currentTime+i*.12;o.frequency.value=f;v.gain.setValueAtTime(.035,t);v.gain.exponentialRampToValueAtTime(.0001,t+.55);o.connect(v);v.connect(ac.destination);o.start(t);o.stop(t+.55)})}catch{}}
function teach(i){const l=story.lessons[i];modal('NAO · GUARDIÁN DEL UMBRAL',i?'Un primer encuentro':'Una palabra en el papel');para(i?'«Ahora sí puedo presentarme. Soy Nao, el que guarda los faroles. ¿Y tú?»':'«Llevo tanto tiempo cuidando este arco que he olvidado cómo suena una visita. Prueba a saludarme».');para(l.term,'jp');para(l.reading+' · '+l.meaning+'.');if(!i)para('La última は de este saludo se lee «wa».');btn('Responder a Nao',()=>challenge(i),true);audioButton(l.term)}
function challenge(i){const l=story.lessons[i];modal('CONVERSACIÓN · '+(i+1)+' / 2','Tu voz en el valle');para(l.prompt);const feedback=el('p','');feedback.setAttribute('aria-live','polite');$('body').append(feedback);
  l.choices.forEach((s,j)=>btn(s,()=>{if(j!==l.correct){feedback.textContent=l.hints[j];return}if(!i){teach(1);return}
    if(!review){state.stage=1;persist();hud()}chime();modal('NAO · GUARDIÁN DEL UMBRAL','La chispa del saludo');para('«'+state.name+'… ¡El papel recuerda tu nombre!» Una chispa tibia se posa en tu mano.');para(review?'Has recordado las dos expresiones.':'Llévala al gran farol bajo el segundo arco, al este.');btn('Volver al sendero',close,true)}))}
function interact(){if(panel.open||!state.started)return;
  if(state.region){if(target())openQuest(localQuest());return}
  if(target()==='Nao'){review=state.stage>0;teach(0)}
  if(target()==='Farol'){if(state.stage===1){state.stage=2;persist();hud();chime();modal('PRÓLOGO COMPLETADO','El valle recuerda');para('La chispa atraviesa el papel. Una luz dorada tiñe el arco y las polillas regresan después de siete inviernos. Desde su puesto, Nao te saluda. Esta vez entiendes sus palabras.');para('Has conseguido el Cristal del Alba y 30 puntos de experiencia.')}else{modal('SANTUARIO','El farol del alba');para(state.stage?'En su luz se dibuja el primer reino.':'El papel está frío. Quizá el guardián del primer arco conozca su secreto.')}if(state.stage===2)btn('Abrir el atlas',openAtlas,true);btn('Seguir explorando',close)}}
$('act').onclick=interact;
$('start').onclick=()=>{state.started=true;persist();hud();chime()};
$('journal').onclick=()=>{modal('CUADERNO DE VIAJE','Diario de '+state.name);para(story.objectives[state.stage]);para('Inventario · '+['Bolsa de viaje vacía','Chispa del saludo','Cristal del Alba · 30 EXP'][state.stage]);
 if(state.stage)for(const l of story.lessons){para(l.term,'jp');para(l.reading+' · '+l.meaning)}
 btn('Cerrar diario',close,true)};
$('settings').onclick=()=>{modal('PERSONALIZACIÓN','Ajustes de viaje');
  function field(label,id,value){const l=el('label',label),n=document.createElement('input');n.id=id;n.maxLength=id==='ded'?64:24;n.value=value;l.append(n);$('body').append(l);return n}
  const name=field('Nombre en la dedicatoria de la aventura','traveler',state.name),ded=field('Dedicatoria de cumpleaños','ded',state.dedication);
  const label=el('label','Atuendo '),sel=document.createElement('select');story.coats.forEach(([s],i)=>sel.add(new Option(s,i)));sel.value=state.coat;label.append(sel);$('body').append(label);
  const sound=el('label',''),check=document.createElement('input');check.type='checkbox';check.checked=state.sound;sound.append(check,' Sonido de campanillas');$('body').append(sound);
  const loc=el('label','Idioma'),locSelect=document.createElement('select');locSelect.id='language';
  for(const [code,native] of Object.entries(languageNames))locSelect.add(new Option(native,code));locSelect.value=state.lang;loc.append(locSelect);$('body').append(loc);
  const musicLabel=el('label',''),musicCheck=document.createElement('input');musicCheck.id='music';musicCheck.type='checkbox';musicCheck.checked=state.music;musicLabel.append(musicCheck,' '+translate('Música de fondo'));$('body').append(musicLabel);
  btn('Guardar ajustes',()=>{const changed=state.lang!==locSelect.value;state.lang=locSelect.value;state.music=musicCheck.checked;state.music?score.play():score.stop();state.name=name.value.trim()||'Sara';state.dedication=ded.value.trim()||defaults.dedication;state.coat=Number(sel.value);state.sound=check.checked;persist();hud();close();if(changed)location.reload()},true)};
const leftKeys=['arrowleft','a'],rightKeys=['arrowright','d'];
onkeydown=e=>{if(panel.open||!state.started)return;const k=e.key.toLowerCase();if([...leftKeys,...rightKeys].includes(k)){e.preventDefault();keys.add(k);dest=null}else if(k==='e'&&!e.repeat)interact()};
onkeyup=e=>keys.delete(e.key.toLowerCase());
for(const [id,k] of [['left','a'],['right','d']]){const b=$(id);b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);keys.add(k);dest=null};b.onlostpointercapture=()=>keys.delete(k);b.onclick=e=>{if(e.detail===0)dest=state.x+(id==='left'?-40:40)}}
canvas.onpointerdown=e=>{if(!state.started)return;const r=canvas.getBoundingClientRect();dest=Math.max(20,Math.min(1180,Valley.worldX(e.clientX-r.left)));if(Math.abs(dest-state.x)<22&&target())interact()};
onblur=()=>{keys.clear();dest=null;if(state.started)persist()};onpagehide=()=>{if(state.started)persist()};
function frame(now){const dt=Math.min(.05,(now-last)/1000);last=now;if(!panel.open)age+=dt;
  const prev=state.x,previousTarget=target();if(state.started&&!panel.open){let d=Number(rightKeys.some(k=>keys.has(k)))-Number(leftKeys.some(k=>keys.has(k)));
    if(!d&&dest!==null){const delta=dest-state.x;d=Math.sign(delta);if(Math.abs(delta)<100*dt){state.x=dest;dest=null;d=0}}
    state.x=Math.min(1180,Math.max(20,state.x+d*100*dt))}
  if(prev!==state.x){Valley.turn(state.x-prev);if(target()!==previousTarget||Math.sign(state.x-530)!==Math.sign(prev-530)||Math.sign(state.x-1080)!==Math.sign(prev-1080))hud()}else if(walking&&lastSaved!==state.x)persist();walking=prev!==state.x;
  Valley.scene(ctx,state,age,walking,reduce,dt);if(walking)updateCompass();
  requestAnimationFrame(frame);
}
$('bag').onclick=()=>{modal('EQUIPO','Inventario');if(state.stage===2)showPortrait('cristal');para(['Tu bolsa de viaje está vacía.','Chispa del saludo · Nao te la ha confiado para despertar el farol.','Cristal del Alba · Tu primer cristal mágico.'][state.stage]);btn('Volver',close,true)};
const icons={journal:'M4 4q5-2 8 1 4-3 8-1v15q-4-1-8 1-4-2-8-1z M12 5v15',bag:'M8 3h8l-2 5q6 5 6 10 0 3-8 3t-8-3q0-5 6-10z M8 9h8',party:'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M4 21q0-8 8-8t8 8',skills:'M12 2l2.4 7.6L21 12l-6.6 2.4L12 22l-2.4-7.6L3 12l6.6-2.4z',settings:'M3 6h7m4 0h7M3 12h12m4 0h2M3 18h3m4 0h11 M10 3v6m5 0v6m-8 0v6'};
for(const [id,path] of Object.entries(icons))$(id).innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="'+path+'"/></svg>';
new ResizeObserver(()=>Valley.fit(canvas)).observe(canvas);
window.addEventListener('DOMContentLoaded',()=>{hud();startLocale()});$('save').textContent=storageOK?'Progreso local':'Partida en memoria';
$('start').disabled=true;
Valley.ready.then(()=>{Valley.fit(canvas);$('start').disabled=false;requestAnimationFrame(frame)}).catch(()=>{$('save').textContent='No se han podido cargar las ilustraciones. Vuelve a abrir la carpeta completa.'});
if(location.protocol.startsWith('http')&&'serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{});
