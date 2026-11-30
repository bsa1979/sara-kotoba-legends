/* World coordinates stay in the original 1,200-unit valley. Only projection changes. */
const Valley = (() => {
  const names=['aldea','vody-0','vody-1','vody-2','vody-3','nao','farol','cristal'];
  const images=Object.fromEntries(names.map(name=>{
    const img=new Image();img.src='assets/'+name+'.webp';return [name,img];
  }));
  const ready=Promise.all(Object.values(images).map(img=>img.decode()));
  let w=1,h=1,scale=1,offset=0,pan=0,face=1,step=0,lastX=243;
  function fit(canvas){
    w=canvas.clientWidth;h=canvas.clientHeight;
    const dpr=Math.min(devicePixelRatio||1,1.6,2200/Math.max(w,h));
    canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
    canvas.getContext('2d').setTransform(canvas.width/w,0,0,canvas.height/h,0,0);
    scale=Math.max(h*3,w*1.65)/1200;
  }
  function drawAsset(ctx,img,x,y,height,flip=1,sway=0){
    const width=height*img.naturalWidth/img.naturalHeight;
    ctx.save();ctx.translate(x,y);ctx.scale(flip,1);ctx.rotate(sway);
    ctx.drawImage(img,-width/2,-height,width,height);ctx.restore();
  }
  function shadow(ctx,x,y,r){
    ctx.save();ctx.translate(x,y);ctx.scale(r,r*.16);
    const gradient=ctx.createRadialGradient(0,0,0,0,0,1);gradient.addColorStop(0,'#2d1f24a8');gradient.addColorStop(1,'#392c3000');
    ctx.fillStyle=gradient;ctx.fillRect(-1,-1,2,2);ctx.restore();
  }
  function asset(name){
    if(!images[name]){images[name]=new Image();images[name].src='assets/'+name+'.webp'}
    return images[name].naturalWidth?images[name]:null;
  }
  function scene(ctx,state,age,walk,reduce,dt){
    const bg=asset(realms[state.region][1])||images.aldea,bw=scale*1200,bh=bw/3,by=(h-bh)*.82;
    const desired=Math.max(0,Math.min(bw-w,state.x*scale-w*.42));
    if(!state.started||Math.abs(lastX-state.x)>60||reduce)pan=desired;
    else pan+=(desired-pan)*(1-Math.exp(-dt*9));
    offset=pan;lastX=state.x;
    const X=x=>x*scale-pan;
    ctx.clearRect(0,0,w,h);ctx.drawImage(bg,-pan,by,bw,bh);
    if(!reduce&&!state.region){
      // Narrow bands perturb painted reflections between the bridge and promenade.
      for(let i=0;i<8;i++){const sy=bg.height*(.681+i*.007);
        ctx.drawImage(bg,bg.width*.23,sy,bg.width*.47,1.5,bw*.23-pan+Math.sin(age*1.4+i)*1.2,by+sy/bg.height*bh,bw*.47,1.5*bh/bg.height)}
      // The overhanging canopy moves around its trunk in the near plane.
      ctx.save();ctx.translate(-pan,by);ctx.rotate(Math.sin(age*.7)*.0016);
      ctx.drawImage(bg,0,0,bg.width*.22,bg.height*.105,0,0,bw*.22,bh*.105);ctx.restore();
    }
    const floor=by+bh*.884,personH=Math.min(h*.365,w*.48),q=state.region?localQuest():null,naoX=X(q?q.x:530);
    if(!state.region){
    shadow(ctx,naoX,floor,personH*.23);drawAsset(ctx,images.nao,naoX,floor,personH*.92,1,reduce?0:Math.sin(age*1.6)*.003);
    const lampX=X(1080);drawAsset(ctx,images.farol,lampX,floor,personH*1.16);
    if(state.stage===2){let y=floor-personH*.82,r=personH*.36;let glow=ctx.createRadialGradient(lampX,y,0,lampX,y,r);glow.addColorStop(0,'#ffe491cf');glow.addColorStop(.4,'#ffd97861');glow.addColorStop(1,'#ffc25200');ctx.fillStyle=glow;ctx.fillRect(lampX-r,y-r,r*2,r*2)}
    }else if(q){const guide=asset(q.art);if(guide){shadow(ctx,naoX,floor,personH*.22);drawAsset(ctx,guide,naoX,floor,personH*.9)}}
    let playerX=state.started?X(state.x):w*.64;
    if(walk)step+=dt*8;
    const idx=walk&&!reduce?[1,2,3,2][Math.floor(step)%4]:0;
    const img=asset(state.actor+'-'+idx)||images['vody-0'];
    const foot=floor+h*.034;
    shadow(ctx,playerX,foot,personH*.23);
    ctx.save();
    if(state.coat)ctx.filter=state.coat===1?"hue-rotate(25deg)":"sepia(.32)";
    drawAsset(ctx,img,playerX,foot,personH*(reduce?1:1+Math.sin(age*2.2)*.002),face);
    ctx.restore();
    if(state.started&&(!state.region||q)&&naoX>-40&&naoX<w+40){ctx.font='600 '+Math.max(14,h*.021)+'px Georgia';ctx.textAlign='center';ctx.lineWidth=4;ctx.strokeStyle='#233038';ctx.fillStyle='#ffe9b7';ctx.strokeText('✧  '+(q?q.npc:'Nao'),naoX,floor-personH*.95);ctx.fillText('✧  '+(q?q.npc:'Nao'),naoX,floor-personH*.95)}
    if(!reduce)for(let i=0;i<22;i++){let px=((i*137+age*(5+i%4)-pan*(.17+i%3*.16))%(w+50)+w+50)%(w+50)-15,py=(i*93+age*(5+i%5))%(h+22)-10;
      ctx.save();ctx.translate(px,py);ctx.rotate(age*.45+i);ctx.fillStyle=i%4?'#ffe0dbb8':'#ffe6a9c7';ctx.beginPath();ctx.ellipse(0,0,1.5+i%3,.9+i%2,0,0,Math.PI*2);ctx.fill();ctx.restore()}
  }
  return {ready,fit,scene,turn:d=>{if(d)face=Math.sign(d)},worldX:px=>(px+offset)/scale};
})();
