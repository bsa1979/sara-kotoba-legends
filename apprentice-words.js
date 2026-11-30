'use strict';
// A glyph, its reading in this example, a spoken word and its meanings.
const lessons27=`
あ a あめ ame lluvia|rain|pluja|pluie|雨
い i いぬ inu perro|dog|gos|chien|犬
う u うみ umi mar|sea|mar|mer|海
え e えき eki estación|station|estació|gare|駅
お o おと oto sonido|sound|so|son|音
か ka かさ kasa paraguas|umbrella|paraigua|parapluie|傘
き ki きた kita norte|north|nord|nord|北
く ku くも kumo nube|cloud|núvol|nuage|雲
け ke けむり kemuri humo|smoke|fum|fumée|煙
こ ko こえ koe voz|voice|veu|voix|声
さ sa さかな sakana pez o pescado|fish|peix|poisson|魚
し shi しろ shiro el color blanco|the colour white|el color blanc|la couleur blanche|白
す su すな suna arena|sand|arena|sable|砂
せ se せかい sekai mundo|world|món|monde|世界
そ so そら sora cielo|sky|cel|ciel|空
た ta たね tane semilla|seed|llavor|graine|種
ち chi ちず chizu mapa|map|mapa|carte|地図
つ tsu つき tsuki luna|moon|lluna|lune|月
て te てがみ tegami carta|letter|carta|lettre|手紙
と to とり tori ave|bird|ocell|oiseau|鳥
な na なつ natsu verano|summer|estiu|été|夏
に ni にわ niwa jardín|garden|jardí|jardin|庭
ぬ nu ぬの nuno tela|cloth|tela|tissu|布
ね ne ねこ neko gato|cat|gat|chat|猫
の no のはら nohara pradera|meadow|prat|prairie|野原
は ha はな hana flor|flower|flor|fleur|花
ひ hi ひる hiru mediodía o periodo diurno|midday or daytime|migdia o temps de dia|midi ou journée|昼
ふ fu ふね fune barco|boat|vaixell|bateau|船
へ he へや heya habitación|room|habitació|chambre|部屋
ほ ho ほし hoshi estrella|star|estrela|étoile|星
ま ma まど mado ventana|window|finestra|fenêtre|窓
み mi みず mizu agua|water|aigua|eau|水
む mu むし mushi insecto|insect|insecte|insecte|虫
め me めがね megane gafas|glasses|ulleres|lunettes|眼鏡
も mo もり mori bosque|forest|bosc|forêt|森
や ya やま yama montaña|mountain|muntanya|montagne|山
ゆ yu ゆき yuki nieve|snow|neu|neige|雪
よ yo よる yoru noche|night|nit|nuit|夜
ら ra らくだ rakuda camello|camel|camell|chameau|ラクダ
り ri りす risu ardilla|squirrel|esquirol|écureuil|リス
る ru くるま kuruma coche|car|cotxe|voiture|車
れ re れきし rekishi historia|history|història|histoire|歴史
ろ ro ろうそく rōsoku vela|candle|espelma|bougie|ろうそく
わ wa わた wata algodón|cotton|cotó|coton|綿
ん n ほん hon libro|book|llibre|livre|本
ア a アイス aisu helado|ice cream|gelat|glace|冷たくて甘い氷菓子
イ i インク inku tinta|ink|tinta|encre|ペンで書くときに使う液体
ウ u ウール ūru lana|wool|llana|laine|羊の毛から作る素材
エ e エプロン epuron delantal|apron|davantal|tablier|料理のとき服の上につけるもの
オ o オレンジ orenji naranja|orange|taronja|orange|だいだい色のかんきつ類
カ ka カメラ kamera cámara de fotos|camera|càmera de fotos|appareil photo|写真を撮る道具
キ ki キロ kiro kilo (según el contexto, kg o km)|kilo (kg or km depending on context)|quilo (segons el context, kg o km)|kilo (kg ou km selon le contexte)|重さや距離の単位を短く言う言葉
ク ku クラス kurasu clase|class|classe|classe|学校で一緒に学ぶ組
ケ ke ケーキ kēki pastel|cake|pastís|gâteau|誕生日などに食べる洋菓子
コ ko コート kōto abrigo|coat|abric|manteau|寒い日に服の上に着るもの
サ sa サラダ sarada ensalada|salad|ensalada|salade|野菜などをあえて作る料理
シ shi シール shīru pegatina|sticker|adhesiu|autocollant|物に貼る小さな紙など
ス su スキー sukī esquí|skiing|esquí|ski|細長い板で雪の上を滑るスポーツ
セ se セロリ serori apio|celery|api|céleri|香りの強い茎や葉を食べる野菜
ソ so ソファ sofa sofá|sofa|sofà|canapé|ゆったり座れる柔らかい椅子
タ ta タオル taoru toalla|towel|tovallola|serviette|水を拭き取る布
チ chi チーズ chīzu queso|cheese|formatge|fromage|乳を固めて作る食品
ツ tsu ツアー tsuā viaje organizado|tour|viatge organitzat|voyage organisé|日程が決まっている旅行
山 yama 山 yama montaña|mountain|muntanya|montagne|やま
川 kawa 川 kawa río|river|riu|rivière|かわ
木 ki 木 ki árbol|tree|arbre|arbre|き
日 hi 日 hi día|day|dia|jour|ひ
月 tsuki 月 tsuki luna|moon|lluna|lune|つき
火 hi 火 hi fuego|fire|foc|feu|ひ
水 mizu 水 mizu agua|water|aigua|eau|みず
土 tsuchi 土 tsuchi tierra|soil|terra|terre|つち
石 ishi 石 ishi piedra|stone|pedra|pierre|いし
上 ue 上 ue arriba|up|amunt|en haut|うえ
下 shita 下 shita abajo|down|avall|en bas|した
中 naka 中 naka interior|inside|interior|intérieur|なか
口 kuchi 口 kuchi boca|mouth|boca|bouche|くち
目 me 目 me ojo|eye|ull|œil|め
手 te 手 te mano|hand|mà|main|て
人 hito 人 hito persona|person|persona|personne|ひと
山 yama 山道 yamamichi sendero de montaña|mountain path|sender de muntanya|sentier de montagne|やまみち
川 kawa 川上 kawakami curso alto del río|upper reaches of a river|curs alt del riu|cours supérieur d’une rivière|かわかみ
`.trim().split('\n').map(line=>{const [glyph,reading,word,romaji,...rest]=line.split(' ');return {glyph,reading,word,romaji,gloss:rest.join(' ').split('|')}});

