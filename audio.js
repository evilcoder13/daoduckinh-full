'use strict';
// Đàn dây gảy tổng hợp (Karplus-Strong), thang ngũ cung, và tiếng nước.
const Snd=(()=>{
 let ac,master,noiseG,noiseF,on=true,next=0,deg=5;const bufs={};
 const scale=[0,2,4,7,9];
 const freq=d=>130.8*Math.pow(2,(scale[((d%5)+5)%5]+12*Math.floor(d/5))/12);
 function pluckBuf(d){
  if(bufs[d])return bufs[d];
  const sr=ac.sampleRate,f=freq(d),n=Math.round(sr/f),len=sr*2.6|0,b=ac.createBuffer(1,len,sr),o=b.getChannelData(0);
  let prev=0;for(let i=0;i<n;i++){prev=prev*.55+(Math.random()*2-1)*.45;o[i]=prev}
  for(let i=n;i<len;i++)o[i]=.4985*(o[i-n]+o[i-n+1>=i?i-n:i-n+1]);
  for(let i=0;i<len;i++)o[i]*=Math.min(1,(len-i)/sr);
  return bufs[d]=b;
 }
 function pluck(d,v=.3,t=0){
  if(!ac||!on)return;const s=ac.createBufferSource(),g=ac.createGain();
  s.buffer=pluckBuf(d);g.gain.value=v;s.connect(g).connect(master);s.start(ac.currentTime+t);
 }
 function thud(f=90,v=.35){
  if(!ac||!on)return;const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;
  o.frequency.setValueAtTime(f*1.8,t);o.frequency.exponentialRampToValueAtTime(f*.6,t+.25);
  g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+.4);o.connect(g).connect(master);o.start(t);o.stop(t+.45);
 }
 return{
  start(){
   if(ac){ac.resume();return}
   try{ac=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return}
   master=ac.createGain();master.gain.value=on?.8:0;master.connect(ac.destination);
   const b=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate),d=b.getChannelData(0);let p=0;
   for(let i=0;i<d.length;i++){p=p*.96+(Math.random()*2-1)*.04;d[i]=p*3}
   const s=ac.createBufferSource();s.buffer=b;s.loop=true;noiseF=ac.createBiquadFilter();noiseF.type='lowpass';noiseF.frequency.value=700;
   noiseG=ac.createGain();noiseG.gain.value=0;s.connect(noiseF).connect(noiseG).connect(master);s.start();
  },
  tick(play,mud,act,gust=0){
   if(!ac)return;const t=ac.currentTime;
   noiseG.gain.setTargetAtTime(play?(act?.2:.1)+gust*.3:.05,t,.2);noiseF.frequency.setTargetAtTime(1100-mud*800+gust*900,t,.2);
   if(t>next){next=t+1.1+Math.random()*2.4+mud*2;deg+=[-2,-1,-1,1,1,2][Math.random()*6|0];if(deg<2)deg=4;if(deg>11)deg=9;
    pluck(deg,.13);if(Math.random()<.25)pluck(deg-5,.1,.09)}
  },
  dew(n){pluck(10+n%6,.2)},hit(){thud(80,.4)},sand(){thud(160,.14)},erode(){thud(55,.18)},
  crack(){thud(60,.5);pluck(2,.3)},check(){pluck(5,.25);pluck(7,.22,.12)},
  page(){[7,9,12,14].forEach((d,i)=>pluck(d,.24,i*.13))},
  win(){[5,7,8,10,12].forEach((d,i)=>pluck(d,.26,i*.16))},lose(){[7,5,3].forEach((d,i)=>pluck(d,.22,i*.2))},
  set(v){on=v;if(master)master.gain.value=v?.8:0},hush(){if(ac)ac.suspend()},wake(){if(ac)ac.resume()}
 };
})();
