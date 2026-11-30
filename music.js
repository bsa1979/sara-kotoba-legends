/* Original four-bar variations: a plucked ostinato and a sustained melody. */
const score=(()=>{
 let audio,bus,timer,next=0,beat=0;
 const chords=[[50,57,62,65],[46,53,58,62],[53,60,65,69],[48,55,60,64]];
 const themes=[
   {speed:.36,shift:0,lead:'sine'}, {speed:.41,shift:5,lead:'triangle'},
   {speed:.31,shift:2,lead:'sine'}, {speed:.33,shift:7,lead:'triangle'},
   {speed:.46,shift:0,lead:'sine'}, {speed:.49,shift:-2,lead:'sine'},
   {speed:.37,shift:5,lead:'triangle'}];
 const counter=[0,2,1,3,2,1,3,0];
 const melody=[2,null,3,2,1,null,0,1,2,null,1,2,3,2,1,null];
 function tone(note,time,length,volume,type){
   const osc=audio.createOscillator(),gain=audio.createGain();osc.type=type;
   osc.frequency.value=440*2**((note-69)/12);gain.gain.setValueAtTime(.0001,time);
   gain.gain.exponentialRampToValueAtTime(volume,time+.05);gain.gain.exponentialRampToValueAtTime(.0001,time+length);
   osc.connect(gain);gain.connect(bus);osc.start(time);osc.stop(time+length+.02);osc.onended=()=>{osc.disconnect();gain.disconnect()};
 }
 function schedule(){
   if(!audio||audio.state!=='running')return;
   if(next<audio.currentTime)next=audio.currentTime+.04;
   while(next<audio.currentTime+.22){
     const theme=themes[state.region],chord=chords[(Math.floor(beat/8)+state.region)%4],note=melody[(beat+state.region*2)%16];
     if(beat%2===0)tone(chord[beat/2%4]+theme.shift,next,.95,.07,'triangle');
     if(note!==null)tone(chord[note]+12+theme.shift,next,theme.speed*2,.040,theme.lead);
     if(beat%4===3)tone(chord[counter[(Math.floor(beat/4)+state.region)%8]]+12+theme.shift,next,.7,.021,'sine');
     if(beat%8===0)tone(chord[0]-12+theme.shift,next,2.4,.065,'sine');
     next+=theme.speed;beat++;
   }
 }
 function stop(){clearInterval(timer);timer=null;if(bus){bus.disconnect();bus=null}if(audio)audio.suspend().catch(()=>{})}
 async function play(){
   if(!state.music||document.hidden){stop();return}
   if(timer&&audio?.state==='running')return;
   try{audio??=new (window.AudioContext||window.webkitAudioContext)();await audio.resume();if(!state.music||document.hidden||timer)return;
     bus=audio.createGain();bus.gain.value=.5;bus.connect(audio.destination);next=audio.currentTime+.05;schedule();timer=setInterval(schedule,90)
   }catch{}
 }
 document.addEventListener('visibilitychange',()=>document.hidden?stop():play());
 window.addEventListener('pagehide',stop);window.addEventListener('pageshow',()=>{if(state.music)play()});
 document.addEventListener('pointerdown',()=>{if(state.music)play()});
 return {play,stop};
})();
