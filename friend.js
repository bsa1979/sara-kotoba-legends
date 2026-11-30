'use strict';
(() => {
  const tr=routeT;
  const invite=()=>tr('Invitar a un amigo|Invite a friend|Convida un amic|Inviter un ami|友だちを招待');
  const shareLabel=()=>tr('Compartir invitación|Share invitation|Compartix la invitació|Partager l’invitation|招待を送る');
  const resultLabel=()=>tr('Compartir mi resultado|Share my result|Compartix el meu resultat|Partager mon résultat|結果を送る');
  const startLabel=()=>tr('Jugar mi turno|Play my turn|Juga el meu torn|Jouer mon tour|挑戦する');
  const next=()=>tr('Continuar|Continue|Continua|Continuer|次へ');
  const cache={},prefix='kotoba.duo.1.';
  function read(k){try{return localStorage.getItem(prefix+k)??cache[k]}catch{return cache[k]}}
  function write(k,v){cache[k]=v;try{localStorage.setItem(prefix+k,v)}catch{}}
  function get(id,role){
    try{const data=JSON.parse(read(id+role));if(Array.isArray(data.picks)&&data.picks.length<=5&&data.picks.every(p=>Number.isInteger(p)&&p>=0&&p<3))return data}catch{}
    return {picks:[]};
  }
  function put(id,role,data){write(id+role,JSON.stringify(data))}
  function questions(id){
    let seed=parseInt(id,16)>>>0;
    function roll(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)}
    function options(label,prompt,answer,wrong,why){
      const choices=[answer,...wrong];let correct=0;
      for(let j=2;j>0;j--){const k=roll(j+1);[choices[k],choices[j]]=[choices[j],choices[k]];if(correct===j)correct=k;else if(correct===k)correct=j}
      return {label,prompt,choices,correct,why};
    }
    const subjects=subjectNames(),w=roll(27),group=lessons27.slice(w*3,w*3+3),word=group[roll(3)];
    const c=matterCase(roll(27)),logic=fieldCard(roll(27),roll(3),true);
    const letterWeek=roll(27),letter=fieldLetters[letterWeek],frag=sentenceFocus[letterWeek][0],part=frag.at(-1);
    const num=(card,index)=>{const a=Number(card.answer),delta=1+roll(3);
      return options(subjects[index],card.prompt+'\n'+card.observed,String(a)+(card.unit?' '+card.unit:''),[a+delta,a+2*delta].map(v=>String(v)+(card.unit?' '+card.unit:'')),card.why)};
    return [
      options(subjects[0],word.word+' · '+word.romaji,txt(...word.gloss),group.filter(e=>e!==word).map(e=>txt(...e.gloss)),word.word+' · '+txt(...word.gloss)),
      num(c,1),num(logic,2),
      options(subjects[0],letter.sentence.replace(frag,frag.slice(0,-1)+'〔　〕'),part,['に','で','を','は'].filter(v=>v!==part).slice(0,2),letter.gloss[4]+' · '+txt(...particleNotes[sentenceFocus[letterWeek][1]].split('|'))),
      options(subjects[1],c.question,c.choices[0],c.choices.slice(1),c.explain)
    ];
  }
  function score(id,data){return questions(id).reduce((sum,q,i)=>sum+Number(data.picks[i]===q.correct),0)}
  function link(id,result){
    const url=new URL('./aventura.html',location.href);url.hash='duo1='+id+(result===undefined?'':'.'+result);return url.href;
  }
  async function share(url,title){
    if(navigator.share){try{await navigator.share({title:'Sara Kotoba Legends',text:title,url});return}catch(e){if(e.name==='AbortError')return}}
    modal('Sara Kotoba Legends',title);
    const field=document.createElement('input');field.type='url';field.readOnly=true;field.value=url;field.setAttribute('aria-label',title);$('body').append(field);field.select();
    const a=el('a','WhatsApp');a.href='https://wa.me/?text='+encodeURIComponent(title+' '+url);a.target='_blank';a.rel='noopener noreferrer';$('body').append(a);
    const msg=el('p','');msg.setAttribute('aria-live','polite');$('body').append(msg);
    btn(tr('Copiar enlace|Copy link|Copia l’enllaç|Copier le lien|リンクをコピー'),async()=>{try{await navigator.clipboard.writeText(url);msg.textContent='✓'}catch{field.focus();field.select()}});
  }
  function menu(id,role){
    const data=get(id,role);modal('Sara Kotoba Legends',invite());
    para(tr('Cinco pruebas iguales para los dos. Cada uno juega a su ritmo. Al terminar, compartid el resultado por el mismo chat.|Five identical challenges for both players. Play at your own pace, then share your result in the same chat.|Cinc proves iguals per als dos. Jugueu al vostre ritme i compartiu el resultat pel mateix xat.|Cinq épreuves identiques pour les deux joueurs. Jouez à votre rythme puis partagez le résultat dans la même discussion.|二人に同じ五問が出ます。それぞれのペースで解き、同じチャットに結果を送りましょう。'));
    if(data.picks.length===5){para(tr('Tus aciertos|Your score|Els teus encerts|Ton score|あなたの正解数')+' · '+score(id,data)+' / 5');btn(resultLabel(),()=>share(link(id,score(id,data)),resultLabel()),true)}
    else btn(startLabel()+' · '+(data.picks.length+1)+' / 5',()=>play(id,role),true);
    if(Number.isInteger(data.peer))para(tr('Aciertos de tu amigo|Friend’s score|Encerts del teu amic|Score de ton ami|友だちの正解数')+' · '+data.peer+' / 5');
    if(role==='host'){
      btn(shareLabel(),()=>share(link(id),shareLabel()));
      if(data.picks.length===5)btn(tr('Crear otro reto|Create another challenge|Crea un altre repte|Créer un autre défi|別の挑戦を作る'),()=>host(true));
    }
  }
  function play(id,role){
    const data=get(id,role),i=data.picks.length;if(i>=5){menu(id,role);return}
    const q=questions(id)[i];modal((i+1)+' / 5',q.label);para(q.prompt);
    q.choices.forEach((v,p)=>btn(v,()=>{
      const current=get(id,role);if(current.picks.length!==i){menu(id,role);return}
      current.picks.push(p);put(id,role,current);$('actions').replaceChildren();para((p===q.correct?'✓ ':'↳ ')+q.why);
      btn(next(),()=>play(id,role),true);
    }));
  }
  function host(fresh=false){
    let id=read('latest');if(fresh||!/^[a-f0-9]{8}$/.test(id||'')){id=crypto.getRandomValues(new Uint32Array(1))[0].toString(16).padStart(8,'0');write('latest',id);put(id,'host',{picks:[]})}
    menu(id,'host');
  }
  function incoming(){
    const m=/^#duo1=([a-f0-9]{8})(?:\.([0-5]))?$/.exec(location.hash);if(!m)return;
    const [,id,peer]=m,role=read(id+'host')?'host':'guest';
    if(peer!==undefined){const data=get(id,role);data.peer=Number(peer);put(id,role,data)}
    menu(id,role);
  }
  const journal=$('journal').onclick;$('journal').onclick=()=>{journal();btn(invite(),()=>host())};
  const button=el('button',invite(),'saga-entry');$('mission').append(button);button.onclick=()=>host();
  new MutationObserver(()=>{button.textContent=invite()}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  window.addEventListener('hashchange',incoming);window.addEventListener('DOMContentLoaded',incoming);
})();
