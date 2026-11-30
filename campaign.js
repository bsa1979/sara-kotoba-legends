'use strict';
function limitRegion(){return state.stage<2?0:(quests[state.chapter]?.r||6)}
function localQuest(){
  const next=quests[state.chapter];
  return next?.r===state.region?next:quests.slice(0,state.chapter).filter(q=>q.r===state.region).at(-1);
}
function goalX(){return state.region?(localQuest()?.x||600):(state.stage===0?530:1080)}
function updateCompass(){
  $('dot').style.left=(10+state.x/1200*80)+'%';
  $('pin').style.left=(10+goalX()/1200*80)+'%';
  if(state.region&&state.started){const marker=(state.x<goalX()?'→ ':'← ')+translate(localQuest()?.npc||'Atlas');if($('marker').textContent!==marker)$('marker').textContent=marker}
}
function updateAdventure(){
  for(const id of ['team','rank','magic','compass'])$(id).hidden=!state.started;
  document.body.classList.toggle('playing',state.started);
  document.querySelector('.location h2').textContent=realms[state.region][0];
  document.querySelector('.location .eyebrow').textContent='REINO '+(state.region+1)+' / 7';
  const next=quests[state.chapter],q=localQuest();
  const remote=state.stage===2&&next&&next.r!==state.region;
  const title=state.region&&q?q.title:'El saludo del guardián';
  document.querySelector('#mission h2').textContent=remote?next.title:title;
  document.querySelector('#mission .eyebrow').textContent=state.chapter===9?'✦ HISTORIA COMPLETADA':'◇ MISIÓN DE HISTORIA';
  if(remote)$('objective').textContent='Abre el atlas y viaja a '+realms[next.r][0]+'.';
  else if(state.region)$('objective').textContent=state.chapter===9?'Los siete reinos vuelven a cantar. Revisa tu diario o repite el reto.':'Busca a '+q.npc+' en el sendero.';
  if(state.region)$('act').textContent=target()?'Hablar · E':'Interactuar · E';
  $('compass').style.backgroundImage='linear-gradient(#152d2c22,#16263866),url("assets/'+realms[state.region][1]+'.webp")';
  for(const id of Object.keys(actors)){
    $(id).classList.toggle('active',state.actor===id);$(id).classList.toggle('locked',id==='odette'&&state.chapter<5);
    $(id).setAttribute('aria-pressed',String(state.actor===id));
  }
  $('magic').textContent=state.actor==='vody'?'≋':'❄';$('magic').title=actors[state.actor].skill;
  const completed=(state.stage===2?1:0)+state.chapter;
  $('rank').firstElementChild.textContent=actors[state.actor].name+'  ·  '+(completed*30)+' EXP';
  $('rank').querySelector('progress').value=completed;updateCompass();
}
function travel(r){
  if(r>limitRegion()||!state.started)return;
  state.region=r;state.x=120;keys.clear();dest=null;persist();hud();close();
}
function openAtlas(){
  modal('ATLAS DE VIAJE','Los siete reinos');
  btn(sagaTitle(),()=>sagaBook(),true);
  btn(trialName(),trialMenu,true);
  btn(routeT('Aventuras del reino|Realm adventures|Aventures del regne|Aventures du royaume|王国の冒険'),()=>routeMap());
  btn('Acertijos del reino',puzzleBook);
  const grid=el('div','','atlas');$('body').append(grid);
  realms.forEach(([title,art],r)=>{
    const b=el('button',title);b.style.backgroundImage='linear-gradient(0deg,#101d30e6,transparent),url("assets/'+art+'.webp")';
    b.disabled=r>limitRegion();if(r===state.region)b.setAttribute('aria-current','location');
    b.onclick=()=>travel(r);grid.append(b);
  });
}
$('compass').onclick=openAtlas;
function useActor(id){
  if(id==='odette'&&state.chapter<5){modal('COMPAÑERA','Odette');showPortrait('odette-face');para('Completa «La audición de Odette» en el Teatro del Cisne para incorporarla al grupo.');btn('Volver',close,true);return}
  state.actor=id;persist();hud();if(panel.open)close();pulse();
}
function pulse(){
  const effect=$('burst');effect.classList.remove('flare');void effect.offsetWidth;
  effect.style.setProperty('--light',state.actor==='vody'?'#65eed7':'#cedbff');effect.classList.add('flare');chime();
}
for(const id of Object.keys(actors))$(id).onclick=()=>useActor(id);
$('magic').onclick=()=>{pulse();if(state.region&&target())openQuest(localQuest());else if(target())interact();else{$('marker').textContent=actors[state.actor].skill+' · '+Math.round(Math.abs(goalX()-state.x))+' pasos al objetivo'}};
$('party').onclick=()=>{modal('GRUPO DE VIAJE','Compañeras de '+state.name);showPortrait(state.actor+'-face');para(actors[state.actor].name+' · '+actors[state.actor].skill);for(const [id,a] of Object.entries(actors))btn(a.name,()=>useActor(id),id===state.actor);btn('Atuendos',()=>$('settings').click())};
$('skills').onclick=()=>{modal('ARTES ELEMENTALES',actors[state.actor].skill);showPortrait(state.actor+'-face');para('La resonancia localiza el objetivo. Úsala junto a una inscripción para comenzar su partitura.');para('El hielo de Odette despierta la pista del cisne. La voz de Vodyanitsa abre la partitura sumergida.');btn('Volver',close,true)};
const originalBag=$('bag').onclick;
$('bag').onclick=()=>{originalBag();for(const q of quests.slice(0,state.chapter))para('✧ '+q.loot)};
function fieldNotes(q){
  for(const [jp,reading,meaning] of q.terms)para(jp+'  ·  '+reading+'  ·  '+meaning);
}
function openQuest(q){
  if(!q)return;
  modal('ENCUENTRO · '+q.npc.toUpperCase(),q.title);showPortrait(q.art);para(q.line);
  if(q.actor&&q.actor!==state.actor){btn('Cambiar a '+actors[q.actor].name,()=>{useActor(q.actor);openQuest(q)},true);return}
  if(q.r===1)btn(trialName(),trialMenu,true);
  btn(routeT('Aventuras del reino|Realm adventures|Aventures del regne|Aventures du royaume|王国の冒険'),()=>routeMap(q.r));
  fieldNotes(q);
  const greeting=['','森へようこそ。','船に乗りましょう。','音楽が聞こえますか。','星を見てください。','声が響きます。','お誕生日おめでとう。'][q.r];
  const gloss=['',txt('Bienvenida al bosque.','Welcome to the forest.','Benvinguda al bosc.','Bienvenue dans la forêt.','森へようこそ。'),txt('Subamos a la barca.','Let’s board the boat.','Pugem a la barca.','Montons dans la barque.','船に乗りましょう。'),txt('¿Oyes la música?','Can you hear the music?','Sents la música?','Entends-tu la musique ?','音楽が聞こえますか。'),txt('Mira las estrellas.','Look at the stars.','Mira les estreles.','Regarde les étoiles.','星を見てください。'),txt('La voz resuena.','The voice echoes.','La veu ressona.','La voix résonne.','声が響きます。'),txt('Feliz cumpleaños.','Happy birthday.','Per molts anys.','Joyeux anniversaire.','お誕生日おめでとう。')][q.r];
  para(greeting+' · '+gloss);audioButton(greeting);
  for(const [term] of q.terms)if(wordVoices[term])btn('▷ '+term,()=>listen(term));
  btn('Interpretar la partitura',()=>inscription(q,0),true);
}
function inscription(q,step){
  const index=q.order[step],term=q.terms[index];
  modal('JAPONÉS · '+(step+1)+' / '+q.order.length,q.title);
  para('Elige el signo para «'+term[2]+'».');const hint=el('p','');hint.setAttribute('aria-live','polite');$('body').append(hint);
  const options=q.terms.map((_,i)=>i);
  for(let i=options.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[options[i],options[j]]=[options[j],options[i]]}
  const submit=i=>{
    if(i!==index){hint.textContent='Busca '+term[0]+' ('+term[1]+'). Puedes volver a intentarlo.';return}
    if(step+1<q.order.length)inscription(q,step+1);else investigation(q);
  };
  if(q.r===5&&step===2){
    const answer=document.createElement('input');answer.placeholder='Japonés o rōmaji';answer.setAttribute('aria-label','Escribe piano en japonés o rōmaji');$('body').append(answer);
    const check=()=>submit([term[0],term[1]].includes(answer.value.normalize('NFKC').trim().toLowerCase())?index:-1);
    btn('Inscribir',check,true);answer.onkeydown=e=>{if(e.key==='Enter')check()};
  }else for(const i of options)btn(q.terms[i][0],()=>submit(i));
}
function investigation(q){
  const [name,problem,options,correct,why]=science[quests.indexOf(q)];
  modal('FÍSICA Y QUÍMICA · 3.º ESO',name);para(problem);
  const feedback=el('p','');feedback.setAttribute('aria-live','polite');$('body').append(feedback);
  options.forEach((s,i)=>btn(s,()=>{
    feedback.textContent=why;if(i!==correct)return;
    $('actions').replaceChildren();btn('Aplicar el resultado',()=>finishQuest(q),true);
  }));
}
function finishQuest(q){
  const fresh=quests.indexOf(q)===state.chapter;
  if(fresh){state.chapter++;persist();hud();pulse()}
  const ending=fresh&&state.chapter===quests.length;
  modal(ending?'FIN DE LA HISTORIA':fresh?'MISIÓN COMPLETADA':'REPASO COMPLETADO',ending?'La aurora lleva tu nombre':q.loot);
  showPortrait(q.loot==='Cinta de Odette'?'odette-face':'cristal');
  para(ending?'Vodyanitsa sostiene la última nota mientras Odette traza un círculo en la nieve. Una a una se iluminan las ventanas de los siete reinos. Bajo la aurora, Nao despliega una carta: «Feliz cumpleaños, '+state.name+'».':fresh?'Has conseguido '+q.loot+' y 30 EXP.':'Has vuelto a resolver la partitura y su investigación.');
  if(fresh&&state.chapter===5){para('Odette se une al grupo. Su retrato ya permite tomar el relevo.');btn('Jugar con Odette',()=>useActor('odette'),true)}
  if(fresh&&quests[state.chapter]?.r!==state.region&&!ending)btn('Viajar al siguiente reino',openAtlas,true);
  btn('Seguir explorando',close);
}
const baseJournal=$('journal').onclick;
$('journal').onclick=()=>{
  baseJournal();if(state.started)btn('Colección de sellos',puzzleBook);if(state.stage===2)btn('Atlas de los reinos',openAtlas);
  if(state.chapter){btn('Cuaderno de japonés',()=>notebook(false));btn('Cuaderno de ciencias',()=>notebook(true))}
};
function notebook(sciences){
  modal('DIARIO DE '+state.name.toUpperCase(),sciences?'Física y Química':'Japonés');
  quests.slice(0,state.chapter).forEach((q,i)=>{
    const details=document.createElement('details');details.append(el('summary',sciences?science[i][0]:q.title));
    if(sciences){details.append(el('p',science[i][1]),el('p',science[i][4]))}
    else for(const [jp,reading,meaning] of q.terms)details.append(el('p',jp+' · '+reading+' · '+meaning));
    const retry=el('button','Repasar');retry.onclick=()=>sciences?investigation(q):inscription(q,0);details.append(retry);$('body').append(details);
  });
}
window.addEventListener('keydown',e=>{if(panel.open||!state.started||e.repeat)return;if(e.key==='1')useActor('vody');if(e.key==='2')useActor('odette');if(e.key.toLowerCase()==='m')openAtlas();if(e.key.toLowerCase()==='f')$('magic').click()});

