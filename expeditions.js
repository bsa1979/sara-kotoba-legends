'use strict';
const routeModes=[
 'Duelo de sellos|Seal duel|Duel de segells|Duel des sceaux|紋章の決闘',
 'Rescate de luciérnagas|Firefly rescue|Rescat de cuques de llum|Sauvetage des lucioles|ホタルの救出',
 'Escolta del farol|Lantern escort|Escorta del fanal|Escorte de la lanterne|灯籠の護衛'
];
const routeLore=[
 'Los faroles del puente se apagan uno a uno.|The bridge lanterns are going out one by one.|Els fanals del pont s’apaguen un a un.|Les lanternes du pont s’éteignent une à une.|橋の灯籠が一つずつ消えていく。',
 'Una ráfaga dispersa las luces entre los abedules.|A gust scatters the lights among the birches.|Una ràfega dispersa les llums entre els bedolls.|Une rafale disperse les lumières entre les bouleaux.|突風で白樺の間に光が散った。',
 'La niebla ha ocultado las boyas del puerto.|Fog has hidden the harbour buoys.|La boira ha amagat les boies del port.|La brume cache les bouées du port.|霧で港のブイが見えない。',
 'El telón se levanta bajo una lluvia de chispas.|The curtain rises in a shower of sparks.|El teló s’alça sota una pluja d’espurnes.|Le rideau se lève sous une pluie d’étincelles.|火花が舞う中、幕が上がる。',
 'Una tormenta cruza el observatorio.|A storm sweeps across the observatory.|Una tempesta travessa l’observatori.|Une tempête traverse l’observatoire.|嵐が天文台を襲う。',
 'Los cristales de la gruta responden al eco.|The cave crystals answer the echo.|Els cristalls de la gruta responen a l’eco.|Les cristaux de la grotte répondent à l’écho.|洞窟の水晶がこだまに応える。',
 'Las puertas del palacio esperan la última luz.|The palace gates await the last light.|Les portes del palau esperen l’última llum.|Les portes du palais attendent la dernière lumière.|宮殿の門は最後の光を待っている。'
];
const routeHints=[
 'Apunta al sello ✧ con las flechas y pulsa Magia. Esquiva los fragmentos ◆.|Line up with ✧ and tap Magic. Dodge the ◆ shards.|Alinea’t amb ✧ i toca Màgia. Esquiva els fragments ◆.|Aligne-toi avec ✧ et touche Magie. Évite les éclats ◆.|矢印で✧と同じ列に移動して魔法を使おう。◆を避けよう。',
 'Atrapa las luces ✦ antes de que caigan. Esquiva los fragmentos ◆.|Catch the ✦ lights before they fall. Dodge the ◆ shards.|Atrapa les llums ✦ abans que caiguen. Esquiva els fragments ◆.|Attrape les lumières ✦ avant leur chute. Évite les éclats ◆.|落ちてくる✦を集めよう。◆は避けよう。',
 'Sigue al farol ♢. Cuando un fragmento se acerque al farol, ponte en su carril y pulsa Escudo.|Follow the ♢ lantern. When a shard nears it, get into its lane and tap Shield.|Seguix el fanal ♢. Quan un fragment s’acoste al fanal, posa’t al seu carril i toca Escut.|Suis la lanterne ♢. Quand un éclat approche, rejoins sa voie et touche Bouclier.|灯籠♢を追おう。◆が近づいたら同じ列で盾を使おう。'
];
const routeT=guardianText;
const routeMode=id=>(Math.floor(id/3)+id%3)%3;
const routeRegion=id=>Math.floor(id/3)%7;
const routeHas=(field,id)=>state[field].split(',').includes(String(id));
function routeMark(field,id,on){
  const ids=new Set(state[field].split(',').filter(Boolean));if(on)ids.add(String(id));else ids.delete(String(id));state[field]=[...ids].join(',');
}
const routeLabel=id=>routeT(routeModes[routeMode(id)])+' · '+weekName(Math.floor(id/3));
const routePrize=id=>['✧','✦','♢'][routeMode(id)]+' '+translate(realms[routeRegion(id)][0])+' · '+weekName(Math.floor(id/3))+' · '+subjectNames()[id%3];
function routeMap(region=state.region){
  modal(translate(realms[region][0]),routeT('Misiones de aventura|Adventure missions|Missions d’aventura|Missions d’aventure|冒険の任務'));
  btn(sagaTitle(),()=>sagaBook(),true);
  para(routeT(routeLore[region]));
  for(let w=region;w<27;w+=7)for(let s=0;s<3;s++){const id=w*3+s;btn((routeHas('routeLoot',id)?'✓ ':'')+routeLabel(id),()=>routeBrief(id))}
}
function routeBrief(id){
  const w=Math.floor(id/3),m=routeMode(id);
  if(routeHas('routePending',id)){routeTest(id);return}
  modal(weekName(w)+' · '+translate(realms[routeRegion(id)][0]),routeT(routeModes[m]));
  para(routeT(routeLore[routeRegion(id)]));para(routeT(routeHints[m]));
  btn(sagaTitle(),()=>sagaBook(Math.min(w,state.sagaWeek)),true);
  btn(routeT('Entrar en la misión|Enter mission|Entra en la missió|Entrer en mission|任務を始める'),()=>routeRun(id),true);
  btn(subjectNames()[id%3],()=>openSession(id,null,true));
}
function routeTest(id){
  const w=Math.floor(id/3),sub=id%3;
  const win=()=>{
    routeMark('routeLoot',id,true);routeMark('routePending',id,false);persist();chime();
    modal('✦',routeT('Insignia conseguida|Badge earned|Insígnia aconseguida|Insigne obtenu|バッジを獲得'));para(routePrize(id));
    btn(subjectNames()[sub],()=>openSession(id,null,true),true);btn(academyName(),()=>openWorkbook(w));
  };
  if(sub===0){particlePractice(w,win);return}
  if(sub===1){matterReason(w,weekName(w),win);return}
  const task=fieldCard(w,2,true);modal(weekName(w),task.title);para(task.prompt);para(task.observed);
  const input=document.createElement('input');input.inputMode='decimal';const label=el('label',routeT('Resultado|Result|Resultat|Résultat|答え'));label.append(input);$('body').append(label);
  const note=el('p','');note.setAttribute('aria-live','polite');$('body').append(note);
  function check(){const val=input.value.trim().replace(',','.');if(!/^-?\d+(?:\.\d+)?$/.test(val)||Number(val)!==Number(task.answer)){note.textContent=task.why.split('\n')[0];return}
    input.disabled=true;note.textContent=task.why;$('actions').replaceChildren();btn(routeT('Recoger insignia|Collect badge|Arreplega la insígnia|Recevoir l’insigne|バッジを受け取る'),win,true)}
  btn(routeT('Comprobar|Check|Comprova|Vérifier|確認'),check,true);input.onkeydown=e=>{if(e.key==='Enter')check()};
}
function routeRun(id){
  const w=Math.floor(id/3),mode=routeMode(id),tier=Math.floor(w/9),count=3+tier;
  modal(weekName(w),routeT(routeModes[mode]));
  const board=el('div','','guardian-arena route-board'),bar=el('p','');
  board.style.backgroundImage='linear-gradient(#2c193655,#160f3080),url(assets/'+realms[routeRegion(id)][1]+'.webp)';
  const hero=el('img','','guardian-hero'),target=el('span',mode===0?'✧':'♢','route-target');
  hero.alt=actors[state.actor].name;hero.src='assets/'+state.actor+'-0.webp';target.hidden=mode===1;
  for(let j=0;j<3;j++){const lane=el('i','','guardian-lane');lane.style.left=(j*100/3)+'%';board.append(lane)}
  board.append(hero,target);$('body').append(board,bar);
  let lane=1,goal=(w+1)%3,life=4,score=0,clock=0,spawn=.7,tick=0,last=performance.now(),cooldown=-2,shield=-1,ended=false;
  let ward=false,frozenUntil=-1,doubleNext=false;
  function collect(){score+=doubleNext?2:1;doubleNext=false}
  function impact(){if(ward)ward=false;else life--}
  const falling=[],at=j=>((j+.5)*100/3)+'%';
  target.style.top=mode===2?'69%':'4%';
  function paint(){hero.style.left=at(lane);target.style.left=at(goal);bar.textContent='♥ '.repeat(life)+'　'+['✧','✦','♢'][mode]+' '+score+' / '+count}
  function finish(){
    if(score<count&&life>0)return;
    ended=true;document.removeEventListener('keydown',key);
    if(score>=count){routeMark('routePending',id,true);persist();routeTest(id)}
    else{modal(weekName(w),routeT(routeModes[mode]));para(routeT(routeHints[mode]));btn(routeT('Reintentar|Retry|Reintenta|Réessayer|もう一度'),()=>routeRun(id),true)}
  }
  function move(n){lane=Math.max(0,Math.min(2,lane+n));hero.src='assets/'+state.actor+'-'+(lane+1)+'.webp';paint()}
  function power(){
    if(mode===1||clock-cooldown<.65||ended)return;cooldown=clock;
    if(mode===2){shield=clock+.95;return}
    const beam=el('b','','guardian-beam');beam.style.left=at(lane);board.append(beam);setTimeout(()=>beam.remove(),400);
    if(lane===goal){collect();goal=(goal+1+(score+w)%2)%3;paint();finish()}
  }
  function key(e){if(!panel.open||!board.isConnected||!['ArrowLeft','ArrowRight',' '].includes(e.key))return;e.preventDefault();if(!e.repeat){if(e.key===' ')power();else move(e.key==='ArrowLeft'?-1:1)}}
  btn('←',()=>move(-1));if(mode!==1)btn(mode===0?routeT('Magia|Magic|Màgia|Magie|魔法'):routeT('Escudo|Shield|Escut|Bouclier|盾'),power,true);btn('→',()=>move(1));
  if(state.sagaWeek>0){
    const select=document.createElement('select');select.setAttribute('aria-label',sagaTitle());
    sagaPowers.forEach((p,i)=>{if(state.sagaWeek>4*i)select.add(new Option(routeT(p),i))});
    const tools=el('div','','saga-tools'),activate=el('button','✧');activate.setAttribute('aria-label',routeT('Usar habilidad|Use ability|Usa l’habilitat|Utiliser la capacité|能力を使う'));
    tools.append(select,activate);$('body').append(tools);
    activate.onclick=()=>{
      const light=falling.find(f=>f.good);
      switch(Number(select.value)){
        case 0:ward=true;break;
        case 1:frozenUntil=clock+2.5;break;
        case 2:if(mode===1){if(!light)return;light.col=lane;light.node.style.left=at(lane)}else{goal=lane;if(mode===2)falling.forEach(f=>{f.col=lane;f.node.style.left=at(lane)})}break;
        case 3:if(life===4)return;life++;break;
        case 4:if(mode===1&&!light)return;move((mode===1?light.col:goal)-lane);break;
        case 5:doubleNext=true;break;
        case 6:collect();break;
      }
      activate.disabled=true;select.disabled=true;paint();finish();
    };
  }
  document.addEventListener('keydown',key);paint();
  function frame(now){
    if(ended||!panel.open||!board.isConnected){document.removeEventListener('keydown',key);return}
    const dt=document.hidden?0:Math.min(.08,(now-last)/1000);last=now;clock+=dt;
    if(clock>=spawn){
      const good=mode===1&&tick%3!==2;
      const col=mode===2?goal:(tick*(1+w%2)+Math.floor(tick/3)+w)%3;
      const node=el('b',good?'✦':'◆',good?'route-drop light':'route-drop');node.style.left=at(col);board.append(node);
      falling.push({col,good,node,y:0});spawn=clock+(mode===2?3.5:1.55)-tier*.12;tick++;
    }
    hero.style.filter=shield>=clock||ward?'drop-shadow(0 0 12px #fff) drop-shadow(0 0 6px #75ebff)':'';
    for(let n=falling.length-1;n>=0;n--){
      const f=falling[n];if(f.good||clock>=frozenUntil)f.y+=dt*(.31+tier*.035);f.node.style.top=(f.y*83)+'%';if(f.y<.85)continue;
      if(mode===2){if(lane===f.col&&shield>=clock)collect();else impact();goal=(goal+1+(tick+w)%2)%3}
      else if(f.col===lane){if(f.good)collect();else impact()}
      f.node.remove();falling.splice(n,1);paint();finish();if(ended)return;
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
const routeBag=$('bag').onclick;
$('bag').onclick=()=>{routeBag();for(const id of state.routeLoot.split(',').filter(Boolean))para(routePrize(Number(id)))};
