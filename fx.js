/* 開くときの演出と音 */
const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
let fxStop=()=>{};
function playFx(k,ms=4200){
  fxStop(); if(!k||calm()) return;
  const cv=document.createElement('canvas'), g=cv.getContext('2d'), r=Math.min(2,devicePixelRatio||1), W=innerWidth, H=innerHeight, R=(a,b)=>a+Math.random()*(b-a);
  cv.className='fx'; cv.width=W*r; cv.height=H*r; g.scale(r,r); document.body.append(cv);
  const pal=k===4?['#ffc93c','#ffe28a','#d9a520']:k===2?['#f28ba5','#ffc6d1','#fff']:k===6?['#ee5c80','#f28ba5','#ffc6d1']:['#d8344f','#ffc93c','#f28ba5','#3a5ba6','#6fb58a','#fff'], ps=[];
  const drop=n=>{ for(let i=0;i<n;i++) ps.push({x:R(0,W),y:R(-H*.6,-10),vx:R(-.4,.4),vy:k===1?R(2.4,4.6):k===7?R(2.5,4.5):R(1.1,2.5),s:k===4?R(1.5,4):k===5?R(2,6):k===7?R(9,15):R(6,11),a:R(0,6),w:R(-.09,.09),c:pal[Math.random()*pal.length|0],p:R(0,6)}) };
  const boom=()=>{ const x=R(W*.15,W*.85),y=R(H*.12,H*.5),c=pal[Math.random()*5|0],v=R(3,5.5); for(let i=0;i<44;i++){ const a=i*Math.PI*2/44,q=i%2?v:v*.65; ps.push({x,y,px:x,py:y,vx:Math.cos(a)*q,vy:Math.sin(a)*q,c:i%2?c:'#ffc93c',l:1}) } };
  if(k!==3) drop(k===7?26:k===4?130:80);
  const t0=performance.now(); let last=t0,nextB=0,id;
  fxStop=()=>{ cancelAnimationFrame(id); cv.remove(); fxStop=()=>{} };
  const step=t=>{
    const e=t-t0, d=Math.min(3,(t-last)/16.7); last=t; g.clearRect(0,0,W,H);
    if(k===3&&e>nextB&&e<ms*.75){ boom(); nextB=e+380 }
    g.globalAlpha=1; const fade=Math.max(0,Math.min(1,(ms-e)/700));
    for(const p of ps){
      if(k===3){ if(p.l<=0) continue; g.globalAlpha=p.l; g.strokeStyle=p.c; g.lineWidth=2.5; g.beginPath(); g.moveTo(p.x,p.y); p.x+=p.vx*d;p.y+=p.vy*d;p.vy+=.045*d;p.vx*=.985;p.vy*=.985;p.l-=.014*d; g.lineTo(p.x+p.vx*2,p.y+p.vy*2); g.stroke(); continue }
      p.y+=p.vy*d; p.x+=(p.vx+Math.sin(e/500+p.p)*.8)*d; p.a+=p.w*d;
      g.globalAlpha=fade; g.fillStyle=k===5?'#fff':p.c; g.save(); g.translate(p.x,p.y); g.rotate(p.a); const s=p.s;
      if(k===1){ g.scale(1,Math.cos(e/160+p.p)); g.fillRect(-s/2,-s/3,s,s*.66) }
      else if(k===2){ g.beginPath(); g.moveTo(0,s); g.bezierCurveTo(-s,0,-s*.6,-s,0,-s*.55); g.bezierCurveTo(s*.6,-s,s,0,0,s); g.fill() }
      else if(k===6){ g.beginPath(); g.moveTo(0,s); g.bezierCurveTo(-s*1.6,-s*.2,-s*.8,-s*1.2,0,-s*.4); g.bezierCurveTo(s*.8,-s*1.2,s*1.6,-s*.2,0,s); g.fill() }
      else if(k===7){ g.fillStyle='#ff9a2e'; g.beginPath(); g.arc(0,0,s,0,7); g.fill(); g.fillStyle='#2f7d58'; g.beginPath(); g.ellipse(s*.4,-s,s*.5,s*.22,-.4,0,7); g.fill() }
      else { g.beginPath(); g.arc(0,0,s*(k===4?.5+.5*Math.abs(Math.sin(e/200+p.p)):.8),0,7); g.fill() }
      g.restore();
    }
    if(e<ms) id=requestAnimationFrame(step); else fxStop();
  };
  id=requestAnimationFrame(step);
}
let ac;
function playSound(k,delay=0){
  if(!k) return;
  try{
    ac=ac||new (window.AudioContext||window.webkitAudioContext)(); ac.resume();
    const t0=ac.currentTime+.05+delay, note=(f,t,len,v,type)=>{ const o=ac.createOscillator(),g=ac.createGain(); o.type=type; o.frequency.value=f; g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(v,t+.008); g.gain.exponentialRampToValueAtTime(.0001,t+len); o.connect(g).connect(ac.destination); o.start(t); o.stop(t+len) };
    if(k===1) [293.7,311.1,392,440,466.2,587.3,622.3,784].forEach((f,i)=>{ const t=t0+i*.11+(i>5?.12:0); note(f,t,1.5,.16,'triangle'); note(f*2,t,.5,.05,'sine') });
    else for(let i=0;i<5;i++){ const t=t0+i*.16; [2093,2637,4186].forEach((f,j)=>note(f*(1+i*.004),t,.5,.05/(j+1),'sine')) }
  }catch{}
}
