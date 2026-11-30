'use strict';
// Each case pairs a particle-level or quantitative observation with a reason.
// The existing workbook step numbers are retained so saves still resume correctly.
function matterCase(week){
  const level=Math.floor(week/9),family=week%9;
  const t=(s)=>txt(...s.split('|'));
  const cases=[
    {
      title:'La ficha del átomo|The atom card|La fitxa de l’àtom|La fiche de l’atome|原子の記録',
      examples:[['Na',11,23],['Mg',12,25],['Cl',17,37]],
      make:([symbol,z,a])=>[symbol+'   Z = '+z+'   A = '+a,a-z,'N = A − Z = '+a+' − '+z],
      question:'¿Cuántos neutrones contiene este núcleo?|How many neutrons are in this nucleus?|Quants neutrons conté este nucli?|Combien de neutrons contient ce noyau ?|この原子核の中性子は何個？',
      model:'Z cuenta protones. A cuenta protones y neutrones.|Z counts protons. A counts protons and neutrons.|Z compta protons. A compta protons i neutrons.|Z compte les protons. A compte les protons et les neutrons.|Zは陽子の数、Aは陽子と中性子の合計。',
      why:'Dos átomos tienen el mismo Z y distinto A. ¿Qué ha cambiado?|Two atoms have the same Z but different A. What changed?|Dos àtoms tenen el mateix Z i diferent A. Què ha canviat?|Deux atomes ont le même Z mais des A différents. Qu’est-ce qui a changé ?|Zが同じでAが違う二つの原子。何が違う？',
      answers:['El número de neutrones|The neutron count|El nombre de neutrons|Le nombre de neutrons|中性子の数','El elemento|The element|L’element|L’élément|元素の種類','La carga de cada protón|The charge of each proton|La càrrega de cada protó|La charge de chaque proton|陽子一個の電荷'],
      explain:'Son isótopos del mismo elemento. Cambia la masa del núcleo al cambiar sus neutrones.|They are isotopes of one element. Changing the neutron count changes the nuclear mass.|Són isòtops del mateix element. En canviar els neutrons, canvia la massa del nucli.|Ce sont des isotopes du même élément. Le nombre de neutrons modifie la masse du noyau.|同じ元素の同位体。中性子の数が違うので核の質量が異なる。'
    },
    {
      title:'El balance de carga|Charge balance|El balanç de càrrega|Le bilan de charge|電荷の収支',
      examples:[['Na⁺',11,1],['Cl⁻',17,-1],['Mg²⁺',12,2]],
      make:([s,z,q])=>[s+'   Z = '+z+'   q/e = '+q,z-q,'n(e⁻) = '+z+' − ('+q+')'],
      question:'¿Cuántos electrones tiene el ion?|How many electrons does the ion have?|Quants electrons té l’ió?|Combien d’électrons possède cet ion ?|このイオンの電子は何個？',
      model:'Cada protón aporta +1 y cada electrón −1 en unidades de carga elemental.|In elementary charge units each proton contributes +1 and each electron −1.|En unitats de càrrega elemental, cada protó aporta +1 i cada electró −1.|En charges élémentaires, chaque proton compte pour +1 et chaque électron pour −1.|電気素量を単位とすると陽子は+1、電子は−1。',
      why:'Un átomo neutro gana un electrón. ¿Qué se forma?|A neutral atom gains an electron. What forms?|Un àtom neutre guanya un electró. Què es forma?|Un atome neutre gagne un électron. Que se forme-t-il ?|中性の原子が電子を一個受け取ると？',
      answers:['Un ion negativo|A negative ion|Un ió negatiu|Un ion négatif|陰イオン','Un ion positivo|A positive ion|Un ió positiu|Un ion positif|陽イオン','Otro elemento|A different element|Un altre element|Un autre élément|別の元素'],
      explain:'La carga pasa de 0 a −1. El núcleo conserva sus protones y sigue siendo el mismo elemento.|The charge changes from 0 to −1 in elementary units. The proton count and the element stay the same.|La càrrega passa de 0 a −1. El nucli conserva els protons i l’element és el mateix.|La charge passe de 0 à −1 en unités élémentaires. Le noyau garde ses protons et l’élément reste le même.|電荷は電気素量単位で0から−1になる。陽子の数は変わらず同じ元素のまま。'
    },
    {
      title:'Leer una fórmula|Reading a formula|Llegir una fórmula|Lire une formule|化学式を読む',
      examples:[['3 H₂O','H',3,2],['4 CO₂','O',4,2],['2 NH₃','H',2,3]],
      make:([f,s,k,n])=>[f+'     '+s+' = ?',k*n,k+' × '+n],
      question:'Cuenta los átomos del elemento indicado en todo el conjunto.|Count the indicated atoms in the whole set.|Compta els àtoms de l’element indicat en tot el conjunt.|Compte les atomes de l’élément indiqué dans tout l’ensemble.|全体に含まれる指定元素の原子数は？',
      model:'El subíndice pertenece al elemento anterior. El coeficiente multiplica toda la fórmula.|A subscript belongs to the preceding element. A coefficient multiplies the whole formula.|El subíndex correspon a l’element anterior. El coeficient multiplica tota la fórmula.|L’indice porte sur l’élément précédent. Le coefficient multiplie toute la formule.|下付き数字は直前の元素に、係数は式全体にかかる。',
      why:'Al pasar de H₂O a 2 H₂O, ¿qué cambia?|What changes from H₂O to 2 H₂O?|En passar de H₂O a 2 H₂O, què canvia?|Que change le passage de H₂O à 2 H₂O ?|H₂Oを2 H₂Oとしたとき何が変わる？',
      answers:['El número de moléculas representadas|The number of molecules represented|El nombre de molècules representades|Le nombre de molécules représentées|表す分子の個数','La composición de cada molécula|The composition of each molecule|La composició de cada molècula|La composition de chaque molécule|各分子の組成','La identidad del oxígeno|The identity of oxygen|La identitat de l’oxigen|La nature de l’oxygène|酸素の種類'],
      explain:'El 2 delante cuenta dos moléculas de agua. Cada una conserva dos H y un O.|The leading 2 counts two water molecules. Each still has two H and one O.|El 2 inicial compta dos molècules d’aigua. Cadascuna conserva dos H i un O.|Le 2 devant la formule compte deux molécules d’eau, chacune avec deux H et un O.|先頭の2は水分子二個を表す。一個あたりH二個、O一個のまま。'
    },
    {
      title:'La masa de una molécula|Mass of a molecule|La massa d’una molècula|Masse d’une molécule|分子一個の質量',
      examples:[['H₂O','2 × 1 + 16',18],['CO₂','12 + 2 × 16',44],['NH₃','14 + 3 × 1',17]],
      make:([f,rule,m])=>[f+'    H: 1 u   C: 12 u   N: 14 u   O: 16 u',m,rule+' = '+m+' u'],
      question:'Con estas masas atómicas aproximadas, calcula la masa molecular en u.|Using the approximate atomic masses, find the molecular mass in u.|Amb estes masses atòmiques aproximades, calcula la massa molecular en u.|Avec ces masses atomiques approchées, calcule la masse moléculaire en u.|示した近似原子質量から分子質量をu単位で求めよう。',
      model:'Suma la masa de cada átomo de la fórmula.|Add the mass of every atom in the formula.|Suma la massa de cada àtom de la fórmula.|Additionne la masse de chaque atome de la formule.|化学式に含まれる各原子の質量を合計する。',
      why:'Unas moléculas de agua se congelan. ¿Qué ocurre con la fórmula de cada molécula?|Water freezes. What happens to each molecule’s formula?|L’aigua es congela. Què passa amb la fórmula de cada molècula?|L’eau gèle. Que devient la formule de chaque molécule ?|水が凍ると各分子の化学式はどうなる？',
      answers:['Sigue siendo H₂O|It remains H₂O|Continua sent H₂O|Elle reste H₂O|H₂Oのまま','Pasa a H₂|It becomes H₂|Passa a H₂|Elle devient H₂|H₂になる','Pasa a O₂|It becomes O₂|Passa a O₂|Elle devient O₂|O₂になる'],
      explain:'Al congelarse cambia la organización de las moléculas. El hielo sigue siendo agua.|Freezing changes the arrangement of the molecules. Ice is still water.|En congelar-se canvia la disposició de les molècules. El gel continua sent aigua.|La congélation modifie l’organisation des molécules. La glace reste de l’eau.|凍ると分子の配列が変わる。氷も水と同じ物質。'
    },
    {
      title:'Ajustar una ecuación|Balancing an equation|Ajustar una equació|Équilibrer une équation|反応式の係数',
      examples:[['2 H₂ + O₂ → □ H₂O',2,'4 H, 2 O'],['□ N₂ + 3 H₂ → 2 NH₃',1,'2 N, 6 H'],['4 Al + □ O₂ → 2 Al₂O₃',3,'4 Al, 6 O']],
      make:([eq,k,c])=>[eq,k,c],
      question:'¿Qué coeficiente falta en el recuadro?|Which coefficient belongs in the box?|Quin coeficient falta al requadre?|Quel coefficient manque dans la case ?|□に入る係数は？',
      model:'Cuenta por separado los átomos de cada elemento a ambos lados de la flecha.|Count each element’s atoms separately on both sides.|Compta per separat els àtoms de cada element als dos costats.|Compte séparément les atomes de chaque élément des deux côtés.|矢印の両側で元素ごとに原子の数を数える。',
      why:'¿Qué puedes modificar al ajustar una ecuación química?|What can you change when balancing a chemical equation?|Què pots modificar quan ajustes una equació química?|Que peux-tu modifier pour équilibrer une équation chimique ?|化学反応式を合わせるとき、変えてよいものは？',
      answers:['Los coeficientes|The coefficients|Els coeficients|Les coefficients|係数','Los subíndices|The subscripts|Els subíndexs|Les indices|下付き数字','Los símbolos de los elementos|The element symbols|Els símbols dels elements|Les symboles des éléments|元素記号'],
      explain:'Los átomos se reorganizan. Cambiar un subíndice alteraría la composición de una sustancia.|Atoms rearrange. Changing a subscript would change the composition of a substance.|Els àtoms es reorganitzen. Canviar un subíndex alteraria la composició d’una substància.|Les atomes se réorganisent. Modifier un indice changerait la composition d’une substance.|原子の組み合わせが変わる。下付き数字を変えると物質の組成が変わってしまう。'
    },
    {
      title:'La proporción de las masas|Mass proportions|La proporció de les masses|Les proportions en masse|質量の比',
      examples:[[2,16],[3,24],[5,40]],
      make:([h,o])=>['H : O = 1 : 8     H = '+h+' g     O = ? g',o,h+' × 8 = '+o+' g'],
      question:'En agua pura, usa la proporción aproximada dada para hallar la masa de oxígeno combinada con esa masa de hidrógeno.|Use the approximate mass ratio in pure water to find the oxygen mass combined with this hydrogen mass.|En aigua pura, usa la proporció aproximada per a trobar la massa d’oxigen combinada amb eixa massa d’hidrogen.|Utilise la proportion massique approchée de l’eau pure pour trouver la masse d’oxygène combinée à cette masse d’hydrogène.|純水の質量比の近似値から、示された水素と結び付いている酸素の質量を求めよう。',
      model:'La proporción dada compara masas, expresadas en la misma unidad.|The ratio compares masses in the same unit.|La proporció compara masses en la mateixa unitat.|Le rapport compare des masses exprimées dans la même unité.|示した比は同じ単位で表した質量の比。',
      why:'¿Cuál es la proporción de átomos H : O en el agua?|What is the H : O atom ratio in water?|Quina és la proporció d’àtoms H : O en l’aigua?|Quel est le rapport du nombre d’atomes H : O dans l’eau ?|水の中のHとOの原子数の比は？',
      answers:['2 : 1','1 : 8','1 : 2'],
      explain:'H₂O contiene dos átomos de H por cada O. El oxígeno tiene mayor masa atómica.|H₂O has two H atoms per O atom. Oxygen has a larger atomic mass.|H₂O té dos àtoms d’H per cada O. L’oxigen té més massa atòmica.|H₂O contient deux atomes H pour un O. L’oxygène a une masse atomique plus élevée.|H₂Oは酸素一個に対して水素二個。酸素原子の方が重い。'
    },
    {
      title:'Interpretar medidas|Interpreting measurements|Interpretar mesures|Interpréter des mesures|測定値を読む',
      examples:[[18,20,22],[26,28,30],[11,13,15]],
      make:(v)=>[v.join(' s     ')+' s',v[1],'('+v.join(' + ')+') / 3'],
      question:'Mides tres veces el mismo intervalo. Calcula la media en segundos.|You time the same interval three times. Find the mean in seconds.|Mesures tres vegades el mateix interval. Calcula la mitjana en segons.|Tu mesures trois fois le même intervalle. Calcule la moyenne en secondes.|同じ時間を三回測った。平均値を秒で求めよう。',
      model:'Suma las tres medidas y divide entre el número de medidas.|Add the measurements and divide by their number.|Suma les tres mesures i dividix pel nombre de mesures.|Additionne les mesures et divise par leur nombre.|測定値の和を測定回数で割る。',
      why:'Un cronómetro siempre suma 2 s de más. ¿Qué ocurre al repetir la medida?|A stopwatch always adds 2 extra seconds. What happens with repeated measurements?|Un cronòmetre sempre suma 2 s de més. Què passa quan repetixes la mesura?|Un chronomètre ajoute toujours 2 s. Que se passe-t-il si on répète la mesure ?|常に2秒余分に示す時計を使って測定を繰り返すと？',
      answers:['El sesgo persiste en la media|The bias remains in the mean|El biaix persistix en la mitjana|Le biais persiste dans la moyenne|平均値にも偏りが残る','La media elimina siempre el sesgo|Averaging always removes the bias|La mitjana sempre elimina el biaix|La moyenne élimine toujours le biais|平均すると必ず偏りが消える','El intervalo real aumenta|The actual interval increases|L’interval real augmenta|La durée réelle augmente|実際の時間が長くなる'],
      explain:'Repetir ayuda frente a variaciones aleatorias. Para corregir un desfase sistemático hay que contrastar el instrumento con una referencia.|Repeating helps with random variation. Check the instrument against a reference to correct a systematic offset.|Repetir ajuda davant de variacions aleatòries. Cal contrastar l’instrument amb una referència per a corregir el desfasament sistemàtic.|Répéter aide face aux variations aléatoires. Il faut comparer l’instrument à une référence pour corriger un écart systématique.|繰り返しは偶然のばらつきに役立つ。一定のずれは基準と比較して補正する。'
    },
    {
      title:'Contar con moles|Counting in moles|Comptar amb mols|Compter en moles|モルで数える',
      examples:[['H₂O',18,36],['CO₂',44,132],['NaCl',58.5,117]],
      make:([s,mass,sample])=>[s+'    m = '+sample+' g    M = '+mass+' g/mol',sample/mass,sample+' / '+mass+' = '+sample/mass+' mol'],
      question:'Calcula la cantidad de sustancia en mol con la masa molar aproximada de la ficha.|Use the approximate molar mass to find the amount of substance in mol.|Calcula la quantitat de substància en mol amb la massa molar aproximada de la fitxa.|Calcule la quantité de matière en mol avec la masse molaire approchée de la fiche.|示された近似モル質量を使って物質量をmolで求めよう。',
      model:'M es la masa de un mol. Divide la masa de la muestra entre M.|M is the mass per mole. Divide the sample mass by M.|M és la massa per mol. Dividix la massa de la mostra per M.|M est la masse par mole. Divise la masse de l’échantillon par M.|Mは1 molあたりの質量。試料の質量をMで割る。',
      why:'Un mol de H₂O y un mol de CO₂ contienen el mismo número de…|One mole of H₂O and one mole of CO₂ contain the same number of…|Un mol d’H₂O i un mol de CO₂ contenen el mateix nombre de…|Une mole de H₂O et une mole de CO₂ contiennent le même nombre de…|H₂O 1 molとCO₂ 1 molで等しいのは？',
      answers:['Moléculas|Molecules|Molècules|Molécules|分子数','Gramos|Grams|Grams|Grammes|質量（g）','Átomos de oxígeno|Oxygen atoms|Àtoms d’oxigen|Atomes d’oxygène|酸素原子数'],
      explain:'El mol cuenta entidades especificadas. Cada molécula de H₂O tiene un O; cada molécula de CO₂ tiene dos.|A mole counts specified entities. H₂O has one O atom per molecule and CO₂ has two.|El mol compta entitats especificades. Cada molècula d’H₂O té un O i cada molècula de CO₂ en té dos.|La mole compte des entités précisées. Une molécule de H₂O contient un O, une de CO₂ en contient deux.|モルは指定した粒子を数える単位。H₂O一分子にOは一個、CO₂一分子には二個。'
    },
    {
      title:'Agrupar elementos|Grouping elements|Agrupar elements|Classer les éléments|元素を分類する',
      examples:[['Li','2, 1',1],['Mg','2, 8, 2',2],['Cl','2, 8, 7',7]],
      make:([s,layers,last])=>[s+'    K, L, … : '+layers,last,layers+' → '+last],
      question:'El modelo muestra los electrones por capa, desde dentro hacia fuera. ¿Cuántos ocupan la última capa?|The model lists electrons per shell from the inside out. How many are in the outer shell?|El model mostra els electrons per capa, de dins cap a fora. Quants n’ocupen l’última?|Le modèle donne les électrons par couche, du centre vers l’extérieur. Combien occupent la dernière couche ?|内側から順に各殻の電子数を示した。最外殻電子はいくつ？',
      model:'Cada número indica una capa. Lee el último número para identificar los electrones externos.|Each number describes one shell. Read the last number to find the outer electrons.|Cada nombre indica una capa. Llig l’últim per a identificar els electrons externs.|Chaque nombre décrit une couche. Lis le dernier pour trouver les électrons externes.|各数字は各殻の電子数。最後の数字が最外殻の電子数。',
      why:'Li (2,1) y Na (2,8,1) están en el mismo grupo. ¿Qué comparten?|Li (2,1) and Na (2,8,1) are in the same group. What do they share?|Li (2,1) i Na (2,8,1) estan en el mateix grup. Què compartixen?|Li (2,1) et Na (2,8,1) sont dans le même groupe. Quel est leur point commun ?|同じ族のLi (2,1)とNa (2,8,1)に共通する点は？',
      answers:['Un electrón externo|One outer electron|Un electró extern|Un électron externe|最外殻電子が一個','El mismo número de capas|The same number of shells|El mateix nombre de capes|Le même nombre de couches|電子殻の数が同じ','El mismo número atómico|The same atomic number|El mateix nombre atòmic|Le même numéro atomique|原子番号が同じ'],
      explain:'En estos metales alcalinos la configuración externa semejante ayuda a explicar sus propiedades químicas parecidas.|These alkali metals have similar outer configurations, helping explain their similar chemical properties.|En estos metalls alcalins la configuració externa semblant ajuda a explicar les propietats químiques paregudes.|Chez ces métaux alcalins, la configuration externe semblable aide à expliquer leurs propriétés chimiques proches.|これらのアルカリ金属は最外殻の電子配置が似ているため化学的性質も似ている。'
    }
  ];
  const c=cases[family],[observed,answer,solution]=c.make(c.examples[level]);
  const unit=['','','','u','','g','s','mol',''][family];
  return {title:t(c.title),prompt:t(c.question),observed,answer:String(answer),unit,hint:t(c.model),why:t(c.model)+'\n'+solution,
    question:t(c.why),choices:c.answers.map(a=>a.includes('|')?t(a):a),explain:t(c.explain)};
}
function matterReason(week,title,finish){
  const c=matterCase(week);modal(title,c.title);para(c.question);
  const feedback=el('p','');feedback.setAttribute('aria-live','polite');$('body').append(feedback);
  const correct=week%3;
  for(let i=0;i<3;i++)btn(c.choices[(i-correct+3)%3],()=>{
    if(i!==correct){feedback.textContent=c.hint;return}
    feedback.textContent=c.explain;$('actions').replaceChildren();btn(txt('Continuar','Continue','Continua','Continuer','次へ'),finish,true);
  });
}

