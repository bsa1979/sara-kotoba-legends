'use strict';
// A field card has a task, observations, a response, and an explanation.
// Three passes revisit each model: work forwards, solve backwards, then transfer.
function fieldCard(week,round,logic){
  const level=Math.floor(week/9),family=week%9,n=week+round+2;
  const variant=(level+round)%3, a=2+(n*3)%7, b=2+(n*5+round)%6;
  const tr=(...s)=>s[languageColumns.indexOf(state.lang)]||s[0];
  const result=(title,prompt,observed,answer,why,unit='')=>({title,prompt,observed,answer:String(answer),why,unit});
  const unknown=tr('¿Qué valor falta?','Find the missing value.','Quin valor falta?','Quelle valeur manque ?','空欄の値は？');
  if(!logic){
    const records=[
      [tr('Expresar una longitud','Expressing a length','Expressar una longitud','Exprimer une longueur','長さの単位換算'),['cm','mm'],10],
      [tr('Llenar la cantimplora','Filling a flask','Omplir la cantimplora','Remplir la gourde','水筒の容量'),['L','mL'],1000],
      [tr('La masa de la carga','Cargo mass','La massa de la càrrega','La masse du chargement','荷物の質量'),['kg','g'],1000]
    ];
    if(family===0){
      const [title,[u,v],factor]=records[(round+level)%3], value=a+(variant===2?.5:0);
      return result(title,unknown,variant===1?value*factor+' '+v+' = ? '+u:value+' '+u+' = ? '+v,variant===1?value:value*factor,'1 '+u+' = '+factor+' '+v,variant===1?u:v);
    }
    const names=[
      null,tr('Densidad de un mineral','Mineral density','Densitat d’un mineral','Masse volumique d’un minéral','鉱物の密度'),
      tr('El ritmo de la barca','The ferry crossing','El ritme de la barca','La traversée en barque','舟の速さ'),
      tr('El contrapeso','The counterweight','El contrapés','Le contrepoids','おもりの重さ'),
      tr('La grúa del puerto','The harbour crane','La grua del port','La grue du port','港のクレーン'),
      tr('El circuito del farol','The lantern circuit','El circuit del fanal','Le circuit de la lanterne','灯籠の回路'),
      tr('La disolución salina','The salt solution','La dissolució salina','La solution saline','食塩水の濃度'),
      tr('La cápsula cerrada','The sealed capsule','La càpsula tancada','La capsule fermée','密閉容器'),
      tr('El reloj del cielo','The sky clock','El rellotge del cel','L’horloge du ciel','天体時計')
    ];
    // Each tuple gives the measured magnitudes, numerical relationship and units.
    const models=[
      null,['m','ρ','V','g','g/cm³','cm³','m = ρ × V',a,b*5],
      ['d','v','t','m','m/s','s','d = v × t',a,b*10],
      ['P','m','g','N','kg','N/kg','P = m × g',a,10],
      ['ΔE','P','h','J','N','m','ΔE = P × h',a*10,b],
      ['U','R','I','V','Ω','A','U = R × I',a*2,b],
      ['m','c','V','g','g/L','L','m = c × V',a,b],
      ['mₜ','m₁','m₂','g','g','g','mₜ = m₁ + m₂',a*10,b*5],
      ['t','T','N','s','s','','t = T × N',a,b]
    ];
    const legend=[
      '',tr('m: masa · ρ: densidad · V: volumen','m: mass · ρ: density · V: volume','m: massa · ρ: densitat · V: volum','m : masse · ρ : masse volumique · V : volume','m：質量・ρ：密度・V：体積'),
      tr('Movimiento uniforme. d: distancia · v: rapidez · t: tiempo','Uniform motion. d: distance · v: speed · t: time','Moviment uniforme. d: distància · v: rapidesa · t: temps','Mouvement uniforme. d : distance · v : vitesse · t : durée','等速運動。d：距離・v：速さ・t：時間'),
      tr('P: peso · m: masa · g: intensidad del campo gravitatorio','P: weight · m: mass · g: gravitational field strength','P: pes · m: massa · g: intensitat del camp gravitatori','P : poids · m : masse · g : intensité de la pesanteur','P：重力の大きさ・m：質量・g：重力場の強さ'),
      tr('ΔE: energía potencial ganada · P: peso · h: altura ganada','ΔE: potential energy gained · P: weight · h: height gained','ΔE: energia potencial guanyada · P: pes · h: altura guanyada','ΔE : gain d’énergie potentielle · P : poids · h : hauteur gagnée','ΔE：位置エネルギーの増加・P：重力の大きさ・h：上がった高さ'),
      tr('Resistencia óhmica. U: tensión · R: resistencia · I: corriente','Ohmic resistor. U: voltage · R: resistance · I: current','Resistència òhmica. U: tensió · R: resistència · I: corrent','Conducteur ohmique. U : tension · R : résistance · I : intensité','オームの法則。U：電圧・R：抵抗・I：電流'),
      tr('m: masa de sal · c: concentración en masa · V: volumen de disolución','m: salt mass · c: mass concentration · V: solution volume','m: massa de sal · c: concentració en massa · V: volum de dissolució','m : masse de sel · c : concentration massique · V : volume de solution','m：塩の質量・c：質量濃度・V：溶液の体積'),
      tr('mₜ: masa total del contenido · m₁ y m₂: masas de sus dos componentes','mₜ: total content mass · m₁ and m₂: masses of its two components','mₜ: massa total del contingut · m₁ i m₂: masses dels dos components','mₜ : masse totale du contenu · m₁ et m₂ : masses des deux composants','mₜ：内容物の総質量・m₁とm₂：各成分の質量'),
      tr('t: tiempo total · T: duración de un ciclo · N: ciclos completos','t: total time · T: time per cycle · N: complete cycles','t: temps total · T: duració d’un cicle · N: cicles complets','t : durée totale · T : période · N : cycles entiers','t：合計時間・T：周期・N：周期の回数')
    ];
    const [z,x,y,uz,ux,uy,formula,vx,vy]=models[family],sum=family===7,vz=sum?vx+vy:vx*vy;
    const values=[vz,vx,vy],units=[uz,ux,uy],labels=[z,x,y];
    const observed=labels.map((l,i)=>l+' = '+(i===variant?'?':values[i])+' '+units[i]).join('   ');
    const arithmetic=variant===0?vx+(sum?' + ':' × ')+vy:vz+(sum?' − ':' ÷ ')+(variant===1?vy:vx);
    return result(names[family],legend[family],observed,values[variant],formula+'\n'+arithmetic+' = '+values[variant]+' '+units[variant],units[variant]);
  }
  const cipher=tr('El taller de enigmas','The puzzle workshop','El taller d’enigmes','L’atelier des énigmes','謎解き工房');
  const row=tr('Descubre la regla y completa la serie.','Find the rule and complete the sequence.','Descobrix la regla i completa la sèrie.','Trouve la règle et complète la suite.','規則を見つけて続きを答えよう。');
  if(family===0){const seq=[a,a+b,a+2*b,a+3*b];return result(cipher,row,seq.join(' → ')+' → ?',a+4*b,'+'+b)}
  if(family===1){const total=a*3+b;return result(cipher,unknown,'◇ + ◇ + ◇ + '+b+' = '+total+'\n◇ = ?',a,'('+total+' − '+b+') ÷ 3 = '+a)}
  if(family===2){const ds=['↑','→','↓','←'],turns=1+(n%7),start=a%4;return result(cipher,tr('Gira 90° por estrella, en sentido horario. Escribe la posición final (1–4).','Turn clockwise 90° per star. Enter the final position (1–4).','Gira 90° en sentit horari per estrela. Escriu la posició final (1–4).','Tourne de 90° vers la droite par étoile. Donne la position finale (1–4).','星一つにつき時計回りに90度回ろう。最後の位置を1～4で答えて。'), '1↑  2→  3↓  4←\n'+ds[start]+'   '+'✦'.repeat(turns),(start+turns)%4+1,Array.from({length:turns+1},(_,i)=>ds[(start+i)%4]).join(' · '))}
  if(family===3){const digits=[a,b,1+(n%8)];return result(cipher,tr('Lee el código desde la derecha.','Read the code from right to left.','Llig el codi des de la dreta.','Lis le code de droite à gauche.','右から左へ番号を読もう。'),digits.join('  '),digits.reverse().join(''),digits.join(' ← '))}
  if(family===4){const x=2+level,coeff=1+(round%3);return result(cipher,row,[a,a+x,a+x+coeff,a+2*x+coeff,a+2*x+2*coeff].join(' · ')+' · ?',a+3*x+2*coeff,'+'+x+' / +'+coeff)}
  if(family===5){const height=b+2,width=a+1;return result(cipher,tr('Cuenta las casillas del borde, contando cada esquina una sola vez.','Count the border squares, counting each corner once.','Compta les caselles de la vora sense repetir els cantons.','Compte les cases du bord sans compter deux fois les coins.','角を二度数えず、外周のマスを数えよう。'),Array.from({length:height},(_,i)=>i&&i<height-1?'■'+'□'.repeat(width-2)+'■':'■'.repeat(width)).join('\n'),2*(width+height)-4,'2 × '+width+' + 2 × ('+height+' − 2)')}
  if(family===6){const p=a+1,q=b+1;const gcd=(x,y)=>y?gcd(y,x%y):x;let t=p*q/gcd(p,q);return result(cipher,tr('Dos faroles destellan juntos en 0. ¿En qué segundo volverán a coincidir?','Two lanterns flash together at 0. When will they next coincide?','Dos fanals fan llum junts en 0. En quin segon tornaran a coincidir?','Deux lanternes brillent ensemble à 0. À quelle seconde se retrouveront-elles ?','二つの灯籠が0秒に光った。次に同時に光るのは何秒後？'),'A: '+p+' s   B: '+q+' s',t,p+' × '+(t/p)+' = '+q+' × '+(t/q),'s')}
  if(family===7){const s=a+b+3;return result(cipher,tr('Las filas tienen la misma suma.','Both rows have the same sum.','Les files tenen la mateixa suma.','Les lignes ont la même somme.','各行の合計は同じです。'),a+'   '+b+'   3\n2   '+a+'   ?',b+1,s+' − 2 − '+a)}
  const arrows='→'.repeat(a)+'  '+'←'.repeat(b);return result(cipher,tr('Empieza en la casilla 10. Cada flecha mueve una casilla. ¿Dónde terminas?','Start on square 10. Each arrow moves one square. Where do you finish?','Comença en la casella 10. Cada fletxa mou una casella. On acabes?','Pars de la case 10. Chaque flèche avance ou recule d’une case. Où arrives-tu ?','10から始めて矢印一つにつき1マス動こう。最後の数は？'),arrows,10+a-b,'10 + '+a+' − '+b);
}

