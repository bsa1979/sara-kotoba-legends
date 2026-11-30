vocabulary(`
Acertijos del reino|Realm riddles|Enigmes del regne|Énigmes du royaume|王国の謎解き
Colección de sellos|Seal collection|Col·lecció de segells|Collection de sceaux|印章コレクション
El telar de símbolos|The symbol loom|El teler de símbols|Le métier à symboles|記号の織機
La balanza del puerto|The harbour scales|La balança del port|La balance du port|港の天びん
La caja de música|The music box|La caixa de música|La boîte à musique|オルゴール
La brújula danzante|The dancing compass|La brúixola dansaire|La boussole dansante|踊る方位磁針
El engranaje celeste|The celestial gear|L’engranatge celeste|L’engrenage céleste|天球の歯車
El espejo de la gruta|The cavern mirror|L’espill de la gruta|Le miroir de la grotte|洞窟の鏡
La cámara de los números|The number chamber|La cambra dels nombres|La chambre des nombres|数の間
¿Qué símbolo continúa el patrón?|Which symbol comes next?|Quin símbol continua el patró?|Quel symbole vient ensuite ?|次の記号はどれ？
Encuentra el bloque más corto que se repite.|Find the shortest repeating block.|Troba el bloc més curt que es repetix.|Trouve le plus petit bloc qui se répète.|繰り返す最短のまとまりを探そう。
¿Cuánto pesa el rombo si ambos platos están equilibrados?|What does the diamond weigh if the pans balance?|Quant pesa el rombe si els plats estan equilibrats?|Combien pèse le losange si les plateaux sont en équilibre ?|左右がつり合うとき、ひし形のおもりの質量は？
Resta los pesos conocidos y reparte lo que queda entre los rombos.|Subtract the known weights, then divide what remains among the diamonds.|Resta els pesos coneguts i repartix el que queda entre els rombes.|Soustrais les masses connues et répartis le reste entre les losanges.|既知のおもりを引き、残りをひし形の個数で割ろう。
¿Qué nota falta? Los intervalos se repiten.|Which note is missing? The intervals repeat.|Quina nota falta? Els intervals es repetixen.|Quelle note manque ? Les intervalles se répètent.|抜けた音はどれ？音の間隔は繰り返すよ。
Calcula la diferencia entre notas consecutivas.|Find the difference between adjacent notes.|Calcula la diferència entre notes consecutives.|Calcule l’écart entre deux notes consécutives.|隣り合う音の差を調べよう。
Gira un cuarto de vuelta en el sentido de las agujas del reloj por cada estrella. ¿Hacia dónde acabas mirando?|Turn a quarter turn clockwise for each star. Which way do you finish facing?|Gira un quart de volta en el sentit de les agulles del rellotge per cada estrela. Cap a on acabes mirant?|Tourne d’un quart de tour dans le sens des aiguilles d’une montre pour chaque étoile. Dans quelle direction regardes-tu à la fin ?|星一つにつき時計回りに90度回ろう。最後に向くのはどちら？
Sigue este círculo: ↑ → ↓ ←.|Follow this cycle: ↑ → ↓ ←.|Seguix este cercle: ↑ → ↓ ←.|Suis ce cycle : ↑ → ↓ ←.|順番は ↑ → ↓ ← だよ。
Cada rueda dentada gira al revés que la anterior. ¿Cómo gira la última?|Each gear turns the opposite way to the previous one. Which way does the last turn?|Cada roda dentada gira al revés que l’anterior. Com gira l’última?|Chaque roue dentée tourne dans le sens inverse de la précédente. Dans quel sens tourne la dernière ?|歯車は隣の歯車と逆向きに回る。最後の歯車はどちら向き？
Alterna los dos sentidos una vez por cada contacto.|Reverse direction once for each contact.|Alterna els dos sentits una vegada per cada contacte.|Inverse le sens à chaque contact.|歯車がかみ合うたびに回転の向きが逆になるよ。
Lee la secuencia desde el otro extremo. ¿Qué inscripción ves?|Read the sequence from the other end. Which inscription do you see?|Llig la seqüència des de l’altre extrem. Quina inscripció veus?|Lis la suite en partant de l’autre extrémité. Quelle inscription vois-tu ?|反対側の端から順に読もう。どの並びになる？
Empieza por el último signo y retrocede de uno en uno.|Start at the last symbol and work backwards.|Comença per l’últim signe i retrocedix d’un en un.|Pars du dernier signe et remonte jusqu’au premier.|最後の記号から一つずつ戻ろう。
La suma de cada fila es la misma. ¿Qué número falta?|Every row has the same sum. Which number is missing?|La suma de cada fila és la mateixa. Quin nombre falta?|Chaque ligne a la même somme. Quel nombre manque ?|各行の合計は同じです。空欄に入る数は？
Suma la primera fila y resta los números conocidos de la segunda.|Add the first row, then subtract the known numbers in the second.|Suma la primera fila i resta els nombres coneguts de la segona.|Additionne la première ligne, puis soustrais les nombres connus de la deuxième.|最初の行の合計から、次の行の分かっている数を引こう。
Pista|Hint|Pista|Indice|ヒント
Prueba otra combinación.|Try another combination.|Prova una altra combinació.|Essaie une autre combinaison.|別の組み合わせを試そう。
Sello recuperado|Seal recovered|Segell recuperat|Sceau retrouvé|印章を手に入れた
`);
const puzzles=[
 ['El telar de símbolos','¿Qué símbolo continúa el patrón?','Encuentra el bloque más corto que se repite.'],
 ['La balanza del puerto','¿Cuánto pesa el rombo si ambos platos están equilibrados?','Resta los pesos conocidos y reparte lo que queda entre los rombos.'],
 ['La caja de música','¿Qué nota falta? Los intervalos se repiten.','Calcula la diferencia entre notas consecutivas.'],
 ['La brújula danzante','Gira un cuarto de vuelta en el sentido de las agujas del reloj por cada estrella. ¿Hacia dónde acabas mirando?','Sigue este círculo: ↑ → ↓ ←.'],
 ['El engranaje celeste','Cada rueda dentada gira al revés que la anterior. ¿Cómo gira la última?','Alterna los dos sentidos una vez por cada contacto.'],
 ['El espejo de la gruta','Lee la secuencia desde el otro extremo. ¿Qué inscripción ves?','Empieza por el último signo y retrocede de uno en uno.'],
 ['La cámara de los números','La suma de cada fila es la misma. ¿Qué número falta?','Suma la primera fila y resta los números conocidos de la segunda.']
];
function sealSet(){return new Set(state.seals.split(',').filter(Boolean))}
function puzzleBook(){
  modal('◇ '+translate('Colección de sellos'),translate('Acertijos del reino'));para(realms[state.region][0]);para(sealSet().size+' / 28');
  for(let n=0;n<4;n++){const id=state.region*4+n;btn((sealSet().has(String(id))?'✦ ':'◇ ')+translate(puzzles[(state.region+n)%7][0]),()=>riddle(id))}
}
function riddle(id){
  const r=Math.floor(id/4),n=id%4,k=(r+n)%7;
  const [name,question,hint]=puzzles[k];modal(translate('Acertijos del reino')+' · '+(n+1)+'/4',name);
  let visual,answer,options;
  const numOptions=(a,unit='')=>[a-1,a,a+1,a+2].map(x=>x+unit);
  if(k===0){const seq=['○◇','◇◇△','△○◇','○△△◇'][n];const full=seq.repeat(3);visual=full.slice(0,-1).split('').join('  ')+'  ?';answer=full.at(-1);options=['○','◇','△']}
  if(k===1){const a=3+r+n,b=2+n;visual='◇ + ◇ + '+b+' g  =  '+(2*a+b)+' g';answer=a+' g';options=numOptions(a,' g')}
  if(k===2){const a=r+1,b=n+2;const notes=[a,a+b,a+b+1,a+2*b+1,a+2*b+2];answer=String(notes.at(-1)+b);visual=notes.join('   ›   ')+'   ›   ?';options=numOptions(Number(answer))}
  if(k===3){const dirs=['↑','→','↓','←'],i=(r+n)%4,j=1+n;visual=dirs[i]+'    '+'✦ '.repeat(j);answer=dirs[(i+j)%4];options=dirs}
  if(k===4){const count=n+3;visual='↻  '+'⚙ '.repeat(count).trim()+'  ?';answer=count%2?'↻':'↺';options=['↻','↺']}
  if(k===5){const s=['○◇△','△◇✧○','✧○◇△','◇✧△○◇'][n];visual=s.split('').join('   ');answer=[...s].reverse().join('');options=[answer,s,s.slice(1)+s[0]]}
  if(k===6){const a=r+3,b=n+4,c=n+2;visual=[a,b,c].join('   +   ')+'\n'+[b+1,c,'?'].join('   +   ');answer=String(a-1);options=numOptions(a-1)}
  para(question);const puzzle=el('pre',visual,'inscription');$('body').append(puzzle);const msg=el('p','');msg.setAttribute('aria-live','polite');$('body').append(msg);
  options=options.slice((r+n)%options.length).concat(options.slice(0,(r+n)%options.length));
  for(const s of options)btn(s,()=>{if(s!==answer){msg.textContent=translate('Prueba otra combinación.');return}const seals=sealSet();seals.add(String(id));state.seals=[...seals].join(',');persist();chime();modal('✦ '+translate('Colección de sellos'),'Sello recuperado');para(translate(name)+' · '+seals.size+' / 28');btn('Volver',puzzleBook,true)});
  let hintsUsed=0;
  btn('Pista',()=>{hintsUsed++;msg.textContent=translate(hint)+' '+(k===4?'⚙₁ ↻  ⚙₂ ↺':'');
    if(hintsUsed>1){const wrong=[...$('actions').children].slice(0,-1).find(b=>!b.disabled&&b.textContent!==answer);if(wrong)wrong.disabled=true}
  });
}

