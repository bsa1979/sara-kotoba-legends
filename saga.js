'use strict';
const sagaTitle=()=>routeT('Crónica de los siete reinos|Chronicle of the Seven Realms|Crònica dels set regnes|Chronique des sept royaumes|七王国の物語');
const sagaRegions=[
 ['La red de faroles|Lantern circuits|La xarxa de fanals|Le réseau des lanternes|灯籠の回路','El Devorasombras|Shadow Eater|El Devorador d’Ombres|Le Dévoreur d’ombres|影喰い','Enciende todos los faroles. Cada interruptor cambia su luz y las dos contiguas.|Light every lantern. Each switch toggles itself and its neighbours.|Encén tots els fanals. Cada interruptor canvia la seua llum i les contigües.|Allume toutes les lanternes. Chaque interrupteur inverse sa lumière et celles de ses voisins.|全ての灯籠を点灯しよう。押すとその灯籠と両隣が切り替わる。'],
 ['El sendero de raíces|The root trail|La senda de les arrels|Le sentier des racines|根の小道','La Reina Espina|Thorn Queen|La Reina Espina|La Reine des épines|いばらの女王','Recoge la llave ⚿ y llega al arco ⛩. Las raíces ▧ cierran el paso.|Collect the key ⚿ and reach the gate ⛩. Roots ▧ block the path.|Agafa la clau ⚿ i arriba a l’arc ⛩. Les arrels ▧ barren el pas.|Prends la clé ⚿ puis rejoins le portail ⛩. Les racines ▧ bloquent le passage.|鍵⚿を取り、鳥居⛩に向かおう。根▧は通れない。'],
 ['Las esclusas del puerto|Harbour locks|Les rescloses del port|Les écluses du port|港の水門','La Serpiente de Sal|Salt Serpent|La Serp de Sal|Le Serpent de sel|塩の大蛇','Mide el volumen indicado en B. Puedes llenar, vaciar o trasvasar hasta que un depósito se llene o el otro se vacíe.|Measure the target volume in B. Fill, drain or pour until one tank is full or the other is empty.|Mesura el volum indicat en B. Ompli, buida o transvasa fins que un dipòsit estiga ple o l’altre buit.|Mesure le volume demandé dans B. Remplis, vide ou transvase jusqu’à remplir une cuve ou vider l’autre.|Bに指定量を量り取ろう。満水、排水、または片方が満杯か空になるまで移し替えられる。'],
 ['La partitura perdida|The lost score|La partitura perduda|La partition perdue|失われた楽譜','El Director de Silencio|Conductor of Silence|El Director del Silenci|Le Chef du silence|沈黙の指揮者','Observa la partitura, ocúltala y toca sus símbolos en orden. Puedes volver a mirarla.|Study the score, hide it, then play the symbols in order. You can look again.|Observa la partitura, amaga-la i toca els símbols en ordre. Pots tornar a mirar-la.|Observe la partition, cache-la puis joue les symboles dans l’ordre. Tu peux la revoir.|楽譜を見てから隠し、順番に記号を押そう。何度でも見直せる。'],
 ['El reloj de constelaciones|The constellation clock|El rellotge de constel·lacions|L’horloge des constellations|星座時計','La Eclipse|The Eclipse|L’Eclipsi|L’Éclipse|蝕の主','Alinea las tres agujas hacia arriba. Cada mando gira su aguja y la siguiente un cuarto de vuelta. El último solo mueve su aguja.|Point all hands up. Each dial turns its hand and the next by a quarter turn. The last moves only itself.|Alinea les tres agulles cap amunt. Cada comandament gira la seua agulla i la següent un quart de volta. L’últim només mou la seua.|Oriente les trois aiguilles vers le haut. Chaque commande tourne son aiguille et la suivante d’un quart de tour. La dernière agit seule.|針を全て上に向けよう。つまみは対応する針と右隣の針を90度回す。最後のつまみは自分の針だけを回す。'],
 ['El mosaico de ecos|The echo mosaic|El mosaic dels ecos|La mosaïque des échos|こだまのモザイク','El Coloso de Cuarzo|Quartz Colossus|El Colós de Quars|Le Colosse de quartz|石英の巨人','Enciende cristales. Las pistas dan las longitudes de los grupos consecutivos en cada fila y columna. Dos grupos llevan al menos un hueco entre ellos.|Light the crystals. Clues give the lengths of consecutive groups in each row and column. Separate groups with a gap.|Encén cristalls. Les pistes indiquen la llargària dels grups consecutius de cada fila i columna. Separa els grups amb un buit.|Allume les cristaux. Les indices donnent les longueurs des groupes consécutifs de chaque ligne et colonne. Sépare les groupes par une case vide.|水晶を点灯しよう。数字は各行・列で連続して光る個数。別のかたまりの間は一マス以上空けよう。'],
 ['El cristal del trono|The throne crystal|El cristall del tron|Le cristal du trône|玉座の水晶','La Emperatriz del Alba|Empress of Dawn|L’Emperadriu de l’Alba|L’Impératrice de l’aube|暁の女帝','Empuja el cristal ◆ hasta el pedestal ◎. Solo puedes empujar desde detrás. Si queda atrapado, reinicia el tablero.|Push the crystal ◆ onto the pedestal ◎. You can only push from behind. Reset if it gets stuck.|Espenta el cristall ◆ fins al pedestal ◎. Només pots espentar des de darrere. Reinicia si queda atrapat.|Pousse le cristal ◆ sur le socle ◎ en te plaçant derrière lui. Recommence si tu le bloques.|後ろから水晶◆を押して台座◎に載せよう。動かせなくなったらやり直そう。']
];
const sagaPowers=[
 'Égida · bloquea un impacto|Aegis · block one hit|Ègida · bloca un impacte|Égide · bloque un coup|守護盾・一撃を防ぐ',
 'Raíz · inmoviliza el ataque|Root · bind the attack|Arrel · immobilitza l’atac|Racine · immobilise l’attaque|根縛り・攻撃を止める',
 'Marea · atrae el sello|Tide · draw the seal closer|Marea · acosta el segell|Marée · attire le sceau|潮流・紋章を引き寄せる',
 'Aria · recupera un corazón|Aria · recover one heart|Ària · recupera un cor|Aria · récupère un cœur|アリア・ハートを一つ回復',
 'Órbita · salta hasta el sello|Orbit · leap to the seal|Òrbita · salta fins al segell|Orbite · saute au sceau|軌道・紋章へ跳ぶ',
 'Eco · duplica el próximo sello|Echo · double the next seal|Eco · duplica el segell següent|Écho · double le prochain sceau|反響・次の紋章が二つ分',
 'Aurora · rompe un escudo|Aurora · break one shield|Aurora · trenca un escut|Aurore · brise un bouclier|極光・結界を一枚破る'
];
const sagaRegion=w=>Math.min(6,Math.floor(w/4));
const sagaBoss=w=>w%4===3||w===26;
const sagaDirections=['↑','→','↓','←'];
// Each stop names a place on the journey; the fourth stop normally closes the realm.
const sagaStops=[
 'El taller de mechas|The wick workshop|El taller de metxes|L’atelier des mèches|灯芯の工房',
 'El puente sin luna|The moonless bridge|El pont sense lluna|Le pont sans lune|月のない橋',
 'La procesión nocturna|The night procession|La processó nocturna|Le cortège nocturne|夜の行列',
 'El último faro|The last beacon|L’última talaia|Le dernier fanal|最後の灯火',
 'Tras el zorro blanco|After the white fox|Rere el rabosot blanc|Sur les traces du renard blanc|白狐を追って',
 'Las ruinas del herbolario|The herbalist’s ruins|Les ruïnes de l’herbolari|Les ruines de l’herboriste|薬師の遺跡',
 'La llave bajo el abedul|The key under the birch|La clau sota el bedoll|La clé sous le bouleau|白樺の下の鍵',
 'La corona de espinas|The crown of thorns|La corona d’espines|La couronne d’épines|いばらの冠',
 'El depósito del astillero|The shipyard tank|El dipòsit de la drassana|La cuve du chantier naval|造船所の水槽',
 'La barcaza encallada|The stranded barge|La barcassa encallada|La péniche échouée|座礁したはしけ',
 'El canal de las perlas|The pearl canal|El canal de les perles|Le canal des perles|真珠の水路',
 'La compuerta de sal|The salt gate|La comporta de sal|La vanne de sel|塩の水門',
 'La primera audición|The first audition|La primera audició|La première audition|初めてのオーディション',
 'El ensayo de Odette|Odette’s rehearsal|L’assaig d’Odette|La répétition d’Odette|オデットの稽古',
 'El coro tras el telón|The backstage choir|El cor darrere del teló|Le chœur en coulisse|舞台裏の合唱団',
 'La función sin voz|The voiceless performance|La funció sense veu|Le spectacle sans voix|声のない公演',
 'La lente del norte|The northern lens|La lent del nord|La lentille du nord|北のレンズ',
 'La carta del cometa|The comet chart|La carta del cometa|La carte de la comète|彗星の星図',
 'La órbita perdida|The lost orbit|L’òrbita perduda|L’orbite perdue|失われた軌道',
 'La noche del eclipse|Eclipse night|La nit de l’eclipsi|La nuit de l’éclipse|月食の夜',
 'La veta de amatista|The amethyst vein|La veta d’ametista|Le filon d’améthyste|紫水晶の鉱脈',
 'La galería sumergida|The flooded gallery|La galeria submergida|La galerie engloutie|水没した回廊',
 'Los ojos de la montaña|Eyes of the mountain|Els ulls de la muntanya|Les yeux de la montagne|山の目',
 'El corazón de cuarzo|The quartz heart|El cor de quars|Le cœur de quartz|石英の心臓',
 'El patio de los espejos|The mirror court|El pati dels espills|La cour des miroirs|鏡の中庭',
 'Las puertas del trono|The throne gates|Les portes del tron|Les portes du trône|玉座の門',
 'La coronación del alba|The dawn coronation|La coronació de l’alba|Le couronnement de l’aube|暁の戴冠式'
];
function sagaMove(cell,dir,size){
  const x=cell%size+[0,1,0,-1][dir],y=Math.floor(cell/size)+[-1,0,1,0][dir];
  return x<0||y<0||x>=size||y>=size?cell:y*size+x;
}
function sagaGrid(size,cell){
  const grid=el('div','','saga-grid');grid.style.setProperty('--cols',size);
  for(let i=0;i<size*size;i++)grid.append(el('span',cell(i)));
  return grid;
}
function sagaPuzzle(w){
  const r=sagaRegion(w),v=w%4,letters='ABCD',up=['↑','→','↓','←'];
  let start,labels,move,solved,view;
  if(r===0){
    const masks=[3,7,14,28,24];start=[[0,3],[1,4],[0,2,4],[0,1,2,3,4]][v].reduce((s,i)=>s^masks[i],31);labels=['Ⅰ','Ⅱ','Ⅲ','Ⅳ','Ⅴ'];
    move=(s,i)=>s^masks[i];solved=s=>s===31;
    view=s=>el('p',labels.map((n,i)=>n+((s>>i)&1?' ●':' ○')).join('　'),'saga-read');
  }else if(r===1){
    const walls=[[1,5,10],[4,6,9],[2,5,12],[1,6,8]][v],key=[7,12,8,11][v];start=0;labels=sagaDirections;
    move=(s,i)=>{const a=s%16,b=sagaMove(a,i,4);return walls.includes(b)?s:b+((s>=16||b===key)?16:0)};
    solved=s=>s===31;view=s=>sagaGrid(4,i=>i===s%16?'♟':walls.includes(i)?'▧':i===key&&s<16?'⚿':i===15?'⛩':'·');
  }else if(r===2){
    const a=[3,2,4,3][v],b=[5,5,7,7][v],goal=[4,3,2,5][v];start=0;labels=['A ↑','B ↑','A ↓','B ↓','A → B','B → A'];
    move=(s,i)=>{let x=s%10,y=Math.floor(s/10);const ab=Math.min(x,b-y),ba=Math.min(y,a-x);return [a+10*y,x+10*b,10*y,x,x-ab+10*(y+ab),x+ba+10*(y-ba)][i]};
    solved=s=>Math.floor(s/10)===goal;view=s=>el('p','A　'+s%10+' / '+a+' L　　B　'+Math.floor(s/10)+' / '+b+' L　　🎯 B = '+goal+' L','saga-read');
  }else if(r===3){
    const notes=[[0,2,1,0],[1,3,0,2,3],[2,0,3,1,2,0],[3,1,2,0,2,1,3]][v];labels=['♪','♫','♬','♩'];start=-1;
    move=(s,i)=>i===4?(s<0?0:-1):s<0?s:i===notes[s]?s+1:0;solved=s=>s===notes.length;
    view=s=>el('p',s<0?notes.map(n=>labels[n]).join('　'):'♪　'+s+' / '+notes.length,'saga-read');
  }else if(r===4){
    start=[5,23,46,57][v];labels=['Ⅰ','Ⅱ','Ⅲ'];const digits=s=>[s%4,(s>>2)%4,(s>>4)%4];
    move=(s,i)=>digits(s).reduce((a,d,j)=>a+((d+Number(j===i||j===i+1))%4)*(4**j),0);solved=s=>s===0;view=s=>el('p',digits(s).map(d=>up[d]).join('　'),'saga-read');
  }else if(r===5){
    const pattern=[186,341,455,381][v],lines=s=>[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8]].map(ids=>(ids.map(i=>s>>i&1).join('').match(/1+/g)||[]).map(t=>t.length).join('·')||'0');
    const goal=lines(pattern).join('/');start=0;labels=Array.from({length:9},(_,i)=>letters[Math.floor(i/3)]+(1+i%3));move=(s,i)=>s^(1<<i);solved=s=>lines(s).join('/')===goal;
    view=s=>{const box=el('div',''),clues=lines(pattern);box.append(el('p',clues.map((n,i)=>(i<3?letters[i]:String(i-2))+': '+n).join('　')),sagaGrid(3,i=>(s>>i)&1?'◆':'·'));return box};
  }else{
    const player=[0,12,3][v],box=[5,9,6][v],goal=[11,2,13][v],walls=[[3],[7],[0,15]][v];start=player+16*box;labels=sagaDirections;
    move=(s,i)=>{let p=s%16,b=s>>4;const n=sagaMove(p,i,4);if(walls.includes(n))return s;if(n===b){const next=sagaMove(b,i,4);if(next===b||walls.includes(next))return s;b=next}return n+b*16};
    solved=s=>(s>>4)===goal;view=s=>sagaGrid(4,i=>i===s%16?'♟':i===(s>>4)?'◆':i===goal?'◎':walls.includes(i)?'▧':'·');
  }
  return {start,labels,move,solved,view};
}
function sagaBook(w=Math.min(state.sagaWeek,26)){
  modal(sagaTitle(),weekName(w)+' · '+translate(realms[sagaRegion(w)][0]));
  const select=document.createElement('select');select.setAttribute('aria-label',sagaTitle());
  for(let i=0;i<27;i++){const o=new Option((i<state.sagaWeek?'✓ ':'')+weekName(i)+' · '+translate(realms[sagaRegion(i)][0]),i);o.disabled=i>state.sagaWeek;select.add(o)}
  select.value=w;select.onchange=()=>sagaBook(Number(select.value));$('body').append(select);
  const region=sagaRegions[sagaRegion(w)];para(routeT(sagaStops[w]));para(routeT(region[2]));
  if(sagaBoss(w))para('♛ '+routeT(region[1]));
  if(w===state.sagaWeek&&state.sagaStep===1)btn('♛ '+routeT(region[1]),()=>sagaDuel(w),true);
  if(w===state.sagaWeek&&state.sagaStep===2)btn(subjectNames()[w%2],()=>sagaExam(w),true);
  btn(routeT(region[0]),()=>sagaPlay(w),true);
  sagaPowers.forEach((p,i)=>{if(state.sagaWeek>4*i)para('✧ '+routeT(p))});
}
function sagaPlay(w){
  const r=sagaRegion(w),p=sagaPuzzle(w);let value=p.start;
  modal(weekName(w)+' · '+translate(realms[r][0]),routeT(sagaStops[w]));para(routeT(sagaRegions[r][2]));
  const box=el('div','','saga-scene');box.style.backgroundImage='linear-gradient(#1b1739a6,#211934d9),url(assets/'+realms[r][1]+'.webp)';$('body').append(box);
  const paint=()=>box.replaceChildren(p.view(value));paint();
  function act(i){value=p.move(value,i);if(r===3&&i<4)chime();paint();if(!p.solved(value))return;
    const step=sagaBoss(w)?1:2;if(w===state.sagaWeek){state.sagaStep=Math.max(step,state.sagaStep);persist()}
    if(step===1)sagaDuel(w);else sagaExam(w)}
  p.labels.forEach((v,i)=>btn(v,()=>act(i)));
  if(r===3)btn(routeT('Ver / ocultar|Show / hide|Mostra / amaga|Voir / masquer|表示・非表示'),()=>act(4));
  btn('↺',()=>{value=p.start;paint()});
}
const skillsBeforeSaga=$('skills').onclick;
$('skills').onclick=()=>{skillsBeforeSaga();$('actions').prepend(btn(sagaTitle(),()=>sagaBook(),true))};
function sagaExam(w){
  const done=()=>{if(w===state.sagaWeek){state.sagaWeek++;state.sagaStep=0;persist()}chime();
    modal(sagaTitle(),'✦ '+weekName(w));para('✓ '+translate(realms[sagaRegion(w)][0]));
    if(w%4===0)para('✧ '+routeT(sagaPowers[sagaRegion(w)]));btn(sagaTitle(),()=>sagaBook(),true)};
  if(w%2) matterReason(w,weekName(w),done);else particlePractice(w,done);
}
function sagaThreat(r,turn,hero){
  const p=turn%4,q=3-p,near=(x,y)=>Math.abs(x-hero%4)+Math.abs(y-(hero>>2));
  return Array.from({length:16},(_,i)=>i).filter(i=>{
    const x=i%4,y=i>>2;
    switch(r){
      case 0:return x===p;
      case 1:return near(x,y)===1&&(turn%2?x===hero%4:y===(hero>>2));
      case 2:return y===p||(x===q&&y===q);
      case 3:return (x+2*y)%4===p;
      case 4:return (x-y+4)%4===p;
      case 5:return turn%2?x===p||y===q:(x+y)%3===p%3;
      default:return turn%2?(x+y+turn)%3===0:x===q||y===p;
    }
  });
}
function sagaDuel(w){
  const r=sagaRegion(w),g=sagaRegions[r],required=3+(r>=4?1:0);
  let hero=12,seal=9,turn=r,life=4,score=0,ward=false,echo=false,bound=false;
  const used=new Set();modal('♛ '+translate(realms[r][0]),routeT(g[1]));
  para(routeT('Mueve tu pieza ♟ una casilla por turno. El jefe golpea las casillas × después de tu movimiento. Llega al sello ✧ para romper su escudo. ◇ permite esperar. Cada poder se usa una vez por duelo.|Move ♟ one square per turn. The boss hits × squares after you move. Reach ✧ to break its shield. ◇ waits. Use each power once per duel.|Mou ♟ una casella per torn. El cap colpeja les caselles × després del moviment. Arriba a ✧ per trencar l’escut. ◇ espera. Cada poder es pot usar una vegada per duel.|Déplace ♟ d’une case par tour. Le boss frappe les cases × après ton déplacement. Atteins ✧ pour briser son bouclier. ◇ permet d’attendre. Chaque pouvoir sert une fois par duel.|♟は一手で一マス移動。移動後、ボスが×のマスを攻撃する。✧に着いて結界を破ろう。◇で待機。各能力は一戦に一回使える。'));
  const board=el('div','','saga-scene'),meter=el('p','');meter.setAttribute('aria-live','polite');board.style.backgroundImage='linear-gradient(#1b1739a6,#211934d9),url(assets/'+realms[r][1]+'.webp)';$('body').append(board,meter);
  const crest=el('div',['☽','❀','≋','𝄞','☀','❖','♛'][r],'saga-crest');crest.setAttribute('aria-hidden','true');
  board.classList.add('saga-duel');board.style.setProperty('--aura',['#ffd77d','#b3f6b3','#96edff','#ffc1e6','#ffe5a0','#d3c3ff','#ffd0db'][r]);
  function paint(){
    const hit=bound?[]:sagaThreat(r,turn,hero),grid=sagaGrid(4,i=>(i===hero?'♟':i===seal?'✧':'')+(hit.includes(i)?'×':i!==hero&&i!==seal?'·':''));
    [...grid.children].forEach((cell,i)=>cell.classList.toggle('danger',hit.includes(i)));grid.children[hero].classList.add('saga-avatar');grid.children[hero].style.backgroundImage='url(assets/'+state.actor+'-face.webp)';board.replaceChildren(crest,grid);meter.textContent='♥ '+life+'　✧ '+score+' / '+required+(ward?'　⛨':'')+(echo?'　×2':'');
  }
  function end(){
    if(score>=required){if(w===state.sagaWeek){state.sagaStep=2;persist()}sagaExam(w);return true}
    if(life<=0){modal('♛',routeT(g[1]));btn(routeT('Reintentar|Retry|Reintenta|Réessayer|もう一度'),()=>sagaDuel(w),true);return true}
    return false;
  }
  function step(dir){
    const hit=bound?[]:sagaThreat(r,turn,hero);bound=false;if(dir<4)hero=sagaMove(hero,dir,4);
    if(hit.includes(hero)){if(ward)ward=false;else life--}
    if(hero===seal&&life>0){score+=echo?2:1;echo=false;seal=(seal+5+2*r)%16;chime()}
    turn++;if(!end())paint();
  }
  sagaDirections.concat('◇').forEach((d,i)=>btn(d,()=>step(i)));
  sagaPowers.forEach((p,i)=>{
    if(state.sagaWeek<=4*i)return;
    const b=btn('✧ '+routeT(p),()=>{
      if(used.has(i))return;used.add(i);b.disabled=true;
      switch(i){
        case 0:ward=true;break;
        case 1:bound=true;break;
        case 2:{const dx=hero%4-seal%4,dy=(hero>>2)-(seal>>2);seal=sagaMove(seal,dx?(dx>0?1:3):dy>0?2:0,4);break}
        case 3:life=Math.min(4,life+1);break;
        case 4:hero=seal;step(4);return;
        case 5:echo=true;break;
        case 6:score++;break;
      }
      if(!end())paint();
    });
  });paint();
}
const sagaEntry=el('button',sagaTitle(),'saga-entry');sagaEntry.onclick=()=>sagaBook();
$('mission').append(sagaEntry);
new MutationObserver(()=>{sagaEntry.textContent=sagaTitle()}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
