'use strict';
// A weekly message uses the vocabulary in context. The first field indexes the missing word.
const fieldLetters=`
0|あめがふっています。|Está lloviendo.|It is raining.|Està plovent.|Il pleut.|雨が降っています。
0|えきでともだちにあいます。|Me encuentro con un amigo en la estación.|I’m meeting a friend at the station.|Em trobe amb un amic a l’estació.|Je retrouve un ami à la gare.|駅で友達に会います。
1|しろいくもがみえます。|Veo una nube blanca.|I can see a white cloud.|Veig un núvol blanc.|Je vois un nuage blanc.|白い雲が見えます。
0|こえがきこえます。|Oigo una voz.|I can hear a voice.|Sent una veu.|J’entends une voix.|声が聞こえます。
2|そらはあおいです。|El cielo es azul.|The sky is blue.|El cel és blau.|Le ciel est bleu.|空は青いです。
1|ちずをみせてください。|Enséñame el mapa, por favor.|Please show me the map.|Ensenya’m el mapa, per favor.|Montre-moi la carte, s’il te plaît.|地図を見せてください。
0|てがみをかきます。|Escribo una carta.|I write a letter.|Escric una carta.|J’écris une lettre.|手紙を書きます。
2|ねこがにわにいます。|Hay un gato en el jardín.|There is a cat in the garden.|Hi ha un gat al jardí.|Il y a un chat dans le jardin.|猫が庭にいます。
1|はなをみつけました。|He encontrado una flor.|I found a flower.|He trobat una flor.|J’ai trouvé une fleur.|花を見つけました。
0|ふねにのります。|Subo a un barco.|I board a boat.|Puge a un vaixell.|Je monte dans un bateau.|船に乗ります。
1|みずをください。|Agua, por favor.|Water, please.|Aigua, per favor.|De l’eau, s’il vous plaît.|水をください。
0|めがねはどこですか。|¿Dónde están las gafas?|Where are the glasses?|On estan les ulleres?|Où sont les lunettes ?|眼鏡はどこですか。
0|ゆきがふっています。|Está nevando.|It is snowing.|Està nevant.|Il neige.|雪が降っています。
1|くるまでいきます。|Voy en coche.|I’m going by car.|Vaig en cotxe.|J’y vais en voiture.|車で行きます。
2|ほんをよみます。|Leo un libro.|I read a book.|Llig un llibre.|Je lis un livre.|本を読みます。
2|ウールのコートはあたたかいです。|El abrigo de lana es cálido.|The wool coat is warm.|L’abric de llana és calent.|Le manteau en laine tient chaud.|ウールのコートは暖かいです。
2|カメラでしゃしんをとります。|Hago una foto con la cámara.|I take a photo with the camera.|Faig una foto amb la càmera.|Je prends une photo avec l’appareil.|カメラで写真を撮ります。
2|ケーキをたべましょう。|Vamos a comer pastel.|Let’s have some cake.|Mengem pastís.|Mangeons du gâteau.|ケーキを食べましょう。
1|サラダをつくります。|Preparo una ensalada.|I make a salad.|Prepare una ensalada.|Je prépare une salade.|サラダを作ります。
2|ソファにすわります。|Me siento en el sofá.|I sit on the sofa.|M’assec al sofà.|Je m’assois sur le canapé.|ソファに座ります。
0|タオルをかしてください。|Préstame una toalla, por favor.|Please lend me a towel.|Deixa’m una tovallola, per favor.|Prête-moi une serviette, s’il te plaît.|タオルを貸してください。
0|山がみえます。|Se ve la montaña.|The mountain is visible.|Es veu la muntanya.|On voit la montagne.|山が見えます。
1|月がきれいです。|La luna está preciosa.|The moon is beautiful.|La lluna està preciosa.|La lune est magnifique.|月がきれいです。
2|石をひろいました。|He recogido una piedra.|I picked up a stone.|He arreplegat una pedra.|J’ai ramassé une pierre.|石を拾いました。
0|つくえの上にあります。|Está encima del escritorio.|It is on the desk.|Està damunt de l’escriptori.|C’est sur le bureau.|机の上にあります。
2|手をあらいましょう。|Vamos a lavarnos las manos.|Let’s wash our hands.|Rentem-nos les mans.|Lavons-nous les mains.|手を洗いましょう。
1|山道をあるきます。|Camino por un sendero de montaña.|I walk along a mountain path.|Camine per un sender de muntanya.|Je marche sur un sentier de montagne.|山道を歩きます。
`.trim().split('\n').map(line=>{const [key,sentence,...gloss]=line.split('|');return {key:Number(key),sentence,gloss}});

