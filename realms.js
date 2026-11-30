'use strict';
const realms=[
 ['Aldea de los Faroles','aldea'],['Bosque de los Abedules','bosque'],['Puerto de las Mareas','puerto'],['Teatro del Cisne','teatro'],['Observatorio Boreal','monte'],['Gruta de los Ecos','gruta'],['Palacio de la Aurora','palacio']
];
// Each score contains the Japanese inscriptions, their readings, and the order of the spell.
const quests=[
 {r:1,x:410,npc:'Iria',art:'guia',title:'Las cinco hojas',line:'Las hojas del abedul cantaban cinco notas. Encuéntralas en el orden de las vocales que te enseño.',terms:[['あ','a','a'],['い','i','i'],['う','u','u'],['え','e','e'],['お','o','o']],order:[0,1,2,3,4],loot:'Hoja de plata'},
 {r:1,x:940,npc:'Iria',art:'guia',title:'El cauce dormido',line:'El arroyo ha olvidado su camino. Llama al agua, guíala por el río y devuélvela al mar.',terms:[['水','mizu','agua'],['川','kawa','río'],['海','umi','mar'],['山','yama','montaña']],order:[0,1,2],loot:'Brújula de nácar'},
 {r:2,x:370,npc:'Mila',art:'mercader',title:'La cesta de la barquera',line:'Un billete cuesta una pequeña merienda. Pon arroz, té y una manzana en mi cesta.',terms:[['ごはん','gohan','arroz cocido'],['お茶','ocha','té'],['りんご','ringo','manzana'],['パン','pan','pan']],order:[0,1,2],loot:'Billete de la barca'},
 {r:2,x:960,npc:'Mila',art:'mercader',title:'El rumbo entre la niebla',line:'El faro destella tres veces. Primero toma el rumbo norte, gira al este y termina al sur.',terms:[['北','kita','norte'],['東','higashi','este'],['南','minami','sur'],['西','nishi','oeste']],order:[0,1,2],loot:'Llave del palco'},
 {r:3,x:550,npc:'Lev',art:'maestro',title:'La audición de Odette',line:'Odette espera entre bastidores. Marca tres entradas con las palabras del libreto: canción, voz y baile.',terms:[['歌','uta','canción'],['声','koe','voz'],['踊り','odori','baile'],['音','oto','sonido']],order:[0,1,2],loot:'Cinta de Odette'},
 {r:3,x:998,npc:'Lev',art:'maestro',actor:'odette',title:'El paso del cisne',line:'Cambia a Odette. Su danza dibuja un puente de escarcha: derecha, izquierda y arriba.',terms:[['右','migi','derecha'],['左','hidari','izquierda'],['上','ue','arriba'],['下','shita','abajo']],order:[0,1,2],loot:'Pluma de escarcha'},
 {r:4,x:840,npc:'Lúa',art:'astronoma',title:'El reloj de las estrellas',line:'Alinea los tres anillos del reloj. Busca la luna, después la estrella y finalmente el cielo.',terms:[['月','tsuki','luna'],['星','hoshi','estrella'],['空','sora','cielo'],['雪','yuki','nieve']],order:[0,1,2],loot:'Astrolabio del alba'},
 {r:5,x:680,npc:'El eco',art:'cristal',actor:'vody',title:'La partitura sumergida',line:'La gruta responde a la voz de Vodyanitsa. Reconstruye el eco con estas palabras en katakana: cámara, radio y piano.',terms:[['カメラ','kamera','cámara'],['ラジオ','rajio','radio'],['ピアノ','piano','piano'],['テレビ','terebi','televisión']],order:[0,1,2],loot:'Perla del eco'},
 {r:6,x:910,npc:'Lúa',art:'astronoma',title:'La última luz',line:'Para devolver el tiempo a los siete reinos, canta sus tres momentos en orden: mañana, mediodía y noche.',terms:[['朝','asa','mañana, primera parte del día'],['昼','hiru','mediodía'],['夜','yoru','noche'],['夕方','yūgata','atardecer']],order:[0,1,2],loot:'Corona de la aurora'}
];
const actors={vody:{name:'Vodyanitsa',element:'Agua',skill:'Canto de marea'},odette:{name:'Odette',element:'Hielo',skill:'Paso de escarcha'}};

