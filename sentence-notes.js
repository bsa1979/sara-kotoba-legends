'use strict';
// A fragment anchors each particle to its own occurrence, including in sentences
// where the same kana also occurs inside a word.
const sentenceFocus=[
 ['あめが','subject'],['えきで','place'],['くもが','subject'],['こえが','subject'],['そらは','topic'],
 ['ちずを','object'],['てがみを','object'],['にわに','location'],['はなを','object'],['ふねに','board'],
 ['みずを','object'],['めがねは','topic'],['ゆきが','subject'],['くるまで','means'],['ほんを','object'],
 ['ウールの','material'],['カメラで','means'],['ケーキを','object'],['サラダを','object'],['ソファに','seat'],
 ['タオルを','object'],['山が','subject'],['月が','subject'],['石を','object'],['つくえの','relation'],
 ['手を','object'],['山道を','route']
];
const particleNotes={
 subject:'が marca el sujeto: aquello que se ve, se oye o realiza la acción en esta frase.|が marks the subject: what is seen, heard or does the action in this sentence.|が marca el subjecte: allò que es veu, se sent o fa l’acció en esta frase.|が marque le sujet : ce qui est vu, entendu ou fait l’action dans cette phrase.|が はこの文の主語を示します。',
 place:'で indica el lugar donde ocurre la acción de encontrarse.|で marks the place where the meeting happens.|で indica el lloc on es produïx la trobada.|で indique le lieu où se déroule la rencontre.|で は会うという動作の場所を表します。',
 topic:'は presenta el tema de la frase. Cuando funciona como partícula, se pronuncia «wa».|は introduces the topic. As a particle it is pronounced “wa”.|は presenta el tema de la frase. Com a partícula es pronuncia «wa».|は introduit le thème. Comme particule, il se prononce « wa ».|は は話題を示します。助詞の「は」は「わ」と読みます。',
 object:'を señala el objeto de la acción. Se escribe を y normalmente se pronuncia «o».|を marks the object of the action. It is written を and normally pronounced “o”.|を indica l’objecte de l’acció. S’escriu を i normalment es pronuncia «o».|を marque le complément d’objet direct. Il s’écrit を et se prononce généralement « o ».|を は動作の対象を表します。「を」と書いて、ふつう「お」と読みます。',
 location:'Con います, に indica dónde se encuentra una persona o un animal.|With います, に marks where a person or an animal is located.|Amb います, に indica on es troba una persona o un animal.|Avec います, に indique où se trouve une personne ou un animal.|います と一緒に使う に は、人や動物がいる場所を表します。',
 board:'En ふねにのります, に señala el vehículo al que subes.|In ふねにのります, に marks the vehicle you board.|En ふねにのります, に indica el vehicle al qual puges.|Dans ふねにのります, に indique le véhicule dans lequel on monte.|船に乗ります の に は乗り物を示します。',
 means:'で señala el medio o instrumento que se utiliza.|で marks the means or instrument used.|で indica el mitjà o l’instrument que s’utilitza.|で marque le moyen ou l’instrument utilisé.|で は使う手段や道具を示します。',
 material:'の relaciona el material con la prenda: ウールのコート significa «abrigo de lana».|の links the material to the garment: ウールのコート means “wool coat”.|の relaciona el material amb la peça: ウールのコート significa «abric de llana».|の relie la matière au vêtement : ウールのコート signifie « manteau en laine ».|ウールのコート の の は素材と衣服を結び付けます。',
 seat:'に señala el lugar en el que te sientas.|に marks the place where you sit down.|に indica el lloc on t’asseus.|に indique l’endroit où l’on s’assoit.|ソファに座ります の に は腰を下ろす場所を示します。',
 relation:'の une el mueble con la posición 上: つくえの上 significa «encima del escritorio».|の links the desk to 上: つくえの上 means “on top of the desk”.|の unix el moble amb la posició 上: つくえの上 vol dir «damunt de l’escriptori».|の relie le bureau à 上 : つくえの上 signifie « sur le bureau ».|机の上 の の は机と位置を結び付けます。',
 route:'Con あるきます, を marca el camino que se recorre. Aquí 山道を significa «por el sendero de montaña».|With あるきます, を marks the route travelled. Here 山道を means “along the mountain path”.|Amb あるきます, を marca el camí que es recorre. Ací 山道を vol dir «pel sender de muntanya».|Avec あるきます, を indique le chemin parcouru. Ici 山道を signifie « le long du sentier de montagne ».|山道を歩きます の を は通る道を示します。'
};
function particlePractice(w,next){
 const letter=fieldLetters[w],[fragment,role]=sentenceFocus[w],answer=fragment.at(-1);
 modal(weekName(w),txt('Reconstruye la frase','Rebuild the sentence','Reconstruïx la frase','Reconstruis la phrase','文を組み立てよう'));
 para(letter.sentence.replace(fragment,fragment.slice(0,-1)+'〔　〕'),'jp');
 para(state.lang==='ja'?'聞いた文の助詞を選ぼう。':txt(...letter.gloss));audioButton(letter.sentence);
 const choices=[...new Set([answer,'に','で','を','は','が'])].slice(0,3),fb=el('p','');
 fb.setAttribute('aria-live','polite');$('body').append(fb);
 const offset=w%3;for(const choice of choices.slice(offset).concat(choices.slice(0,offset)))btn(choice,()=>{
   fb.textContent=txt(...particleNotes[role].split('|'));if(choice!==answer)return;
   $('actions').replaceChildren();audioButton(letter.sentence);btn(txt('Continuar','Continue','Continua','Continuer','次へ'),next,true);
 });
}

