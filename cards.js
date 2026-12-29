/* はがきの絵柄・スタンプ・描画、リンク版の変換 */
const T=(s,x,y,k=1,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${s}</g>`;
const N='#23407f', PETALS=[0,72,144,216,288];
const face=(y=0,c=N,w=3)=>`<circle cx="${-w}" cy="${y}" r="1.1" fill="${c}"/><circle cx="${w}" cy="${y}" r="1.1" fill="${c}"/><path d="M-1.600 ${y+2.4}q1.600 1.700 3.200 0" stroke="${c}" stroke-width=".9" fill="none" stroke-linecap="round"/>`;
const cheeks=(y,w,c='#f28ba5')=>`<circle cx="${-w}" cy="${y}" r="1.500" fill="${c}"/><circle cx="${w}" cy="${y}" r="1.500" fill="${c}"/>`;
const flower=c=>`<g fill="${c}">${PETALS.map(a=>`<circle cy="-5" r="4.400" transform="rotate(${a})"/>`).join('')}</g><g stroke="#ffc93c" stroke-width=".9" stroke-linecap="round">${PETALS.map(a=>`<path d="M0 0V-4.600" transform="rotate(${a+36})"/>`).join('')}</g><circle r="1.500" fill="#ffc93c"/>`;
const daruma=(c='#d8344f')=>`<path d="M0-10C8-10 11-3 10 3 9 9 5 10 0 10S-9 9-10 3C-11-3-8-10 0-10Z" fill="${c}"/><ellipse cy="-2.500" rx="6.600" ry="5" fill="#fff1e6"/><path d="M-5-5.200q2-1.600 3.600-.4M5-5.200q-2-1.600-3.600-.4" stroke="${N}" stroke-width="1.100" fill="none" stroke-linecap="round"/><circle cx="-2.700" cy="-2.600" r="1.200" fill="${N}"/><circle cx="2.700" cy="-2.600" r="1.200" fill="${N}"/><path d="M-1.400.2q1.400 1.300 2.800 0" stroke="${N}" stroke-width=".9" fill="none" stroke-linecap="round"/><path d="M-6 5.500q2-2 2 2M6 5.500q-2-2-2 2M0 4.500V8.500" stroke="#ffc93c" stroke-width="1.300" fill="none" stroke-linecap="round"/>`;
const cat=(c='#fff')=>`<path d="M-8.500-1-7.800-9.500-2.500-6.500H2.500L7.800-9.500 8.500-1Z" fill="${c}"/><ellipse cy="1" rx="9.300" ry="8" fill="${c}"/><path d="M3-6.800 7.800-9.500 8.600-1Q4-2 3-6.800" fill="#e8914a"/>${face(.5,N,3.4)}${cheeks(3,5.600)}<path d="M-9 2l-3-.6M-9 4l-3 .6M9 2l3-.6M9 4l3 .6" stroke="${N}" stroke-width=".6" stroke-linecap="round"/>`;
const crane=(c='#fff',d='#e3e8f6')=>`<path d="M-1 3-12-4-8 5Z" fill="${d}"/><path d="M-3 4 3 4 0 9Z" fill="${d}"/><path d="M-4 4 2-10 5 4Z" fill="${c}"/><path d="M1 4 9-8 5 4Z" fill="${d}"/><path d="M3 4 12-3 14-1 11-.8 5 6Z" fill="${c}"/>`;
const kado=`<g stroke="#2f7d58" stroke-width=".7"><path d="M-6 6V-4L-2-7V6Z" fill="#8cc474"/><path d="M2 6V-4L6-1V6Z" fill="#8cc474" transform="translate(0 -3)"/><path d="M-2 6V-8L2-12V6Z" fill="#a6d68c"/></g><g fill="#2f7d58"><circle cx="-6" cy="3" r="3.200"/><circle cx="6" cy="3" r="3.200"/><circle cy="4" r="3.600"/></g>${T(flower('#f28ba5'),-3,3,.32)}${T(flower('#fff'),4,4,.3)}<path d="M-7 5H7L6 12H-6Z" fill="#e5b27a"/><path d="M-6.800 7.500H6.800M-6.500 9.500H6.500" stroke="#d8344f" stroke-width=".9"/>`;
const lion=`<path d="M-11 9Q-14-9 0-10 14-9 11 9Z" fill="#2f7d58"/><g fill="#fff"><circle cx="-10" cy="4" r="1.300"/><circle cx="10" cy="4" r="1.300"/><circle cx="-8.500" cy="-4" r="1.300"/><circle cx="8.500" cy="-4" r="1.300"/></g><path d="M-7.500-3Q-8-7 0-7.500 8-7 7.500-3L7 6Q0 9-7 6Z" fill="#d8344f"/><circle cx="-3.500" cy="-2.500" r="2.300" fill="#ffc93c"/><circle cx="3.500" cy="-2.500" r="2.300" fill="#ffc93c"/><circle cx="-3.500" cy="-2.500" r="1" fill="${N}"/><circle cx="3.500" cy="-2.500" r="1" fill="${N}"/><path d="M-2 1Q0-1 2 1" stroke="${N}" stroke-width="1" fill="none"/><rect x="-5.500" y="2.800" width="11" height="3" rx=".6" fill="#ffc93c"/><path d="M-3 2.800v3M0 2.800v3M3 2.800v3" stroke="#d8344f" stroke-width=".6"/>`;
const mochi=`<path d="M-9 7H9L7.500 11H-7.500Z" fill="#e5b27a"/><ellipse cy="4" rx="10" ry="4.500" fill="#fff"/><ellipse cy="-1.500" rx="7.300" ry="4" fill="#fff"/><path d="M-6.800 0Q0 3.600 6.800 0" stroke="#ead5dc" stroke-width=".9" fill="none"/><circle cy="-7.500" r="3" fill="#ff8a24"/><path d="M0-10.300q2.500-2.600 5-1-2 2.300-5 1" fill="#2f7d58"/>${face(3.500,'#7a2036')}${cheeks(5,5)}`;
const sheep=`<g fill="#fff"><circle cx="-6" cy="-5" r="4.500"/><circle cy="-7.500" r="5"/><circle cx="6" cy="-5" r="4.500"/><circle cx="-8.500" cy="1" r="4"/><circle cx="8.500" cy="1" r="4"/><circle cx="-6" cy="6" r="4.500"/><circle cx="6" cy="6" r="4.500"/><circle cy="8" r="4"/></g><ellipse cx="-8.500" cy="0" rx="3.600" ry="1.900" fill="#f0b79c" transform="rotate(20 -8.500 0)"/><ellipse cx="8.500" cy="0" rx="3.600" ry="1.900" fill="#f0b79c" transform="rotate(-20 8.500 0)"/><ellipse cy="1.500" rx="6.300" ry="6.500" fill="#ffe1d0"/><g fill="#fff"><circle cx="-3" cy="-4.500" r="2.800"/><circle cx="2.500" cy="-4.500" r="3"/></g>${face(1.200)}${cheeks(3.500,4.300)}`;
const mikan=`<circle cy="1" r="8.500" fill="#ff9a2e"/><path d="M0-7q5-6 9.500-2-4 5-9.500 2" fill="#2f7d58"/>${face(1)}${cheeks(3.300,5.300,'#f2643a')}`;
const fuji=`<path d="M-12 8-3.500-7Q0-9 3.500-7L12 8Z" fill="#3a5ba6"/><path d="M-3.500-7Q0-9 3.500-7L6.500-1.600 3.500-3 1.500 0-1-2.600-3.500.2-6.500-1.700Z" fill="#fff"/>${face(3.500,'#fff')}`;
const seal=t=>`<rect x="-9" y="-9" width="18" height="18" rx="2.500" fill="#d8344f"/><text y="5" text-anchor="middle" font-size="14" font-weight="700" fill="#fff" font-family="Kaisei Decol,Noto Serif CJK JP,serif">${t}</text>`;
const knot=`<g fill="none" stroke-width="1.500" stroke-linecap="round"><path stroke="#d8344f" d="M0 0C-4-10-14-10-13-3-12 3-4 3 0 0 4-10 14-10 13-3 12 3 4 3 0 0M0 0C-2 3-5 6-6 11"/><path stroke="#ffc93c" d="M0 0C-4-7-10.500-7-10-3-9.500 1-4 2 0 0 4-7 10.500-7 10-3 9.500 1 4 2 0 0M0 0C2 3 5 6 6 11"/></g>`;
const STAMPS=[
  ['ひつじ',sheep],['みかん',mikan],['梅',flower('#f28ba5')],['富士山',fuji],['だるま',daruma()],['おもち',mochi],['ねこ',cat()],['折り鶴',crane()],['門松',kado],['獅子舞',lion],
  ['扇',`<path d="M0 9-11-3Q0-13 11-3Z" fill="#d8344f"/><path d="M0 9-4.500-1Q0-3 4.500-1Z" fill="#ffc93c"/><path d="M0 9-6.500-6.300M0 9-2.200-7.800M0 9 2.200-7.800M0 9 6.500-6.300" stroke="#fff" stroke-width=".6"/><circle cy="8.500" r="1.200" fill="${N}"/>`],
  ['鈴',`<path d="M-3-7Q0-13 3-7" stroke="#d8344f" stroke-width="1.700" fill="none"/><circle cy="1" r="8" fill="#ffc93c"/><path d="M-8 0H8" stroke="#c98f14" stroke-width="1.200"/><circle cy="4" r="1.500" fill="${N}"/><path d="M0 4V9" stroke="${N}" stroke-width="1.200"/>`],
  ['羽根',`<path d="M0 4C-9-1-9-9-5-10-2-9 0-4 0 4" fill="#f28ba5"/><path d="M0 4C9-1 9-9 5-10 2-9 0-4 0 4" fill="#63b3d1"/><path d="M0 4C-4-4-3-11 0-12 3-11 4-4 0 4" fill="#ffc93c"/><circle cy="6.500" r="3.200" fill="${N}"/>`],
  ['お年玉',`<rect x="-7" y="-10" width="14" height="20" rx="1" fill="#fff"/><path d="M-7-10H7V-7L0-4-7-7Z" fill="#d8344f"/><path d="M-7 3H7" stroke="#ffc93c" stroke-width="1.300"/>${T(flower('#f28ba5'),0,3,.42)}`],
  ['ハート',`<path d="M0 9C-14-1-9-10-4-9-1.500-8.500 0-6 0-5 0-6 1.500-8.500 4-9 9-10 14-1 0 9Z" fill="#ee5c80"/><path d="M-6-3q0-3 2.500-3" stroke="#fff" stroke-width="1.300" fill="none" stroke-linecap="round"/>`],
  ['星',`<path d="M0-10 3-3.500 10-3 4.800 1.600 6.400 8.800 0 5-6.400 8.800-4.800 1.600-10-3-3-3.500Z" fill="#ffc93c" stroke="#ffc93c" stroke-width="1.500" stroke-linejoin="round"/>${face(0)}`],
  ['きらきら',`<path d="M-2-9Q-1 0 8 1-1 2-2 11-3 2-12 1-3 0-2-9Z" fill="#ffc93c"/><path d="M8-11Q8.500-6.500 12-6 8.500-5.500 8-1 7.500-5.500 4-6 7.500-6.500 8-11Z" fill="#fff"/>`],
  ['水引',knot],['寿',seal('寿')],['福',seal('福')],['祝',seal('祝')],
  ['わーい',`<path d="M-11-8H11Q13-8 13-6V4Q13 6 11 6H0L-4 10V6H-11Q-13 6-13 4V-6Q-13-8-11-8Z" fill="#fff"/><text y="1.800" text-anchor="middle" font-size="6.500" font-weight="700" fill="#d8344f" font-family="Zen Maru Gothic,Noto Sans CJK JP,sans-serif">わーい</text>`],
  ['椿',`<path d="M-11 3Q-9-4-3 0M11 3Q9-4 3 0" fill="#2f7d58"/><g fill="#d8344f">${PETALS.map(a=>`<ellipse cy="-4.500" rx="4.800" ry="4.500" transform="rotate(${a})"/>`).join('')}</g><circle r="3" fill="#ffc93c"/><circle r="1.300" fill="#fff"/>`],
  ['雪だるま',`<circle cy="4.500" r="6.500" fill="#fff"/><circle cy="-4" r="5" fill="#fff"/><path d="M-4.500-7.500-3-12H3L4.500-7.500Z" fill="#d8344f"/><path d="M-4.500 0Q0 2.500 4.500 0L5 2.500 6 6 3.500 6 3 2.400Q0 3.500-4.500 2Z" fill="#63b3d1"/>${face(-4.500,N,2)}`]
];

const bg=c=>`<rect width="100" height="148" fill="${c}"/>`;
const burst=(x,y,r,c)=>`<g transform="translate(${x} ${y})" stroke="${c}" stroke-width="1.200" stroke-linecap="round">${[...Array(14)].map((_,i)=>`<path d="M0 ${-r*.35}V${-r*(i%2?.78:1)}" transform="rotate(${i*360/14})"/>`).join('')}</g>`;
const wave=(()=>{let s='';for(let r=0;r<5;r++)for(let i=-1;i<7;i++){const x=i*18+(r%2?9:0),y=110+r*9;s+=`<g transform="translate(${x} ${y})"><circle r="9.500" fill="#2b6f9e"/><g fill="none" stroke="#cfe9f4" stroke-width="1"><circle r="9"/><circle r="6"/><circle r="3"/></g></g>`}return s})();
const check=(()=>{let s='';for(let y=0;y<5;y++)for(let x=0;x<10;x++)if((x+y)%2)s+=`<rect x="${x*10}" y="${98+y*10}" width="10" height="10" fill="${(x+y*3)%4==1?'#d8344f':'#fff'}"/>`;return s})();
const ume = (x,y,r,c) => `<g transform="translate(${x} ${y}) scale(${r})"><g fill="${c}">${[0,72,144,216,288].map(a=>`<circle cy="-5" r="4.4" transform="rotate(${a})"/>`).join('')}</g><g stroke="#ffc93c" stroke-width=".9" stroke-linecap="round">${[36,108,180,252,324].map(a=>`<path d="M0 0V-4.6" transform="rotate(${a})"/>`).join('')}</g><circle r="1.5" fill="#ffc93c"/></g>`;
const DESIGNS=[
  {name:'ひつじ', ink:'#23407f', svg:`<rect width="100" height="148" fill="#bfe3ef"/><path d="M0 128Q30 114 60 124T100 120V148H0Z" fill="#6fb58a"/>
    <g fill="#23407f"><rect x="31" y="126" width="4.5" height="12" rx="2"/><rect x="40" y="127" width="4.5" height="12" rx="2"/><rect x="55" y="127" width="4.5" height="12" rx="2"/><rect x="63" y="126" width="4.5" height="12" rx="2"/></g>
    <g fill="#fff"><circle cx="34" cy="112" r="10"/><circle cx="36" cy="121" r="9"/><circle cx="49" cy="124" r="9"/><circle cx="62" cy="121" r="9"/><circle cx="67" cy="111" r="9"/><circle cx="58" cy="104" r="10"/><circle cx="45" cy="103" r="10"/><circle cx="50" cy="114" r="13"/></g>
    <ellipse cx="17.5" cy="105" rx="5" ry="2.6" fill="#f0b79c" transform="rotate(20 17.5 105)"/><ellipse cx="39.5" cy="105" rx="5" ry="2.6" fill="#f0b79c" transform="rotate(-20 39.5 105)"/>
    <ellipse cx="28.5" cy="109" rx="8.6" ry="10" fill="#ffe1d0"/><g fill="#fff"><circle cx="23" cy="101" r="4.5"/><circle cx="29" cy="99" r="5"/><circle cx="35" cy="101" r="4.5"/></g>
    <circle cx="25" cy="109" r="1.2" fill="#23407f"/><circle cx="32" cy="109" r="1.2" fill="#23407f"/><path d="M26.8 113q1.7 1.6 3.4 0" stroke="#23407f" stroke-width=".9" fill="none" stroke-linecap="round"/><g fill="#f28ba5"><circle cx="22.8" cy="112" r="1.6"/><circle cx="34.2" cy="112" r="1.6"/></g>
    <circle cx="29" cy="92" r="4.6" fill="#ff9a2e"/><path d="M29 88q3-4 6-2-2 3-6 2" fill="#2f7d58"/>`},
  {name:'初日の出', ink:'#23407f', svg:`<rect width="100" height="148" fill="#ffd0d6"/><circle cx="50" cy="106" r="19" fill="#e8452f"/><path d="M-6 148 38 104Q50 98 62 104L106 148Z" fill="#3a5ba6"/><path d="M38 104Q50 98 62 104L71 113 64 111 60 117 54 111 49 118 43 111 37 116 29 113Z" fill="#fff"/><g fill="#fff"><rect x="-6" y="126" width="40" height="7" rx="3.5"/><rect x="14" y="133" width="34" height="6" rx="3"/><rect x="64" y="130" width="44" height="7" rx="3.5"/></g>`},
  {name:'梅', ink:'#ffffff', svg:`<rect width="100" height="148" fill="#23407f"/><g fill="none" stroke="#9c6b5a" stroke-linecap="round"><path d="M-4 142Q28 134 48 118T96 108" stroke-width="3.4"/><path d="M26 133Q30 116 22 100" stroke-width="2.2"/><path d="M62 112Q74 124 90 126" stroke-width="2"/></g>${ume(22,101,1.25,'#f28ba5')}${ume(38,125,1.5,'#fff')}${ume(62,112,1.2,'#f28ba5')}${ume(88,127,1.25,'#fff')}${ume(90,108,.8,'#f28ba5')}${ume(12,136,.95,'#f28ba5')}<circle cx="74" cy="119" r="2" fill="#f28ba5"/><circle cx="28" cy="114" r="2" fill="#fff"/>`},
  {name:'おもち', ink:'#7a2036', svg:`<rect width="100" height="148" fill="#ffd45c"/><path d="M0 134H100V148H0Z" fill="#d8344f"/><path d="M24 128H76L71 141H29Z" fill="#e5b27a"/><rect x="20" y="125" width="60" height="4.5" rx="1" fill="#f3cb99"/><path d="M50 125 29 125 36 137Z" fill="#fff"/><path d="M50 125 71 125 64 137Z" fill="#fff"/>
    <ellipse cx="50" cy="117" rx="24" ry="9.5" fill="#fff"/><path d="M27 119Q50 129 73 119 70 126.500 50 126.500T27 119" fill="#f3e4e8"/><ellipse cx="50" cy="104" rx="17.500" ry="8.500" fill="#fff"/><path d="M34 107Q50 114 66 107 62 112.500 50 112.500T34 107" fill="#f3e4e8"/>
    <circle cx="50" cy="92" r="6" fill="#ff8a24"/><path d="M50 86.500q5-5.500 10-2-4 4.500-10 2" fill="#2f7d58"/>
    <g fill="#7a2036"><circle cx="43" cy="116" r="1.4"/><circle cx="57" cy="116" r="1.4"/></g><path d="M48 118.500q2 2 4 0" stroke="#7a2036" fill="none" stroke-linecap="round"/><circle cx="39.500" cy="118.500" r="2" fill="#f7b3c2"/><circle cx="60.500" cy="118.500" r="2" fill="#f7b3c2"/>`},
  {name:'だるま',ink:N,svg:bg('#cfeadf')+`<path d="M0 134H100V148H0Z" fill="#7fc0a8"/>`+T(daruma('#ffc93c').replace(/stroke="#ffc93c"/g,'stroke="#d8344f"'),20,125,1.25,-6)+T(daruma('#f28ba5'),79,125,1.25,6)+T(daruma(),50,117,2.05)},
  {name:'折り鶴',ink:N,svg:bg('#dcd0f2')+`<circle cx="66" cy="118" r="18" fill="#ffc93c"/>`+T(crane(),44,116,1.7,-8)+T(crane('#f28ba5','#e36f8d'),20,134,1,6)+T(crane('#6b8fd6','#4a6fbd'),82,132,1.05,-4)},
  {name:'獅子舞',ink:'#1f4f5c',svg:bg('#94d3cf')+`<path d="M0 138H100V148H0Z" fill="#ffc93c"/>`+T(lion,50,120,1.95)+T(flower('#fff'),14,134,.8)+T(flower('#fff'),87,133,.8)},
  {name:'こたつねこ',ink:'#7a2036',svg:bg('#f9c6d0')+T(cat(),50,103,1.35)+`<path d="M17 117H83L97 144Q50 152 3 144Z" fill="#3a5ba6"/><g fill="#ffc93c"><circle cx="24" cy="130" r="2"/><circle cx="40" cy="128" r="2"/><circle cx="58" cy="131" r="2"/><circle cx="76" cy="128" r="2"/><circle cx="16" cy="141" r="2"/><circle cx="34" cy="141" r="2"/><circle cx="50" cy="142" r="2"/><circle cx="68" cy="141" r="2"/><circle cx="86" cy="140" r="2"/></g><rect x="13" y="112" width="74" height="6" rx="2" fill="#c98a55"/><circle cx="26" cy="108.500" r="4" fill="#ff9a2e"/><circle cx="33" cy="108.500" r="4" fill="#ff8a24"/><circle cx="29.500" cy="103" r="4" fill="#ff9a2e"/><path d="M72 106H80V112H72ZM80 107q4 0 0 4" fill="#fff" stroke="#fff"/>`},
  {name:'門松',ink:'#1f5c4a',svg:bg('#e3efc0')+`<path d="M0 137H100V148H0Z" fill="#b9d48a"/>`+T(kado,24,120,1.75)+T(kado,76,120,1.75)+T(mochi,50,130,.9)},
  {name:'青海波',ink:'#ffffff',svg:bg('#2b6f9e')+wave+T(crane(),30,104,1.2,-10)},
  {name:'市松',ink:'#7a2036',svg:bg('#ffdfe6')+check+T(flower('#ffc93c').replace(/#ffc93c"\/>$/,'#d8344f"/>'),25,113,1)+T(flower('#fff'),75,123,1)},
  {name:'花火',ink:'#ffffff',svg:bg('#1d2c66')+burst(30,108,17,'#ffc93c')+burst(68,102,13,'#f28ba5')+burst(80,124,10,'#8fdce8')+burst(52,122,8,'#fff')+`<path d="M0 148V138L10 134 22 138V132H34V139L48 135 60 139V130H70V138L84 134 100 139V148Z" fill="#0f1a45"/>`},
  {name:'椿',ink:'#7a2036',svg:bg('#ffffff')+T(STAMPS[22][1],22,126,1.9,-10)+T(STAMPS[22][1],56,118,1.45,14)+T(STAMPS[22][1].replace(/#d8344f/g,'#f28ba5'),83,131,1.600,-6)},
  {name:'無地',ink:N,svg:bg('#ffffff')}
];
const GREETS=['あけましておめでとう','今年もよろしくね','謹賀新年','迎春','賀正','初春','あけおめ！','本年もよろしくお願いします','笑門来福'];
const PAPERS=['','#ffffff','#ffd0d6','#ffd45c','#bfe3ef','#cfe8c9','#dcd0f2','#ffb996','#23407f','#7a2036','#1f5c4a','#3b3b46'];
const PAPER_N=['もとの色','しろ','さくら','やまぶき','そら','わかば','ふじ','あんず','こん','えんじ','ときわ','すみ'];
const FONTS=[['みんちょう','"Kaisei Decol","Noto Serif CJK JP",serif'],['まる','"Zen Maru Gothic","Noto Sans CJK JP",sans-serif'],['てがき','"Yusei Magic","Zen Maru Gothic",sans-serif'],['ふで','"Yuji Syuku","Noto Serif CJK JP",serif'],['ごくぶと','"Dela Gothic One","Noto Sans CJK JP",sans-serif']];
const ENVS=[
  {n:'しろ',p:'#fff',f:'#f28ba5',a:'#d8344f',b:'#ffc93c',i:N},{n:'こん',p:N,f:'#ffc93c',a:'#fff',b:'#ffc93c',i:'#fff'},{n:'さくら',p:'#ffd0d6',f:'#d8344f',a:'#d8344f',b:'#fff',i:'#7a2036'},
  {n:'わかば',p:'#cfe8c9',f:'#2f7d58',a:'#2f7d58',b:'#ffc93c',i:'#1f5c4a'},{n:'やまぶき',p:'#ffd45c',f:'#d8344f',a:'#d8344f',b:'#fff',i:'#7a2036'},{n:'ふじ',p:'#dcd0f2',f:'#6b4fa0',a:'#6b4fa0',b:'#fff',i:'#3f2c69'},
  {n:'市松',p:'repeating-conic-gradient(#d3e0f7 0 25%,#fff 0 50%) 0 0/20% 13.500%',f:'#3a5ba6',a:'#d8344f',b:'#3a5ba6',i:N},{n:'水玉',p:'radial-gradient(circle,#ffc6d1 28%,#fff 30%) 0 0/16.600% 11.200%',f:'#ffc93c',a:'#d8344f',b:'#ffc93c',i:'#7a2036'}];
const FXS=['なし','紙ふぶき','花びら','花火','金粉','雪','ハート','みかん'];
const OPENS=['ほどける','くるくる','左右にひらく','飛んでいく'];
const SOUNDS=['なし','琴','鈴'];
const PENS=['#23407f','#111111','#ffffff','#d8344f','#f28ba5','#ff8a24','#ffc93c','#2f7d58','#63b3d1','#6b4fa0','#8a5a3c'];
const PEN_N=['こん','くろ','しろ','あか','もも','だいだい','き','みどり','みずいろ','むらさき','ちゃいろ'];
const WIDTHS=[.8,1.8,4], MAXDECO=60000;

/* ---- 受けとったデータは必ずここを通す（番号と文字だけにする） ---- */
const int=(v,n,d=0)=>Number.isInteger(v)&&v>=0&&v<n?v:d, num=(v,a,b)=>Number.isFinite(v)?Math.min(b,Math.max(a,v)):a;
function clean(c={}){
  const deco=(Array.isArray(c.deco)?c.deco:[]).slice(0,800).map(i=>{
    if(!Array.isArray(i)) return null;
    if(typeof i[5]==='string') return [int(i[0],3),int(i[1],PENS.length),int(i[2],3),num(i[3],-40,440),num(i[4],-40,640),i[5].slice(0,8000)];
    return STAMPS[i[0]]&&Number.isInteger(i[0]) ? [i[0],num(i[1],-10,110),num(i[2],-10,158),num(i[3],.3,6),num(i[4],-3600,3600)] : null;
  }).filter(Boolean);
  return {msg:String(c.msg??'').slice(0,140),design:int(c.design,DESIGNS.length),greet:typeof c.greet==='string'?c.greet.slice(0,14):int(c.greet,GREETS.length),
    paper:int(c.paper,PAPERS.length),font:int(c.font,FONTS.length),fx:int(c.fx,FXS.length),open:int(c.open,OPENS.length),sound:int(c.sound,SOUNDS.length),deco};
}
/* 線は 0.25 刻みの差分を1文字ずつにして短くする */
function packLine(p){
  let x=Math.round(p[0][0]*4),y=Math.round(p[0][1]*4),s=''; const r=[x,y];
  for(const q of p.slice(1)){ const tx=Math.round(q[0]*4),ty=Math.round(q[1]*4),n=Math.ceil(Math.max(Math.abs(tx-x),Math.abs(ty-y))/24); const x0=x,y0=y;
    for(let k=1;k<=n;k++){ const nx=Math.round(x0+(tx-x0)*k/n),ny=Math.round(y0+(ty-y0)*k/n); s+=String.fromCharCode(nx-x+66,ny-y+66); x=nx;y=ny } }
  return [...r,s];
}
function points(i){ let x=i[3],y=i[4]; const o=[[x/4,y/4]]; for(let k=0;k+1<i[5].length;k+=2){ x+=i[5].charCodeAt(k)-66; y+=i[5].charCodeAt(k+1)-66; o.push([num(x/4,-20,120),num(y/4,-20,170)]) } return o }
function linePath(p){
  if(p.length<2) return `M${p[0][0]} ${p[0][1]}h.01`;
  let d=`M${p[0][0]} ${p[0][1]}`;
  for(let k=1;k<p.length-1;k++) d+=`Q${p[k][0]} ${p[k][1]} ${(p[k][0]+p[k+1][0])/2} ${(p[k][1]+p[k+1][1])/2}`;
  return d+`L${p.at(-1)[0]} ${p.at(-1)[1]}`;
}
function strokeSvg(pen,col,w,p){
  const d=linePath(p), a=`fill="none" stroke-linecap="round" stroke-linejoin="round" d="${d}"`, c=PENS[col], k=WIDTHS[w];
  return pen===1?`<path ${a} stroke="${c}" stroke-width="${k*2}" opacity=".45"/>`:pen===2?`<path ${a} stroke="${col===2?'#f28ba5':'#fff'}" stroke-width="${k+1.8}"/><path ${a} stroke="${c}" stroke-width="${k}"/>`:`<path ${a} stroke="${c}" stroke-width="${k}"/>`;
}
const itemSvg=i=>typeof i[5]==='string'?strokeSvg(i[0],i[1],i[2],points(i)):T(STAMPS[i[0]][1],i[1],i[2],i[3],i[4]);
const decoSvg=d=>d.map(itemSvg).join('');

/* ---- リンクとの変換 ---- */
const enc=d=>btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify([2,d.to,d.from,d.msg,d.design,d.greet,Math.floor(d.at/1000),d.paper,d.font,d.env,d.fx,d.open,d.sound,d.deco])))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
function dec(s){
  try{
    const b=atob(s.replace(/-/g,'+').replace(/_/g,'/')), a=JSON.parse(new TextDecoder().decode(Uint8Array.from(b,c=>c.charCodeAt(0))));
    if((a[0]!==1&&a[0]!==2)||!Number.isFinite(a[6])) return null;
    return {...clean({msg:a[3],design:a[4],greet:a[5],paper:a[7],font:a[8],fx:a[10],open:a[11],sound:a[12],deco:a[13]}),env:int(a[9],ENVS.length),to:String(a[1]).slice(0,12),from:String(a[2]).slice(0,12),at:a[6]*1000};
  }catch{ return null }
}
const when=t=>{const d=new Date(t),n=new Date();return (d.getFullYear()!==n.getFullYear()?d.getFullYear()+'年':'')+`${d.getMonth()+1}月${d.getDate()}日 ${d.getHours()}:${String(d.getMinutes()).padStart(2,'0')}`};

/* ---- はがきを描く ---- */
const dark=c=>{const n=parseInt(c.slice(1),16);return (n>>16)*.3+(n>>8&255)*.59+(n&255)*.11<140};
function paperSvg(design,paper){ const s=DESIGNS[design].svg; return paper?s.replace(/^<rect width="100" height="148" fill="[^"]+"/,`<rect width="100" height="148" fill="${PAPERS[paper]}"`):s }
function draw(el,c){
  const d={...clean(c),from:c.from}, word=typeof d.greet==='string'?d.greet:GREETS[d.greet], n=[...word].length;
  el.innerHTML=`<svg viewBox="0 0 100 148" aria-hidden="true">${paperSvg(d.design,d.paper)}</svg><div class="msg"><p></p><p class="from"></p></div><div class="greet"></div><svg class="deco" viewBox="0 0 100 148" aria-hidden="true">${decoSvg(d.deco)}</svg>`;
  el.style.color=d.paper?(dark(PAPERS[d.paper])?'#fff':N):DESIGNS[d.design].ink;
  const gr=el.querySelector('.greet'), m=el.querySelector('.msg'), size=n<5?16:Math.min(12,88/n);
  gr.textContent=word; gr.style.fontFamily=FONTS[d.font][1]; gr.style.fontSize=size+'cqw'; if(d.font===4) gr.style.fontWeight=400;
  m.style.width=(86-size*1.15-7)+'cqw'; if(d.font!==4&&d.font!==0) m.style.fontFamily=FONTS[d.font][1];
  m.children[0].textContent=d.msg; m.children[1].textContent=d.from?d.from+'より':'';
  fit(m);
}
function fit(m){ for(let s=6;s>=2.4;s-=.2){ m.style.fontSize=s+'cqw'; if(m.scrollWidth<=m.clientWidth+1&&m.scrollHeight<=m.clientHeight+1) break } }
document.fonts?.addEventListener?.('loadingdone',()=>document.querySelectorAll('.msg').forEach(fit));
