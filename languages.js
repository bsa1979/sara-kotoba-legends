'use strict';
const languageNames={es:'Español',ja:'日本語',en:'English',val:'Valencià',fr:'Français'};
const languageColumns=['es','en','val','fr','ja'];
const lexicon=new Map();
function vocabulary(rows){
  for(const row of rows.trim().split('\n')){const cells=row.split('|');if(cells.length!==5)throw Error('Fila de traducción incompleta: '+cells[0]);lexicon.set(cells[0],cells)}
}
vocabulary(`
Aldea de los Faroles|Lantern Village|Poble dels Fanals|Village des Lanternes|灯籠の里
Bosque de los Abedules|Birchwood|Bosc dels Bedolls|Bois des Bouleaux|白樺の森
Puerto de las Mareas|Tidewater Harbour|Port de les Marees|Port des Marées|潮の港
Teatro del Cisne|Swan Theatre|Teatre del Cigne|Théâtre du Cygne|白鳥劇場
Observatorio Boreal|Northern Observatory|Observatori Boreal|Observatoire boréal|北天の観測所
Gruta de los Ecos|Echo Cavern|Gruta dels Ecos|Grotte des Échos|こだまの洞窟
Palacio de la Aurora|Aurora Palace|Palau de l’Aurora|Palais de l’Aurore|オーロラ宮殿
EL DESPERTAR DE LOS SIETE REINOS|THE AWAKENING OF THE SEVEN REALMS|EL DESPERTAR DELS SET REGNES|L’ÉVEIL DES SEPT ROYAUMES|七王国の目覚め
CARTA DEL REINO DEL ALBA|A LETTER FROM THE DAWN REALM|CARTA DEL REGNE DE L’ALBA|LETTRE DU ROYAUME DE L’AUBE|暁の国からの手紙
Feliz cumpleaños, Sara|Happy birthday, Sara|Per molts anys, Sara|Joyeux anniversaire, Sara|サラ、お誕生日おめでとう
El último farol del valle se ha apagado. En el papel aún late una palabra. Hoy, tú puedes darle voz.|The valley’s last lantern has gone dark. A word still stirs in its paper shade. Today, you can give it a voice.|L’últim fanal de la vall s’ha apagat. Al paper encara batega una paraula. Hui, tu li pots donar veu.|La dernière lanterne de la vallée s’est éteinte. Un mot palpite encore dans son abat-jour de papier. Aujourd’hui, tu peux lui donner une voix.|谷の最後の灯籠が消えた。和紙の中では、まだ一つの言葉が息づいている。さあ、君の声で呼び覚まそう。
Entrar en la aldea|Enter the village|Entra al poble|Entrer dans le village|里に入る
Diario|Journal|Diari|Journal|冒険日誌
Inventario|Inventory|Inventari|Inventaire|持ち物
Personajes|Characters|Personatges|Personnages|仲間
Habilidades|Skills|Habilitats|Aptitudes|スキル
Ajustes|Settings|Ajustos|Réglages|設定
Idioma|Language|Idioma|Langue|言語
Música de fondo|Background music|Música de fons|Musique de fond|BGM
Sonido de campanillas|Chime sounds|So de campanetes|Son des carillons|鈴の効果音
Ajustes de viaje|Journey settings|Ajustos del viatge|Réglages du voyage|旅の設定
PERSONALIZACIÓN|CUSTOMISATION|PERSONALITZACIÓ|PERSONNALISATION|カスタマイズ
Nombre en la dedicatoria de la aventura|Name in the story dedication|Nom en la dedicatòria de l’aventura|Prénom dans la dédicace de l’aventure|物語の贈り名
Dedicatoria de cumpleaños|Birthday dedication|Dedicatòria d’aniversari|Dédicace d’anniversaire|誕生日のメッセージ
Atuendo|Outfit|Vestit|Tenue|衣装
Atuendos|Outfits|Vestits|Tenues|衣装一覧
Ciruela|Plum|Pruna|Prune|梅紫
Jade|Jade|Jade|Jade|翡翠
Azafrán|Saffron|Safrà|Safran|サフラン
Guardar ajustes|Save settings|Guarda els ajustos|Enregistrer|設定を保存
El saludo del guardián|The keeper’s greeting|La salutació del guardià|Le salut du gardien|番人へのあいさつ
Camina hacia el este y habla con Nao, bajo el primer arco.|Head east and speak to Nao beneath the first gate.|Ves cap a l’est i parla amb Nao davall del primer arc.|Va vers l’est et parle à Nao sous le premier portail.|東へ進み、最初の鳥居の下にいるナオに話しかけよう。
Lleva la chispa al farol del segundo arco, al este.|Carry the spark to the lantern at the second gate to the east.|Porta l’espurna al fanal del segon arc, a l’est.|Porte l’étincelle à la lanterne du deuxième portail, à l’est.|火種を東の二つ目の鳥居の灯籠へ運ぼう。
El farol vuelve a brillar. Puedes repasar con Nao.|The lantern shines again. Visit Nao to practise.|El fanal torna a brillar. Pots repassar amb Nao.|La lanterne brille à nouveau. Tu peux réviser avec Nao.|灯籠に明かりが戻った。ナオと復習しよう。
Hablar · E|Talk · E|Parla · E|Parler · E|話す · E
Farol · E|Lantern · E|Fanal · E|Lanterne · E|灯籠 · E
Interactuar · E|Interact · E|Interactua · E|Interagir · E|調べる · E
REINO|REALM|REGNE|ROYAUME|王国
◇ MISIÓN DE HISTORIA|◇ STORY QUEST|◇ MISSIÓ DE LA HISTÒRIA|◇ QUÊTE PRINCIPALE|◇ 物語任務
✦ HISTORIA COMPLETADA|✦ STORY COMPLETE|✦ HISTÒRIA COMPLETADA|✦ HISTOIRE TERMINÉE|✦ 物語クリア
Guardado en este navegador|Saved in this browser|Partida guardada en este navegador|Partie enregistrée dans ce navigateur|このブラウザーに保存しました
Progreso local|Local save|Progrés local|Sauvegarde locale|ローカルセーブ
Partida en memoria|In-memory session|Partida en memòria|Partie en mémoire|一時セーブ
Partida en memoria · guardado inaccesible|Session only · saving unavailable|Partida en memòria · no es pot guardar|Partie en mémoire · sauvegarde indisponible|一時セーブのみ・保存できません
NAO · GUARDIÁN DEL UMBRAL|NAO · GATEKEEPER|NAO · GUARDIÀ DEL LLINDAR|NAO · GARDIEN DU SEUIL|門番のナオ
Un primer encuentro|A first meeting|Una primera trobada|Une première rencontre|初めての出会い
Una palabra en el papel|A word on paper|Una paraula al paper|Un mot sur le papier|紙に宿る言葉
«Ahora sí puedo presentarme. Soy Nao, el que guarda los faroles. ¿Y tú?»|“Now I can introduce myself. I’m Nao, keeper of the lanterns. And you?”|«Ara sí que em puc presentar. Soc Nao, el guardià dels fanals. I tu?»|« Maintenant, je peux me présenter. Je suis Nao, le gardien des lanternes. Et toi ? »|「やっと名乗れるね。私は灯籠の番人、ナオだよ。君の名前は？」
«Llevo tanto tiempo cuidando este arco que he olvidado cómo suena una visita. Prueba a saludarme».|“I’ve watched over this gate for so long that I’ve forgotten the sound of a visitor’s voice. Say hello to me.”|«Fa tant de temps que cuide este arc que he oblidat com sona la veu d’una visita. Prova de saludar-me.»|« Je veille sur ce portail depuis si longtemps que j’ai oublié le son de la voix d’un visiteur. Essaie de me saluer. »|「長いことこの門を守ってきたせいで、お客さんの声を忘れてしまったよ。ひとこと、あいさつしてくれるかい？」
Hola, durante el día|Hello, during the day|Hola, durant el dia|Bonjour, dans la journée|昼間のあいさつ
Encantada de conocerte, en un primer encuentro|Pleased to meet you, when meeting for the first time|Encantada de conéixer-te, en una primera trobada|Enchantée de faire ta connaissance, lors d’une première rencontre|初対面のときのあいさつ
La última は de este saludo se lee «wa».|The final は in this greeting is pronounced “wa”.|La は final d’esta salutació es pronuncia «wa».|Le dernier は de cette salutation se prononce « wa ».|このあいさつの最後の「は」は「わ」と読みます。
Responder a Nao|Reply to Nao|Respon a Nao|Répondre à Nao|ナオに答える
CONVERSACIÓN|CONVERSATION|CONVERSA|DIALOGUE|会話
Tu voz en el valle|Your voice in the valley|La teua veu a la vall|Ta voix dans la vallée|谷に響く君の声
El sol sigue alto. ¿Qué saludo le devolverías a Nao?|The sun is still high. How would you greet Nao?|El sol encara està alt. Com saludaries Nao?|Le soleil est encore haut. Comment saluerais-tu Nao ?|太陽はまだ高い。ナオにどうあいさつする？
Nao te dice su nombre. Es la primera vez que os veis. ¿Cómo empiezas tu presentación?|Nao tells you his name. You’ve never met before. How do you begin introducing yourself?|Nao et diu el seu nom. És la primera vegada que vos veieu. Com et presentes?|Nao te dit son nom. C’est votre première rencontre. Comment te présentes-tu ?|ナオが名乗った。会うのは今日が初めて。自己紹介をどう始める？
こんばんは se usa al caer la tarde o por la noche.|Use こんばんは in the evening or at night.|こんばんは s’usa a poqueta nit o de nit.|こんばんは s’emploie en soirée ou la nuit.|「こんばんは」は夕方から夜にかけて使います。
おはようございます se usa por la mañana.|Use おはようございます in the morning.|おはようございます s’usa de matí.|おはようございます s’emploie le matin.|「おはようございます」は朝に使います。
こんにちは sirve para saludar de día. Busca la expresión propia de un primer encuentro.|こんにちは is a daytime greeting. Look for the expression for a first meeting.|こんにちは servix per a saludar de dia. Busca l’expressió pròpia d’una primera trobada.|こんにちは permet de saluer dans la journée. Cherche l’expression réservée à une première rencontre.|「こんにちは」は昼間のあいさつ。初対面で使う表現を探そう。
La chispa del saludo|The greeting spark|L’espurna de la salutació|L’étincelle du salut|あいさつの火種
Has recordado las dos expresiones.|You remembered both expressions.|Has recordat les dos expressions.|Tu t’es souvenue des deux expressions.|二つの表現を思い出せたね。
Llévala al gran farol bajo el segundo arco, al este.|Take it to the great lantern under the second gate to the east.|Porta-la al gran fanal davall del segon arc, a l’est.|Porte-la à la grande lanterne sous le deuxième portail, à l’est.|東の二つ目の鳥居の下にある大きな灯籠へ運ぼう。
Volver al sendero|Return to the path|Torna al sender|Revenir au sentier|道に戻る
PRÓLOGO COMPLETADO|PROLOGUE COMPLETE|PRÒLEG COMPLETAT|PROLOGUE TERMINÉ|序章クリア
El valle recuerda|The valley remembers|La vall recorda|La vallée se souvient|谷が思い出す
La chispa atraviesa el papel. Una luz dorada tiñe el arco y las polillas regresan después de siete inviernos. Desde su puesto, Nao te saluda. Esta vez entiendes sus palabras.|The spark passes through the paper. Golden light bathes the gate, and moths return after seven winters. Nao greets you from his post. This time you understand him.|L’espurna travessa el paper. Una llum daurada banya l’arc i les arnes tornen després de set hiverns. Des del seu lloc, Nao et saluda. Esta vegada entens les seues paraules.|L’étincelle traverse le papier. Une lumière dorée baigne le portail et les papillons de nuit reviennent après sept hivers. De son poste, Nao te salue. Cette fois, tu comprends ses paroles.|火種が和紙を照らした。鳥居が金色に染まり、七度の冬を越えて蛾が舞い戻る。持ち場からナオが呼びかけた。今度は、その言葉が分かる。
Has conseguido el Cristal del Alba y 30 puntos de experiencia.|You earned the Dawn Crystal and 30 experience points.|Has aconseguit el Cristall de l’Alba i 30 punts d’experiència.|Tu as obtenu le Cristal de l’aube et 30 points d’expérience.|暁の結晶と経験値30を獲得した。
SANTUARIO|SHRINE|SANTUARI|SANCTUAIRE|聖域
El farol del alba|The dawn lantern|El fanal de l’alba|La lanterne de l’aube|暁の灯籠
En su luz se dibuja el primer reino.|The first realm appears in its light.|En la seua llum es dibuixa el primer regne.|Le premier royaume se dessine dans sa lumière.|その光に最初の王国が浮かぶ。
El papel está frío. Quizá el guardián del primer arco conozca su secreto.|The paper is cold. Perhaps the keeper at the first gate knows its secret.|El paper està fred. Potser el guardià del primer arc en coneix el secret.|Le papier est froid. Le gardien du premier portail connaît peut-être son secret.|和紙は冷たい。最初の鳥居の番人なら秘密を知っているかもしれない。
Abrir el atlas|Open the atlas|Obri l’atles|Ouvrir l’atlas|地図帳を開く
Seguir explorando|Keep exploring|Continua explorant|Continuer l’exploration|探索を続ける
CUADERNO DE VIAJE|TRAVEL JOURNAL|QUADERN DE VIATGE|CARNET DE VOYAGE|旅の手帳
Cerrar diario|Close journal|Tanca el diari|Fermer le journal|日誌を閉じる
Bolsa de viaje vacía|Empty travel bag|Bossa de viatge buida|Sac de voyage vide|空の旅かばん
Chispa del saludo|Greeting spark|Espurna de la salutació|Étincelle du salut|あいさつの火種
Cristal del Alba|Dawn Crystal|Cristall de l’Alba|Cristal de l’aube|暁の結晶
EQUIPO|EQUIPMENT|EQUIPAMENT|ÉQUIPEMENT|装備
Tu bolsa de viaje está vacía.|Your travel bag is empty.|La teua bossa de viatge està buida.|Ton sac de voyage est vide.|旅かばんは空です。
Chispa del saludo · Nao te la ha confiado para despertar el farol.|Greeting spark · Nao entrusted it to you to awaken the lantern.|Espurna de la salutació · Nao te l’ha confiada per a despertar el fanal.|Étincelle du salut · Nao te l’a confiée pour réveiller la lanterne.|あいさつの火種 · 灯籠を目覚めさせるため、ナオが託してくれた。
Cristal del Alba · Tu primer cristal mágico.|Dawn Crystal · Your first magic crystal.|Cristall de l’Alba · El teu primer cristall màgic.|Cristal de l’aube · Ton premier cristal magique.|暁の結晶 · 初めて手にした魔法の結晶。
Volver|Back|Torna|Retour|戻る
`);
