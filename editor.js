/* スタンプとお絵描きの編集画面 */
let ed=null;
function openEditor(card,save){
  const box=$('edit'), host=$('edCard');
  ed={card,items:card.deco.map(i=>[...i]),undo:[],sel:-1,mode:'stamp',pen:0,col:3,w:1,ptr:new Map(),live:null,save};
  box.hidden=false; draw(host,card); host.querySelector('.deco').id='edSvg';
  document.body.style.overflow='hidden'; edMode('stamp'); edDraw(); $('edOk').focus({preventScroll:true});
}
const isLine=i=>typeof i[5]==='string';
const snap=()=>{ ed.undo.push(JSON.stringify(ed.items)); if(ed.undo.length>60) ed.undo.shift() };
function edDraw(){
  let h=decoSvg(ed.items);
  if(ed.live) h+=strokeSvg(ed.pen,ed.col,ed.w,ed.live);
  const s=ed.items[ed.sel];
  if(s&&ed.mode==='stamp') h+=`<g transform="translate(${s[1]} ${s[2]}) rotate(${s[4]})"><rect x="${-13*s[3]}" y="${-13*s[3]}" width="${26*s[3]}" height="${26*s[3]}" fill="none" stroke="#fff" stroke-width="1.300"/><rect x="${-13*s[3]}" y="${-13*s[3]}" width="${26*s[3]}" height="${26*s[3]}" fill="none" stroke="#23407f" stroke-width=".6" stroke-dasharray="2 1.500"/><circle cx="${13*s[3]}" cy="${13*s[3]}" r="3.600" fill="#23407f" stroke="#fff" stroke-width="1"/></g>`;
  $('edSvg').innerHTML=h;
  $('edUndo').disabled=!ed.undo.length; $('edClear').disabled=!ed.items.length; $('edSel').hidden=!(s&&ed.mode==='stamp'); $('edTip').hidden=!!s||ed.mode!=='stamp';
}
function edMode(m){
  ed.mode=m; ed.sel=-1; $('edStamps').hidden=m!=='stamp'; $('edPens').hidden=m!=='pen';
  for(const b of document.querySelectorAll('#edModes button')) b.setAttribute('aria-pressed',b.dataset.m===m);
  edDraw();
}
const pos=e=>{ const r=$('edCard').getBoundingClientRect(); return [(e.clientX-r.left)/r.width*100,(e.clientY-r.top)/r.height*148] };
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const full=()=>JSON.stringify(ed.items).length>MAXDECO-2500||ed.items.length>=780;
function simplify(p,e){
  if(p.length<3) return p; const a=p[0],b=p.at(-1),L=dist(a,b); let m=0,k=0;
  for(let i=1;i<p.length-1;i++){ const q=p[i], t=L?Math.max(0,Math.min(1,((q[0]-a[0])*(b[0]-a[0])+(q[1]-a[1])*(b[1]-a[1]))/L/L)):0, d=dist(q,[a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])]); if(d>m){m=d;k=i} }
  return m>e?[...simplify(p.slice(0,k+1),e).slice(0,-1),...simplify(p.slice(k),e)]:[a,b];
}
function erase(q){ const n=ed.items.filter(i=>!(isLine(i)&&points(i).some((p,k,a)=>{ const b=a[k+1]||p; for(let t=0;t<1;t+=.25) if(dist([p[0]+(b[0]-p[0])*t,p[1]+(b[1]-p[1])*t],q)<2.5+WIDTHS[i[2]]/2) return true; return false }))); if(n.length!==ed.items.length){ if(!ed.erased){ snap(); ed.erased=true } ed.items=n; edDraw() } }
{
  const c=$('edCard');
  c.addEventListener('pointerdown',e=>{
    e.preventDefault(); try{ c.setPointerCapture(e.pointerId) }catch{} const q=pos(e); ed.ptr.set(e.pointerId,q);
    if(ed.mode==='pen'){
      if(ed.ptr.size>1){ ed.live=null; edDraw(); return }
      if(ed.pen===3){ ed.erased=false; erase(q) } else if(full()) toast('これ以上は描けません。「ひとつ戻す」か「消しゴム」で減らしてください'); else { ed.live=[q]; edDraw() }
      return;
    }
    const s=ed.items[ed.sel];
    if(ed.ptr.size===2&&s){ const [a,b]=[...ed.ptr.values()]; ed.pinch={d:dist(a,b),a:Math.atan2(b[1]-a[1],b[0]-a[0]),s:s[3],r:s[4]}; ed.drag=null; return }
    if(s){ const r=s[4]*Math.PI/180,k=13*s[3],h=[s[1]+k*(Math.cos(r)-Math.sin(r)),s[2]+k*(Math.sin(r)+Math.cos(r))]; if(dist(h,q)<6){ snap(); ed.turn={d:dist([s[1],s[2]],q)||1,a:Math.atan2(q[1]-s[2],q[0]-s[1]),s:s[3],r:s[4]}; return } }
    let hit=-1; for(let i=ed.items.length-1;i>=0;i--){ const t=ed.items[i]; if(!isLine(t)&&dist([t[1],t[2]],q)<Math.max(7,11*t[3])){ hit=i; break } }
    ed.sel=hit; if(hit>=0){ const t=ed.items[hit]; ed.drag={dx:t[1]-q[0],dy:t[2]-q[1],moved:false} } edDraw();
  });
  c.addEventListener('pointermove',e=>{
    if(!ed||!ed.ptr.has(e.pointerId)) return; const q=pos(e); ed.ptr.set(e.pointerId,q); const s=ed.items[ed.sel];
    if(ed.mode==='pen'){
      if(ed.pen===3){ erase(q); return }
      if(ed.live){ for(const v of (e.getCoalescedEvents?.()||[]).concat(e)){ const z=pos(v); if(dist(z,ed.live.at(-1))>.4) ed.live.push(z) } edDraw() } return;
    }
    if(!s) return;
    const size=v=>Math.min(5,Math.max(.35,v));
    if(ed.pinch&&ed.ptr.size===2){ const [a,b]=[...ed.ptr.values()]; s[3]=size(ed.pinch.s*dist(a,b)/ed.pinch.d); s[4]=ed.pinch.r+(Math.atan2(b[1]-a[1],b[0]-a[0])-ed.pinch.a)*180/Math.PI }
    else if(ed.turn){ s[3]=size(ed.turn.s*dist([s[1],s[2]],q)/ed.turn.d); s[4]=ed.turn.r+(Math.atan2(q[1]-s[2],q[0]-s[1])-ed.turn.a)*180/Math.PI }
    else if(ed.drag){ if(!ed.drag.moved){ snap(); ed.drag.moved=true } s[1]=num(q[0]+ed.drag.dx,0,100); s[2]=num(q[1]+ed.drag.dy,0,148) }
    edDraw();
  });
  const up=e=>{
    if(!ed) return; ed.ptr.delete(e.pointerId);
    if(ed.live){ if(e.type==='pointerup'){ snap(); ed.items.push([ed.pen,ed.col,ed.w,...packLine(simplify(ed.live,.22))]) } ed.live=null; edDraw() }
    ed.pinch=ed.turn=ed.drag=null; for(const i of ed.items) if(!isLine(i)) for(let k=1;k<5;k++) i[k]=Math.round(i[k]*100)/100;
  };
  c.addEventListener('pointerup',up); c.addEventListener('pointercancel',up);
}
$('edStamps').querySelector('.tray').innerHTML=STAMPS.map((s,i)=>`<button type="button" data-i="${i}" aria-label="${s[0]}のスタンプを貼る"><svg viewBox="-14 -14 28 28" aria-hidden="true">${s[1]}</svg></button>`).join('');
$('edStamps').onclick=e=>{ const b=e.target.closest('[data-i]'); if(!b) return; if(full()) return toast('これ以上は貼れません'); snap(); const n=ed.items.filter(i=>!isLine(i)).length; ed.items.push([+b.dataset.i,34+n*13%36,106+n*7%26,1.1,0]); ed.sel=ed.items.length-1; edDraw() };
$('edColors').innerHTML=PENS.map((c,i)=>`<button type="button" data-c="${i}" aria-label="${PEN_N[i]}" style="--c:${c}"></button>`).join('');
function penUi(){ const p=(q,k,v)=>document.querySelectorAll(q).forEach(b=>b.setAttribute('aria-pressed',+b.dataset[k]===v)); p('#edColors button','c',ed?ed.col:3); p('#edKinds button','p',ed?ed.pen:0); p('#edWidths button','w',ed?ed.w:1); $('edColors').hidden=$('edWidths').hidden=ed&&ed.pen===3 }
$('edPens').onclick=e=>{ const b=e.target.closest('button'); if(!b) return; const d=b.dataset; if(d.c) ed.col=+d.c; if(d.p) ed.pen=+d.p; if(d.w) ed.w=+d.w; penUi() };
$('edModes').onclick=e=>{ const m=e.target.closest('button')?.dataset.m; if(m){ edMode(m); penUi() } };
const tweak=f=>()=>{ const s=ed.items[ed.sel]; if(!s) return; snap(); f(s); edDraw() };
$('edBig').onclick=tweak(s=>s[3]=Math.min(5,s[3]*1.2)); $('edSmall').onclick=tweak(s=>s[3]=Math.max(.35,s[3]/1.2)); $('edTurn').onclick=tweak(s=>s[4]=(s[4]+15)%360);
$('edFront').onclick=tweak(()=>{ ed.items.push(ed.items.splice(ed.sel,1)[0]); ed.sel=ed.items.length-1 }); $('edDel').onclick=tweak(()=>{ ed.items.splice(ed.sel,1); ed.sel=-1 });
$('edUndo').onclick=()=>{ ed.items=JSON.parse(ed.undo.pop()); ed.sel=-1; edDraw() };
$('edClear').onclick=()=>{ snap(); ed.items=[]; ed.sel=-1; edDraw(); toast('全部消しました。「ひとつ戻す」で戻せます') };
function shutEditor(ok){ const e=ed; $('edit').hidden=true; document.body.style.overflow=''; ed=null; if(ok) e.save(e.items) }
$('edOk').onclick=()=>shutEditor(true); $('edNo').onclick=()=>{ if(!ed.undo.length||confirm('ここでの変更を残さずに閉じますか？')) shutEditor(false) };
addEventListener('keydown',e=>{
  if(!ed) return; const s=ed.items[ed.sel], m={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
  if(s&&m){ e.preventDefault(); snap(); s[1]=num(s[1]+m[0]*2,0,100); s[2]=num(s[2]+m[1]*2,0,148); edDraw() } else if(s&&(e.key==='Delete'||e.key==='Backspace')){ e.preventDefault(); $('edDel').click() }
});
