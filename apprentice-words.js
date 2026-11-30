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
さ sa さかな sakana pescado|fish|peix|poisson|魚
し shi しろ shiro blanco|white|blanc|blanc|白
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
ひ hi ひる hiru mediodía|midday|migdia|midi|昼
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
ア a アイス aisu helado|ice cream|gelat|glace|アイスクリーム
イ i インク inku tinta|ink|tinta|encre|インク
ウ u ウール ūru lana|wool|llana|laine|羊毛
エ e エプロン epuron delantal|apron|davantal|tablier|エプロン
オ o オレンジ orenji naranja|orange|taronja|orange|オレンジ
カ ka カメラ kamera cámara de fotos|camera|càmera de fotos|appareil photo|カメラ
キ ki キロ kiro kilo|kilo|quilo|kilo|キロ
ク ku クラス kurasu clase|class|classe|classe|クラス
ケ ke ケーキ kēki pastel|cake|pastís|gâteau|ケーキ
コ ko コート kōto abrigo|coat|abric|manteau|コート
サ sa サラダ sarada ensalada|salad|ensalada|salade|サラダ
シ shi シール shīru pegatina|sticker|adhesiu|autocollant|シール
ス su スキー sukī esquí|skiing|esquí|ski|スキー
セ se セロリ serori apio|celery|api|céleri|セロリ
ソ so ソファ sofa sofá|sofa|sofà|canapé|ソファ
タ ta タオル taoru toalla|towel|tovallola|serviette|タオル
チ chi チーズ chīzu queso|cheese|formatge|fromage|チーズ
ツ tsu ツアー tsuā viaje organizado|tour|viatge organitzat|voyage organisé|ツアー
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

