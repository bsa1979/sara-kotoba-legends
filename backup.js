'use strict';
vocabulary(`
Exportar partida|Export save|Exporta la partida|Exporter la partie|セーブを書き出す
Importar partida|Import save|Importa la partida|Importer la partie|セーブを読み込む
Restaurar esta copia|Restore this save|Restaura esta còpia|Restaurer cette copie|このデータを復元
La copia sustituirá la partida de este dispositivo.|This save will replace the game progress on this device.|La còpia substituirà la partida d’este dispositiu.|Cette copie remplacera la partie sur cet appareil.|この端末のセーブデータを上書きします。
No se ha podido leer esta copia.|This save could not be read.|No s’ha pogut llegir esta còpia.|Impossible de lire cette copie.|セーブデータを読み込めません。
No se ha podido guardar la partida.|The game could not be saved.|No s’ha pogut guardar la partida.|Impossible d’enregistrer la partie.|セーブできませんでした。
`);
function readBackup(text){
  const file=JSON.parse(text),data=file?.progress;
  if(file?.game!=='Sara Kotoba Legends'||file.version!==1||!data)throw Error();
  const result={};
  for(const [field,initial] of Object.entries(defaults)){
    if(['academy','badges','trialPending','routeLoot','routePending','sagaWeek','sagaStep'].includes(field)&&!Object.hasOwn(data,field)){result[field]=initial;continue}
    if(typeof data[field]!==typeof initial)throw Error();
    result[field]=data[field];
  }
  const int=(x,min,max)=>Number.isInteger(x)&&x>=min&&x<=max;
  if(!int(result.sagaWeek,0,27)||!int(result.sagaStep,0,2)||!int(result.badges,0,7)||!int(result.trialPending,0,7)||!int(result.stage,0,2)||!int(result.chapter,0,quests.length)||!int(result.region,0,6)||
     !int(result.coat,0,story.coats.length-1)||!Number.isFinite(result.x)||result.x<20||result.x>1180||
     !Object.hasOwn(actors,result.actor)||!Object.hasOwn(languageNames,result.lang)||
     result.name.length>24||result.dedication.length>64||
     (result.seals&&!result.seals.split(',').every(n=>/^\d{1,2}$/.test(n)&&int(Number(n),0,27))))throw Error();
  for(const field of ['routeLoot','routePending'])if(result[field]&&!result[field].split(',').every(n=>/^\d{1,2}$/.test(n)&&int(Number(n),0,80)))throw Error();
  if(result.academy&&!validAcademy(JSON.parse(result.academy)))throw Error();
  return result;
}
function exportGame(){
  const file={game:'Sara Kotoba Legends',version:1,progress:state};
  const url=URL.createObjectURL(new Blob([JSON.stringify(file)],{type:'application/json'}));
  const a=document.createElement('a');a.href=url;a.download='Sara-Kotoba-partida.json';
  document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
}
function importGame(){
  const input=document.createElement('input');input.type='file';input.accept='.json,application/json';
  input.onchange=async()=>{
    const file=input.files[0];if(!file)return;
    try{
      if(file.size>32768)throw Error();
      const restored=readBackup(await file.text());
      modal('Sara Kotoba Legends','Importar partida');
      para(restored.name+' · '+translate(realms[restored.region][0])+' · '+((restored.stage===2?1:0)+restored.chapter)+'/10');
      para('La copia sustituirá la partida de este dispositivo.');
      btn('Restaurar esta copia',()=>{
        try{localStorage.setItem(key,JSON.stringify(restored));state=restored;location.reload()}
        catch{para('No se ha podido guardar la partida.')}
      },true);
      btn('Volver',close);
    }catch{para('No se ha podido leer esta copia.')}
  };
  input.click();
}
const settingsWithProgress=$('settings').onclick;
$('settings').onclick=()=>{settingsWithProgress();btn('Exportar partida',exportGame);btn('Importar partida',importGame)};
