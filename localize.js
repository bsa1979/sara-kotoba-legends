vocabulary(`
Caminar a la izquierda|Walk left|Camina a l’esquerra|Marcher vers la gauche|左へ歩く
Caminar a la derecha|Walk right|Camina a la dreta|Marcher vers la droite|右へ歩く
Menú de aventura|Adventure menu|Menú d’aventura|Menu d’aventure|冒険メニュー
Abrir atlas de los siete reinos|Open the seven-realm atlas|Obri l’atles dels set regnes|Ouvrir l’atlas des sept royaumes|七王国の地図帳を開く
Activar a Vodyanitsa|Switch to Vodyanitsa|Canvia a Vodyanitsa|Incarner Vodyanitsa|ヴォジャニツァに交代
Activar a Odette|Switch to Odette|Canvia a Odette|Incarner Odette|オデットに交代
Usar habilidad elemental|Use elemental skill|Usa l’habilitat elemental|Utiliser l’aptitude élémentaire|元素スキルを使う
Progreso de historia|Story progress|Progrés de la història|Progression de l’histoire|物語の進み具合
Cerrar|Close|Tanca|Fermer|閉じる
Farol|Lantern|Fanal|Lanterne|灯籠
✦ Farol encendido|✦ Lantern lit|✦ Fanal encés|✦ Lanterne allumée|✦ 灯籠がともった
El eco|The echo|L’eco|L’écho|こだま
Escribe piano en japonés o rōmaji|Write piano in Japanese or rōmaji|Escriu piano en japonés o rōmaji|Écris piano en japonais ou en rōmaji|ピアノをカタカナかローマ字で書こう
Sendero de la aldea. Camina con las flechas, A y D, o toca un destino.|Village path. Walk with the arrow keys or A and D, or tap a destination.|Sender del poble. Camina amb les fletxes, A i D, o toca una destinació.|Sentier du village. Utilise les flèches, A et D, ou touche ta destination.|里の道。矢印キーかA・Dキーで歩くか、行き先をタップしてください。
No se han podido cargar las ilustraciones. Vuelve a abrir la carpeta completa.|The illustrations could not load. Reopen the game with all its files.|No s’han pogut carregar les il·lustracions. Torna a obrir el joc amb tots els fitxers.|Impossible de charger les illustrations. Rouvre le jeu avec tous ses fichiers.|イラストを読み込めません。すべてのファイルをそろえて開き直してください。
«{0}… ¡El papel recuerda tu nombre!» Una chispa tibia se posa en tu mano.|“{0}… The paper remembers your name!” A warm spark settles in your hand.|«{0}… El paper recorda el teu nom!» Una espurna tèbia se’t posa a la mà.|« {0}… Le papier se souvient de ton prénom ! » Une étincelle tiède se pose sur ta main.|「{0}……紙が君の名前を覚えていたよ！」温かな火の粉が手のひらに舞い降りた。
Vodyanitsa sostiene la última nota mientras Odette traza un círculo en la nieve. Una a una se iluminan las ventanas de los siete reinos. Bajo la aurora, Nao despliega una carta: «Feliz cumpleaños, {0}».|Vodyanitsa holds the final note as Odette traces a circle in the snow. One by one, windows light up across the seven realms. Beneath the aurora, Nao unfolds a letter: “Happy birthday, {0}.”|Vodyanitsa sosté l’última nota mentre Odette traça un cercle en la neu. Una a una s’il·luminen les finestres dels set regnes. Davall de l’aurora, Nao desplega una carta: «Per molts anys, {0}».|Vodyanitsa tient la dernière note tandis qu’Odette trace un cercle dans la neige. Une à une, les fenêtres des sept royaumes s’illuminent. Sous l’aurore, Nao déplie une lettre : « Joyeux anniversaire, {0}. »|ヴォジャニツァが最後の音を響かせ、オデットは雪に円を描く。七つの王国の窓に次々と明かりがともる。オーロラの下、ナオが手紙を広げた。「{0}、お誕生日おめでとう。」
Diario de {0}|{0}’s journal|Diari de {0}|Journal de {0}|{0}の冒険日誌
DIARIO DE {0}|JOURNAL · {0}|DIARI DE {0}|JOURNAL DE {0}|{0}の冒険日誌
Compañeras de {0}|{0}’s companions|Companyes de {0}|Compagnes de {0}|{0}の仲間
Abre el atlas y viaja a {0}.|Open the atlas and travel to {0}.|Obri l’atles i viatja a {0}.|Ouvre l’atlas et rends-toi à ta prochaine destination : {0}.|地図帳を開いて「{0}」へ向かおう。
Busca a {0} en el sendero.|Find {0} on the path.|Busca {0} al sender.|Retrouve {0} sur le sentier.|道で「{0}」を探そう。
Cambiar a {0}|Switch to {0}|Canvia a {0}|Incarner {0}|{0}に交代
Elige el signo para «{0}».|Choose the inscription for “{0}”.|Tria el signe per a «{0}».|Choisis l’inscription qui correspond à « {0} ».|「{0}」に合う文字を選ぼう。
Busca {0}. Puedes volver a intentarlo.|Look for {0}. You can try again.|Busca {0}. Pots tornar-ho a intentar.|Cherche {0}. Tu peux réessayer.|{0}を探して、もう一度挑戦しよう。
Has conseguido {0} y 30 EXP.|You earned {0} and 30 EXP.|Has aconseguit {0} i 30 EXP.|Tu as obtenu « {0} » et 30 EXP.|「{0}」と経験値30を獲得した。
{0} pasos al objetivo|{0} steps to the objective|{0} passos fins a l’objectiu|{0} pas jusqu’à l’objectif|目的地まで{0}歩
REINO {0}|REALM {0}|REGNE {0}|ROYAUME {0}|王国 {0}
`);
const patterns=[...lexicon.keys()].filter(k=>k.includes('{0}')).map(k=>{
 const [a,b]=k.split('{0}');return {k,a,b};
});
function translate(source){
  const lang=languageColumns.indexOf(state.lang);if(lang<=0||!source)return source;
  const s=source.trim();if(s!==source)return source.replace(s,translate(s));
  const exact=lexicon.get(s);if(exact)return exact[lang];
  for(const {k,a,b} of patterns)if(s.startsWith(a)&&s.endsWith(b)&&s.length>a.length+b.length){
    const value=s.slice(a.length,b?s.length-b.length:undefined);
    const isName=k.startsWith('Diario de')||k.startsWith('DIARIO DE')||k.startsWith('Compañeras')||k.startsWith('«')||k.startsWith('Vodyanitsa sostiene');
    return lexicon.get(k)[lang].replace('{0}',isName?value:translate(value));
  }
  if(s.includes(' · '))return s.split(' · ').map(translate).join(' · ');
  if(s.endsWith('.')&&lexicon.has(s.slice(0,-1)))return translate(s.slice(0,-1))+(state.lang==='ja'?'。':'.');
  if(s.startsWith('← ')||s.endsWith(' →'))return s.startsWith('← ')?'← '+translate(s.slice(2)):translate(s.slice(0,-2))+' →';
  if(s.startsWith('✧ '))return '✧ '+translate(s.slice(2));
  if(s==='20,4 mm'||s==='0,33 g/cm³'||s==='0,33 m/s')return ['en','ja'].includes(state.lang)?s.replace(',','.'):s;
  return s;
}
function applyLanguage(root){
  if(state.lang==='es')return;
  function textNode(n){if(n.parentElement?.closest('script,style,textarea')||!n.data.trim())return;
    if(n.parentElement?.id==='dedication'&&state.dedication!==defaults.dedication)return;
    n.data=translate(n.data);
  }
  if(root.nodeType===3){textNode(root);return}
  if(root.nodeType!==1||root.matches('script,style'))return;
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);while(walker.nextNode())textNode(walker.currentNode);
  for(const e of [root,...root.querySelectorAll('[title],[aria-label],[placeholder]')])for(const a of ['title','aria-label','placeholder'])if(e.hasAttribute(a))e.setAttribute(a,translate(e.getAttribute(a)));
}
function startLocale(){
  document.documentElement.lang=state.lang==='val'?'ca-valencia':state.lang;
  applyLanguage(document.body);
  if(state.lang!=='es')new MutationObserver(records=>{for(const r of records){for(const node of r.addedNodes)applyLanguage(node)}}).observe(document.body,{childList:true,subtree:true});
}

