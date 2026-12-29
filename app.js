const $ = id => document.getElementById(id);
const el = (t,p={},...c) => { const e=Object.assign(document.createElement(t),p); e.append(...c); return e };
const DEMO = !window.FIREBASE_CONFIG;

/* ---- おためし用（この画面の中だけで動く） ---- */
function demoBackend(){
  const ny = new Date(new Date().getFullYear()+1,0,1).getTime();
  const s = {me:null, friends:[{uid:'a',name:'あおい'},{uid:'b',name:'ゆうた'},{uid:'c',name:'りん'}], sent:[],
    inbox:[{id:'1',from:'a',fromName:'あおい',at:Date.now()-6e4,opened:false,env:7},{id:'2',from:'b',fromName:'ゆうた',at:ny,opened:false,env:1}]};
  const bodies = {1:{msg:'去年はカフェめぐり楽しかったね！\n今年もいろんなところ行こう。',design:7,greet:1,font:2,fx:1,open:2,sound:0,deco:[[14,12,16,.7,-12],[16,14,84,.7,0]]},2:{msg:'今年もよろしく！',design:11,greet:2,fx:3,open:3}};
  let user=()=>{}, tell=()=>{};
  const go = name => { s.me={uid:'me',name,code:'otameshi2345'}; user('me') };
  return {
    onUser(cb){ user=cb; cb(null) }, async signup(n){ go(n) }, async login(id){ go(id.slice(0,12)) }, async logout(){ user(null) },
    watch(_,cb){ tell=()=>cb({...s}); tell(); return ()=>{} },
    async invite(){ return null }, async befriend(){}, async unfriend(u){ s.friends=s.friends.filter(f=>f.uid!==u); tell() },
    async send(to,me,at,card){ const id=String(Math.random()); s.sent=[...s.sent,{id,to:to.uid,toName:to.name,at,opened:false}]; bodies[id]=card; tell() },
    async body(id){ return bodies[id] }, async opened(id){ s.inbox=s.inbox.map(l=>l.id===id?{...l,opened:true}:l); tell() },
    async cancel(id){ s.sent=s.sent.filter(l=>l.id!==id); tell() }
  };
}
const api = DEMO ? demoBackend() : createFirebaseBackend(window.FIREBASE_CONFIG);
$('demo').hidden = !DEMO; $('aDemo').hidden = !DEMO;

/* ---- 共通 ---- */
let st=null, off=()=>{}, pending=null, signupMode=true;
const base = () => location.href.split(/[?#]/)[0];
let tt; const toast = s => { $('toast').textContent=s; $('toast').hidden=false; clearTimeout(tt); tt=setTimeout(()=>$('toast').hidden=true,3200) };
const why = e => {
  const c=String(e&&e.code||'');
  if(c.includes('email-already')) return 'このIDは使われています。別のIDにしてください。';
  if(c.includes('invalid-credential')||c.includes('wrong-password')||c.includes('user-not-found')) return 'IDかパスワードが違います。';
  if(c.includes('too-many')) return '続けて間違えたため、一時的に止まっています。少し待ってから試してください。';
  if(c.includes('operation-not-allowed')) return 'Firebaseで「メール/パスワード」のログインが有効になっていません。';
  if(c.includes('api-key')) return 'config.js の設定が正しくありません。';
  if(c.includes('permission')) return '許可されませんでした。Firestoreのルールが公開されているか確認してください。';
  if(c.includes('network')||c.includes('unavailable')) return 'つながりません。電波のよいところで試してください。';
  return 'うまくいきませんでした。もう一度試してください。'+(c?`（${c}）`:'');
};
const envSvg = () => $('envT').content.cloneNode(true);
const dress = (e,i) => { const v=ENVS[int(i,ENVS.length)]; e.style.setProperty('--p',v.p); e.style.setProperty('--f',v.f); e.style.setProperty('--a',v.a); e.style.setProperty('--b',v.b); e.style.setProperty('--i',v.i); return e };
$('hero').append(envSvg()); $('env').append(envSvg(), el('span',{className:'name',id:'oN'}));
async function sendLink(text,url){
  if(navigator.share){ try{ await navigator.share({text,url}); return }catch(e){ if(e.name==='AbortError') return } }
  try{ await navigator.clipboard.writeText(text+'\n'+url); toast('リンクをコピーしました。LINEなどに貼って送ってください') }
  catch{ prompt('このリンクをコピーしてください',url) }
}

/* ---- 登録とログイン ---- */
function mode(s){
  signupMode=s; $('nameF').hidden=!s; $('aErr').hidden=true;
  $('aGo').textContent = s?'はじめる':'ログイン'; $('aSwap').textContent = s?'登録したことがある人はログイン':'はじめての人は登録';
  $('idH').hidden=$('pwH').hidden=!s; $('aPw').autocomplete = s?'new-password':'current-password';
}
mode(true); $('aSwap').onclick=()=>mode(!signupMode);
$('aDemo').onclick=()=>api.signup('なつき');
$('auth').onsubmit = async e => {
  e.preventDefault();
  const n=$('aName').value.trim(), id=$('aId').value.trim().toLowerCase(), pw=$('aPw').value;
  const bad = signupMode&&!n ? ['aName','名前を入れてください。'] : !/^[a-z0-9_]{4,20}$/.test(id) ? ['aId','IDは半角の英数字と _ で、4〜20文字にしてください。'] : pw.length<8 ? ['aPw','パスワードは8文字以上です。'] : null;
  const err = m => { $('aErr').textContent=m; $('aErr').hidden=false };
  if(bad){ err(bad[1]); $(bad[0]).focus(); return }
  $('aErr').hidden=true; $('aGo').disabled=true;
  try{ await (signupMode ? api.signup(n,id,pw) : api.login(id,pw)); $('aPw').value='' }catch(x){ err(why(x)) }
  $('aGo').disabled=false;
};
$('out').onclick=()=>{ if(confirm('ログアウトしますか？ もう一度入るには、IDとパスワードが必要です。')) api.logout() };

/* ---- 画面の切り替え ---- */
function view(v){
  for(const x of ['post','write','friend']) $('v-'+x).hidden = x!==v;
  document.querySelectorAll('#tabs button').forEach(b=> b.dataset.v===v ? b.setAttribute('aria-current','page') : b.removeAttribute('aria-current'));
  scrollTo(0,0); if(v==='write') refresh();
}
document.querySelectorAll('#tabs button').forEach(b=>b.onclick=()=>view(b.dataset.v));

/* ---- ポスト ---- */
const remain = t => { const m=Math.ceil((t-Date.now())/6e4); return m>=1440?`あと${Math.floor(m/1440)}日`:m>=60?`あと${Math.floor(m/60)}時間`:`あと${m}分` };
let shown='';
function post(){
  if(!st) return;
  const now=Date.now(), key=JSON.stringify([st.inbox.map(l=>[l.id,l.opened,l.at>now?remain(l.at):0]),st.sent.map(l=>[l.id,l.opened,l.at>now])]);
  if(key===shown) return; shown=key;
  const rank = l => l.opened?2:l.at>now?1:0;
  const inb=[...st.inbox].sort((a,b)=>rank(a)-rank(b)||(rank(a)===2?b.at-a.at:a.at-b.at));
  $('inE').hidden=inb.length>0;
  $('inbox').replaceChildren(...inb.map(l=>{
    const can=l.at<=now, name=el('span',{className:'name',textContent:l.fromName}); name.style.fontSize=Math.min(12,58/l.fromName.length)+'cqw';
    const b=el('button',{type:'button',className:'letter'+(l.opened?' read':can?' can':'')},
      el('span',{className:'mini'},dress(el('span',{className:'env'},envSvg(),name),l.env)),
      el('span',{},el('b',{textContent:l.fromName+'から'}),el('small',{textContent:l.opened?'もう一度読む':can?'ひらけます':remain(l.at)})));
    b.onclick=()=>receive({from:l.fromName,to:st.me.name,at:l.at,uid:l.from,env:l.env},()=>api.body(l.id),()=>l.opened||api.opened(l.id).catch(()=>{}));
    return b;
  }));
  $('sentS').hidden=!st.sent.length;
  $('sent').replaceChildren(...[...st.sent].sort((a,b)=>b.at-a.at).map(l=>{
    const wait=l.at>now, li=el('li',{},el('div',{textContent:l.toName+'へ'},el('small',{textContent:wait?`${when(l.at)}に届きます`:l.opened?'開封ずみ':'届いています。まだ開いていません'})));
    if(wait){ const b=el('button',{type:'button',className:'sub',textContent:'取り消す'}); b.onclick=async()=>{ if(confirm(`${l.toName}への年賀状を取り消しますか？ もとに戻せません。`)) try{ await api.cancel(l.id); toast('取り消しました') }catch(e){ toast(why(e)) } }; li.append(b) }
    return li;
  }));
}
setInterval(post,1000);

/* ---- フレンド ---- */
function friends(){
  $('who').textContent=`${st.me.name}としてログインしています`;
  $('frE').hidden=st.friends.length>0;
  $('friends').replaceChildren(...st.friends.map(f=>{
    const w=el('button',{type:'button',className:'sub',textContent:'書く'}), x=el('button',{type:'button',className:'sub',textContent:'解除'});
    w.onclick=()=>{ pick([f.uid]); view('write') };
    x.onclick=async()=>{ if(confirm(`${f.name}とのフレンドを解除しますか？ おたがいに送れなくなります。`)) try{ await api.unfriend(f.uid); toast('解除しました') }catch(e){ toast(why(e)) } };
    return el('li',{},el('div',{textContent:f.name}),el('span',{},w,' ',x));
  }));
}
$('inv').onclick=()=> DEMO ? toast('おためしモードでは招待できません') : sendLink(`${st.me.name}と「posteria」で年賀状を交換しよう`, base()+'?openExternalBrowser=1#f='+st.me.code);
async function tryBefriend(){
  if(!pending||!st) return;
  const {code,inv}=pending; pending=null; try{ sessionStorage.removeItem('inv') }catch{}
  if(inv.uid===st.me.uid) return toast('自分の招待リンクです。友達に送ってください');
  if(st.friends.some(f=>f.uid===inv.uid)) return toast(`${inv.name}とはもうフレンドです`);
  if(!confirm(`${inv.name}とフレンドになりますか？`)) return;
  try{ await api.befriend(code,inv,st.me); toast(`${inv.name}とフレンドになりました`); view('friend') }catch(e){ toast(why(e)) }
}

/* ---- 書く ---- */
const radios = (box,name,items) => box.innerHTML = items.map((h,i)=>`<label><input type="radio" name="${name}" value="${i}" ${i?'':'checked'}>${h}</label>`).join('');
const words = a => a.map(g=>`<span class="word">${g}</span>`);
const artSvg = (d,p) => `<span class="art"><svg viewBox="0 0 100 148" role="img" aria-label="${DESIGNS[d].name}">${paperSvg(d,p)}</svg></span>`;
radios($('designs'),'design',DESIGNS.map((_,i)=>artSvg(i,0)));
radios($('papers'),'paper',PAPERS.map((c,i)=>`<span class="sw${i?'':' o'}" style="--c:${c}" role="img" aria-label="${PAPER_N[i]}"></span>`));
radios($('greets'),'greet',words([...GREETS,'自分で書く']));
radios($('fonts'),'font',FONTS.map(f=>`<span class="word" style='font-family:${f[1]}'>${f[0]}</span>`));
radios($('envs'),'env',ENVS.map(e=>`<span class="ev" role="img" aria-label="${e.n}"></span>`));
document.querySelectorAll('.ev').forEach((e,i)=>e.append(dress(el('span',{className:'env'},envSvg()),i)));
radios($('opens'),'open',words(OPENS)); radios($('fxs'),'fx',words(FXS)); radios($('sounds'),'sound',words(SOUNDS));
const NAMES=['design','paper','greet','font','env','open','fx','sound'];
const choose = (n,v) => { const i=document.querySelector(`[name=${n}][value="${v}"]`); if(i) i.checked=true };
const chosen = n => +document.querySelector(`[name=${n}]:checked`).value;
choose('fx',1);
let deco=[];
function tab(p){ document.querySelectorAll('#seg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.p===p)); document.querySelectorAll('.panel').forEach(e=>e.hidden=e.dataset.p!==p) }
$('seg').onclick=e=>{ const p=e.target.closest('button')?.dataset.p; if(p) tab(p) }; tab('design');
$('pv').onclick=$('deco').onclick=()=>openEditor(val(),d=>{ deco=d; refresh(); keep() });
$('omakase').onclick=()=>{ const r=n=>Math.random()*n|0; choose('design',r(DESIGNS.length-1)); choose('paper',r(3)?0:r(PAPERS.length)); choose('greet',r(GREETS.length)); choose('font',r(FONTS.length)); choose('env',r(ENVS.length)); choose('open',r(OPENS.length)); choose('fx',1+r(FXS.length-1)); refresh(); keep() };
// 書きかけは端末に残す
const DK='gantan-draft';
const keep = () => { try{ localStorage.setItem(DK,JSON.stringify({c:NAMES.map(chosen),own:$('own').value,msg:$('msg').value,deco})) }catch{} };
$('msg').value='去年はいっぱい遊んでくれてありがとう。\n今年もたくさん会おうね。';
{ const n=new Date(), d = n.getMonth()===0&&n.getDate()<=15 ? n : new Date(n.getFullYear()+1,0,1); $('at').value=new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,16) }
try{ const d=JSON.parse(localStorage.getItem(DK)); if(d){ NAMES.forEach((n,i)=>choose(n,d.c[i])); $('own').value=d.own||''; $('msg').value=d.msg; deco=clean({deco:d.deco}).deco } }catch{}
const picked = () => [...document.querySelectorAll('[name=to]:checked')].map(i=>i.value);
function pick(on=picked()){
  $('tos').replaceChildren(...[...st.friends,{uid:'*',name:'フレンド以外'}].map(f=>
    el('label',{},el('input',{type:'checkbox',name:'to',value:f.uid,checked:on.includes(f.uid)}),el('span',{className:'word',textContent:f.name}))));
  refresh();
}
const val = () => { const g=chosen('greet'); return { from:st?.me.name||'', msg:$('msg').value.trim(), design:chosen('design'), paper:chosen('paper'), greet:g===GREETS.length?$('own').value.trim():g, font:chosen('font'), env:chosen('env'), open:chosen('open'), fx:chosen('fx'), sound:chosen('sound'), deco, at:new Date($('at').value).getTime() } };
function refresh(){
  const d=val(), p=picked(), n=p.filter(x=>x!=='*').length, link=p.includes('*');
  draw($('pv'),d);
  $('linkF').hidden=!link; $('ownF').hidden=chosen('greet')!==GREETS.length;
  $('left').textContent=`あと${140-$('msg').value.length}文字`;
  $('atH').textContent=isNaN(d.at)?'':d.at<=Date.now()?'過ぎた日時なので、すぐに届きます。':`${when(d.at)}に届きます。`;
  $('go').textContent = n ? (link?`${n}人に予約して、リンクもつくる`:`${n}人に予約する`) : link?'リンクをつくる':'予約する';
}
$('f').oninput=e=>{ $('err').hidden=true; refresh(); keep(); if(e.target.name==='fx') playFx(chosen('fx'),2600); if(e.target.name==='sound') playSound(chosen('sound')) };
$('f').onsubmit=async e=>{
  e.preventDefault();
  const d=val(), p=picked(), link=p.includes('*'), list=st.friends.filter(f=>p.includes(f.uid)), name=$('to').value.trim();
  const err=m=>{ $('err').textContent=m; $('err').hidden=false };
  if(!p.length) return err('送る相手を選んでください。');
  if(link&&!name){ err('リンクで送る相手の名前を入れてください。'); $('to').focus(); return }
  if(isNaN(d.at)) return err('届ける日時を選んでください。');
  if(d.at>Date.now()+365*864e5) return err('届ける日時は1年以内にしてください。');
  const url=link&&base()+'#c='+enc({...d,to:name});
  if(link&&url.length>8000) return err('お絵描きが多くて、リンクでは送れません。線を減らすか、フレンドだけに送ってください。');
  $('go').disabled=true;
  const res=await Promise.allSettled(list.map(f=>api.send(f,st.me,d.at,d)));
  $('go').disabled=false;
  const ng=list.filter((_,i)=>res[i].status==='rejected');
  if(ng.length){ pick([...ng.map(f=>f.uid),...(link?['*']:[])]); return err(`${ng.map(f=>f.name).join('、')}に送れませんでした。${why(res.find(r=>r.status==='rejected').reason)}`) }
  if(link) await sendLink(`${name}へ年賀状を送ったよ`+(d.at>Date.now()?`。${when(d.at)}になったら開けます`:''), url);
  if(list.length){ toast(d.at>Date.now()?`${list.length}人に予約しました`:`${list.length}人に送りました`); view('post') }
  $('to').value=''; pick([]);
};
$('try').onclick=()=>{ const d=val(); receive({from:d.from,to:st.friends.find(f=>picked().includes(f.uid))?.name||$('to').value.trim()||'あおい',at:0,env:d.env},async()=>d,null,true) };

/* ---- ひらく ---- */
let timer, focusBack, fxT;
function receive(l,load,done,trial){
  clearInterval(timer); focusBack=document.activeElement;
  $('open').hidden=false; $('open').className=''; document.querySelectorAll('.half').forEach(h=>h.remove()); dress($('env'),l.env); $('open').scrollTop=0;
  try{ history.pushState({open:1},'') }catch{}
  $('oN').textContent=l.to+'へ'; $('oN').style.fontSize=Math.min(11,58/(l.to.length+1))+'cqw';
  $('oT').textContent=`${l.from}から年賀状が届いています`;
  $('oc').replaceChildren(); $('oc').setAttribute('aria-hidden','true'); $('reply').hidden=true; $('oP').textContent='';
  $('env').setAttribute('aria-label',`${l.to}への封筒`); $('oT').focus({preventScroll:true});
  const tick=()=>{
    const r=l.at-Date.now(), ok=r<=0;
    $('env').disabled=!ok; $('oB').hidden=!ok; $('count').hidden=ok; $('open').classList.toggle('ready',ok);
    if(ok){ clearInterval(timer); $('oP').textContent=''; return }
    const s=Math.ceil(r/1000), p=[[Math.floor(s/86400),'日'],[Math.floor(s/3600)%24,'時間'],[Math.floor(s/60)%60,'分'],[s%60,'秒']];
    while(p.length>1&&!p[0][0]) p.shift();
    $('count').replaceChildren(...p.map(([n,u])=>el('span',{textContent:n},el('small',{textContent:u}))));
    $('oP').textContent=`${when(l.at)}に開けます。`;
  };
  timer=setInterval(tick,1000); tick();
  let working=false;
  $('env').onclick=$('oB').onclick=async()=>{
    if(working) return; working=true; $('oB').disabled=true;
    try{
      const raw=await load(); if(!raw) throw 0; const c=clean(raw);
      draw($('oc'),{...c,from:l.from});
      $('open').classList.remove('ready'); $('open').classList.add('opened','o'+c.open);
      if(c.open===2&&!calm()) for(const k of ['l','r']){ const h=$('env').cloneNode(true); h.removeAttribute('id'); h.querySelectorAll('[id]').forEach(x=>x.removeAttribute('id')); h.className='env half '+k; h.disabled=true; h.setAttribute('aria-hidden','true'); h.style.clipPath=k==='l'?'inset(0 50% 0 -5%)':'inset(0 -5% 0 50%)'; $('env').after(h) }
      playSound(c.sound,.9); clearTimeout(fxT); fxT=setTimeout(()=>playFx(c.fx),1300);
      $('env').disabled=true; $('oB').hidden=true; $('oT').textContent=`${l.from}からの年賀状`; $('oc').removeAttribute('aria-hidden');
      $('reply').hidden = trial || !st || !(l.link || st.friends.some(f=>f.uid===l.uid));
      done&&done();
    }catch(e){ $('oP').textContent=String(e&&e.code).includes('permission')?'まだ開けません。少し待ってから、もう一度押してください。':'開けませんでした。電波のよいところで、もう一度押してください。' }
    working=false; $('oB').disabled=false;
  };
  $('reply').onclick=()=>{ closeOpen(); pick([l.link?'*':l.uid]); if(l.link) $('to').value=l.from; view('write') };
}
function shut(){ clearInterval(timer); clearTimeout(fxT); fxStop(); if($('open').hidden) return; $('open').hidden=true; focusBack?.isConnected&&focusBack.focus({preventScroll:true}) }
const closeOpen=()=>{ shut(); if(history.state?.open) history.back() };
$('back').onclick=closeOpen;
addEventListener('popstate',shut);
addEventListener('keydown',e=>{ if(e.key==='Escape'&&!$('open').hidden) closeOpen() });

/* ---- ホーム画面に追加 ---- */
const alone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
const hid = (()=>{ try{ return localStorage.getItem('inst') }catch{} })();
if(!alone&&!hid&&!DEMO&&/iPhone|iPad/.test(navigator.userAgent)){ $('inst').hidden=false; $('instP').textContent='Safariの共有ボタンから「ホーム画面に追加」を選んでください。追加したアプリでは、もう一度ログインが必要です。' }
let ask; addEventListener('beforeinstallprompt',e=>{ if(hid) return; e.preventDefault(); ask=e; $('instP').hidden=true; $('inst').hidden=$('instB').hidden=false });
$('instB').onclick=async()=>{ ask.prompt(); await ask.userChoice; $('inst').hidden=true };
$('instX').onclick=()=>{ $('inst').hidden=true; try{ localStorage.setItem('inst','1') }catch{} };

/* ---- はじまり ---- */
api.onUser(uid=>{
  off(); off=()=>{}; st=null; shown='';
  $('welcome').hidden=!!uid; $('app').hidden=$('tabs').hidden=!uid;
  if(!uid) return;
  view('post');
  off=api.watch(uid,s=>{ const first=!st; st=s; post(); friends(); pick(); if(first) tryBefriend() },e=>toast(why(e)));
});
async function route(){
  const h=location.hash; if(!h) return;
  history.replaceState(null,'',base());
  if(h.startsWith('#c=')){
    const d=dec(h.slice(3));
    return d ? receive({...d,link:true},async()=>d) : toast('年賀状のリンクが途中で切れています。もう一度送ってもらってください');
  }
  if(h.startsWith('#f=')&&!DEMO) try{ sessionStorage.setItem('inv',h.slice(3)) }catch{ return invited(h.slice(3)) }
  await invited();
}
async function invited(c){
  let code=c; if(!code) try{ code=sessionStorage.getItem('inv') }catch{}
  if(!code||DEMO||!/^[a-z0-9]{12}$/.test(code)) return;
  try{
    const inv=await api.invite(code); if(!inv) return toast('この招待リンクは使えません。もう一度送ってもらってください');
    pending={code,inv}; $('lead').textContent=`${inv.name}から招待が届いています。登録するとフレンドになれます。`; tryBefriend();
  }catch(e){ toast(why(e)) }
}
addEventListener('hashchange',route);
if(location.hash) route(); else invited();
if('serviceWorker' in navigator && location.protocol==='https:') navigator.serviceWorker.register('sw.js').catch(()=>{});
