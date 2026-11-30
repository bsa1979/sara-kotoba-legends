'use strict';
function txt(...s){return s[languageColumns.indexOf(state.lang)]||s[0]}
const academyName=()=>txt('Cuaderno de los siete reinos','Seven realms workbook','Quadern dels set regnes','Carnet des sept royaumes','七王国の学習帳');
const subjectNames=()=>[translate('Japonés'),translate('Física y Química'),txt('Ingenio','Logic','Enginy','Logique','謎解き')];
const weekName=w=>txt('Semana','Week','Setmana','Semaine','週')+' '+(w+1);
const cap=id=>[10,7,6][id%3];
function validAcademy(data){
  if(!data||!Number.isInteger(data.last)||data.last<0||data.last>80||!Array.isArray(data.records)||data.records.length!==81)return false;
  if(data.review!==undefined&&(!Array.isArray(data.review)||data.review.length>81||!data.review.every(i=>Number.isInteger(i)&&i>=0&&i<81)))return false;
  return data.records.every((v,i)=>Array.isArray(v)&&v.length===2&&Number.isInteger(v[0])&&v[0]>=0&&v[0]<=cap(i)&&Number.isInteger(v[1])&&v[1]>=0&&v[1]<=30);
}
function getAcademy(){
  try{const saved=JSON.parse(state.academy);if(validAcademy(saved))return saved}catch{}
  return {last:0,records:Array.from({length:81},()=>[0,0])};
}
const workbook=getAcademy();
workbook.review??=[];
function noteReview(index){if(!workbook.review.includes(index)){workbook.review.push(index);saveBook()}}
function practiceReview(){
  const index=workbook.review[0];if(index===undefined){openWorkbook();return}
  const e=lessons27[index];modal(academyName(),txt('Repaso personal','Personal review','Repàs personal','Révision personnelle','復習帳'));
  para(e.reading+' · '+txt(...e.gloss));const host=el('div',''),fb=el('p','');$('body').append(host,fb);
  let guided=false;
  const pad=writingPad(host,e,0,false,fb,()=>{},()=>{
    if(!guided)workbook.review.shift();else workbook.review.push(workbook.review.shift());
    saveBook();modal(academyName(),e.word);para(e.romaji+' · '+txt(...e.gloss));audioButton(e.word);
    btn(academyName(),()=>openWorkbook(),true);if(workbook.review.length)btn(txt('Otro repaso','Another review','Un altre repàs','Autre révision','次の復習'),practiceReview);
  });audioButton(e.word);btn(txt('Mostrar guía','Show guide','Mostra la guia','Afficher le guide','手本を表示'),()=>{guided=true;pad.showGuide()});
}
function saveBook(){state.academy=JSON.stringify(workbook);persist()}
const spoken=new Audio();spoken.preload='none';
function listen(word,slow=false){
  if(!wordVoices[word])return;spoken.pause();spoken.src='assets/voices/'+wordVoices[word];spoken.playbackRate=slow?.78:1;
  spoken.play().catch(()=>{});
}
function audioButton(word){if(wordVoices[word])btn('▷ '+txt('Escuchar','Listen','Escolta','Écouter','聞く'),()=>listen(word))}
panel.addEventListener('close',()=>spoken.pause());
function doneCount(){return workbook.records.filter((row,i)=>row[0]===cap(i)).length}
function openWorkbook(w=Math.floor(workbook.last/3)){
  modal(academyName(),weekName(w)+' · '+translate(realms[w%7][0]));para(doneCount()+' / 81');
  btn(sagaTitle(),()=>sagaBook(Math.min(w,state.sagaWeek)),true);
  const select=document.createElement('select');select.setAttribute('aria-label',weekName(w));
  for(let i=0;i<27;i++)select.add(new Option(weekName(i)+' · '+lessons27.slice(i*3,i*3+3).map(v=>v.glyph).join(' '),i));
  select.value=w;select.onchange=()=>openWorkbook(Number(select.value));$('body').append(select);
  para(txt('Elige una expedición. Puedes repartir las tres a lo largo de la semana.','Choose an expedition. Spread the three across the week.','Tria una expedició. Pots repartir les tres al llarg de la setmana.','Choisis une expédition. Tu peux répartir les trois sur la semaine.','一週間に三つの課題を、自分のペースで進めよう。'));
  subjectNames().forEach((label,s)=>{
    const id=w*3+s,step=workbook.records[id][0];
    const topic=s===0?lessons27.slice(w*3,w*3+3).map(e=>e.glyph).join('  '):fieldCard(w,0,s===2).title;
    btn((step===cap(id)?'✦ ':'')+label+' · '+topic+' ('+step+'/'+cap(id)+')',()=>openSession(id));
  });
  btn(routeT('Aventuras del reino|Realm adventures|Aventures del regne|Aventures du royaume|王国の冒険'),()=>routeMap(w%7));
  if(workbook.review.length)btn(txt('Mi repaso','My review','El meu repàs','Mes révisions','復習帳')+' · '+workbook.review.length,practiceReview);
  const credit=el('a',txt('Créditos de trazos y voz','Writing and voice credits','Crèdits dels traços i la veu','Crédits des tracés et de la voix','筆順・音声のクレジット'));
  credit.href='writing-credits.txt';credit.target='_blank';credit.rel='noopener';credit.className='academy-credit';$('body').append(credit);
}
function openSession(id,repeatStep=null,fromMission=false){
  if(!fromMission&&repeatStep===null&&workbook.records[id][0]===0&&!routeHas('routeLoot',id)){routeBrief(id);return}
  workbook.last=id;saveBook();
  const w=Math.floor(id/3),subject=id%3,record=workbook.records[id],repeat=record[0]===cap(id);
  const step=repeat?(repeatStep??0):record[0];
  const next=()=>{
    if(!repeat){record[0]=step+1;record[1]=0;saveBook()}
    if(step+1<cap(id)){openSession(id,step+1);return}
    chime();modal(weekName(w),'✦ '+subjectNames()[subject]);para(doneCount()+' / 81');
    if(subject===0)for(const e of lessons27.slice(w*3,w*3+3))para(e.word+' · '+e.romaji+' · '+txt(...e.gloss));
    else para(txt('Explica en voz alta qué regla te ha servido y prueba un ejemplo propio.','Explain the rule aloud and try an example of your own.','Explica en veu alta quina regla has usat i prova un exemple propi.','Explique la règle à voix haute et essaie ton propre exemple.','使った規則を声に出して説明し、自分で例を作ろう。'));
    btn(academyName(),()=>openWorkbook(w),true);
  };
  const top=weekName(w)+' · '+(step+1)+' / '+cap(id);
  if(subject===0){
    const group=lessons27.slice(w*3,w*3+3),e=group[step%3];
    if(step<6){
      const guided=step<3;
      modal(top,guided?txt('Taller de caligrafía','Writing studio','Taller de cal·ligrafia','Atelier de calligraphie','書き方教室'):txt('Escribe de memoria','Write from memory','Escriu de memòria','Écris de mémoire','思い出して書こう'));
      const box=el('div','','study-grid'),side=el('div',''),inkArea=el('div','');box.append(inkArea,side);$('body').append(box);
      const script=w<15?'ひらがな':w<21?'カタカナ':'漢字';
      side.append(el('strong',script+' · '+e.reading));
      if(guided){side.append(el('p',e.word+' · '+e.romaji));if(e.word!==e.glyph)side.append(el('p',txt('Traza solo','Write only','Traça només','Trace seulement','練習する文字')+' '+e.glyph))}
      side.append(el('p',txt(...e.gloss)));
      side.append(el('p',guided?txt('Sigue la marca cobriza. Levanta el dedo al terminar cada trazo.','Follow the copper mark. Lift your finger after each stroke.','Seguix la marca de coure. Alça el dit després de cada traç.','Suis le repère cuivré. Lève le doigt après chaque trait.','銅色の印から書き、一画ずつ指を離そう。'):txt('Recuerda el signo de esta lección. Si lo necesitas, vuelve a mostrar la guía.','Recall the character from this lesson. Show the guide again if you need it.','Recorda el signe de la lliçó. Si cal, torna a mostrar la guia.','Retrouve le caractère de la leçon. Réaffiche le guide si besoin.','この課の文字を思い出して書こう。必要なら手本を表示しよう。')));
      const feedback=el('p','');feedback.setAttribute('aria-live','polite');side.append(feedback);
      const pad=writingPad(inkArea,e,repeat?0:record[1],guided,feedback,index=>{if(!repeat){record[1]=index;saveBook()}},next,()=>noteReview(w*3+step%3));
      audioButton(e.word);if(!guided)btn(txt('Mostrar guía','Show guide','Mostra la guia','Afficher le guide','手本を表示'),()=>{noteReview(w*3+step%3);pad.showGuide()});
      btn(txt('Borrar','Clear','Esborra','Effacer','書き直す'),pad.restart);return;
    }
    if(step===9){
      const letter=fieldLetters[w],term=group[letter.key].word;
      modal(top,txt('Una carta del reino','A letter from the realm','Una carta del regne','Une lettre du royaume','王国からの手紙'));
      para(letter.sentence.replace(term,'〔　〕'),'jp');para(state.lang==='ja'?'音声を聞いて、空欄に入る言葉を選ぼう。':txt(...letter.gloss));audioButton(letter.sentence);
      const feedback=el('p','');$('body').append(feedback);
      for(const entry of group)btn(entry.word,()=>{if(entry.word!==term){noteReview(w*3+letter.key);feedback.textContent=txt(...entry.gloss);return}
        feedback.textContent=letter.gloss[4];para(txt(...particleNotes[sentenceFocus[w][1]].split('|')));$('actions').replaceChildren();audioButton(letter.sentence);btn(txt('Practicar la partícula','Practise the particle','Practica la partícula','Travailler la particule','助詞の練習'),()=>particlePractice(w,next));btn(txt('Continuar','Continue','Continua','Continuer','次へ'),next,true)});
      return;
    }
    // Retrieve an earlier week's word after a gap; the first week revisits its own three.
    const lag=[0,1,4][step-6],start=Math.max(0,w-lag)*3,entry=lessons27[start+step%3];
    modal(top,txt('El eco de la palabra','Word echoes','L’eco de la paraula','L’écho du mot','言葉のこだま'));
    para(txt('Escucha la palabra y elige su significado.','Listen to the word and choose its meaning.','Escolta la paraula i tria el significat.','Écoute le mot et choisis son sens.','言葉を聞いて、意味を選ぼう。'));
    audioButton(entry.word);
    const feedback=el('p','');$('body').append(feedback);
    const choices=lessons27.slice(start,start+3);
    for(const v of choices.slice((w+step)%3).concat(choices.slice(0,(w+step)%3)))btn(txt(...v.gloss),()=>{
      if(v!==entry){noteReview(start+step%3);feedback.textContent=entry.word+' · '+entry.romaji;return}
      $('actions').replaceChildren();feedback.textContent=entry.word+' · '+entry.romaji+' · '+txt(...entry.gloss);btn(txt('Continuar','Continue','Continua','Continuer','次へ'),next,true);
    });btn(txt('Ver transcripción','Show transcript','Mostra la transcripció','Afficher la transcription','文字を表示'),()=>{feedback.textContent=entry.word+' · '+entry.romaji});return;
  }
  if(subject===1&&step===4){matterReason(w,top,next);return}
  if(subject===1&&step===6){investigateModel(w,top,next);return}
  if(subject===1&&step===5){
    const item=science[w%science.length];modal(top,translate(item[0]));para(translate(item[1]));
    const fb=el('p','');$('body').append(fb);item[2].forEach((option,i)=>btn(translate(option),()=>{
      fb.textContent=translate(item[4]);if(i===item[3]){$('actions').replaceChildren();btn(txt('Continuar','Continue','Continua','Continuer','次へ'),next,true)}
    }));return;
  }
  const task=subject===1&&step===3?matterCase(w):fieldCard(w,step,subject===2);modal(top,task.title);para(task.prompt);
  const obs=el('pre',task.observed,'inscription study-observed');$('body').append(obs);
  const input=document.createElement('input');input.type='text';input.inputMode='decimal';input.maxLength=14;
  const label=el('label',txt('Resultado','Result','Resultat','Résultat','答え')+(task.unit?' ('+task.unit+')':''));label.append(input);$('body').append(label);
  const response=el('p','');response.setAttribute('aria-live','polite');$('body').append(response);
  let answered=false;
  function check(){
    if(answered)return;const value=input.value.normalize('NFKC').trim().replace(',','.');
    if(!/^-?\d+(?:\.\d+)?$/.test(value)||Number(value)!==Number(task.answer)){response.textContent=txt('Revisa los datos y vuelve a intentarlo.','Check the data and try again.','Revisa les dades i torna-ho a provar.','Vérifie les données et réessaie.','数値を確認し、もう一度挑戦しよう。');return}
    answered=true;input.disabled=true;response.textContent='✓ '+task.why;$('actions').replaceChildren();btn(txt('Continuar','Continue','Continua','Continuer','次へ'),next,true);
  }
  btn(txt('Comprobar','Check','Comprova','Vérifier','確認'),check,true);input.onkeydown=e=>{if(e.key==='Enter')check()};
  btn(translate('Pista'),()=>{response.textContent=task.hint||task.why.split('\n')[0]});
}
const journeyJournal=$('journal').onclick;
$('journal').onclick=()=>{journeyJournal();const link=btn(academyName(),()=>openWorkbook(),true);$('actions').prepend(link)};

