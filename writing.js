'use strict';
const svgNS='http://www.w3.org/2000/svg';
function svgNode(tag,attrs){
  const n=document.createElementNS(svgNS,tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);return n;
}
function sampledLine(points,count){
  const lengths=[0];for(let i=1;i<points.length;i++)lengths.push(lengths[i-1]+Math.hypot(points[i].x-points[i-1].x,points[i].y-points[i-1].y));
  const length=lengths.at(-1),result=[];let edge=1;
  for(let i=0;i<count;i++){
    const d=length*i/(count-1);while(edge<points.length-1&&lengths[edge]<d)edge++;
    const a=points[edge-1],b=points[edge],ratio=(d-lengths[edge-1])/(lengths[edge]-lengths[edge-1]||1);
    result.push({x:a.x+(b.x-a.x)*ratio,y:a.y+(b.y-a.y)*ratio});
  }
  return {length,result};
}
function strokeMatches(target,points){
  if(points.length<2)return false;const L=target.getTotalLength(),line=sampledLine(points,25);
  if(line.length<L*.53||line.length>L*1.65)return false;
  const deviations=line.result.map((p,i)=>{const a=target.getPointAtLength(i*L/24);return Math.hypot(a.x-p.x,a.y-p.y)});
  const tol=Math.min(13,Math.max(4,L*.21));
  return deviations[0]<tol*1.3&&deviations[24]<tol*1.3&&deviations.reduce((a,b)=>a+b)/25<tol&&Math.max(...deviations)<tol*2;
}
function writingPad(host,entry,start,guide,feedback,onStroke,onFinish,onRetry=()=>{}){
  const svg=svgNode('svg',{viewBox:'0 0 109 109',class:'writing-pad','aria-label':txt('Pizarra para dibujar','Drawing pad','Pissarra per a dibuixar','Ardoise de tracé','手書き練習欄')});
  svg.append(svgNode('path',{d:'M54.5 0V109 M0 54.5H109',stroke:'#cdbf9f','stroke-dasharray':'2 2','stroke-width':'.5'}));
  const paths=strokeData[entry.glyph].map(d=>{const p=svgNode('path',{d,fill:'none','stroke-width':3,'stroke-linecap':'round','stroke-linejoin':'round'});svg.append(p);return p});
  const dot=svgNode('circle',{r:2.4,fill:'#b35226'}),arrow=svgNode('path',{fill:'none',stroke:'#a85230','stroke-width':1.3});
  const ink=svgNode('polyline',{fill:'none',stroke:'#31537b','stroke-width':3,'stroke-linecap':'round','stroke-linejoin':'round'});
  svg.append(arrow,dot,ink);host.append(svg);
  let index=Math.min(start,paths.length-1),active=null,points=[];
  function render(){
    paths.forEach((p,i)=>p.setAttribute('stroke',i<index?'#225957':guide?(i===index?'#9b8c76':'#dfd6c6'):'transparent'));
    dot.style.display=arrow.style.display=guide?'':'none';
    const p=paths[index],a=p.getPointAtLength(0),b=p.getPointAtLength(Math.min(8,p.getTotalLength()*.45));
    dot.setAttribute('cx',a.x);dot.setAttribute('cy',a.y);
    const v=Math.atan2(b.y-a.y,b.x-a.x);arrow.setAttribute('d','M'+a.x+' '+a.y+' L'+b.x+' '+b.y+' l'+(-3*Math.cos(v-.55))+' '+(-3*Math.sin(v-.55))+' M'+b.x+' '+b.y+' l'+(-3*Math.cos(v+.55))+' '+(-3*Math.sin(v+.55)));
    feedback.textContent=txt('Trazo','Stroke','Traç','Trait','画')+' '+(index+1)+' / '+paths.length;
  }
  const position=e=>{const r=svg.getBoundingClientRect();return {x:(e.clientX-r.left)*109/r.width,y:(e.clientY-r.top)*109/r.height}};
  function add(e){points.push(position(e));ink.setAttribute('points',points.map(p=>p.x.toFixed(1)+','+p.y.toFixed(1)).join(' '))}
  svg.onpointerdown=e=>{if(active!==null||e.button!==0)return;e.preventDefault();active=e.pointerId;svg.setPointerCapture(active);points=[];add(e)};
  svg.onpointermove=e=>{if(active===e.pointerId)add(e)};
  svg.onpointercancel=()=>{active=null;ink.removeAttribute('points')};
  svg.onpointerup=e=>{
    if(active!==e.pointerId)return;add(e);active=null;ink.removeAttribute('points');
    if(!strokeMatches(paths[index],points)){onRetry();feedback.textContent=txt('Revisa el punto inicial, la dirección y el recorrido.','Check the start, direction and shape.','Revisa l’inici, la direcció i el recorregut.','Vérifie le départ, le sens et la forme.','始点、方向、形を見直そう。');return}
    index++;
    if(index===paths.length){onFinish();return}
    onStroke(index);render();
  };
  render();return {showGuide:()=>{guide=true;render()},restart:()=>{index=0;onStroke(0);render()}};
}

