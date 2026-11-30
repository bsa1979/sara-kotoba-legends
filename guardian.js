'use strict';
const guardianText=s=>txt(...s.split('|'));
const guardianTrials=[
  ['bosque','El ciervo de luz|The stag of light|El cérvol de llum|Le cerf de lumière|光の鹿','Hoja de ámbar|Amber leaf|Fulla d’ambre|Feuille d’ambre|琥珀の葉','森','¿Qué significa 森 (mori)?|What does 森 (mori) mean?|Què vol dir 森 (mori)?|Que signifie 森 (mori) ?|「森」と同じ意味の言葉は？',['Bosque|Forest|Bosc|Forêt|森林','Río|River|Riu|Rivière|川','Mar|Sea|Mar|Mer|海'],0,'森 se lee mori y significa «bosque».|森 is read mori and means “forest”.|森 es llig mori i vol dir «bosc».|森 se lit mori et signifie « forêt ».|森（もり）は木がたくさん生えている場所です。'],
  ['puerto','La mantarraya lunar|The moon ray|La manta lunar|La raie lunaire|月のエイ','Perla de marea|Tide pearl|Perla de marea|Perle de marée|潮の真珠','潮','Un cristal de 90 g ocupa 30 cm³. ¿Cuál es su densidad?|A 90 g crystal occupies 30 cm³. What is its density?|Un cristall de 90 g ocupa 30 cm³. Quina densitat té?|Un cristal de 90 g occupe 30 cm³. Quelle est sa masse volumique ?|質量90 g、体積30 cm³の結晶の密度は？',['⅓ g/cm³','3 g/cm³','60 g/cm³'],1,'ρ = m / V = 90 g / 30 cm³ = 3 g/cm³.'],
  ['gruta','El fénix de cristal|The crystal phoenix|El fènix de cristall|Le phénix de cristal|水晶の不死鳥','Pluma de aurora|Aurora feather|Ploma d’aurora|Plume d’aurore|オーロラの羽','光','光の羽 · ¿Qué partícula une «luz» con «pluma»?|光の羽 · Which particle links “light” and “feather”?|光の羽 · Quina partícula unix «llum» i «ploma»?|光の羽 · Quelle particule relie « lumière » et « plume » ?|「光の羽」で二つの名詞をつなぐ助詞は？',['を','で','の'],2,'の une los dos nombres. 光の羽 significa «pluma de luz».|の links the nouns. 光の羽 means “feather of light”.|の unix els noms. 光の羽 vol dir «ploma de llum».|の relie les noms. 光の羽 signifie « plume de lumière ».|「の」は二つの名詞をつなぎます。']
];
const trialName=()=>guardianText('Guardianes de los reinos|Realm guardians|Guardians dels regnes|Gardiens des royaumes|王国の守護者');
const trialWord=s=>s.includes('|')?guardianText(s):s;
function trialMenu(){
  modal('✦',trialName());
  para(guardianText('Muévete con las flechas. Sal de la franja marcada antes del destello. Alinea a tu compañera con el guardián y toca Magia.|Use the arrows. Leave the marked lane before it flashes. Line up with the guardian and tap Magic.|Mou-te amb les fletxes. Ix de la franja marcada abans del flaix. Alinea’t amb el guardià i toca Màgia.|Utilise les flèches. Quitte la zone marquée avant l’éclair. Aligne-toi avec le gardien et touche Magie.|矢印で移動し、光る前に警告の列から離れよう。守護者と同じ列で「魔法」を押そう。'));
  guardianTrials.forEach((g,i)=>{const b=btn((state.badges&(1<<i)?'✧ ':'')+guardianText(g[1]),()=>state.trialPending&(1<<i)?trialQuiz(i):trialArena(i));b.disabled=i>0&&!(state.badges&(1<<(i-1)))});
}
function trialQuiz(i){
  const g=guardianTrials[i],bit=1<<i;
  modal('✦ '+guardianText(g[1]),guardianText(g[4]));const feedback=el('p','');feedback.setAttribute('aria-live','polite');$('body').append(feedback);
  g[5].forEach((choice,n)=>btn(trialWord(choice),()=>{
    if(n!==g[6]){feedback.textContent=guardianText('Inténtalo otra vez.|Try again.|Torna-ho a provar.|Réessaie.|もう一度挑戦しよう。');return}
    state.badges|=bit;state.trialPending&=~bit;persist();chime();
    modal('✧',guardianText(g[2]));showPortrait('cristal');para(trialWord(g[7]));btn(trialName(),trialMenu,true);
  }));
}
function trialArena(i){
  const g=guardianTrials[i];modal(trialName(),guardianText(g[1]));
  const arena=el('div','','guardian-arena'), lanes=[],spirit=el('span',g[3],'guardian-spirit'),hero=el('img','','guardian-hero');
  arena.style.backgroundImage='linear-gradient(#130e2940,#27163488),url(assets/'+g[0]+'.webp)';hero.alt=actors[state.actor].name;hero.src='assets/'+state.actor+'-0.webp';
  for(let n=0;n<3;n++){const lane=el('i','','guardian-lane');lane.style.left=(100*n/3)+'%';arena.append(lane);lanes.push(lane)}
  spirit.dataset.emblem=['🦌','✧','🪽'][i];
  arena.append(spirit,hero);const meter=el('p','');meter.setAttribute('aria-live','polite');$('body').append(arena,meter);
  let pos=1,foe=0,warning=-1,life=3,shield=3+i,clock=0,castAt=-10,round=0,last=performance.now();
  const at=n=>(100*(n+.5)/3)+'%';
  const show=()=>{hero.style.left=at(pos);spirit.style.left=at(foe);meter.textContent='♥ '.repeat(life)+'　◆ '+shield};
  function move(delta){pos=Math.min(2,Math.max(0,pos+delta));hero.src='assets/'+state.actor+'-'+(pos+1)+'.webp';show()}
  function cast(){
    if(clock-castAt<.6)return;castAt=clock;const beam=el('b','','guardian-beam');beam.style.left=at(pos);arena.append(beam);setTimeout(()=>beam.remove(),400);
    if(pos!==foe)return;
    shield--;show();if(!shield){state.trialPending|=1<<i;persist();trialQuiz(i);return}
    foe=(foe+1+(round%2))%3;show();
  }
  btn('←',()=>move(-1));btn(guardianText('Magia|Magic|Màgia|Magie|魔法'),cast,true);btn('→',()=>move(1));
  const actions=$('actions');actions.tabIndex=-1;actions.focus();
  function keypress(e){if(!panel.open||!arena.isConnected)return;if(['ArrowLeft','ArrowRight',' '].includes(e.key)){e.preventDefault();if(!e.repeat){if(e.key===' ')cast();else move(e.key==='ArrowLeft'?-1:1)}}}
  document.addEventListener('keydown',keypress);show();
  let next=1.6;
  function frame(now){
    if(!arena.isConnected||!panel.open){document.removeEventListener('keydown',keypress);return}
    if(!document.hidden)clock+=Math.min(.08,(now-last)/1000);last=now;
    if(clock>=next){
      if(warning<0){warning=pos;lanes[warning].classList.add('danger');next=clock+1.6-i*.2}
      else{
        lanes[warning].classList.remove('danger');if(pos===warning)life--;
        warning=-1;round++;foe=(foe+1)%3;next=clock+1.4;show();
        if(!life){document.removeEventListener('keydown',keypress);modal(trialName(),guardianText(g[1]));btn(guardianText('Volver a intentarlo|Try again|Torna-ho a provar|Réessayer|もう一度'),()=>trialArena(i),true);return}
      }
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
const skillsBeforeTrials=$('skills').onclick;
$('skills').onclick=()=>{skillsBeforeTrials();$('actions').prepend(btn(trialName(),trialMenu,true))};
const bagBeforeTrials=$('bag').onclick;
$('bag').onclick=()=>{bagBeforeTrials();guardianTrials.forEach((g,i)=>{if(state.badges&(1<<i))para('✧ '+guardianText(g[2]))})};
