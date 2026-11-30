'use strict';
function investigateModel(week,title,finish){
  const n=2+Math.floor(week/9),family=week%9;
  const models=[
    ['m','g','mg',x=>1000*x,'m (mg) = 1000 × m (g)'],
    ['V','cm³','g/cm³',x=>n*12/x,'m = '+n*12+' g ; ρ = m / V'],
    ['t','s','m',x=>x*(n+1),'v = '+(n+1)+' m/s ; d = v × t'],
    ['m','kg','N',x=>10*x,'g ≈ 10 N/kg ; P = m × g'],
    ['h','m','J',x=>20*x,'P = 20 N ; ΔE = P × h'],
    ['R','Ω','A',x=>12*n/x,'U = '+12*n+' V ; I = U / R'],
    ['V','L','g/L',x=>n*12/x,'m = '+n*12+' g ; c = m / V'],
    ['m₁','g','g',x=>n*12,'mₜ = '+n*12+' g ; m₂ = mₜ − m₁'],
    ['N','','s',x=>x*n,'T = '+n+' s ; t = N × T']
  ];
  const [symbol,unit,outUnit,calc,equation]=models[family];
  const options=[txt('Se duplica','It doubles','Es duplica','Elle double','2倍になる'),txt('Se reduce a la mitad','It halves','Es reduïx a la mitat','Elle est divisée par deux','半分になる'),txt('Se mantiene','It stays the same','Es manté','Elle reste constante','変わらない')];
  const chosen=calc(2*n)===calc(n)?2:calc(2*n)>calc(n)?0:1;
  modal(title,txt('Predice y comprueba','Predict and test','Prediu i comprova','Prédis et vérifie','予測して確かめよう'));
  para(family===0?txt('Una masa, dos unidades','One mass, two units','Una massa, dos unitats','Une masse, deux unités','一つの質量、二つの単位'):fieldCard(week,0,false).title);
  if(family===1)para(txt('Compara muestras de igual masa que ocupan volúmenes distintos.','Compare samples of equal mass with different volumes.','Compara mostres de la mateixa massa amb volums diferents.','Compare des échantillons de même masse mais de volumes différents.','質量が同じで体積が異なる試料を比較しよう。'));
  if(family===6)para(txt('Añade agua a la disolución sin cambiar la masa de sal.','Add water without changing the mass of salt.','Afig aigua sense canviar la massa de sal.','Ajoute de l’eau sans modifier la masse de sel.','塩の質量を変えずに水を加えよう。'));
  if(family===7)para(txt('Reparte una muestra entre dos platos. Observa la masa total.','Divide a sample between two pans. Observe its total mass.','Repartix una mostra entre dos plats. Observa la massa total.','Répartis un échantillon entre deux plateaux. Observe sa masse totale.','試料を二つの皿に分け、合計の質量を調べよう。'));
  para(equation);
  para(txt('Predice qué pasa con el resultado al duplicar la magnitud de entrada. Después mueve el control para comprobarlo.','Predict what happens to the result when the input doubles. Then move the control to test it.','Prediu què passa amb el resultat quan dupliques la magnitud d’entrada. Després mou el control per a comprovar-ho.','Prédis comment varie le résultat si on double la valeur d’entrée. Déplace ensuite le curseur pour vérifier.','入力値を2倍にすると結果はどう変わる？予測してからスライダーで確かめよう。'));
  const observation=el('pre',symbol+' = '+n+' '+unit+'   →   '+calc(n)+' '+outUnit,'inscription study-observed');$('body').append(observation);
  options.forEach((value,i)=>btn(value,()=>{
    $('actions').replaceChildren();para(txt('Tu predicción','Your prediction','La teua predicció','Ta prédiction','あなたの予測')+' · '+value);
    const slider=document.createElement('input');slider.type='range';slider.min=n;slider.max=2*n;slider.value=n;slider.setAttribute('aria-label',symbol+' ('+unit+')');$('body').append(slider);
    const feedback=el('p','');feedback.setAttribute('aria-live','polite');$('body').append(feedback);
    const cont=btn(txt('Continuar','Continue','Continua','Continuer','次へ'),finish,true);cont.disabled=true;
    slider.oninput=()=>{const v=Number(slider.value),out=Number(calc(v).toFixed(2));
      observation.textContent=symbol+' = '+n+' '+unit+'   →   '+calc(n)+' '+outUnit+'\n'+symbol+' = '+v+' '+unit+'   →   '+out+' '+outUnit;
      cont.disabled=v!==2*n;if(v!==2*n)feedback.textContent='';
      if(v===2*n){feedback.textContent=(i===chosen?'✓ ':'↺ ')+options[chosen]+': '+calc(n)+' → '+out+' '+outUnit;cont.disabled=false}
    };
  }));
}

