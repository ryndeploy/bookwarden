'use strict';
/* =========================================================
   Bookwarden – 웹 프로토타입 (리델버그 튜토리얼 구간)
   ========================================================= */
const AS = p => (window.__ASSETS && window.__ASSETS[p]) || ('assets/' + p);
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };

/* ---------------- 도트 아이콘 (코드로 직접 그림) ---------------- */
const PAL = { k:'#1b0f06', b:'#6b3f1d', B:'#a8692e', y:'#e0b44a', Y:'#f1dca4', w:'#f7f1e0', r:'#a02a22', R:'#e0553f',
  c:'#3fb5c9', C:'#b9f1f7', g:'#8a8f99', G:'#4a4f5a', p:'#6d4aa6', P:'#9a78d6', e:'#3f7f33', E:'#86c15a', n:'#233a66', u:'#3b2a1a' };
const ICON_ROWS = {
  pot: ['................','................','..kk........kk..','.k.kkkkkkkkkk.k.','.kkeeeeeeeeeekk.','..keEEEEEEEEek..','..keEEEEEEEEek..','..keEEEEEEEEek..','..keEEEEEEEEek..','...keEEEEEEek...','....kkkkkkkk....','...kk......kk...'],
  phone: ['................','..kkkkkkkkkkkk..','.kGGGGGGGGGGGGk.','kGGGGGGGGGGGGGGk','kGGkkkkkkkkkkGGk','kGGkkkkkkkkkkGGk','.kkBBBBBBBBBBkk.','..kBBYYYYYYBBk..','..kBBYYBBYYBBk..','..kBBYYBBYYBBk..','..kBBYYYYYYBBk..','..kBBBBBBBBBBk..','..kBBbbbbbbBBk..','...kkkkkkkkkk...'],
  bookG: ['...kkkkkkkkkk...','..kggGGGGGGGGk..','..kggGGGGGGGGk..','..kggGGGGGGGGk..','..kggGYYYYYGGk..','..kggGYgggYGGk..','..kggGYgggYGGk..','..kggGYYYYYGGk..','..kggGGGGGGGGk..','..kggGGGGGGGGk..','..kggGGGGGGGGk..','..kggYYYYYYYYk..','...kkYYYYYYYYk..','.....kkkkkkkk...'],
  bookY: ['...kkkkkkkkkk...','..kBByyyyyyyyk..','..kBByyyyyyyyk..','..kBByyyyyyyyk..','..kBBywwwwwyyk..','..kBBywBBBwyyk..','..kBBywBBBwyyk..','..kBBywwwwwyyk..','..kBByyyyyyyyk..','..kBByyyyyyyyk..','..kBByyyyyyyyk..','..kBBYYYYYYYYk..','...kkYYYYYYYYk..','.....kkkkkkkk...'],
  bookE: ['...kkkkkkkkkk...','..kEEeeeeeeeek..','..kEEeeeeeeeek..','..kEEeeeeeeeek..','..kEEewwwwweek..','..kEEewEEEweek..','..kEEewEEEweek..','..kEEewwwwweek..','..kEEeeeeeeeek..','..kEEeeeeeeeek..','..kEEeeeeeeeek..','..kEEYYYYYYYYk..','...kkYYYYYYYYk..','.....kkkkkkkk...'],
  bookP: ['...kkkkkkkkkk...','..kPPppppppppk..','..kPPppppppppk..','..kPPppppppppk..','..kPPpYYYYYppk..','..kPPpYPPPYppk..','..kPPpYPPPYppk..','..kPPpYYYYYppk..','..kPPppppppppk..','..kPPppppppppk..','..kPPppppppppk..','..kPPYYYYYYYYk..','...kkYYYYYYYYk..','.....kkkkkkkk...'],
  egg: ['................','......kkkkk.....','.....kwwwwwk....','....kwwwwwwwk...','....kwwwwwwwk...','...kwwwwwwwwwk..','...kwwwwYYYYwk..','...kwwwwYYYYwk..','...kwwwYYYYYYk..','...kwwwYYYYYYk..','....kwwYYYYYYk..','....kwwwYYYYk...','.....kwwYYYYk...','......kkkkkk....'],
  flask: ['.....kBBBBk.....','......kGGk......','......kGGk......','......kGGk......','......kGGk......','.....kkCCCkk....','....kCCCCCCCk...','...kCCwwCCCCCk..','...kCCwwCCCCCk..','..kCccwwcccccCk.','...kccccccccck..','...kccccccccck..','...kccccccccck..','....kkkCCCkkk...'],
  cup: ['................','................','................','................','...kkkkkkkk.....','..keeeeeeeekk...','..keeeeeeeeggk..','..kwwwwwwwwgk...','..kwwwwwwwwgk...','..kwwwwwwwwggk..','..kYYYYYYYYkk...','..kYYYYYYYYk....','...kkkkkkkk.....','................'],
  moss: ['................','........k.......','.......kEkk.....','....kkkEEEekk...','...keeEEEEEeek..','..keeeeEEEEEek..','..keeeeeEeEeeek.','..keeeeeeeeeek..','..keeeeeeeeeeek.','.keeeeeeeeeeeeek','..keeeeeeeeeeek.','...keeeeeeeeek..','....keeeeeeek...','.....kkkkkkk....'],
  berry: ['.......kkk......','......kEEEk.....','......kEEEk.....','.......kkk......','......kRRRk.....','.....kRRRwRk....','....kkRRRRRkk...','...kRRRRRRRRRk..','..kRRRRRRRRRRRk.','..kRRRRRkRRRRRk.','..kRRRRRkRRRRRk.','...kRRRk.kRRRk..','....kkk...kkk...','................'],
  omelet: ['................','................','................','......kkkkk.....','....kkYYYYYkk...','..kkYYYYYYYYYkk.','.kYYYyyyyryyYYYk','.kYYyEEyyyyyyYYk','kYYyyEEyyyyyyyYY','.kYYyyyyyyEEyYYk','.kYYYyyyyyyyYYYk','..kkYYYYYYYYYkk.','....kkYYYYYkk...','......kkkkk.....'],
  bag:   ['................','.....kkkkkk.....','....kBBBBBBk....','.....kBkkBk.....','....kBBBBBBk....','...kBBBBBBBBk...','..kBBBkkkkBBBk..','..kBBkYYYYkBBk..','..kBBkYyyYkBBk..','..kBBkYYYYkBBk..','..kBBBkkkkBBBk..','..kBBBBBBBBBBk..','...kBBBBBBBBk...','....kkkkkkkk....'],
  shard: ['.......kk.......','......kCCk......','.....kCcCCk.....','....kCcccCCk....','....kCcccccCk...','...kCCccccccCk..','...kCcccccccck..','...kCccccccckk..','....kCcccccck...','....kkCccccck...','.....kkcccck....','......kkcckk....','.......kkck.....','........kk......'],
  scroll:['..kkkkkkkkkkkk..','.kYYYYYYYYYYYYk.','.kYkkkkkkkkkkYk.','.kYYYYYYYYYYYYk.','.kYkkkkkkkkkYYk.','.kYYYYYYYYYYYYk.','.kYkkkkkkkkYYYk.','.kYYYYYYYYYYYYk.','.kYkkkkkkYYYrrk.','.kYYYYYYYYYYrrk.','..kkkkkkkkkkkk..'],
  ledger:['..kkkkkkkkkkk...','.kBBBBBBBBBBBk..','.kBkkkkkkkkkBk..','.kBkwwwwwwwkBk..','.kBkwkkkkkwkBk..','.kBkwwwwwwwkBk..','.kBkwkkkkkwkBk..','.kBkwwwwwwwkBk..','.kBkkkkkkkkkBk..','.kBBBBBBBBBBBk..','..kkkkkkkkkkk...'],
  key:   ['......kkkk......','.....kyyyyk.....','....kyykkyyk....','....kyk..kyk....','....kyykkyyk....','.....kyyyyk.....','......kykk......','.......kyk......','.......kyyk.....','.......kyk......','.......kyyyk....','.......kyk......','.......kkk......'],
  quill: ['..............kk','.............kwk','............kwwk','...........kwwk.','..........kwwwk.','.........kwwwk..','........kwwwk...','.......kbwwk....','......kbbk......','.....kbk........','....kbk.........','...kk...........'],
  herb:  ['.......k........','......kEk.......','...kk.kEk.kk....','..kEEkkEkkEEk...','..kEEEkEkEEEk...','...kEEkEkEEk....','....kkEEEkk.....','......kEk.......','......kek.......','.....kkekk......','....kyyyyyk.....','....kykkkyk.....','....kyyyyyk.....'],
  candle:['.......R........','......RyR.......','......RyR.......','.......kk.......','......kwwk......','......kwwk......','......kwwk......','......kwwk......','......kwwk......','....kkkkkkkk....','...kyyyyyyyyk...','....kkkkkkkk....'],
  ink:   ['.......kk.......','......kwwk......','......kwwk......','.....kkkkkk.....','....knnnnnnk....','...knnnnnnnnk...','...knnCnnnnnk...','...knnCnnnnnk...','...knnnnnnnnk...','...knnnnnnnnk...','....knnnnnnk....','.....kkkkkk.....'],
  bread: ['................','................','.....kkkkkk.....','...kkBBBBBBkk...','..kBBYBBBYBBBk..','.kBBBBBBBBBBBBk.','.kBBYBBBBBYBBBk.','.kBBBBBBBBBBBBk.','..kBBBBBBBBBBk..','...kkkkkkkkkk...'],
  cheese:['.........kkkk...','......kkkkYYYYk.','...kkkYYYYYYYYk.','.kkYYYYYykYYYYk.','.kYYYYYYYYYYYyk.','.kYYykYYYYYYYyk.','.kYYYYYYYYykyyk.','.kyyyyyyyyyyyyk.','..kkkkkkkkkkkkk.'],
  apple: ['.......kE.......','......kEk.......','....kkkRRkk.....','..kkRRRRRRRkk...','.kRRwRRRRRRRRk..','.kRwRRRRRRRRRk..','.kRRRRRRRRRRRk..','.kRRRRRRRRRRRk..','..kRRRRRRRRRk...','...kkRRRRRkk....','.....kkkkk......'],
  water: ['.......kk.......','......kCCk......','.....kCccCk.....','....kCcccCCk....','...kCccccccCk...','...kCcwcccccck..','..kCcwccccccck..','..kCccccccccck..','..kCcccccccccck.','...kCccccccck...','....kkCccccck...','......kkkkk.....'],
  book:  ['..kkkkkkkkkkk...','.kpppppppppppk..','.kpkkkkkkkkkpk..','.kpkyyyyyyykpk..','.kpkykkkkkykpk..','.kpkykyyykykpk..','.kpkykkkkkykpk..','.kpkyyyyyyykpk..','.kpkkkkkkkkkpk..','.kpppppppppppk..','.kwwwwwwwwwwwk..','.kwkwkwkwkwkwk..','..kkkkkkkkkkk...'],
  heart: ['................','..kkk....kkk....','.kRRRk..kRRRk...','kRRwRRkkRRRRRk..','kRRRRRRRRRRRRk..','kRRRRRRRRRRRRk..','.kRRRRRRRRRRk...','..kRRRRRRRRk....','...kRRRRRRk.....','....kRRRRk......','.....kRRk.......','......kk........']
};
function gridFrom(rows){ const g = Array.from({length:16}, () => Array(16).fill('.')); const off = Math.max(0, Math.floor((16 - rows.length) / 2));
  rows.forEach((r, y) => { for (let x = 0; x < 16; x++) { const ch = r[x] || '.'; if (y + off < 16) g[y + off][x] = ch; } }); return g; }
function outline(g){ const o = g.map(r => r.slice()); for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { if (g[y][x] !== '.') continue;
  for (const [dx, dy] of [[1,0],[-1,0],[0,1],[0,-1]]) { const nx = x+dx, ny = y+dy; if (nx>=0&&ny>=0&&nx<16&&ny<16&&g[ny][nx]!=='.'&&g[ny][nx]!=='k') { o[y][x]='k'; break; } } } return o; }
function procIcon(name){ const g = Array.from({length:16}, () => Array(16).fill('.'));
  const d = (x,y,cx,cy) => Math.hypot(x-cx, y-cy);
  if (name === 'coin') { for (let y=0;y<16;y++) for (let x=0;x<16;x++){ const r=d(x,y,7.5,7.5); if(r<=7){ g[y][x]= r>6?'k': r>4.6?'y': 'Y'; if (r<=4.6 && r>2.6 && x<8) g[y][x]='y'; if(r<=2.2) g[y][x]='y'; } } g[3][4]='w'; g[4][3]='w'; return g; }
  if (name === 'sun') { for (let y=0;y<16;y++) for (let x=0;x<16;x++){ const r=d(x,y,7.5,7.5); if(r<=3.9) g[y][x]= r<2.4?'Y':'y'; }
    [[7,0],[8,0],[7,1],[8,1],[7,14],[8,14],[7,15],[8,15],[0,7],[0,8],[1,7],[1,8],[14,7],[14,8],[15,7],[15,8],[2,2],[3,3],[12,12],[13,13],[2,13],[3,12],[12,3],[13,2]].forEach(([x,y])=>g[y][x]='y'); return outline(g); }
  if (name === 'moon') { for (let y=0;y<16;y++) for (let x=0;x<16;x++){ if(d(x,y,7.5,7.5)<=6 && d(x,y,10.5,5.5)>5) g[y][x]='Y'; } return outline(g); }
  if (name === 'lock') { for (let y=7;y<=13;y++) for (let x=3;x<=12;x++) g[y][x]='G'; for (let y=8;y<=12;y++) for (let x=4;x<=11;x++) g[y][x]='g'; g[10][7]='k'; g[10][8]='k'; g[11][7]='k'; g[11][8]='k';
    for (let y=2;y<=7;y++) for (let x=4;x<=11;x++){ const r=d(x,y,7.5,7); if (r<=4.2 && r>=2.6 && y<=7) g[y][x]='g'; } return outline(g); }
  if (name === 'pin') { for (let y=0;y<16;y++) for (let x=0;x<16;x++){ const r=d(x,y,7.5,6); if(r<=5) g[y][x]='R'; }
    for (let y=9;y<=14;y++){ const w=Math.max(0,(14-y)*0.9); for (let x=0;x<16;x++) if (Math.abs(x-7.5)<=w) g[y][x]='R'; } g[5][7]='w'; g[5][8]='w'; g[6][7]='w'; g[6][8]='w'; return outline(g); }
  return g; }
const ICON = {};
function buildIcons(){
  const names = Object.keys(ICON_ROWS).concat(['coin','sun','moon','lock','pin']);
  names.forEach(n => { const g = ICON_ROWS[n] ? outline(gridFrom(ICON_ROWS[n])) : procIcon(n);
    const c = document.createElement('canvas'); c.width = c.height = 16; const x = c.getContext('2d');
    for (let j=0;j<16;j++) for (let i=0;i<16;i++){ const ch = g[j][i]; if (ch !== '.' && PAL[ch]) { x.fillStyle = PAL[ch]; x.fillRect(i, j, 1, 1); } }
    ICON[n] = c.toDataURL('image/png'); });
  ICON.bread = AS('icons/bread.png'); ICON.herb = AS('icons/leaf.png'); ICON.scroll = AS('icons/scroll.png'); ICON.steak = AS('icons/steak.png'); ICON.roast = AS('icons/roast.png');
  ['lettuce','plum','croissant','burger','donut','grapes','bomb','pine','calendar','potion','backpack','house','book3','case','bush','moneybag','tomb','key2','hourglass','horseshoe','gift','soup','choco','locpin','megaphone','bolt','teacup','cauldron','noodle','flame','chili','coconut','fish','mushroom','paprika','stew','potion_red','potion_blue','potion_purple','potion_gold','potion_silver','potion_white','potion_black','potion_brown','potion_amber','potion_clear','egg','cheese','beer','coffee','pan','potpan','milk','ricesack','ricebowl','friedegg','pizza','candle','sundae','sushi','pillow','mugg','luggage'].forEach(n => { ICON[n] = AS('icons/' + n + '.png'); });
  ICON.flask = ICON.potion; ICON.bag = ICON.backpack; ICON.book = ICON.book3; ICON.moss = ICON.lettuce; ICON.berry = ICON.grapes; ICON.key = ICON.key2; ICON.apple = ICON.plum; ICON.pot = ICON.potpan;
  ICON.crystal = AS('ui/crystalfx.webp'); ICON.keyfx = AS('ui/keyfx.webp');
}
const BIGIC = new Set(['luggage','pillow','mugg','sushi','candle','sundae','cheese','beer','coffee','pan','potpan','pot','milk','ricesack','ricebowl','friedegg','pizza','chili','coconut','fish','mushroom','paprika','stew','soup','noodle','gift','egg','potion_red','potion_blue','potion_purple','potion_gold','potion_silver','potion_white','potion_black','potion_brown','potion_amber','potion_clear','bread','herb','scroll','steak','roast','lettuce','plum','croissant','burger','donut','grapes','bomb','pine','calendar','potion','backpack','house','bush','moneybag','tomb','key2','hourglass','horseshoe','flask','bag','moss','berry','key','apple']);
const ic = (n, cls='px') => `<img class="${n === 'keyfx' ? 'cry kfx' : n === 'crystal' ? 'cry' : cls + (BIGIC.has(n) ? ' big' : '')}" src="${ICON[n]}" alt="">`;

/* ---------------- 데이터 ---------------- */
const NAMES = { rin:'린 엘로아', irel:'이렐 파라디움', noel:'노엘 시에나', hag:'하그 베르만', enoch:'에녹 라렌트', mari:'마리 벨루아', jack:'잭 로드만', player:'나', narr:'', bendet:'벤데트 테오르', nora:'노라 스핀델' };
const nm = id => id === 'player' ? ((S && S.name) || '나') : NAMES[id];
const DAYS = ['월','화','수','목','금','토','일'];
const TICKS = { day: 18, night: 15 };
const ITEMS = {
  quill:  { n:'기록용 깃펜', ic:'quill', d:'낡았지만 손에 익은 깃펜. 사서의 기본 도구.', tag:'도구' },
  libkey: { n:'도서관 열쇠', ic:'keyfx', d:'도서관 일반 구역을 여는 열쇠. 금서 보관소는 열 수 없다.', tag:'도구' },
  permit: { n:'익명의 열람 신청서', ic:'scroll', d:'신청인도 청구 기호도 수상한 신청서. 종이 끝에서 한기가 느껴진다.', tag:'퀘스트', quest:true },
  ledger: { n:'열람 대장 사본', ic:'ledger', d:'지워진 열람 기록을 베껴 둔 사본. 규정상 반출은 금지되어 있다.', tag:'퀘스트', quest:true },
  shard:  { n:'감시 수정 파편', ic:'crystal', d:'지하 복도의 감시 수정에서 떨어진 푸른 파편. 누군가 감시망을 "껐다".', tag:'퀘스트', quest:true },
  herb:   { n:'정화 약초', ic:'herb', d:'노라가 키운 약초. 사용하면 기력이 회복된다.', price:12, bundle:3, use:25, tag:'소모품' },
  candle: { n:'양초', ic:'candle', d:'밀랍으로 만든 평범한 양초. 서고에서는 늘 부족하다.', price:2, bundle:1, tag:'잡화' },
  choco:  { n:'초콜릿 바', ic:'choco', d:'달콤하고 쌉싸름한 초콜릿. 먹으면 기력이 회복된다.', price:12, use:12, food:true, tag:'음식' },
  bread:  { n:'호밀 흑빵', ic:'bread', d:'딱딱하지만 든든한 호밀빵. 먹으면 기력이 회복된다.', price:4, bundle:2, use:18, food:true, tag:'음식' },
  cheese: { n:'치즈 조각', ic:'cheese', d:'짭짤하게 숙성한 치즈. 먹으면 기력이 회복된다.', price:6, bundle:2, use:22, food:true, tag:'음식' },
  apple:  { n:'붉은 사과', ic:'apple', d:'아삭하고 새콤한 사과. 먹으면 기력이 조금 회복된다.', price:3, bundle:3, use:10, food:true, tag:'음식' },
  water:  { n:'우물 생수', ic:'water', d:'중앙 우물에서 길어 올린 맑고 차가운 물. 마시면 기력이 조금 회복된다.', use:8, food:true, drink:true, tag:'음식' },
  berry:  { n:'야생 베리', ic:'berry', d:'석축 담을 따라 열린 야생 베리. 새콤달콤해서 그대로 먹어도 된다.', price:6, use:10, food:true, tag:'음식' },
  egg:    { n:'달걀', ic:'egg', d:'닭장에서 갓 꺼낸 달걀. 요리 재료로 쓰인다.', price:5, use:8, food:true, tag:'재료' },
  moss:   { n:'정화용 이끼', ic:'moss', d:'오래된 석축에서 긁어 낸 이끼. 정화 약물과 향초의 재료.', price:6, tag:'재료' },
  tea:    { n:'약초 차', ic:'cup', d:'정화 약초와 맑은 물로 우린 차. 마음이 가라앉는다.', price:10, use:22, food:true, drink:true, tag:'음식' },
  jam:    { n:'베리 빵', ic:'croissant', d:'야생 베리를 듬뿍 얹은 빵. 달콤하고 든든하다.', price:12, use:24, food:true, tag:'음식' },
  omelet: { n:'약초 오믈렛', ic:'omelet', d:'달걀과 약초를 함께 부친 요리. 기력이 크게 돌아온다.', price:16, use:30, food:true, tag:'음식' },
  potion: { n:'정화 약물', ic:'flask', d:'약초와 이끼로 만든 정화 약물. 기력을 크게 회복한다.', price:28, use:42, tag:'소모품' },
  incense:{ n:'정화 향초', ic:'candle', d:'이끼를 섞어 빚은 향초. 선물이나 의뢰에 좋다.', price:14, tag:'잡화' },
  ribbon: { n:'푸른 리본 조각', ic:'scroll', d:'무덤 위에 놓여 있던 낡은 푸른 리본. 끝에 작게 「E」가 수놓여 있다.', tag:'퀘스트', quest:true },
  fragment: { n:'금서 조각', ic:'shard', d:'에녹이 건넨 찢어진 책장 조각. 만지면 낯선 문장이 맥박처럼 떠오른다.', tag:'퀘스트', quest:true },
  torn:   { n:'찢어진 단서', ic:'scroll', d:'인장과 함께 묻혀 있던 종이. 이단자 문양과 같은 낙인이 찍혀 있다.', tag:'퀘스트', quest:true },
  seal:   { n:'이단자 인장', ic:'key', d:'침입자가 남긴 금속 인장. 손에 쥐면 은은하게 따뜻하다.', tag:'퀘스트', quest:true },
  ritual: { n:'의식 도구 조각', ic:'shard', d:'폐가 바닥에 떨어져 있던 부러진 의식 도구. 끝이 검게 그을렸다.', tag:'퀘스트', quest:true },
  watchmemo: { n:'감시 메모', ic:'scroll', d:'하그가 폐가를 망보며 적어 둔 접선 시간표. 교차하는 날이 표시되어 있다.', tag:'퀘스트', quest:true },
  sealbook:  { n:'문양이 찍힌 책', ic:'book', d:'광장 구석에서 찾은 낡은 책. 표지 모서리에 이단자의 문양이 찍혀 있다.', tag:'퀘스트', quest:true },
  vaultkey:  { n:'보관실 열쇠 복제본', ic:'keyfx', d:'교회 보관실 열쇠를 본뜬 복제본. 누군가 안쪽 사정을 알고 만든 것이다.', tag:'퀘스트', quest:true },
  heretnote: { n:'이단 문양 필사본', ic:'scroll', d:'교회 보관실의 금서에 찍힌 문양을 베껴 적은 기록.', tag:'퀘스트', quest:true },
  heretbook: { n:'이단 문양의 낡은 금서', ic:'book', d:'교회 보관실에서 가져온 낡은 금서. 이단자 문양이 찍혀 있다.', tag:'퀘스트', quest:true },
  failrec:   { n:'봉인 실패 기록', ic:'ledger', d:'과거 리델버그의 봉인이 실패했을 때 남겨진 기록.', tag:'퀘스트', quest:true },
  sealnote:  { n:'봉인 문양 해석 메모', ic:'scroll', d:'심층부 벽화의 고대 봉인 문양을 노엘과 함께 풀어 적은 메모.', tag:'퀘스트', quest:true },
  failreport:{ n:'실패 원인 보고서', ic:'ledger', d:'봉인이 실패한 원인을 정리한 보고서. 마법의 문제가 아니었다.', tag:'퀘스트', quest:true },
  decoded: { n:'고문서 해독본', ic:'ledger', d:'노엘이 해독해 정리한 문서. 마지막 장에 이름 하나가 비어 있다.', tag:'퀘스트', quest:true },
  milk:   { n:'신선한 우유', ic:'milk', d:'목장에서 짜 온 신선한 우유. 마시면 기력이 조금 회복된다.', price:5, use:10, food:true, drink:true, tag:'재료' },
  rice:   { n:'쌀', ic:'ricesack', d:'한 자루에 담긴 햅쌀. 밥을 지을 수 있다.', price:5, tag:'재료' },
  ricebowl:{ n:'쌀밥', ic:'ricebowl', d:'김이 모락모락 나는 흰 쌀밥. 든든하다.', price:14, use:26, food:true, tag:'요리' },
  friedegg:{ n:'계란 후라이', ic:'friedegg', d:'노른자가 탱글한 계란 후라이. 간단하지만 기운이 난다.', price:10, use:18, food:true, tag:'요리' },
  pizza:  { n:'치즈 피자', ic:'pizza', d:'치즈와 파프리카를 듬뿍 올려 구운 피자 한 조각.', price:24, use:32, food:true, tag:'요리' },
  stew:   { n:'약초 스튜', ic:'stew', d:'약초와 빵을 푹 끓인 따뜻한 스튜. 속이 든든해지고 기력이 크게 돌아온다.', price:24, use:34, food:true, tag:'요리' },
  chili:  { n:'고추', ic:'chili', d:'텃밭에서 딴 빨간 고추. 아주 맵다. 요리에 넣으면 풍미가 산다.', price:6, tag:'재료' },
  mushroom:{ n:'식용 버섯', ic:'mushroom', d:'갓이 두툼한 식용 버섯. 볶거나 끓이면 향이 좋다.', price:7, tag:'재료' },
  paprika:{ n:'파프리카', ic:'paprika', d:'아삭하고 달큰한 붉은 파프리카.', price:7, tag:'재료' },
  fstew:  { n:'버섯 파프리카 스튜', ic:'stew', d:'버섯과 파프리카를 약초와 함께 끓인 걸쭉한 스튜. 든든하다.', price:30, use:38, food:true, tag:'요리' },
  tart:   { n:'베리 타르트', ic:'donut', d:'달걀 반죽 위에 베리를 가득 얹어 구운 타르트. 달콤하다.', price:26, use:30, food:true, tag:'요리' },
  steam:  { n:'달걀찜', ic:'omelet', d:'부드럽게 쪄 낸 달걀찜. 호호 불어 먹는다.', price:20, use:28, food:true, tag:'요리' },
  soup:   { n:'이끼 향 수프', ic:'soup', d:'이끼와 약초로 맑게 끓인 수프. 은은한 숲 향이 난다.', price:22, use:26, food:true, tag:'요리' },
  roast:  { n:'치즈 구이 빵', ic:'burger', d:'치즈를 얹어 화덕에 구운 빵. 고소한 냄새가 가득하다.', price:18, use:27, food:true, tag:'요리' },
  ink:    { n:'잉크병', ic:'ink', d:'기록용 잉크. 금서 잉크와는 향이 다르다.', price:8, bundle:1, tag:'잡화' }
};
const SHOP = ['herb', 'candle', 'ink', 'bread', 'cheese', 'milk', 'rice', 'apple', 'choco', 'dye_brown', 'redgrape', 'noblebrooch'];
/* ---------------- 기획서 아이템 (자연·광석·장신구·염색약·술) ---------------- */
Object.assign(ITEMS, {
  oak:      { n:'참목 원목', ic:'pine', d:'리델버그 숲의 참목. 기본 가구 제작용.', price:6, tag:'재료' },
  mistcedar:{ n:'안개삼나무 목재', ic:'pine', d:'안개 속에서 자란 삼나무. 고급 가구와 특수 장치 재료.', price:9, tag:'재료' },
  redmaple: { n:'붉은단풍목 원목', ic:'pine', d:'엘레누아 평야의 단풍목. 고급 가구·봉인 작업대 제작용.', price:10, tag:'재료' },
  radiant:  { n:'광휘삼 원목', ic:'pine', d:'하벨란트 유적 인근 숲의 광휘삼. 정화 장치와 고급 연구대 재료.', price:12, tag:'재료' },
  seapine:  { n:'바다송 목재', ic:'pine', d:'벨네브 해안 숲의 바다송. 악기와 민속 가구 제작용.', price:9, tag:'재료' },
  metalwood:{ n:'금속목 조각', ic:'pine', d:'금속과 목재의 성질을 함께 가진 조각. 기계 부품 목재.', price:14, tag:'재료' },
  starseed: { n:'별빛 씨앗', ic:'berry', d:'별빛이 스민 작은 씨앗. 먹으면 기력이 조금 오른다.', price:5, use:10, food:true, tag:'재료' },
  inkmoss:  { n:'잉크풀 이끼', ic:'moss', d:'기록실 벽에서 자라는 이끼. 고급 잉크의 재료.', price:7, tag:'재료' },
  singshell:{ n:'노래하는 조개', ic:'shard', d:'귀에 대면 노랫소리가 나는 조개. 정화 노래 효과 +5%.', price:16, tag:'재료' },
  moonshroom:{ n:'달빛 버섯', ic:'moss', d:'밤에만 피는 버섯. 정신 안정약의 재료.', price:11, tag:'재료' },
  blackflower:{ n:'검은월 꽃잎', ic:'bush', d:'폐제단과 묘지 주변에 피는 꽃. 금서 의식 재료.', price:10, tag:'재료' },
  waveseed: { n:'파도꽃 씨앗', ic:'berry', d:'해변의 파도꽃 씨앗. 정화약 첨가제.', price:5, tag:'재료' },
  clearsap: { n:'반투명 수액', ic:'potion_clear', d:'나무 상처에서 모은 투명한 수액. 포션 첨가제.', price:6, tag:'재료' },
  memshard: { n:'기억석 결정 조각', ic:'crystal', d:'유적 깊은 곳의 보랏빛 조각. 문서 복원 시 성공률 +10%.', price:20, tag:'재료' },
  silverore:{ n:'은빛 광석', ic:'shard', d:'유적 외곽에서 캔 은빛 광석. 고급 인장·장치 제작용.', price:14, tag:'재료' },
  ironore:  { n:'원철 광석', ic:'shard', d:'페르카스 철광 지대의 광석. 도구 작업대 재료.', price:8, tag:'재료' },
  blackiron:{ n:'흑철 광석', ic:'shard', d:'검게 빛나는 단단한 광석. 고급 장비 제작용.', price:12, tag:'재료' },
  alchstone:{ n:'연금석 조각', ic:'shard', d:'특수 연금 광맥의 조각. 고급 연금 장치 재료.', price:22, tag:'재료' },
  ward:     { n:'금서 보호 부적', ic:'scroll', d:'금서 봉인 성공률 +3%.', price:700, tag:'장신구' },
  folkamulet:{ n:'민속 목걸이', ic:'heart', d:'NPC 호감도 +5.', price:250, tag:'장신구' },
  bardring: { n:'음유시인 귀걸이', ic:'heart', d:'노래 관련 퀘스트 보너스.', price:300, tag:'장신구' },
  purering: { n:'정화 반지', ic:'key', d:'상태이상 저항 +5%.', price:500, tag:'장신구' },
  noblebrooch:{ n:'귀족 장식 브로치', ic:'key', d:'평판 +5, 귀족 퀘스트 해금.', price:800, tag:'장신구' },
  shadowband:{ n:'은밀의 팔찌', ic:'key', d:'적 시야 감소 +5% (밤 한정).', price:650, tag:'장신구' },
  dye_brown:{ n:'기본 염색약(갈색)', ic:'potion_brown', d:'머리·눈 기본 염색약.', price:100, tag:'염색약' },
  dye_green:{ n:'염색약(녹색)', ic:'flask', d:'복장·가구 염색약.', price:100, tag:'염색약' },
  dye_white:{ n:'염색약(백색)', ic:'potion_white', d:'복장·가구 염색약.', price:150, tag:'염색약' },
  dye_black:{ n:'염색약(흑색)', ic:'potion_black', d:'복장·가구 염색약.', price:200, tag:'염색약' },
  dye_purple:{ n:'염색약(자주색)', ic:'potion_purple', d:'복장·가구 염색약.', price:200, tag:'염색약' },
  dye_blue: { n:'염색약(연청색)', ic:'potion_blue', d:'복장·가구 염색약.', price:100, tag:'염색약' },
  dye_gold: { n:'고급 염색약(금색)', ic:'potion_gold', d:'귀족복·특수 장비 염색약.', price:350, tag:'염색약' },
  dye_silver:{ n:'고급 염색약(은색)', ic:'potion_silver', d:'귀족복·특수 장비 염색약.', price:350, tag:'염색약' },
  whisky:   { n:'독한 위스키', ic:'potion_amber', d:'금서 탐색 보조용 술. 기력 -10, 힌트 발견 +20%.', price:18, tag:'술' },
  ganjam:   { n:'감잠주', ic:'beer', d:'정신력 회복 증강용 술. 기력 +10.', price:12, use:10, food:true, drink:true, tag:'술' },
  mintliq:  { n:'민트 리큐어', ic:'beer', d:'이동속도 110% (10분).', price:14, tag:'술' },
  redberry: { n:'적베리주', ic:'beer', d:'정신력 회복용 와인. 기력 +10.', price:14, use:10, food:true, drink:true, tag:'술' },
  redgrape: { n:'적포도주', ic:'grapes', d:'정신력 회복용 와인. 기력 +15.', price:16, use:15, food:true, drink:true, tag:'술' },
  goldale:  { n:'황금 에일', ic:'beer', d:'금서 해석 특화용 술. 해석 성공률 +5% (1회).', price:20, tag:'술' },
  redyong:  { n:'붉은 용주', ic:'potion_red', d:'고위험 고보상 술. 공격력 +15%, HP -10%.', price:25, tag:'술' },
  forgetliq:{ n:'망각주', ic:'potion_clear', d:'금서 디버프를 없애는 술. 부정 효과 1회 무효, 기력 -20.', price:30, tag:'술' },
  elderliq: { n:'장로의 비전주', ic:'potion_white', d:'봉인 성공률을 높이는 술. 봉인 성공률 +10%, 기력 +20.', price:50, use:20, food:true, drink:true, tag:'술' }
});
const SHOP_NEED = { noblebrooch:() => S && (S.trust.mari ?? 0) >= 70, redgrape:() => S && S.step >= 20 };


const PLACES = {
  library:{ name:'리델버그 중앙 도서관', sub:'기록관 겸 금서 보관소 · 플레이어의 거점', x:300, y:490, icon:'book' },
  square: { name:'중앙 광장', sub:'공공 행사와 소문이 모이는 곳', x:627, y:610, icon:'pin', bg:'square' },
  market: { name:'동부 시장', sub:'낮 한정 · 아이템 거래', x:870, y:520, icon:'moneybag', bg:'stall' },
  tavern: { name:'주점', sub:'밤 한정 · 정보 교류', x:355, y:1150, icon:'candle', bg:'tavern' },
  residence:{ name:'주거 구역', sub:'사서의 집 · 여관 · 우물', x:120, y:640, icon:'house', portal:'home' },
  home:   { map:'home', name:'주인공의 집', sub:'사서의 집 · 정원과 석축', x:290, y:296, icon:'house', bg:'home', px:true },
  inn:    { map:'home', name:'여관', sub:'여행자 숙박시설 · 식당과 객실', x:1052, y:318, icon:'candle', bg:'inn', px:true },
  well:   { map:'home', name:'중앙 우물', sub:'주민들이 모이는 생활의 중심 · 생수를 길을 수 있다', x:718, y:552, icon:'water', bg:'well', px:true },
  gate:   { map:'home', name:'마을 중심', sub:'동쪽 성문을 지나 중앙 광장 쪽으로 나간다', x:1235, y:482, icon:'pin', portal:'town' },
  hs1:    { map:'home', name:'주민의 집', sub:'마을 사람들이 사는 집', x:112, y:548, icon:'pin', small:true, flavor:true },
  hs2:    { map:'home', name:'주민의 집', sub:'물레방아가 있는 집', x:190, y:805, icon:'pin', small:true, flavor:true },
  hs3:    { map:'home', name:'주민의 집', sub:'마을 사람들이 사는 집', x:665, y:385, icon:'pin', small:true, flavor:true },
  hs4:    { map:'home', name:'주민의 집', sub:'마을 사람들이 사는 집', x:705, y:885, icon:'pin', small:true, flavor:true },
  hs5:    { map:'home', name:'주민의 집', sub:'마을 사람들이 사는 집', x:1195, y:705, icon:'pin', small:true, flavor:true },
  hall:   { wide:true, name:'마을 회관', sub:'행정관 벤데트 · 낮 한정', x:680, y:385, icon:'scroll', bg:'townhall' },
  court:  { name:'재판소', sub:'이단 색출과 처벌', x:410, y:930, icon:'lock', locked:'2장 이후 개방' },
  church: { name:'교회', sub:'정화 의식과 금서 봉인 · 이단 감시', x:700, y:1150, icon:'scroll' },
  grave:  { name:'묘지', sub:'사후 조사 퀘스트의 기점 · 밤이면 안개가 낀다', x:975, y:1165, icon:'tomb' },
  altar:  { name:'폐제단', sub:'의식의 흔적이 남은 곳', x:300, y:320, icon:'lock', locked:'후반부 개방' }
};
const MAPS = {
  town: { img:'bg/ridel3.webp', w:1254, h:1254, hint:'장소를 눌러 이동하세요' },
  home: { img:'bg/residence.webp', w:1448, h:1086, hint:'사서의 집, 여관, 중앙 우물과 주민들의 집이 모여 있는 주거 구역' }
};
const ROOMS = {
  lobby:   { n:'로비', bg:'scenes/liblobby.webp', d:'낮에는 사서들이 오가고, 밤에는 서가 사이로 이상한 기척이 돈다.' },
  records: { n:'기록 보관소', bg:'scenes/archive.webp', d:'열람 대장과 반납 기록이 쌓여 있는 곳. 수석 사서 이렐의 영역.', dayOnly:true },
  cellar:  { n:'도서관 지하', bg:'scenes/records.webp', d:'서늘한 복도를 따라 감시 수정이 늘어서 있다. 야간 순찰 구역.' },
  ancient: { n:'고대 문서 열람실', bg:'scenes/hall.webp', d:'고대 문자와 마법 문장을 해석하는 방. 노엘의 연구 공간.', dayOnly:true },
  vault:   { n:'금서 보관소', bg:'scenes/vault.webp', d:'봉인된 금서가 잠들어 있어야 할 깊은 서고.', dayOnly:true }
};
Object.assign(ROOMS, {
  chFront:   { n:'교회 앞', bg:'scenes/churchfront.webp', d:'대성당처럼 우뚝 솟은 리델버그 교회. 늦은 시간에도 창마다 불빛이 흔들린다.' },
  chIn:      { n:'예배당', bg:'scenes/churchin.webp', wide:true, dayOnly:true, d:'촛불이 늘어선 예배당. 기도하는 사람들의 낮은 웅얼거림이 가득하다.' },
  graveyard: { n:'교회 옆 묘지', bg:'scenes/graveyard.webp', d:'교회 담장 아래로 이어지는 묘지. 안개와 달빛, 이름이 닳아 없어진 비석들.' },
  ruin:      { n:'묘지 뒤 폐가', bg:'scenes/ruinhouse.webp', d:'묘지 뒤편의 버려진 폐가. 판자를 덧댄 창틈으로 불빛이 새어 나온다.' },
  chVault:   { n:'교회 보관실', bg:'scenes/churchvault.webp', dayOnly:true, d:'교회의 서류와 기록함이 쌓인 어두운 보관실. 철창 너머로 지하 계단이 이어진다.' },
  desk:      { n:'대출 · 반납 데스크', bg:'scenes/deskhall.webp', dayOnly:true, d:'책을 빌리고 돌려받고, 새로 들어온 책을 검수하는 사서의 작업대.' },
  deep:      { n:'도서관 심층부', bg:'scenes/deeplib.webp', d:'도서관 가장 깊은 곳. 푸른 마력의 결정이 샹들리에처럼 매달려 있다.' },
  mural:     { n:'심층부 벽화', bg:'scenes/mural.webp', d:'별과 네 사람이 그려진 고대 벽화. 금이 간 선을 따라 희미한 마력이 흐른다.' },
  lab:       { n:'노엘의 연구실', bg:'scenes/lab.webp', dayOnly:true, d:'해독 중인 문서와 도구가 쌓인 노엘의 연구실.' }
});
Object.assign(ROOMS, {
  innFront: { n:'여관 앞', bg:'scenes/innout.webp', d:'여행자들이 쉬어 가는 큰 목조 여관. 침대 간판이 저녁 바람에 흔들린다.' },
  innHall:  { n:'식당', bg:'scenes/innhall.webp', d:'벽난로 불빛이 일렁이는 여관의 식당. 따뜻한 수프 냄새가 퍼진다.' },
  innRoom:  { n:'객실', bg:'scenes/innroom.webp', d:'낡았지만 아늑한 여관 객실. 창밖으로 달빛이 든다.' }
});
const PLACE_ROOMS = { inn:['innFront','innHall','innRoom'],  library:['lobby','records','cellar','ancient','vault','lab','desk','deep','mural'], home:['garden','living','kitchen','study','bedroom'], church:['chFront','chIn','chVault'], grave:['graveyard','ruin'] };
/* ---------------- 5장 하벨란트 데이터 ---------------- */
Object.assign(NAMES, { miner:'광부 브란', miner2:'늙은 광부 토르', mineelder:'교단 장로 마이렌', mute:'말 잃은 주민' });
Object.assign(ITEMS, {
  ancientseal: { n:'고대 인장', ic:'key', d:'하벨란트 유적 단상에서 얻은 오래된 인장. 기억·기계·마력·문장, 네 개의 표식이 한 줄로 새겨져 있다.', tag:'퀘스트', quest:true },
  slabrub:     { n:'석판 탁본', ic:'scroll', d:'유적 석판의 글자를 종이에 떠 낸 탁본. 군데군데 글자가 지워져 있다.', tag:'퀘스트', quest:true },
  designmemo:  { n:'봉인 설계 메모', ic:'scroll', d:'기억의 전당 단상에서 찾은 낡은 메모. 봉인을 만든 사람의 필체로 네 표식의 역할이 적혀 있다.', tag:'퀘스트', quest:true },
  minepass:    { n:'광부 허가증', ic:'scroll', d:'광부 교단의 인장이 찍힌 낡은 출입 허가증. 숙소 상자 안에 있었다.', tag:'퀘스트', quest:true },
  rpart:       { n:'감응 장치 부품', ic:'shard', d:'외곽 숲 의식 터에서 주운 금속 부품. 마력에 반응해 희미하게 떨린다.', tag:'퀘스트', quest:true },
  gravenote:   { n:'묘비 탁본', ic:'scroll', d:'이름 없는 묘비 앞면의 홈을 떠 낸 탁본. 네 갈래로 갈라진 열쇠 모양이다.', tag:'퀘스트', quest:true },
  memstone:    { n:'기억석 결정', ic:'crystal', d:'복원한 석판에서 떨어져 나온 보랏빛 결정. 쥐고 있으면 잊은 줄 알았던 장면이 흐릿하게 떠오른다.', tag:'퀘스트', quest:true }
});
Object.assign(PLACES, {
  hvTown:  { map:'havel', name:'하벨란트 마을 광장', sub:'말수가 줄어든 폐광 마을의 중심', x:790, y:600, icon:'pin', bg:'havel_town' },
  hvRuin:  { map:'havel', name:'고대 유적', sub:'기억의 전당으로 이어지는 폐허', x:225, y:545, icon:'scroll' },
  hvForest:{ map:'havel', name:'외곽 숲 폐허', sub:'교단의 의식 터가 남은 숲', x:300, y:255, icon:'moss', bg:'havel_forest' },
  hvGrave: { map:'havel', name:'광부 묘역', sub:'이름이 지워진 묘비들', x:1385, y:775, icon:'tomb', bg:'havel_grave' },
  hvLodge: { map:'havel', name:'광부 숙소', sub:'갱부들이 지내던 낡은 숙소', x:1275, y:520, icon:'house', bg:'havel_lodge' },
  hvStudy: { map:'havel', name:'언어 복원소', sub:'잃어버린 말을 되살리는 작업실', x:945, y:725, icon:'book', bg:'havel_study' }
});
MAPS.havel = { img:'bg/havel.webp', w:1536, h:1024, hint:'하벨란트 · 장소를 눌러 이동하세요' };
Object.assign(ROOMS, {
  hvGate:  { n:'유적 입구', bg:'scenes/havel_gate.webp', d:'쇠사슬과 톱니가 얽힌 석문. 틈새로 푸른 마력이 맥박처럼 깜빡인다.' },
  hvInner: { n:'유적 내부', bg:'scenes/havel_ruin.webp', d:'무너진 아치와 벽화, 단상 위로 푸른 빛줄기가 내려앉는 폐허.' },
  hvHall:  { n:'기억의 전당', bg:'scenes/havel_hall.webp', d:'푸른 기억석이 늘어선 거대한 전당. 바닥의 마법진이 희미하게 빛난다.' }
});
PLACE_ROOMS.hvRuin = ['hvGate', 'hvInner', 'hvHall'];
const OBJ = [
  { s:1, t:'도서관 로비에서 린과 이야기한다' },
  { s:2, t:'기록 보관소에서 이렐을 만난다' },
  { s:3, t:'열람 대장을 조사한다' },
  { s:4, t:'조사 결과를 이렐에게 보고한다' },
  { s:5, t:'지하에서 하그와 수상한 흔적을 찾는다' },
  { s:6, t:'고대 문서 열람실에서 노엘을 만난다' },
  { s:7, t:'노엘과 금서 보관소를 조사한다' },
  { s:8, t:'린·이렐·하그의 증언을 모은다' }
];

/* ---------------- 상태 ---------------- */
let S = null, scale = 1, started = false;
function newState(){
  return { name:'아르', playSec:0, day:1, phase:'day', tick:0, place:'library', room:'lobby', step:0, gold:50, hp:100, mp:100,
    items:{ quill:1, libkey:1 }, quick:['quill', null, null, null, null],
    trust:{ rin:70, irel:62, noel:72, hag:58, enoch:50, mari:68, jack:50, bendet:55, nora:70 }, c:{}, o:{}, stash:{}, mapId:'town',
    w:{}, seen:{}, journal:[], sel:null, pts:{ labor:0, nature:0, research:0 }, skills:{}, rw:0, farm:{ day:0, done:{} }, reqs:[], reqDone:{}, gift:{}, heart:{}, mail:{ read:0 }, stepDay:1, craftN:{ day:0, n:0 },
    fav:{ rin:45, irel:25, noel:40, hag:30, enoch:20, mari:35, jack:25, bendet:20, nora:35 } };
}
const SLOTS = 20, mem = {};
let storageOK = true; try { localStorage.setItem('bw_test', '1'); localStorage.removeItem('bw_test'); } catch(e){ storageOK = false; }
const slotKey = i => 'bookwarden_slot_' + i;
function readSlot(i){ try { const v = localStorage.getItem(slotKey(i)); if (v) return JSON.parse(v); } catch(e){} return mem[i] || null; }
function writeSlot(i, data){ mem[i] = data; try { localStorage.setItem(slotKey(i), JSON.stringify(data)); return true; } catch(e){ return false; } }
function delSlot(i){ delete mem[i]; try { localStorage.removeItem(slotKey(i)); } catch(e){} }
const anySave = () => { for (let i = 1; i <= SLOTS; i++) if (readSlot(i)) return true; return false; };
function save(slot){ const copy = JSON.parse(JSON.stringify(S)); copy.sel = null; return writeSlot(slot, { t: Date.now(), S: copy }); }
function loadSlot(slot){ const d = readSlot(slot); if (!d) return false; S = JSON.parse(JSON.stringify(d.S)); S.sel = null; S.name = S.name || '아르'; S.playSec = S.playSec || 0; S.pts = S.pts || { labor:0, nature:0, research:0 }; S.skills = S.skills || {}; S.farm = S.farm || { day:0, done:{} }; S.reqs = S.reqs || []; S.reqDone = S.reqDone || {}; S.gift = S.gift || {}; S.heart = S.heart || {}; S.mail = S.mail || { read:0 }; S.craftN = S.craftN || { day:0, n:0 }; if (!S.stepDay) S.stepDay = S.day; S.fav = Object.assign({ rin:45, irel:25, noel:40, hag:30, enoch:20, mari:35, jack:25, bendet:20, nora:35 }, S.fav || {}); if (S.rw === undefined) S.rw = 0; enterGame(); playBgm(); return true; }
const pad2 = n => String(n).padStart(2, '0');
const fmtT = s => `${pad2(Math.floor(s / 3600))}:${pad2(Math.floor(s % 3600 / 60))}:${pad2(s % 60)}`;
const fmtD = t => { const d = new Date(t); return `${d.getMonth() + 1}/${d.getDate()} ${pad2(d.getHours())}:${pad2(d.getMinutes())}`; };

/* ---------------- BGM (파일 경로만 채우면 자동 재생) ---------------- */
/* ---- 조작키 (e.code 기준이라 한글 입력 상태에서도 동작) ---- */
const KEYDEF = [
  { id:'quest', n:'퀘스트 패널', d:'KeyQ' }, { id:'inv', n:'인벤토리', d:'KeyI' }, { id:'shop', n:'구매/판매 창', d:'KeyB' }, { id:'map', n:'전체 지도', d:'KeyM' },
  { id:'journal', n:'기록 열람', d:'KeyJ' }, { id:'skill', n:'수첩 · 기술 탭', d:'KeyK' }, { id:'rel', n:'수첩 · 관계 탭', d:'KeyL' }, { id:'rest', n:'잠깐 쉬기', d:'KeyR' },
  { id:'up', n:'위로 이동', d:'KeyW' }, { id:'down', n:'아래로 이동', d:'KeyS' }, { id:'left', n:'왼쪽 이동', d:'KeyA' }, { id:'right', n:'오른쪽 이동', d:'KeyD' },
  { id:'q1', n:'퀵슬롯 1', d:'Digit1' }, { id:'q2', n:'퀵슬롯 2', d:'Digit2' }, { id:'q3', n:'퀵슬롯 3', d:'Digit3' }, { id:'q4', n:'퀵슬롯 4', d:'Digit4' }, { id:'q5', n:'퀵슬롯 5', d:'Digit5' }
];
const KEYS = {}; KEYDEF.forEach(k => { KEYS[k.id] = k.d; });
try { const o = JSON.parse(localStorage.getItem('bookwarden_keys') || 'null'); if (o) KEYDEF.forEach(k => { if (typeof o[k.id] === 'string') KEYS[k.id] = o[k.id]; }); } catch(e) {}
const saveKeys = () => { try { localStorage.setItem('bookwarden_keys', JSON.stringify(KEYS)); } catch(e) {} };
const OKCODE = c => /^(Key[A-Z]|Digit[0-9]|Numpad[0-9]|Semicolon|Comma|Period|Slash|BracketLeft|BracketRight|Backquote|Minus|Equal|Quote|Backslash|Tab|ShiftLeft|ShiftRight)$/.test(c);
const keyLabel = c => c.startsWith('Key') ? c.slice(3) : c.startsWith('Digit') ? c.slice(5) : c.startsWith('Numpad') ? 'Num' + c.slice(6) : ({ Semicolon:';', Comma:',', Period:'.', Slash:'/', BracketLeft:'[', BracketRight:']', Backquote:'`', Minus:'-', Equal:'=', Quote:"'", Backslash:'\\', Tab:'Tab', ShiftLeft:'Shift', ShiftRight:'Shift' }[c] || c);
let keyCap = null;
function renderKeyHints(){
  const L = id => `<kbd>${keyLabel(KEYS[id])}</kbd>`;
  const mv = ['up','left','down','right'].map(id => keyLabel(KEYS[id])).join('');
  const ks = $('#keys'); if (ks) ks.innerHTML = `${L('quest')}퀘스트 ${L('inv')}인벤토리 ${L('shop')}상점 ${L('map')}지도<br>${L('journal')}기록 ${L('skill')}기술 ${L('rel')}관계 ${L('rest')}쉬기<br><kbd>${mv}</kbd>이동 <kbd>${keyLabel(KEYS.q1)}-${keyLabel(KEYS.q5)}</kbd>퀵슬롯 <kbd>Esc</kbd>메뉴`;
  const hk = $('#helpKeys'); if (hk) hk.innerHTML = `<div><kbd>${mv}</kbd><kbd>방향키</kbd>방 이동 (화살표 버튼과 같음) · 마을 지도에서는 위/아래 스크롤</div>
    <div>${L('quest')}퀘스트 패널 &nbsp; ${L('inv')}인벤토리 &nbsp; ${L('shop')}구매/판매 창</div>
    <div>${L('map')}전체 지도 &nbsp; ${L('journal')}기록 열람 &nbsp; ${L('skill')}기술 &nbsp; ${L('rel')}관계 &nbsp; <kbd>Esc</kbd>메뉴</div>
    <div>${L('rest')}잠깐 쉬기 &nbsp; <kbd>${keyLabel(KEYS.q1)}-${keyLabel(KEYS.q5)}</kbd>퀵슬롯 사용</div>
    <div style="font-size:13px;color:#cdbb8b;margin-top:4px;word-break:keep-all">조작키는 미니맵의 ⚙ 버튼에서 바꿀 수 있어요.</div>`;
}
function openKeys(){ keyCap = null; renderKeyList(); showOv('#ovKeys'); }
function renderKeyList(){
  const box = $('#keyList'); box.innerHTML = '';
  KEYDEF.forEach(k => {
    const r = el('div', 'kr' + (keyCap === k.id ? ' cap' : ''), `<span>${k.n}</span><button>${keyCap === k.id ? '키를 누르세요…' : keyLabel(KEYS[k.id])}</button>`);
    r.querySelector('button').onclick = () => { keyCap = keyCap === k.id ? null : k.id; renderKeyList(); };
    box.appendChild(r);
  });
}
function capKey(e){
  if (e.code === 'Escape') { keyCap = null; renderKeyList(); return; }
  if (!OKCODE(e.code)) { toast('이 키는 사용할 수 없습니다 (영문·숫자·일부 기호 키만 가능)', 'bad'); return; }
  const id = keyCap, old = KEYS[id], other = Object.keys(KEYS).find(x => x !== id && KEYS[x] === e.code);
  if (other) { KEYS[other] = old; toast(`<b>${KEYDEF.find(k => k.id === other).n}</b> 키와 서로 바꿨습니다`, 'item'); }
  KEYS[id] = e.code; keyCap = null; saveKeys(); renderKeyHints(); renderKeyList();
}
const OPT = { bgm:.7, speed:2 };
try { const o = JSON.parse(localStorage.getItem('bookwarden_opt') || 'null'); if (o) { OPT.bgm = Math.max(0, Math.min(1, +o.bgm)); OPT.speed = [1,2,4].includes(+o.speed) ? +o.speed : 2; } } catch(e){}
function saveOpt(){ try { localStorage.setItem('bookwarden_opt', JSON.stringify(OPT)); } catch(e){} }
const BGM_FILES = { title:'bgm/title.mp3', library:'bgm/library.mp3', home:'bgm/home.mp3', inn:'bgm/inn.mp3', tavern:'bgm/tavern.mp3', squareDay:'bgm/squareday.mp3', squareNight:'bgm/squarenight.mp3' };
const BGM_GAIN = { tavern:0.9, squareDay:0.86, squareNight:0.93 };   // 곡마다 원래 크기가 조금씩 달라서 맞춰 주는 배율
const BGM_MASTER = 0.3;            // 곡 자체가 커서 전체적으로 낮춰 둔 기본 배율 (슬라이더 100% = 이 값)
const BGM_IN = 1.8, BGM_OUT = 1.0, TITLE_DELAY = 0, TITLE_IN = 0.8; // 장면이 바뀔 때 페이드 인/아웃 시간(초). 타이틀 곡은 앞 2초가 원래 조용해서 대기 없이 바로 시작
let bgmVoices = [], bgmKey = null, bgmTick = null, titleHush = false, titleTimer = null;
function bgmKeyNow(){ if (!S || !started) return titleHush ? null : 'title'; if (S.place === 'library') return 'library'; if (S.place === 'home') return 'home'; if (S.place === 'inn') return S.room === 'innHall' || S.room === 'innRoom' ? 'inn' : null; if (S.place === 'tavern') return 'tavern'; if (S.place === 'square') return isDay() ? 'squareDay' : 'squareNight'; if (S.place && S.place.startsWith('hv')) return 'squareNight'; return null; }
function bgmSpawn(key, fadeSec){
  const el = new Audio(AS(BGM_FILES[key])); el.loop = false; el.preload = 'auto'; el.volume = 0;
  const v = { key, el, env:0, dir:1, rate:1 / fadeSec, spawnedNext:false };
  bgmVoices.push(v); el.play().catch(() => {}); el.addEventListener('ended', () => { v.ended = true; });
  return v;
}
function bgmRun(){
  const now = performance.now(), dt = Math.min(.25, (now - (bgmRun.t || now)) / 1000); bgmRun.t = now;
  bgmVoices.forEach(v => {
    const d = v.el.duration, left = isFinite(d) ? d - v.el.currentTime : 99, xf = isFinite(d) ? Math.min(4, d * .2) : 4;
    // 곡이 끝나기 전에 같은 곡을 처음부터 겹쳐 시작해서 반복 구간이 자연스럽게 이어지게 한다
    if (v.dir > 0 && !v.spawnedNext && !v.el.paused && left <= xf) { v.spawnedNext = true; v.dir = -1; v.rate = 1 / Math.max(.5, left); bgmSpawn(v.key, Math.max(.5, left)); }
    v.env = Math.max(0, Math.min(1, v.env + v.dir * v.rate * dt));
    v.el.volume = Math.max(0, Math.min(1, Math.sin(v.env * Math.PI / 2) * OPT.bgm * BGM_MASTER * (BGM_GAIN[v.key] || 1)));
    if (v.dir < 0 && (v.env <= 0 || v.ended)) { try { v.el.pause(); } catch(e){} v.dead = true; }
  });
  bgmVoices = bgmVoices.filter(v => !v.dead);
}
function playBgm(){
  const key = bgmKeyNow(); if (key === bgmKey) return; bgmKey = key;
  bgmVoices.forEach(v => { v.dir = -1; v.rate = 1 / BGM_OUT; v.spawnedNext = true; });
  clearTimeout(titleTimer);
  if (key === 'title') titleTimer = setTimeout(() => { if (bgmKey === 'title' && !bgmVoices.some(v => v.key === 'title' && v.dir > 0)) bgmSpawn('title', TITLE_IN); }, TITLE_DELAY);
  else if (key && BGM_FILES[key]) bgmSpawn(key, BGM_IN);
  if (!bgmTick) bgmTick = setInterval(bgmRun, 80);
}
// 브라우저는 첫 클릭 전까지 소리를 막으므로, 첫 입력 때 한 번 다시 재생을 시도한다
['pointerdown', 'keydown'].forEach(ev => addEventListener(ev, () => { bgmVoices.forEach(v => { if (v.el.paused && !v.dead && !v.waiting) { if (v.key === 'title') { v.waiting = true; setTimeout(() => { v.waiting = false; if (!v.dead && v.dir > 0) v.el.play().catch(() => {}); }, TITLE_DELAY); } else v.el.play().catch(() => {}); } }); }, { capture:true }));

/* ---------------- 화면 맞춤 ---------------- */
function fit(){ scale = Math.min(innerWidth / 1280, innerHeight / 720); $('#stage').style.transform = `translate(-50%,-50%) scale(${scale})`; }
addEventListener('resize', fit);

/* ---------------- 토스트 ---------------- */
function toast0(msg){ const t = el('div', 'toast', msg); t.style.position = 'absolute'; t.style.left = '50%'; t.style.top = '640px'; t.style.transform = 'translateX(-50%)'; $('#stage').appendChild(t); setTimeout(() => t.remove(), 2500); }
function toast(msg, kind=''){ const box = $('#toasts'); const t = el('div', 'toast ' + kind, msg); box.appendChild(t); while (box.children.length > 4) box.firstChild.remove(); setTimeout(() => t.remove(), 3600); }

/* ---------------- 신뢰도 ---------------- */
function band(v){ return v >= 70 ? { t:'의심 없음', c:'#6ccf7f' } : v >= 40 ? { t:'수상함 감지', c:'#e6b84a' } : { t:'의심 확정', c:'#e0553f' }; }
function trust(id, d, why){
  const old = S.trust[id] ?? 60; S.trust[id] = Math.max(0, Math.min(100, old + d));
  S.fav = S.fav || {}; const fo = S.fav[id] ?? 30, fd = d >= 0 ? Math.round(d * 0.8) : Math.round(d / 2);
  S.fav[id] = Math.max(0, Math.min(100, fo + fd));
  const sign = d >= 0 ? '+' : '', fs = fd >= 0 ? '+' : '';
  toast(`${NAMES[id]} 신뢰도 <b>${sign}${d}</b>${fd ? ` · 호감도 <b>${fs}${fd}</b>` : ''}${why ? ' · ' + why : ''}`, d >= 0 ? 'good' : 'bad');
}


/* ---------------- 화폐 단위: 1 크로(동) · 10 크로 = 1 크로나(은) · 100 크로 = 1 크론(금) ---------------- */
const fmtK = n => { n = Math.max(0, Math.floor(n)); const g = Math.floor(n / 100), sl = Math.floor(n % 100 / 10), b = n % 10, p = [];
  if (g) p.push(g + '크론'); if (sl) p.push(sl + '크로나'); if (b || !p.length) p.push(b + '크로'); return p.join(' '); };

/* ---------------- 빛 퍼지는 연출 (기술 해금) ---------------- */
function burstAt(elm){
  if (!elm) return; const st = $('#stage'), sr = st.getBoundingClientRect(), k = sr.width / 1280, r = elm.getBoundingClientRect();
  const cx = (r.left + r.width / 2 - sr.left) / k, cy = (r.top + r.height / 2 - sr.top) / k;
  const i = document.createElement('img'); i.className = 'fxOnce'; i.src = AS('ui/burstfx.webp'); i.style.cssText = `left:${cx - 112}px;top:${cy - 128}px;width:224px;height:216px`; st.appendChild(i); setTimeout(() => i.remove(), 1500);
}
/* ---------------- 크로 획득 연출 ---------------- */
function goldFx(n){
  const st = $('#stage'), sr = st.getBoundingClientRect(), k = sr.width / 1280, hr = $('#goldHud').getBoundingClientRect();
  const tx = (hr.left + hr.width / 2 - sr.left) / k, ty = (hr.top + hr.height / 2 - sr.top) / k;
  const gC = Math.floor(n / 100), sC = Math.floor(n % 100 / 10), bC = n % 10;
  let coins = [...Array(Math.min(gC, 4)).fill('ui/coinfx.png'), ...Array(Math.min(sC, 5)).fill('ui/coinfx_s.png'), ...Array(Math.min(bC, gC + sC ? 3 : 8)).fill('ui/coinfx_b.png')].slice(0, 8);
  const cnt = coins.length;
  for (let i = 0; i < cnt; i++) {
    const c = document.createElement('div'); c.className = 'cfx'; c.style.backgroundImage = `url(${AS(coins[i])})`; c.style.visibility = 'hidden'; st.appendChild(c);
    const sx = 640 + (Math.random() - 0.5) * 220, sy = 470 + (Math.random() - 0.5) * 40, vx = (Math.random() - 0.5) * 150, vy = -(260 + Math.random() * 120), delay = i * 70, ph0 = Math.floor(Math.random() * 48);
    const POP = 520, FLY = 560; let t0 = null;
    const tick = now => {
      if (t0 === null) t0 = now + delay; const t = now - t0;
      if (t < 0) { requestAnimationFrame(tick); return; }
      let x, y;
      if (t < POP) { const s = t / 1000; x = sx + vx * s; y = sy + vy * s + 520 * s * s; c.style.opacity = Math.min(1, t / 80); }
      else { const s = Math.min(1, (t - POP) / FLY), e = s * s * (3 - 2 * s), s0 = POP / 1000; const px = sx + vx * s0, py = sy + vy * s0 + 520 * s0 * s0; x = px + (tx - px) * e; y = py + (ty - py) * e; c.style.opacity = 1 - Math.max(0, s - 0.85) * 4; }
      const f = (ph0 + Math.floor(t / 33)) % 48;
      c.style.backgroundPosition = `${-(f % 8) * 48}px ${-Math.floor(f / 8) * 48}px`;
      c.style.transform = `translate(${x - 24}px,${y - 24}px)`; c.style.visibility = 'visible';
      if (t < POP + FLY) requestAnimationFrame(tick);
      else { c.remove(); const g = $('#goldHud'); g.classList.remove('flash'); void g.offsetWidth; g.classList.add('flash'); }
    };
    requestAnimationFrame(tick);
  }
}
function addItem(id, n=1){
  if (!S.stash) S.stash = {};
  // 한도체크: 퀘스트 아이템(스토리 필수)과 이미 가진 아이템은 한도와 무관하게 항상 획득.
  // 새 일반 아이템인데 가방(INV_MAX)이 가득 찬 경우에만 보관함으로 보낸다(아이템 손실 방지).
  if (!ITEMS[id].quest && !(S.items[id] > 0) && itemList().length >= INV_MAX) {
    S.stash[id] = (S.stash[id] || 0) + n;
    toast(`가방이 가득 차서 보관함에 넣었다: <b>${ITEMS[id].n}</b>`, 'item'); renderInv(); renderQuick(); return;
  }
  S.items[id] = (S.items[id] || 0) + n; toast(`획득: <b>${ITEMS[id].n}</b>`, 'item'); renderInv(); renderQuick();
}
const JCH = [{ n:'서장', from:0 }, { n:'1장', from:9 }, { n:'2장', from:15 }, { n:'3장', from:26 }, { n:'4장', from:32 }, { n:'5장', from:42 }];
const jChOf = st => { let r = 0; JCH.forEach((c, i) => { if (st >= c.from) r = i; }); return r; };
let jTab = -1;
function addJ(title, text){ if (S.journal.some(j => j.title === title)) return; S.journal.push({ title, text, day:S.day, phase:S.phase, ch:jChOf(S.step) }); toast('기록에 추가됨: <b>' + title + '</b>', 'item'); }
function useMP(n){ S.mp = Math.max(0, S.mp - n); renderBars(); }

/* ---------------- 시간 ---------------- */
function advance(n=1){
  while (n-- > 0) {
    S.tick++;
    if (S.tick >= TICKS[S.phase]) {
      S.tick = 0;
      if (S.phase === 'day') { S.phase = 'night'; toast('해가 저물었다. 도서관 대부분이 문을 닫는다.' + ((S.place === 'library' && ROOMS[S.room].dayOnly) ? ' 서둘러 로비로 나가자.' : '')); }
      else { S.phase = 'day'; S.day++; S.mp = Math.min(100, S.mp + 45); toast(`${S.day}일차 ${DAYS[(S.day-1)%7]}요일 · 날이 밝았다 (기력 +45)`); if (S.stepDay !== undefined) stallCheck(); }
    }
  }
  S.phase === 'day' ? (document.body.classList.add('day'), document.body.classList.remove('night')) : (document.body.classList.add('night'), document.body.classList.remove('day'));
  renderAll();
}
function rest(){
  if (dlgActive || sleeping) return;
  const g = hasSk('breath') ? 14 : 8; S.mp = Math.min(100, S.mp + g); toast(`잠시 숨을 돌렸다 · 기력 <b>+${g}</b>`, 'good'); advance(2);
}
const isDay = () => S.phase === 'day';
const PN = { labor:'노동 포인트', nature:'자연 포인트', research:'연구 포인트' };
const CNT = () => (S.cnt = S.cnt || { cleanse:0, craft:0, potion:0, harvest:0 });
const SKILLS = [
  { id:'tidy',     n:'기초 기록술', d:'조사 지점에서 쓰는 기력이 2 줄어든다 (최소 1). [문서 정리 속도 +10%]', cost:{ research:15 }, cond:'도서관 튜토리얼 완료', ok:() => S.step >= 9 },
  { id:'breath',   n:'숨 고르기', d:'잠깐 쉬기(R)의 기력 회복이 +8에서 +14로 늘어난다.', cost:{ labor:10 }, cond:'조건 없음', ok:() => true },
  { id:'deep',     n:'깊은 잠', d:'잠을 자는 동안 칸마다 기력이 2씩 더 회복된다.', cost:{ nature:8, labor:8 }, cond:'조건 없음', ok:() => true },
  { id:'herb',     n:'초급 정화술', d:'정화 약초의 회복량이 +5 늘어난다. [금서 오염 해제 +5%]', cost:{ nature:20 }, cond:'정화 약초·약물 사용 3회', ok:() => CNT().cleanse >= 3, prog:() => `${Math.min(3, CNT().cleanse)}/3` },
  { id:'craft1',   n:'기본 제작술', d:'조합대로 만들 때 10% 확률로 하나가 더 나온다. [제작 성공률 +10%]', cost:{ labor:25 }, cond:'조합대 제작 5회', ok:() => CNT().craft >= 5, prog:() => `${Math.min(5, CNT().craft)}/5` },
  { id:'read',     n:'문장 감식안', d:'퀘스트 보상으로 얻는 연구 포인트가 20% 늘어난다. [금서 문장 해석력 상승]', cost:{ research:30, nature:10 }, cond:'2장 「결속문」 해독 완료', ok:() => S.step >= 20 },
  { id:'gather',   n:'정밀 채집술', d:'재배에서 거둘 때 20% 확률로 하나가 더 나온다. [희귀 재료 채집 확률 +20%]', cost:{ nature:30, labor:15 }, cond:'재배 10회', ok:() => CNT().harvest >= 10, prog:() => `${Math.min(10, CNT().harvest)}/10` },
  { id:'memory',   n:'기억 복원법', d:'선물·의뢰로 오르는 호감도가 +1씩 늘어난다. [과거 기록 복원률 +15%]', cost:{ research:40, nature:20 }, cond:'2장 「에녹의 정체」 확인', ok:() => S.step >= 24 },
  { id:'alchemy',  n:'연금 반응식 설계', d:'차·오믈렛·정화 약물의 회복량이 15% 늘어난다. [정화 약물 효능 +15%]', cost:{ research:35, labor:30 }, cond:'정화 약물 1회 제작', ok:() => CNT().potion >= 1, prog:() => `${Math.min(1, CNT().potion)}/1` },
  { id:'redesign', n:'도서관 설계 개조', d:'집을 개조해 수확량이 각각 +1, 수면 회복이 +2 늘어난다. [개인 공간 업그레이드]', cost:{ labor:30, research:30, nature:20 }, cond:'마을 평판 65 이상', ok:() => { const v = REL_NPC.map(n => S.trust[n.id] ?? 50); return Math.round(v.reduce((a, b) => a + b, 0) / v.length) >= 65; } },
  { id:'machine',  n:'기계 조립 응용', d:'탐지 장치와 봉인기를 조립할 수 있다.', cost:{ labor:40, research:30 }, cond:'페르카스 공방 퀘스트 (이후 장)', ok:() => false, future:true },
  { id:'index',    n:'금서 색인', d:'퀘스트 보상 연구 포인트가 10% 더 늘어난다. [금서 분류 속도 상승]', cost:{ research:35 }, cond:'1장 완료', ok:() => S.step >= 15 },
  { id:'seal',     n:'봉인 안정화', d:'불안정한 금서의 봉인을 오래 유지한다.', cost:{ research:45, nature:25 }, cond:'5장 「봉인식 연습」 완료', ok:() => S.step >= 50 },
  { id:'curse',    n:'저주 감식', d:'금서에 깃든 저주의 종류를 한눈에 알아본다.', cost:{ research:60, nature:35, labor:20 }, cond:'이후 장에서 해금', ok:() => false, future:true },
  { id:'bargain',  n:'흥정술', d:'가판대 판매 시세가 8% 오른다.', cost:{ labor:25, research:15 }, cond:'가판대에서 물건 10개 판매', ok:() => soldTotal() >= 10, prog:() => `${Math.min(10, soldTotal())}/10` },
  { id:'workshop', n:'공방 확장', d:'조합대에서 한 번에 두 개씩 만들 수 있다.', cost:{ labor:45, research:30 }, cond:'이후 장에서 해금', ok:() => false, future:true },
  { id:'caravan',  n:'상단 거래', d:'다른 마을 상인과 대량 거래를 할 수 있다.', cost:{ labor:55, research:40, nature:20 }, cond:'이후 장에서 해금', ok:() => false, future:true },
  { id:'sprout',   n:'새싹 가꾸기', d:'재배 한 번에 드는 기력이 1 줄어든다 (최소 1).', cost:{ nature:15 }, cond:'재배 5회', ok:() => CNT().harvest >= 5, prog:() => `${Math.min(5, CNT().harvest)}/5` },
  { id:'bucket',   n:'두레박 개량', d:'우물에서 하루에 길을 수 있는 횟수가 4에서 6으로 늘어난다.', cost:{ nature:12, labor:12 }, cond:'우물 물 길기 8회', ok:() => (CNT().well || 0) >= 8, prog:() => `${Math.min(8, CNT().well || 0)}/8` },
  { id:'field',    n:'넓은 밭', d:'재배를 종류마다 하루 4번 할 수 있다.', cost:{ nature:35, labor:25 }, cond:'재배 20회', ok:() => CNT().harvest >= 20, prog:() => `${Math.min(20, CNT().harvest)}/20` },
  { id:'rare',     n:'희귀 채집', d:'깊은 숲과 폐허에서 귀한 재료를 찾는다.', cost:{ nature:50, research:25 }, cond:'이후 장에서 해금', ok:() => false, future:true },
  { id:'quill',    n:'깃펜 손질', d:'조합대로 얻는 노동 포인트 횟수가 하루 5회에서 8회로 늘어난다.', cost:{ labor:12 }, cond:'조건 없음', ok:() => true },
  { id:'letter',   n:'서신 능숙', d:'편지로 마음을 전하는 솜씨가 좋아진다.', cost:{ research:40, labor:20 }, cond:'이후 장에서 해금', ok:() => false, future:true },
  { id:'press',    n:'소형 인쇄기', d:'기록을 여러 부 찍어 낼 수 있다.', cost:{ labor:50, research:45 }, cond:'이후 장에서 해금', ok:() => false, future:true },
  { id:'author',   n:'작가의 길', d:'스스로 쓴 이야기를 세상에 남긴다.', cost:{ research:70, nature:30, labor:40 }, cond:'이후 장에서 해금', ok:() => false, future:true },
  { id:'ritual',   n:'고대 의식 분해법', d:'고대 의식 봉인 성공률 +20%.', cost:{ research:50, nature:40 }, cond:'시공간 불안정 지역 조사 (이후 장)', ok:() => false, future:true }
];
const SK_TABS = [ { cat:'bookG', n:'금서' }, { cat:'bookY', n:'제작' }, { cat:'bookE', n:'채집' }, { cat:'bookP', n:'집필' } ];
const SKT = {   // 분야별 가지: 부모를 먼저 익혀야 다음 기술을 익힐 수 있다
  tidy:    { p:'root',    col:1, row:1,   cat:'bookG' },
  read:    { p:'tidy',    col:2, row:1,   cat:'bookG' },
  index:   { p:'read',    col:3, row:0,   cat:'bookG' },
  ritual:  { p:'read',    col:3, row:2,   cat:'bookG' },
  seal:    { p:'ritual',  col:4, row:1.5, cat:'bookG' },
  curse:   { p:'ritual',  col:4, row:2.5, cat:'bookG' },
  craft1:  { p:'root',    col:1, row:1.5, cat:'bookY' },
  alchemy: { p:'craft1',  col:2, row:0.5, cat:'bookY' },
  machine: { p:'alchemy', col:3, row:0.5, cat:'bookY' },
  bargain: { p:'craft1',  col:2, row:2.5, cat:'bookY' },
  caravan: { p:'bargain', col:3, row:2.5, cat:'bookY' },
  workshop:{ p:'machine', col:4, row:0.5, cat:'bookY' },
  herb:    { p:'root',    col:1, row:0.5, cat:'bookE' },
  breath:  { p:'root',    col:1, row:2.5, cat:'bookE' },
  gather:  { p:'herb',    col:2, row:0,   cat:'bookE' },
  deep:    { p:'breath',  col:2, row:2.5, cat:'bookE' },
  sprout:  { p:'herb',    col:2, row:1,   cat:'bookE' },
  field:   { p:'sprout',  col:3, row:1,   cat:'bookE' },
  rare:    { p:'gather',  col:3, row:0,   cat:'bookE' },
  bucket:  { p:'breath',  col:2, row:3.5, cat:'bookE' },
  quill:   { p:'root',    col:1, row:1.5, cat:'bookP' },
  memory:  { p:'quill',   col:2, row:0.5, cat:'bookP' },
  redesign:{ p:'quill',   col:2, row:2.5, cat:'bookP' },
  letter:  { p:'memory',  col:3, row:0.5, cat:'bookP' },
  press:   { p:'redesign',col:3, row:2.5, cat:'bookP' },
  author:  { p:'press',   col:4, row:2.5, cat:'bookP' }
};
let skTab = 'bookG';
const soldTotal = () => Object.values((S.stall && S.stall.sold) || {}).reduce((a, b) => a + b, 0);
const SK_ROOT = { col:0, row:1.5 };
let skSel = null;
const hasSk = id => !!(S && S.skills && S.skills[id]);
const STEP_REW = { 2:{ labor:4, nature:2 }, 4:{ research:6 }, 6:{ labor:6, nature:3 }, 7:{ research:8 }, 8:{ labor:5, research:7 }, 12:{ labor:5 },
  19:{ research:6, nature:4 }, 20:{ research:7 }, 22:{ nature:6, labor:5 }, 24:{ research:6 }, 26:{ research:5 }, 28:{ nature:5, gold:10 }, 29:{ research:4 }, 31:{ research:6 },
  32:{ research:6 }, 33:{ research:5 }, 34:{ labor:4 }, 35:{ research:5, gold:10 }, 36:{ nature:3, research:5 }, 37:{ research:6 }, 38:{ research:5 }, 39:{ research:7 }, 40:{ research:8, labor:6, gold:20 },
  42:{ labor:3 }, 43:{ research:4 }, 44:{ research:5 }, 45:{ labor:4, nature:3 }, 46:{ research:7 }, 47:{ research:8, gold:150 }, 48:{ research:5 }, 49:{ research:6 }, 50:{ research:10, labor:8, gold:60 } };
function reward(r){
  const parts = [], m = (hasSk('read') ? 1.2 : 1) + (hasSk('index') ? 0.1 : 0); S.pts = S.pts || { labor:0, nature:0, research:0 };
  ['labor','nature','research'].forEach(k => { if (r[k]) { const v = k === 'research' ? Math.ceil(r[k] * m) : r[k]; S.pts[k] += v; parts.push(`${PN[k]} +${v}`); } });
  if (r.gold) { S.gold += r.gold; parts.push(`크로 +${r.gold}`); }
  if (parts.length) toast('보상: <b>' + parts.join(' · ') + '</b>', 'item');
}
function giveStepRewards(){
  const cur = Math.floor(S.step || 0); if (S.rw === undefined) S.rw = cur;
  if (S._ls !== cur) { S._ls = cur; S.stepDay = S.day; }
  if (S.rw >= cur) return;
  const sum = { labor:0, nature:0, research:0, gold:0 };
  while (S.rw < cur) { S.rw++; const r = STEP_REW[S.rw]; if (r) Object.keys(r).forEach(k => { sum[k] += r[k]; }); }
  reward(sum);
}
/* ---- 뽑기(연타) / 기다리기 연출 ---- */
let actState = null;
const artImg = (icon, sz = 96) => `<img src="${ICON[icon]}" style="width:${sz}px;height:${['crystal', 'luggage', 'pillow', 'mugg', 'sushi', 'candle', 'sundae', 'cheese', 'beer', 'coffee', 'pan', 'potpan', 'pot', 'milk', 'ricesack', 'ricebowl', 'friedegg', 'pizza', 'chili', 'coconut', 'fish', 'mushroom', 'paprika', 'stew', 'choco', 'locpin', 'megaphone', 'bolt', 'teacup', 'cauldron', 'case', 'book3', 'noodle', 'flame', 'soup', 'gift', 'egg', 'potion_red', 'potion_blue', 'potion_purple', 'potion_gold', 'potion_silver', 'potion_white', 'potion_black', 'potion_brown', 'potion_amber', 'potion_clear', 'bread', 'herb', 'scroll', 'steak', 'roast', 'lettuce', 'plum', 'croissant', 'burger', 'donut', 'grapes', 'bomb', 'pine', 'calendar', 'potion', 'backpack', 'house', 'book2', 'bush', 'moneybag', 'tomb', 'key2', 'hourglass', 'horseshoe', 'flask', 'bag', 'book', 'moss', 'berry', 'key', 'apple'].includes(icon) ? sz : sz * 14 / 16}px;image-rendering:${icon === 'crystal' ? 'auto' : 'pixelated'}">`;
function actClose(){ if (actState && actState.timer) cancelAnimationFrame(actState.timer); if (actState && actState.key) document.removeEventListener('keydown', actState.key, true); actState = null; const tm = $('#actTime'); if (tm) tm.style.display = 'none'; const ab = $('.actbar'); if (ab) ab.style.display = ''; showOv(null); }
function startClickAct(o){   // 타이밍 뽑기: 움직이는 표시가 초록 칸에 들어왔을 때 한 번만 누르면 성공
  const me = actState = { done:false };
  $('#actTitle').textContent = o.title; $('#actArt').innerHTML = artImg(o.icon, 112); $('#actArt').className = '';
  $('#actHint').textContent = o.hint || '표시가 초록 칸에 들어올 때 누르세요!'; $('#actStamp').textContent = '';
  $('.actbar').style.display = 'none'; const tm = $('#actTime'); tm.style.display = 'block';
  const zw = Math.max(0.12, 0.26 - (o.need || 5) * 0.012), zx = 0.18 + Math.random() * (0.64 - zw);   // 칸 크기: 작물 난이도에 따라
  const zone = $('#atZone'), cur = $('#atCur'); zone.style.left = (zx * 100) + '%'; zone.style.width = (zw * 100) + '%';
  const speed = (0.9 + (o.need || 5) * 0.08) * 0.78, t0 = performance.now(); let pos = 0;
  const loop = () => { if (actState !== me || me.done) return; const t = ((performance.now() - t0) / 1000 * speed) % 2; pos = t < 1 ? t : 2 - t; cur.style.left = (pos * 100) + '%'; me.timer = requestAnimationFrame(loop); };
  me.timer = requestAnimationFrame(loop);
  const b = $('#actBtn'); b.style.display = ''; b.textContent = o.btn || '뽑기!'; b.disabled = false;
  const press = () => { if (actState !== me || me.done) return;
    const art = $('#actArt'); art.classList.remove('shake'); void art.offsetWidth; art.classList.add('shake');
    if (pos >= zx && pos <= zx + zw) { me.done = true; cancelAnimationFrame(me.timer); b.disabled = true; $('#actStamp').textContent = o.doneText || '뽑았다!'; art.classList.add('pop'); $('#actHint').textContent = ''; setTimeout(() => { if (actState === me) { actClose(); o.onDone(); } }, 800); }
    else { $('#actHint').textContent = pos < zx ? '조금 일렀어요! 다시!' : '조금 늦었어요! 다시!'; } };
  b.onclick = press; me.key = e => { if (e.code === 'Space' || e.code === 'Enter') { e.preventDefault(); e.stopPropagation(); press(); } };
  document.addEventListener('keydown', me.key, true);
  $('#actCancel').onclick = () => { actClose(); if (o.onCancel) o.onCancel(); }; showOv('#ovAct');
}
function startWaitAct(o){
  actState = { done:false }; $('.actbar').style.display = ''; $('#actTime').style.display = 'none'; $('#actTitle').textContent = o.title; $('#actArt').innerHTML = artImg(o.icon, 112); $('#actArt').className = 'bob';
  $('#actHint').textContent = o.hint || ''; $('#actFill').style.width = '0%'; $('#actStamp').textContent = ''; $('#actBtn').style.display = 'none';
  const st = performance.now(), me = actState;
  const tick = () => { if (actState !== me) return; const p = Math.min(1, (performance.now() - st) / o.ms); $('#actFill').style.width = (p * 100) + '%';
    if (p < 1) { me.timer = requestAnimationFrame(tick); } else { me.done = true; $('#actStamp').textContent = o.doneText || '완료!'; $('#actArt').classList.add('pop'); setTimeout(() => { if (actState === me) { actClose(); o.onDone(); } }, 650); } };
  $('#actCancel').onclick = actClose; showOv('#ovAct'); me.timer = requestAnimationFrame(tick);
}
/* ---- 집 수확 ---- */
const FARM = [
  { id:'herb',  name:'약초 텃밭', icon:'herb',  max:2, x:800, y:560, need:5, item:'herb',  n:() => 1, rw:{ nature:1 }, sub:'정화 약초를 뽑는다' },
  { id:'berry', name:'베리 덤불', icon:'berry', x:340, y:560, need:6, item:'berry', n:() => 2, rw:{ nature:1 }, sub:'야생 베리를 딴다' },
  { id:'egg',   name:'닭장',      icon:'egg',   x:300, y:430, need:4, item:'egg',   n:() => 2, rw:{ labor:1 },  sub:'온전한 달걀 2개를 골라 바구니에 담는다', game:'egg' },
  { id:'chili', name:'고추 화분', icon:'chili', x:560, y:560, need:5, item:'chili', n:() => 1, rw:{ nature:1 }, sub:'매운 고추를 딴다' },
  { id:'mushroom', name:'버섯 나무', icon:'mushroom', max:1, x:600, y:430, need:5, item:'mushroom', n:() => 3, rw:{ nature:1 }, sub:'버섯 나무에서 한 번에 3개를 뽑는다', game:'mushroom' },
  { id:'paprika', name:'파프리카 밭', icon:'paprika', max:2, x:1060, y:560, need:5, item:'paprika', n:() => 1, rw:{ nature:1 }, sub:'파프리카를 딴다' },
  { id:'moss',  name:'석축 이끼', icon:'moss',  x:900, y:430, need:5, item:'moss',  n:() => 2, rw:{ nature:1 }, sub:'돌담의 이끼 2곳을 긁어서 뽑는다', game:'moss' }
];
const farmMax = id => { const f = FARM.find(x => x.id === id); return (f && f.max != null ? f.max : 3) + (hasSk('field') ? 1 : 0); };
const farmCount = id => (S.farm.day === S.day ? (S.farm.done[id] || 0) : 0);
function farmDone(id){ return farmCount(id) >= farmMax(id); }
function openFarm(){
  const box = $('#farmList'); box.innerHTML = '';
  FARM.forEach(f => {
    const done = farmDone(f.id), it = ITEMS[f.item];
    const r = el('div', 'cr' + (done ? ' lack' : ''), `<div class="co">${ic(it.ic)}</div><div class="cn"><b>${f.name}</b><div class="cd">${f.sub} · ${it.n} ${f.n()}개 · 기력 −${FARM_MP()} · 오늘 ${farmCount(f.id)}/${farmMax(f.id)}</div></div><button ${done ? 'disabled' : ''}>${done ? '오늘 완료' : '고르기'}</button>`);
    r.querySelector('button').onclick = () => { harvest(f); };
    box.appendChild(r);
  });
  showOv('#ovFarm');
}
const FARM_MP = () => Math.max(1, 4 - (hasSk('tidy') ? 2 : 0) - (hasSk('sprout') ? 1 : 0));
function harvest(f){
  if (!farmDone(f.id) && S.mp < FARM_MP()) { toast('기력이 부족하다. 쉬거나(R) 먹을 것으로 기력을 채우자', 'bad'); return; }
  if (farmDone(f.id)) { toast('오늘은 더 거둘 수 없다. 내일 다시 자랄 것이다'); openFarm(); return; }
  const fin = () => { if (S.farm.day !== S.day) S.farm = { day:S.day, done:{} }; S.farm.done[f.id] = (S.farm.done[f.id] || 0) + 1; const n = f.n() + (hasSk('redesign') ? 1 : 0) + (hasSk('gather') && Math.random() < 0.2 ? 1 : 0); CNT().harvest++; addItem(f.item, n); reward(f.rw); useMP(FARM_MP()); toast(`기력 −${FARM_MP()}`, 'bad'); advance(1); renderAll(); openFarm(); };
  if (f.game) { startPickGame(f.game, f, fin); return; }
  startClickAct({ onCancel:() => openFarm(), title:f.name, icon:f.icon, need:f.need, btn:f.id === 'egg' ? '꺼내기!' : f.id === 'moss' ? '긁기!' : '뽑기!', doneText:(f.id === 'berry' || f.id === 'chili' || f.id === 'mushroom' || f.id === 'paprika') ? '땄다!' : f.id === 'egg' ? '꺼냈다!' : '뽑았다!',
    onDone:() => { if (S.farm.day !== S.day) S.farm = { day:S.day, done:{} }; S.farm.done[f.id] = (S.farm.done[f.id] || 0) + 1; const n = f.n() + (hasSk('redesign') ? 1 : 0) + (hasSk('gather') && Math.random() < 0.2 ? 1 : 0); CNT().harvest++; addItem(f.item, n); reward(f.rw); useMP(FARM_MP()); toast(`기력 −${FARM_MP()}`, 'bad'); advance(1); renderAll(); openFarm(); } });
}

/* ---- 재배 미니게임: 달걀 고르기 · 이끼 긁기 · 버섯 뽑기 ---- */
let pickRun = 0;
function startPickGame(kind, f, onDone){
  const id = ++pickRun, st = $('#pickStage'), hint = $('#pickHint'), cnt = $('#pickCnt'); st.innerHTML = ''; st.className = 'pk-' + kind; $('#pickTitle').textContent = f.name;
  const alive = () => pickRun === id && !$('#ovPick').classList.contains('hidden'); let left = 0, total = 0, over = false;
  const upd = () => { cnt.textContent = kind === 'egg' ? `바구니 ${total - left}/${total}` : kind === 'moss' ? `긁어낸 이끼 ${total - left}/${total}` : `뽑은 버섯 ${total - left}/${total}`; };
  const take = (node, msg) => { left--; node.classList.add('gone'); upd(); if (left <= 0 && !over) { over = true; hint.textContent = msg; setTimeout(() => { if (!alive()) return; showOv(null); onDone(); }, 800); } };
  $('#pickCancel').onclick = () => { pickRun++; openFarm(); };
  if (kind === 'egg') {
    hint.textContent = `온전한 달걀 ${f.n()}개를 눌러서 바구니에 담으세요. 돌멩이는 담지 마세요!`;
    const ne = f.n(); const cells = shuf(Array.from({ length:6 }, (_, i) => i < ne ? 1 : 0)); total = left = ne;
    cells.forEach(g => { const c = el('div', 'pk-cell' + (g ? ' egg' : ' stone'), g ? ic('egg') : '<i></i>'); c.onclick = () => { if (!alive() || c.classList.contains('gone') || over) return; if (g) take(c, '달걀을 모두 담았다!'); else { c.classList.add('bad'); hint.textContent = '그건 돌멩이예요!'; setTimeout(() => c.classList.remove('bad'), 300); } }; st.appendChild(c); });
  } else if (kind === 'moss') {
    hint.textContent = '이끼를 꾹 누른 채 문질러서 긁어내세요.'; total = left = f.n();
    for (let k = 0; k < f.n(); k++) { const c = el('div', 'pk-patch', ic('moss')); let pr = 0, lx = 0, ly = 0, down = false; c.style.touchAction = 'none';
      c.onpointerdown = e => { down = true; lx = e.clientX; ly = e.clientY; try { c.setPointerCapture(e.pointerId); } catch (x) {} };
      c.onpointermove = e => { if (!down || !alive() || c.classList.contains('gone')) return; pr += Math.hypot(e.clientX - lx, e.clientY - ly) / 320; lx = e.clientX; ly = e.clientY; c.style.opacity = String(1 - pr * .75); c.style.transform = `rotate(${Math.sin(pr * 60) * 6}deg)`; if (pr >= 1) { down = false; take(c, '이끼를 모두 긁어냈다!'); } };
      c.onpointerup = c.onpointercancel = () => { down = false; }; st.appendChild(c); }
  } else {
    hint.textContent = '버섯을 두 번씩 눌러 하나씩 뽑으세요.'; total = left = 3; st.innerHTML = '<div class="pk-crown"></div><div class="pk-trunk"></div><div class="pk-root"></div>';
    [[84, 112], [196, 90], [140, 142]].forEach(([x, y]) => { const sh = el('div', 'pk-shelf'); sh.style.left = (x - 4) + 'px'; sh.style.top = (y + 40) + 'px'; st.appendChild(sh); });
    [[84, 112], [196, 90], [140, 142]].forEach(([x, y]) => { const c = el('div', 'pk-mush', ic('mushroom')); c.style.left = x + 'px'; c.style.top = y + 'px'; let h = 0;
      c.onclick = () => { if (!alive() || c.classList.contains('gone')) return; h++; if (h < 2) { c.classList.add('wig'); setTimeout(() => c.classList.remove('wig'), 250); hint.textContent = '조금만 더!'; } else take(c, '버섯 세 개를 뽑았다!'); }; st.appendChild(c); });
  }
  upd(); showOv('#ovPick');
}
/* ---- 조합대 ---- */
const RECIPES = [
  { out:'tea',     need:{ herb:1, water:1 } },
  { out:'omelet',  need:{ egg:2, herb:1 } },
  { out:'jam',     need:{ berry:2, bread:1 } },
  { out:'incense', need:{ candle:2, moss:1 } },
  { out:'potion',  need:{ herb:2, water:1, moss:1 } }
];
function openCraft(){ renderCraft(); showOv('#ovCraft'); }
const haveN = k => (S.items[k] || 0) + ((S.stash && S.stash[k]) || 0);
function takeN(k, n){ const b = Math.min(n, S.items[k] || 0); if (b) { S.items[k] -= b; if (!S.items[k]) { delete S.items[k]; if (S.sel === k) S.sel = null; } } if (n - b > 0) { S.stash[k] -= n - b; if (!S.stash[k]) delete S.stash[k]; } }
function renderCraft(){
  const box = $('#craftList'); box.innerHTML = '';
  { const t = $('#craftStashTab'); if (t) { if (!t.querySelector('img')) t.insertAdjacentHTML('afterbegin', ic('case')); t.onclick = () => openStash(); } }
  RECIPES.forEach(r => {
    const it = ITEMS[r.out], ok = Object.keys(r.need).every(k => haveN(k) >= r.need[k]);
    const need = Object.keys(r.need).map(k => `<span class="nd ${haveN(k) >= r.need[k] ? 'ok' : 'no'}">${ic(ITEMS[k].ic)}${ITEMS[k].n} ${haveN(k)}/${r.need[k]}${(S.stash && S.stash[k]) ? ` <small>(보관함 ${S.stash[k]})</small>` : ''}</span>`).join('');
    const row = el('div', 'cr' + (ok ? '' : ' lack'), `<div class="co">${ic(it.ic)}</div><div class="cn"><div class="ct"><b>${it.n}</b></div><div class="cd">${it.d}</div><div class="cneed">${need}</div><div class="cbtn"><button ${ok ? '' : 'disabled'}>제작</button></div></div>`);
    row.querySelector('button').onclick = () => {
      if (!Object.keys(r.need).every(k => haveN(k) >= r.need[k])) return;
      startWaitAct({ title:'조합 중…', icon:it.ic, ms:1500, hint:`${it.n}을(를) 만들고 있다`, doneText:'완성!', onDone:() => {
        if (!Object.keys(r.need).every(k => haveN(k) >= r.need[k])) { openCraft(); return; }
        Object.keys(r.need).forEach(k => takeN(k, r.need[k]));
        addItem(r.out); if (hasSk('craft1') && Math.random() < 0.1) { addItem(r.out); toast('솜씨가 좋아서 하나가 더 나왔다!', 'good'); } CNT().craft++; if (r.out === 'potion') CNT().potion++; if (S.craftN.day !== S.day) S.craftN = { day:S.day, n:0 }; if (S.craftN.n < (hasSk('quill') ? 8 : 5)) { S.craftN.n++; reward({ labor:1 }); }
        advance(1); renderAll(); openCraft(); } });
    };
    box.appendChild(row);
  });
}
/* ---- 선물 · 호감도 이야기 ---- */
const LIKES = { rin:['jam','berry','tea','tart','choco'], irel:['tea','ink','soup'], noel:['incense','tea','ink','soup'], hag:['omelet','bread','potion','stew','roast'], enoch:['incense','moss','berry','soup'], bendet:['tea','ink','cheese','roast'], mari:['jam','herb','candle','tart','steam'], nora:['moss','herb','egg','stew','steam'], jack:['omelet','cheese','apple','roast','stew'] };
let giftTo = null;
const CLUE = {
  rin:   [['요즘은 잼 바른 빵이 제일 위로가 돼요. 달콤한 거면 베리든 타르트든, 초콜릿이든 다 좋고요.', '단 것(잼·베리·타르트·초콜릿)'], ['차는 따뜻하고 약초 향이 나는 게 좋아요. 마음이 풀리거든요.', '약초 차']],
  irel:  [['글을 쓰다 보면 잉크가 늘 모자라. 좋은 잉크병은 기분까지 낫게 하지. …별 뜻 없어.', '잉크병'], ['수프는 식기 전에 먹어야 해. 따끈한 국물이면 잔소리도 줄어들걸.', '따끈한 수프'], ['일 끝나고 약초 차 한 잔이면 충분해.', '약초 차']],
  noel:  [['정화 향초 냄새를 맡으면 해석이 잘돼요. 은은한 향이 집중을 도와 주거든요.', '정화 향초'], ['잉크 향도 좋아해요. 새 잉크병을 열 때의 그 냄새요.', '잉크병'], ['따뜻한 수프나 차는 밤샘 해석의 친구죠.', '수프·차']],
  hag:   [['밤 순찰엔 따끈한 오믈렛이나 구운 고기가 최고지.', '오믈렛·구운 고기'], ['정화 약물이 있으면 든든하긴 하지. 빵 한 조각만 있어도 고맙고.', '약물·빵'], ['스튜는 말이 필요 없어. 한 그릇이면 돼.', '스튜']],
  bendet:[['서류가 많은 날엔 좋은 잉크가 있어야 일이 곱게 풀리네.', '잉크병'], ['치즈 구이 빵이나 구운 고기면 야근도 버틸 만하지. 약초 차도 나쁘지 않고.', '치즈 빵·구운 고기·차']],
  nora:  [['이끼랑 약초가 잘 자라는 땅이 좋은 땅이죠. 그것만 봐도 기분이 좋아져요.', '이끼·약초'], ['달걀찜 같은 소박한 게 제일 맛있어요. 스튜도요.', '달걀 요리·스튜']]
};
const clueKnown = id => { const c = (S.clues && S.clues[id]) || {}; return (CLUE[id] || []).filter((_, i) => c[i]).map(x => x[1]); };
function openGift(id){
  giftTo = id; const box = $('#giftList'); box.innerHTML = ''; S.liked = S.liked || {};
  $('#giftTitle').innerHTML = `${ic('gift')} ${NAMES[id]}에게 선물하기`;
  const done = S.giftDay === S.day, list = itemList().filter(k => !ITEMS[k].quest && k !== 'libkey'), known = clueKnown(id);
  $('#giftNote').innerHTML = (done ? '오늘은 이미 선물을 드렸습니다. (하루 한 명에게만)' : '좋아하는 물건을 드리면 호감도가 크게 오릅니다. (하루 한 명에게만)') + '<br>' + (known.length ? '들은 단서: ' + known.join(' · ') : '대화에서 취향을 알아내 보자.');
  const lk = S.liked[id] || {};
  list.forEach(k => {
    const r = el('div', 'gr', `<div class="go">${ic(ITEMS[k].ic)}</div><div class="gn"><b>${ITEMS[k].n}</b> <em>×${S.items[k]}</em>${lk[k] ? '<span class="lk">♥ 좋아함</span>' : ''}</div><button ${done ? 'disabled' : ''}>선물</button>`);
    r.querySelector('button').onclick = () => giveGift(id, k, LIKES[id].includes(k));
    box.appendChild(r);
  });
  if (!list.length) box.innerHTML = '<div class="st-empty">선물할 물건이 없다</div>';
  showOv('#ovGift');
}
function giveGift(id, k, like){
  if (S.giftDay === S.day) { toast('오늘은 이미 선물을 드렸다'); return; }
  S.items[k]--; if (!S.items[k]) { delete S.items[k]; if (S.sel === k) S.sel = null; } S.gift[id] = S.day; S.giftDay = S.day;
  S.fav[id] = Math.min(100, (S.fav[id] ?? 30) + (like ? 8 : 3) + (hasSk('memory') ? 1 : 0));
  if (like) { S.trust[id] = Math.min(100, (S.trust[id] ?? 50) + 1); S.liked = S.liked || {}; (S.liked[id] = S.liked[id] || {})[k] = 1; }
  toast(`${NAMES[id]}에게 ${ITEMS[k].n}을(를) 선물했다 · 호감도 <b>+${like ? 8 : 3}</b>${like ? ' · 아주 좋아한다!' : ''}`, 'good');
  renderAll(); openGift(id);
}
const HEART = {
  rin:    () => [L('rin', '선배, 잠깐만요. …이거 말하기 좀 부끄러운데요. 저, 사서 시험에 두 번 떨어졌었어요. 세 번째에 겨우 붙었고요.'), L('rin', '그래서 선배가 제 서툰 정리를 고쳐 주지 않고 같이 다시 꽂아 줬을 때 정말 고마웠어요. …아무한테도 말하지 마세요!'), N('린이 수줍게 웃는다. 서가 사이의 책 냄새가 조금 더 따뜻해진 것 같다.')],
  irel:   () => [L('irel', '…이건 비밀이야. 나, 어릴 때 이 도서관에서 길을 잃은 적이 있어. 서가가 끝없이 이어져서 울었는데, 그때 누가 책 한 권을 쥐여 줬어.'), L('irel', '그래서 책이 다치는 게 싫은 거야. 규칙이 사람을 지켜 준다고 믿고 싶었나 봐. …웃지 마.'), N('이렐이 시선을 피한 채 귀 끝을 만진다. 처음 보는 표정이다.')],
  noel:   () => [L('noel', '사실 해석을 하다 보면 가끔 책의 목소리가 사람 같아서, 밤에 잠이 안 올 때가 있어요.'), L('noel', () => `그런데 ${S.name}이 곁에 있으면 이상하게 조용해져요. …고맙다는 말, 제대로 한 적 없죠? 지금 할게요. 고마워요.`), N('노엘이 찻잔을 두 손으로 감싸 쥐고 조용히 웃는다.')],
  hag:    () => [L('hag', '…이십 년 전 순찰 때 말이야. 한 놈을 놓친 적이 있어. 어린애였어. 그날부터 야간 순찰을 한 번도 안 빠졌지.'), L('hag', '자네한테는 왜 이런 얘길 하는지 모르겠군. …차나 마셔. 식기 전에.'), N('하그가 말없이 찻잔을 밀어 준다. 손끝이 조금 떨린다.')],
  enoch:  () => [L('enoch', '…내 이름을 불러 줘서 고마워. 부를 때마다 내가 조금씩 선명해져.'), L('enoch', '나중에 내가 다 사라져도, 이 리본은 기억해 줘.'), N('소년의 푸른 리본이 바람도 없이 가볍게 흔들린다.')],
  bendet: () => [L('bendet', '자네에게만 말하겠네. 이 회관의 의자는 사실 내게 너무 높아. 늘 발이 닿지 않아서 몰래 발판을 깔아 두었지.'), L('bendet', '위엄이란 건 참 불편한 옷이야. 자네 앞에서는 잠깐 벗어도 되겠지.'), N('벤데트가 오랜만에 소리 내어 웃는다.')],
  mari:   () => [L('mari', '사실 저 장사 시작한 이유가요, 엄마가 남긴 가판대였어요. 처음엔 물건 이름도 다 틀렸고요!'), L('mari', '손님이 웃으며 돌아가면 엄마도 웃고 있는 것 같아서… 그래서 매일 열어요. 헤헤, 사서님한테만 말하는 거예요.'), N('마리가 눈가를 쓱 닦고 환하게 웃는다.')],
  nora:   () => [L('nora', '…저희 밭에는 이름 없는 무덤이 하나 있어요. 매년 거기에만 꽃이 먼저 펴요.'), L('nora', '금서든 뭐든, 이름을 잃은 건 땅이 먼저 기억하는 것 같아요. 사서님이라면 이해하실 것 같아서요.'), N('노라가 흙 묻은 손을 무릎 위에 가만히 올려 둔다.')],
  jack:   () => [L('jack', '허허, 취했나 보군. 나 사실 한때 도서관 서기였어. 책 한 권 때문에 쫓겨났지.'), L('jack', '그 책이 뭔지는 안 알려 주겠네. …언젠가 자네가 알게 되겠지, 사서 양반.'), N('잭이 빈 잔을 오래 들여다본다. 평소의 능청스러운 웃음은 없다.')]
};
function playHeart(id){
  if (dlgActive || S.heart[id] || (S.fav[id] ?? 0) < 70) return;
  showOv(null); S.heart[id] = true;
  run([...HEART[id](), FX(() => { reward({ research:2, nature:2 }); toast(`${NAMES[id]}의 이야기를 들었다`, 'item'); renderAll(); })]);
}
/* ---- 의뢰 게시판 / 의뢰 탭 ---- */
const REQS = [
  { id:'r1',  who:'nora',   t:'약초 납품', d:'정화 약초 2개가 급해요. 밭에서 바로 쓸 거예요.', need:{ herb:2 }, rw:{ gold:24, nature:2 }, fav:3 },
  { id:'r2',  who:'mari',   t:'따뜻한 차 주문', d:'단골 손님이 약초 차를 찾으세요. 한 잔만 부탁해요!', need:{ tea:1 }, rw:{ gold:22 }, fav:3 },
  { id:'r3',  who:'jack',   t:'안주 한 접시', d:'약초 오믈렛이 먹고 싶군. 술이 달아.', need:{ omelet:1 }, rw:{ gold:36 }, fav:3 },
  { id:'r4',  who:'rin',    t:'서가 정리 간식', d:'정리하다 보면 출출해요… 베리 빵 하나만요!', need:{ jam:1 }, rw:{ research:2, gold:12 }, fav:4 },
  { id:'r5',  who:'hag',    t:'야간 순찰 보급', d:'…정화 약물 한 병. 밤 순찰이 길어질 것 같아서.', need:{ potion:1 }, rw:{ gold:48, labor:2 }, fav:4 },
  { id:'r6',  who:'noel',   t:'해석용 향초', d:'정화 향초를 켜 두면 문장이 덜 흐려져요. 하나 부탁해요.', need:{ incense:1 }, rw:{ research:3, gold:10 }, fav:4 },
  { id:'r7',  who:'bendet', t:'회관 서기의 간식', d:'서기관들이 밤샘 중이라네. 달걀 둘과 빵 하나면 되겠네.', need:{ egg:2, bread:1 }, rw:{ gold:34, labor:1 }, fav:3 },
  { id:'r8',  who:'irel',   t:'기록용 잉크 보충', d:'…잉크병 하나. 대장 정리용이야. 빨리.', need:{ ink:1 }, rw:{ research:2, gold:16 }, fav:3 },
  { id:'r9',  who:'nora',   t:'이끼 채집', d:'석축 이끼가 필요해요. 흙에 섞어 볼 거예요.', need:{ moss:2 }, rw:{ nature:3, gold:10 }, fav:3 },
  { id:'r10', who:'mari',   t:'베리 납품', d:'과일 가판대에 베리가 떨어졌어요. 4개만 부탁해요!', need:{ berry:4 }, rw:{ gold:34 }, fav:3 },
  { id:'r11', who:'jack',   t:'생수 납품', d:'술에 타 마실 맑은 물이 필요해. 우물물로 셋.', need:{ water:3 }, rw:{ gold:20 }, fav:2 },
  { id:'r12', who:'rin',    t:'정화 약초차', d:'이렐 님이 요즘 피곤해 보이세요. 약초 차를 끓여 드리고 싶어요.', need:{ tea:2 }, rw:{ research:2, gold:30 }, fav:4 }
];
const reqOf = id => REQS.find(r => r.id === id);
const haveAll = need => Object.keys(need).every(k => (S.items[k] || 0) >= need[k]);
const needHtml = need => Object.keys(need).map(k => `<span class="nd ${(S.items[k] || 0) >= need[k] ? 'ok' : 'no'}">${ic(ITEMS[k].ic)}${ITEMS[k].n} ${S.items[k] || 0}/${need[k]}</span>`).join('');
const rwHtml = rw => Object.keys(rw).map(k => `<span class="rwc">${k === 'gold' ? '크로' : PN[k]} +${rw[k]}</span>`).join('');
function openBoard(){
  const box = $('#boardList'); box.innerHTML = '';
  for (let i = 0; i < 3; i++) {
    const q = REQS[((S.day - 1) * 3 + i) % REQS.length], active = S.reqs.some(a => a.id === q.id), done = S.reqDone[q.id] === S.day;
    const r = el('div', 'cr', `<img class="bp" src="${AS('portraits/' + q.who + '.webp')}" alt=""><div class="cn"><b>${q.t}</b> <span class="by">의뢰인 ${NAMES[q.who]}</span><div class="cd">${q.d}</div><div class="cneed">${needHtml(q.need)}</div><div class="cneed" style="margin-top:4px">${rwHtml(q.rw)}</div></div><button ${active || done ? 'disabled' : ''}>${done ? '완료함' : active ? '수락함' : '수락'}</button>`);
    r.querySelector('button').onclick = () => { if (S.reqs.length >= 3) { toast('진행 중인 의뢰는 최대 3개입니다', 'bad'); return; } S.reqs.push({ id:q.id, day:S.day }); toast(`의뢰 수락: <b>${q.t}</b> · 수첩의 의뢰 탭에서 확인`, 'item'); openBoard(); };
    box.appendChild(r);
  }
  showOv('#ovBoard');
}
function renderReqs(){
  const box = $('#rqList'); box.innerHTML = '';
  if (!S.reqs.length) { box.innerHTML = '<div class="st-empty">진행 중인 의뢰가 없습니다.<br>마을 회관의 의뢰 게시판에서 받을 수 있어요.</div>'; return; }
  S.reqs.forEach(a => {
    const q = reqOf(a.id); if (!q) return; const ok = haveAll(q.need);
    const r = el('div', 'cr rq', `<img class="bp" src="${AS('portraits/' + q.who + '.webp')}" alt=""><div class="cn"><b>${q.t}</b> <span class="by">${NAMES[q.who]}</span><div class="cd">${q.d}</div><div class="cneed">${needHtml(q.need)}</div><div class="cneed" style="margin-top:4px">${rwHtml(q.rw)}</div></div><div class="rqb"><button class="go" ${ok ? '' : 'disabled'}>제출</button><button class="giveup">포기</button></div><div class="fin">완료!</div>`);
    r.querySelector('.go').onclick = () => {
      if (!haveAll(q.need) || r.classList.contains('doing')) return; r.classList.add('doing');
      setTimeout(() => {
        if (!haveAll(q.need)) { renderReqs(); return; }
        Object.keys(q.need).forEach(k => { S.items[k] -= q.need[k]; if (!S.items[k]) { delete S.items[k]; if (S.sel === k) S.sel = null; } });
        S.reqs = S.reqs.filter(x => x.id !== q.id); S.reqDone[q.id] = S.day;
        S.fav[q.who] = Math.min(100, (S.fav[q.who] ?? 30) + q.fav + (hasSk('memory') ? 1 : 0)); S.trust[q.who] = Math.min(100, (S.trust[q.who] ?? 50) + 1);
        reward(q.rw); renderAll(); renderReqs(); }, 900);
    };
    r.querySelector('.giveup').onclick = () => { S.reqs = S.reqs.filter(x => x.id !== q.id); toast('의뢰를 포기했다'); renderReqs(); };
    box.appendChild(r);
  });
}
/* ---- 편지 ---- */
const LETTERS = [
  { from:'rin', lines:['선배, 오늘 서가에 새 라벨이 들어왔어요. 시간 나면 들러 주세요!', '추신. 이렐 님이 요즘 선배 얘기를 자주 하세요. 좋은 쪽으로요… 아마도요.'], rw:{ gold:6 } },
  { from:'nora', lines:['사서님, 텃밭에 약초가 너무 많이 자랐어요! 나눠 드릴게요. 노는 땅이 없어서 기쁜걸요.'], items:['herb'], fav:['nora', 1] },
  { from:'jack', lines:['어이, 사서 양반. 요즘 주점에서 재미난 얘기가 돈다네. 밤에 들르면 첫 잔은 내가 서비스하지.'], rw:{ gold:8 } },
  { from:'mari', lines:['사서님! 새 물건이 들어왔어요. 낮에 시장에 들러요. 양초 하나 같이 넣어 드릴게요~'], items:['candle'] },
  { from:'hag',  lines:['…순찰 중 이상 없음. 다만 자네, 밤에 혼자 다니지 마. 따뜻하게 입고.'], rw:{ gold:5 }, fav:['hag', 1] },
  { from:'noel', lines:['요즘 해석 중인 문장이 하나 풀렸어요. 같이 차를 마시며 책 얘기가 하고 싶어서 편지를 씁니다.'], rw:{ research:1 } },
  { from:'bendet', lines:['도서관의 노고에 감사하네. 광장 게시판에 새 의뢰가 올라왔으니, 시간이 되면 살펴보게.'], rw:{ gold:10 } },
  { from:'enoch', lines:['…리본이 바람에 흔들렸어. 오늘 밤은 안개가 짙대. 조심해.'], fav:['enoch', 2] }
];
const GIFTBACK = { rin:'berry', irel:'ink', noel:'tea', hag:'bread', enoch:'moss', bendet:'ink', mari:'candle', nora:'herb', jack:'cheese' };
const GIFTTXT = {
  rin:'선배, 얼마 전 정말 고마웠어요! 작은 선물이에요. 꼭 드셔 주세요.', irel:'…이건 내가 쓰다 남은 거야. 버리기 아까워서. 가져가.', noel:'마음에 드는 차를 찾았어요. 같이 마시고 싶어서 조금 보냅니다.',
  hag:'…밤 순찰 나갈 때 챙겨 먹어. 빈속으로 다니지 말고.', enoch:'…땅에서 주운 거야. 너한테 주고 싶었어.', bendet:'도서관의 노고에 대한 작은 성의일세. 받아 주게.',
  mari:'사서님 덕분에 장사가 잘돼요! 서비스 하나 넣었어요~', nora:'밭에서 제일 잘 자란 걸로 골랐어요. 맛있게 드세요.', jack:'허허, 안주로 좋은 놈이야. 외상은 아니니 걱정 말게.' };
function giftSender(){
  if (S.day % 2 !== 0) return null; S.sentGift = S.sentGift || {};
  const ok = Object.keys(GIFTBACK).filter(id => (S.fav[id] ?? 0) >= 50 && (S.day - (S.sentGift[id] || -9)) >= 4);
  return ok.length ? ok[(S.day / 2) % ok.length | 0] : null;
}
const NAG = { from:'irel', nag:true, lines:['…조사가 멈춘 지 며칠째야. 책은 기다려 주지 않아.', '규칙을 아는 사람이 규칙을 미루면 곤란하지. …오늘은 도서관에 들러.'] };
const stalled = () => S.step >= 1 && S.step < END_STEP && (S.day - (S.stepDay || 1)) >= 3;
const todayLetter = () => { if (S.callMsg) return { from:'mari', lines:['어젯밤 메시지 들었어요! 답장이 늦었죠? 서비스로 양초 하나 넣어 드릴게요~'], items:['candle'], callReply:true }; if (stalled()) return NAG; const g = giftSender(); if (g) return { from:g, lines:[GIFTTXT[g]], items:[GIFTBACK[g]], gift:true }; return LETTERS[(S.day - 1) % LETTERS.length]; };
function readMail(){
  if (S.mail.read === S.day) { toast('오늘 온 편지는 이미 읽었다. 내일 또 올 것이다'); return; }
  const m = todayLetter();
  run([N('우편함을 열자 접힌 편지 한 통이 들어 있다.'), ...m.lines.map(t => L(m.from, t)),
    FX(() => { S.mail.read = S.day; if (m.rw) reward(m.rw); (m.items || []).forEach(i => addItem(i)); if (m.callReply) S.callMsg = false; if (m.gift) { S.sentGift = S.sentGift || {}; S.sentGift[m.from] = S.day; } if (m.fav) { S.fav[m.fav[0]] = Math.min(100, (S.fav[m.fav[0]] ?? 30) + m.fav[1]); } if (m.nag) trust('irel', 1, '편지에 응답'); renderAll(); })]);
}
function stallCheck(){ if (stalled()) { trust('irel', -2, '조사 지연'); toast('"사서가 일을 미룬다"는 말이 돈다. 메인 퀘스트를 진행하세요', 'bad'); } }
/* ---- 내 가판대 (제작 → 판매) ---- */
const SELLABLE = ['tea', 'jam', 'omelet', 'potion', 'incense', 'stew', 'tart', 'steam', 'soup', 'roast'];
const HOT = ['tea', 'jam', 'omelet', 'potion', 'incense', 'tea', 'jam'], FEAT = ['potion', 'omelet', 'incense', 'jam', 'tea'];
const hotOf = () => HOT[(S.day - 1) % 7], featOf = () => FEAT[Math.floor((S.day - 1) / 7) % FEAT.length];
function stallInfo(id){
  if (!S.stall || S.stall.day !== S.day) S.stall = { day:S.day, sold:{} };
  const sold = S.stall.sold[id] || 0, hot = hotOf() === id, feat = featOf() === id, tm = S.trust.mari ?? 60;
  const mult = (hot ? 1.5 : 1) * (feat ? 1.2 : 1) * (tm >= 70 ? 1.1 : tm < 40 ? 0.85 : 1) * Math.max(0.5, Math.pow(0.92, sold)) * (hasSk('bargain') ? 1.08 : 1);
  return { price:Math.max(1, Math.round(ITEMS[id].price * mult)), hot, feat, sold, tm };
}
const stallQty = {};
function stallQuote(id, n){ const inf = stallInfo(id); let sum = 0; for (let i = 0; i < n; i++) { const sold = inf.sold + i; const m = (inf.hot ? 1.5 : 1) * (inf.feat ? 1.2 : 1) * (inf.tm >= 70 ? 1.1 : inf.tm < 40 ? 0.85 : 1) * Math.max(0.5, Math.pow(0.92, sold)) * (hasSk('bargain') ? 1.08 : 1); sum += Math.max(1, Math.round(ITEMS[id].price * m)); } return sum; }
function holdRepeat(btn, step){   // 버튼 밖으로 손가락/마우스가 벗어나도 떼기 전까지 계속 올라간다
  let t = null, delay = 150, pid = null; const stop = () => { clearTimeout(t); t = null; delay = 150; if (pid !== null) { try { btn.releasePointerCapture(pid); } catch(e) {} pid = null; } };
  const loop = () => { step(); delay = Math.max(45, delay * 0.86); t = setTimeout(loop, delay); };
  btn.addEventListener('pointerdown', e => { e.preventDefault(); if (btn.disabled) return; try { btn.setPointerCapture(e.pointerId); pid = e.pointerId; } catch(err) {} step(); t = setTimeout(() => { delay = 150; loop(); }, 380); });
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(ev => btn.addEventListener(ev, stop));
}
function openStall(){ S.stallSess = { gain:0, cnt:0, exp:0 }; SELLABLE.forEach(id => { stallQty[id] = Math.min(Math.max(1, stallQty[id] || 1), Math.max(1, S.items[id] || 1)); }); renderStall(); showOv('#ovStall'); }
function sellItem(id, n){
  let gain = 0, cnt = 0; for (let i = 0; i < n && (S.items[id] || 0) > 0; i++) { const p = stallInfo(id).price; if (p >= 30) (S.stallSess = S.stallSess || { gain:0, cnt:0, exp:0 }).exp++; S.items[id]--; S.stall.sold[id] = (S.stall.sold[id] || 0) + 1; gain += p; cnt++; }
  if (!S.items[id]) { delete S.items[id]; if (S.sel === id) S.sel = null; } if (gain) { S.gold += gain; const ss = S.stallSess = S.stallSess || { gain:0, cnt:0, exp:0 }; ss.gain += gain; ss.cnt += cnt; } return { gain, cnt };
}
function renderStall(){
  const box = $('#stallList'); box.innerHTML = '';
  $('#stallNote').innerHTML = `시장 <b>상인</b>에게만 팔 수 있습니다.<br>오늘의 인기 <b class="hotc">${ITEMS[hotOf()].n}</b> ×1.5 · 이번 주 특별 수요 <b class="hotc">${ITEMS[featOf()].n}</b> +20%<br><span>많이 팔수록 그날 값이 조금씩 내려가고, 마리와 신뢰가 높으면 더 쳐 줍니다.</span>`;
  SELLABLE.forEach(id => {
    const have = S.items[id] || 0, inf = stallInfo(id); let q = Math.min(Math.max(1, stallQty[id] || 1), Math.max(1, have)); stallQty[id] = q;
    const tags = (inf.hot ? '<i>인기</i>' : '') + (inf.feat ? '<i>특별</i>' : '') + (inf.tm >= 70 ? '<i>신뢰</i>' : '');
    const r = el('div', 'sr' + (have ? '' : ' lack'), `<div class="co">${ic(ITEMS[id].ic)}</div><div class="si"><b>${ITEMS[id].n}</b><em>보유 ${have}</em>${tags}<div class="sp">개당 <b>${inf.price}</b>크로${inf.sold ? ` · 오늘 ${inf.sold}개 판매` : ''}</div></div>
      <div class="qs"><button class="mn" ${have ? '' : 'disabled'}>−</button><span class="qn">${have ? q : 0}</span><button class="pl" ${have ? '' : 'disabled'}>＋</button></div><button class="sg" ${have ? '' : 'disabled'}>팔기 <em>+${have ? stallQuote(id, q) : 0}</em></button>`);
    const upd = () => { r.querySelector('.qn').textContent = stallQty[id]; r.querySelector('.sg em').textContent = '+' + stallQuote(id, stallQty[id]); };
    holdRepeat(r.querySelector('.pl'), () => { const h = S.items[id] || 0; if (stallQty[id] < h) { stallQty[id]++; upd(); } });
    holdRepeat(r.querySelector('.mn'), () => { if (stallQty[id] > 1) { stallQty[id]--; upd(); } });
    r.querySelector('.sg').onclick = () => { const { gain, cnt } = sellItem(id, stallQty[id]); if (gain) toast(`${ITEMS[id].n} ${cnt}개 판매 · 크로 <b>+${gain}</b>`, 'item'); stallQty[id] = 1; renderAll(); renderStall(); };
    box.appendChild(r);
  });
}
function stallFarewell(){
  const ss = S.stallSess; S.stallSess = null; if (!ss || dlgActive) return;
  if (!ss.cnt) { run([L('mari', ['판매할 게 있다면 또 들러 줘요~', '판매할 게 있다면 언제든 가져와 줘요. 기다릴게요!', '판매할 게 있다면 언제든 들러 줘요!'][S.day % 3])]); return; }
  const lines = [L('mari', ['좋은 물건을 가져와 줘서 고마워요!', '이런 물건이면 손님들이 좋아하겠어요. 고마워요!', '정성이 느껴지는 물건이네요. 고마워요, 사서님!'][S.day % 3])];
  if (ss.gain >= 300) lines.push(L('mari', '우와, 이렇게나 많이요? 주민들에게 도움이 엄청 되겠어요!'));
  const tr = S.trustSale = S.trustSale || { day:0 };
  if (tr.day !== S.day && (ss.gain >= 300 || ss.exp > 0)) { tr.day = S.day; lines.push(FX(() => trust('mari', ss.gain >= 300 ? 2 : 1, '귀한 물건 납품'))); }
  run(lines);
}
(() => { const ov = $('#ovStall'); let was = false; new MutationObserver(() => { const hid = ov.classList.contains('hidden'); if (hid && was) setTimeout(stallFarewell, 60); was = !hid; }).observe(ov, { attributes:true, attributeFilter:['class'] }); })();
/* ---- 전화기 (집) ---- */
let actx = null;
function tone(f, t0, dur, vol){ const o = actx.createOscillator(), g = actx.createGain(); o.type = 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(vol, t0 + 0.02); g.gain.setValueAtTime(vol, t0 + dur - 0.03); g.gain.linearRampToValueAtTime(0, t0 + dur); o.connect(g); g.connect(actx.destination); o.start(t0); o.stop(t0 + dur + 0.02); }
function ringTone(){ try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); const n = actx.currentTime + 0.05, v = 0.05 * Math.max(.3, OPT.bgm); for (let r = 0; r < 3; r++) { tone(440, n + r * 1.1, 0.45, v); tone(480, n + r * 1.1, 0.45, v); } } catch(e) {} }
function beepTone(){ try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); tone(1000, actx.currentTime + 0.05, 0.4, 0.06 * Math.max(.3, OPT.bgm)); } catch(e) {} }


/* ---- 부엌: 요리(레시피 도감) · 손님 초대 ---- */
const DISHES = [
  { out:'steam', need:{ egg:3, water:1 },              know:() => true,                 hint:'처음부터 아는 요리' },
  { out:'friedegg', need:{ egg:1 },                    know:() => true,                 hint:'처음부터 아는 요리' },
  { out:'ricebowl', need:{ rice:1, water:1 },            know:() => true,                 hint:'처음부터 아는 요리' },
  { out:'stew',  need:{ herb:2, water:1, bread:1 },    know:() => true,                 hint:'처음부터 아는 요리' },
  { out:'fstew', need:{ mushroom:1, paprika:1, herb:1, water:1 }, know:() => cookedN() >= 2, hint:'요리를 2번 하면 떠오른다', prog:() => `${Math.min(2, cookedN())}/2` },
  { out:'tart',  need:{ berry:3, egg:1, bread:1 },     know:() => cookedN() >= 3,       hint:'요리를 3번 하면 떠오른다', prog:() => `${Math.min(3, cookedN())}/3` },
  { out:'soup',  need:{ moss:2, water:1, herb:1 },     know:() => S.step >= 15,          hint:'2장에 들어서면 노라에게 배운다' },
  { out:'pizza', need:{ cheese:1, bread:1, paprika:1 }, know:() => cookedN() >= 4,       hint:'요리를 4번 하면 떠오른다', prog:() => `${Math.min(4, cookedN())}/4` },
  { out:'roast', need:{ cheese:1, bread:1, apple:1 },  know:() => cookedN() >= 6,       hint:'요리를 6번 하면 떠오른다', prog:() => `${Math.min(6, cookedN())}/6` }
];
const cookedN = () => Object.values(S.cooked || {}).reduce((a, b) => a + b, 0);
function openCook(book){ renderCook(!!book); showOv('#ovCook'); }
function renderCook(book){
  S.cooked = S.cooked || {}; const box = $('#cookList'); box.innerHTML = ''; box.className = 'g2';
  $('#cookTitle').textContent = book ? '레시피 도감' : '화덕 · 요리';
  DISHES.forEach(d => {
    const it = ITEMS[d.out], known = d.know() || S.cooked[d.out] > 0, have = Object.keys(d.need).every(k => haveN(k) >= d.need[k]);
    const need = Object.keys(d.need).map(k => `<span class="nd ${haveN(k) >= d.need[k] ? 'ok' : 'no'}">${ic(ITEMS[k].ic)}${ITEMS[k].n} ${haveN(k)}/${d.need[k]}</span>`).join('');
    const row = el('div', 'cr' + (book ? (known ? '' : ' lack') : (known && have ? '' : ' lack')), known
      ? `<div class="co">${ic(it.ic)}</div><div class="cn"><b>${it.n}</b> <em style="font-size:11px;color:#b9a67a">만든 횟수 ${S.cooked[d.out] || 0} · 기력 +${it.use}</em><div class="cd">${it.d}</div><div class="cneed">${need}</div></div>${book ? '' : `<button ${have ? '' : 'disabled'}>요리</button>`}`
      : `<div class="co"><span style="font-size:22px">?</span></div><div class="cn"><b>？？？</b><div class="cd">${d.hint}${d.prog ? ' (' + d.prog() + ')' : ''}</div></div>${book ? '' : '<button disabled>잠김</button>'}`);
    if (known && !book) row.querySelector('button').onclick = () => cookDish(d);
    box.appendChild(row);
  });
  $('#cookNote').textContent = book ? '요리를 만들면 도감에 기록됩니다. 재료는 가방과 보관함에서 함께 씁니다.' : '불 앞에서 타이밍을 맞춰 요리합니다. 한 번 만들 때 기력 3, 시간 한 칸이 듭니다.';
}
function cookDish(d){
  if (!Object.keys(d.need).every(k => haveN(k) >= d.need[k])) return;
  if (S.mp < 3) { toast('기력이 부족하다. 쉬거나 먹을 것으로 채우자', 'bad'); return; }
  const it = ITEMS[d.out];
  startClickAct({ onCancel:() => openCook(), title:`${it.n} 요리`, icon:it.ic, need:4, hint:'표시가 초록 칸에 들어올 때 불에서 꺼내세요!', btn:'꺼내기!', doneText:'완성!',
    onDone:() => {
      if (!Object.keys(d.need).every(k => haveN(k) >= d.need[k])) { openCook(); return; }
      Object.keys(d.need).forEach(k => takeN(k, d.need[k])); S.cooked = S.cooked || {}; const first = !S.cooked[d.out]; S.cooked[d.out] = (S.cooked[d.out] || 0) + 1;
      if (itemList().length >= INV_MAX && !S.items[d.out]) { S.stash[d.out] = (S.stash[d.out] || 0) + 1; toast('가방이 가득 차서 보관함에 넣었다', 'item'); } else addItem(d.out);
      useMP(3); reward({ labor: first ? 3 : 1 }); CNT().craft++; toast(first ? `새 요리를 익혔다: <b>${it.n}</b> (도감 등록)` : `${it.n} 완성!`, 'good'); advance(1); renderAll(); openCook(); } });
}
const GUEST_LINES = {
  rin:'선배 집은 처음이에요! 이렇게 정성껏 차려 주시다니… 도서관에서 쓰는 힘이 다 채워지는 기분이에요.',
  irel:'…집에서 이렇게 먹는 식사는 오랜만이군. 맛있다. 괜히 말이 길어졌네.',
  noel:'아, 이런 따뜻한 음식은 해석 일에 지친 머리에 제일이에요. 덕분에 정리가 좀 되네요.',
  hag:'크흠, 사서가 이런 솜씨를 숨기고 있었다니. 한 그릇 더 달라고 하면 실례겠지?',
  enoch:'…냄새만으로도 기억이 되살아나는 것 같구려. 고맙소, 사서.',
  bendet:'정식 만찬은 아니지만… 이만한 정성이면 받아 마땅히 예를 갖춰야겠군요.',
  mari:'어머, 가게 음식보다 맛있어요! 비법이 뭐예요? 레시피 팔지 않으실래요?',
  nora:'우리 밭 재료가 이렇게 변신하다니! 이 맛이면 내년엔 씨앗을 더 가져와야겠어요.',
  jack:'크, 이 맛이야. 술이 없는 건 아쉽지만 이 정도면 오늘 밤은 만족이지!'
};
function sofaRest(){
  const o = S.sofa = (S.sofa && S.sofa.day === S.day) ? S.sofa : { day:S.day, n:0 };
  if (o.n >= 2) { toast('오늘은 충분히 쉬었다. 내일 다시 쉬자'); return; }
  if (S.mp >= 100) { toast('기력이 이미 가득하다'); return; }
  o.n++; const b = S.mp; S.mp = Math.min(100, S.mp + 12); toast(`소파에서 잠시 쉬었다 · 기력 <b>+${S.mp - b}</b>`, 'good'); advance(2); renderAll();
}
function openInvite(){
  const box = $('#invList'); box.innerHTML = ''; S.invite = S.invite || 0; const done = S.invite === S.day;
  const dishes = Object.keys(ITEMS).filter(k => (ITEMS[k].tag === '요리' || ['tea', 'jam', 'omelet'].includes(k)) && haveN(k) > 0);
  box.className = 'g2'; $('#invNote').textContent = done ? '오늘은 이미 손님을 초대했습니다. (하루 한 번)' : (dishes.length ? '초대할 손님을 고르세요. (호감 30 이상)' : '대접할 요리가 없습니다. 부엌에서 요리를 만들어 오세요.');
  REL_NPC.forEach(n => {
    const f = S.fav[n.id] ?? 30, open = f >= 30, ok = open && !done && dishes.length, row = el('div', 'cr' + (ok ? '' : ' lack'), `<img class="bp" src="${AS('portraits/' + n.id + '.webp')}" alt=""><div class="cn"><b>${NAMES[n.id]}</b><div class="cd">호감 ${f}${open ? '' : ' · 30 이상'}</div></div><button ${ok ? '' : 'disabled'}>초대</button>`);
    row.querySelector('button').onclick = () => pickDish(n.id, dishes); box.appendChild(row);
  });
  showOv('#ovInvite');
}
function pickDish(id, dishes){
  const box = $('#invList'); box.innerHTML = ''; box.className = 'g2'; $('#invNote').textContent = `${NAMES[id]}에게 대접할 요리를 고르세요. (♥ = 좋아하는 음식)`;
  dishes.forEach(k => { const like = LIKES[id].includes(k), row = el('div', 'cr', `<div class="co">${ic(ITEMS[k].ic)}</div><div class="cn"><b>${ITEMS[k].n}</b> <em style="font-size:11px;color:#b9a67a">×${haveN(k)}</em>${like ? ' <span class="lk">♥ 좋아함</span>' : ''}<div class="cd">${ITEMS[k].d}</div></div><button>대접</button>`);
    row.querySelector('button').onclick = () => serveGuest(id, k, like); box.appendChild(row); });
  const back = el('div', 'g2full', '<button class="hb" style="padding:6px 16px">← 손님 다시 고르기</button>'); back.querySelector('button').onclick = () => openInvite(); box.appendChild(back);
}
function serveGuest(id, k, like){
  if (S.invite === S.day) return; takeN(k, 1); S.invite = S.day;
  const g = (like ? 10 : 5) + (hasSk('memory') ? 1 : 0); S.fav[id] = Math.min(100, (S.fav[id] ?? 30) + g);
  showOv(null);
  run([N(`${NAMES[id]}을(를) 집으로 초대했다. 식탁에 ${ITEMS[k].n}을(를) 내놓는다.`), L(id, GUEST_LINES[id] || '맛있게 잘 먹었어요. 고마워요!'),
    like ? L(id, '게다가 제가 제일 좋아하는 음식이에요. 어떻게 아셨어요?') : N('손님은 기분 좋게 식사를 마쳤다.'),
    FX(() => { trust(id, like ? 3 : 1, '차 모임'); toast(`${NAMES[id]} · 호감도 <b>+${g}</b>`, 'good'); advance(3); renderAll(); })]);
}
let rlTab = 'rel';
function openSkills(tab){ if (tab) rlTab = tab; if (!skSel) { const f = SKILLS.find(s => !hasSk(s.id) && (SKT[s.id].p === 'root' || hasSk(SKT[s.id].p))); skSel = f ? f.id : null; if (f) skTab = SKT[f.id].cat; } renderRel(); showOv('#ovSkill'); }
const REL_NPC = [
  { id:'rin', role:'초보 사서' }, { id:'irel', role:'수석 사서' }, { id:'noel', role:'금서 해석가' }, { id:'hag', role:'경비원' },
  { id:'enoch', role:'밤의 소년' }, { id:'bendet', role:'행정관' }, { id:'mari', role:'잡화 상인' }, { id:'nora', role:'농사 상인' }, { id:'jack', role:'주점 상인' }
];
const trustState = v => v >= 70 ? ['의심 없음', 'ok'] : v >= 40 ? ['수상함 감지', 'warn'] : ['의심 확정', 'bad'];
const favLevel = v => v >= 70 ? '신뢰 관계' : v >= 31 ? '익숙한 사이' : '거리감 있음';
const repLevel = v => v >= 70 ? '존경받는 사서' : v >= 30 ? '평범한 시민' : '불온한 인물';
function renderRel(){
  $$('#rlTabs button').forEach(b => b.classList.toggle('cur', b.dataset.t === rlTab));
  $('#paneRel').classList.toggle('hidden', rlTab !== 'rel'); $('#paneSk').classList.toggle('hidden', rlTab !== 'sk'); $('#paneRq').classList.toggle('hidden', rlTab !== 'rq');
  if (rlTab === 'sk') { renderSkills(); return; }
  if (rlTab === 'rq') { renderReqs(); return; }
  const vals = REL_NPC.map(n => S.trust[n.id] ?? 50), rep = Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);
  $('#relRep').innerHTML = `<b>마을 평판</b> <span>${rep}</span> <em>${repLevel(rep)}</em>`;
  const box = $('#relList'); box.innerHTML = '';
  REL_NPC.forEach(n => {
    const t = S.trust[n.id] ?? 50, sus = 100 - t, f = (S.fav && S.fav[n.id]) ?? 30, st = trustState(t);
    const r = el('div', 'rl', `<img src="${AS('portraits/' + n.id + '.webp')}" alt=""><div class="rn"><b>${NAMES[n.id]}</b><span>${n.role}</span></div>
      <div class="rb"><div class="rrow"><label>신뢰도</label><div class="bar2 t"><i style="width:${t}%"></i></div><em>${t}</em></div>
      <div class="rrow"><label>의심도</label><div class="bar2 s"><i style="width:${sus}%"></i></div><em>${sus}</em></div>
      <div class="rrow"><label>호감도</label><div class="bar2 f"><i style="width:${f}%"></i></div><em>${f}</em></div></div>
      <div class="rs"><span class="chip ${st[1]}">${st[0]}</span><span class="chip fav">${favLevel(f)}</span><div class="rbtns">${f >= 70 && !(S.heart && S.heart[n.id]) ? '<button class="hbn">♥ 이야기</button>' : ''}</div></div>`);
    const hb = r.querySelector('.hbn'); if (hb) hb.onclick = () => playHeart(n.id);
    box.appendChild(r);
  });
}
function skFlash(text, good){
  const d = $('#skDetail'); const old = d.querySelector('.skmsg'); if (old) old.remove();
  const m = el('div', 'skmsg' + (good ? ' good' : ''), text); d.appendChild(m); setTimeout(() => { m.classList.add('out'); setTimeout(() => m.remove(), 400); }, 1500);
}
function renderSkills(){
  const P = S.pts, box = $('#skPts');
  box.innerHTML = [['labor','#e0364a'],['nature','#7bc46a'],['research','#4aa8e8']].map(([k, c]) => `<span class="skp"><i style="background:${c}"></i><b>${PN[k]}</b> <em>${P[k]}</em></span>`).join('');
  const NW = 108, NH = 52, CX = 138, RY = 58, PADX = 16, PADY = 8;
  const list = SKILLS.filter(s => SKT[s.id] && SKT[s.id].cat === skTab);
  const tabs = $('#skTabs'); tabs.innerHTML = '';
  SK_TABS.forEach(t => { const all = SKILLS.filter(s => SKT[s.id] && SKT[s.id].cat === t.cat), got = all.filter(s => hasSk(s.id)).length;
    const b = el('button', 'skt' + (t.cat === skTab ? ' on' : ''), `<img src="${ICON[t.cat]}" alt=""><span>${t.n}</span><em>${got}/${all.length}</em>`);
    b.onclick = () => { skTab = t.cat; const f = SKILLS.find(s => SKT[s.id] && SKT[s.id].cat === t.cat && !hasSk(s.id) && (SKT[s.id].p === 'root' || hasSk(SKT[s.id].p))); skSel = f ? f.id : null; renderSkills(); }; tabs.appendChild(b); });
  const rootCat = { col:SK_ROOT.col, row:SK_ROOT.row };
  const pos = id => { const n = id === 'root' ? rootCat : SKT[id]; return { x:PADX + n.col * CX, y:PADY + n.row * RY }; };
  const tree = $('#skTree'); tree.innerHTML = '';
  const maxC = Math.max(...list.map(s => SKT[s.id].col)), maxR = Math.max(...list.map(s => SKT[s.id].row), SK_ROOT.row);
  const w = PADX * 2 + maxC * CX + NW, h = PADY * 2 + maxR * RY + NH;
  const wrap = el('div', 'tw', ''); wrap.style.width = w + 'px'; wrap.style.height = h + 'px';
  let svg = `<svg width="${w}" height="${h}">`;
  list.forEach(s => { const t = SKT[s.id]; const a = pos(t.p), b = pos(s.id), x1 = a.x + NW, y1 = a.y + NH / 2, x2 = b.x, y2 = b.y + NH / 2, xm = x1 + (x2 - x1) / 2;
    const on = t.p === 'root' || hasSk(t.p); svg += `<path d="M${x1},${y1} H${xm} V${y2} H${x2}" fill="none" stroke="${on ? '#b27a35' : '#4a3018'}" stroke-width="3" stroke-linejoin="round"/>`; });
  wrap.insertAdjacentHTML('beforeend', svg + '</svg>');
  const rp = pos('root'); const rn = el('div', 'sn0 root', `<img src="${ICON[skTab]}" alt=""><span>${SK_TABS.find(t => t.cat === skTab).n}</span>`); rn.style.cssText = `left:${rp.x}px;top:${rp.y}px;width:${NW}px;height:${NH}px`; wrap.appendChild(rn);
  list.forEach(s => {
    const t = SKT[s.id]; const p0 = pos(s.id), have = hasSk(s.id), par = t.p === 'root' || hasSk(t.p);
    const st = have ? 'have' : par ? 'open' : 'lock';
    const n = el('div', `sn0 ${st}${s.future ? ' future' : ''}${skSel === s.id ? ' sel' : ''}`, `<img src="${ICON[t.cat]}" alt=""><span>${s.n}</span>${have ? '<em class="ck">✔</em>' : s.future ? '<em class="lk">🔒</em>' : ''}`);
    n.style.cssText = `left:${p0.x}px;top:${p0.y}px;width:${NW}px;height:${NH}px`; n.onclick = () => { skSel = s.id; renderSkills(); };
    wrap.appendChild(n);
  });
  tree.appendChild(wrap);
  const s = SKILLS.find(x => x.id === skSel);
  const d = $('#skDetail');
  if (!s) { d.innerHTML = '<div class="hintline">가지를 눌러 기술을 확인하세요. 앞 가지를 먼저 익혀야 다음 가지를 익힐 수 있어요.</div>'; return; }
  const t = SKT[s.id], have = hasSk(s.id), par = t.p === 'root' || hasSk(t.p), pts = Object.keys(s.cost).every(k => P[k] >= s.cost[k]), cond = s.ok();
  const grade = Object.keys(s.cost).length >= 3 ? '고급' : Object.keys(s.cost).length === 2 ? '중급' : '기초';
  const cost = Object.keys(s.cost).map(k => `<span class="${P[k] >= s.cost[k] ? 'okp' : 'nop'}">${PN[k]} ${s.cost[k]} 소모 <small>(보유 ${P[k]})</small></span>`).join(' · ');
  const parent = t.p === 'root' ? null : SKILLS.find(x => x.id === t.p), can = !have && par && pts && cond;
  d.innerHTML = `<div class="dh"><b>${s.n}</b><span class="grade">${grade}</span></div><div class="dd">${s.d}</div>
    <div class="dl"><span class="${pts || have ? 'ok' : 'no'}">필요 포인트: ${have ? '습득 완료' : cost}</span></div>
    <div class="dl"><span class="${cond ? 'ok' : 'no'}">${cond ? '✔' : s.future ? '🔒' : '✗'} 해금 조건: ${s.cond}${s.prog && !cond ? ' (' + s.prog() + ')' : ''}</span>${parent ? `<span class="${par ? 'ok' : 'no'}">${par ? '✔' : '✗'} 앞 가지: ${parent.n}</span>` : ''}</div>
    <button class="sb ${can || have ? '' : 'dim'}" ${have ? 'disabled' : ''}>${have ? '습득 완료' : '이 기술 습득'}</button>`;
  d.querySelector('button').onclick = () => { if (have) return;
    if (!can) { skFlash(!par || !cond ? '아직 해금할 수 없습니다' : '포인트가 부족합니다', false); return; }
    const old = document.getElementById('skAsk'); if (old) old.remove();
    const q = el('div', '', `<div class="skq"><p><b>${s.n}</b> 기술을<br>해금하시겠습니까?</p><div class="skc">${cost}</div><div class="skb"><button class="yes">해금</button><button class="no">취소</button></div></div>`); q.id = 'skAsk';
    q.onclick = e => { if (e.target === q) q.remove(); };
    q.querySelector('.no').onclick = () => q.remove();
    q.querySelector('.yes').onclick = () => { q.remove(); Object.keys(s.cost).forEach(k => { P[k] -= s.cost[k]; }); S.skills[s.id] = true; renderSkills(); burstAt(document.querySelector('#ovSkill .sn0.sel')); skFlash('해금되었습니다', true); };
    $('#ovSkill').appendChild(q); };
}
const C = () => (S.c = S.c || {});
const O = () => (S.o = S.o || {});

/* ---------------- 대화 엔진 ---------------- */
let stack = [], dlgActive = false, typing = null, waiting = false;
let stepping = false;
function run(beats, cb){ stack.push({ b:beats, i:0, cb }); if (!dlgActive) openDlg(); if (!stepping) stepDlg(); }
let lastSp = null;
function openDlg(){ lastSp = null; dlgActive = true; $('#dlg').classList.remove('hidden'); document.body.classList.add('dlgOn'); }
function closeDlg(){ dlgActive = false; $('#dlg').classList.add('hidden'); document.body.classList.remove('dlgOn'); renderAll(); }
function stepDlg(){ stepping = true; try { stepInner(); } finally { stepping = false; } }
function stepInner(){
  for (;;) {
    const f = stack[stack.length - 1];
    if (!f) { closeDlg(); return; }
    if (f.i >= f.b.length) { stack.pop(); if (f.cb) f.cb(); continue; }
    const b = f.b[f.i++];
    if (b.fx) { b.fx(); continue; }
    if (b.ch) { showChoices(b.ch); return; }
    showLine(b); return;
  }
}
function showLine(b){
  const sp = b.s || 'narr';
  $('#choices').innerHTML = '';
  const narr = sp === 'narr';
  $('#dlgBox').classList.toggle('narr', narr);
  $('#portrait').classList.toggle('hide', narr && !lastSp);
  $('#namePlate').classList.toggle('hide', narr);
  if (!narr) { lastSp = sp;
    $$('#portStack img').forEach(i => i.classList.toggle('on', i.dataset.id === sp));
    $('#namePlate').textContent = nm(sp);
    const tb = $('#trustBar');
    if (S.trust[sp] != null) { const v = S.trust[sp], bd = band(v); tb.style.display = ''; tb.innerHTML = `신뢰도 ${v} · <span style="color:${bd.c}">${bd.t}</span><div class="tb"><i style="width:${v}%;background:${bd.c}"></i></div>`; }
    else tb.style.display = 'none';
  }
  let text = typeof b.t === 'function' ? b.t() : b.t;
  const box = $('#dlgText');
  { // 3줄을 넘으면 문장 단위로 잘라 다음 장으로 넘긴다
    const lh = parseFloat(getComputedStyle(box).lineHeight) || 30, ln = t => { box.textContent = t; return Math.round(box.offsetHeight / lh); };
    if (ln(text) > 3) {
      const ends = [], sp = [], re = /[.!?…~]+["'”’」』)]*\s+/g; let m;
      while ((m = re.exec(text))) ends.push(m.index + m[0].length);
      for (let k = 0; k < text.length; k++) if (text[k] === ' ') sp.push(k + 1);
      const fit = arr => { let best = 0; for (const c of arr) { if (c >= text.length) continue; if (ln(text.slice(0, c).trimEnd()) <= 3) best = c; else break; } return best; };
      const cut = fit(ends) || fit(sp);
      if (cut > 0) { const rest = text.slice(cut).trim(); text = text.slice(0, cut).trimEnd(); if (rest) stack.push({ b:[{ s:b.s, t:rest }], i:0, cb:null }); }
    }
  }
  box.textContent = ''; $('#dlgNext').style.visibility = 'hidden'; waiting = false;
  let i = 0; clearInterval(typing);
  const showTyped = n => { box.textContent = ''; const a = document.createElement('span'), b2 = document.createElement('span'); a.textContent = text.slice(0, n); b2.textContent = text.slice(n); b2.style.visibility = 'hidden'; box.append(a, b2); };   // 아직 안 보이는 글자도 자리를 잡아 두어 줄바꿈이 흔들리지 않게 한다
  typing = setInterval(() => { i += OPT.speed; showTyped(i); if (i >= text.length) { clearInterval(typing); typing = null; box.textContent = text; $('#dlgNext').style.visibility = 'visible'; waiting = true; } }, 24);
  box._full = text;
}
function showChoices(list){
  const c = $('#choices'); c.innerHTML = ''; waiting = false; $('#dlgNext').style.visibility = 'hidden';
  list.filter(o => !o.if || o.if()).forEach((o, i) => {
    const b = el('button', 'strip' + (i % 2 ? ' b' : ''), o.t);
    b.onclick = e => { e.stopPropagation(); c.innerHTML = ''; if (o.fx) o.fx(); stack.push({ b:o.then || [], i:0, cb:null }); stepDlg(); };
    c.appendChild(b);
  });
}
let lastAdv = 0;
function advanceDlg(){
  if (!dlgActive) return;
  const now = performance.now(); if (now - lastAdv < 140) return; lastAdv = now;
  if ($('#choices').children.length) return;
  if (typing) { clearInterval(typing); typing = null; const box = $('#dlgText'); box.textContent = box._full; $('#dlgNext').style.visibility = 'visible'; waiting = true; return; }
  if (waiting) { waiting = false; stepDlg(); }
}

/* ---------------- 스크립트 ---------------- */
const L = (s, t) => ({ s, t });
const N = t => ({ s:'narr', t });
const FX = f => ({ fx:f });
function finish(cost=1, mp=0){ return FX(() => { if (mp) useMP(hasSk('tidy') ? Math.max(1, mp - 2) : mp); advance(cost); }); }

const SC = {
  intro: [
    N('리델버그 중앙 도서관. 오늘도 평범한 하루가 시작된 것처럼 보였다.'),
    N('그런데 오늘 아침, 로비 쪽에서 린이 나를 애타게 부르는 소리가 들렸다.'),
    FX(() => { S.step = 1; S.seen.intro = true; toast('[Q] 퀘스트 패널에서 목표를 확인하세요'); })
  ],
  rin1: [
    L('rin', () => `${S.name} 선배! 아, 다행이다… 마침 오셨네요. 이것 좀 봐 주세요, 빨리요!`),
    L('rin', '아침에 신청서 더미를 정리하다가 나왔는데… 있잖아요, 신청인 칸이 텅 비어 있어요. 이름도, 소속도 없이요. 저 순간 소름이 쫙 돋았다니까요.'),
    L('rin', '게다가 책 정보도 이상해요. 제목은 잉크가 번져서 읽히지도 않고, 청구 기호는 우리 서고에 없는 형식이에요. 장난이면 좋겠는데… 장난 같지가 않아요.'),
    { ch:[
      { t:'신청서를 직접 살펴본다', fx:() => trust('rin', 3, '함께 확인'), then:[
        N('신청서를 받아 든다. 종이 끝에서 희미한 한기가 느껴진다.'),
        N('금서의 기운이다. 아주 약하지만, 분명히 있다.'),
        L('rin', '…선배, 표정이 갑자기 굳었어요. 방금 뭔가 느끼셨죠? 괜찮으세요?'),
        L('player', '일단 기록부터 확인해 보자. 놀라게 해서 미안해, 린. 단순한 실수는 아닌 것 같아.') ] },
      { t:'규정대로 이렐 님께 먼저 보고하자고 말한다', fx:() => trust('rin', 2, '규정 준수'), then:[
        L('rin', '맞아요, 그게 순서죠! 사실 저도 그 말씀 드리려던 참이었는데… 선배가 먼저 말해 줘서 마음이 놓였어요.') ] }
    ] },
    L('rin', '수석 사서님껜 제가 먼저 말씀드렸어요. 선배는 기록 보관소로 오시래요, 이렐 님이 기다리고 계세요. …표정이 엄청 무서우셨어요. 살짝 각오하고 가세요!'),
    FX(() => { addItem('permit'); addJ('익명의 열람 신청서', '신청인 칸이 비어 있고, 청구 기호가 서고 체계에 없다. 종이에서 금서의 한기가 느껴진다. (린이 발견)'); S.step = 2; }),
    finish(1)
  ],
  irel1: [
    L('irel', () => `왔네, ${S.name}. 린한테 얘긴 들었어.`),
    L('irel', '익명의 열람 신청에, 서고 체계에도 없는 청구 기호라. 실수로 이런 게 나올 리는 없지.'),
    L('irel', '열람 대장부터 봐. 이 신청서가 어느 책을 가리키는지, 누가 언제 대장에 손댔는지. 그걸 찾아내는 게 네 일이야.'),
    { ch:[
      { t:'알겠습니다. 바로 확인하겠습니다', fx:() => trust('irel', 2, '기록 작업') },
      { t:'혹시 짚이시는 책이 있으신가요?', then:[
        L('irel', '…없어. 있어도 확인 안 된 추측을 입에 올리는 취미는 없거든. 대장부터 봐.') ] }
    ] },
    FX(() => { S.step = 3; }),
    finish(1)
  ],
  records: [
    N('열람 대장을 한 장씩 넘긴다. 금서 구역 출입 기록은 평소처럼 단정하게 적혀 있다. 단 한 줄만 빼고.'),
    N('「혼의 진혼곡」. 그 책의 열람 기록 위로 잉크가 한 겹 덧칠되어 있다. 날짜는 사흘 전, 서명은 지워져 있다.'),
    L('player', '손끝으로 덧칠을 쓸자 한기가 번진다. 누군가 기록을 지우고, 책을 가져간 것이다.'),
    { ch:[
      { t:'대장은 그대로 두고, 본 것을 있는 그대로 보고한다', fx:() => trust('irel', 3, '규율 준수') },
      { t:'해당 면을 조심스럽게 베껴 둔다', fx:() => { addItem('ledger'); trust('irel', -2, '무단 반출 시도'); }, then:[
        N('사본이 있다면 나중에 대조할 수 있을 것이다. 규정 위반이라는 건 알고 있다.') ] }
    ] },
    FX(() => { addJ('지워진 열람 기록', '금서 「혼의 진혼곡」의 열람 기록 위에 잉크가 덧칠되어 있다. 날짜는 사흘 전, 서명은 삭제됨.'); S.step = 4; }),
    finish(1, 5)
  ],
  irel2: [
    L('irel', '…덧칠에 서명 삭제라. 사흘 전이면 하그의 야간 순찰 시간이랑 겹치네.'),
    L('irel', '「혼의 진혼곡」은 원래 열람 금지야. 깊은 서고에 봉인돼 있어야 할 책이고. 그런 책의 기록이 지워졌다는 건, 책 자체가 사라졌을 가능성이 높다는 거지.'),
    { ch:[
      { t:'(사본을 조심스레 내보이며) 이 기록도 같이 봐 주시겠어요?', if:() => S.items.ledger, fx:() => trust('irel', -3, '규율 위반'), then:[
        L('irel', '…그 종이는 뭐야. 반출 금지 규정쯤은 알고 있겠지. 이번엔 모른 척해 줄게. 다음엔 먼저 보고해.') ] },
      { t:'알겠습니다. 감사합니다', then:[] }
    ] },
    L('irel', '지하로 내려가. 하그가 먼저 가 있어. 감시망이 어디서 끊겼는지 확인하고.'),
    FX(() => { S.step = 5; }),
    finish(1)
  ],
  cellar: [
    L('hag', () => `…왔나, ${S.name}. 이쪽이야. 발소리 죽여. 이 복도는 소리가 너무 잘 울리거든.`),
    N('지하 복도는 서늘하고 어둡다. 벽의 감시 수정들이 하나씩 희미하게 맥박치듯 빛난다. 딱 한 곳만 빼고.'),
    L('hag', '세 번째 수정, 보이지? 저거 꺼져 있어. 깨진 게 아냐, 누가 일부러 껐어. …이십 년 순찰하면서 이런 건 처음 본다.'),
    N('복도 끝 바닥에서 푸른 파편이 반짝인다.'),
    { ch:[
      { t:'파편을 직접 집어 든다', fx:() => { addItem('shard'); useMP(10); trust('hag', 1, '현장 보존 미흡'); }, then:[
        N('손끝에 닿은 순간, 파편 속에서 속삭임 같은 것이 스쳤다. 기력이 조금 빠져나간다.'),
        L('hag', '…이런, 괜히 만지게 했군. 괜찮아? 안색이 말이 아니야. 잠깐 숨 돌려, 급할 거 없으니까.') ] },
      { t:'위치만 표시하고 하그에게 맡긴다', fx:() => { trust('hag', 4, '현장 보존'); addItem('shard'); }, then:[
        L('hag', '호오, 신중하네. 마음에 들어. 현장은 건드리지 않는 게 원칙인데, 요즘 애들은 그걸 자꾸 까먹어서 말이야.'),
        L('hag', '그래도 증거는 자네가 챙겨 둬. 이런 건 감응자가 더 잘 알아보니까. …내 눈엔 그냥 푸른 유리 조각이라서 말이야.') ] }
    ] },
    L('hag', '누가 감시망을 뚫고 제집처럼 도서관을 휘젓고 다녔다는 얘기야. …내 순찰 시간에, 내 코앞에서. 젠장, 자존심이 상하는군.'),
    L('hag', '노엘한테 가 봐. 고대 문서 열람실에 있을 거야. 그 양반이라면 이게 뭔지 알겠지. …조심해서 다녀와. 밤엔 혼자 다니지 말고.'),
    FX(() => { addJ('꺼진 감시 수정', '지하 복도의 세 번째 감시 수정이 꺼져 있었다. 깨진 것이 아니라 누군가 의도적으로 껐다. 바닥에서 파편을 발견.'); S.step = 6; }),
    finish(1, 8)
  ],
  noel1: [
    L('noel', () => `어서 와요, ${S.name}! 마침 차 한 잔 우려낸 참인데… 아, 표정을 보니 차를 마실 분위기는 아니네요.`),
    N('파편과 열람 신청서를 책상 위에 펼쳐 보인다.'),
    L('noel', '…흐음. 이 파편은 감시 수정 조각이네요. 그리고 이 신청서에 번진 잉크는… 아. 금서 잉크네요. 오랜만에 보는 색이에요. 반갑지는 않지만요.'),
    L('noel', '금서라고 하면 다들 "금지된 책"이라고만 생각하죠. 하지만 어떤 책들은 읽는 사람이 아니라 책이 먼저 깨어나요. 존재 자체가 위험한 책들이죠. …전 그런 책을 볼 때마다 가슴이 조금 아파요. 책은 원래 누군가를 해치려고 만들어진 게 아니니까요.'),
    L('noel', '그런 책이 지금 리델버그 안에서 깨어나고 있다면… 우리가 아는 봉인으로는 모자랄지도 몰라요. 솔직히 말하면, 조금 무서워요.'),
    { ch:[
      { t:'그런 책들은 어떻게 구분하나요?', fx:() => trust('noel', 3, '해석 협력'), then:[
        L('noel', '좋은 질문! 기준은 세 가지예요. 반응하는가, 말을 거는가, 그리고 기억하는가.'),
        L('noel', '「혼의 진혼곡」은 아마 세 번째일 거예요. 이름부터가 그렇잖아요.') ] },
      { t:'이렐 님은 봉인이 답이라고 하시던데요', fx:() => trust('noel', 2), then:[
        L('noel', '이렐 님다운 말씀이네요. 틀린 말은 아니에요. 다만 이해 없는 봉인은… 울고 있는 아이의 입을 틀어막는 것과 비슷하지 않을까요. 조용해지긴 하겠지만요.') ] }
    ] },
    L('noel', '같이 금서 보관소를 봐요. 마력이 남아 있다면 제가 읽어 드릴게요. …혼자 가라고는 안 해요, 걱정 마세요.'),
    FX(() => { addJ('금서의 분류', '노엘의 설명: 금서 중에는 읽는 이가 아니라 책이 먼저 깨어나는 것이 있다. 구분 기준은 "반응하는가, 말을 거는가, 기억하는가".'); S.step = 7; }),
    finish(1)
  ],
  vault: [
    N('금서 보관소의 철문은 열려 있었다. 이렐의 봉인 문양이 문턱에서 두 갈래로 갈라져 있다.'),
    L('noel', '…세상에. 마력이 아직도 남아서 맥박치고 있어요. 이건 몇 시간 전 흔적이 아니에요.'),
    N('빈 서가 한가운데, 먼지 대신 은빛 가루가 쌓여 있다. 누군가 이곳에서 책을 "읽은" 것이다.'),
    L('noel', '이건 훔친 게 아니에요. 열람했어요. 아주 천천히, 끝까지요. 마치… 누군가를 깨우려고 한 장 한 장 넘긴 것처럼요.'),
    L('player', '서가에서 느껴지는 한기가 어디로 이어지는지 따라가 본다. 문이 아니라 복도, 그리고 도서관 사람들의 동선 쪽이다.'),
    L('noel', '이제 사람들에게 물어봐야겠어요. 린, 이렐 님, 하그. 각자 본 조각을 맞추면 뭔가 보일 거예요. …서둘러야 해요. 그 책, 지금도 어딘가에서 눈을 뜨고 있을 테니까요.'),
    FX(() => { addJ('열람된 흔적', '금서 보관소에 은빛 마력 가루. 책은 도난당한 것이 아니라 누군가에 의해 끝까지 "열람"되었다. 린·이렐·하그의 증언을 모아야 한다.'); S.step = 8; }),
    finish(1, 10)
  ],
  wRin: [
    L('rin', '아…! 잠깐만요, 그러고 보니… 어제 오후에 검은 옷 입은 분이 로비를 가로질렀어요. 사서복도 아니고 방문증도 없었는데, 아무도 말리지 않았고요. 왜 그땐 이상하다고 말을 못 했을까요…'),
    L('rin', '얼굴은 모자 그림자 때문에 못 봤어요. 근데 그 사람이 지나가고 나서, 서가 쪽 촛불이 한꺼번에 흔들렸어요. 바람도 없었는데… 지금 생각하니까 등골이 서늘해요.'),
    FX(() => { S.w.rin = true; addJ('린의 증언', '어제 오후, 검은 옷을 입은 방문증 없는 인물이 로비를 가로질렀다. 지나간 뒤 서가 쪽 촛불이 한꺼번에 흔들렸다.'); testimony(); }),
    finish(1)
  ],
  wIrel: [
    L('irel', '…검은 옷. 그 말을 네 입에서 듣게 될 줄은 몰랐네.'),
    L('irel', '대장 정리하던 날, 기록 보관소 앞을 지나간 사람이 있었어. 검은 외투. 외부 감사관이겠거니 하고 확인을 안 했지. …내 실수야. 두 번 말하게 하진 마.'),
    FX(() => { S.w.irel = true; addJ('이렐의 증언', '대장 정리 중 기록 보관소 앞을 지나간 검은 외투의 인물. 외부 감사관이라 여기고 확인하지 않았다.'); testimony(); }),
    finish(1)
  ],
  wHag: [
    L('hag', '검은 옷? …아. 그래, 검은 옷이었어. 이제야 확실히 떠오르는군.'),
    L('hag', '사흘 전 야간 순찰 때야. 서쪽 복도에서 딱 마주쳤는데, 처음엔 내가 헛것을 봤나 싶었어. 이 나이쯤 되면 제 눈도 못 믿거든.'),
    L('hag', () => `쫓아갔더니 지하 계단 앞에서 감쪽같이 사라졌어. 발소리 하나 안 나고 말이야. 감시 수정이 꺼진 시간이랑도 딱 맞아떨어지고… 이거 영 찝찝해, ${S.name}. 평생 순찰하면서 이렇게 뒷덜미가 서늘한 건 처음이야.`),
    FX(() => { S.w.hag = true; addJ('하그의 증언', '사흘 전 야간 순찰 중 서쪽 복도에서 검은 옷의 인물과 마주쳤다. 지하 계단 앞에서 놓침. 감시 수정이 꺼진 시각과 일치.'); testimony(); }),
    finish(1)
  ],
  done: [
    N('세 사람의 증언이 하나로 모인다. 검은 옷을 입은 낯선 사람. 도서관 안을 자유롭게 오가며 금서를 열람한 누군가.'),
    N('이제 사건은 단순한 분실이 아니다. 사라진 책은 금서였고, 이 안에는 그 책을 노리는 누군가가 숨어 있다.'),
    N('금서의 행방, 사라진 이유, 가져간 자, 그리고 그 뒤에 숨은 의도. 파헤쳐야 할 것이 한꺼번에 늘어났다.'),
    FX(() => { S.step = 9; S.gold += 30; S.mp = Math.min(100, S.mp + 30); toast('튜토리얼 완료 보상: <b>크로 +30</b>', 'item'); renderAll(); showBanner('tut'); })
  ],
  ch1Rin0: [
    L('rin', () => `${S.name} 선배… 아침부터 도서관 앞 분위기가 이상해요. 지나가는 사람들이 이쪽을 힐끔거리면서 수군거려요. 제가 괜히 예민한 걸까요…`),
    L('rin', '금서 얘기가 벌써 새 나간 걸까요? 이럴 땐 광장에 직접 가 보는 게 빠를 것 같아요. 근데 저 혼자 가기엔… 솔직히 조금 무서워서요.'),
    { ch:[
      { t:'그래, 같이 가 볼까?', fx:() => trust('rin', 2, '함께 행동'), then:[ L('rin', '네! …고마워요, 선배. 서고는 이렐 님께 말씀드려 두고 올게요. 잠깐만요!') ] },
      { t:'내가 먼저 살펴보고 올게. 서고 좀 부탁해도 될까?', fx:() => trust('rin', 1), then:[ L('rin', '…알겠어요. 대신 무슨 일 있으면 바로 부르세요, 꼭이요!'), L('rin', '아, 그래도 광장 입구까지는 따라갈게요. 혼자 가시게 둘 순 없죠.') ] }
    ] },
    FX(() => { S.step = 10; addJ('도서관 밖의 수군거림', '아침부터 도서관 앞을 지나는 사람들이 이쪽을 보며 수군거린다. 린과 함께 광장의 분위기를 살피기로 했다.'); }),
    finish(1)
  ],
  ch1Square: [
    N('한가롭던 광장이 오늘은 이상할 만큼 소란스럽다. 분수대 곁에서, 우물가에서, 빵집 앞에서 사람들이 둘씩 셋씩 모여 낮은 목소리로 수군거린다.'),
    N('"도서관에서 뭘 잃어버렸다더라." "금서라던데…" "그 얘기, 입 밖에 내면 안 된다고 했잖아."'),
    L('rin', '다들 알고 있는 것 같아요. 확실한 건 아무도 모르는데도, 벌써 겁먹은 얼굴이에요… 저 사람들 탓이 아니라, 우리가 말을 안 해서 그런 거겠죠?'),
    L('player', '소문이 어디서 시작됐는지는 알 수 없다. 하지만 지금은 그보다, 이 사람들에게 어떤 말을 건네야 할지가 더 마음에 걸린다.'),
    L('rin', '선배, 행정관님께 먼저 알리는 게 순서겠죠? 마을 회관에 계실 거예요, 벤데트 님이요. …저도 같이 가도 되죠?'),
    FX(() => { S.step = 11; addJ('광장의 수군거림', '광장 사람들은 도서관에서 금서가 사라졌다는 소문을 이미 알고 있었다. 행정관 벤데트를 만나러 마을 회관으로 가기로 했다.'); }),
    finish(1)
  ],
  ch1Bendet1: [
    N('마을 회관 응접실. 벽에는 마을 지도와 법령 사본이 걸려 있고, 책상 위 서류는 자를 대고 맞춘 듯 가지런하다.'),
    L('bendet', '도서관 사람이 이렇게 일찍 찾아오다니… 용건은 짐작이 가는군. 앉게. 차는 이미 식었겠지만.'),
    L('bendet', '광장이 소란스러운 건 나도 알고 있네. 아침부터 서기관이 세 번이나 달려왔지. 그때마다 내 얼굴이 어땠을지는… 상상에 맡기겠네.'),
    L('bendet', '묻겠네. 도서관에서 무슨 일이 있었나. 소문이 아니라, 자네 입으로 직접 듣고 싶네.'),
    { ch:[
      { t:'금서 「혼의 진혼곡」이 사라졌습니다. 숨기지 않고 말씀드리겠습니다', fx:() => { C().report = 'truth'; trust('bendet', 5, '정직한 보고'); }, then:[
        L('bendet', '…역시 그렇군. 짐작은 했지만, 직접 듣는 건 또 다르군.'),
        L('bendet', '솔직하게 말해 줘서 고맙네. 정말로. 이 마을에서 숨기고 넘어간 일이 잘 끝난 적이 없거든.') ] },
      { t:'금서 한 권이 분실됐습니다. 자세한 건 아직 조사 중입니다', fx:() => { C().report = 'partial'; trust('bendet', 1); }, then:[
        L('bendet', '분실이라… 사라졌다는 말을 참 조심스럽게도 하는군. 좋네. 하지만 조사가 끝나면 전부 듣겠네. 전부.') ] },
      { t:'아직 조사 중이라, 지금은 말씀드리기 어렵습니다', fx:() => { C().report = 'hide'; trust('bendet', -4, '은폐 시도'); }, then:[
        L('bendet', '…말할 단계가 아니라고? 광장에선 이미 "금서"라는 말이 돌고 있는데도?'),
        L('bendet', '자네가 입을 다문다고 소문까지 입을 다무는 건 아니네. 말하기 싫다면 이유가 있겠지. …일단 넘어가겠네. 일단은.') ] }
    ] },
    L('bendet', '어느 쪽이든, 사람들이 불안해하는 건 사실이야. 오후에 광장에서 마을 회의를 열겠네. 자네도 와서 도서관의 입장을 밝혀야 하네. 피할 수 없는 자리야.'),
    L('bendet', '공개할 것인가, 덮을 것인가. 아마 사람들은 그 문제로 갈릴 걸세. …나도 아직 답을 못 정했네. 준비가 되면 광장으로 오게.'),
    FX(() => { S.step = 12; addJ('벤데트와의 면담', C().report === 'truth' ? '금서의 실종을 숨기지 않고 보고했다. 벤데트가 오후에 광장에서 마을 회의를 열겠다고 한다.' : C().report === 'partial' ? '금서 한 권이 분실됐다고만 알렸다. 벤데트가 오후에 광장에서 마을 회의를 열겠다고 한다.' : '내부 문제라며 말을 아꼈다. 벤데트가 오후에 광장에서 마을 회의를 열겠다고 한다.'); }),
    finish(1)
  ],
  ch1Meeting: [
    N('광장 중앙, 석상 앞. 벤데트의 신호에 종이 울리고, 사람들이 하나둘 모여든다.'),
    L('bendet', '조용히들 하시오. 오늘 모인 이유는 모두 짐작하고 있을 거요. 도서관에서 일어난 일에 대해 이야기하려 하오.'),
    L('mari', '숨기면 더 무서워요! 뭔지 알아야 대비를 하죠!'),
    L('jack', '야, 야. 그걸 다 떠들어서 뭐가 남나? 겁먹은 사람들이 폭동이라도 일으키면 누가 책임져?'),
    L('nora', '…흙이 상하는 해엔 소문이 먼저 돈다고 했어요. 말을 아끼는 쪽이 늘 한발 늦었고요.'),
    L('hag', '도서관은 지금 경계를 서고 있소. 사람들이 몰려가는 건 막아야 하오.'),
    L('bendet', () => `보다시피 의견이 갈리는군. ${S.name}, 자네는 어떻게 생각하나? 모두가 자네를 보고 있네.`),
    { ch:[
      { t:'모두에게 사실을 알려야 한다고 생각합니다', fx:() => { C().stance = 'open'; trust('mari', 3, '공개 지지'); trust('jack', -2); }, then:[ L('mari', '맞아요! 그래야 해요! 사서님, 고마워요!'), L('jack', '…쯧. 뒷감당은 누가 하려고. 난 모른다고.') ] },
      { t:'아직 확인 중인 일이에요. 조사가 끝날 때까지만 기다려 주세요', fx:() => { C().stance = 'wait'; trust('jack', 3, '신중론'); trust('mari', -2); }, then:[ L('jack', '그래, 그게 현명하지. 허허, 이제야 말이 통하는군.'), L('mari', '기다리다 늦으면요… 전 그게 제일 걱정이에요.') ] },
      { t:'도서관이 책임지고 해결하겠습니다. 마을 분들은 평소처럼 지내 주세요', fx:() => { C().stance = 'resolve'; trust('hag', 3, '책임 있는 약속'); }, then:[ L('hag', '…좋소. 도서관은 우리가 지키겠소. 약속은 약속이오.'), L('nora', '…그 말, 믿어도 될까요. 믿고 싶어요.') ] }
    ] },
    L('bendet', '…알겠네. 오늘은 여기까지 하세. 하지만 사람들 속이 이미 갈렸군. 직접 돌아다니며 이야기를 들어 보게. 결정은 그다음이네. …무거운 짐을 맡겨서 미안하네.'),
    FX(() => { S.step = 13; S.o = {}; addJ('마을 회의', '광장 회의에서 의견이 갈렸다. 마리는 공개, 잭은 침묵, 노라는 신중한 단계 공개 쪽이다. 시장과 주점을 돌며 주민 세 사람의 입장을 직접 듣기로 했다.'); }),
    finish(1)
  ],
  opMari: [
    L('mari', '어머, 사서님! 소문 들었어요. 도서관에 큰일이 났다면서요? 괜찮으세요, 얼굴이 반쪽이에요!'),
    L('mari', '전 솔직히 알려 주는 게 낫다고 봐요. 장사해 보면 알거든요. 숨긴 물건이 제일 비싸게 부풀려지는데, 소문도 똑같아요. 쉬쉬할수록 커진다고요!'),
    { ch:[
      { t:'겁먹는 분들이 더 늘어나면 어떡하죠?', fx:() => trust('mari', 2), then:[ L('mari', '그래서 더더욱 누가 설명을 해 줘야죠. 아무 말도 안 하는 곳에서 헛소문이 자라는 거예요.') ] },
      { t:'맞는 말이에요. 공개하는 쪽으로 생각해 볼게요', fx:() => { trust('mari', 4, '공감'); C().lean = (C().lean || 0) + 1; }, then:[ L('mari', '역시 사서님은 말이 통해요! 오늘 장사가 안 돼도 기분 좋겠다~') ] }
    ] },
    L('mari', '아, 그리고! 오늘 새로 들어온 빵이랑 치즈 구경하고 가세요. 배가 든든해야 생각도 되는 법이거든요.'),
    FX(() => { opDone('mari', '마리의 의견', '숨기는 쪽이 더 무섭다. 누군가 차분히 설명해야 헛소문이 잦아든다.'); }),
    { ch:[ { t:'거래 창을 열어 구경한다', then:[ FX(() => openShop()) ] }, { t:'나중에 구경할게요', then:[ L('mari', '그래요, 필요할 때 언제든 말 걸어요!') ] } ] },
    finish(1)
  ],
  opNora: [
    L('nora', '…어, 사서님. 약초 사러 오셨어요? 아니… 얼굴이 그게 아닌데. 무슨 일 있으셨어요?'),
    L('nora', '소문이 퍼지고 있어요. 저희 밭 근처에도요. …금서 때문에 버려진 땅이 어떤지, 저는 조금 알아요. 그래서 더 걱정이에요.'),
    L('nora', '무서운 건 책이 아니라 모르는 것 같아요. 다만… 아이들이 놀라는 건 싫어요. 천천히, 조심스럽게 알렸으면 좋겠어요.'),
    { ch:[
      { t:'천천히, 단계적으로 알릴 방법이 있을까요?', fx:() => { trust('nora', 3, '신중한 공개'); C().lean = (C().lean || 0); }, then:[ L('nora', '위험한 것부터 알리고, 무서운 이야기는 나중에요. 아이들 있는 집엔 따로 찾아가 말해 주고요.') ] },
      { t:'알겠어요. 아이들부터 챙길게요', fx:() => trust('nora', 2), then:[ L('nora', '…고마워요. 그 한마디면, 충분해요. 정말로요.') ] }
    ] },
    L('nora', '이거, 가져가세요. 약초 차를 끓여 마시면 마음이 좀 가라앉아요. …사서님도 잠깐은 쉬셔야 해요.'),
    FX(() => { addItem('herb'); opDone('nora', '노라의 의견', '무서운 건 책이 아니라 모르는 것. 다만 아이들이 놀라지 않게 천천히, 단계적으로 알려야 한다.'); }),
    finish(1)
  ],
  opJack: [
    L('jack', '어이, 사서 양반. 오늘은 광장이 시끌시끌하더군. 한 잔 걸치면서 얘기나 하자고.'),
    L('jack', '솔직히 말해 줄까? 공개는 손해야. 사람들이 겁먹으면 제일 먼저 문을 닫는 게 주점이고, 제일 먼저 돈을 버는 건 거짓말쟁이들이거든.'),
    L('jack', '아는 놈만 아는 정보가 비싼 법이야. 도서관이 책임질 거면 입 다물고 조용히 해결해. 소문은 내가 알아서 눌러 주지. …대가는 술 한 잔이면 돼.'),
    { ch:[
      { t:'가성비 좋은 에일 한 잔 사겠어요 (8크로)', if:() => S.gold >= 8, fx:() => { S.gold -= 8; S.mp = Math.min(100, S.mp + 8); trust('jack', 3, '술 한 잔'); C().lean = (C().lean || 0) - 1; renderAll(); }, then:[
        L('jack', '크, 센스 있군. 이 값에 이만한 에일이 없지.'),
        L('jack', '하나 더 알려 주지. 검은 외투 얘기, 요즘 서쪽 골목에서도 돌아. 조심하라고.') ] },
      { t:'좋은 레드 와인으로 한 병 사겠어요 (14크로)', if:() => S.gold >= 14, fx:() => { S.gold -= 14; S.mp = Math.min(100, S.mp + 16); trust('jack', 5, '레드 와인 한 병'); C().lean = (C().lean || 0) - 1; renderAll(); }, then:[
        L('jack', '오, 제대로 아는군! 레드는 묵직해서 이야기하기에도 좋지.'),
        L('jack', '하나 더 알려 주지. 검은 외투 얘기, 요즘 서쪽 골목에서도 돌아. 조심하라고.') ] },
      { t:'소문 단속은 부탁하지 않을게요', fx:() => trust('jack', -1, '거래 거절'), then:[ L('jack', '허, 깐깐하군. 뭐, 사서 양반다운 걸.') ] }
    ] },
    FX(() => { opDone('jack', '잭의 의견', '공개는 마을과 상인 모두에게 손해. 도서관이 책임지고 조용히 해결하길 바란다.'); }),
    finish(1)
  ],
  ch1Decision: [
    L('bendet', '다녀왔나. 마을 사람들의 목소리는 어떻던가. …표정을 보니 쉽지 않았나 보군.'),
    N('마리는 숨기지 말고 알리라 했고, 노라는 아이들이 놀라지 않게 천천히 알리라 했으며, 잭은 입을 닫고 조용히 해결하라 했다.'),
    L('bendet', '이제 결정할 때일세. 도서관의 이름으로, 마을에 무엇을 알리겠나. 어느 쪽이든 나는 끝까지 지켜보겠네.'),
    { ch:[
      { t:'모두 알리겠습니다. 금서의 실종도, 위험성도요', fx:() => { C().final = 'open'; trust('bendet', 3); trust('mari', 3); trust('jack', -3); }, then:[
        L('bendet', '…좋아. 거짓 위에 쌓은 평화는 오래가지 못하는 법이지.'),
        N('광장 게시판에 공고문이 붙는다. 사람들은 놀라지만, 숨죽여 끝까지 읽는다. 두려움은 퍼졌지만, 서로 눈치만 보던 시간은 끝났다.') ] },
      { t:'위험은 알리되, 책의 내용은 감추겠습니다', fx:() => { C().final = 'partial'; trust('bendet', 2); trust('nora', 3); }, then:[
        L('bendet', '절반의 진실이라. 위험하지만, 지금 마을이 감당할 수 있는 만큼이긴 하군.'),
        N('공고문에는 "도서관 내부 사정으로 보관 도서 한 권이 분실되었으니 야간 외출을 삼가 달라"고만 적혔다. 사람들은 완전히 안심하지도, 완전히 두려워하지도 않았다.') ] },
      { t:'공개하지 않겠습니다. 도서관이 조용히 해결하겠습니다', fx:() => { C().final = 'hide'; trust('jack', 3); trust('hag', 2); trust('bendet', -3); trust('mari', -3); }, then:[
        L('bendet', '…그게 자네의 답인가. 이 결정이 훗날 어떻게 돌아올지, 나는 장담 못 하겠군.'),
        N('공고문은 붙지 않았다. 대신 밤마다 순찰이 늘어났다. 소문은 사라지지 않고, 더 낮은 곳으로 가라앉았다.') ] }
    ] },
    L('bendet', '결정은 자네의 몫이었고, 책임도 자네의 것이네. …잊지 말게. 다만 혼자 짊어지려고는 하지 말게.'),
    N('어느 쪽이든, 금서는 이제 도서관만의 문제가 아니다. 리델버그라는 공동체 전체가 흔들리기 시작했다.'),
    FX(() => { S.gold += 50; addJ('도서관의 결정', C().final === 'open' ? '금서의 실종과 위험성을 마을에 모두 공개했다.' : C().final === 'partial' ? '위험은 알렸지만 책의 내용은 감췄다.' : '공개하지 않고 도서관이 조용히 해결하기로 했다.'); toast('1장 완료 보상: <b>크로 +50</b>', 'item'); S.step = 15; renderAll(); showBanner('ch1'); })
  ],
  ch2Dream: [
    N('침대에 눕자 낡은 이불에서 오래된 책 냄새가 났다. 오늘 하루가 너무 길었다. 광장의 웅성거림도, 벤데트의 무거운 목소리도 아직 귓가에 남아 있다.'),
    N('…눈을 감으려던 순간이었다. 창밖 멀리서, 아주 작고 가는 목소리가 바람을 타고 흘러들어왔다.'),
    L('enoch', '…찾아줘. 잊힌 건, 다시 찾아야 해.'),
    L('player', '…누구지? 분명히 들었어. 에녹…? 아니, 더 먼 곳이야. 교회 쪽, 묘지길 너머.'),
    N('금서의 한기와는 다르다. 차갑지 않다. 오히려 쓸쓸하고, 누군가를 애타게 부르는 것처럼 서럽다.'),
    { ch:[
      { t:'소리를 따라 묘지길로 가 본다', fx:() => trust('enoch', 2, '부름에 응함'), then:[ L('player', '…가 보자. 이런 목소리를 모른 척할 순 없어.') ] },
      { t:'일단 숨을 고르고, 준비해서 가 본다', then:[ N('눈을 감았지만 목소리는 한참 동안 귓가에서 사라지지 않았다. 아무래도 오늘 밤 안에 가 봐야 할 것 같다.') ] }
    ] },
    FX(() => { S.step = 16; addJ('밤의 목소리', '침대에 누웠을 때 묘지 쪽에서 가느다란 목소리가 들려왔다. "찾아줘. 잊힌 건 다시 찾아야 해." 마을 지도의 묘지로 가 볼 수 있다.'); }),
    finish(1)
  ],
  graveWhisper: [
    N('묘지 입구. 안개가 발목까지 차올라 있다. 달빛 아래 비석들이 말없이 줄지어 서 있다.'),
    N('바람 소리 같던 것이, 가까워질수록 또렷한 말이 되어 간다.'),
    L('enoch', '…여기. …이쪽이야. 이름이, 이름이 안 보여.'),
    N('소리는 한 무덤 근처를 맴돌고 있다. 그런데 어디에도 사람의 모습은 없다.'),
    { ch:[
      { t:'"거기 누구 있니?" 하고 불러 본다', fx:() => trust('enoch', 2, '말을 걺'), then:[ N('대답은 없다. 대신 비석 사이에서 작은 종이 한 장이 바람도 없이 팔랑이며 굴러온다.') ] },
      { t:'말없이 주변을 살핀다', then:[ N('걸음을 멈추자 환청도 멈춘다. 이 묘지에는 분명 누군가 있다. 보이지 않을 뿐이다.') ] }
    ] },
    L('player', '…이 근처에 무언가 있어. 리본, 비석, 발자국. 아이의 흔적이 남아 있을 거야. 찾아보자.'),
    FX(() => { S.step = 17; C().g = {}; addJ('묘지의 환청', '밤의 묘지에서 "이름이 안 보여"라는 목소리가 들렸다. 소리는 한 무덤 근처를 맴돌았다. 아이의 흔적을 찾아야 한다.'); }),
    finish(1, 5)
  ],
  clueRibbon: [
    N('가장 낮은 무덤 위에 푸른 리본이 얹혀 있다. 오래된 천인데 이상하게도 이슬에 젖지 않았다.'),
    N('리본 끝에 아주 작게 글자가 수놓여 있다. 「E」.'),
    L('player', '누군가 일부러 이 자리에 둔 거야. 오랫동안, 매일 같은 곳에.'),
    FX(() => { addItem('ribbon'); clueDone('ribbon'); }),
    finish(1, 3)
  ],
  clueName: [
    N('비석 하나가 유난히 매끈하다. 이름이 새겨져 있었을 자리가 깎여 나갔다. 마치 누군가 일부러 지워 낸 것처럼.'),
    N('손끝으로 훑자 지워진 홈 안쪽에서 희미한 한기가 번진다. 금서의 한기다. 아주 약하지만.'),
    L('player', '…기록에서 이름을 지운 것처럼, 비석에서도 지웠어. 이 아이, 정말 잊힌 거구나.'),
    FX(() => { clueDone('name'); }),
    finish(1, 3)
  ],
  clueSteps: [
    N('흙길 위에 작은 발자국이 이어진다. 아이의 것이다. 그런데 발자국은 비석 앞에서 시작해 교회 담장 앞에서 끝난다. 돌아간 흔적이 없다.'),
    N('이슬이 맺힌 흙에서 이 발자국만 마르지 않았다. 오래전에 찍힌 것이 방금 찍힌 것처럼 선명하다.'),
    L('player', '이 발자국만 시간이 멈춘 것 같아.'),
    FX(() => { clueDone('steps'); }),
    finish(1, 3)
  ],
  enochGrave: [
    N('안개 속에서 푸른 리본을 맨 소년이 모습을 드러낸다. 처음부터 그곳에 서 있었던 것처럼.'),
    L('enoch', '…내 리본을 만졌지. 따뜻했어. 오랜만이야, 누가 그걸 들어 준 건.'),
    L('player', '…이게 네 거였구나. 미안해, 말도 없이 가져가서.'),
    L('enoch', '괜찮아. 돌려주지 않아도 돼. 그건 네가 가지고 있어야 해. …곧 필요해질 거야.'),
    { ch:[
      { t:'너는 누구니? 여기서 뭘 하고 있었어?', fx:() => trust('enoch', 3, '이름을 물음'), then:[
        L('enoch', '나는 에녹. …그 이름만은 아직 기억해. 나머지는 자꾸 흩어져.'),
        L('enoch', '이 묘지에서 계속 찾고 있었어. 내 이름이 적힌 책을. 아니, 내 이름을 지운 책을.') ] },
      { t:'아까 들린 목소리가 너였니?', fx:() => trust('enoch', 2), then:[
        L('enoch', '응. 너한테만 닿았을 거야. 책 냄새가 나는 사람한테만 닿거든.'),
        L('enoch', '무서웠지? 미안해. 그래도 누군가는 꼭 들어 줘야 했어.') ] }
    ] },
    L('enoch', '…이걸 받아. 내가 이 땅에서 주운 책장 한 조각이야. 누군가 찢어서 묻어 놓았어.'),
    N('소년이 내민 손바닥 위에 낡은 종이 조각이 놓여 있다. 가장자리가 검게 그을렸고, 낯선 문장이 맥박치듯 흐릿하게 떠올랐다 사라진다.'),
    FX(() => { addItem('fragment'); }),
    L('enoch', '그걸 해석할 사람한테 가져가. 책을 읽는 사람, 책이 말하는 걸 듣는 사람한테.'),
    L('player', '노엘이겠구나. 알았어, 날이 밝으면 바로 도서관에서 보여 줄게.'),
    N('소년은 고개를 끄덕이더니 안개 속으로 천천히 녹아들었다. 푸른 리본 한 가닥만 마지막까지 허공에서 흔들렸다.'),
    FX(() => { S.step = 19; addJ('에녹이 건넨 조각', '에녹은 이름이 지워진 소년이다. 묘지에 묻혀 있던 찢어진 책장 조각을 건네며 해석할 사람에게 가져가라고 했다.'); }),
    finish(1, 6)
  ],
  noelDecode: [
    L('noel', () => `어서 와요, ${S.name}! …어라, 밤을 지새운 얼굴이네요. 눈 밑이 어두워요.`),
    N('에녹이 건넨 찢어진 책장 조각을 책상 위에 펼친다.'),
    L('noel', '…이건. 잠깐만요. 이건 그냥 금서의 일부가 아니에요. 이 문장은 책이 아니라 "사람"을 묶는 문장이에요.'),
    L('noel', '이름을 지우는 결속문. 누군가의 이름을 책 속에 봉해서, 세상에서 지워 내는 의식이에요. 잊혀진 아이라는 말… 그 말 그대로였던 거예요.'),
    { ch:[
      { t:'그 아이를 되돌릴 방법이 있을까요?', fx:() => trust('noel', 3, '아이를 걱정함'), then:[
        L('noel', '방법은 있어요. 하지만 "누가, 왜 그 문장을 썼는가"를 먼저 알아야 해요. 쓴 사람의 흔적이 남아 있다면… 그건 이 도시 안에 있어요.') ] },
      { t:'그 문장을 쓴 사람이 마을에 있다는 뜻인가요?', fx:() => trust('noel', 2), then:[
        L('noel', '네. 이 조각이 묻혀 있던 곳이 묘지라면, 가까운 곳이에요. 교회 쪽부터 확인해 봐야 해요.') ] }
    ] },
    L('noel', '하그에게 연락해 둘게요. 교회 주변을 이미 순찰하고 있다고 했어요. 저는 이 문장을 조금 더 해독해 둘게요. …조심해요, 정말로.'),
    FX(() => { S.step = 20; addJ('결속문', '노엘의 해독: 찢어진 책장은 사람의 이름을 책 속에 봉해 세상에서 지우는 "결속문"이다. 쓴 사람의 흔적이 교회 쪽에 있을지 모른다. 하그가 교회 주변에서 기다린다.'); }),
    finish(1)
  ],
  hagChurch: [
    N('교회 앞 광장. 늦은 시간에도 창마다 불빛이 흔들린다. 계단 옆 그늘에서 익숙한 실루엣이 손을 든다.'),
    L('hag', '왔군. 노엘한테 연락 받았어. …이쪽이야, 목소리 낮춰.'),
    L('hag', '요 며칠 교회 담장 주변에서 이상한 게 눈에 띄어. 순찰 돌 때마다 같은 자리에 촛농이 떨어져 있고, 흙이 다져져 있고. 사람이 오래 서 있던 자리야.'),
    { ch:[
      { t:'교회 사람들이 수상한가요?', fx:() => trust('hag', 2), then:[
        L('hag', '쉽게 말하지 마. 이 도시에서 교회를 의심한다는 건 목을 내놓는 거나 마찬가지니까. …다만 내 눈은 못 속여.') ] },
      { t:'제가 문틈 쪽을 확인해 볼게요', fx:() => trust('hag', 3, '적극적'), then:[
        L('hag', '그래, 그게 좋겠어. 난 망을 보고 있을 테니까.') ] }
    ] },
    L('hag', '정문 옆 석벽 쪽을 살펴봐. 금서가 반응하면 자네 쪽이 먼저 알 거야.'),
    FX(() => { S.step = 21; addJ('교회 앞의 하그', '하그가 교회 담장 주변에서 사람이 오래 서 있던 흔적을 보았다. 정문 옆 석벽을 살펴보기로 했다.'); }),
    finish(1)
  ],
  churchScan: [
    N('교회 정문 옆 돌벽 틈새. 손을 가까이 가져가자 낯익은 한기가 손끝을 스친다.'),
    N('벽 위에 작은 문양이 긁혀 있다. 원 안을 세로로 꿰뚫는 선, 그리고 끊어진 고리. 성물에서는 본 적 없는 모양이다.'),
    L('hag', '…이건 처음 보는 문양이군. 내 순찰 일지에는 이런 게 없어. 누가 새로 판 거야.'),
    L('player', '금서의 반응이 이 문양에서 나와요. 일부러 새긴 거예요.'),
    L('hag', '일부러라… 밤엔 문이 잠겨 있을 텐데. 침입자가 낮에 신도처럼 섞여 들어왔다는 얘기가 되겠군.'),
    FX(() => { S.step = 22; addJ('침입자의 문양', '교회 정문 옆 석벽에 원을 꿰뚫는 선과 끊어진 고리 모양의 문양이 새겨져 있다. 금서의 한기가 이 문양에서 번졌다.'); }),
    finish(1, 6)
  ],
  graveScan: [
    N('교회 담장 바로 아래, 비석 뒤편의 흙이 파헤쳐져 있다. 최근 것이다. 흙 위에 같은 문양을 새긴 금속 자국이 남아 있다.'),
    N('누군가 이곳에서 무언가를 묻었거나 꺼냈다.'),
    L('player', '…에녹이 건넨 책장 조각도 여기서 나왔을 거야. 이곳이 침입자가 오간 길이야.'),
    N('흙 근처에 가느다란 푸른 실이 달빛에 비친다. 에녹의 리본과 같은 실이다.'),
    L('player', '밤에 에녹을 다시 만나 봐야겠어. 이 문양을 알고 있을지도 몰라.'),
    FX(() => { S.step = 23; addJ('파헤쳐진 흙', '교회 담장 아래 묘지의 흙이 최근 파헤쳐졌다. 침입자의 문양이 찍힌 금속 자국과 에녹의 리본과 같은 푸른 실이 남아 있다.'); }),
    finish(1, 6)
  ],
  enochTruth: [
    L('enoch', '…찾았구나. 이제 보여. 너한테도, 내가 누구인지.'),
    N('소년의 윤곽이 달빛 속에서 한 번 흔들린다. 안개가 아니라 빛으로 만들어진 것처럼.'),
    L('enoch', '나는 사람이 아니야. 사람이었던 기억의 조각이야. 이름이 지워지면서 몸은 사라졌는데, 기억만 이 땅에 남았어.'),
    L('player', '…기억의 잔재. 그래서 밤에만, 책 냄새가 나는 사람에게만 닿았던 거구나.'),
    L('enoch', '응. 내 이름을 지운 사람은 이 교회 안으로 드나들어. 이 문양을 가진 사람들이야. 스스로를… 뭐라고 불렀더라. 이름을 버린 사람들이라고.'),
    N('소년이 파헤쳐진 흙의 한구석을 가리킨다. 손바닥만 한 금속 인장이 묻혀 있다.'),
    FX(() => { addItem('seal'); addItem('torn'); }),
    { ch:[
      { t:'…너를 꼭 되돌려 줄게', fx:() => trust('enoch', 4, '약속'), then:[ L('enoch', '…약속하지 않아도 돼. 그냥 기억해 줘. 기억해 주는 것만으로도 오늘 밤은 덜 무서워.') ] },
      { t:'이 인장, 네가 직접 가져가지 못했구나', fx:() => trust('enoch', 2), then:[ L('enoch', '응. 나는 이 땅 밖으로는 못 나가. 너만 가지고 갈 수 있어.') ] }
    ] },
    N('인장은 손에 쥐자 은은하게 따뜻했다. 함께 묻혀 있던 찢어진 종이에는 같은 문양의 낙인이 찍혀 있다.'),
    L('enoch', '교회 안쪽에서 찾아봐. 이 인장의 주인은 거기 있어.'),
    FX(() => { S.step = 24; addJ('에녹의 정체', '에녹은 이름이 지워지며 몸을 잃고 기억만 남은 존재다. 침입자는 이단자("이름을 버린 사람들")이며, 이 인장의 주인은 교회 안을 드나든다.'); }),
    finish(1, 6)
  ],
  noelRinChurch: [
    N('예배당. 촛불이 늘어선 긴 복도 끝에서 낮은 기도 소리가 울린다. 신도석 한쪽에서 노엘과 린이 손짓한다.'),
    L('rin', '선배! 여기예요, 여기! …다행이다, 무사하시네요. 노엘 님이 선배가 밤에 묘지에 계셨다고 해서 저 얼마나 놀랐는지 몰라요.'),
    L('noel', () => `린, 목소리는 낮추고요. …어서 와요, ${S.name}. 인장은 가져왔나요?`),
    N('손바닥 위에 이단자 인장을 올려 보인다. 린이 숨을 삼킨다.'),
    L('rin', '…이거, 오늘 아침에 본 문양이랑 똑같아요! 열람 신청서 모서리에 번져 있던 그 얼룩이요!'),
    L('noel', '…역시. 금서 신청서, 지워진 열람 기록, 그리고 묘지의 결속문. 전부 같은 손이 쓴 거예요. 이 문양을 쓰는 이들이.'),
    { ch:[
      { t:'교회 안에 이단자가 있다는 건가요?', fx:() => trust('rin', 1), then:[
        L('noel', '"안에 있다"기보다 "드나들고 있다"에 가까워요. 낮에 신도처럼 섞여서요.'),
        L('rin', '그럼 지금 이 안에도…?') ] },
      { t:'증거를 더 모아야 해요. 서두르지 말아요', fx:() => trust('noel', 2), then:[
        L('noel', '맞아요. 섣불리 알리면 도망쳐요. 조용히, 하지만 확실하게요.') ] }
    ] },
    L('noel', '제단 쪽을 같이 확인해 봐요. 이 문양이 가장 가까이 남은 자리가 있을 거예요.'),
    FX(() => { S.step = 25; addJ('예배당에서의 합류', '노엘과 린과 함께 교회 예배당에서 이단자 인장의 문양이 열람 신청서의 얼룩과 같다는 것을 확인했다. 제단 쪽에서 문양의 흔적을 찾아보기로 했다.'); }),
    finish(1)
  ],
  altarTrace: [
    N('제단으로 이어지는 계단 아래. 석재 이음새를 따라 같은 문양이 가늘게 새겨져 있다. 아주 오래전에 새긴 것 같은데, 주변의 먼지는 이상하리만큼 깨끗하다.'),
    L('noel', '…손길이 계속 닿고 있어요. 정기적으로 닦은 거예요. 이 자리를.'),
    L('rin', '누가 매주 여기를 다녀갔다는 거예요? 그럼 밤마다 제가 들었던 발소리가…'),
    L('noel', '린, 그 얘기는 나중에 자세히 들려줘요. 지금은 이단자들이 접선하는 곳을 찾아야 해요. 이 문양이 가리키는 방향은…'),
    N('문양의 끊어진 고리가 향한 쪽은 교회 뒤편, 묘지 너머다.'),
    L('noel', '묘지 뒤쪽 폐가. 이 사람들이 그곳에서 만나고 있을지도 몰라요.'),
    L('player', '…이번 일은 도서관 안에만 있지 않아. 교회와 묘지, 마을 전체가 이어져 있어.'),
    FX(() => { addJ('제단 아래의 문양', '예배당 제단 아래에 정기적으로 닦인 이단자 문양이 있었다. 고리가 향한 쪽은 묘지 너머 폐가다.'); S.step = 26; showBanner('ch2'); }),
    finish(1, 8)
  ],
  noelNoSeal: [
    L('noel', '…인장은 어디 있죠? 이게 없으면 폐가 쪽 계획을 시작할 수 없어요. 인장을 다시 찾아 주세요.'),
    N('인장은 가방 안에서 찾을 수 없다. 묘지에서 에녹과 마주쳤던 자리를 다시 살펴봐야 할 것 같다.')
  ],
  noelPlan: [
    L('noel', '돌아왔군요. 인장은 가지고 있죠? …좋아요. 이게 없으면 폐가 안으로 들어갈 수 없어요.'),
    N('노엘이 인장의 문양을 종이에 옮겨 그린다. 끊어진 고리의 방향을 따라 손가락이 지도 위를 훑는다.'),
    L('noel', '묘지 뒤편의 폐가. 이 문양 계열의 의식에서 "접선 장소"는 언제나 죽은 이가 묻힌 땅과 사람이 떠난 집 사이에 있어요. 정확히 맞아떨어져요.'),
    { ch:[
      { t:'제가 먼저 가 볼게요. 노엘 님은 해석을 이어 주세요', fx:() => trust('noel', 2), then:[
        L('noel', '…알겠어요. 대신 무리는 하지 마세요. 인장이 있으면 그들이 처음 보는 사람이어도 쉽게 의심하지 않을 거예요. 그게 우리의 유일한 이점이에요.') ] },
      { t:'위험해 보여요. 하그와 함께 갈게요', fx:() => trust('hag', 2), then:[
        L('noel', '현명해요. 하그에게는 제가 따로 말해 둘게요.') ] }
    ] },
    FX(() => { S.step = 27; addJ('접선 장소의 추정', '노엘의 추정: 이단자들의 접선 장소는 묘지와 버려진 집 사이, 곧 묘지 뒤편의 폐가다.'); }),
    finish(1)
  ],
  ruinSearch: [
    N('묘지 뒤편, 판자로 창을 덧댄 폐가. 문을 밀자 먼지 냄새와 오래된 촛농 냄새가 뒤섞여 밀려온다.'),
    N('바닥에는 분필로 그린 원이 반쯤 지워진 채 남아 있다. 원 한가운데에 인장과 같은 문양이 있다.'),
    L('player', '…여기가 접선 장소야. 의식을 하고, 사람을 만나던 자리.'),
    N('원 가장자리에 부러진 의식 도구 조각이 놓여 있다. 끝이 검게 그을렸다.'),
    FX(() => { addItem('ritual'); S.step = 28; addJ('폐가의 의식 흔적', '묘지 뒤 폐가 바닥에 반쯤 지워진 의식의 원과 부러진 의식 도구 조각이 남아 있었다. 누군가 최근까지 이곳을 썼다.'); }),
    finish(1, 8)
  ],
  ruinWatch: [
    N('그때 폐가 뒤편 판자벽이 삐걱거린다. 어둠 속에서 하그가 모습을 드러낸다.'),
    L('hag', '…혼자 오지 말라고 했잖아. 뭐, 어차피 올 줄 알았지만.'),
    L('hag', '잘 왔어. 마침 보여 줄 게 있었거든. 사흘 전부터 이 폐가를 망 보고 있었어. 쥐새끼 같은 놈들이 같은 시간대에 드나들더군.'),
    N('하그가 낡은 수첩을 펼친다. 시간과 방향이 짧게 적혀 있다. 모서리에는 교회 서기의 것으로 보이는 필체가 섞여 있다.'),
    { ch:[
      { t:'교회 서기의 필체…? 교회 사람이 연루된 건가요?', then:[
        L('hag', '…그럴 수도 있지. 하지만 증거 없이 입에 올리면 우리 쪽이 먼저 목이 잘려. 일단 시간표부터 정리하자고.') ] },
      { t:'접촉 시간대를 도서관의 단서와 대조해 보죠', fx:() => trust('hag', 3, '신중함'), then:[
        L('hag', '똑똑하군. 그래서 자네를 부른 거야.') ] }
    ] },
    L('hag', '이건 자네가 가져가. 노엘한테 보여 줘. 접선 시간표가 서로 교차하는 날이 있어. 그날이 놈들의 다음 움직임이야.'),
    FX(() => { addItem('watchmemo'); S.step = 29; addJ('교차 접선 시간표', '하그가 폐가를 망보며 적은 접선 시간표를 건넸다. 시간표가 교차하는 날이 이단자들의 다음 움직임이다. 노엘에게 보여 주어야 한다.'); }),
    finish(1)
  ],
  noelBait: [
    L('noel', '시간표 봤어요. …이런, 사흘 뒤 같은 시각에 두 접선이 겹쳐요. 한쪽은 폐가, 다른 한쪽은 이곳. 도서관 안이에요.'),
    N('노엘이 책상 위 해석 노트를 덮고 목소리를 낮춘다.'),
    L('noel', '제안이 있어요. 이단자들이 진짜로 노리는 건 「혼의 진혼곡」의 나머지 문장이에요. 그러니 미끼를 놓는 거예요. 제 연구실에 해독 중인 문서를 일부러 눈에 띄게 펼쳐 두는 거죠.'),
    L('noel', '누군가 그걸 가져가려 들면 그 손이 누구 것인지 알 수 있어요. 위험하지만… 저는 이 방법밖에 모르겠어요.'),
    { ch:[
      { t:'제가 같이 지켜볼게요', fx:() => trust('noel', 3, '함께함'), then:[
        L('noel', '고마워요. 혼자였다면 못 했을 거예요. …솔직히 말하면, 조금 떨려요.') ] },
      { t:'위험해요. 다른 방법을 더 생각해 봐요', fx:() => trust('noel', 1), then:[
        L('noel', '알아요. 하지만 시간이 없어요. 그래도 그렇게 말해 줘서 마음이 놓여요.') ] }
    ] },
    L('noel', '연구실 문은 열어 둘게요. 안쪽에 문장을 배열해 둔 게 있으니 확인해 줄래요?'),
    FX(() => { S.step = 30; addJ('미끼 계획', '노엘의 제안: 연구실에 해독 중인 문서를 일부러 펼쳐 두고, 그것을 노리는 손을 확인한다. 연구실 안의 문장 배열을 먼저 살펴보기로 했다.'); }),
    finish(1)
  ],
  labEntry: [
    N('노엘의 연구실. 책상 위에 찢어진 종이 조각들이 질서 정연하게 배열되어 있다. 에녹이 건넨 조각, 폐가의 도구 조각, 열람 신청서의 번진 문장.'),
    N('조각들을 맞추자 문장이 한 줄이 된다. 그 순서는 어디서 본 적이 있다.'),
    L('player', '…이 문장 배열, 「혼의 진혼곡」의 서문과 똑같아. 전부 한 권의 책에서 찢겨 나온 거야.'),
    L('noel', '네, 맞아요. 그리고 이제 알아요. 사라진 금서는 도둑맞은 게 아니에요. 스스로 문장을 흩어 놓았어요. 몇몇 이단자가 그 문장을 한 장씩 모으고 있고요.'),
    N('책상 위에 노엘이 작성한 해독본이 놓여 있다. 마지막 장에 이름 하나가 비어 있다.'),
    FX(() => { addItem('decoded'); S.step = 31; addJ('흩어진 문장', '에녹의 조각, 폐가의 도구, 열람 신청서의 문장이 모두 「혼의 진혼곡」의 서문과 맞는다. 책은 스스로 문장을 흩어 놓았고, 이단자들이 그것을 모으고 있다. 해독본 마지막 장에는 이름이 비어 있다.'); }),
    finish(1, 10)
  ],
  irelFinal: [
    L('irel', '…결국 여기까지 왔네. 노엘한테 얘기 들었어. 인장, 해독본, 시간표. 한 번에 다 가져왔더군.'),
    N('이렐이 해독본의 마지막 장을 오래 들여다본다. 평소와 달리 말이 없다.'),
    L('irel', '…이 문양. 어릴 때 교회 지하에서 본 적이 있어. 지워졌다고 믿었는데. …내 착각이었네.'),
    { ch:[
      { t:'이렐 님, 괜찮으세요?', fx:() => trust('irel', 3, '걱정'), then:[
        L('irel', '괜찮냐고? …질문이 많아졌네, 너. 괜찮아. 다만 오늘은 조금 불편한 하루일 뿐이야.') ] },
      { t:'이 일, 봉인 경계 쪽에도 알려야 하지 않을까요?', fx:() => trust('irel', 2), then:[
        L('irel', '봉인 경계는 내가 책임져. 넌 네 일에 집중해. …고마워, 챙겨 줘서.') ] }
    ] },
    L('irel', '다음은 도서관 밖이야. 마을 사람들이 흔들리기 시작할 거야. 이 일이 광장까지 번지기 전에 우리가 먼저 움직여야 해.'),
    FX(() => { addJ('이렐에게 보고', '인장과 해독본, 시간표를 이렐에게 보고했다. 이렐도 이 문양을 어릴 때 교회 지하에서 본 적이 있다고 했다. 다음은 도서관 밖, 마을이다.'); S.step = 32; showBanner('ch3'); }),
    finish(1)
  ],
  bed: [
    N('낡았지만 포근한 침대. 오래된 책 냄새가 은은하게 밴 이불이 개켜져 있다.'),
    { ch:[
      { t:'푹 잔다 (아침까지)', if:() => !isDay(), then:[ FX(() => startSleep({ mp:9, until:'dawn', label:'침대에 누워 잠이 들었다' })) ] },
      { t:'낮잠을 잔다 (4칸)', if:() => isDay(), then:[ FX(() => startSleep({ mp:9, until:4, label:'가볍게 낮잠이 들었다' })) ] },
      { t:'저녁까지 쉰다 (밤이 될 때까지)', if:() => isDay(), then:[ FX(() => startSleep({ mp:7, until:'dusk', label:'눈을 붙이고 저녁을 기다린다' })) ] },
      { t:'그만둔다', then:[] }
    ] }
  ],
  innRoom: [
    N('카운터의 여관 주인이 열쇠를 흔들어 보인다. "손님, 방 필요하세요? 푹 쉬실 수 있게 이불도 새로 갈아 놨어요."'),
    { ch:[
      { t:'방을 빌려 잠을 잔다 (20크로 · 아침까지)', if:() => !isDay() && S.gold >= 20, fx:() => { S.gold -= 20; renderAll(); }, then:[ FX(() => startSleep({ mp:12, until:'dawn', label:'여관 객실에서 잠이 들었다', breakfast:true })) ] },
      { t:'낮잠을 잔다 (12크로 · 4칸)', if:() => isDay() && S.gold >= 12, fx:() => { S.gold -= 12; renderAll(); }, then:[ FX(() => startSleep({ mp:12, until:4, label:'객실에서 잠깐 눈을 붙였다' })) ] },
      { t:'다음에 할게요', then:[] }
    ] }
  ],
  well: [
    N('이끼 낀 돌로 두른 중앙 우물. 두레박을 내리자 서늘한 물이 찰랑이며 올라온다.'),
    { ch:[
      { t:'그 자리에서 한 모금 마신다', then:[ FX(() => { S.mp = Math.min(100, S.mp + 4); toast('시원한 물을 마셨다 · 기력 <b>+4</b>', 'good'); advance(1); }) ] },
      { t:'물병에 담아 간다 (생수 1개)', then:[ FX(() => wellDraw()) ] },
      { t:'그만둔다', then:[] }
    ] }
  ],
  enoch: [
    N('밤의 로비. 서가 사이에서 푸른 리본을 맨 소년이 이쪽을 보고 서 있다.'),
    L('enoch', '…잊힌 건 다시 찾아야 해.'),
    L('enoch', '너한테서 책 냄새가 나. 오래된, 아주 오래된 책.'),
    { ch:[
      { t:'너는… 누구니?', fx:() => trust('enoch', 2), then:[ L('enoch', '이름은… 에녹이라고 부르는 것 같아. 누가 그렇게 불렀는지는 기억 안 나.') ] },
      { t:'여긴 위험할 수 있어. 돌아가는 게 좋겠어', then:[ L('enoch', '…위험한 건, 돌아가는 쪽이야.') ] }
    ] },
    N('소년은 서가 사이로 걸어 들어가더니, 다음 순간 보이지 않았다.'),
    FX(() => { S.seen.enoch = true; addJ('밤의 소년', '밤의 로비에 나타난 푸른 리본의 소년 에녹. 잊힌 것을 찾아야 한다고 말했다. 하그에게는 보이지 않는 듯하다.'); }),
    finish(1)
  ],
  mari: [
    L('mari', '어서 오세요, 사서님! 뭐든 물물교환…이라고 하고 싶지만, 오늘은 크로도 환영이에요! 후훗.'),
    L('mari', '노라네 약초가 막 들어왔어요! 기력 떨어질 땐 이게 최고라니까요. 구경하다 필요하면 B 키로 언제든 거래 창을 열어요, 알았죠?'),
    { ch:[ { t:'거래 창을 열어 구경한다', then:[ FX(() => openShop()) ] }, { t:'지금은 괜찮아요', then:[ L('mari', '네~ 필요할 때 B 키나 저한테 말 걸어 줘요!') ] } ] },
    finish(1)
  ],
  jack: [
    L('jack', '야, 사서 양반. 밤에 웬일이야. 한잔하겠나? 진실은 술잔 밑에 숨어 있지.'),
    { ch:[
      { t:'술을 주문할게요', then:[ FX(() => openDrink()) ] },
      { t:'정보를 사고 싶어요', then:[ FX(() => run(infoBeats())) ] },
      { t:'다음에 올게요', then:[ L('jack', '허허, 다음에 또 오슈, 사서 양반.') ] }
    ] }
  ],
  square: [
    N('광장은 평소와 다름없어 보인다. 하지만 사람들의 목소리가 평소보다 낮다.'),
    N('분수대 곁에서 아낙네들이 속삭인다. "도서관에 무슨 일이 있다더라…" 소문은 아직 막 번지기 시작한 참이다.'),
      finish(1)
  ]
};

/* ---- 여관 시스템: 일감 · 소문 · 주사위 내기 ---- */
const INN_JOBS = {
  dish:  { n:'식기 설거지', mp:6,  ticks:2, gold:10, labor:2, ic:'water', hint:'쌓인 그릇을 닦는다' },
  wood:  { n:'장작·물 나르기', mp:10, ticks:3, gold:16, labor:3, ic:'flame', hint:'장작과 물동이를 부엌으로 나른다' },
  serve: { n:'손님 응대', mp:6,  ticks:2, gold:12, labor:2, ic:'soup', hint:'손님 요청에 맞는 메뉴를 내간다' },
  tidy:  { n:'객실 정리', mp:8,  ticks:2, gold:14, labor:2, ic:'pillow', hint:'흩어진 객실 물건을 제자리에 놓는다' },
  pour:  { n:'술 따르기', mp:9,  ticks:3, gold:19, labor:3, ic:'beer', hint:'잔마다 알맞게 따른다' },
  cook:  { n:'요리 보조', mp:10, ticks:3, gold:23, labor:3, ic:'pan', hint:'주문서 순서대로 재료를 담는다' }
};
const innDay = k => { const o = S.inn = (S.inn && S.inn.day === S.day) ? S.inn : { day:S.day, work:0, rumor:false, dice:0 }; return o; };
const JGR = { S:{ m:1.15, t:'S · 완벽' }, A:{ m:1.08, t:'A · 좋음' }, B:{ m:1, t:'B · 무난' } };
function innWork(id){
  const j = INN_JOBS[id], o = innDay();
  if (!isDay()) { toast('여관 일감은 낮에만 있다', 'bad'); return; }
  if (o.work >= 2) { toast('오늘 일감은 모두 끝났다. 내일 다시 오자', 'bad'); return; }
  if (S.mp < j.mp) { toast('기력이 부족하다. 쉬거나 먹을 것으로 채우자', 'bad'); return; }
  startInnGame(id, g => {
    const q = innDay(); q.work++; useMP(j.mp); const gold = Math.round(j.gold * JGR[g].m); S.gold += gold; reward({ labor:j.labor });
    toast(`${j.n} ${JGR[g].t} · 크로 <b>+${gold}</b> · 노동 포인트 +${j.labor}`, 'item'); advance(j.ticks); renderAll(); });
}
/* ---- 여관 일감 미니게임: 설거지(문지르기) · 장작/물 나르기(타이밍) ---- */
let jobTok = 0;
const jobAlive = tok => tok === jobTok && !$('#ovJob').classList.contains('hidden');
function jobEnd(tok, grade, onDone){
  $('#jobMsg').innerHTML = `<b class="jg ${grade}">${JGR[grade].t}</b>`;
  setTimeout(() => { if (!jobAlive(tok)) return; showOv(null); onDone(grade); }, 1000);
}
function startInnGame(id, onDone){
  const tok = ++jobTok; $('#jobStage').innerHTML = ''; $('#jobMsg').textContent = ''; showOv('#ovJob');
  $('#jobBox').style.width = id === 'well' ? '360px' : id === 'dish' ? '440px' : id === 'pour' ? '440px' : id === 'cook' ? '500px' : '540px';
  if (id === 'dish') jobDish(tok, onDone); else if (id === 'well') jobWell(tok, onDone); else if (id === 'serve') jobServe(tok, onDone); else if (id === 'tidy') jobTidy(tok, onDone); else if (id === 'pour') jobPour(tok, onDone); else if (id === 'cook') jobCook(tok, onDone); else jobWood(tok, onDone);
}
function jobDish(tok, onDone){
  $('#jobTitle').textContent = '식기 설거지'; $('#jobInfo').textContent = '마우스를 누른 채 얼룩 위를 문질러 접시를 닦으세요.';
  const st = $('#jobStage'); st.innerHTML = '<div id="jPlate"></div>'; const plate = $('#jPlate'), TOT = 5, t0 = performance.now();
  let cur = 0, stains = [], down = false, last = null, lock = false;
  const label = () => { $('#jobMsg').textContent = `접시 ${Math.min(TOT, cur + 1)} / ${TOT}`; };
  const fresh = () => {
    plate.innerHTML = ''; stains = []; lock = false; label();
    const n = 4 + (cur > 2 ? 1 : 0);
    for (let i = 0; i < n; i++) {
      let x, y, ok; do { const a = Math.random() * 6.283, r = 20 + Math.random() * 62; x = 110 + Math.cos(a) * r; y = 110 + Math.sin(a) * r; ok = stains.every(q => Math.hypot(q.x - x, q.y - y) > 40); } while (!ok);
      const e = el('div', 'jStain'); e.style.left = x + 'px'; e.style.top = y + 'px'; plate.appendChild(e); stains.push({ x, y, hp:100, e });
    }
  };
  const loc = ev => { const r = plate.getBoundingClientRect(), k = r.width / 220; return { x:(ev.clientX - r.left) / k, y:(ev.clientY - r.top) / k }; };
  plate.onpointerdown = ev => { down = true; last = loc(ev); try { plate.setPointerCapture(ev.pointerId); } catch (e) {} };
  plate.onpointerup = plate.onpointercancel = () => { down = false; };
  plate.onpointermove = ev => {
    if (!down || lock || !jobAlive(tok)) return;
    const p = loc(ev), d = Math.hypot(p.x - last.x, p.y - last.y); last = p; if (d < .5) return;
    const f = el('i', 'jFoam'); f.style.left = p.x + 'px'; f.style.top = p.y + 'px'; plate.appendChild(f); setTimeout(() => f.remove(), 450);
    stains.forEach(q => { if (q.hp > 0 && Math.hypot(q.x - p.x, q.y - p.y) < 38) { q.hp -= d * .9; q.e.style.opacity = Math.max(0, q.hp / 100); if (q.hp <= 0) q.e.style.display = 'none'; } });
    if (stains.every(q => q.hp <= 0)) {
      lock = true; cur++; plate.classList.add('shine'); setTimeout(() => plate.classList.remove('shine'), 500);
      if (cur >= TOT) { const sec = (performance.now() - t0) / 1000; jobEnd(tok, sec <= 18 ? 'S' : sec <= 30 ? 'A' : 'B', onDone); }
      else setTimeout(() => { if (jobAlive(tok)) fresh(); }, 520);
    }
  };
  fresh();
}
function jobWood(tok, onDone){
  $('#jobTitle').textContent = '장작 · 물 나르기'; $('#jobInfo').textContent = '표시가 초록 칸에 있을 때 누르세요. (스페이스도 됩니다) 놓치면 짐을 흘려 다시 해야 합니다.';
  const loads = [['pine', '장작'], ['pine', '장작'], ['pine', '장작'], ['potion_blue', '물동이'], ['potion_blue', '물동이']];
  const st = $('#jobStage'); st.innerHTML = '<div id="jLoad"></div><div id="jBar"><div id="jZone"></div><div id="jCur"></div></div><button class="hb" id="jBtn">나르기!</button>';
  let cur = 0, miss = 0, pos = 0, zx = 0, zw = 0, alive = true; const t0 = performance.now(); let ts = t0, dir = 1, speed = 0;
  const setRound = () => {
    $('#jLoad').innerHTML = `${ic(loads[cur][0])}<div>${loads[cur][1]} ${cur + 1} / ${loads.length}</div>`;
    zw = Math.max(.13, .27 - cur * .028); zx = .12 + Math.random() * (.76 - zw); speed = .62 + cur * .12 + Math.random() * .07; $('#jZone').style.left = (zx * 100) + '%'; $('#jZone').style.width = (zw * 100) + '%';
    $('#jobMsg').textContent = miss ? `흘린 횟수 ${miss}` : '';
  };
  const loop = now => { if (!alive || !jobAlive(tok)) { alive = false; document.removeEventListener('keydown', key, true); return; }
    const dt = (now - ts) / 1000; ts = now; pos += dir * speed * dt; if (pos >= 1) { pos = 1; dir = -1; } if (pos <= 0) { pos = 0; dir = 1; } $('#jCur').style.left = (pos * 100) + '%'; requestAnimationFrame(loop); };
  const press = () => { if (!alive || !jobAlive(tok)) return;
    if (pos >= zx && pos <= zx + zw) { cur++; if (cur >= loads.length) { alive = false; document.removeEventListener('keydown', key, true); jobEnd(tok, miss === 0 ? 'S' : miss <= 2 ? 'A' : 'B', onDone); return; } setRound(); }
    else { miss++; $('#jobMsg').textContent = (pos < zx ? '조금 일렀어요! ' : '조금 늦었어요! ') + `흘린 횟수 ${miss}`; $('#jLoad').classList.remove('shake'); void $('#jLoad').offsetWidth; $('#jLoad').classList.add('shake'); } };
  const key = e => { if (e.code === 'Space' || e.code === 'Enter') { e.preventDefault(); e.stopPropagation(); press(); } };
  document.addEventListener('keydown', key, true); $('#jBtn').onclick = press; setRound(); requestAnimationFrame(t => { ts = t; loop(t); });
}
function jobCook(tok, onDone){
  $('#jobTitle').textContent = '요리 보조'; $('#jobInfo').textContent = '주문서의 재료 순서를 기억했다가, 같은 순서로 접시에 담으세요.';
  const POOL = ['egg', 'milk', 'cheese', 'bread', 'herb', 'paprika', 'mushroom', 'chili'], NM = { egg:'달걀', milk:'우유', cheese:'치즈', bread:'빵', herb:'약초', paprika:'파프리카', mushroom:'버섯', chili:'고추' };
  const st = $('#jobStage'); st.innerHTML = '<div id="jkSeq"></div><div id="jkPick"></div>';
  const seqBox = $('#jkSeq'), pick = $('#jkPick'), LENS = [3, 4, 5]; let round = 0, miss = 0, seq = [], pos = 0, accept = false;
  POOL.forEach(k => { const b = el('button', 'jkI', `${ic(k)}<span>${NM[k]}</span>`); b.dataset.k = k; b.onclick = () => choose(k, b); pick.appendChild(b); });
  const slots = (show, n) => { seqBox.innerHTML = seq.map((k, i) => `<div class="jkS${show || i < n ? ' on' : ''}"><i>${i + 1}</i>${show || i < n ? ic(k) : '?'}</div>`).join(''); };
  const reveal = ms => { accept = false; pos = 0; slots(true, 0); $('#jobMsg').textContent = `주문 ${round + 1} / ${LENS.length} · 순서를 기억하세요`; pick.classList.add('lock');
    setTimeout(() => { if (!jobAlive(tok)) return; slots(false, 0); accept = true; pick.classList.remove('lock'); $('#jobMsg').textContent = miss ? `접시에 담으세요 · 틀린 횟수 ${miss}` : '접시에 담으세요'; }, ms); };
  const next = () => { seq = POOL.slice().sort(() => Math.random() - .5).slice(0, LENS[round]); reveal(1300 + seq.length * 450); };
  const choose = (k, b) => { if (!accept || !jobAlive(tok)) return;
    if (k === seq[pos]) { pos++; slots(false, pos);
      if (pos >= seq.length) { accept = false; round++; if (round >= LENS.length) { jobEnd(tok, miss === 0 ? 'S' : miss <= 2 ? 'A' : 'B', onDone); return; } $('#jobMsg').textContent = '좋아요! 다음 주문이에요'; setTimeout(() => { if (jobAlive(tok)) next(); }, 800); } }
    else { miss++; accept = false; b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); $('#jobMsg').textContent = `순서가 달라요! 다시 보여 드릴게요 · 틀린 횟수 ${miss}`; setTimeout(() => { if (jobAlive(tok)) reveal(1000 + seq.length * 300); }, 700); } };
  next();
}
function jobPour(tok, onDone){
  $('#jobTitle').textContent = '술 따르기'; $('#jobInfo').textContent = '버튼(또는 스페이스)을 누르는 동안 따라집니다. 선에 맞춰 떼세요. 넘치면 안 돼요.';
  const st = $('#jobStage'); st.innerHTML = '<div id="jpRow"></div><button class="hb" id="jBtn">누르고 있기</button>';
  const row = $('#jpRow'), N = 3, tg = [], gl = []; let cur = 0, fill = 0, pouring = false, err = 0, alive = true, busy = false, ts = performance.now();
  for (let i = 0; i < N; i++) { tg.push(.62 + Math.random() * .2); const g = el('div', 'jpG' + (i ? ' wait' : ''), `<div class="jpF"></div><div class="jpT" style="bottom:${tg[i] * 100}%"></div>`); row.appendChild(g); gl.push(g); }
  const msg = t => { $('#jobMsg').textContent = t; };
  const cleanup = () => { alive = false; document.removeEventListener('keydown', kd, true); document.removeEventListener('keyup', ku, true); };
  const stop = () => { if (!pouring) return; pouring = false; busy = true; const d = Math.abs(fill - tg[cur]); err += d;
    msg(d < .05 ? '딱 좋아요!' : fill < tg[cur] ? '조금 모자라요' : '조금 많아요'); gl[cur].classList.add('done'); cur++;
    setTimeout(() => { if (!alive || !jobAlive(tok)) return; if (cur >= N) { cleanup(); jobEnd(tok, err <= .12 ? 'S' : err <= .3 ? 'A' : 'B', onDone); return; } fill = 0; busy = false; gl[cur].classList.remove('wait'); msg(`${cur + 1} / ${N}번째 잔`); }, 850); };
  const start = () => { if (!alive || busy || pouring || !jobAlive(tok)) return; pouring = true; };
  const kd = e => { if (e.code === 'Space' || e.code === 'Enter') { e.preventDefault(); e.stopPropagation(); if (!e.repeat) start(); } };
  const ku = e => { if (e.code === 'Space' || e.code === 'Enter') { e.preventDefault(); e.stopPropagation(); stop(); } };
  document.addEventListener('keydown', kd, true); document.addEventListener('keyup', ku, true);
  const b = $('#jBtn'); b.onpointerdown = ev => { ev.preventDefault(); start(); }; b.onpointerup = b.onpointerleave = b.onpointercancel = () => stop();
  const loop = now => { if (!alive || !jobAlive(tok)) { cleanup(); return; } const dt = Math.min(.05, (now - ts) / 1000); ts = now;
    if (pouring && cur < N) { fill += (.4 + cur * .08) * dt;
      if (fill >= 1) { fill = 1; err += .35; pouring = false; busy = true; msg('넘쳤어요!'); gl[cur].classList.add('done', 'over'); cur++;
        setTimeout(() => { if (!alive || !jobAlive(tok)) return; if (cur >= N) { cleanup(); jobEnd(tok, err <= .12 ? 'S' : err <= .3 ? 'A' : 'B', onDone); return; } fill = 0; busy = false; gl[cur].classList.remove('wait'); msg(`${cur + 1} / ${N}번째 잔`); }, 850); } }
    if (cur < N) gl[cur].firstChild.style.height = (fill * 100) + '%'; requestAnimationFrame(loop); };
  msg(`1 / ${N}번째 잔`); requestAnimationFrame(t => { ts = t; loop(t); });
}
function jobServe(tok, onDone){
  $('#jobTitle').textContent = '손님 응대'; $('#jobInfo').textContent = '손님이 원하는 메뉴를 골라 내 드리세요.';
  const REQ = [
    { t:'따뜻하고 속이 편한 국물 요리가 좋겠어요.', ok:['따뜻한 수프', '따끈한 국수', '빵과 스튜'] },
    { t:'달콤한 걸로 기분 좀 내고 싶네요.', ok:['휘핑 초코', '코코넛 주스'] },
    { t:'오늘은 고기가 먹고 싶군.', ok:['구운 고기 접시', '여행자 정식'] },
    { t:'입가심할 시원한 음료 없어요?', ok:['코코넛 주스'] },
    { t:'제일 비싼 걸로, 한 상 든든하게!', ok:['여행자 정식'] },
    { t:'생선이 들어간 요리가 먹고 싶어요.', ok:['빵과 스튜'] },
    { t:'후루룩 말아 먹는 면 요리 있나요?', ok:['따끈한 국수'] },
    { t:'김에 만 걸 한 접시 먹고 싶네.', ok:['모둠 롤'] }
  ];
  const order = REQ.slice().sort(() => Math.random() - .5).slice(0, 5), st = $('#jobStage'); st.innerHTML = '<div id="jsReq"></div><div id="jsOpts"></div>';
  let cur = 0, miss = 0, lock = false;
  const show = () => { lock = false; const r = order[cur], good = MEALS.filter(m => r.ok.includes(m.n)), bad = MEALS.filter(m => !r.ok.includes(m.n)).sort(() => Math.random() - .5).slice(0, 3);
    const opts = [good[Math.floor(Math.random() * good.length)]].concat(bad).sort(() => Math.random() - .5);
    $('#jsReq').innerHTML = `<small>손님 ${cur + 1} / ${order.length}</small>“${r.t}”`; const box = $('#jsOpts'); box.innerHTML = '';
    opts.forEach(m => { const b = el('button', 'jsC', `${ic(m.ic)}<span>${m.n}</span>`);
      b.onclick = () => { if (lock || b.disabled || !jobAlive(tok)) return;
        if (r.ok.includes(m.n)) { lock = true; b.classList.add('ok'); $('#jobMsg').textContent = '맛있게 드세요!'; cur++;
          setTimeout(() => { if (!jobAlive(tok)) return; if (cur >= order.length) jobEnd(tok, miss === 0 ? 'S' : miss <= 1 ? 'A' : 'B', onDone); else { $('#jobMsg').textContent = miss ? `틀린 횟수 ${miss}` : ''; show(); } }, 700); }
        else { miss++; b.disabled = true; b.classList.add('bad'); $('#jobMsg').textContent = `그건 아닌 것 같아요 · 틀린 횟수 ${miss}`; } };
      box.appendChild(b); }); };
  $('#jobMsg').textContent = ''; show();
}
function jobTidy(tok, onDone){
  $('#jobTitle').textContent = '객실 정리'; $('#jobInfo').textContent = '흩어진 물건을 끌어서 알맞은 자리에 놓으세요.';
  const Z = [{ k:'pillow', l:'침대', x:10, y:10, w:140, h:90 }, { k:'candle', l:'협탁', x:160, y:10, w:90, h:80 }, { k:'book3', l:'책상', x:260, y:10, w:120, h:80 }, { k:'mugg', l:'선반', x:10, y:140, w:110, h:80 }, { k:'luggage', l:'짐칸', x:350, y:140, w:120, h:80 }];
  const st = $('#jobStage'); st.innerHTML = '<div id="jtRoom"></div>'; const room = $('#jtRoom'), t0 = performance.now(); let placed = 0;
  Z.forEach(z => { const d = el('div', 'jtZ', `<b>${z.l}</b>`); d.style.cssText = `left:${z.x}px;top:${z.y}px;width:${z.w}px;height:${z.h}px`; room.appendChild(d); });
  const pts = []; const SZ = 46;
  Z.slice().sort(() => Math.random() - .5).forEach(z => {
    let x, y, n = 0; do { x = 10 + Math.random() * 420; y = 96 + Math.random() * 80; n++; } while (n < 40 && pts.some(q => Math.hypot(q[0] - x, q[1] - y) < 62)); pts.push([x, y]);
    const it = el('div', 'jtI', ic(z.k)); it.style.left = x + 'px'; it.style.top = y + 'px'; room.appendChild(it);
    let drag = false, ox = 0, oy = 0, sx = x, sy = y;
    it.onpointerdown = ev => { if (!jobAlive(tok) || it.classList.contains('set')) return; drag = true; const r = room.getBoundingClientRect(); ox = ev.clientX - r.left - parseFloat(it.style.left); oy = ev.clientY - r.top - parseFloat(it.style.top); sx = parseFloat(it.style.left); sy = parseFloat(it.style.top); it.classList.add('drag'); try { it.setPointerCapture(ev.pointerId); } catch (e) {} ev.preventDefault(); };
    it.onpointermove = ev => { if (!drag) return; const r = room.getBoundingClientRect(); it.style.left = Math.max(0, Math.min(room.clientWidth - SZ, ev.clientX - r.left - ox)) + 'px'; it.style.top = Math.max(0, Math.min(room.clientHeight - SZ, ev.clientY - r.top - oy)) + 'px'; };
    const up = () => { if (!drag) return; drag = false; it.classList.remove('drag');
      const cx = parseFloat(it.style.left) + SZ / 2, cy = parseFloat(it.style.top) + SZ / 2, hit = Z.find(q => cx >= q.x && cx <= q.x + q.w && cy >= q.y && cy <= q.y + q.h);
      if (hit && hit.k === z.k) { it.style.left = (z.x + (z.w - SZ) / 2) + 'px'; it.style.top = (z.y + (z.h - SZ) / 2 + 6) + 'px'; it.classList.add('set'); placed++; $('#jobMsg').textContent = `정리 ${placed} / ${Z.length}`;
        if (placed >= Z.length) { const sec = (performance.now() - t0) / 1000; jobEnd(tok, sec <= 22 ? 'S' : sec <= 36 ? 'A' : 'B', onDone); } }
      else { it.style.left = sx + 'px'; it.style.top = sy + 'px'; if (hit) { $('#jobMsg').textContent = '그 자리가 아닌 것 같아요'; it.classList.remove('shake'); void it.offsetWidth; it.classList.add('shake'); } } };
    it.onpointerup = it.onpointercancel = up;
  });
  $('#jobMsg').textContent = `정리 0 / ${Z.length}`;
}
const RUMORS = [
  '북쪽 폐허 근처에서 밤마다 종소리가 들린다던데, 그 방향으로 가는 건 말리고 싶네.',
  '교회 신부님이 요즘 부쩍 말수가 줄었대. 뭔가 지켜보고 있는 눈치라나.',
  '도서관 지하에서 책장이 혼자 넘어가는 소리가 난다는 소문이 돌아. 사서님들은 쉬쉬하지만.',
  '시장 마리 씨가 요즘 차 한 잔 내려 마시는 사람이 늘었다고 좋아하더라.',
  '밭 쪽 노라 씨네 약초가 올해는 유난히 향이 진하대. 물이 좋아서일까?',
  '이름을 버렸다는 자들 이야기, 들어 봤어? 입에 올리면 안 된다던데…',
  '마을회관 게시판에 급한 의뢰가 자주 붙어. 낮에 일찍 가야 좋은 건수를 잡지.',
  '야간에 묘지 쪽 안개가 짙어지면 돌아서는 게 좋아. 길을 잃은 사람이 있었거든.',
  '여관 주인장이 요즘 장작이 모자라다고 투덜대더라. 일손을 구하는 눈치야.',
  '잭 로드만이 어제 또 주사위로 한 판 크게 땄다지? 운이 좋은 건지 손이 좋은 건지.',
  '벨루아 잡화점이 이번 주엔 향초 값을 후하게 쳐 준다더군.',
  '오래된 우물물은 밤에 길어야 맛이 좋다는 말이 있지. 근거는 없지만 말이야.'
];
SC.innBoard = [
  N('식당 한쪽, 손님들이 떠드는 소리에 귀를 기울인다.'),
  FX(() => { const o = innDay(); const r = RUMORS[(S.day * 5 + (isDay() ? 0 : 3)) % RUMORS.length]; S.lastRumor = r; if (!o.rumor) { o.rumor = true; reward({ research:1 }); toast('새 소문을 들었다 · 연구 포인트 +1', 'item'); } }),
  N(() => `"${S.lastRumor}"`),
  N(() => `그리고 지나가는 말로, 요즘 시장에서는 ${ITEMS[hotOf()].n}이(가) 잘 팔린다는 이야기도 들린다.`)
];
SC.innJob = [
  L('player', '혹시 일손이 필요하신가요?'),
  N('여관 주인은 앞치마 끈을 고쳐 매며 부엌 쪽을 턱짓한다.'),
  { ch:[
    { t:'식기 설거지 (기력 6 · 크로 10)', then:[ FX(() => innWork('dish')) ] },
    { t:'손님 응대 (기력 6 · 크로 12)', then:[ FX(() => innWork('serve')) ] },
    { t:'객실 정리 (기력 8 · 크로 14)', then:[ FX(() => innWork('tidy')) ] },
    { t:'장작·물 나르기 (기력 10 · 크로 16)', then:[ FX(() => innWork('wood')) ] },
    { t:'술 따르기 (기력 9 · 크로 19)', then:[ FX(() => innWork('pour')) ] },
    { t:'요리 보조 (기력 10 · 크로 23)', then:[ FX(() => innWork('cook')) ] },
    { t:'오늘은 괜찮아요', then:[ N('주인은 고개를 끄덕이고 잔을 닦는다.') ] }
  ] }
];
const sleep = ms => new Promise(r => setTimeout(r, ms));
const PIPS = { 1:[4], 2:[0,8], 3:[0,4,8], 4:[0,2,6,8], 5:[0,2,4,6,8], 6:[0,2,3,5,6,8] };
const dieHTML = n => `<div class="die">${Array.from({ length:9 }, (_, i) => `<i class="${(PIPS[n] || []).includes(i) ? 'on' : ''}"></i>`).join('')}</div>`;
let diceRun = 0;
let lastBet = 10;
function openDiceBet(){
  const o = innDay(); if (o.dice >= 6) { toast('오늘은 더 이상 판을 받아 주지 않는다', 'bad'); return; }
  if (S.gold < 5) { toast('크로가 부족하다 (최소 5크로)', 'bad'); return; }
  const max = Math.min(S.gold, 500); let bet = Math.min(Math.max(5, lastBet), max); const id = ++diceRun, box = $('#diceBody');
  $('#diceBet').textContent = `보유 크로 ${S.gold} · 최소 5 · 최대 ${max}`;
  box.innerHTML = `<div class="dmsg">얼마를 거시겠습니까?</div><div class="betbox"><div class="betrow"><button class="hb bstep" data-d="-5">−</button><div class="betv"><b id="betV">${bet}</b> 크로</div><button class="hb bstep" data-d="5">+</button></div><input type="range" id="betR" min="5" max="${max}" step="1" value="${bet}"><div class="betq">${[5, 10, 25, 50].filter(v => v <= max).map(v => `<button class="hb bq" data-v="${v}">${v}</button>`).join('')}<button class="hb bq" data-v="${max}">최대</button></div><div class="betgo"><button class="hb" id="betOk">이 금액으로 시작</button><button class="hb" id="betNo">그만두기</button></div></div>`;
  const set = v => { bet = Math.min(max, Math.max(5, Math.round(v))); $('#betV').textContent = bet; $('#betR').value = bet; };
  box.querySelectorAll('.bstep').forEach(b => b.onclick = () => set(bet + +b.dataset.d));
  box.querySelectorAll('.bq').forEach(b => b.onclick = () => set(+b.dataset.v));
  $('#betR').oninput = e => set(+e.target.value);
  $('#betOk').onclick = () => { lastBet = bet; openDice(bet); };
  $('#betNo').onclick = () => showOv(null);
  showOv('#ovDice');
}
function openDice(bet){
  const o = innDay(); if (o.dice >= 6) { toast('오늘은 더 이상 판을 받아 주지 않는다', 'bad'); return; }
  if (S.gold < bet) { toast('크로가 부족하다', 'bad'); return; }
  const id = ++diceRun, box = $('#diceBody'); $('#diceBet').textContent = `판돈 ${bet}크로`;
  const alive = () => diceRun === id && !$('#ovDice').classList.contains('hidden');
  const wait = (html, sel) => new Promise(res => { box.querySelector('.dstage').innerHTML = html; box.querySelectorAll(sel).forEach(b => b.onclick = () => res(b.dataset.v)); });
  const say = t => { box.querySelector('.dmsg').textContent = t; };
  const rollAnim = async (who, total) => {
    const els = box.querySelectorAll(`.dr.${who} .dd`); const fin = total === null ? null : total;
    for (let t = 0; t < 12; t++) { els.forEach(e => { e.innerHTML = dieHTML(1 + Math.floor(Math.random() * 6)); e.classList.add('tumble'); }); await sleep(80); }
    els.forEach(e => e.classList.remove('tumble'));
  };
  (async () => {
    box.innerHTML = `<div class="dmsg"></div><div class="dstage"></div><div class="drow"><div class="dr me"><b>나</b><div class="dpair"><span class="dd">${dieHTML(0)}</span><span class="dd">${dieHTML(0)}</span></div><em class="dsum"></em></div><div class="dr op"><b>상대</b><div class="dpair"><span class="dd">${dieHTML(0)}</span><span class="dd">${dieHTML(0)}</span></div><em class="dsum"></em></div></div>`;
    // 1) 가위바위보
    const NAMESRPS = { s:'✌ 가위', r:'✊ 바위', p:'✋ 보' }, beats = { s:'p', r:'s', p:'r' };
    let first = null;
    while (first === null) {
      say('누가 먼저 굴릴지 가위바위보로 정해요!');
      const mine = await wait(`<button class="hb dbtn" data-v="s">✌ 가위</button><button class="hb dbtn" data-v="r">✊ 바위</button><button class="hb dbtn" data-v="p">✋ 보</button>`, '.dbtn');
      if (!alive()) return; const opp = ['s', 'r', 'p'][Math.floor(Math.random() * 3)];
      box.querySelector('.dstage').innerHTML = '<div class="dwait">가위… 바위… 보!</div>'; await sleep(700); if (!alive()) return;
      say(`나 ${NAMESRPS[mine]}  vs  상대 ${NAMESRPS[opp]}`);
      if (mine === opp) { await sleep(900); say('비겼다! 다시 한 번!'); await sleep(700); continue; }
      first = beats[mine] === opp ? 'me' : 'op'; await sleep(1000);
    }
    if (!alive()) return; innDay().dice++;
    say(first === 'me' ? '내가 먼저 굴린다! (동점이면 선공 승리)' : '상대가 먼저 굴린다. (동점이면 선공 승리)'); await sleep(900);
    const d6 = () => 1 + Math.floor(Math.random() * 6); let mine = null, theirs = null;
    const myRoll = async () => { await wait('<button class="hb dbtn big" data-v="go">🎲 주사위 굴리기</button>', '.dbtn'); if (!alive()) return false; box.querySelector('.dstage').innerHTML = ''; mine = [d6(), d6()]; await rollAnim('me'); const es = box.querySelectorAll('.dr.me .dd'); es[0].innerHTML = dieHTML(mine[0]); es[1].innerHTML = dieHTML(mine[1]); box.querySelector('.dr.me .dsum').textContent = `합 ${mine[0] + mine[1]}`; return true; };
    const opRoll = async () => { say('상대가 주사위를 굴린다…'); box.querySelector('.dstage').innerHTML = '<div class="dwait">…</div>'; await sleep(600); theirs = [d6(), d6()]; await rollAnim('op'); const es = box.querySelectorAll('.dr.op .dd'); es[0].innerHTML = dieHTML(theirs[0]); es[1].innerHTML = dieHTML(theirs[1]); box.querySelector('.dr.op .dsum').textContent = `합 ${theirs[0] + theirs[1]}`; await sleep(700); return alive(); };
    if (first === 'me') { say('내 차례! 주사위를 굴려 보자.'); if (!await myRoll()) return; await sleep(500); if (!await opRoll()) return; }
    else { if (!await opRoll()) return; say('내 차례! 주사위를 굴려 보자.'); if (!await myRoll()) return; await sleep(600); }
    const sa = mine[0] + mine[1], sb = theirs[0] + theirs[1]; let res = sa > sb ? 'win' : sa < sb ? 'lose' : (first === 'me' ? 'win' : 'lose');
    const tie = sa === sb;
    if (res === 'win') { S.gold += bet; say(`${tie ? '동점이지만 선공이라 ' : ''}이겼다! 크로 +${bet}`); toast(`주사위 승리 · 크로 +${bet}`, 'good'); } else { S.gold -= bet; say(`${tie ? '동점, 선공이 아니라서 ' : ''}졌다… 크로 −${bet}`); toast(`주사위 패배 · 크로 −${bet}`, 'bad'); }
    advance(1); renderAll();
    const again = innDay().dice < 6 && S.gold >= bet;
    const c = await wait(`${again ? `<button class="hb dbtn" data-v="again">한 판 더 (${bet}크로)</button><button class="hb dbtn" data-v="change">판돈 바꾸기</button>` : ''}<button class="hb dbtn" data-v="quit">그만두기</button>`, '.dbtn');
    if (!alive()) return; if (c === 'again') openDice(bet); else if (c === 'change') openDiceBet(); else showOv(null);
  })();
  showOv('#ovDice');
}

/* ---------------- 4장 · 균열의 마을, 실패한 봉인 ---------------- */
const C4 = () => (S.c4 = S.c4 || { cit:{} });
function citDone(k){
  const c = C4().cit; c[k] = true; const n = Object.keys(c).length; toast(`시민들의 이야기 <b>${n}/3</b>`, 'item');
  if (n >= 3 && S.step === 33) run(SC.ch4SquareEnd);
}
SC.ch4Rin0 = [
  L('rin', '선배! 마침 잘 오셨어요. 방금 시장 쪽에서 돌아왔는데… 광장 분위기가 말이 아니에요.'),
  L('rin', '교회 지하 이야기까지 번졌대요. 도서관이 금서를 숨기고 있다는 말도 돌고요. 우리가 뭘 한 것도 아닌데…'),
  N('이렐은 어릴 때 본 문양 이야기를 끝으로 입을 다물었다. 마을이 흔들리기 전에 먼저 움직이라는 것이 그녀의 말이었다.'),
  { ch:[
    { t:'함께 광장으로 가 보자', fx:() => trust('rin', 2, '함께함'), then:[ L('rin', '네! 혼자 가면 무서웠을 텐데… 선배가 같이 가 주니까 든든해요.') ] },
    { t:'일단 사람들이 뭐라고 하는지부터 듣자', fx:() => trust('rin', 1), then:[ L('rin', '맞아요. 화내기 전에 먼저 들어야죠. 저도 그렇게 하고 싶었어요.') ] }
  ] },
  FX(() => { S.step = 33; addJ('광장의 불신', '이렐의 말대로 마을이 흔들리기 시작했다. 도서관과 교회에 대한 소문이 광장에 번지고 있다. 린과 함께 시민들의 이야기를 들어 보기로 했다.'); }),
  finish(1)
];
SC.ch4CitA = [
  N('광장 한쪽, 푸줏간 주인이 팔짱을 낀 채 도서관 쪽을 노려본다.'),
  L('butcher', '"도서관이 금서를 풀어놨다며? 우리 같은 사람은 문 닫고 숨어 있으라는 거야, 뭐야."'),
  { ch:[
    { t:'아직 밝혀진 건 많지 않습니다. 하지만 숨길 생각은 없습니다', fx:() => trust('rin', 1), then:[ N('주인은 코웃음을 쳤지만, 팔짱은 조금 느슨해졌다.'), L('butcher', '"…말만 번지르르하지 말고 행동으로 보여 줘. 그럼 믿어 주지."') ] },
    { t:'듣고 있어요. 불안하신 이유를 말씀해 주세요', then:[ L('butcher', '"작년에 곡식 창고가 불탔을 때도 윗사람들은 \'조사 중\'이라고만 했어. 이번에도 그럴 거잖아."') ] }
  ] },
  N('분노의 뿌리는 금서가 아니었다. 그가 기억하는 건 아무도 책임지지 않았던 지난 일이다.'),
  FX(() => citDone('a')), finish(1)
];
SC.ch4CitB = [
  N('분수 옆에서 한 어머니가 아이를 품에 꼭 안고 있다. 아이가 소매를 잡고 조용히 울고 있다.'),
  L('mother', '"밤마다 이상한 소리가 난대요. 저희 애도 어젯밤에 묘지 쪽 불빛을 봤다고…"'),
  { ch:[
    { t:'아이를 안심시키며 무서운 건 곧 정리될 거라고 말한다', fx:() => trust('rin', 1), then:[ L('mother', '"…고마워요. 그런데 \'곧\'이 언제인가요? 저는 오늘 밤이 걱정이에요."') ] },
    { t:'어머님이 보신 것을 자세히 알려 주세요', then:[ L('mother', '"교회 담장 쪽에서 푸른 불빛이 깜빡였대요. 이렐 님이 보시던 그 방향이요…"') ] }
  ] },
  N('두려움은 소문에서 시작했지만, 지켜 주겠다는 말을 들은 적이 없다는 데서 커지고 있었다.'),
  FX(() => citDone('b')), finish(1)
];
SC.ch4CitC = [
  N('낡은 벤치에 늙은 석공이 앉아 있다. 광장의 석판에 손을 얹고 오래된 홈을 더듬는다.'),
  L('mason', '"…이 광장도 한 번 갈라진 적이 있지. 내가 젊었을 때야. 그때도 사람들은 서로를 의심하다 먼저 무너졌어."'),
  { ch:[
    { t:'그때 무슨 일이 있었는지 알려 주실 수 있나요?', fx:() => trust('rin', 1), then:[
      L('mason', '"봉인이 풀리던 날, 도서관과 교회가 서로 다른 말을 했지. 누가 맞는지 따지는 사이에 아무도 막지 못했어. …기록은 도서관 깊은 곳에 있을 거야."'), N('노인의 마지막 말이 마음에 걸린다.') ] },
    { t:'이번에는 달라지도록 하겠습니다', then:[ L('mason', '"말은 쉽지. 하지만… 젊은 사서가 그렇게 말해 주니, 그냥 들어 둘게."') ] }
  ] },
  FX(() => { C4().oldSeal = true; citDone('c'); }), finish(1)
];
SC.ch4SquareEnd = [
  L('rin', '…다들 화가 나 있는 게 아니었네요. 아무도 말해 주지 않아서 무서운 거였어요.'),
  L('player', '소문이 문제가 아니야. 누가 책임지는지 알 수 없다는 게 문제야. 그리고… 이 혼란을 노리는 사람이 있을 거야.'),
  N('연단 위에서 의장이 사람들 쪽을 둘러본다. 시선이 도서관 사람들 쪽에서 한참 머문다.'),
  L('rin', '선배, 저분이 계속 이쪽을 보고 있어요. 눈에 띄지 않게 광장을 둘러봐요. 소문의 출처가 이 근처에 있을지도 몰라요.'),
  FX(() => { S.step = 34; addJ('시민들의 목소리', '분노한 상인, 두려워하는 어머니, 과거 봉인이 풀리던 날을 기억하는 늙은 석공. 불안은 소문이 아니라 쌓인 불신과 아무도 책임지지 않았던 일에서 왔다. 광장의 소문은 누군가 의도적으로 퍼뜨린 것 같다. 의장의 시선을 피해 광장을 수색해야 한다.'); }),
  finish(1)
];
SC.ch4Search = [
  N('감시의 시선이 돌아선 틈에 광장 구석의 잡동사니 더미를 뒤진다. 낡은 상자 밑에서 손때 묻은 책 한 권이 나온다.'),
  N('표지 모서리에 찍힌 낯선 문양. 가죽 책갈피 사이에는 작은 쇳조각이 끼어 있다.'),
  L('player', '…이 문양, 폐가에서 본 것과 같아. 그리고 이건… 교회 보관실 열쇠를 본뜬 복제본이야.'),
  L('rin', '교회 열쇠를 복제했다는 건, 누군가 안쪽 사정을 알고 있다는 뜻이잖아요. 교회 쪽 사람이 연루된 거예요?'),
  FX(() => { addItem('sealbook'); addItem('vaultkey'); S.step = 35; addJ('광장의 책과 열쇠', '광장 구석에서 이단자의 문양이 찍힌 책과 교회 보관실 열쇠 복제본을 찾았다. 누군가 내부 정보를 알고 교회 보관소에 접근했다. 예배당 안쪽의 보관실을 확인해야 한다.'); }),
  finish(1, 8)
];
SC.ch4Vault = [
  N('열쇠가 철컥, 하고 돌아간다. 예배당 오른쪽 문 너머에 서류함과 상자가 겹겹이 쌓인 보관실이 있다. 창으로 푸른 달빛 같은 빛이 들어온다.'),
  N('가장 안쪽 상자 아래 칸에 천으로 싼 낡은 책이 있다. 펼치자 이단자의 문양이 표지부터 마지막 장까지 찍혀 있다.'),
  L('player', '…교회 안에 이런 책이 있었어. 그것도 오래전부터 쌓여 온 흔적이야.'),
  { ch:[
    { t:'책은 그대로 두고 문양만 베껴 적는다', then:[
      FX(() => { C4().vault = 'copy'; addItem('heretnote'); trust('irel', 2, '신중함'); }),
      N('흔적을 건드리지 않고 문양과 쪽수를 수첩에 옮긴다. 책은 제자리에 덮어 둔다.') ] },
    { t:'증거로 책째 가져간다', then:[
      FX(() => { C4().vault = 'take'; addItem('heretnote'); addItem('heretbook'); trust('irel', -1, '교회 물건 반출'); trust('hag', 2, '대담함'); }),
      N('책을 외투 안에 감춘다. 누군가 사라진 책을 알아채기 전에 나가야 한다.') ] }
  ] },
  L('rin', '(속삭이며) 선배, 이건 단순한 신념이 아니에요. 오래 걸려서 교회 안까지 들어온 거예요. 교회도 이미…'),
  FX(() => { S.step = 36; addJ('교회 보관실의 금서', C4().vault === 'take' ? '교회 보관실에서 이단자 문양이 찍힌 낡은 금서를 발견해 증거로 가져왔다. 이단 활동은 신념이 아닌 조직적인 침투였다.' : '교회 보관실에서 이단자 문양이 찍힌 낡은 금서를 발견했다. 책은 두고 문양만 베꼈다. 이단 활동은 신념이 아닌 조직적인 침투였다.'); }),
  finish(1, 10)
];
SC.ch4Irel = [
  L('irel', '…돌아왔구나. 린한테서 대충 들었어. 광장도, 교회 보관실도.'),
  N('이렐은 책상 위에 가져온 필사본(혹은 책)을 펼쳐 놓고 한참 말이 없다.'),
  L('irel', () => C4().vault === 'take' ? '교회 물건을 가져왔다고? …위험한 선택이었어. 하지만 증거가 없었다면 아무도 믿지 않았겠지. 일단 내가 보관할게.' : '책을 두고 문양만 베껴 왔다고? 신중했네. 교회에 들킬 일은 없겠지만, 그만큼 증거는 약해.'),
  L('irel', '도서관도 교회도 같은 구멍이 뚫려 있다는 얘기야. 그런데… 그 구멍이 처음 생긴 건 이번이 아니야.'),
  N('이렐이 서랍 깊은 곳에서 얇은 장부 한 권을 꺼낸다. 표지에는 날짜와 함께 「봉인 경위」라고 적혀 있다.'),
  L('irel', '도서관 중앙 서가 뒤쪽에서 발견됐어. 과거 봉인이 실패했을 때의 기록이야. 노엘에게 가져다줘. 해석은 그 아이가 제일 빠르니까.'),
  { ch:[
    { t:'이렐 님도 같이 보시죠', fx:() => trust('irel', 2), then:[ L('irel', '…나는 이미 읽었어. 그래서 더 못 보겠는 거야. 네가 먼저 읽어.') ] },
    { t:'바로 노엘에게 가져가겠습니다', fx:() => trust('noel', 1), then:[ L('irel', '그래. 서둘러. 마을이 더 흔들리기 전에.') ] }
  ] },
  FX(() => { addItem('failrec'); S.step = 37; addJ('봉인 경위 장부', '이렐이 도서관 중앙 서가 뒤에서 찾은 과거 봉인 실패 기록을 건넸다. 노엘에게 가져가 해석을 부탁해야 한다.'); }),
  finish(1)
];
SC.ch4Noel = [
  L('noel', '이렐 님이 이걸요? …잠깐만요, 이 장부의 날짜랑 쪽수 표기… 이건 심층부 벽화에 새겨진 방식과 똑같아요.'),
  N('노엘이 장부를 펼쳐 한 줄씩 손가락으로 짚는다. 표정이 점점 굳어 간다.'),
  L('noel', '기록에는 \'마법이 약해서 실패했다\'고 적혀 있어요. 하지만 이 문장부호는… 누군가 나중에 덧쓴 거예요. 진짜 원인은 이 아래, 도서관 가장 깊은 곳에 있을 거예요.'),
  { ch:[
    { t:'바로 내려가 보죠', fx:() => trust('noel', 2, '결단'), then:[ L('noel', '네. 하지만 심층부는 마력이 불안정해요. 제 옆에서 떨어지지 마세요.') ] },
    { t:'위험하진 않을까요? 준비가 필요해요', fx:() => trust('noel', 1), then:[ L('noel', '그렇죠… 그래도 이 기록이 사라지기 전에 확인해야 해요. 기력을 챙겨서 내려가요.') ] }
  ] },
  FX(() => { S.step = 38; addJ('덧쓰인 기록', '노엘이 장부의 실패 원인이 후대에 덧쓰인 것임을 알아챘다. 진짜 원인은 도서관 심층부의 벽화에 있을지 모른다. 지하에서 심층부로 내려가야 한다.'); }),
  finish(1)
];
SC.ch4Deep = [
  N('지하 계단 끝에 낡은 석문이 열려 있다. 그 너머로 푸른 결정이 샹들리에처럼 매달린 거대한 홀이 펼쳐진다.'),
  L('noel', '…이런 공간이 도서관 아래에 있었다니. 책상에 앉아 해석만 하던 저로서는 믿기 어려워요.'),
  N('벽을 따라 서가가 이어지고, 홀 한쪽에는 아치 모양의 벽화가 희미하게 빛난다. 결정이 맥박처럼 깜빡일 때마다 공기가 서늘해진다.'),
  L('noel', '마력이 벽화 쪽으로 흘러가고 있어요. 금이 간 선을 따라서요. 가까이서 봐야 해요.'),
  FX(() => { S.step = 39; addJ('도서관 심층부', '도서관 지하 깊은 곳의 홀에서 푸른 마력의 결정과 아치형 벽화를 발견했다. 벽화에 흐르는 마력이 금 간 선을 따라 움직이고 있다. 벽화 앞에서 문양을 해석해야 한다.'); }),
  finish(1, 6)
];
SC.ch4Mural = [
  N('벽화 앞에 서자 금 간 선이 어둠 속에서 또렷하게 드러난다. 별 모양의 문양 아래, 네 사람이 서로를 마주 보고 있다.'),
  L('noel', '봉인은… 한 사람의 마법이 아니었어요. 네 사람이 각자 하나씩 맡아 완성하는 거예요. 지식, 신앙, 기록, 그리고 사람들의 믿음.'),
  L('player', '그런데 이 벽화는 금이 가 있어. 마치 한 사람씩 손을 놓은 것처럼.'),
  L('noel', '맞아요. 마법의 문제가 아니었어요. 서로를 믿지 못해서, 한 칸씩 비어 버린 거예요. 지금 이 마을처럼요.'),
  N('금 간 선과 별의 꼭짓점을 노트에 옮긴다. 폐가의 문양, 광장의 책, 교회 보관실의 금서가 모두 같은 구조 위에 놓인다.'),
  { ch:[
    { t:'과거와 지금이 같은 구조로 반복되고 있어', fx:() => trust('noel', 2, '통찰'), then:[ L('noel', '네… 그래서 이단자들이 이 구조를 알고 있는 거예요. 약한 고리를 정확히 아니까요.') ] },
    { t:'아직 늦지 않았어. 빈 칸을 우리가 다시 채우면 돼', fx:() => trust('noel', 3, '희망'), then:[ L('noel', '…그 말, 이렐 님에게도 꼭 전해 주세요. 저는 이제 조금 용기가 나요.') ] }
  ] },
  FX(() => { addItem('sealnote'); S.step = 40; addJ('봉인 문양 해석', '심층부 벽화는 네 사람이 각자 하나씩 맡아 완성한 봉인을 그린 것이다. 지식, 신앙, 기록, 사람들의 믿음 중 하나씩 비어 가며 봉인이 무너졌다. 지금까지 찾은 문양과 정확히 일치한다. 이렐에게 보고해야 한다.'); }),
  finish(1, 12)
];
SC.ch4End = [
  L('irel', '…해석 메모, 봐도 되겠어?'),
  N('이렐이 메모를 한 장씩 넘긴다. 마지막 장에서 손이 멈춘다.'),
  L('irel', '지식, 신앙, 기록, 믿음. 우리가 서로를 의심하던 사이에 봉인은 네 번 무너졌네. …내가 가장 먼저 손을 놓았는지도 모르겠어.'),
  L('rin', '이렐 님… 아직 안 늦었어요. 선배도 그렇게 말했잖아요.'),
  { ch:[
    { t:'혼자 책임지지 마세요. 함께 정리해요', fx:() => trust('irel', 3, '동료'), then:[ L('irel', '…고마워. 같이 하자고 말해 준 사람은 오랜만이야.') ] },
    { t:'지금부터 하나씩 다시 채워 가면 됩니다', fx:() => trust('irel', 2), then:[ L('irel', '그래. 하나씩. 그게 도서관이 해 온 일이잖아.') ] }
  ] },
  N('금서 파편, 복원된 감시 메모, 그리고 실패 원인을 정리한 보고서가 책상 위에 나란히 놓인다.'),
  L('irel', '다음 단서는 마을 밖에 있어. 북쪽의 하벨란트. 봉인의 근원을 찾으러 가야 해. 준비되면 말해.'),
  FX(() => { addItem('failreport'); S.gold += 60; S.step = 41; addJ('실패한 봉인의 진실', '봉인이 실패한 것은 마법이 부족해서가 아니라 체계의 균열, 공동체의 신뢰 붕괴, 이단자의 조용한 침투가 겹쳤기 때문이다. 금서 파편, 감시 메모, 실패 원인 보고서를 이렐에게 전했다. 다음은 마을 밖 하벨란트다.'); toast('4장 완료 보상: <b>크로 +60</b>', 'item'); renderAll(); showBanner('ch4'); }),
  finish(1)
];


/* ---------------- 5장 · 고대의 숨결, 봉인을 다시 ---------------- */
const C5 = () => { const c = (S.c5 = S.c5 || {}); c.res = c.res || {}; c.ins = c.ins || {}; c.bk = c.bk || {}; c.sd = c.sd || {}; return c; };
function hvRes(k){
  const r = C5().res; r[k] = true; const n = Object.keys(r).length; toast(`하벨란트 주민의 이야기 <b>${n}/3</b>`, 'item');
  if (n >= 3 && S.step === 43) run(SC.hvResDone);
}
function hvIns(k){
  const r = C5().ins; r[k] = true; const n = Object.keys(r).length; toast(`유적 내부 조사 <b>${n}/4</b>`, 'item');
  if (n >= 4 && S.step === 45) run(SC.hvInsDone);
}
function hvBook(k){
  const r = C5().bk; r[k] = true; const n = Object.keys(r).length; toast(`고서 조사 <b>${n}/3</b>`, 'item');
  if (n >= 3 && S.step === 48) run(SC.hvBooksDone);
}
const HV_IDLE = {
  rin:['…이 마을, 바람 소리 말고는 아무 소리도 안 들려요. 이상하게 귀가 먹먹해요.', '선배, 저는 여기서 사람들 얘기를 더 들어 볼게요. 필요하면 바로 부르세요.'],
  noel:['마력 반응이 계속 올라와요. 기록해 둘게요. 이 정도면 마을 전체가 하나의 장치 같아요.', '서두르면 놓쳐요. 한 줄씩, 한 줄씩 읽어요.'],
  miner:['곡괭이는 아직 닦아 둬. 쓸 일이 없어도, 손이 기억하거든.', '갱 얘기는 그만하세. 말이 길어지면 나도 어딘가 빠뜨리게 되니까.'],
  miner2:['허리가 말을 안 들어. 젊을 땐 이 숙소가 좁아 터졌는데 말이지.', '여긴 조용하지? 밤마다 곡괭이 소리가 들리던 때가 있었어.'],
  mineelder:['돌은 우리에게서 빌려 간 것을 돌려받는 중이오. 그것만 기억해 두시오.', '조급해하지 마시오. 이 마을은 서두르는 사람을 오래 붙잡지 않소.']
};
function idleHv(id){
  if (id === 'mute') { run([N('여인이 입술을 달싹이다 고개를 숙인다. 대신 목걸이의 은빛 돌을 가만히 쓰다듬는다.'), finish(1)]); return; }
  const arr = HV_IDLE[id]; run([L(id, arr[(S.day + S.tick) % arr.length]), finish(1)]);
}
SC.ch5Go = [
  L('irel', '…왔구나. 짐은 쌌어?'),
  N('이렐은 책상 위에 지도를 펼쳐 놓고 손가락으로 서쪽 산악 지대의 한 점을 짚는다. 폐광 마을, 하벨란트.'),
  L('irel', '오래전 광부 교단이 기억석을 캐던 마을이야. 봉인의 설계가 처음 만들어진 곳이라는 기록이 있어. 그리고 십 년 전부터 연락이 끊겼지.'),
  L('irel', '요즘은 마을 사람들이 말을 잃어 간다는 소문까지 돌아. 금서와 무관하다고 단정할 수 없어. 린이 같이 가고, 노엘은 먼저 가서 유적 쪽 길을 확인해 두겠대.'),
  { ch:[
    { t:'하벨란트에서 무엇을 찾으면 됩니까?', then:[ L('irel', '봉인을 처음 설계한 사람들의 흔적. 벽화에서 본 네 사람이 무엇을 맡았는지, 그 근거를 찾아 와.') ] },
    { t:'이번에는 같이 가 주실 수 없나요?', fx:() => trust('irel', 1), then:[ L('irel', '도서관을 비울 수는 없어. …대신 돌아오면 제일 먼저 내가 듣지. 약속할게.') ] }
  ] },
  L('irel', '세계 지도에서 하벨란트로 향해. 길은 험하니까 기력부터 챙기고.'),
  FX(() => { S.step = 42; addJ('하벨란트로', '이렐이 봉인의 설계가 시작된 서쪽 폐광 마을 하벨란트로 가라고 했다. 마을 사람들이 말을 잃어 가고 있다는 소문이 있다. 세계 지도에서 하벨란트로 이동할 수 있다.'); }),
  finish(1)
];
SC.ch5Travel = [
  N('마을을 벗어나 서쪽으로 이틀. 평원이 끝나고 돌이 많은 산길이 시작된다.'),
  L('rin', '선배, 저 하벨란트는 책에서만 봤어요. 광부들이 노래를 부르면서 곡괭이를 휘둘렀다고 쓰여 있던데… 노래 소리가 하나도 안 들려요.'),
  N('산길 끝에서 마주한 마을에는 노래 대신 바람 소리만 가득하다. 무너진 지붕, 녹슨 광차, 그리고 말없이 이쪽을 바라보는 사람들.'),
  L('rin', '…조용하네요. 너무 조용해요.'),
  L('player', '말을 잃어 간다는 소문이 거짓은 아닌 모양이야. 우선 사람들부터 만나 보자.'),
  FX(() => { S.step = 43; S.mapId = 'havel'; S.place = null; addJ('말수가 줄어든 마을', '하벨란트에 도착했다. 폐광 마을은 지나치게 조용하고, 사람들은 말을 아끼거나 잃어 가고 있다. 마을 사람들의 이야기를 먼저 들어 보기로 했다.'); }),
  finish(3)
];
SC.hvMiner = [
  N('갱도 입구 근처에서 곡괭이를 닦던 사내가 고개를 든다. 손끝마다 광석 가루가 박혀 있다.'),
  L('miner', '…리델버그에서 왔다고? 도서관 사람이 이 산골까지 오다니, 별일이군.'),
  L('miner', '나는 브란이다. 이 마을 마지막 갱부 중 하나지. 광산은 십 년 전에 닫혔어. 기억석이 말라서가 아니야. 캘수록 사람이 무언가를 잃어서였지.'),
  { ch:[
    { t:'무엇을 잃었습니까?', then:[ L('miner', '처음엔 이름이었어. 그다음엔 아이 얼굴, 마지막엔 말이었지. 갱 깊이 들어갔다 나온 사람일수록 심했고.') ] },
    { t:'교단은 어떻게 되었습니까?', then:[ L('miner', '교단은 아직 있어. 장로님께 물어봐. 다만 아는 걸 전부 말씀하시진 않을 거다.') ] }
  ] },
  FX(() => hvRes('miner')), finish(1)
];
SC.hvElder = [
  N('마을 한가운데 오래된 석조 건물 앞에 지팡이를 짚은 노인이 서 있다. 가슴에는 곡괭이와 책이 교차한 문장이 달려 있다.'),
  L('mineelder', '손님이 오는 건 오랜만이군. 광부 교단의 장로 마이렌이오.'),
  L('mineelder', '우리는 돌에서 기억을 캐는 사람들이었소. 기억석은 사람의 기억을 담는 돌이고, 봉인은 그 돌들이 서로 이어져 만든 그물이었지.'),
  L('mineelder', '그런데 어느 날부터 돌이 우리에게서 도로 가져가기 시작했소. 오래 빌려 쓴 것을 돌려받으려는 것처럼.'),
  { ch:[
    { t:'유적을 조사해도 되겠습니까?', then:[ L('mineelder', '막지는 않겠소. 다만 안쪽 전당의 단상에는 함부로 손대지 마시오. 돌이 깨어나면 우리 모두 이름을 잃을 거요.') ] },
    { t:'봉인을 다시 세우려는 겁니다', then:[ L('mineelder', '다시라고 했소? …그 말을 십 년 만에 듣는구려. 가 보시오. 노엘이라는 아가씨가 벌써 입구에 와 있소.') ] }
  ] },
  FX(() => hvRes('elder')), finish(1)
];
SC.hvMute = [
  N('우물가에 앉은 여인이 두 손으로 무언가를 설명하려 애쓴다. 입술이 몇 번 움직이지만 소리가 되지 않는다.'),
  N('그녀는 낡은 목걸이를 내민다. 은빛 돌이 박힌 작은 기억석 조각이다.'),
  { ch:[
    { t:'천천히 기다린다', fx:() => reward({ nature:1 }), then:[ N('여인은 한참을 더듬다가 땅바닥에 문양을 그린다. 별 하나, 그 아래 네 개의 점.') ] },
    { t:'손짓으로 묻는다', then:[ N('여인은 고개를 젓다가 마을 서쪽, 갱도 너머를 가리킨 뒤 땅바닥에 별 모양을 그린다. 그 아래에는 네 개의 점이 있다.') ] }
  ] },
  L('rin', '이 문양… 도서관 심층부 벽화에 있던 것과 같아요.'),
  FX(() => hvRes('mute')), finish(1)
];
SC.hvResDone = [
  L('rin', '정리해 볼게요. 광산은 기억을 캐는 곳이었고, 캘수록 사람들은 이름과 말을 잃었고… 교단은 아직 뭔가 숨기고 있고요.'),
  N('그때 서쪽 갱도 방향에서 낯익은 목소리가 들려온다.'),
  L('noel', '선배! 린! 이쪽이에요! 유적 입구에서 마력 반응이 계속 올라와요!'),
  FX(() => { S.step = 44; addJ('기억을 캐는 사람들', '하벨란트는 기억석을 캐던 광부 교단의 마을이었다. 기억석을 캘수록 사람들은 이름과 말을 잃었고, 봉인은 돌들이 서로 이어진 그물이었다고 한다. 마을 서쪽 유적 입구에서 노엘이 기다린다.'); })
];
SC.hvGate = [
  N('갱도 너머, 무너진 석문 앞. 쇠사슬과 톱니바퀴가 얽힌 낡은 장치가 입구를 반쯤 막고 있다. 틈새로 푸른 빛이 맥박처럼 깜빡인다.'),
  L('noel', '오셨네요. 이 입구는 기계식 잠금과 마력 문장이 겹쳐 있어요. 기계는 녹슬었는데 마력만 살아서 입구를 지키고 있어요.'),
  L('noel', '마력의 맥동이 일정한 간격으로 오르내려요. 가장 약해지는 순간에 문장을 건드리면 잠금이 풀릴 거예요. 타이밍만 맞추면 돼요.'),
  FX(() => startClickAct({ title:'유적 입구 · 마력 흔적', icon:'crystal', need:6, hint:'마력이 약해지는 초록 칸에서 누르세요!', btn:'문장 건드리기!', doneText:'잠금이 풀렸다!',
    onDone:() => run(SC.hvGateOk), onCancel:() => toast('아직 입구를 열지 못했다. 다시 시도해 보자') }))
];
SC.hvGateOk = [
  N('초록빛이 가장 옅어지는 찰나, 손끝으로 문장을 눌렀다. 쇠사슬이 한꺼번에 풀리며 먼지가 쏟아진다.'),
  L('noel', '열렸어요! 이 문장… 리델버그 심층부 벽화와 같은 계열이에요. 안쪽은 마력이 더 짙을 거예요. 기력 관리 잘하세요.'),
  L('rin', '저는 마을에 남아서 소문을 더 모아 볼게요. 위험하면 바로 부르세요, 선배!'),
  FX(() => { S.step = 45; addJ('열린 유적', '노엘과 함께 유적 입구의 기계식 잠금과 마력 문장을 풀었다. 안쪽에는 더 짙은 마력이 흐른다. 유적 내부의 벽화, 고문서, 석판, 단상을 조사해야 한다.'); }),
  finish(1, 8)
];
SC.hvIns_mural = [
  N('유적 안쪽 벽면에 거대한 벽화가 남아 있다. 별 모양 아래 네 개의 표식이 서로 이어져 있다. 기억, 기계, 마력, 문장.'),
  L('noel', '리델버그 벽화의 네 사람이 각자 맡은 게 이 네 표식이었어요. 기억은 잊는 법을, 기계는 만드는 법을, 마력은 쓰는 법을, 문장은 읽는 법을요.'),
  FX(() => { addJ('네 개의 표식', '유적 벽화에는 기억·기계·마력·문장 네 표식이 별 모양으로 이어져 있다. 봉인은 이 네 가지를 서로 다른 사람이 맡아 완성하는 구조로 보인다.'); hvIns('mural'); }),
  finish(1, 5)
];
SC.hvIns_docs = [
  N('벽감 아래 고문서 더미가 쌓여 있다. 습기에 번진 종이를 한 장씩 펼치자 광부 교단의 작업 일지가 나온다.'),
  L('noel', '「기억석을 하나 캘 때마다 갱부 한 사람의 이름이 한 칸씩 지워졌다」… 일지는 거기서 끊겨 있어요.'),
  L('player', '교단은 알고 있었던 거야. 알고도 캐낸 거지.'),
  FX(() => { addJ('광부 교단의 일지', '고문서 더미에서 교단 작업 일지를 찾았다. 기억석을 하나 캘 때마다 갱부 한 사람의 이름이 지워졌다고 적혀 있다. 교단은 위험을 알면서도 채굴을 이어 간 듯하다.'); hvIns('docs'); }),
  finish(1, 5)
];
SC.hvIns_slab = [
  N('무너진 아치 아래 거대한 석판이 비스듬히 기대어 있다. 글자 대부분이 마모되었지만, 홈에 먼지가 낀 부분만 또렷하다.'),
  L('noel', '이대로는 못 읽어요. 탁본을 떠 가요. 종이에 옮기면 지워진 부분이 오히려 구분돼요.'),
  FX(() => { addItem('slabrub'); addJ('석판 탁본', '유적 석판의 글자를 탁본으로 떴다. 군데군데 지워져 있어, 언어 복원소에서 맞춰 볼 수 있을지도 모른다.'); hvIns('slab'); }),
  finish(1, 5)
];
SC.hvIns_podium = [
  N('유적 한쪽 낮은 단상 위에 손바닥만 한 인장이 놓여 있다. 한 줄로 새겨진 네 개의 표식 위로 먼지가 얇게 쌓였다.'),
  { ch:[
    { t:'조심스럽게 직접 집어 든다', fx:() => trust('noel', 1, '신중함'), then:[ L('noel', '손가락으로 문장을 누르지 마시고, 가장자리만 잡으세요. 마력이 반응해요.') ] },
    { t:'노엘에게 먼저 살펴 달라고 한다', fx:() => trust('noel', 2, '신뢰'), then:[ L('noel', '네. …안전해요. 표식이 서로 맞물린 형태일 뿐이에요. 가져가셔도 돼요.') ] }
  ] },
  FX(() => { addItem('ancientseal'); addJ('고대 인장', '유적 단상에서 고대 인장을 얻었다. 네 표식이 한 줄로 새겨져 있으며, 봉인을 여는 열쇠 같은 물건으로 보인다.'); hvIns('podium'); }),
  finish(1, 5)
];
SC.hvInsDone = [
  N('네 곳을 모두 확인하자 인장이 희미하게 맥박친다. 안쪽 벽의 문장이 한 줄씩 빛나며, 닫혀 있던 석벽이 천천히 갈라진다.'),
  L('noel', '길이 열렸어요. 이 안쪽이 기억의 전당일 거예요. …장로님이 손대지 말라던 곳이요.'),
  FX(() => { S.step = 46; addJ('전당으로 가는 길', '유적 내부를 조사하고 고대 인장을 얻자 안쪽 석벽이 열렸다. 그 너머가 기억의 전당이다.'); })
];
SC.hvHall = [
  N('전당 중앙, 푸른 기억석이 박힌 단상 위에 낡은 책상이 놓여 있다. 쌓인 먼지를 걷어내자 메모 한 장이 나온다.'),
  L('noel', '설계 메모… 봉인을 만든 사람의 필체예요.'),
  N('「봉인은 한 사람이 쥐는 것이 아니다. 기억은 잊는 자가, 기계는 만드는 자가, 마력은 쓰는 자가, 문장은 읽는 자가 맡아야 한다. 하나라도 혼자 쥐면 봉인은 그의 것이 된다.」'),
  L('noel', '한 사람이 모든 걸 쥐려 하면 봉인이 그 사람의 것이 되어 버린다는 뜻이에요. 이단자들이 한 칸씩 빼앗아 가고 있었던 이유가 이거예요.'),
  { ch:[
    { t:'그럼 우리도 한 칸씩 나눠 맡아야겠군', fx:() => trust('noel', 2, '통찰'), then:[ L('noel', '네. 혼자 쥐지 않는 것. 그게 이 봉인의 처음이자 끝이에요.') ] },
    { t:'이 메모, 가져가도 되는 걸까요', fx:() => trust('noel', 1), then:[ L('noel', '장로님께는 제가 말씀드릴게요. 원본은 두고 사본을 만들어 가요. 이미 반쯤 가루가 되어 가고 있어요.') ] }
  ] },
  FX(() => { addItem('designmemo'); S.step = 47; addJ('봉인 설계 메모', '기억의 전당에서 봉인 설계 메모를 찾았다. 봉인은 기억·기계·마력·문장을 서로 다른 사람이 맡아야 하며, 하나라도 혼자 쥐면 그의 것이 된다. 리델버그로 돌아가 도서관 기록과 맞춰 봐야 한다.'); }),
  N('노엘과 함께 전당을 나선다. 이틀 밤낮을 걸어 리델버그로 돌아온다. 린은 먼저 돌아가 도서관에서 기다리고 있다.'),
  FX(() => { S.mapId = 'town'; S.place = 'library'; S.room = 'lobby'; S.day++; S.phase = 'day'; S.tick = 1; S.mp = Math.min(100, S.mp + 30); toast(`${S.day}일차 · 리델버그에 도착했다 (기력 +30)`); }),
  finish(0)
];
SC.hvAnalyze = [
  L('rin', '선배! 돌아오셨네요. 메모 사본, 제가 먼저 정리해 뒀어요.'),
  L('rin', '기억, 기계, 마력, 문장. 이 네 개 표식이 각각 뭘 뜻하는지, 도서관 고서에서 근거를 찾아야 해요. 『봉인사 연대기』, 『고대 문장 사전』, 『기계식 봉인 문헌』 이렇게 세 권이요.'),
  { ch:[
    { t:'각 서고를 나눠서 찾아보자', fx:() => trust('rin', 2, '협업'), then:[ L('rin', '네! 기록 보관소, 고대 문서 열람실, 금서 보관소 순서로 돌아봐요. 저는 목록을 대조할게요.') ] },
    { t:'내가 직접 세 권을 확인하겠어', fx:() => trust('rin', 1), then:[ L('rin', '알겠어요. 그럼 저는 설계 메모 사본을 이렐 님께 전해 둘게요.') ] }
  ] },
  FX(() => { S.step = 48; addJ('고서와의 대조', '린과 함께 설계 메모를 분석했다. 기록 보관소, 고대 문서 열람실, 금서 보관소에서 고서 세 권을 확인해야 한다.'); }),
  finish(1)
];
SC.hvBook_chron = [
  N('기록 보관소 안쪽 서가에서 『봉인사 연대기』를 찾는다. 가죽 표지가 닳아 있지만 쪽수는 온전하다.'),
  N('연대기에는 봉인이 세 번 세워지고 두 번 무너진 내력이 적혀 있다. 무너질 때마다 「한 사람이 모든 표식을 쥐었다」는 문장이 반복된다.'),
  FX(() => { addJ('봉인사 연대기', '『봉인사 연대기』에 따르면 봉인은 한 사람이 모든 표식을 쥘 때마다 무너졌다. 설계 메모의 경고와 일치한다.'); hvBook('chron'); }),
  finish(1, 4)
];
SC.hvBook_dict = [
  N('고대 문서 열람실의 사전 서가에서 『고대 문장 사전』을 꺼낸다. 하벨란트 석판의 글자와 같은 계열의 문장이 실려 있다.'),
  N('「잊는다」와 「기억한다」가 같은 어근에서 갈라진 말이라는 주석이 눈에 들어온다. 기억은 지우는 힘과 지키는 힘, 둘 모두를 뜻한다.'),
  FX(() => { addJ('고대 문장 사전', '『고대 문장 사전』에서 「잊는다」와 「기억한다」가 같은 어근에서 갈라졌다는 주석을 찾았다. 기억석이 사람의 기억을 도로 가져가는 현상과 이어질 수 있다.'); hvBook('dict'); }),
  finish(1, 4)
];
SC.hvBook_mech = [
  N('금서 보관소 아래 칸에서 『기계식 봉인 문헌』을 꺼낸다. 톱니와 도르래로 문장을 돌리는 장치의 도면이 가득하다.'),
  N('도면 한쪽에 하벨란트 유적 입구와 같은 잠금 구조가 있다. 이 장치는 마력이 아니라 사람의 손으로 맞물려야 움직인다고 적혀 있다.'),
  FX(() => { addJ('기계식 봉인 문헌', '『기계식 봉인 문헌』에 하벨란트 유적 입구와 같은 잠금 구조가 있다. 장치는 사람의 손으로 맞물려야 움직인다. 봉인에는 마력만이 아닌 사람의 손이 필요하다.'); hvBook('mech'); }),
  finish(1, 4)
];
SC.hvBooksDone = [
  N('세 권의 내용이 하나로 이어진다. 봉인에는 기억을 맡는 사람, 기계를 맞물리는 사람, 마력을 쓰는 사람, 문장을 읽는 사람이 필요하다.'),
  N('고대 문서 열람실 문이 열리고 노엘이 들어온다.'),
  L('noel', '다 읽으셨어요? 저도 같은 결론이에요. 그럼 실제로 해 봐요. 봉인식의 순서를 연습할 수 있게 표식 모형을 만들어 뒀어요.'),
  FX(() => { S.step = 49; addJ('연습의 시간', '고서 세 권이 모두 같은 말을 하고 있었다. 봉인은 네 표식을 정해진 순서로 깨워야 한다. 고대 문서 열람실에서 노엘과 봉인식을 연습한다.'); })
];
SC.hvPractice = [
  L('noel', '표식 모형을 이쪽에 세울게요. 제가 하나씩 빛을 낼 테니까, 순서를 기억했다가 그대로 눌러 주세요.'),
  L('noel', '실제 봉인에서는 순서가 어긋나면 마력이 흩어져요. 여기서는 틀려도 괜찮으니까, 편하게 해요.'),
  FX(() => startSeq({ onDone:miss => { C5().seqMiss = miss; run(SC.hvPracticeEnd); } }))
];
SC.hvPracticeEnd = [
  N('마지막 표식이 켜지자 모형 위로 푸른 빛이 둥글게 퍼진다. 빛은 천천히 가라앉으며 네 표식을 하나의 원으로 이어 놓는다.'),
  L('noel', () => (C5().seqMiss || 0) <= 1 ? '한 번에 끝까지 맞추셨네요! …정말 처음 해 보시는 거 맞아요?' : '몇 번 틀렸지만 끝까지 해냈어요. 실패가 곧 연습이니까 괜찮아요.'),
  L('noel', '이 순서를 몸이 기억해 두면, 진짜 봉인식에서도 손이 먼저 움직일 거예요. 이제 한 가지 더 확실해졌어요. 혼자서는 못 해요.'),
  L('player', '혼자 쥐지 않는다. 설계 메모 그대로네.'),
  FX(() => { trust('noel', (C5().seqMiss || 0) <= 1 ? 3 : 2, '봉인식 연습'); S.step = 50; addJ('봉인식 연습', '노엘과 봉인식의 순서를 연습했다. 네 표식은 정해진 순서로 깨워야 하며, 혼자서는 완성할 수 없다. 새로운 기술 「봉인 안정화」를 배울 수 있게 되었다.'); toast('새 기술을 배울 수 있다: <b>봉인 안정화</b>', 'item'); renderAll(); showBanner('ch5'); }),
  finish(1)
];
/* ---- 5장 부가 장소 ---- */
SC.hvLodgeAsk = [
  N('낡은 숙소의 침상에 앉은 노인이 두리번거리며 무언가를 찾고 있다. 이쪽을 보더니 반가운 기색으로 손짓한다.'),
  L('miner2', '자네, 젊은 사람이군. 내 허가증 좀 찾아 주겠나. 허리가 말을 안 들어서 침상 밑을 못 들여다봐.'),
  L('miner2', '그게 없으면 광부 교단 구역을 지날 때마다 시비를 걸어. 침상 밑 낡은 상자에 있을 거야.'),
  FX(() => { C5().sd.lodge = true; toast('숙소의 낡은 상자에서 허가증을 찾아 주자', 'item'); }),
  finish(1)
];
SC.hvLodgeBox = [
  N('침상 밑을 더듬자 먼지 낀 낡은 상자가 손에 걸린다. 뚜껑을 열자 광부 교단의 인장이 찍힌 허가증이 나온다.'),
  FX(() => { addItem('minepass'); C5().sd.pass = true; }),
  finish(1, 4)
];
SC.hvLodgeDone = [
  L('miner2', '이거야, 이거! 고맙네. 이 허가증이 있어야 내 이름이 이 마을 장부에 남아 있다는 게 증명되거든.'),
  L('miner2', '사례라고 하긴 뭐하지만, 갱에서 나온 부스러기 값이야. 받아 두게.'),
  FX(() => { delete S.items.minepass; renderInv(); renderQuick(); C5().sd.lodgeDone = true; S.gold += 30; reward({ labor:4 }); toast('크로 <b>+30</b>', 'item'); addJ('늙은 광부의 허가증', '숙소 침상 밑 상자에서 늙은 광부 토르의 허가증을 찾아 돌려주었다. 이 허가증이 마을 장부에 이름이 남아 있다는 유일한 증거라고 한다.'); }),
  finish(1)
];
SC.hvForestTools = [
  N('이끼 낀 폐허 사이에 교단의 의식 도구가 흩어져 있다. 그중 하나가 푸른 빛에 반응해 희미하게 떨린다.'),
  FX(() => startClickAct({ title:'외곽 숲 · 의식 도구', icon:'shard', need:5, hint:'떨림이 잦아드는 초록 칸에서 누르세요!', btn:'집어 들기!', doneText:'주웠다!',
    onDone:() => run(SC.hvForestTools2), onCancel:() => toast('도구를 집지 못했다. 다시 시도해 보자') }))
];
SC.hvForestTools2 = [
  N('떨림이 가라앉는 순간 금속 부품을 집어 들었다. 한쪽 끝에 마력을 받는 홈이 파여 있다.'),
  FX(() => { addItem('rpart'); C5().sd.rpart = true; }),
  finish(1, 4)
];
SC.hvForestDevice = [
  N('반쯤 흙에 묻힌 장치에 부품을 끼우자 톱니가 한 칸 돌아간다. 장치 위로 푸른 빛이 번지며 서쪽을 가리킨다.'),
  L('player', '유적 쪽이야. 이 장치, 기억석의 반응을 따라가는 거였어.'),
  FX(() => { delete S.items.rpart; renderInv(); renderQuick(); C5().sd.device = true; reward({ research:5, nature:4 }); addJ('감응 장치', '외곽 숲 의식 터에서 감응 장치를 복구했다. 장치는 기억석의 반응을 따라 서쪽 유적을 가리킨다. 교단이 기억석을 추적하던 도구인 듯하다.'); }),
  finish(1, 4)
];
SC.hvGrave = [
  N('줄지어 선 묘비 가운데 하나만 이름이 새겨져 있지 않다. 앞면에는 네 갈래로 갈라진 열쇠 모양의 홈만 깊게 파여 있다.'),
  L('player', '이름이 없어. 지워진 게 아니라 처음부터 새기지 않은 것 같아.'),
  { ch:[
    { t:'홈을 종이에 탁본으로 뜬다', then:[ N('종이를 대고 문질러 열쇠 모양을 떠 낸다. 가운데 홈은 고대 인장의 표식과 같은 폭이다.'), FX(() => addItem('gravenote')) ] },
    { t:'가만히 묵념한다', fx:() => reward({ nature:2 }), then:[ N('이름 없는 묘비 앞에 한참 서 있었다. 바람이 지나가자 묘역 어디선가 곡괭이 부딪는 소리가 들린 것 같다.') ] }
  ] },
  FX(() => { C5().sd.grave = true; reward({ research:4 }); addJ('이름 없는 묘비', '광부 묘역에서 이름이 새겨지지 않은 묘비를 발견했다. 앞면에는 네 갈래로 갈라진 열쇠 모양의 홈만 있다. 유언 없이 사라진 봉인사의 무덤일지 모른다.'); }),
  finish(1, 4)
];
SC.hvStudy = [
  N('언어 복원소의 작업대 위에 석판 탁본을 펼친다. 글자가 빠진 부분마다 조각 모양의 홈이 있어, 세 개의 석판 조각을 맞춰 넣어야 한다.'),
  N('「…       …       …」 세 조각이 어느 자리에 들어가는지 순서를 정해야 한다.'),
  { ch:[
    { t:'「이름을 잃은 자도」를 첫 번째로 놓는다', then:[
      { ch:[
        { t:'「돌은」을 두 번째로 놓는다', then:[
          { ch:[
            { t:'「기억한다」를 마지막에 놓는다', then:[ N('세 조각이 딸깍 맞물린다. 석판에 푸른 글씨가 떠오른다. 「이름을 잃은 자도 돌은 기억한다.」'), FX(() => { C5().sd.study = true; addItem('memstone'); reward({ research:6, nature:3 }); addJ('복원된 석판', '언어 복원소에서 석판 글귀를 맞췄다. 「이름을 잃은 자도 돌은 기억한다」. 기억석은 사람이 잊은 것을 대신 간직하고 있다는 뜻으로 읽힌다.'); }) , finish(1, 4) ] }
          ] }
        ] },
        { t:'「기억한다」를 두 번째로 놓는다', then:[ N('글자가 이어지지 않는다. 조각이 튕겨 나가 작업대 위에 흩어진다. 처음부터 다시 맞춰 보자.') ] }
      ] }
    ] },
    { t:'「돌은」을 첫 번째로 놓는다', then:[ N('문장이 어색하다. 석판은 반응하지 않고, 조각만 달각거린다. 다시 생각해 보자.') ] },
    { t:'「기억한다」를 첫 번째로 놓는다', then:[ N('문장이 어색하다. 석판은 반응하지 않고, 조각만 달각거린다. 다시 생각해 보자.') ] }
  ] }
];
/* ---- 순서 기억 미니게임 (봉인식 연습) ---- */
function startSeq(o){
  const id = ++gameRun, NM4 = ['기억', '기계', '마력', '문장'], SB = ['보랏빛 결정', '황동 톱니', '푸른 흐름', '새겨진 글자'], rounds = [3, 4, 5];
  let r = 0, seq = [], pos = 0, accepting = false, miss = 0, ended = false;
  const alive = () => gameRun === id && !$('#ovSeq').classList.contains('hidden');
  const st = $('#seqStage'); st.innerHTML = '';
  const btn = NM4.map((n, k) => { const b = el('button', 'sqk', `<kbd>${k + 1}</kbd>${n}<small>${SB[k]}</small>`); b.dataset.k = k; b.disabled = true; b.onclick = () => press(k); st.appendChild(b); return b; });
  const msg = t => { $('#seqMsg').textContent = t; };
  const dots = () => { $('#seqDots').innerHTML = rounds.map((_, i) => `<i class="${i < r ? 'on' : ''}"></i>`).join(''); };
  const flash = (k, ms) => { btn[k].classList.add('lit'); setTimeout(() => btn[k].classList.remove('lit'), ms); };
  const play = again => { if (!alive() || ended) return; accepting = false; btn.forEach(b => b.disabled = true);
    if (!again) seq = [...Array(rounds[r])].map(() => Math.floor(Math.random() * 4));
    msg(`${r + 1}/${rounds.length} · 순서를 잘 보세요 (${seq.length}개)`); let i = 0;
    const step = () => { if (!alive() || ended) return; if (i >= seq.length) { accepting = true; pos = 0; btn.forEach(b => b.disabled = false); msg('이제 같은 순서로 누르세요'); return; } flash(seq[i], 420); i++; setTimeout(step, 700); };
    setTimeout(step, 750); };
  const press = k => { if (!accepting || !alive()) return; flash(k, 200);
    if (seq[pos] === k) { pos++;
      if (pos >= seq.length) { accepting = false; r++; dots();
        if (r >= rounds.length) { ended = true; msg('봉인식이 완성되었다!'); setTimeout(() => { if (gameRun === id) { showOv(null); o.onDone(miss); } }, 1000); }
        else { msg('좋아요! 다음 순서로…'); setTimeout(() => play(false), 1000); } }
    } else { accepting = false; miss++; btn[k].classList.add('bad'); setTimeout(() => btn[k].classList.remove('bad'), 420); msg('순서가 어긋났다. 같은 순서를 다시 보여 줄게요'); setTimeout(() => play(true), 1400); } };
  const kd = e => { if (!alive()) { document.removeEventListener('keydown', kd, true); return; } const k = +e.key; if (k >= 1 && k <= 4) { e.preventDefault(); e.stopPropagation(); press(k - 1); } };
  document.addEventListener('keydown', kd, true);
  dots(); showOv('#ovSeq'); play(false);
}

/* ---------------- 대출 데스크 ---------------- */
const GENRES = { herb:'약초·식물', alch:'연금·조제', hist:'역사·기록', poem:'시·노래', magic:'마법·문장', map:'지리·지도', craft:'공예·기술', tale:'동화·민담', cook:'요리·생활', faith:'신앙·성가' };
const BOOKLIST = {
  herb:['들풀 도감', '이끼와 버섯의 계절', '약초밭 가꾸기', '독초를 구별하는 법', '리델버그의 꽃들'],
  alch:['증류와 침출', '정화 약물 입문', '연금 반응식 초보', '유리병 속의 불꽃', '광물과 염료'],
  hist:['이단 전쟁 연대기', '리델버그 건립사', '봉인 이전의 시대', '도서관 연혁록', '잊힌 왕들의 이름'],
  poem:['겨울 광장의 노래', '촛불 아래서', '강가의 시편', '민요 모음집', '새벽의 짧은 시'],
  magic:['마법 문장 해설', '결속문 연구', '감응 현상 기초', '룬의 읽기와 쓰기', '기억과 마력'],
  map:['북부 교역로 지도', '리델버그 주변 지형지', '하벨란트 여행기', '별자리 항해서', '강과 우물의 지도'],
  craft:['목공 연장 손질', '석공의 눈금', '대장간 불 다루기', '가죽 마름질', '톱니와 도르래'],
  tale:['쥐와 등불', '달을 삼킨 고양이', '작은 사서의 모험', '할머니의 겨울 이야기', '말하는 우물'],
  cook:['화덕 요리 100선', '빵과 스튜의 비밀', '계란 요리 사전', '겨울 저장 음식', '차와 허브 우리기'],
  faith:['새벽 기도문', '성가집 제2권', '정화 의식의 순서', '순례자의 길', '교회력과 절기']
};
const BOOKS = []; Object.keys(BOOKLIST).forEach(g => BOOKLIST[g].forEach(t => BOOKS.push({ t, g })));
const WANT = { herb:'밭일에 쓸 풀과 꽃 이야기가 담긴 책이 있을까요?', alch:'약이나 용액을 만드는 데 도움이 될 책을 찾고 있어요.', hist:'옛날에 이 마을과 사람들에게 무슨 일이 있었는지 알고 싶어요.',
  poem:'마음이 가라앉는 시나 노래 같은 책이 있을까요?', magic:'문장이나 마법의 원리를 다룬 책을 보고 싶어요.', map:'길이나 먼 지역에 대해 알 수 있는 책을 찾아요.',
  craft:'손으로 만드는 일에 쓸 만한 책이 있나요?', tale:'잠자리에서 읽을 만한 재미있는 이야기가 좋겠어요.', cook:'집에서 해 먹을 만한 요리나 생활 지혜가 담긴 책이요.', faith:'기도와 의식에 관한 책을 빌리고 싶습니다.' };
const VIS = [
  { k:'craft', id:'sil_craft', g:['craft', 'hist'] }, { k:'worker', id:'sil_worker', g:['cook', 'map', 'craft'] }, { k:'herb', id:'sil_herb', g:['herb', 'cook', 'alch'] },
  { k:'elder', id:'sil_elder', g:['hist', 'faith', 'poem'] }, { k:'child', id:'sil_child', g:['tale', 'map'] }, { k:'young', id:'sil_young', g:['poem', 'map', 'magic'] },
  { k:'tech', id:'sil_tech', g:['craft', 'alch', 'map'] }, { k:'mage', id:'sil_mage', g:['magic', 'alch', 'hist'] }
];
Object.assign(NAMES, { sil_craft:'장인 오르벤', sil_worker:'일꾼 타일러', sil_herb:'약초상 미나', sil_elder:'노인 베른', sil_child:'꼬마 루디', sil_young:'청년 카일', sil_tech:'기술자 렌', sil_mage:'마법사 세라', butcher:'푸줏간 주인', mother:'아이 엄마', mason:'늙은 석공' });
const shuf = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(p => p[1]);
function desk(){
  const d = (S.desk = S.desk || { day:0, q:[], loans:[], work:{ day:0, n:0 } });
  if (d.day !== S.day) { d.day = S.day; d.q = [];
    const bad = d.loans.filter(l => !l.ret && !l.contacted && !l.pen && S.day - l.due >= 3);
    if (bad.length) { bad.forEach(l => { l.pen = true; }); setTimeout(() => { trust('irel', -3 * bad.length, `연체 방치 · 『${bad[0].book}』${bad.length > 1 ? ' 외 ' + (bad.length - 1) + '권' : ''}`); renderAll(); }, 600); }
    const want = Math.random() < 0.5 ? 2 : 1;
    d.loans.filter(l => !l.ret && l.back <= S.day).forEach(l => { if (d.q.length < want) d.q.push({ k:'return', loan:l.id, t:l.v }); });
    const busy = new Set(d.loans.filter(l => !l.ret).map(l => l.v));
    while (d.q.length < want) { const free = VIS.filter(v => !busy.has(v.k) && !d.q.some(x => x.t === v.k)); if (!free.length) break; const v = free[Math.floor(Math.random() * free.length)]; d.q.push({ k:'borrow', t:v.k, w:v.g[Math.floor(Math.random() * v.g.length)] }); } }
  return d;
}
function deskWork(){ const d = desk(); if (d.work.day !== S.day) d.work = { day:S.day, n:0 }; return d.work; }
function openLoan(i){
  const d = desk(), q = d.q[i]; if (!q) return; const v = VIS.find(x => x.k === q.t), box = $('#loanBody');
  $('#loanWho').innerHTML = `<img src="${AS('portraits/' + v.id + '.webp')}" alt=""><div><b>${NAMES[v.id]}</b><div id="loanSay"></div></div>`;
  const say = t => { $('#loanSay').textContent = t; };
  if (q.k === 'return') {
    const l = d.loans.find(x => x.id === q.loan); $('#loanTitle').textContent = '반납 처리';
    const late = Math.max(0, S.day - l.due); say(late ? `죄송해요, 반납이 ${late}일 늦었어요. 『${l.book}』 돌려드릴게요.` : `기한 안에 가져왔어요. 『${l.book}』 잘 읽었습니다.`);
    box.innerHTML = '<div class="terms"><button class="hb" id="lnRet">반납 받기</button></div>';
    $('#lnRet').onclick = () => { l.ret = S.day; if (late) S.gold += late; d.q.splice(i, 1); reward({ labor:1 }); advance(1); renderAll();
      toast(late ? `『${l.book}』 반납 · 연체 ${late}일 · 연체료 <b>+${late}</b>` : `『${l.book}』 반납 완료`, late ? 'bad' : 'item'); showOv(null); };
    showOv('#ovLoan'); return;
  }
  $('#loanTitle').textContent = '대출 응대'; say(WANT[q.w]);
  if (!q.shelf) { const pref = shuf(BOOKS.filter(b => b.g === q.w)).slice(0, 3), mid = shuf(BOOKS.filter(b => v.g.includes(b.g) && b.g !== q.w)).slice(0, 2), rest = shuf(BOOKS.filter(b => !v.g.includes(b.g))).slice(0, 3);
    q.shelf = shuf([...pref, ...mid, ...rest]); }
  box.innerHTML = '<div class="onote" style="margin:0 0 8px">서가에서 어울리는 책을 골라 건네 주세요.</div><div class="bgrid"></div>';
  q.shelf.forEach(b => { const e = el('button', 'bk', `${b.t}<em>${GENRES[b.g]}</em>`); e.onclick = () => pickTerm(i, b); box.querySelector('.bgrid').appendChild(e); });
  showOv('#ovLoan');
}
function pickTerm(i, b){
  const d = desk(), q = d.q[i], v = VIS.find(x => x.k === q.t), box = $('#loanBody');
  $('#loanSay').textContent = `『${b.t}』… 얼마 동안 빌릴 수 있을까요?`;
  box.innerHTML = '<div class="onote" style="margin:0 0 8px">반납 기한을 정해 주세요.</div><div class="terms"><button class="hb" data-n="3">3일</button><button class="hb" data-n="5">5일</button><button class="hb" data-n="7">7일</button></div>';
  box.querySelectorAll('.terms .hb').forEach(bt => bt.onclick = () => {
    const n = +bt.dataset.n, id = (d.loans.length ? d.loans[d.loans.length - 1].id : 0) + 1, due = S.day + n, late = Math.random() < 0.2 ? 1 + Math.floor(Math.random() * 2) : 0;
    d.loans.push({ id, v:q.t, book:b.t, g:b.g, day:S.day, due, back:due + late, ret:null }); d.q.splice(i, 1);
    const match = b.g === q.w, like = v.g.includes(b.g), fee = match ? 4 : like ? 3 : 1; S.gold += fee; reward({ labor:match ? 2 : 1 });
    $('#loanSay').textContent = match ? '딱 찾던 책이에요! 고맙습니다.' : like ? '이것도 좋아 보여요. 잘 읽을게요.' : '음… 일단 빌려 갈게요. 고맙습니다.';
    box.innerHTML = `<div class="onote" style="margin:6px 0 10px">『${b.t}』 대출 · 반납 기한 <b>${due}일차</b> (${n}일) · 대출료 크로 +${fee}</div><div class="terms"><button class="hb" id="lnOk">확인</button></div>`;
    $('#lnOk').onclick = () => { advance(1); renderAll(); showOv(null); };
    toast(`대출 기록: ${NAMES[v.id]} · 『${b.t}』`, 'item'); renderAll(); });
}
function openLoanBook(){
  const d = desk(), l = $('#bookList'); l.innerHTML = '';
  const shown = d.loans.filter(x => !x.ret || S.day - x.ret < 1);   // 반납한 기록은 하루가 지나면 방명록에서 지워진다
  $('#bookNote').textContent = `대출 중 ${d.loans.filter(x => !x.ret).length}권 · 연체 ${d.loans.filter(x => !x.ret && S.day > x.due).length}권 · 연체 3일째에 연락하지 않으면 수석 사서의 신뢰도가 떨어진다`;
  if (!shown.length) l.innerHTML = '<div class="bl" style="grid-column:1/3">지금 대출 중인 책이 없다.</div>';
  [...shown].reverse().forEach(x => { const late = x.ret ? Math.max(0, x.ret - x.due) : Math.max(0, S.day - x.due);
    const st = x.ret ? (late ? `<span class="st late">${x.ret}일차 반납 · 연체 ${late}일</span>` : `<span class="st ok">${x.ret}일차 반납</span>`) : (late ? `<span class="st late">연체 ${late}일째</span>` : `<span class="st out">반납 기한 ${x.due}일차</span>`);
    const row = el('div', 'bl', `<div><b>${NAMES[VIS.find(v => v.k === x.v).id]}</b> · 『${x.book}』<br><small>${x.day}일차 대출 · ${GENRES[x.g]}</small></div>${st}`);
    if (!x.ret && late) { const bt = el('button', 'cbtn', x.contacted ? '연락함' : '연락하기'); bt.disabled = !!x.contacted; bt.onclick = () => contactLoan(x); row.appendChild(bt); }
    l.appendChild(row); });
  showOv('#ovBook');
}
function contactLoan(x){
  if (x.contacted || x.ret) return; if (S.mp < 3) { toast('기력이 부족하다. 쉬거나 먹을 것으로 채우자', 'bad'); return; }
  x.contacted = true; x.back = S.day + 1; useMP(3); const nm = NAMES[VIS.find(v => v.k === x.v).id];
  toast(`${nm}에게 연락했다. 내일 『${x.book}』을(를) 가져오기로 했다`, 'item'); advance(1); renderAll(); openLoanBook();
}
SC.deskWork = [
  N('수레에는 새로 들어온 책 상자가 쌓여 있다. 오늘은 무엇을 할까?'),
  { ch:[
    { t:'납품 받기 (서가에 분류한다)', then:[ FX(() => startSort()) ] },
    { t:'검수하기 (불량을 골라낸다)', then:[ FX(() => startInsp()) ] },
    { t:'다음에 하자', then:[ N('상자 뚜껑을 다시 덮어 둔다.') ] }
  ] }
];
let gameRun = 0;
function deskReward(ok, total, label){
  const w = deskWork(); w.n++; useMP(8); const pct = total ? ok / total : 0, gold = Math.round(3 + pct * 12), labor = pct >= .85 ? 5 : pct >= .6 ? 3 : 1;
  S.gold += gold; reward({ labor }); toast(`${label} 결과 ${ok}/${total} · 크로 <b>+${gold}</b> · 노동 포인트 +${labor}`, 'item'); advance(1); renderAll();
}
function startSort(){
  const w = deskWork(); if (w.n >= 3) { toast('오늘 납품과 검수는 모두 끝났다', 'bad'); return; } if (S.mp < 8) { toast('기력이 부족하다. 쉬거나 먹을 것으로 채우자', 'bad'); return; }
  const id = ++gameRun, gs = shuf(Object.keys(GENRES)).slice(0, 4), seq = shuf(BOOKS.filter(b => gs.includes(b.g))).slice(0, 8), LIM = 8000;
  let i = 0, ok = 0, t0 = performance.now(), lock = false, ended = false;
  const alive = () => gameRun === id && !$('#ovSort').classList.contains('hidden');
  const sh = $('#sortShelves'); sh.innerHTML = ''; $('#sortInfo').textContent = '책이 나오면 어울리는 서가를 누르세요. (숫자키 1~4도 됩니다)';
  const bt = gs.map((g, k) => { const b = el('button', '', `<kbd>${k + 1}</kbd>${GENRES[g]}`); b.onclick = () => pick(g, b); sh.appendChild(b); return b; });
  const show = () => { if (!alive()) return; if (i >= seq.length) return fin(); $('#sortStage').innerHTML = `<div class="sbook">『${seq[i].t}』 <small style="font-size:12px;color:#d9c391">${i + 1}/${seq.length}</small></div>`; t0 = performance.now(); lock = false; bt.forEach(b => b.className = ''); };
  const pick = (g, b) => { if (lock || !alive()) return; lock = true; const good = seq[i].g === g; if (good) ok++; b.className = good ? 'ok' : 'no'; if (!good) bt[gs.indexOf(seq[i].g)].className = 'ok'; setTimeout(() => { i++; show(); }, 420); };
  const fin = () => { if (ended) return; ended = true; clearInterval(tm); document.removeEventListener('keydown', kd, true); $('#sortStage').innerHTML = `<div class="sbook">${ok} / ${seq.length} 권 분류 완료!</div>`; setTimeout(() => { if (gameRun === id) { showOv(null); deskReward(ok, seq.length, '납품'); } }, 900); };
  const tm = setInterval(() => { if (!alive()) { clearInterval(tm); document.removeEventListener('keydown', kd, true); return; } if (lock || ended) return; const p = 1 - (performance.now() - t0) / LIM; $('#sortBar i').style.width = Math.max(0, p * 100) + '%'; if (p <= 0) { lock = true; bt[gs.indexOf(seq[i].g)].className = 'no'; setTimeout(() => { i++; show(); }, 520); } }, 40);
  const kd = e => { const k = +e.key; if (k >= 1 && k <= 4 && alive()) { e.preventDefault(); e.stopPropagation(); pick(gs[k - 1], bt[k - 1]); } };
  document.addEventListener('keydown', kd, true);
  showOv('#ovSort'); show();
}
function startInsp(){
  const w = deskWork(); if (w.n >= 3) { toast('오늘 납품과 검수는 모두 끝났다', 'bad'); return; } if (S.mp < 8) { toast('기력이 부족하다. 쉬거나 먹을 것으로 채우자', 'bad'); return; }
  const id = ++gameRun, belt = $('#inspBelt'); belt.innerHTML = '';
  const TYPES = ['torn', 'wet', 'mold', 'nolabel'], COL = ['#7a3a2a', '#2f5a6a', '#5a4a2a', '#4a3a6a', '#3a5a3a', '#6a5a3a'];
  const N_IT = 12, items = shuf([...Array(N_IT)].map((_, k) => k < 5 ? TYPES[k % 4] : null)).map(t => ({ t }));
  const defTotal = items.filter(x => x.t).length; let spawned = 0, hit = 0, wrong = 0, missed = 0, t0 = performance.now(), ended = false; const live = [];
  const alive = () => gameRun === id && !$('#ovInsp').classList.contains('hidden');
  $('#inspInfo').textContent = '찢어짐, 물 얼룩, 곰팡이, 라벨 없음이 있는 책만 눌러서 골라내세요. 멀쩡한 책을 누르면 감점입니다.';
  const note = () => { $('#inspNote').textContent = `골라낸 불량 ${hit}/${defTotal} · 오검출 ${wrong}`; }; note();
  const W = belt.clientWidth || 610, SP = 95;
  const loop = now => { if (!alive() || ended) return; const dt = (now - t0) / 1000;
    while (spawned < N_IT && dt >= spawned * 1.15) { const it = items[spawned++]; const e = el('div', 'ib' + (it.t ? ' ' + it.t : '')); e.style.background = COL[Math.floor(Math.random() * COL.length)]; e.style.left = '-70px'; it.e = e; it.x = -70;
      e.onclick = () => { if (it.done) return; it.done = true; if (it.t) { hit++; e.classList.add('hit'); } else { wrong++; e.classList.add('bad'); } note(); setTimeout(() => e.remove(), 260); }; belt.appendChild(e); live.push(it); }
    live.forEach(it => { if (it.gone) return; it.x = -70 + (dt - items.indexOf(it) * 1.15) * SP; if (!it.done) it.e.style.left = it.x + 'px'; if (it.x > W) { it.gone = true; if (!it.done && it.t) missed++; it.e.remove(); } });
    if ((spawned >= N_IT && items.every(x => x.gone || x.done)) || hit >= defTotal) { items.forEach(x => { if (x.e && !x.done) x.e.remove(); }); ended = true; const sc = Math.max(0, hit - wrong); $('#inspNote').textContent = `검수 끝! 불량 ${hit}/${defTotal}개 발견 · 오검출 ${wrong} · 놓친 불량 ${missed}`; setTimeout(() => { if (gameRun === id) { showOv(null); deskReward(sc, defTotal, '검수'); } }, 1300); return; }
    requestAnimationFrame(loop); };
  showOv('#ovInsp'); requestAnimationFrame(() => { t0 = performance.now(); requestAnimationFrame(loop); });
}
SC.innDice = [
  N('식당 구석 탁자에서 주사위 소리가 요란하다. 한 판 하겠느냐고 눈짓한다.'),
  { ch:[
    { t:'판돈을 정해 한 판 한다', if:() => S.gold >= 5, then:[ FX(() => openDiceBet()) ] },
    { t:'구경만 한다', then:[ N('주사위가 탁자 위를 구르는 소리가 마음을 어지럽힌다. 오늘은 구경으로 족하다.') ] }
  ] }
];
SC.phone = [
  N('낡은 전화기의 수화기를 든다. 다이얼을 돌리자 연결음이 이어진다.'),
  N('뚜루루루… 뚜루루루…'), FX(() => ringTone()),
  L('mari', '네~ 벨루아 잡화점이에요! 어머, 사서님! 무슨 일이세요?'),
  { ch:[
    { t:'오늘 가게에 뭐가 나와 있나요?', then:[
      L('mari', () => `오늘은 ${SHOP.filter(x => !SHOP_NEED[x] || SHOP_NEED[x]()).map(id => ITEMS[id].n).join(', ')} 준비돼 있어요. 정화 약초는 3개 묶음에 12크로, 양초는 5개 묶음이고요!`),
      L('mari', () => `아, 그리고 요즘 ${ITEMS[hotOf()].n}이(가) 제일 잘 나가요. 직접 만드신 거 있으면 시장 가판대에 내놓아 보세요!`) ] },
    { t:'가판대 시세가 어때요?', then:[
      L('mari', () => `오늘은 ${ITEMS[hotOf()].n}이(가) 인기예요. 평소보다 5할은 더 쳐 줘요. 이번 주 특별 수요는 ${ITEMS[featOf()].n}이고요!`),
      L('mari', '한 종류만 잔뜩 파시면 값이 내려가니까, 골고루 내놓으시는 게 좋아요~') ] },
    { t:'회관 게시판에 뭐가 올라왔는지 아세요?', then:[
      L('mari', () => { const q = [0, 1, 2].map(i => REQS[((S.day - 1) * 3 + i) % REQS.length].t); return `제가 듣기론 오늘 회관에 「${q.join('」, 「')}」 의뢰가 붙었대요. 낮에 가 보세요!`; }) ] },
    { t:'끊는다', then:[ L('mari', '네~ 또 전화해요, 사서님!') ] }
  ] }
];
SC.phoneNight = [
  N('수화기를 들고 다이얼을 돌린다. 연결음이 길게 이어진다.'),
  N('뚜루루루… 뚜루루루… 뚜루루루…'), FX(() => ringTone()),
  N('"지금은 운영 시간이 아닙니다. 낮에 다시 걸어 주세요. 삐— 소리가 난 뒤 메시지를 남길 수 있습니다."'), FX(() => beepTone()),
  { ch:[
    { t:'메시지를 남긴다', then:[ L('player', '마리 씨, 사서예요. 내일 낮에 들를게요. 잘 쉬세요.'), FX(() => { S.callMsg = true; toast('메시지를 남겼다', 'item'); }) ] },
    { t:'아무 말 없이 끊는다', then:[ N('수화기를 조용히 내려놓았다.') ] }
  ] }
];
const DRINKS = [
  { n:'페일 에일', tag:'가성비', price:8,  mp:8,  d:'홉 향이 향긋하고 쓴맛이 덜한 에일. 입문용으로 좋고 값도 부담 없다.', q:'가볍게 한 잔 하기엔 이만한 게 없지.' },
  { n:'밀맥주',    price:10, mp:10, d:'밀을 섞어 거품이 부드럽고, 바나나와 오렌지 향이 은은하다.', q:'거품 부드럽지? 목 넘김이 좋아.' },
  { n:'스타우트(흑맥주)', price:10, mp:12, d:'볶은 보리로 빚어 커피와 초콜릿처럼 구수하고 쌉싸름한 맛이 난다.', q:'밤샘 근무엔 흑맥주지.' },
  { n:'화이트 와인', price:12, mp:12, d:'청포도로 담가 떫지 않고 산뜻하다. 생선이나 샐러드와 잘 어울린다.', q:'깔끔하지? 생선 요리랑 같이 먹으면 일품이야.' },
  { n:'로제 와인', price:12, mp:14, d:'포도 껍질을 잠깐만 같이 발효한 분홍빛 와인. 레드와 화이트의 중간 맛이다.', q:'분위기 내기엔 이게 딱이지.' },
  { n:'레드 와인', tag:'인기', price:14, mp:16, d:'적포도를 껍질째 발효해 묵직하고 깊은 풍미. 탄닌 때문에 살짝 떫고, 고기 요리와 잘 어울린다.', q:'제대로 아는군. 이건 고기랑 같이 마셔야 제맛이야.' },
  { n:'스파클링 와인', tag:'고급', price:18, mp:18, d:'톡 쏘는 기포가 살아 있는 와인. 축하 자리나 식전주로 인기가 많다.', q:'오늘 무슨 좋은 일이라도 있나?' }
];
let drinkQuip = '';
const INFO = () => { if (!S.info || S.info.day !== S.day) S.info = { day:S.day, done:{}, asked:false }; return S.info; };
const jackRel = () => (S.trust.jack >= 62 && !S.jackLied) ? 'sure' : 'rumor';
const TOPICS = {
  cloak: { t:'검은 외투의 인물에 대한 소문', need:0,
    sure:['발자국이 도서관 서쪽 담에서 교회 뒷길 쪽으로 이어진다는 얘기야. 직접 본 사람한테 들은 거라 믿어도 좋아.'],
    rumor:['검은 외투를 입은 놈을 봤다는 사람이 서쪽 골목에도 있대. 낮엔 안 보이고 밤에만, 그것도 모퉁이를 돌면 사라진다더군.', '교단 쪽 사람이라는 말도 있는데… 뭐, 술자리 소문이니까 걸러서 들으라고.'],
    j:['잭의 정보: 검은 외투', '검은 외투의 인물이 서쪽 담에서 교회 뒷길 쪽으로 사라졌다는 목격담.', '검은 외투의 인물이 밤에 서쪽 골목에서 사라진다는 소문. 교단 쪽 사람이라는 말도 있으나 확인되지 않았다.'] },
  town:  { t:'마을 분위기와 주민들 속사정', need:0,
    sure:['벤데트 행정관이 요즘 밤마다 회관 불을 안 끈다더군. 서기관들 말로는 이번 일을 제일 걱정하는 사람이 그 양반이래.'],
    rumor:['광장에선 "도서관이 뭔가 숨긴다"는 말이 돌아. 숨기는 쪽이 이길지 알리는 쪽이 이길지, 아직 아무도 몰라.', '아이들 가진 집은 벌써 대문 걸어 잠그기 시작했다더군. 소문이니까 얼마나 맞는진 몰라.'],
    j:['잭의 정보: 마을의 분위기', '벤데트 행정관이 밤마다 회관 불을 끄지 않고 이번 일을 가장 걱정한다고 한다.', '광장에서 "도서관이 뭔가 숨긴다"는 말이 돌고, 아이 있는 집은 대문을 일찍 잠근다는 소문.'] },
  staff: { t:'도서관 사람들에 대한 숨은 이야기', need:56,
    sure:['수석 사서 양반은 규칙만 외치지만, 어릴 적부터 도서관에서 자라서 규칙 밖의 일엔 서투르다더군. 그래서 더 단단히 굳어 있는 거지.'],
    rumor:['노엘이란 마법사 양반, 해석이 막히면 밤새 이 근처에서 차만 마신다더군. 술은 안 마시고.', '경비 아저씨는 가끔 순찰하다 들러서 말없이 물 한 잔만 마시고 가. …이건 그냥 내 눈에 비친 거고.'],
    j:['잭의 정보: 도서관 사람들', '이렐은 어릴 때부터 도서관에서 자라 규칙 밖의 일에 서투르다고 한다.', '노엘은 해석이 막히면 밤새 차를 마시고, 하그는 순찰 중 이따금 들러 물만 마시고 간다는 소문.'] }
};
function infoBeats(){
  if (S.entry !== S.day) return [ L('jack', '정보는 공짜가 아니야. 술 한 잔이 입장료지.'), { ch:[
    { t:'그럼 술부터 주문할게요', then:[ FX(() => openDrink()) ] },
    { t:'다음에 올게요', then:[ L('jack', '허허, 다음에 또 오슈, 사서 양반.') ] } ] } ];
  const I = INFO();
  const opts = Object.keys(TOPICS).map(k => ({ t:TOPICS[k].t + (I.done[k] ? ' (들음)' : ''), then:[ FX(() => run(topicBeats(k))) ] }));
  opts.push({ t:'오늘은 이만할게요', then:[ L('jack', '허허, 다음에 또 오슈, 사서 양반.') ] });
  return [ L('jack', I.asked ? '또 궁금한 게 있나?' : '좋아, 입장료는 받았으니 뭘 알고 싶나?'), { ch:opts } ];
}
function topicBeats(k){
  const T = TOPICS[k], I = INFO();
  if (I.done[k]) return [ L('jack', '그건 아까 말했잖아. 다른 걸 물어보라고.'), FX(() => run(infoBeats())) ];
  if (S.trust.jack < T.need) return [ L('jack', '그건 아직 값이 안 맞아. 나랑 좀 더 단골이 된 다음에 오라고.'), FX(() => run(infoBeats())) ];
  const sure = jackRel() === 'sure';
  const lines = (sure ? T.sure : T.rumor).map(t => L('jack', t));
  return [ L('jack', sure ? '이건 확실한 얘기야.' : '믿거나 말거나 한 얘기인데…'), ...lines,
    FX(() => { I.done[k] = true; addJ(T.j[0] + (sure ? ' (믿을 만함)' : ' (불확실)'), sure ? T.j[1] : T.j[2]); }),
    FX(() => { if (!I.asked) { I.asked = true; run(askBeats()); } }),
    FX(() => { advance(1); run(infoBeats()); }) ];
}
function askBeats(){
  return [ L('jack', '그런데 말이야, 나도 하나 물어보지. 너는 이 일에 대해 뭘 알고 있지?'), { ch:[
    { t:'아는 대로 솔직하게 말할게요', fx:() => trust('jack', 4, '정직한 대응'), then:[ L('jack', '허, 솔직하군. 그런 손님은 오래 가지.') ] },
    { t:'적당히 둘러댈게요', fx:() => { S.jackLied = true; trust('jack', -6, '거짓말'); }, then:[ L('jack', '…흥, 냄새가 나는군. 거짓말은 술맛을 버려.') ] },
    { t:'말하기 곤란해요', fx:() => trust('jack', -2, '침묵'), then:[ L('jack', '입이 무겁군… 뭐, 사서답긴 하지.') ] }
  ] } ];
}
let curMenu = 'tavern';
const MEALS = [
  { n:'따뜻한 수프', ic:'soup', price:6, mp:12, d:'채소와 보리를 푹 끓인 수프. 속이 편안해진다.', q:'천천히 드세요. 뜨거우니 조심하고요.', eat:['숟가락으로 뜨거운 국물을 후후 불어 한 모금 넘긴다.', '보리가 톡톡 씹히고, 속이 편안하게 풀린다.'] },
  { n:'따끈한 국수', ic:'noodle', tag:'신메뉴', price:8, mp:16, d:'멸치 국물에 만 국수에 달걀과 채소를 올린 한 그릇.', q:'면이 불기 전에 얼른 드세요!', eat:['젓가락으로 면을 건져 후루룩 들이켠다.', '진한 국물이 속까지 따끈하게 퍼진다.'] },
  { n:'코코넛 주스', ic:'coconut', tag:'신메뉴', price:7, mp:14, d:'반으로 쪼갠 코코넛에 시원한 주스를 담아 빨대를 꽂았다.', q:'차갑게 해 뒀어요. 빨대로 쭉 드세요!', eat:['빨대를 꽂아 한 모금 쭉 빨아 마신다.', '달콤하고 시원한 맛이 입안에 퍼지며 한숨 돌린다.'] },
  { n:'휘핑 초코', ic:'sundae', tag:'신메뉴', price:9, mp:18, d:'진한 초코 위에 휘핑크림을 듬뿍 올린 디저트 컵.', q:'달콤하니까 천천히 드세요. 숟가락도 드릴게요.', eat:['휘핑크림을 한 숟갈 떠서 입에 넣는다.', '달콤쌉싸름한 초코가 입안에 부드럽게 퍼진다.'] },
  { n:'모둠 롤', ic:'sushi', tag:'신메뉴', price:12, mp:24, d:'김에 만 롤을 한 접시에 모았다. 속 재료가 저마다 다르다.', q:'오늘은 속이 네 가지예요. 골라 드셔 보세요!', eat:['롤 하나를 집어 한입에 넣는다.', '속 재료가 씹힐 때마다 향이 달라서 자꾸 손이 간다.'] },
  { n:'빵과 스튜', ic:'stew', tag:'든든', price:9, mp:18, d:'호밀빵에 생선 스튜를 곁들인 한 끼.', q:'오늘 스튜는 아주 잘 끓었어요.', eat:['호밀빵을 찢어 걸쭉한 스튜에 푹 적신다.', '생선 국물이 배어든 빵이 입안에서 부드럽게 풀린다.'] },
  { n:'구운 고기 접시', ic:'steak', price:14, mp:26, d:'장작불에 구운 고기와 채소. 기력이 크게 돌아온다.', q:'기운 나는 건 역시 고기죠!', eat:['장작불에 구운 고기를 한 점 썰어 입에 넣는다.', '고소한 기름 맛에 지쳤던 몸에 힘이 돈다.'] },
  { n:'여행자 정식', ic:'roast', tag:'인기', price:18, mp:34, d:'수프와 빵, 고기, 치즈가 한 상에 나오는 여관의 대표 메뉴.', q:'여행자분들이 제일 많이 찾는 메뉴예요.', eat:['수프, 빵, 고기, 치즈를 번갈아 맛본다.', '한 상 가득 먹고 나니 여행의 피로가 녹아내린다.'] }
];
const MENUS = () => curMenu === 'inn' ? { items:MEALS, title:'여관 · 식당 메뉴', quip:'"어서 오세요. 따뜻한 식사가 준비돼 있어요."', info:false } : { items:DRINKS, title:'주점 · 술 메뉴', quip:'"뭘로 줄까, 사서 양반?"', info:true };
function openMenu(kind){ curMenu = kind; drinkQuip = ''; renderDrink(); showOv('#ovDrink'); }
function openDrink(){ openMenu('tavern'); }
function renderDrink(){
  const M = MENUS(), l = $('#drinkList'); l.innerHTML = '';
  $('#drinkTitle').textContent = M.title;
  const who = $('#drinkWho'); if (curMenu === 'tavern') { who.src = AS('portraits/jack.webp'); who.className = ''; } else { who.src = ICON.bread; who.className = 'px'; }
  $('#drinkInfo').style.display = M.info ? '' : 'none';
  M.items.forEach(d => {
    const r = el('div', 'dr' + (S.gold < d.price ? ' poor' : ''), `<div class="dn">${d.ic ? `<span class="dic">${ic(d.ic)}</span>` : ''}<b>${d.n}</b>${d.tag ? `<span class="dtag">${d.tag}</span>` : ''}<div class="dd">${d.d}</div></div><div class="dp">${ic('coin')}<span>${d.price}</span></div><button class="dbtn">주문</button>`);
    r.querySelector('.dbtn').onclick = () => orderDrink(d); l.appendChild(r);
  });
  $('#drinkGold').textContent = S.gold + ' 크로'; $('#drinkQuip').textContent = drinkQuip || M.quip;
}
function mealTray(on, icon, cook){
  let t = $('#mealTray'); if (!on) { if (t) { clearInterval(t._iv); t.remove(); } return; }
  if (t) { clearInterval(t._iv); t.remove(); }
  t = el('div', cook ? 'cooking' : ''); t.id = 'mealTray'; $('#game').appendChild(t);
  t.innerHTML = `${ic(icon)}${cook ? '' : '<i></i><i></i><i></i>'}`;
  if (cook) {
    const W = cook; let k = 0;
    t._iv = setInterval(() => { const w = el('span', 'mw', W[k++ % W.length]); w.style.left = (-30 + Math.random() * 140) + 'px'; w.style.top = (-20 + Math.random() * 60) + 'px'; t.appendChild(w); setTimeout(() => w.remove(), 900); }, 320);
  }
}
MEALS.forEach((d, i) => { d.key = 'meal' + i; ITEMS[d.key] = { n:d.n + ' (포장)', ic:d.ic, d:d.d + ' 포장해 온 음식이다.', use:d.mp, food:true, tag:'음식' }; });
DRINKS.forEach((d, i) => { d.key = 'drk' + i; ITEMS[d.key] = { n:d.n + ' (병)', ic:'beer', d:d.d + ' 병에 담아 온 술이다.', use:d.mp, food:true, drink:true, tag:'술' }; });
function orderDrink(d){
  const tav = curMenu === 'tavern';
  if (S.gold < d.price) { drinkQuip = tav ? '"…주머니가 좀 가볍군. 다음에 오라고."' : '"어머, 크로가 조금 모자라시네요."'; renderDrink(); return; }
  S.gold -= d.price; renderBars(); showOv(null); const before = S.mp;
  const reopen = () => setTimeout(() => { renderDrink(); showOv('#ovDrink'); }, 120);
  const words = tav ? ['쪼르륵', '졸졸졸', '탁!'] : ['뚝딱뚝딱', '보글보글', '쓱싹쓱싹', '지글지글', '탁탁!'];
  mealTray(true, tav ? 'cup' : 'pot', words);
  const serve = () => {
    mealTray(true, d.ic || 'cup');
    const eat = d.eat || (tav ? ['잔을 기울이자 향이 코끝을 스치고, 목을 타고 따뜻한 기운이 내려간다.', '천천히 마시며 가게의 소란에 귀를 기울인다.'] : ['김이 오르는 음식을 한 입 넣는다. 따뜻하고 든든하다.', '천천히 먹다 보니 굳어 있던 어깨가 풀린다.']);
    const after = tav ? [FX(() => { S.entry = S.day; if (!S.seen.jackRumor) { S.seen.jackRumor = true; run([L('jack', '…아, 하나 알려 주지. 요즘 도서관 쪽에서 검은 외투를 입은 놈 얘기가 돈다더군.')]); if (S.step >= 8) addJ('잭의 소문', '밤마다 도서관 근처에서 검은 외투의 인물이 목격된다. 술집에는 발길을 하지 않는다.'); } })] : [];
    run([
      tav ? L('jack', `자, 나왔다. ${d.q}`) : N(`"자, 나왔습니다! ${d.q}"`),
      { ch:[
        { t:tav ? '지금 마신다' : '지금 먹는다', then:[ ...after,
          N(tav ? '바 자리에 앉아 잔을 받아 든다.' : '빈 탁자에 앉아 음식을 받아 든다.'), N(eat[0]), N(eat[1]),
          FX(() => { mealTray(false); S.mp = Math.min(100, S.mp + d.mp); if (tav) { S.entry = S.day; trust('jack', d.price >= 14 ? 2 : 1, '술 한 잔'); }
            drinkQuip = `"${d.q}"`; toast(`${d.n} ${tav ? '한 잔' : '한 끼'} · 기력 <b>+${S.mp - before}</b>`, 'good'); advance(1); reopen(); }) ] },
        { t:'포장해 간다', then:[ ...after,
          FX(() => { mealTray(false); addItem(d.key); if (tav) S.entry = S.day; drinkQuip = '"포장해 드렸어요. 식기 전에 드세요."'; if (tav) drinkQuip = '"병에 담아 줬다. 흘리지 말고."'; reopen(); }) ] }
      ] }
    ]);
  };
  setTimeout(serve, 2400);
}
/* ---- 여관·주점 손님들의 대화 소리 ---- */
const CHAT = {
  inn: [
    ['여행자', '이 수프, 국물이 정말 깊네. 이 마을은 음식이 다 맛있어.'], ['상인', '이번 달 곡물 값이 또 올랐지 뭐야. 장사하기 힘들어.'], ['나그네', '북쪽 길은 비가 와서 진창이래요. 하루 더 묵어야겠어.'],
    ['손님', '주인장, 여기 빵 한 접시 더 부탁해요!'], ['아이', '엄마, 나 저 고기 먹고 싶어!'], ['상인', '시장 향초 값이 이번 주엔 후하다던데, 사 둘까?'],
    ['농부', '올해 약초는 향이 유난히 진하대. 물이 좋은 해야.'], ['여행자', '이 여관 침대는 푹신해서 좋더라. 아침까지 한 번도 안 깼어.'],
    ['손님', '도서관 사서님들이 요즘 밤늦게까지 불을 켜 둔다더군.', 5], ['나그네', '야간에 도서관 근처에서 검은 외투를 본 사람이 있대요.', 8],
    ['상인', '교회 쪽이 요즘 조용해. 너무 조용해서 오히려 수상하지.', 14], ['손님', '이름을 버렸다는 자들 이야기, 들어 봤어? 쉿, 목소리 낮춰.', 20],
    ['여행자', '하벨란트 쪽은 요즘 광부들이 말이 없다지?', 41], ['손님', '밤엔 여관 문 닫는 시간이 빨라졌어. 뭔가 불안한가 봐.', 12]
  ],
  tavern: [
    ['취객', '한 잔만 더… 딱 한 잔만이라니까, 잭!'], ['손님', '이 흑맥주 맛이 일품이야. 볶은 향이 끝내주네.'], ['단골', '외상은 안 받는다고 몇 번을 말해야 알아듣지?'],
    ['순찰병', '오늘 밤 순찰은 길겠군. 한 잔 마시고 나가야지.'], ['손님', '주사위 한 판 어때? 딱 두 판만.'], ['상인', '내일 새벽에 짐 실어야 하는데… 아이고, 또 마셨네.'],
    ['취객', '내가 왕년에 말이야, 도서관 책을 한 권 훔칠 뻔한 적이 있었는데…'], ['손님', '이런 날은 와인이지. 붉은 걸로.'], ['단골', '잭 아저씨 술은 맛있는데 안주가 부실해.'],
    ['손님', '묘지 쪽에서 밤마다 안개가 짙어진다던데, 알고들 있나?', 8], ['취객', '검은 외투를 입은 놈이 도서관을 기웃거렸다고… 내 눈으로 봤다니까!', 8],
    ['순찰병', '요즘 지하 쪽 순찰이 두 배로 늘었어. 이유는 나도 몰라.', 5], ['손님', '이단이니 뭐니, 나는 무서워서 술맛이 안 나.', 20], ['여행자', '하벨란트 광산이 폐쇄됐다는 소문, 사실이야?', 41]
  ]
};
let chatTimer = 0;
function chatTick(){
  chatTimer = setTimeout(chatTick, 5500 + Math.random() * 4500);
  try {
    if (!S || $('#game').classList.contains('hidden') || dlgActive) return;
    const kind = S.place === 'inn' && S.room === 'innHall' ? 'inn' : S.place === 'tavern' ? 'tavern' : null; if (!kind) return;
    if (OVS.some(q => !$(q).classList.contains('hidden'))) return;
    const pool = CHAT[kind].filter(c => (c[2] || 0) <= S.step); const c = pool[Math.floor(Math.random() * pool.length)];
    let box = $('#chatter'); if (!box) { box = el('div'); box.id = 'chatter'; $('#game').appendChild(box); }
    if (box.children.length >= 2) return;
    const b = el('div', 'chat', `<b>${c[0]}</b> ${c[1]}`); b.style.left = (140 + Math.random() * 760) + 'px'; b.style.top = [300, 345, 390][Math.floor(Math.random() * 3)] + 'px';
    box.appendChild(b); setTimeout(() => b.remove(), 5200);
  } catch (e) {}
}
setTimeout(chatTick, 6000);
const GUEST = [
  '동부 시장 곡물상 하이든 — 올가을 밀 값이 올랐습니다. 회관 곳간 문을 좀 열어 주세요.',
  '광장 빵집 마르타 — 새벽마다 도서관 쪽에서 종이 한 번 더 울리는 것 같아요. 저만 그런가요?',
  '방앗간 집 아들 토비 — 회관 계단 난간에 낙서한 사람은 자수하세요. (저 아님)',
  '순찰병 K — 야간 순찰 중 졸음 방지용 차 선물은 언제든 환영입니다.',
  '이름 없음 — 검은 외투를 입은 사람이 도서관 앞을 서성이더라는 이야기를 들었습니다.',
  '주점 단골 N — 잭 아저씨 술은 맛있지만 외상은 안 받는다. 명심할 것.',
  '여행자 리안 — 여관 수프가 이 마을 최고입니다. 빵이랑 같이 드세요.',
  '목수 보르크 — 회관 지붕 수리를 신청합니다. 비 오면 서기 책상으로 물이 샙니다.',
  '꼬마 시슬리 — 도서관에서 책 모서리를 접었어요. 사서님 죄송해요.',
  '이름 없음 — 우물물을 길어 마시면 속이 편해진다던데 정말인가요?',
  '약초꾼 견습 — 올해는 약초 밭이 잘 됐습니다. 정화 약초는 시장에서 구하세요!',
  '주민 일동 — 마을 회의 때 의자를 더 놓아 주세요. 서서 듣기 힘듭니다.',
  '이름 없음 — 회관 종소리가 예전보다 조금 낮아진 것 같다. 기분 탓일까.'
];
function openGuestbook(){
  if (dlgActive) return;
  const pool = GUEST.slice(), pick = [];
  while (pick.length < 3) pick.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
  run([N('회관 한쪽에 놓인 방명록을 펼친다. 오가는 사람들이 남긴 글이 빼곡하다.'), ...pick.map(t => N(t)), N('마지막 장까지 넘기고 방명록을 덮었다.')]);
}
function wellDraw(){
  const W = (S.well && S.well.day === S.day) ? S.well.n : 0;
  if (W >= (hasSk('bucket') ? 6 : 4)) { toast('오늘은 길어 올릴 만큼 길었다. 우물이 다시 차오를 때까지 기다리자'); return; }
  if (S.mp < 2) { toast('기력이 부족하다. 쉬거나(R) 먹을 것으로 기력을 채우자', 'bad'); return; }
  startInnGame('well', () => wellFill());
}
function jobWell(tok, onDone){
  $('#jobTitle').textContent = '우물 물 긷기'; $('#jobInfo').textContent = '물에 닿을 때 누르세요 (스페이스)';
  const st = $('#jobStage'); st.innerHTML = '<div id="wShaft"><div id="wWater"></div><div id="wRope"></div><div id="wBucket"></div></div><div id="wBtns"><button class="hb" id="wUp">▲ W 꾹</button><button class="hb" id="wGo">내리기!</button></div>';
  const H = 230, bh = 30, wz0 = 104, wz1 = 150;
  let phase = 1, y = 0, dir = 1, speed = 150, ts = 0, alive = true, prog = 0, held = false;
  const bk = $('#wBucket'), rope = $('#wRope'), place = v => { bk.style.top = v + 'px'; rope.style.height = v + 'px'; };
  const setBtns = () => { $('#wUp').style.display = phase === 2 ? '' : 'none'; $('#wGo').style.display = phase === 1 ? '' : 'none'; };
  const stop = () => { alive = false; document.removeEventListener('keydown', key, true); document.removeEventListener('keyup', keyup, true); };
  const loop = now => { if (!alive || !jobAlive(tok)) { stop(); return; }
    const dt = Math.min(.05, (now - ts) / 1000); ts = now;
    if (phase === 1) { y += dir * speed * dt; if (y >= H - bh) { y = H - bh; dir = -1; } if (y <= 0) { y = 0; dir = 1; } place(y); }
    else if (phase === 2) {
      prog = Math.max(0, Math.min(1, prog + (held ? .6 : -.15) * dt)); place((wz0 + 14) * (1 - prog));
      $('#wUp').classList.toggle('held', held); $('#jobMsg').textContent = held ? '끌어올리는 중…' : (prog > 0 ? '손을 떼면 두레박이 천천히 내려가요!' : '');
      if (prog >= 1) { phase = 3; stop(); $('#jobMsg').textContent = '찰랑! 올렸다!'; setTimeout(() => { if (!jobAlive(tok)) return; showOv(null); onDone(); }, 800); return; }
    }
    requestAnimationFrame(loop); };
  const drop = () => { if (phase !== 1) return;
    if (y >= wz0 && y <= wz1) { phase = 2; place(wz0 + 14); $('#jobMsg').textContent = '철퍼덕! 이제 W를 꾹 눌러 끌어올리자'; $('#jobInfo').textContent = 'W를 꾹 누르면 올라가고, 떼면 내려가요.'; setBtns(); }
    else { $('#jobMsg').textContent = y < wz0 ? '물에 닿지 않았어요! 다시!' : '너무 깊이 처박았어요! 다시!'; } };
  const key = e => { const c = e.code;
    if (c === 'Space' || c === 'Enter') { e.preventDefault(); e.stopPropagation(); if (phase === 1) drop(); }
    else if (c === 'KeyW' || c === 'ArrowUp') { e.preventDefault(); e.stopPropagation(); if (phase === 2) held = true; } };
  const keyup = e => { if (e.code === 'KeyW' || e.code === 'ArrowUp') { held = false; } };
  document.addEventListener('keydown', key, true); document.addEventListener('keyup', keyup, true);
  $('#wGo').onclick = drop;
  const up = $('#wUp'); up.onpointerdown = ev => { held = true; try { up.setPointerCapture(ev.pointerId); } catch (e) {} }; up.onpointerup = up.onpointercancel = () => { held = false; };
  setBtns(); place(0); requestAnimationFrame(t => { ts = t; loop(t); });
}
function wellFill(){
  const W = (S.well && S.well.day === S.day) ? S.well : (S.well = { day:S.day, n:0 });
  if (W.n >= (hasSk('bucket') ? 6 : 4)) { toast('오늘은 길어 올릴 만큼 길었다. 우물이 다시 차오를 때까지 기다리자'); return; }
  if (S.mp < 2) { toast('기력이 부족하다. 쉬거나(R) 먹을 것으로 기력을 채우자', 'bad'); return; }
  W.n++; useMP(2); addItem('water'); CNT().well = (CNT().well || 0) + 1; toast(`오늘 길은 생수 ${W.n}/${hasSk('bucket') ? 6 : 4}`); advance(1);
}
/* ---- 잠자기: 한 칸씩 천천히 시간이 흐르고, 언제든 깨어날 수 있다 ---- */
let sleeping = null;
const DREAMS = [
  ['책들이 두 발로 걸어 다니며 대출증을 요구한다. 아무도 반납하지 않는다.'], ['린이 거대한 오믈렛을 타고 하늘을 난다. 아래에서 이렐이 반납 기한을 외친다.'], ['하그가 도서관 현관에서 고양이 한 마리에게 진지하게 경례를 하고 있다.'],
  ['술집 맥주잔이 말을 건다. "나를 마시면 외상이야."'], ['우물 속에서 두레박이 끝없이 올라온다. 아무리 당겨도 물이 아니라 책이 딸려 나온다.'], ['노엘이 별빛으로 차를 우린다. 한 모금에 모든 문장이 읽히는데, 깨어나자 하나도 기억나지 않는다.'],
  ['노라의 밭에서 이끼가 자라 도서관을 덮는다. 사서들이 박수를 친다.'], ['시장 상인이 크로 대신 오리를 거슬러 준다. 오리는 영수증을 요구한다.'], ['여관 침대가 한없이 길어진다. 끝에서 누군가 아침 식사를 들고 손을 흔든다.'],
  ['지하 계단이 한없이 이어진다. 아래에서 누군가 이름을 부른다. 아니, 이름이 아닌 소리다.', 5], ['검은 외투의 그림자가 서가 사이를 걷는다. 돌아보면 빈 책장뿐이다.', 8], ['묘지의 안개 속에서 종소리가 난다. 교회는 오래전에 종을 떼어 냈는데.', 14],
  ['이름 없는 책이 저절로 펼쳐진다. 첫 줄이 내 손글씨다.', 20], ['유적 벽의 문양이 눈을 깜빡인다. 눈꺼풀이 석판이다.', 41]
];
function startSleep(o){
  if (sleeping) return;
  sleeping = Object.assign({ n:0, startMp:S.mp }, o);
  { const pool = DREAMS.filter(d => (d[1] || 0) <= S.step); const dd = $('#sleepDream'); if (dd) { dd.textContent = ''; dd.classList.remove('on'); } if (Math.random() < .4) { const pick = pool[Math.floor(Math.random() * pool.length)][0]; sleeping.dreamT = setTimeout(() => { if (!sleeping) return; const e = $('#sleepDream'); e.textContent = '꿈 — ' + pick; e.classList.add('on'); sleeping.dreamed = pick; }, 2500 + Math.random() * 3500); } }
  $('#sleep').classList.remove('hidden'); $('#sleepLabel').textContent = o.label || '잠이 들었다'; { const b = $('#sleepSkip'); b.disabled = false; b.textContent = '⏩ 건너뛰기'; } updSleep();
  sleeping.timer = setInterval(sleepStep, 1300);
}
function updSleep(){
  $('#sleepTime').textContent = `${S.day}일차 · ${DAYS[(S.day - 1) % 7]}요일 · ${isDay() ? '낮' : '밤'}`;
  $('#sleepMp').style.width = S.mp + '%'; $('#sleepMpTxt').textContent = `기력 ${S.mp} / 100`;
}
function sleepStep(){
  if (!sleeping) return;
  const before = S.phase; S.mp = Math.min(100, S.mp + sleeping.mp + (hasSk('deep') ? 2 : 0) + (hasSk('redesign') ? 2 : 0)); advance(1); sleeping.n++; updSleep();
  if ((sleeping.until === 'dawn' && before === 'night' && S.phase === 'day') || (sleeping.until === 'dusk' && before === 'day' && S.phase === 'night') || (typeof sleeping.until === 'number' && sleeping.n >= sleeping.until)) endSleep(true);
}
function skipSleep(){ if (!sleeping || sleeping.fast) return; sleeping.fast = true; clearInterval(sleeping.timer); sleeping.timer = setInterval(sleepStep, 130); const b = $('#sleepSkip'); b.disabled = true; b.textContent = '⏩ 감는 중…'; }
function endSleep(done){
  if (!sleeping) return; clearInterval(sleeping.timer); clearTimeout(sleeping.dreamT); const o = sleeping; sleeping = null; if (o.dreamed) { S.dreams = (S.dreams || 0) + 1; }
  $('#sleep').classList.add('hidden');
  if (done && o.breakfast) { S.mp = Math.min(100, S.mp + 15); toast('여관의 아침 식사 · 기력 <b>+15</b>', 'good'); }
  toast(done ? (o.until === 'dawn' ? '아침이 밝았다. 푹 잤다.' : o.until === 'dusk' ? '어느새 저녁이다. 몸이 한결 가볍다.' : '개운하게 눈을 떴다.') + ` (기력 ${o.startMp} → ${S.mp})` : `잠에서 깼다. (기력 ${o.startMp} → ${S.mp})`, 'good');
  renderAll();
}
/* ---- 보관함 ---- */
function openStash(){ renderStash(); showOv('#ovStash'); }
const ST_MAX = 40; let stPage = 0, stDrag = null;
function renderStash(){
  S.stash = S.stash || {};
  const bag = $('#stBag'), box = $('#stBox'); bag.innerHTML = ''; box.innerHTML = '';
  const info = $('#stInfo'), def = '칸을 클릭하면 1개, Shift+클릭하면 전부 옮깁니다.';
  const cell = (id, n, side) => {
    const c = el('div', 'stc' + (id ? '' : ' empty'));
    if (id) { const it = ITEMS[id]; c.innerHTML = ic(it.ic) + (n > 1 ? `<em>${n}</em>` : '');
      c.onmouseenter = () => { info.innerHTML = `<b>${it.n}</b> ×${n} <span>${it.d}</span>`; }; c.onmouseleave = () => { info.textContent = def; };
      c.onclick = e => moveStash(id, side, e.shiftKey);
      c.draggable = true;
      c.ondragstart = e => { stDrag = { id, side, all: e.shiftKey }; e.dataTransfer.effectAllowed = 'move'; try { e.dataTransfer.setData('text/plain', id); } catch (_) {} c.classList.add('dragging'); };
      c.ondragend = () => { stDrag = null; c.classList.remove('dragging'); document.querySelectorAll('.st-col').forEach(x => x.classList.remove('dropok')); } }
    return c; };
  const bk = itemList().filter(id => !ITEMS[id].quest), pages = Math.max(1, Math.ceil(INV_MAX / 24)); stPage = Math.min(stPage, pages - 1);
  for (let i = 0; i < 24; i++) { const id = bk[stPage * 24 + i]; bag.appendChild(cell(id, id && S.items[id], 'bag')); }
  $('#stPgN').textContent = `${stPage + 1}/${pages}`; $('#stPrev').disabled = stPage <= 0; $('#stNext').disabled = stPage >= pages - 1;
  $('#stPrev').onclick = () => { stPage--; renderStash(); }; $('#stNext').onclick = () => { stPage++; renderStash(); };
  const sk = Object.keys(S.stash).filter(k => S.stash[k] > 0);
  for (let i = 0; i < ST_MAX; i++) { const id = sk[i]; box.appendChild(cell(id, id && S.stash[id], 'box')); }
  $('#stCnt').textContent = `${sk.length} / ${ST_MAX}칸`; info.textContent = def;
  const tab = $('#stCraftTab'); if (tab) { if (!tab.firstElementChild || tab.firstElementChild.tagName !== 'IMG') tab.insertAdjacentHTML('afterbegin', ic('cauldron')); tab.onclick = () => openCraft(); }
  [['bag', bag], ['box', box]].forEach(([side, el0]) => { const col = el0.closest('.st-col');
    col.ondragover = e => { if (stDrag && stDrag.side !== side) { e.preventDefault(); col.classList.add('dropok'); } };
    col.ondragleave = e => { if (!col.contains(e.relatedTarget)) col.classList.remove('dropok'); };
    col.ondrop = e => { e.preventDefault(); col.classList.remove('dropok'); if (stDrag && stDrag.side !== side) { const d = stDrag; stDrag = null; moveStash(d.id, d.side, d.all || e.shiftKey); } }; });
}
function moveStash(id, side, all){
  if (side === 'bag') { const n = all ? S.items[id] : 1;
    if (!S.stash[id] && Object.keys(S.stash).filter(k => S.stash[k] > 0).length >= ST_MAX) { toast('보관함이 가득 찼다', 'bad'); return; }
    S.items[id] -= n; if (!S.items[id]) { delete S.items[id]; if (S.sel === id) S.sel = null; } S.stash[id] = (S.stash[id] || 0) + n; }
  else { if (itemList().length >= INV_MAX && !S.items[id]) { toast('가방이 가득 찼다', 'bad'); return; } const n = all ? S.stash[id] : 1; S.stash[id] -= n; if (!S.stash[id]) delete S.stash[id]; S.items[id] = (S.items[id] || 0) + n; }
  renderStash(); renderInv(); renderQuick();
}
function opDone(key, title, text){
  O()[key] = true; addJ(title, text);
  const n = ['mari', 'nora', 'jack'].filter(k => O()[k]).length; toast(`주민 의견 수집 <b>${n}/3</b>`, 'item');
  if (n >= 3) { S.step = 14; toast('벤데트에게 돌아가 도서관의 결정을 전하자', 'item'); }
}
function clueDone(k){
  const g = (C().g = C().g || {}); g[k] = true;
  if (Object.keys(g).length >= 3 && S.step === 17) {
    run([N('세 가지 흔적이 하나의 모양을 만든다. 리본, 지워진 이름, 멈춘 발자국. 누군가의 기억이 이곳에 묶여 있다.'), L('player', '…밤에 나타나던 그 소년, 에녹이 이 모든 것의 중심에 있어. 직접 만나서 물어봐야 해.'),
      FX(() => { S.step = 18; addJ('아이의 흔적', '푸른 리본, 이름이 지워진 비석, 멈춘 발자국. 에녹이 이 묘지에 묶여 있다. 밤의 묘지에서 직접 만나 봐야 한다.'); })]);
  }
}
function testimony(){ const n = ['rin','irel','hag'].filter(k => S.w[k]).length; toast(`증언 수집 <b>${n}/3</b>`, 'item'); }
function maybeDone(){ if (S.step === 8 && S.w.rin && S.w.irel && S.w.hag) { S.step = 8.5; return true; } return false; }
function runAndCheck(script){
  run(script, () => { if (maybeDone()) run(SC.done); });
}

/* ---------------- 장면 구성: 인물/조사 지점/출구 ---------------- */
const ROOM_EXITS = {
  lobby:   [{ to:'town', side:'L', label:'마을로 나가기' }, { to:'records', side:'R', label:'기록 보관소' }, { to:'cellar', side:'D', label:'지하 계단' }, { to:'desk', side:'U', label:'대출 · 반납 데스크' }],
  desk:    [{ to:'lobby', side:'D', label:'로비로' }],
  deep:    [{ to:'cellar', side:'U', label:'도서관 지하로' }, { to:'mural', side:'R', label:'벽화 앞으로', cond:() => S.step >= 39 }],
  mural:   [{ to:'deep', side:'L', label:'심층부 중앙홀로' }],
  chVault: [{ to:'chIn', side:'L', label:'예배당으로' }],
  records: [{ to:'lobby', side:'L', label:'로비' }, { to:'ancient', side:'R', label:'고대 문서 열람실' }],
  ancient: [{ to:'records', side:'L', label:'기록 보관소' }, { to:'vault', side:'R', label:'금서 보관소' }, { to:'lab', side:'U', label:'노엘의 연구실', cond:() => S.step >= 30 }],
  lab:     [{ to:'ancient', side:'D', label:'고대 문서 열람실' }],
  innFront: [{ to:'town', side:'L', label:'주거 구역 지도로' }],
  innHall: [{ to:'innFront', side:'D', label:'여관 밖으로' }, { to:'innRoom', side:'R', label:'객실로' }],
  innRoom: [{ to:'innHall', side:'L', label:'식당으로' }],
  chFront: [{ to:'town', side:'L', label:'마을 지도로' }, { to:'chIn', side:'U', label:'예배당으로' }, { pl:'grave', to:'graveyard', side:'R', label:'교회 옆 묘지' }],
  chIn:    [{ to:'chFront', side:'D', label:'교회 앞으로' }, { to:'chVault', side:'R', label:'보관실로', cond:() => S.step >= 35 }],
  graveyard: [{ pl:'church', to:'chFront', side:'L', label:'교회 앞으로' }, { to:'ruin', side:'R', label:'묘지 뒤 폐가', cond:() => S.step >= 27 }, { to:'town', side:'D', label:'마을 지도로' }],
  ruin:    [{ to:'graveyard', side:'L', label:'묘지로' }],
  vault:   [{ to:'ancient', side:'L', label:'고대 문서 열람실' }],
  cellar:  [{ to:'lobby', side:'U', label:'로비로 올라가기' }, { to:'deep', side:'D', label:'도서관 심층부', cond:() => S.step >= 38 }]
};
function placeQuest(id){ if (!S) return false;
  if (id === 'residence') return placeQuest('home');
  if (lockMsg(id)) return false;
  if (PLACE_ROOMS[id]) return pendingRooms(id).size > 0;
  if ((id === 'market' || id === 'hall' || id === 'square') && !isDay() && id !== 'square') return false;
  if (id === 'tavern' && isDay()) return false;
  return actionsFor(id, null).some(a => a.isNew && !a.off && !a.side); }
const questElsewhere = () => Object.keys(PLACES).some(id => id !== S.place && placeQuest(id));
function pendingRooms(place = S && S.place){ const out = new Set(); if (!S || !PLACE_ROOMS[place]) return out;
  PLACE_ROOMS[place].forEach(r => { if (ROOMS[r].dayOnly && !isDay()) return; if (actionsFor(place, r).some(a => a.isNew && !a.off && !a.side)) out.add(r); }); return out; }
function leadsToQuest(from, to){ const pend = pendingRooms(); const seen = new Set([from]); const st = [to];
  while (st.length) { const x = st.pop(); if (seen.has(x) || x === 'town') continue; if (ROOMS[x] && ROOMS[x].dayOnly && !isDay()) continue; seen.add(x); if (pend.has(x)) return true; (ROOM_EXITS[x] || []).filter(e => !e.pl && (!e.cond || e.cond())).forEach(e => st.push(e.to)); } return false; }
Object.assign(ROOMS, {
  garden:  { n:'정원', bg:'scenes/housefront.webp', tall:true, d:'높은 석축과 울타리로 둘러싼 사서의 집.' },
  bedroom: { n:'2층 · 침실', bg:'scenes/homeroom.webp', px:true, d:'낡았지만 포근한 침대가 놓인 사서의 침실.' },
  living:  { n:'1층 · 거실', bg:'scenes/living.webp', d:'벽난로 불빛이 따뜻한 거실. 소파에서 쉬거나 손님을 맞을 수 있다.' },
  kitchen: { n:'1층 · 부엌', bg:'scenes/kitchen.webp', d:'화덕에 불이 일렁이는 아늑한 부엌. 직접 요리를 하고 손님을 맞을 수 있다.' },
  study:   { n:'2층 · 서재', bg:'scenes/study.webp', d:'책과 기록을 쌓아 두는 사서의 서재. 모아 둔 물건은 보관함에 넣어 둘 수 있다.' }
});
Object.assign(ROOM_EXITS, {
  garden:  [{ to:'town', side:'R', label:'주거 구역 지도로' }],
  living:  [{ to:'garden', side:'L', label:'집 밖으로' }, { to:'kitchen', side:'R', label:'부엌' }, { to:'study', side:'U', label:'2층으로' }],
  kitchen: [{ to:'living', side:'L', label:'거실' }],
  study:   [{ to:'living', side:'D', label:'1층 거실로' }, { to:'bedroom', side:'R', label:'침실' }],
  bedroom: [{ to:'study', side:'L', label:'서재' }]
});
Object.assign(ROOM_EXITS, {
  hvGate:  [{ to:'town', side:'L', label:'하벨란트 지도로' }, { to:'hvInner', side:'U', label:'유적 내부로', cond:() => S.step >= 45 }],
  hvInner: [{ to:'hvGate', side:'D', label:'유적 입구로' }, { to:'hvHall', side:'R', label:'기억의 전당', cond:() => S.step >= 46 }],
  hvHall:  [{ to:'hvInner', side:'L', label:'유적 내부로' }]
});
const LIB_ROOMS = ['lobby', 'records', 'cellar', 'ancient', 'vault', 'lab'];
function hasRooms(p){ return !!PLACE_ROOMS[p]; }
function exitsFor(){
  if (!hasRooms(S.place)) return [{ to:'town', side:'L', label: PLACES[S.place] && PLACES[S.place].map === 'home' ? '주거 구역 지도로' : PLACES[S.place] && PLACES[S.place].map === 'havel' ? '하벨란트 지도로' : '마을 지도로' }];
  const ex = ROOM_EXITS[S.room].filter(e => !e.cond || e.cond());
  if (S.place !== 'library') return ex;
  // 밤에 닫히는 방 안에 있을 때는 로비로 바로 나갈 수 있는 출구를 하나 더 둔다
  if (!isDay() && ROOMS[S.room].dayOnly && !ex.some(e => e.to === 'lobby')) ex.push({ to:'lobby', side:'D', label:'로비로 서둘러 나가기' });
  return ex;
}
function sceneNote(){
  if ((S.place === 'hall') || (S.place === 'church' && S.room === 'chIn')) return '화면을 누른 채 좌우로 끌면 회관 안을 둘러볼 수 있다';
  if (S.place === 'library' && !isDay()) return S.room === 'cellar' ? '지하 복도에는 야간 순찰 중인 하그가 있다' : '밤에는 안쪽 방이 닫힌다 (낮 한정)';
  return '';
}
function actionsFor(p = S.place, r = S.room){
  const A = [], day = isDay();
  const npc = (id, x, y, sub, fn, off, isNew) => A.push({ kind:'npc', id, name:NAMES[id], x, y, sub, fn, off, isNew });
  const spot = (name, icon, x, y, sub, fn, off, isNew) => A.push({ kind:'spot', name, icon, x, y, sub, fn, off, isNew });
  const needMP = n => { n = hasSk('tidy') ? Math.max(1, n - 2) : n; if (S.mp < n) { toast('기력이 부족하다. 쉬거나(R) 정화 약초를 사용하세요', 'bad'); return false; } return true; };
  if (p === 'library') {
    if (r === 'lobby') {
      if (day) {
        npc('rin', 640, 462, S.step === 1 ? '무언가 급해 보인다' : S.step === 9 ? '광장 분위기가 이상하다고 한다' : S.step === 47 ? '설계 메모를 함께 분석하자' : S.step === 32 ? '이렐의 말을 전하자' : (S.step === 8 && !S.w.rin ? '증언을 들어 보자' : '초보 사서 · 매일 로비'),
          () => { if (S.step === 1) runAndCheck(SC.rin1); else if (S.step === 9) runAndCheck(SC.ch1Rin0); else if (S.step === 32) runAndCheck(SC.ch4Rin0); else if (S.step === 47) runAndCheck(SC.hvAnalyze); else if (S.step === 8 && !S.w.rin) runAndCheck(SC.wRin); else idleTalk('rin'); },
          !S.seen.intro, S.step === 1 || S.step === 9 || S.step === 32 || S.step === 47 || (S.step === 8 && !S.w.rin));
      } else if (!S.seen.enoch) { spot('서가 사이의 기척', 'candle', 600, 478, '밤에만 나타나는 무언가가 있다', () => runAndCheck(SC.enoch), false, true); A[A.length-1].side = true; }
      else spot('서가 사이', 'candle', 600, 478, '에녹의 모습은 보이지 않는다', () => { toast('서가 사이는 조용하다'); advance(1); });
    }
    if (r === 'records' && day) {
      npc('irel', 490, 462, S.step === 41 ? '하벨란트 출발을 알리자' : S.step === 2 ? '지시를 받아야 한다' : S.step === 4 ? '조사 결과를 보고하자' : S.step === 8 && !S.w.irel ? '증언을 들어 보자' : '수석 사서 · 매일 도서관',
        () => { if (S.step === 2) runAndCheck(SC.irel1); else if (S.step === 4) runAndCheck(SC.irel2); else if (S.step === 8 && !S.w.irel) runAndCheck(SC.wIrel); else if (S.step === 31) runAndCheck(SC.irelFinal); else if (S.step === 36) runAndCheck(SC.ch4Irel); else if (S.step === 40) runAndCheck(SC.ch4End); else if (S.step === 41) runAndCheck(SC.ch5Go); else idleTalk('irel'); },
        S.step < 2, S.step === 41 || S.step === 2 || S.step === 4 || (S.step === 8 && !S.w.irel) || S.step === 31 || S.step === 36 || S.step === 40);
      spot('열람 대장', 'ledger', 770, 490, S.step === 3 ? '기력 5 소모 · 지워진 기록이 있을지 모른다' : (S.step < 3 ? '아직 확인할 때가 아니다' : '이미 조사했다'),
        () => { if (S.step !== 3) { toast('지금은 더 확인할 것이 없다'); return; } if (needMP(5)) runAndCheck(SC.records); }, S.step !== 3, S.step === 3);
    }
    if (r === 'records' && day) { const dn = !!C5().bk.chron; spot('『봉인사 연대기』', 'book', 640, 505, dn ? '이미 읽었다' : (S.step === 48 ? '기력 4 소모 · 봉인의 내력을 읽는다' : '지금은 확인할 이유가 없다'), () => { if (S.step !== 48 || dn) { toast('지금은 더 확인할 것이 없다'); return; } if (needMP(4)) runAndCheck(SC.hvBook_chron); }, S.step !== 48 || dn, S.step === 48 && !dn); }
    if (r === 'ancient' && day) { const dn = !!C5().bk.dict; spot('『고대 문장 사전』', 'book', 930, 495, dn ? '이미 읽었다' : (S.step === 48 ? '기력 4 소모 · 하벨란트 문장을 대조한다' : '지금은 확인할 이유가 없다'), () => { if (S.step !== 48 || dn) { toast('지금은 더 확인할 것이 없다'); return; } if (needMP(4)) runAndCheck(SC.hvBook_dict); }, S.step !== 48 || dn, S.step === 48 && !dn); }
    if (r === 'vault' && day) { const dn = !!C5().bk.mech; spot('『기계식 봉인 문헌』', 'book', 930, 495, dn ? '이미 읽었다' : (S.step === 48 ? '기력 4 소모 · 봉인 장치의 도면을 살핀다' : '지금은 확인할 이유가 없다'), () => { if (S.step !== 48 || dn) { toast('지금은 더 확인할 것이 없다'); return; } if (needMP(4)) runAndCheck(SC.hvBook_mech); }, S.step !== 48 || dn, S.step === 48 && !dn); }
    if (r === 'cellar') {
      npc('hag', 500, 466, S.step === 8 && !S.w.hag ? '증언을 들어 보자' : '경비원 · 주야 순찰',
        () => { if (S.step === 8 && !S.w.hag) runAndCheck(SC.wHag); else idleTalk('hag'); }, S.step < 5, S.step === 8 && !S.w.hag);
      spot('꺼진 감시 수정', 'crystal', 780, 490, S.step === 5 ? '기력 8 소모 · 하그와 함께 흔적을 찾는다' : (S.step < 5 ? '아직 내려올 때가 아니다' : '이미 조사했다'),
        () => { if (S.step !== 5) { toast('지금은 더 확인할 것이 없다'); return; } if (needMP(8)) runAndCheck(SC.cellar); }, S.step !== 5, S.step === 5);
    }
    if (r === 'ancient' && day) npc('noel', 640, 462, S.step === 49 ? '봉인식을 함께 연습하자' : S.step === 6 ? '파편을 보여 주자' : '금서 해석가 · 주간',
        () => { if (S.step === 6) runAndCheck(SC.noel1); else if (S.step === 19) runAndCheck(SC.noelDecode); else if (S.step === 26) runAndCheck(S.items.seal ? SC.noelPlan : SC.noelNoSeal); else if (S.step === 29) runAndCheck(SC.noelBait); else if (S.step === 37) runAndCheck(SC.ch4Noel); else if (S.step === 49) { if (needMP(6)) runAndCheck(SC.hvPractice); } else idleTalk('noel'); }, S.step < 6, S.step === 49 || S.step === 6 || S.step === 19 || S.step === 26 || S.step === 29 || S.step === 37);
    if (r === 'vault' && day) spot('금서 보관소', 'book', 640, 480, S.step === 7 ? '기력 10 소모 · 노엘과 함께 조사한다' : (S.step < 7 ? '노엘과 먼저 이야기해야 한다' : '이미 조사했다'),
        () => { if (S.step !== 7) { toast('지금은 더 확인할 것이 없다'); return; } if (needMP(10)) runAndCheck(SC.vault); }, S.step !== 7, S.step === 7);
  }
  if (p === 'library' && r === 'desk' && day) {
    const dk = desk(), w = deskWork();
    dk.q.forEach((q, i) => { const v = VIS.find(x => x.k === q.t); npc(v.id, 830 + i * 140, 470, q.k === 'borrow' ? '책을 빌리러 왔다' : '책을 반납하러 왔다', () => openLoan(i), false, true); });
    spot('납품 · 검수', 'book', 470, 480, `납품·검수 (오늘 ${w.n}/3)`, () => { if (w.n >= 3) { toast('오늘 납품과 검수는 모두 끝났다. 내일 다시 오자', 'bad'); return; } runAndCheck(SC.deskWork); }, w.n >= 3, false);
    spot('대출 방명록', 'ledger', 290, 500, '누가 어떤 책을 빌렸는지 적어 둔 방명록', () => openLoanBook(), false, false);
  }
  if (p === 'library' && r === 'deep') {
    spot('심층부 중앙홀', 'crystal', 640, 520, S.step === 38 ? '기력 6 소모 · 노엘과 함께 마력의 흐름을 살핀다' : (S.step < 38 ? '아직 내려올 이유가 없다' : '이미 조사했다'),
      () => { if (S.step !== 38) { toast('지금은 더 확인할 것이 없다'); return; } if (needMP(6)) runAndCheck(SC.ch4Deep); }, S.step !== 38, S.step === 38);
  }
  if (p === 'library' && r === 'mural') {
    spot('금이 간 봉인 문양', 'scroll', 640, 430, S.step === 39 ? '기력 12 소모 · 벽화의 문양을 노트에 옮긴다' : (S.step < 39 ? '아직 볼 수 없다' : '이미 해석했다'),
      () => { if (S.step !== 39) { toast('지금은 더 확인할 것이 없다'); return; } if (needMP(12)) runAndCheck(SC.ch4Mural); }, S.step !== 39, S.step === 39);
  }
  if (p === 'church' && r === 'chVault') {
    spot('잠긴 서류함', 'lock', 520, 500, S.step === 35 ? '기력 10 소모 · 복제 열쇠로 안쪽 상자를 연다' : (S.step < 35 ? '열쇠가 없다' : '이미 조사했다'),
      () => { if (S.step !== 35) { toast('지금은 더 확인할 것이 없다'); return; } if (!S.items.vaultkey) { toast('열쇠 복제본이 필요하다', 'bad'); return; } if (needMP(10)) runAndCheck(SC.ch4Vault); }, S.step !== 35, S.step === 35);
  }
  if (p === 'library' && r === 'lab' && day) {
    npc('noel', 520, 462, S.step === 30 ? '문장 배열을 같이 확인하자' : '금서 해석가 · 연구실', () => idleTalk('noel'), false, false);
    spot('펼쳐 둔 문장 배열', 'scroll', 790, 480, S.step === 30 ? '기력 10 소모 · 책상 위 조각들을 맞춰 본다' : (S.step < 30 ? '아직 볼 수 없다' : '이미 확인했다'),
      () => { if (S.step !== 30) { toast('지금은 더 확인할 것이 없다'); return; } if (needMP(10)) runAndCheck(SC.labEntry); }, S.step !== 30, S.step === 30);
  }
  if (p === 'grave') {
    const night = !day;
    if (r === 'graveyard') {
      if (S.step === 16) spot('환청이 들리는 무덤', 'candle', 700, 470, night ? '기력 5 소모 · 귀를 기울여 본다' : '밤에만 소리가 들린다',
        () => { if (!night) { toast('낮의 묘지는 조용하다. 밤에 다시 오자'); return; } if (needMP(5)) runAndCheck(SC.graveWhisper); }, !night, night);
      if (S.step === 17) {
        const g = C().g || {};
        spot('무덤 위 푸른 리본', 'scroll', 430, 570, g.ribbon ? '이미 살펴보았다' : '기력 3 소모 · 낮은 무덤 위의 리본', () => { if (g.ribbon) { toast('이미 살펴보았다'); return; } if (needMP(3)) runAndCheck(SC.clueRibbon); }, !!g.ribbon, !g.ribbon);
        spot('이름이 닳은 비석', 'ledger', 900, 520, g.name ? '이미 살펴보았다' : '기력 3 소모 · 이름이 깎여 나간 비석', () => { if (g.name) { toast('이미 살펴보았다'); return; } if (needMP(3)) runAndCheck(SC.clueName); }, !!g.name, !g.name);
        spot('작은 발자국', 'pin', 560, 500, g.steps ? '이미 살펴보았다' : '기력 3 소모 · 흙길 위의 발자국', () => { if (g.steps) { toast('이미 살펴보았다'); return; } if (needMP(3)) runAndCheck(SC.clueSteps); }, !!g.steps, !g.steps);
      }
      if (S.step === 18) { if (night) npc('enoch', 860, 470, '푸른 리본을 맨 소년이 기다린다', () => runAndCheck(SC.enochGrave), false, true); else spot('소년은 보이지 않는다', 'candle', 860, 470, '밤에 다시 오면 만날 수 있을 것 같다', () => toast('에녹은 밤에만 모습을 드러낸다'), true, false); }
      if (S.step === 22) spot('파헤쳐진 흙', 'shard', 360, 540, '기력 6 소모 · 교회 담장 아래를 조사한다', () => { if (needMP(6)) runAndCheck(SC.graveScan); }, false, true);
      if (S.step === 23) { if (night) npc('enoch', 860, 470, '인장에 대해 물어보자', () => runAndCheck(SC.enochTruth), false, true); else spot('소년은 보이지 않는다', 'candle', 860, 470, '밤에 다시 오면 만날 수 있을 것 같다', () => toast('에녹은 밤에만 모습을 드러낸다'), true, false); }
    }
    if (r === 'ruin') {
      if (S.step === 27) spot('폐가 안쪽의 의식 흔적', 'shard', 640, 560, '기력 8 소모 · 접선 장소를 살핀다', () => { if (needMP(8)) runAndCheck(SC.ruinSearch); }, false, true);
      if (S.step === 28) npc('hag', 820, 520, '감시 기록을 보여 주려 한다', () => runAndCheck(SC.ruinWatch), false, true);
    }
  }
  if (p === 'church') {
    if (r === 'chFront') {
      if (S.step === 20) npc('hag', 470, 600, '교회 앞에서 기다리고 있다', () => runAndCheck(SC.hagChurch), false, true);
      if (S.step === 21) spot('정문 옆 석벽', 'shard', 620, 540, '기력 6 소모 · 금서의 반응이 느껴진다', () => { if (needMP(6)) runAndCheck(SC.churchScan); }, false, true);
    }
    if (r === 'chIn' && day) {
      npc('noel', 900, 470, S.step === 24 ? '인장을 보여 주자' : '금서 해석가', () => { if (S.step === 24) runAndCheck(SC.noelRinChurch); else idleTalk('noel'); }, false, S.step === 24);
      npc('rin', 1250, 470, S.step === 24 ? '노엘과 함께 기다린다' : '초보 사서', () => { if (S.step === 24) runAndCheck(SC.noelRinChurch); else idleTalk('rin'); }, false, S.step === 24);
      spot('제단 아래 문양', 'shard', 1080, 425, S.step === 25 ? '기력 8 소모 · 제단 계단 아래를 살핀다' : (S.step < 25 ? '아직 살펴볼 이유가 없다' : '이미 조사했다'),
        () => { if (S.step !== 25) { toast('지금은 더 확인할 것이 없다'); return; } if (needMP(8)) runAndCheck(SC.altarTrace); }, S.step !== 25, S.step === 25);
    }
  }
  if (p === 'home') {
    if (r === 'garden') spot('집 안으로', 'keyfx', 565, 475, S.step === 15 && !isDay() ? '집에 돌아와 침대에서 쉰다' : '현관문을 열고 들어간다', () => (S.step === 15 && !isDay()) ? goRoom('bedroom', 'R') : goRoom('living', 'L'), false, S.step === 15 && !isDay());
    if (r === 'garden') spot('우편함', 'scroll', 1010, 500, S.mail.read === S.day ? '오늘 편지는 읽었다' : '편지와 선물이 올 때가 있다', () => readMail(), S.mail.read === S.day, S.mail.read !== S.day);
    if (r === 'garden') spot('재배', 'herb', 800, 560, `재배 (오늘 ${FARM.reduce((a, f) => a + farmCount(f.id), 0)}/${FARM.reduce((a, f) => a + farmMax(f.id), 0)})`, () => openFarm(), FARM.every(f => farmDone(f.id)), false);
    if (r === 'bedroom') spot('침대', 'bolt', 640, 480, isDay() ? '낮잠을 잘 수 있다 (4칸)' : '아침까지 푹 잘 수 있다', () => { if (S.step === 15 && !isDay()) runAndCheck(SC.ch2Dream); else runAndCheck(SC.bed); }, false, S.step === 15 && !isDay());
    if (r === 'living') {
      spot('소파 · 휴식', 'coffee', 880, 500, `휴식 · 기력 +12 (오늘 ${S.sofa && S.sofa.day === S.day ? S.sofa.n : 0}/2)`, () => sofaRest(), false, false);
      spot('탁자 · 손님 초대', 'teacup', 600, 560, `손님 초대 (오늘 ${S.invite === S.day ? 1 : 0}/1)`, () => openInvite(), false, false);
    }
    if (r === 'kitchen') {
      spot('화덕 · 요리', 'flame', 1060, 470, '레시피대로 요리를 한다 (조합대와는 다른 요리 전용)', () => openCook(), false, false);
      spot('레시피 도감', 'book', 760, 470, '지금까지 익힌 요리를 본다', () => openCook(true), false, false);
    }
    if (r === 'study') {
      spot('보관함', 'case', 460, 480, '물건을 넣어 두거나 꺼낸다', () => openStash(), false, false);
      spot('조합대', 'cauldron', 640, 400, '재료를 섞어 음식·약물·향초를 만든다', () => openCraft(), false, false);
      spot('전화기', 'phone', 1010, 470, isDay() ? '마을 가게에 전화를 건다 (오늘의 입고·시세)' : '밤에는 운영하지 않는다 (부재중 메시지)', () => runAndCheck(isDay() ? SC.phone : SC.phoneNight), false, false);
      spot('책상 · 기록', 'book', 820, 480, '지금까지 모은 기록을 읽는다 (J)', () => openJournal(), false, false);
    }
  }
  if (p === 'inn') {
    if (r === 'innFront') spot('여관 안으로', 'keyfx', 695, 480, '문을 열고 여관 식당으로 들어간다', () => goRoom('innHall', 'U'), false, false);
    if (r === 'innHall') {
      spot('주문하기', 'bread', 760, 470, '메뉴판을 보고 음식과 음료를 주문한다', () => openMenu('inn'), false, false);
      spot('여관 일감', 'water', 520, 480, !isDay() ? '일감은 낮 한정' : innDay().work >= 2 ? '여관 일감 (오늘은 끝)' : `여관 일감 (오늘 ${innDay().work}/2)`, () => runAndCheck(!isDay() ? [N('주인은 손을 내저었다. "일감은 낮에 와요. 지금은 문 닫을 준비 중이라오."')] : innDay().work >= 2 ? [N('주인은 장부를 덮으며 웃었다. "오늘은 알바가 끝났어요. 내일 또 와요!"')] : SC.innJob), false, false);
      spot('소문', 'megaphone', 672, 250, '손님들이 흘리는 소문을 듣는다', () => runAndCheck(SC.innBoard), false, false);
      spot('주사위 내기', 'coin', 1000, 480, `주사위 내기 (오늘 ${innDay().dice}/6)`, () => runAndCheck(SC.innDice), false, false);
    }
    if (r === 'innRoom') spot('침대', 'bolt', 760, 480, isDay() ? '낮잠 12크로 (4칸)' : '하룻밤 20크로 · 아침 식사 포함', () => runAndCheck(SC.innRoom), false, false);
  }
  if (p === 'well') spot('우물', 'water', 640, 470, '물을 마시거나 길어 간다', () => runAndCheck(SC.well), false, false);
  if (p === 'market') {
    const wantM = S.step === 13 && !O().mari, wantN = S.step === 13 && !O().nora;
    npc('mari', 660, 462, wantM ? '마을 소식에 대한 의견을 들어 보자' : '잡화 상인 · 이야기하면 거래 창이 열린다', () => runAndCheck(wantM ? SC.opMari : SC.mari), false, wantM);
    spot('판매', 'coin', 450, 480, '시장 상인들에게 직접 만든 물건을 판다 (상인 전용 거래)', () => openStall(), false, false);
    npc('nora', 880, 462, wantN ? '밭 근처에도 소문이 돈다고 한다' : '농사 상인 · 약초와 씨앗', () => { if (wantN) runAndCheck(SC.opNora); else idleTalk('nora'); }, false, wantN);
  }
  if (p === 'hall' && day) spot('의뢰 게시판', 'scroll', 235, 500, '오늘의 의뢰 3건을 확인하고 수락한다', () => openBoard(), false, false);
  if (p === 'hall' && day) npc('bendet', 1079, 430, S.step === 11 ? '면담을 청하자' : '행정관 · 마을의 질서를 책임진다', () => { if (S.step === 11) runAndCheck(SC.ch1Bendet1); else idleTalk('bendet'); }, false, S.step === 11);
  if (p === 'hall') spot('방명록', 'ledger', 1925, 500, '마을 회관에 들른 사람들의 글을 읽는다 (심심풀이)', () => openGuestbook(), false, false);
  if (p === 'tavern') { const wantJ = S.step === 13 && !O().jack; npc('jack', 800, 462, wantJ ? '마을 회의에 대한 생각을 들어 보자' : '주점 주인 · 정보상', () => runAndCheck(wantJ ? SC.opJack : SC.jack), false, wantJ); }
  if (p === 'square') {
    if (day && (S.step === 33 || S.step === 34)) npc('rin', 500, 462, S.step === 33 ? '함께 온 린이 시민들을 살핀다' : '린이 눈짓으로 광장 구석을 가리킨다', () => toast(S.step === 33 ? '시민 세 사람의 이야기를 들어 보자' : '광장 구석을 수색해 보자'), false, false);
    if (day && S.step === 33) { const cz = C4().cit;
      spot('팔짱 낀 푸줏간 주인', 'pin', 360, 500, cz.a ? '이야기를 들었다' : '도서관을 노려보고 있다', () => { if (cz.a) { toast('이미 이야기를 들었다'); return; } runAndCheck(SC.ch4CitA); }, !!cz.a, !cz.a);
      spot('아이를 안은 어머니', 'pin', 700, 520, cz.b ? '이야기를 들었다' : '불안한 얼굴로 서 있다', () => { if (cz.b) { toast('이미 이야기를 들었다'); return; } runAndCheck(SC.ch4CitB); }, !!cz.b, !cz.b);
      spot('벤치의 늙은 석공', 'pin', 980, 500, cz.c ? '이야기를 들었다' : '광장의 석판을 쓰다듬고 있다', () => { if (cz.c) { toast('이미 이야기를 들었다'); return; } runAndCheck(SC.ch4CitC); }, !!cz.c, !cz.c); }
    if (day && S.step === 34) spot('광장 구석의 잡동사니', 'ledger', 900, 540, '기력 8 소모 · 의장의 시선을 피해 살펴본다', () => {
      if (S.mp < 8) { toast('기력이 부족하다. 쉬거나 먹을 것으로 채우자', 'bad'); return; }
      startClickAct({ title:'의장의 시선 피하기', icon:'ledger', need:6, btn:'지금!', hint:'감시가 등을 돌리는 순간, 초록 칸에서 누르세요!', doneText:'들키지 않았다!', onDone:() => { useMP(8); runAndCheck(SC.ch4Search); } }); }, false, true);
    if (day && S.step === 10) npc('rin', 500, 462, '함께 온 린이 불안한 얼굴이다', () => runAndCheck(SC.ch1Square), false, true);
    if (day && (S.step === 12 || S.step === 13 || S.step === 14)) npc('bendet', 640, 462, S.step === 12 ? '마을 회의가 시작되려 한다' : S.step === 13 ? '주민들의 이야기를 듣고 다시 오게' : '도서관의 결정을 전하자',
      () => { if (S.step === 12) runAndCheck(SC.ch1Meeting); else if (S.step === 14) runAndCheck(SC.ch1Decision); else toast('시장과 주점에서 주민 세 사람의 이야기를 먼저 들어 보자'); }, S.step === 13, S.step === 12 || S.step === 14);
    spot('광장의 소문', 'pin', 820, 482, S.step === 10 ? '사람들의 반응을 살핀다 (낮 한정)' : '사람들의 수군거림에 귀를 기울인다',
      () => { if (S.step === 10) { if (day) runAndCheck(SC.ch1Square); else { toast('밤이라 광장이 한산하다. 낮에 린과 함께 다시 살펴보자'); runAndCheck(SC.square); } } else runAndCheck(SC.square); }, false, S.step === 10 && day);
  }
  if (p && p.startsWith('hv')) {
    const c5 = C5(), sd = c5.sd, soft = () => { A[A.length - 1].side = true; };
    const noWork = () => toast('지금은 더 확인할 것이 없다');
    const gat = (key, nme, icon, x, y, item, n, prob, sub, nightOnly) => { const g = (sd.g = sd.g || {}); const used = (g[key] && g[key].d === S.day) ? g[key].n : 0, full = used >= 2, shut = nightOnly && isDay();
      spot(nme, icon, x, y, shut ? '밤 한정' : full ? '오늘은 더 없다' : `${sub} (오늘 ${used}/2)`, () => { if (shut || full) { toast(shut ? '밤 한정' : '오늘은 더 없다'); return; } if (!needMP(4)) return;
        startClickAct({ title:nme, icon, need:5, btn:'채집!', doneText:'채집했다!', onDone:() => { g[key] = { d:S.day, n:used + 1 }; if (Math.random() < prob) addItem(item, n); else toast('이번에는 허탕이다'); useMP(hasSk('tidy') ? 2 : 4); reward({ nature:1 }); advance(1); } }); }, shut || full, false); };
    if (p === 'hvTown') {
      if (S.step >= 43 && S.step <= 46) npc('rin', 330, 480, S.step === 43 ? '함께 마을을 둘러보자' : '마을에 남아 소문을 모으는 중', () => idleHv('rin'), false, false);
      npc('miner', 560, 470, c5.res.miner ? '폐광의 마지막 갱부' : '갱부의 이야기를 듣자', () => { if (S.step === 43 && !c5.res.miner) runAndCheck(SC.hvMiner); else idleHv('miner'); }, false, S.step === 43 && !c5.res.miner);
      npc('mineelder', 780, 470, c5.res.elder ? '광부 교단의 장로' : '교단 장로의 이야기를 듣자', () => { if (S.step === 43 && !c5.res.elder) runAndCheck(SC.hvElder); else idleHv('mineelder'); }, false, S.step === 43 && !c5.res.elder);
      npc('mute', 1000, 480, c5.res.mute ? '말을 잃은 주민' : '무언가 전하려 한다', () => { if (S.step === 43 && !c5.res.mute) runAndCheck(SC.hvMute); else idleHv('mute'); }, false, S.step === 43 && !c5.res.mute);
    }
    if (p === 'hvRuin') {
      if (r === 'hvGate') gat('silver', '은빛 광맥', 'shard', 1000, 520, 'silverore', 2, .5, '유적 외곽 · 은빛 광석');
      if (r === 'hvGate') npc('noel', 640, 470, S.step === 44 ? '입구의 마력 흔적을 함께 조사하자' : '금서 해석가 · 유적 조사 중', () => { if (S.step === 44) { if (needMP(8)) runAndCheck(SC.hvGate); } else idleHv('noel'); }, false, S.step === 44);
      if (r === 'hvInner') {
        const ins = c5.ins;
        [['mural', '봉인 문양 벽화', 'scroll', 450, 470, '기력 5 소모 · 네 개의 표식을 살핀다'], ['docs', '고문서 더미', 'book', 640, 505, '기력 5 소모 · 교단의 기록을 읽는다'],
         ['slab', '마모된 석판', 'ledger', 820, 490, '기력 5 소모 · 글자를 탁본으로 뜬다'], ['podium', '인장 단상', 'key', 1000, 480, '기력 5 소모 · 단상 위의 물건을 살핀다']].forEach(([k, nme, icon, x, y, sub]) => {
          const done = !!ins[k];
          spot(nme, icon, x, y, done ? '이미 조사했다' : (S.step === 45 ? sub : '아직 조사할 수 없다'), () => { if (S.step !== 45 || ins[k]) { noWork(); return; } if (needMP(5)) runAndCheck(SC['hvIns_' + k]); }, S.step !== 45 || done, S.step === 45 && !done);
        });
        if (S.step >= 45 && S.step <= 46) npc('noel', 300, 482, '금서 해석가 · 유적 조사 중', () => idleHv('noel'), false, false);
      }
      if (r === 'hvHall') {
        spot('기억의 전당 단상', 'scroll', 640, 470, S.step === 46 ? '기력 8 소모 · 단상 위의 메모를 살핀다' : (S.step < 46 ? '아직 접근할 수 없다' : '이미 조사했다'), () => { if (S.step !== 46) { noWork(); return; } if (needMP(8)) runAndCheck(SC.hvHall); }, S.step !== 46, S.step === 46);
        if (S.step <= 46) npc('noel', 330, 482, '금서 해석가 · 유적 조사 중', () => idleHv('noel'), false, false);
      }
    }
    if (p === 'hvLodge') {
      npc('miner2', 470, 482, !sd.lodge ? '무언가 찾는 눈치다' : !sd.pass ? '침상 밑 상자를 찾아 주기로 했다' : !sd.lodgeDone ? '허가증을 전해 주자' : '늙은 광부 · 숙소', () => { if (!sd.lodge) runAndCheck(SC.hvLodgeAsk); else if (sd.pass && !sd.lodgeDone) runAndCheck(SC.hvLodgeDone); else idleHv('miner2'); }, false, !sd.lodgeDone && (!sd.lodge || !!sd.pass)); soft();
      if (sd.lodge && !sd.pass) { spot('침상 밑 낡은 상자', 'bag', 860, 510, '기력 4 소모 · 허가증이 들어 있을지 모른다', () => { if (needMP(4)) runAndCheck(SC.hvLodgeBox); }, false, true); soft(); }
    }
    if (p === 'hvForest') {
      gat('radiant', '광휘삼 숲', 'bag', 1050, 470, 'radiant', 2, .6, '벌목 · 광휘삼 원목'); gat('sap', '수액 나무', 'flask', 330, 520, 'clearsap', 2, .7, '반투명 수액'); gat('moon', '달빛 버섯 군락', 'moss', 1130, 540, 'moonshroom', 1, .35, '밤 한정 · 달빛 버섯', true);
      if (!sd.rpart) { spot('흩어진 의식 도구', 'shard', 520, 500, '기력 4 소모 · 마력에 반응하는 부품이 있다', () => { if (needMP(4)) run(SC.hvForestTools); }, false, true); soft(); }
      spot('반쯤 묻힌 감응 장치', 'crystal', 860, 480, sd.device ? '이미 복구했다' : (sd.rpart ? '기력 4 소모 · 부품을 끼워 본다' : '부품이 하나 빠져 있다'), () => { if (sd.device) { noWork(); return; } if (!S.items.rpart) { toast('빠진 부품이 필요하다', 'bad'); return; } if (needMP(4)) runAndCheck(SC.hvForestDevice); }, !!sd.device || !sd.rpart, !!sd.rpart && !sd.device);
      if (!sd.device && sd.rpart) soft();
    }
    if (p === 'hvGrave') {
      spot('이름 없는 묘비', 'tomb', 640, 490, sd.grave ? '이미 살펴보았다' : '기력 4 소모 · 묘비 앞면의 홈을 살핀다', () => { if (sd.grave) { noWork(); return; } if (needMP(4)) runAndCheck(SC.hvGrave); }, !!sd.grave, !sd.grave); if (!sd.grave) soft();
    }
    if (p === 'hvStudy') {
      const ok = S.step >= 45 && S.items.slabrub;
      spot('석판 조각 맞추기', 'ledger', 640, 490, sd.study ? '이미 복원했다' : (ok ? '기력 4 소모 · 탁본의 빈 곳에 조각을 맞춘다' : '석판 탁본이 있어야 한다'), () => { if (sd.study) { noWork(); return; } if (!S.items.slabrub) { toast('유적에서 석판 탁본을 떠 와야 한다', 'bad'); return; } if (needMP(4)) runAndCheck(SC.hvStudy); }, !!sd.study || !ok, !!ok && !sd.study); if (ok && !sd.study) soft();
    }
  }
  return A;
}
function idleTalk(id){
  const lines = {
    rin:['오늘도 서가 정리가 끝이 없어요… 그래도 책 냄새가 좋아서 버텨요!', '선배, 무슨 일 있으면 꼭 말해 주세요. 저 이래 봬도 입은 무거워요. …정말이에요!'],
    irel:['용건 없으면 일로 돌아가. 나 바쁜 사람이거든.', '질서가 흐트러지면 제일 먼저 다치는 건 책이야. 알지?'],
    noel:['차 한 잔 하실래요? …아, 지금은 그럴 때가 아니죠. 일이 끝나면 꼭 같이 마셔요.', '해석은 서두르면 틀려요. 천천히, 하지만 끝까지. …저도 매번 그게 제일 어렵지만요.'],
    hag:['…이상 없어. 밤샘 순찰이라면 이골이 났지. 걱정 마, 자네나 잘 챙겨.', '순찰 중이야. 급한 일 아니면 나중에 수다나 떨자고. 따뜻한 차 한잔 정도는 내지.'],
    bendet:['질서가 흔들리면 가장 먼저 다치는 건 사람들이네. 그걸 지키는 게 내 일이지.', '필요한 일이 있으면 말하게. 회관 문은 언제나 열려 있으니. …혼자 끙끙 앓지는 말고.'],
    nora:['오늘은 밭 상태가 좋아요. 흙이 숨을 쉬는 것 같달까요. …기분 탓일 수도 있지만요.', '약초가 필요하면 마리 언니네 가판대에 들러 보세요. 제일 좋은 걸로 보냈거든요.']
  };
  const arr = lines[id], cl = CLUE[id] || [], tot = arr.length + cl.length;
  S.talkN = S.talkN || {}; const n = S.talkN[id] = (S.talkN[id] || 0) + 1, k = (n - 1) % Math.max(1, tot);
  let line;
  if (k < arr.length) line = arr[(k + S.day) % arr.length];
  else { const ci = k - arr.length; line = cl[ci][0]; S.clues = S.clues || {}; (S.clues[id] = S.clues[id] || {})[ci] = 1; }
  const menu = LIKES[id] ? { ch:[{ t:`${ic('gift')} 선물하기`, then:[{ fx:() => setTimeout(() => openGift(id), 40) }] }, { t:'대화를 마친다', then:[finish(1)] }] } : finish(1);
  run([L(id, line), menu]);
}
function showBanner(kind){
  const b = $('#banner'); b.classList.remove('hidden');
  if (kind === 'ch1') {
    const f = C().final, endTxt = f === 'open' ? '진실은 광장 게시판에 붙었습니다. 두려움은 퍼졌지만, 서로 눈치만 보던 시간은 끝났습니다.' : f === 'partial' ? '위험은 알렸지만 책의 내용은 감췄습니다. 마을은 불안하지만, 아직 무너지지는 않았습니다.' : '공고문은 붙지 않았습니다. 소문은 사라지지 않고 더 낮은 곳으로 가라앉았습니다.';
    b.innerHTML = `<h1>CHAPTER 1 COMPLETE</h1><h2>마을로 번지는 불안</h2><p>${endTxt}<br>금서는 이제 도서관만의 문제가 아닙니다.</p><p style="font-size:14px;color:#9fe6f0">다음 장 — 2장 · 잊혀진 아이와 금서를 쫓는 자들</p><button class="strip" id="bnClose">계속 둘러보기</button>`;
  } else if (kind === 'ch2') {
    b.innerHTML = `<h1>CHAPTER 2 COMPLETE</h1><h2>잊혀진 아이와 금서를 쫓는 자들</h2><p>이름이 지워진 소년 에녹, 교회 담장에 새겨진 낯선 문양, 그리고 이단자의 인장.<br>사건의 뒤에는 이름을 버린 사람들이 있습니다.</p><p style="font-size:14px;color:#9fe6f0">이어서 — 3장 · 뒤를 밟다</p><button class="strip" id="bnClose">계속 둘러보기</button>`;
  } else if (kind === 'ch3') {
    b.innerHTML = `<h1>CHAPTER 3 COMPLETE</h1><h2>뒤를 밟다</h2><p>폐가의 접선, 교차하는 시간표, 그리고 한 권의 책에서 찢겨 나온 문장들.<br>금서는 스스로를 흩어 놓았고, 누군가 그것을 한 장씩 모으고 있습니다.</p><p style="font-size:14px;color:#9fe6f0">다음 장 — 4장 · 균열의 마을 (준비 중)</p><button class="strip" id="bnClose">계속 둘러보기</button>`;
  } else if (kind === 'ch4') {
    b.innerHTML = `<h1>CHAPTER 4 COMPLETE</h1><h2>균열의 마을, 실패한 봉인</h2><p>흔들리는 광장, 오염된 교회 보관실, 그리고 도서관 가장 깊은 곳의 벽화.<br>봉인은 마법이 모자라서가 아니라, 서로를 믿지 못해서 무너졌습니다.</p><p style="font-size:14px;color:#9fe6f0">다음 장 — 5장 · 고대의 숨결, 봉인을 다시</p><button class="strip" id="bnClose">계속 둘러보기</button>`;
  } else if (kind === 'ch5') {
    b.innerHTML = `<h1>CHAPTER 5 COMPLETE</h1><h2>고대의 숨결, 봉인을 다시</h2><p>말을 잃어 가는 폐광 마을, 기억의 전당에 남은 설계 메모, 그리고 네 개의 표식.<br>봉인은 혼자 쥐는 것이 아니라 나누어 맡는 것이었습니다.</p><p style="font-size:14px;color:#9fe6f0">다음 장 — 6장 · 엘레누아, 왜곡된 기록과 기술의 봉인 (준비 중)</p><button class="strip" id="bnClose">계속 둘러보기</button>`;
  } else {
    b.innerHTML = `<h1>TUTORIAL COMPLETE</h1><h2>도서관 사건의 시작</h2><p>검은 옷을 입은 낯선 사람, 그리고 사라진 금서 「혼의 진혼곡」.<br>사건은 도서관의 담장을 넘어 마을로 번지기 시작합니다.</p><p style="font-size:14px;color:#9fe6f0">이어서 — 1장 · 마을로 번지는 불안</p><button class="strip" id="bnClose">1장 이어서 하기</button>`;
  }
  b.insertAdjacentHTML('afterbegin', '<div class="bnFx"></div>'); setTimeout(() => { const f = b.querySelector('.bnFx'); if (f && !b.classList.contains('hidden')) f.innerHTML = `<img src="${AS('ui/chestfx.webp')}" alt="">`; }, 650);
  $('#bnClose').onclick = () => b.classList.add('hidden');
}

/* ---------------- 렌더 ---------------- */
function renderAll(){ if (!S) return; document.body.dataset.room = S.room || ''; giveStepRewards(); playBgm(); renderTime(); renderBars(); renderQuest(); renderLoc(); renderInv(); renderQuick(); renderPins(); renderScene(); renderShop(); applyQuest(); }
function renderTime(){
  const d = isDay();
  $('#timeIcon').src = ICON[d ? 'sun' : 'moon'];
  $('#timeTxt').textContent = `${S.day}일차 · ${DAYS[(S.day-1)%7]}요일 · ${d ? '낮' : '밤'}`;
  $('#pips').innerHTML = `<div class="pbar" title="${S.phase === 'day' ? '해가 질 때까지' : '날이 밝을 때까지'}"><i style="width:${S.tick / TICKS[S.phase] * 100}%"></i></div>`;
  document.body.classList.toggle('day', d); document.body.classList.toggle('night', !d);
}
function renderBars(){
  $('#hpFill').style.width = S.hp + '%'; $('#hpTxt').textContent = `체력 ${S.hp} / 100`;
  $('#goldNum').textContent = fmtK(S.gold); $('#goldHud').title = '소지금 ' + S.gold + '크로 (1크로나=10크로 · 1크론=100크로)'; if (renderBars._s !== S) { renderBars._s = S; renderBars._g = undefined; } if (renderBars._g !== undefined && S.gold > renderBars._g) goldFx(S.gold - renderBars._g); if (renderBars._g !== undefined && renderBars._g !== S.gold) { const g = $('#goldHud'); g.classList.remove('flash'); void g.offsetWidth; g.classList.add('flash'); } renderBars._g = S.gold;
  $('#mpFill').style.width = S.mp + '%'; $('#mpTxt').textContent = `기력 ${S.mp} / 100`;
}
const OBJ1 = [
  { s:9,  t:'린과 이야기하고 광장으로 향한다' },
  { s:10, t:'광장에서 사람들의 반응을 살핀다' },
  { s:11, t:'마을 회관에서 벤데트를 만난다' },
  { s:12, t:'광장에서 마을 회의에 임한다' },
  { s:13, t:'주민 세 사람의 입장을 듣는다' },
  { s:14, t:'벤데트에게 도서관의 결정을 전한다' }
];
const OBJ2 = [
  { s:15, t:'해가 진 뒤 집으로 돌아가 침대에서 쉰다' },
  { s:16, t:'묘지에서 들려오는 목소리를 따라간다' },
  { s:17, t:'묘지에서 아이의 흔적을 찾는다' },
  { s:18, t:'밤의 묘지에서 에녹과 이야기한다' },
  { s:19, t:'노엘에게 금서 조각의 해독을 부탁한다' },
  { s:20, t:'교회로 가서 하그를 만난다' },
  { s:21, t:'교회 문 주변의 금서 반응을 조사한다' },
  { s:22, t:'교회 옆 묘지 주변을 조사한다' },
  { s:23, t:'밤의 묘지에서 에녹과 이야기한다' },
  { s:24, t:'교회 예배당에서 노엘·린과 이야기한다' },
  { s:25, t:'예배당에서 이단자의 흔적을 추적한다' }
];
const OBJ3 = [
  { s:26, t:'노엘에게 이단자 인장을 보여 준다' },
  { s:27, t:'묘지 뒤 폐가에서 접선 장소를 찾는다' },
  { s:28, t:'폐가에서 하그와 감시 기록을 확인한다' },
  { s:29, t:'도서관에서 노엘과 미끼 계획을 세운다' },
  { s:30, t:'노엘의 연구실에서 문장 배열을 확인한다' },
  { s:31, t:'이렐에게 조사 결과를 보고한다' }
];
const OBJ5 = [
  { s:41, t:'이렐에게 하벨란트 출발을 알린다' },
  { s:42, t:'세계 지도에서 하벨란트로 향한다' },
  { s:43, t:'하벨란트 주민 세 사람의 이야기를 듣는다' },
  { s:44, t:'유적 입구에서 노엘과 마력 흔적을 조사한다' },
  { s:45, t:'유적 내부 네 곳을 조사한다' },
  { s:46, t:'기억의 전당에서 봉인 설계 메모를 찾는다' },
  { s:47, t:'린과 함께 설계 메모를 분석한다' },
  { s:48, t:'도서관의 고서 세 권을 조사한다' },
  { s:49, t:'노엘과 봉인식을 연습한다' }
];
const OBJ4 = [
  { s:32, t:'린과 함께 광장의 분위기를 살핀다' },
  { s:33, t:'광장 시민들의 이야기를 듣는다' },
  { s:34, t:'의장의 눈을 피해 광장을 수색한다' },
  { s:35, t:'열쇠 복제본으로 교회 보관실에 잠입한다' },
  { s:36, t:'도서관에서 이렐에게 상황을 보고한다' },
  { s:37, t:'노엘에게 봉인 실패 기록을 보여 준다' },
  { s:38, t:'노엘과 도서관 심층부를 조사한다' },
  { s:39, t:'심층부 벽화의 봉인 문양을 해석한다' },
  { s:40, t:'이렐에게 조사 결과를 보고한다' }
];
const CHS = [
  { from:0,  t:'튜토리얼 · 도서관 사건의 시작', o:OBJ },
  { from:9,  t:'1장 · 마을로 번지는 불안', o:OBJ1 },
  { from:15, t:'2장 · 잊혀진 아이와 금서를 쫓는 자들', o:OBJ2 },
  { from:26, t:'3장 · 뒤를 밟다', o:OBJ3 },
  { from:32, t:'4장 · 균열의 마을, 실패한 봉인', o:OBJ4 },
  { from:41, t:'5장 · 고대의 숨결, 봉인을 다시', o:OBJ5 }
];
const END_STEP = 50;
function renderQuest(){
  const done = S.step >= END_STEP;
  let ci = 0; CHS.forEach((c, i) => { if (S.step >= c.from) ci = i; });
  const ch = CHS[ci], objs = ch.o;
  $('#qTitle').textContent = ch.t;
  let now = done ? '완료! 6장은 준비 중입니다' : (S.step === 0 ? '도서관 로비에서 이야기가 시작된다' : '');
  if (!done && (ci > 0 || S.step >= 1)) { const o = objs.find(o => o.s === Math.floor(S.step)) || objs[objs.length - 1]; now = o.t;
    if (ci === 0 && S.step >= 8) now += ` (${['rin','irel','hag'].filter(k => S.w[k]).length}/3)`;
    if (ci === 1 && S.step === 13) now += ` (${['mari','nora','jack'].filter(k => O()[k]).length}/3)`;
    if (S.step === 17) now += ` (${Object.keys(C().g || {}).length}/3)`;
    if (S.step === 43) now += ` (${Object.keys(C5().res).length}/3)`; if (S.step === 45) now += ` (${Object.keys(C5().ins).length}/4)`; if (S.step === 48) now += ` (${Object.keys(C5().bk).length}/3)`; }
  $('#qNow').textContent = now;
  const cur = done ? objs.length - 1 : Math.max(0, objs.findIndex(o => o.s === Math.floor(S.step)));
  const from = Math.max(0, Math.min(cur - 1, objs.length - 5));
  $('#qBody').innerHTML = `<div style="color:#8fb4c0">진행 ${done ? objs.length : Math.max(0, cur)}/${objs.length}</div>` + objs.map(o => `<div class="${S.step > o.s || done ? 'd' : (S.step === o.s ? 'c' : '')}">${S.step > o.s || done ? '✔' : (S.step === o.s ? '▶' : '·')} ${o.t}</div>`).join('');
  const qb = $('#qBody'); qb.onclick = e => e.stopPropagation(); const cd = qb.querySelector('.c'); qb.scrollTop = 0; if (cd) qb.scrollTop = Math.max(0, cd.offsetTop - 40);
}
function renderLoc(){
  let t = '리델버그 · 마을 지도';
  if (S.mapId === 'home') t = '리델버그 · 주거 구역';
  if (S.mapId === 'havel') t = '하벨란트 · 지도';
  if (S.place) { t = PLACES[S.place].name; if (hasRooms(S.place)) t += ' · ' + ROOMS[S.room].n; }
  const ln = $('#locName'); ln.textContent = t; ln.style.fontSize = ''; ln.style.display = 'block'; ln.style.letterSpacing = ''; const avail = ln.parentNode.clientWidth - 56 - 34; let fs = 15; while (ln.scrollWidth > avail && fs > 10) { fs -= .5; ln.style.fontSize = fs + 'px'; if (fs < 13) ln.style.letterSpacing = '0'; }
}
let mapKey = null;
function renderMapView(){
  const id = S.mapId || 'town', M = MAPS[id], sc = 720 / M.h;
  const img = $('#mapImg'), scr = $('#mapScroll');
  if (mapKey !== id) { img.src = AS(M.img); $('#bgBlur').style.backgroundImage = `url(${AS(M.img)})`; mapKey = id; }
  const mw = M.w * sc + 'px'; img.style.width = mw; img.style.height = '720px'; scr.style.width = mw; scr.style.height = '720px'; scr.style.margin = '0 auto';
  img.style.imageRendering = id === 'home' ? 'auto' : 'pixelated'; img.style.filter = id === 'havel' ? (isDay() ? 'brightness(1.02) saturate(1.05)' : 'brightness(.5) saturate(.8) hue-rotate(-8deg)') : '';
  $('#mapHint').textContent = M.hint; $('#mapBack').classList.toggle('hidden', id === 'town' || !!S.place); $('#mapBack').textContent = id === 'havel' ? '← 리델버그로 돌아가기' : '← 마을 중심으로';
  return sc;
}
function renderPins(){
  const sc = renderMapView(); const mid = S.mapId || 'town';
  const box = $('#pins'); box.innerHTML = '';
  Object.entries(PLACES).forEach(([id, p]) => {
    if ((p.map || 'town') !== mid) return;
    const lm = lockMsg(id); const locked = !!lm; let closed = false, status = '';
    if (id === 'hall' && !isDay()) { closed = true; status = ' · 낮 한정'; }
    if (id === 'market' && !isDay()) { closed = true; status = ' · 낮 한정'; }
    if (id === 'tavern' && isDay()) { closed = true; status = ' · 밤 한정'; }
    const d = el('div', 'pin' + (locked ? ' locked' : '') + (closed ? ' closed' : '') + (p.small ? ' small' : ''));
    d.style.left = (p.x * sc) + 'px'; d.style.top = (p.y * sc) + 'px';
    const qm = placeQuest(id) ? '<div class="qm">!</div>' : '';
    d.innerHTML = `<div class="tip"><b>${p.name}</b><br>${locked ? '🔒 ' + lm : p.sub + status}</div><div class="dot">${qm}${ic(locked ? 'lock' : p.icon)}</div><div class="tag">${p.name}</div>`;
    d.onclick = () => {
      if (dlgActive) return;
      if (locked) { toast(`${p.name}: ${lm}`); return; }
      if (p.portal) { S.mapId = p.portal; renderAll(); $('#mapView').scrollTop = 0; return; }
      if (p.flavor) { toast(isDay() ? ['문을 두드려 보았지만 인기척이 없다. 일하러 나간 모양이다.', '굴뚝에서 연기가 피어오른다. 안에서 도마질 소리가 들린다.', '빨래가 가지런히 널려 있다. 주인은 잠시 자리를 비웠다.'][Math.floor(Math.random() * 3)] : ['창문 너머로 가족의 낮은 말소리가 들린다. 방해하지 않기로 했다.', '불이 꺼져 있다. 이미 잠자리에 든 모양이다.', '아이가 잠투정하는 소리가 희미하게 들린다.'][Math.floor(Math.random() * 3)]); return; }
      enterPlace(id);
    };
    box.appendChild(d);
  });
}
function leaveHavel(){ if (dlgActive) return; S.mapId = 'town'; S.place = null; toast('리델버그로 돌아왔다', 'item'); advance(3); const mv = $('#mapView'); mv.scrollTop = Math.max(0, PLACES.residence.y * 0.7 - 300); }
function travelTo(go){
  if (go === 'havel') { if (S.mapId === 'havel') { S.place = null; renderAll(); return; } if (S.step === 42) { run(SC.ch5Travel); return; } S.mapId = 'havel'; S.place = null; toast('하벨란트에 도착했다', 'item'); advance(3); return; }
  if (S.mapId === 'havel') { leaveHavel(); return; } S.place = null; S.mapId = 'town'; renderAll();
}
function backToTown(){ if (dlgActive) return; S.mapId = 'town'; renderAll(); const mv = $('#mapView'); mv.scrollTop = Math.max(0, PLACES.residence.y * 0.7 - 300); }
let prevKey = null, lastDir = null, lastSig = null;
function goRoom(to, side){ lastDir = side; S.room = to; playBgm(); renderAll(); }
/* ---- 가로로 넓은 배경: 마우스를 좌우로 움직이거나(터치는 드래그) 화면이 따라 움직인다 ---- */
let wide = null;
function wideScene(on, bg){
  const el0 = $('#sceneBg');
  document.body.classList.toggle('wideOn', on);
  if (!on) { wide = null; el0.style.left = ''; el0.style.right = ''; el0.style.width = ''; return; }
  const img = new Image();
  img.onload = () => { if (!wide || wide.bg !== bg) return; wide.W = Math.max(1280, Math.round(img.naturalWidth * 720 / img.naturalHeight)); el0.style.width = wide.W + 'px'; wide.ok = true; wide.cur = wide.t; applyWide(); };
  if (!wide || wide.bg !== bg) wide = { bg, t:.5, cur:.5, W:1280, ok:false };
  el0.style.right = 'auto'; el0.style.left = '0'; el0.style.backgroundSize = '100% 100%';
  img.src = AS(bg);
}
let wideLayer = null;
function applyWide(){ if (!wide) return; const x = (-(wide.W - 1280) * wide.cur) + 'px'; $('#sceneBg').style.left = x; if (wideLayer && wideLayer.isConnected) wideLayer.style.left = x; }
function wideLoop(){ if (wide && wide.ok) { wide.cur += (wide.t - wide.cur) * .12; if (Math.abs(wide.t - wide.cur) > .0005) applyWide(); } requestAnimationFrame(wideLoop); }
wideLoop();
function renderScene(){
  const inScene = !!S.place;
  $('#mapView').classList.toggle('hidden', inScene); $('#mapHint').classList.toggle('hidden', inScene);
  $('#sceneView').classList.toggle('hidden', !inScene);
  $('#bgBlur').style.display = inScene ? 'none' : ''; document.body.classList.toggle('onmap', !inScene);
  if (!inScene) { prevKey = null; lastSig = null; return; }
  const p = PLACES[S.place];
  let bg, title = p.name, sub = p.sub;
  let px = !!p.px, tall = false;
  if (hasRooms(S.place)) { const rm = ROOMS[S.room]; bg = rm.bg; title = p.name + ' · ' + rm.n; sub = rm.d; px = !!rm.px; tall = !!rm.tall; }
  else bg = (S.place === 'square' && isDay()) ? 'scenes/squareday.webp' : `scenes/${p.bg}.webp`;
  const wideOn = hasRooms(S.place) ? !!ROOMS[S.room].wide : !!p.wide;
  wideScene(wideOn, bg);
  const bgEl = $('#sceneBg'); bgEl.style.backgroundImage = `url(${AS(bg)})`; bgEl.style.imageRendering = px ? 'pixelated' : 'auto'; bgEl.style.backgroundSize = tall ? 'contain' : 'cover'; bgEl.style.backgroundRepeat = 'no-repeat'; const fl = $('#sceneFill'); fl.style.display = tall ? '' : 'none'; fl.style.backgroundImage = `url(${AS(bg)})`;
  const note = sceneNote();
  $('#sceneTitle p').innerHTML = sub + (note ? `<br><span style="color:#9fe6f0">${note}</span>` : '');
  const tk = $('#tokens');
  const items = actionsFor();
  const exInfo = exitsFor().map(e => { const closed = e.to !== 'town' && ROOMS[e.to] && ROOMS[e.to].dayOnly && !isDay() && !(S.place === 'library' && ROOMS[S.room].dayOnly); return { ...e, closed: !!closed, quest: !closed && ((hasRooms(S.place) && e.to !== 'town' && !e.pl && leadsToQuest(S.room, e.to)) || (e.pl && placeQuest(e.pl)) || (e.to === 'town' && questElsewhere())) }; });
  const sig = S.place + ':' + S.room + '|' + note + '|' + JSON.stringify(items.map(a => [a.kind, a.id || a.name, a.x, a.y, a.sub, !!a.off, !!a.isNew])) + '|' + JSON.stringify(exInfo);
  if (sig !== lastSig) {
    tk.innerHTML = ''; wideLayer = null;
    if (wide && wideOn) { wideLayer = el('div', 'wideLayer'); tk.appendChild(wideLayer); applyWide(); }
    items.forEach(a => {
      const mark = a.isNew && !a.off && !a.side ? '<div class="bubble">!</div>' : (a.isNew && !a.off ? '<div class="bubble soft">!</div>' : '');
      let t;
      if (a.kind === 'npc') t = el('div', 'tok npc' + (a.off ? ' off' : ''), `${mark}<div class="pf"><img src="${AS('portraits/' + a.id + '.webp')}" alt=""></div><div class="nm">${a.name}</div><div class="tip">${a.sub}</div>`);
      else t = el('div', 'tok spot' + (a.off ? ' off' : ''), `${mark}<div class="dot">${ic(a.icon)}</div><div class="nm">${a.name}</div><div class="tip">${a.sub}</div>`);
      t.style.left = a.x + 'px'; t.style.top = a.y + 'px';
      t.onclick = () => { if (dlgActive) return; if (shopOpen && !(a.kind === 'npc' && a.id === 'mari')) closeShop(); if (a.off) { toast(a.sub); return; } a.fn(); };
      (wideLayer || tk).appendChild(t);
    });
    const EX = { L:{ left:'268px', top:'292px', ar:'◀', k:'A' }, R:{ left:'auto', right:'318px', top:'292px', ar:'▶', k:'D' }, U:{ left:'50%', top:'230px', ar:'▲', k:'W' }, D:{ left:'50%', top:'596px', ar:'▼', k:'S' } };
    exInfo.forEach(e => {
      const pos = EX[e.side];
      const b = el('button', 'exit' + (e.closed ? ' closed' : '') + (e.quest ? ' quest' : ''), `${e.quest ? '<span class="qm">!</span>' : ''}${e.side === 'L' || e.side === 'U' ? `<span class="ar">${pos.ar}</span>` : ''}${e.closed ? ic('lock') : ''}<span>${e.label}${e.closed ? ' (밤 폐쇄)' : ''}</span>${e.side === 'R' || e.side === 'D' ? `<span class="ar">${pos.ar}</span>` : ''}`);
      b.dataset.side = e.side; Object.assign(b.style, { left:pos.left, right:pos.right || 'auto', top:pos.top }); if (e.side === 'U' || e.side === 'D') b.style.transform = 'translateX(-50%)';
      b.onclick = () => { if (dlgActive) return; if (e.closed) { toast('야간에는 문이 잠겨 있다'); return; } if (e.to === 'town') { leavePlace(); return; } if (e.pl) { lastDir = e.side; S.place = e.pl; S.room = e.to; playBgm(); renderAll(); return; } goRoom(e.to, e.side); };
      tk.appendChild(b);
    });
    lastSig = sig;
  }
  const key = S.place + ':' + (hasRooms(S.place) ? S.room : '');
  if (key !== prevKey) { const cls = lastDir ? { R:'inR', L:'inL', U:'inD', D:'inU' }[lastDir] : 'inF'; [bgEl, tk].forEach(n => { n.classList.remove('inR','inL','inU','inD','inF'); void n.offsetWidth; n.classList.add(cls); }); }
  prevKey = key; lastDir = null;
}
const lockMsg = id => { const p = PLACES[id]; if (id === 'hall') return (S && S.step >= 9) ? null : '튜토리얼을 마치면 열린다'; if (id === 'grave') return (S && S.step >= 16) ? null : '2장에서 개방'; if (id === 'church') return (S && S.step >= 20) ? null : '2장 이후 개방'; if (id === 'hvRuin') return (S && S.step >= 44) ? null : '먼저 마을 사람들의 이야기를 들어야 한다'; return p.locked || null; };
function enterPlace(id){
  const p = PLACES[id];
  if (id === 'market' && !isDay()) { toast('시장은 파장했다. 낮에 다시 오자'); return; }
  if (id === 'tavern' && isDay()) { toast('주점은 해가 진 뒤에 문을 연다'); return; }
  if (id === 'hall' && !isDay()) { toast('마을 회관은 낮에만 문을 연다'); return; }
  S.place = id; lastDir = null; if (id === 'library') S.room = LIB_ROOMS.includes(S.room) ? S.room : 'lobby'; if (id === 'home') S.room = 'garden'; if (id === 'church') S.room = 'chFront'; if (id === 'inn') S.room = 'innFront'; if (id === 'grave') S.room = 'graveyard'; if (id === 'hvRuin') S.room = 'hvGate'; playBgm(); renderAll();
}
function leavePlace(){ if (dlgActive) return; closeShop(); const from = S.place; S.place = null; playBgm(); renderAll(); const mv = $('#mapView'); const p = (PLACES[from] && PLACES[from].map) ? null : PLACES.library; mv.scrollTop = p ? Math.max(0, p.y * 0.7 - 280) : 0; }

/* ---------------- 인벤토리 / 퀵슬롯 / 상점 ---------------- */
const INV_MAX = 48; let invPage = 0;
const INV = { x0:50/516, y0:125/475, w:61/516, h:60/475, px:67.6/516, py:68/475 };
function itemList(){ const all = Object.keys(S.items).filter(k => S.items[k] > 0), o = (S.invOrder || []).filter(k => all.includes(k)); return o.concat(all.filter(k => !o.includes(k))); }
/* ---- 포인터 드래그(마우스·터치 공통): 인벤토리 순서 바꾸기 · 퀵슬롯 등록 ---- */
let dragSuppress = 0;
function dragStart(ev, id, from, srcImg){
  if (ev.button > 0) return; const sx = ev.clientX, sy = ev.clientY; let ghost = null, moved = false;
  const mv = e => { if (!moved && Math.hypot(e.clientX - sx, e.clientY - sy) < 7) return; moved = true; e.preventDefault();
    if (!ghost) { ghost = el('img'); ghost.src = ICON[ITEMS[id].ic]; ghost.style.cssText = 'position:fixed;width:34px;height:34px;pointer-events:none;z-index:9999;opacity:.85;image-rendering:pixelated;transform:translate(-50%,-50%)'; document.body.appendChild(ghost); }
    ghost.style.left = e.clientX + 'px'; ghost.style.top = e.clientY + 'px'; };
  const up = e => { document.removeEventListener('pointermove', mv); document.removeEventListener('pointerup', up); document.removeEventListener('pointercancel', up);
    if (!moved) return; if (ghost) ghost.remove(); dragSuppress = Date.now();
    const t = document.elementFromPoint(e.clientX, e.clientY), qs = t && t.closest('[data-qi]'), is = t && t.closest('[data-ii]');
    if (qs) { const qi = +qs.dataset.qi, q = S.quick;
      if (from.q !== undefined) { const tmp = q[qi]; q[qi] = q[from.q]; q[from.q] = tmp; }
      else { const old = q.indexOf(id); if (old >= 0) q[old] = q[qi]; q[qi] = id; }
      renderQuick(); toast(`퀵슬롯 ${qi + 1}번에 등록`, 'item'); }
    else if (is && from.q === undefined) { const list = itemList(), to = Math.min(+is.dataset.ii, list.length - 1), cur = list.indexOf(id); if (cur >= 0 && to !== cur) { list.splice(cur, 1); list.splice(to, 0, id); S.invOrder = list; renderInv(); } }
    else if (from.q !== undefined && !(t && t.closest('#quick'))) { S.quick[from.q] = null; renderQuick(); } };
  document.addEventListener('pointermove', mv, { passive:false }); document.addEventListener('pointerup', up); document.addEventListener('pointercancel', up);
}
let lastTap = { id:null, t:0 };
(() => { const p = $('#invPanel'); if (p) p.addEventListener('pointerdown', e => { if (!e.target.closest('.invAct')) closeInvAct(); }, true); })();
function showInvAct(id, slotEl){
  closeInvAct(); const p = $('#invPanel'), it = ITEMS[id], bar = el('div', 'invAct');
  bar.innerHTML = (it.use ? `<span class="bt" data-a="use">${it.drink ? '마시기' : it.food ? '먹기' : '사용하기'}</span>` : '') + '<span class="bt" data-a="no">취소하기</span>';
  const pr = p.getBoundingClientRect(), sr = slotEl.getBoundingClientRect(); bar.style.left = Math.min(sr.left - pr.left, pr.width - 150) + 'px'; bar.style.top = (sr.bottom - pr.top + 2) + 'px';
  bar.onclick = e => { const a = e.target.dataset && e.target.dataset.a; if (!a) return; closeInvAct(); if (a === 'use') useItem(id); };
  p.appendChild(bar);
}
document.addEventListener('click', e => { if (!e.target.closest('.invAct')) closeInvAct(); }, true);
function closeInvAct(){ const b = document.querySelector('#invPanel .invAct'); if (b) b.remove(); }
(() => { const pv = $('#invPrev'), nx = $('#invNext'); if (pv) { pv.onclick = () => { invPage = Math.max(0, invPage - 1); renderInv(); }; nx.onclick = () => { invPage++; renderInv(); }; } })();
function renderInv(){
  const box = $('#invSlots'); box.innerHTML = ''; closeInvAct();
  const list = itemList(); const pages = Math.ceil(INV_MAX / 24); invPage = Math.min(invPage, pages - 1);
  const pn = $('#invPgN'); if (pn) { pn.textContent = `${invPage + 1}/${pages}`; $('#invPrev').disabled = invPage <= 0; $('#invNext').disabled = invPage >= pages - 1; }
  for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) {
    const idx = invPage * 24 + j * 6 + i, id = list[idx];
    const s = el('div', 'slot' + (id && S.sel === id ? ' sel' : ''));
    s.style.left = ((INV.x0 + i * INV.px) * 100) + '%'; s.style.top = ((INV.y0 + j * INV.py) * 100) + '%'; s.style.width = (INV.w * 100) + '%'; s.style.height = (INV.h * 100) + '%';
    s.dataset.ii = idx;
    if (id) { s.innerHTML = ic(ITEMS[id].ic) + (S.items[id] > 1 ? `<em>${S.items[id]}</em>` : ''); s.title = ITEMS[id].n + ' (더블클릭: 사용 · 드래그: 퀵슬롯/순서)'; s.style.touchAction = 'none';
      s.ondragstart = e => e.preventDefault(); s.onpointerdown = e => dragStart(e, id, {});
      s.onclick = () => { if (Date.now() - dragSuppress < 250) return; const now = Date.now(), dbl = lastTap.id === id && now - lastTap.t < 380; lastTap = { id, t:now }; if (dbl) { S.sel = id; renderInv(); const ns = [...$('#invSlots').children].find(c => +c.dataset.ii === idx); showInvAct(id, ns || s); } else { S.sel = id; renderInv(); } }; }
    box.appendChild(s);
  }
  const info = $('#invInfo');
  if (S.sel && S.items[S.sel]) {
    const it = ITEMS[S.sel];
    info.innerHTML = `<div style="flex:1"><b>${it.n}</b> <span style="color:#8fb4c0">[${it.tag}]</span> · ${it.d}</div>`;
  } else info.innerHTML = '<span style="color:#9a8a68">아이템을 눌러 설명을 확인하세요. 소지품 ' + itemList().length + ' / ' + INV_MAX + '</span>';
}
function renderQuick(){
  const q = $('#quick'); q.innerHTML = '';
  S.quick.forEach((id, i) => {
    if (id && !S.items[id]) { S.quick[i] = null; id = null; }
    const s = el('div', 'qs', `<b>${i+1}</b>` + (id ? ic(ITEMS[id].ic) + (S.items[id] > 1 ? `<em>${S.items[id]}</em>` : '') : ''));
    s.dataset.qi = i; s.style.touchAction = 'none'; s.ondragstart = e => e.preventDefault(); if (id) s.onpointerdown = e => dragStart(e, id, { q:i });
    s.onclick = () => { if (Date.now() - dragSuppress < 250) return; if (!id) return; if (dlgActive) return; if (ITEMS[id].use) useItem(id); else toast(`${ITEMS[id].n}: 지금은 쓸 곳이 없다`); };
    s.oncontextmenu = e => { e.preventDefault(); S.quick[i] = null; renderQuick(); };
    s.title = id ? ITEMS[id].n + ' (우클릭: 해제)' : '빈 슬롯';
    q.appendChild(s);
  });
}
function useItem(id){
  const it = ITEMS[id]; if (!S.items[id]) return;
  if (!it.use) { toast(`${it.n}: 지금은 쓸 곳이 없다`); return; }
  if (S.mp >= 100) { toast(it.drink ? '목이 마르지 않다. 기력이 이미 가득하다' : it.food ? '배가 부르다. 지금은 먹을 필요가 없다' : '기력이 이미 가득하다'); return; }
  const gain = Math.round((it.use + (id === 'herb' && hasSk('herb') ? 5 : 0)) * (['tea','omelet','potion'].includes(id) && hasSk('alchemy') ? 1.15 : 1)); if (id === 'herb' || id === 'potion') CNT().cleanse++; S.items[id]--; S.mp = Math.min(100, S.mp + gain); toast(it.food ? `${it.n}을(를) ${it.drink ? '마셨다' : '먹었다'} · 기력 <b>+${gain}</b>` : `${it.n} 사용 · 기력 <b>+${gain}</b>`, 'good'); if (!S.items[id]) { delete S.items[id]; if (S.sel === id) S.sel = null; }
  renderAll();
}
let shopOpen = false;
function whenReady(key, fn){ const im = uiImgs[key]; if (im && im.decode) im.decode().then(fn, fn); else fn(); }
function openShop(){ closeInv(); shopOpen = true; shopSel = null; $('#shopNote').textContent = ''; renderShop(); whenReady('ui/shop.png', () => { if (shopOpen) $('#shopPanel').classList.remove('hidden'); }); }
function closeShop(){ shopOpen = false; $('#shopPanel').classList.add('hidden'); }
function closeInv(){ $('#invPanel').classList.add('hidden'); }
const SHP = { lx:[33/510, 96/510, 158/510], rx:[267/510, 331/510, 394/510], ry:[172/480, 232/480, 295/480], w:55/510, h:54/480 };
const bundleOf = id => ITEMS[id].bundle || 1;
const sellPrice = id => (ITEMS[id].quest || !ITEMS[id].price) ? 0 : Math.max(1, Math.floor(ITEMS[id].price / bundleOf(id) / 2));
let shopSel = null;
const touchOnly = () => window.matchMedia && window.matchMedia('(hover:none)').matches;
function tipShow(html, e){ const t = $('#shopTip'); t.innerHTML = html; t.style.display = 'block'; tipMove(e); }
function tipMove(e){ const t = $('#shopTip'); const r = $('#stage').getBoundingClientRect(); let x = (e.clientX - r.left) / scale + 16, y = (e.clientY - r.top) / scale + 16; const w = t.offsetWidth, h = t.offsetHeight; if (x + w > 1270) x -= w + 32; if (y + h > 710) y -= h + 32; t.style.left = Math.max(4, x) + 'px'; t.style.top = Math.max(4, y) + 'px'; }
function tipHide(){ $('#shopTip').style.display = 'none'; }
function tipFor(kind, id){
  const it = ITEMS[id];
  if (kind === 'buy') { const n = bundleOf(id); return `<b>${it.n}</b><span class="tg">${n > 1 ? n + '개 묶음' : '낱개'}</span><br><span class="pr">${it.price} 크로</span> <span class="sm">(개당 ${(it.price / n).toFixed(it.price % n ? 1 : 0)} 크로)</span><br>${it.d}<br><em>${S.gold < it.price ? '크로가 부족합니다' : '클릭: 구매'}</em>`; }
  const sp = sellPrice(id);
  return `<b>${it.n}</b><span class="tg">보유 ${S.items[id]}개</span><br>${sp ? `<span class="pr">개당 ${sp} 크로</span>에 판매` : '<span class="no">판매할 수 없는 물건</span>'}<br>${it.d}<br>${sp ? '<em>클릭: 1개 판매</em>' : ''}`;
}
function renderShop(){
  if (!S) return;
  tipHide(); $('#shopName').textContent = '마리의 가판대';
  const box = $('#shopSlots'); box.innerHTML = '';
  const mine = itemList().slice(0, 9);
  const note = $('#shopNote'); if (!note.textContent) note.textContent = '물건에 마우스를 올리면 가격과 묶음 수가 보입니다';
  const place = (cls, x, y) => { const s = el('div', cls); s.style.left = (x*100)+'%'; s.style.top = (y*100)+'%'; s.style.width = (SHP.w*100)+'%'; s.style.height = (SHP.h*100)+'%'; return s; };
  const hook = (s, kind, id, act) => {
    s.onmouseenter = e => tipShow(tipFor(kind, id), e); s.onmousemove = tipMove; s.onmouseleave = tipHide;
    s.onclick = () => { if (touchOnly() && shopSel !== kind + id) { shopSel = kind + id; note.innerHTML = tipFor(kind, id).replace(/<span class="tg">[^<]*<\/span>/, '') + ' · 한 번 더 누르면 실행'; return; } shopSel = null; act(); };
  };
  for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) {
    const idx = j * 3 + i;
    const id = mine[idx]; const s = place('slot', SHP.lx[i], SHP.ry[j]);
    if (id) {
      const sp = sellPrice(id);
      s.innerHTML = ic(ITEMS[id].ic) + (S.items[id] > 1 ? `<em>${S.items[id]}</em>` : '') + (sp ? `<div class="price">${sp}</div>` : '');
      hook(s, 'sell', id, () => { if (!sp) { note.textContent = `${ITEMS[id].n}은(는) 팔 수 없다`; return; } S.items[id]--; if (!S.items[id]) delete S.items[id]; S.gold += sp; note.textContent = `${ITEMS[id].n} 1개를 ${sp}크로에 팔았다`; renderAll(); });
    }
    box.appendChild(s);
    const sid = SHOP.filter(x => !SHOP_NEED[x] || SHOP_NEED[x]())[idx]; const r = place('slot', SHP.rx[i], SHP.ry[j]);
    if (sid) {
      const n = bundleOf(sid);
      r.innerHTML = ic(ITEMS[sid].ic) + (n > 1 ? `<em class="bn">×${n}</em>` : '') + `<div class="price">${ITEMS[sid].price}</div>`;
      hook(r, 'buy', sid, () => {
        if (S.gold < ITEMS[sid].price) { note.textContent = '크로가 부족하다'; return; }
        if (itemList().length >= INV_MAX && !S.items[sid]) { note.textContent = '소지품이 가득 찼다'; return; }
        S.gold -= ITEMS[sid].price; S.items[sid] = (S.items[sid] || 0) + n; note.textContent = `${ITEMS[sid].n} ${n}개를 샀다 (-${ITEMS[sid].price}크로)`; renderAll();
      });
    }
    box.appendChild(r);
  }
}
function endTrade(){
  if (dlgActive) return;
  closeShop(); $('#shopNote').textContent = '';
  run([L('mari', '다음에 또 오세요!')]);
}
function toggleInv(){ if (shopOpen) closeShop(); const p = $('#invPanel'); if (!p.classList.contains('hidden')) { p.classList.add('hidden'); return; } renderInv(); whenReady('ui/inv.png', () => p.classList.remove('hidden')); }
function toggleShop(){ if (shopOpen) { closeShop(); return; } if (!S.place || S.place !== 'market') { toast('거래는 시장의 마리에게서만 할 수 있다'); return; } openShop(); }
let qPref = true, qInn = false;
const inInnPlace = () => !!S && (S.place === 'inn' || S.place === 'tavern');
function applyQuest(){
  const p = $('#questPanel'); if (!p) return; const open = inInnPlace() ? qInn : qPref;
  p.classList.toggle('slid', !open); if (!p._q) { p._q = 1; p.onclick = () => toggleQuest(); }
  let t = $('#qTab'); if (!t) { t = el('button', null, '▶ 퀘스트'); t.id = 'qTab'; t.title = '퀘스트 창 열기 (Q)'; t.onclick = () => toggleQuest(); p.parentNode.appendChild(t); }
  t.classList.toggle('on', !open);
  p.classList.toggle('force', open); const sq = $('#stQuest'); if (sq) { if (!sq.firstChild) sq.innerHTML = ic('scroll'); sq.classList.toggle('off', open); }
}
function toggleQuest(){ if (inInnPlace()) qInn = !qInn; else qPref = !qPref; applyQuest(); }

/* ---------------- 오버레이 ---------------- */
const OVS = ['#ovStall', '#ovBoard', '#ovFarm', '#ovCraft', '#ovGift', '#ovAct', '#ovKeys', '#ovSkill', '#ovWorld', '#ovJournal', '#ovPause', '#ovHelp', '#ovSlots', '#ovOpt', '#ovDrink', '#ovStash', '#ovCook', '#ovInvite', '#ovDice', '#ovLoan', '#ovBook', '#ovSort', '#ovInsp', '#ovSeq', '#ovJob', '#ovPick', '#ovIE'];
function anyOv(){ return OVS.some(s => !$(s).classList.contains('hidden')); }
/* ---- 말풍선이 HUD에 가려지면 그 HUD를 잠시 흐리게 ---- */
const HUDS = ['#questPanel', '#quick', '#keys', '#minimap', '#hudBtns'];
function hudFade(on, host){
  if (!on || !host) { HUDS.forEach(q => { const e = $(q); if (e) e.classList.remove('hudFade'); }); return; }
  const tip = host.querySelector('.tip'); if (!tip) return;
  requestAnimationFrame(() => {
    const t = tip.getBoundingClientRect(); if (!t.width) return;
    HUDS.forEach(q => { const e = $(q); if (!e) return; const r = e.getBoundingClientRect();
      e.classList.toggle('hudFade', !(r.right < t.left || r.left > t.right || r.bottom < t.top || r.top > t.bottom)); });
  });
}
document.addEventListener('mouseover', ev => { const h = ev.target.closest && ev.target.closest('.tok,.pin'); hudFade(!!h, h); });
function showOv(sel){ OVS.forEach(s => $(s).classList.add('hidden')); if (sel) $(sel).classList.remove('hidden'); }
function openWorld(){
  const m = $('#worldMap'); m.innerHTML = '';
  const hv = S.mapId === 'havel', hvLk = S.step < 42;
  const pts = [
    { n:'리델버그', sub:hv ? '돌아가기' : '현재 위치', x:665/1400, y:440/933, here:!hv, go:'town' },
    { n:'엘레누아', sub:'🔒 6장 개방', x:915/1400, y:215/933, lk:true },
    { n:'벨네브', sub:'🔒 7장 개방', x:1195/1400, y:490/933, lk:true },
    { n:'페르카스', sub:'🔒 6장 개방', x:940/1400, y:700/933, lk:true },
    { n:'하벨란트', sub:hvLk ? '🔒 5장 개방' : (hv ? '현재 위치' : '이동 (시간 3칸)'), x:205/1400, y:285/933, here:hv && !hvLk, lk:hvLk, go:'havel' }
  ];
  pts.forEach(p => { const d = el('div', 'wp' + (p.here ? ' here' : '') + (p.lk ? ' lk' : ''), `<div class="dot">${ic(p.lk ? 'lock' : 'locpin')}</div><div class="tag">${p.n}<small>${p.sub}</small></div>`); d.style.left = (p.x * 100) + '%'; d.style.top = (p.y * 100) + '%';
    d.style.cursor = 'pointer'; d.onclick = () => { if (p.lk) toast(`${p.n}: 이후 장에서 개방됩니다`); else { showOv(null); if (dlgActive) return; travelTo(p.go); } }; m.appendChild(d); });
  showOv('#ovWorld');
}
function openJournal(){
  const cur = jChOf(S.step); if (jTab < 0 || jTab > cur) jTab = cur;
  S.journal.forEach(j => { if (j.ch == null) j.ch = cur; });
  const tabs = $('#jTabs'); tabs.innerHTML = '';
  JCH.forEach((c, i) => { const n = S.journal.filter(j => j.ch === i).length; const locked = i > cur;
    const b = el('button', (i === jTab ? 'cur ' : '') + (locked ? 'lock' : ''), locked ? c.n + ' 🔒' : `${c.n}<i>${n}</i>`);
    b.onclick = () => { if (locked) { toast('아직 도달하지 못한 장이다'); return; } jTab = i; openJournal(); }; tabs.appendChild(b); });
  const l = $('#jList'); l.innerHTML = '';
  const arr = S.journal.filter(j => j.ch === jTab);
  if (!arr.length) l.innerHTML = '<div class="jr"><b>아직 기록이 없다</b>이 장에서 얻은 단서가 이곳에 쌓입니다.</div>';
  [...arr].reverse().forEach(j => l.appendChild(el('div', 'jr', `<b>${j.title}</b>${j.text}<br><small>${j.day}일차 ${DAYS[(j.day-1)%7]}요일 · ${j.phase === 'day' ? '낮' : '밤'}</small>`)));
  showOv('#ovJournal');
}
function moveKey(side){
  if (!S || dlgActive) return;
  if (!S.place) { if (side === 'U' || side === 'D') $('#mapView').scrollBy({ top: side === 'U' ? -110 : 110, behavior:'smooth' }); return; }
  const b = $(`#tokens .exit[data-side="${side}"]`); if (b) b.click();
}
function openPause(){
  if (dlgActive) { toast('대화 중에는 메뉴를 열 수 없습니다'); return; }
  $('#pLoad').classList.toggle('dis', !anySave()); resetArm(); updPlay(); showOv('#ovPause');
}
function updPlay(){ if (S) $('#pPlay').textContent = fmtT(S.playSec || 0); }
let armTimer = null;
function resetArm(){ clearTimeout(armTimer); $('#pTitle').classList.remove('arm'); $('#pTitle').textContent = '타이틀로 나가기'; $('#pReset').classList.remove('arm'); $('#pReset').textContent = '처음부터 새로 시작'; }
function arm(btn, label, normal, action){ if (btn.classList.contains('arm')) { resetArm(); action(); return; } resetArm(); btn.classList.add('arm'); btn.textContent = label; armTimer = setTimeout(resetArm, 3500); }
let slotMode = 'load', slotTitleMode = false, askSlot = null, askDel = null;
function openSlots(mode, fromTitle){ slotMode = mode; slotTitleMode = !!fromTitle; askSlot = askDel = null; renderSlots(); showOv('#ovSlots'); }
function renderSlots(){
  $('#slotTitle').textContent = slotTitleMode ? '이어하기 · 세이브 파일' : '세이브 파일';
  const tabs = $('#slotTabs'); tabs.style.display = slotTitleMode ? 'none' : '';
  $$('#slotTabs button').forEach(b => { b.classList.toggle('cur', b.dataset.mode === slotMode); b.onclick = () => { slotMode = b.dataset.mode; askSlot = askDel = null; renderSlots(); }; });
  const g = $('#slotGrid'); g.innerHTML = '';
  for (let i = 1; i <= SLOTS; i++) {
    const d = readSlot(i); const s = d && d.S;
    let html;
    if (!s) html = `<div class="no">${pad2(i)}</div><div class="nm2">빈 슬롯</div>`;
    else {
      const where = s.place ? PLACES[s.place].name + (hasRooms(s.place) && ROOMS[s.room] ? ' · ' + ROOMS[s.room].n : '') : (s.mapId === 'home' ? '리델버그 · 주거 구역' : s.mapId === 'havel' ? '하벨란트 · 지도' : '리델버그 · 마을 지도');
      const prog = s.step >= 50 ? '5장 완료' : s.step >= 41 ? `5장 ${Math.floor(s.step) - 41}/9` : s.step >= 32 ? `4장 ${Math.floor(s.step) - 32}/9` : s.step >= 32 ? '3장 완료' : s.step >= 26 ? `3장 ${Math.floor(s.step) - 26}/6` : s.step >= 15 ? `2장 ${Math.floor(s.step) - 15}/11` : s.step >= 9 ? `1장 ${Math.min(6, Math.floor(s.step) - 9)}/6` : `튜토리얼 ${Math.min(8, Math.floor(s.step))}/8`;
      html = `<div class="no">${pad2(i)} <span class="nm2">${s.name || '아르'}</span></div><div class="meta">${s.day}일차 ${DAYS[(s.day - 1) % 7]}요일 · ${s.phase === 'day' ? '낮' : '밤'}<br>${where}<br>${prog} · ⏱ ${fmtT(s.playSec || 0)}<br>${fmtD(d.t)}</div><span class="del">삭제</span>`;
    }
    const b = el('button', 'sl' + (!s ? ' empty' : '') + (askSlot === i || askDel === i ? ' ask' : ''), html);
    b.onclick = e => {
      if (e.target.classList.contains('del')) { if (askDel === i) { delSlot(i); askDel = null; $('#slotNote').textContent = `슬롯 ${pad2(i)}을 삭제했습니다`; } else { askDel = i; askSlot = null; $('#slotNote').textContent = `슬롯 ${pad2(i)}을 정말 삭제할까요? 삭제를 한 번 더 누르세요`; } renderSlots(); return; }
      if (slotMode === 'load') { if (!s) { $('#slotNote').textContent = '빈 슬롯입니다'; return; } if (loadSlot(i)) { showOv(null); toast(`슬롯 ${pad2(i)}을 불러왔습니다`, 'good'); } return; }
      if (s && askSlot !== i) { askSlot = i; askDel = null; $('#slotNote').textContent = `슬롯 ${pad2(i)}에 덮어쓸까요? 한 번 더 누르면 저장됩니다`; renderSlots(); return; }
      const ok = save(i); askSlot = null; $('#slotNote').textContent = ok ? `슬롯 ${pad2(i)}에 저장했습니다` : '브라우저 저장이 막혀 있어 이번 접속 동안만 유지됩니다'; renderSlots();
    };
    g.appendChild(b);
  }
  if (!$('#slotNote').textContent) $('#slotNote').textContent = slotMode === 'save' ? '저장할 슬롯을 선택하세요' : '불러올 슬롯을 선택하세요';
  if (!storageOK) $('#slotNote').textContent += ' (이 환경은 브라우저 저장이 막혀 있어 페이지를 닫으면 기록이 사라집니다)';
}

/* ---------------- 세이브 내보내기 / 가져오기 ---------------- */
let ieMode = 'export', ieArm = false;
function countSaves(){ let c = 0; for (let i = 1; i <= SLOTS; i++) if (readSlot(i)) c++; return c; }
function buildBackup(){ const slots = {}; for (let i = 1; i <= SLOTS; i++) { const d = readSlot(i); if (d) slots[i] = d; } return JSON.stringify({ app:'bookwarden', v:1, at:Date.now(), slots }); }
function openExport(){
  ieMode = 'export'; ieArm = false;
  const n = countSaves();
  $('#ieTitle').textContent = '세이브 내보내기';
  $('#ieDesc').innerHTML = n
    ? `현재 세이브 <b>${n}개</b>를 아래 코드로 만들었습니다. <b>복사</b>해서 메모장 등에 보관하세요. 다른 기기·브라우저의 <b>가져오기</b>에 붙여넣으면 그대로 복원됩니다.`
    : '저장된 세이브가 없습니다. 먼저 게임을 저장한 뒤 다시 시도하세요.';
  const ta = $('#ieText'); ta.value = n ? buildBackup() : ''; ta.readOnly = true; ta.placeholder = '';
  $('#ieFile').value = '';
  const b = $('#ieBtns'); b.innerHTML = '';
  if (n) {
    const cp = el('button', 'hb'); cp.textContent = '📋 복사'; cp.onclick = () => copyText(ta.value, cp);
    const dl = el('button', 'hb'); dl.textContent = '💾 파일로 저장(.json)'; dl.onclick = () => downloadBackup(ta.value);
    b.appendChild(cp); b.appendChild(dl);
  }
  $('#ieNote').textContent = '';
  showOv('#ovIE');
}
function openImport(){
  ieMode = 'import'; ieArm = false;
  $('#ieTitle').textContent = '세이브 가져오기';
  $('#ieDesc').innerHTML = '보관해 둔 세이브 코드를 아래에 <b>붙여넣거나</b>, <b>파일 선택</b>으로 .json을 불러오세요. 같은 번호의 슬롯은 <b>덮어씁니다</b>.';
  const ta = $('#ieText'); ta.value = ''; ta.readOnly = false; ta.placeholder = '여기에 세이브 코드를 붙여넣으세요…';
  $('#ieFile').value = '';
  const b = $('#ieBtns'); b.innerHTML = '';
  const fp = el('button', 'hb'); fp.textContent = '📁 파일 선택'; fp.onclick = () => $('#ieFile').click();
  const im = el('button', 'hb'); im.textContent = '가져오기'; im.onclick = tryImport;
  b.appendChild(fp); b.appendChild(im);
  $('#ieNote').textContent = '';
  showOv('#ovIE');
}
function tryImport(){
  const raw = $('#ieText').value.trim();
  if (!raw) { ieArm = false; $('#ieNote').textContent = '먼저 세이브 코드를 붙여넣거나 파일을 선택하세요.'; return; }
  let data; try { data = JSON.parse(raw); } catch(e) { ieArm = false; $('#ieNote').textContent = '코드 형식이 올바르지 않습니다. 복사한 코드 전체를 붙여넣었는지 확인하세요.'; return; }
  if (!data || data.app !== 'bookwarden' || !data.slots || typeof data.slots !== 'object') { ieArm = false; $('#ieNote').textContent = 'Bookwarden 세이브 코드가 아닙니다.'; return; }
  const keys = Object.keys(data.slots).filter(k => { const n = +k; return n >= 1 && n <= SLOTS && data.slots[k] && data.slots[k].S; });
  if (!keys.length) { ieArm = false; $('#ieNote').textContent = '가져올 수 있는 세이브가 없습니다.'; return; }
  if (!ieArm) { ieArm = true; $('#ieNote').textContent = `세이브 ${keys.length}개를 가져옵니다. 같은 번호 슬롯은 덮어써집니다. 한 번 더 누르면 적용됩니다.`; return; }
  let ok = 0; keys.forEach(k => { if (writeSlot(+k, data.slots[k])) ok++; });
  ieArm = false;
  $('#ieNote').textContent = `세이브 ${ok}개를 가져왔습니다.` + (storageOK ? '' : ' (이 환경은 브라우저 저장이 막혀 이번 접속 동안만 유지됩니다)');
  toast(`세이브 ${ok}개를 가져왔습니다`, 'good');
  if (typeof refreshTitle === 'function') refreshTitle();
  renderSlots();
}
function copyText(text, btn){
  const done = () => { if (btn) { const o = btn.textContent; btn.textContent = '✔ 복사됨'; setTimeout(() => { btn.textContent = o; }, 1500); } $('#ieNote').textContent = '클립보드에 복사했습니다. 안전한 곳에 붙여넣어 보관하세요.'; };
  const fallback = () => { const ta = $('#ieText'); ta.readOnly = false; ta.focus(); ta.select(); try { document.execCommand('copy'); done(); } catch(e) { $('#ieNote').textContent = '자동 복사가 막혀 있습니다. 코드를 길게 눌러(또는 Ctrl+A → Ctrl+C) 직접 복사하세요.'; } ta.readOnly = (ieMode === 'export'); };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, fallback); else fallback();
}
function downloadBackup(text){
  try {
    const blob = new Blob([text], { type:'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const d = new Date(); const stamp = `${d.getFullYear()}${pad2(d.getMonth() + 1)}${pad2(d.getDate())}`;
    a.href = url; a.download = `bookwarden_save_${stamp}.json`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    $('#ieNote').textContent = '파일로 저장했습니다. (다운로드가 막힌 환경에서는 위 코드를 복사해 보관하세요)';
  } catch(e) { $('#ieNote').textContent = '이 환경은 파일 저장이 막혀 있습니다. 위 코드를 복사해 보관하세요.'; }
}

/* ---------------- 게임 시작/종료 ---------------- */
function enterGame(){
  $('#title').classList.add('hidden'); $('#game').classList.remove('hidden'); showOv(null); $('#banner').classList.add('hidden');
  stack = []; dlgActive = false; $('#dlg').classList.add('hidden'); document.body.classList.remove('dlgOn'); closeShop(); closeInv(); started = true;
  renderAll(); const mv = $('#mapView'); mv.scrollTop = 0;
}
function toTitle(){ titleHush = false; if (sleeping) { clearInterval(sleeping.timer); sleeping = null; $('#sleep').classList.add('hidden'); } started = false; S = null; showOv(null); $('#game').classList.add('hidden'); $('#title').classList.remove('hidden'); $('#banner').classList.add('hidden'); refreshTitle(); playBgm(); document.body.className = 'night'; }
function refreshTitle(){ $('#btnCont').classList.toggle('dis', !anySave()); }


/* ---------------- 오프닝 시네마틱 (이름 정한 직후, 검은 화면 나레이션) ---------------- */
const CINE = [
  { t:'"세상의 균형은 오래전부터,\n금서 안에 잠들어 있었다."', big:true },
  { t:'벨 카스트로 공화국의 북서부.\n고성 위에 세워진 도시, 리델버그.' },
  { t:'수백 년의 지식을 품은 대도서관은\n이단 전쟁 이후 봉인된 지식의 보관소였다.' },
  { t:() => `내 이름은 <b>${S.name}</b>.\n이 도서관에서 일하는, 이름 없는 사서다.` },
  { t:'어느 날, 잊혀진 구역에서 낡은 서책에 손을 댔고\n그날부터 나는 세상 모든 금서의 기운을 느낄 수 있게 되었다.' },
  { t:'그리고 도시는 이상한 사건들로 어지러워지기 시작했다.\n이유 모를 광기, 퍼지는 이단 사상, 금서를 쫓는 의문의 자객.' },
  { t:'누군가 대도서관 깊은 곳에서\n금서를 풀어놓았다.' },
  { t:'나는 책을 관리하는 자, <b>Bookwarden</b>.\n금서를 추적하고, 퍼지는 왜곡을 막고, 숨겨진 진실을 기록한다.' },
  { t:'하지만 금서를 봉인할수록 드러나는 진실은\n내가 믿어 온 세계의 틀을 무너뜨린다.' },
  { t:'"진짜 이단은 누구인가.\n지식을 감추는 자인가, 드러내는 자인가."', big:true }
];
let cineActive = false, cineTimer = null, cineIdx = 0, cineDone = null;
function cineShow(){
  if (!cineActive) return;
  if (cineIdx >= CINE.length) { cineFinish(); return; }
  const b = CINE[cineIdx], t = typeof b.t === 'function' ? b.t() : b.t, box = $('#cineText');
  box.className = ''; void box.offsetWidth; box.innerHTML = t.replace(/\n/g, '<br>'); box.className = 'in' + (b.big ? ' big' : '');
  $('#cineCount').textContent = `${cineIdx + 1} / ${CINE.length}`;
  clearTimeout(cineTimer);
  cineTimer = setTimeout(cineNextOut, 2300 + t.replace(/<[^>]+>/g, '').length * 75);
}
function cineNextOut(){ clearTimeout(cineTimer); const box = $('#cineText'); box.className = 'out'; cineTimer = setTimeout(() => { cineIdx++; cineShow(); }, 900); }
function cineAdvance(){ if (!cineActive) return; const box = $('#cineText'); if (box.classList.contains('out')) return; cineNextOut(); }
function cineFinish(){
  if (!cineActive) return; cineActive = false; clearTimeout(cineTimer);
  const root = $('#cine'); root.classList.add('fade'); const cb = cineDone; cineDone = null; if (cb) cb();
  setTimeout(() => { if (!cineActive) root.classList.add('hidden'); }, 1000);
}
function playCine(done){
  cineDone = done; cineIdx = 0; cineActive = true;
  const root = $('#cine'); root.classList.remove('hidden', 'fade'); $('#cineText').className = '';
  setTimeout(cineShow, 700);
}

/* ---------------- 이벤트 연결 ---------------- */
const uiImgs = {};
function preload(){ ['ui/shop.png','ui/inv.png','ui/minimap.png','ui/questpanel.png','ui/questbar.png','ui/quick.png'].forEach(n => { const i = new Image(); i.src = AS(n); if (i.decode) i.decode().catch(() => {}); uiImgs[n] = i; });
  ['rin','irel','noel','hag','enoch','mari','jack','player','bendet','nora'].forEach(n => { const i = new Image(); i.src = AS(`portraits/${n}.webp`); });
  ['bg/ridel3.webp','bg/residence.webp','scenes/liblobby.webp','scenes/archive.webp','scenes/records.webp','scenes/hall.webp','scenes/vault.webp','scenes/square.webp','scenes/squareday.webp','scenes/kitchen.webp','scenes/living.webp','scenes/study.webp','scenes/homeroom.webp','scenes/housefront.webp','scenes/innhall.webp','scenes/innout.webp','scenes/innroom.webp','scenes/stall.webp','scenes/tavern.webp','scenes/townhall.webp','scenes/housefront.webp','scenes/homeroom.webp','scenes/study.webp','scenes/inn.webp','scenes/well.webp','ui/dialog.png','ui/choice_a.png','ui/choice_b.png'].forEach(n => { const i = new Image(); i.src = AS(n); if (i.decode) i.decode().catch(() => {}); uiImgs[n] = i; }); }
function buildPortraits(){ const st = $('#portStack'); const ids = ['nora','bendet','jack','mari','enoch','hag','noel','irel','rin','player','sil_craft','sil_worker','sil_herb','sil_elder','sil_child','sil_young','sil_tech','sil_mage','butcher','mother','mason','miner','miner2','mineelder','mute'];
  ids.forEach(id => { const i = new Image(); i.dataset.id = id; i.decoding = 'sync'; i.src = AS(`portraits/${id}.webp`); st.appendChild(i); });
  // 전부 미리 디코딩해서(그리고 항상 그려 둔 채로 겹쳐 두어) 처음 등장하는 순간에도 빈 프레임이 생기지 않게 한다
  $$('#portStack img').forEach(i => { if (i.decode) i.decode().catch(() => {}); }); }
function init(){
  fit(); buildIcons(); preload(); buildPortraits();
  // title particles
  const pp = $('#papers'); for (let i = 0; i < 14; i++) { const d = el('div', 'paper'); d.style.left = (Math.random() * 1280) + 'px'; d.style.animationDuration = (9 + Math.random() * 10) + 's'; d.style.animationDelay = (-Math.random() * 14) + 's'; d.style.transform = `scale(${0.6 + Math.random()})`; pp.appendChild(d); }
  refreshTitle(); playBgm();
  $('#btnNew').onclick = () => { titleHush = true; playBgm(); $('#ovName').classList.remove('hidden'); setTimeout(() => $('#nameInput').focus(), 50); };
  const nameBack = () => { $('#nameConfirm').classList.add('hidden'); $('#nameWarn').classList.remove('on'); $('#ovName').classList.add('hidden'); titleHush = false; playBgm(); };
  const startNew = () => { const v = $('#nameInput').value.replace(/[^가-힣ㄱ-ㅎㅏ-ㅣa-zA-Z0-9]/g, '').trim().slice(0, 8); S = newState(); if (v) S.name = v; $('#ovName').classList.add('hidden'); document.body.className = 'day'; playCine(() => { enterGame(); playBgm(); setTimeout(() => { if (S && !S.seen.intro && !dlgActive) run(SC.intro); }, 700); }); };
  const askName = () => {
    const v = $('#nameInput').value.replace(/[^가-힣ㄱ-ㅎㅏ-ㅣa-zA-Z0-9]/g, '').slice(0, 8);
    if (!v) { window.__nameWarn('이름을 입력해 주세요'); return; }
    $('#nameInput').value = v; $('#ncName').textContent = v; $('#nameConfirm').classList.remove('hidden');
  };
  const closeAsk = () => { $('#nameConfirm').classList.add('hidden'); setTimeout(() => $('#nameInput').focus(), 30); };
  $('#nameOk').onclick = askName;
  $('#ncYes').onclick = () => { $('#nameConfirm').classList.add('hidden'); $('#nameWarn').classList.remove('on'); startNew(); };
  $('#ncNo').onclick = closeAsk;
  $('#cine').onclick = e => { if (e.target.id === 'cineSkip') return; cineAdvance(); };
  $('#cineSkip').onclick = e => { e.stopPropagation(); cineFinish(); };
  { const ni = $('#nameInput'); let nwT = null;
    const NAME_OK = /[^가-힣ㄱ-ㅎㅏ-ㅣa-zA-Z0-9]/g;
    const warn = msg => { const w = $('#nameWarn'); w.textContent = msg || '공백, 특수문자, 이모지 입력은 불가능합니다'; w.classList.add('on'); };
    const clean = () => { const v = ni.value, c = v.replace(NAME_OK, ''); if (c !== v) { ni.value = c; warn(); } };
    ni.addEventListener('input', e => { if (!e.isComposing) clean(); });
    ni.addEventListener('compositionend', clean);
    ni.addEventListener('beforeinput', e => { if (e.data && !e.isComposing && NAME_OK.test(e.data)) { NAME_OK.lastIndex = 0; e.preventDefault(); warn(); } NAME_OK.lastIndex = 0; });
    window.__nameWarn = warn; }
  $('#nameInput').addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing) askName(); if (e.key === 'Escape') { if (!$('#nameConfirm').classList.contains('hidden')) closeAsk(); else nameBack(); } });
  $('#nameBack').onclick = nameBack;
  $('#btnCont').onclick = () => { if ($('#btnCont').classList.contains('dis')) { toast0('저장된 기록이 없습니다'); return; } $('#slotNote').textContent = ''; openSlots('load', true); };
  $('#btnHelp').onclick = () => { $('#ovHelp').classList.remove('hidden'); };
  $$('[data-close]').forEach(b => b.onclick = () => showOv(null));
  $$('.ov').forEach(o => o.addEventListener('mousedown', e => { if (e.target === o) showOv(null); }));
  $('#slotExport').onclick = openExport;
  $('#slotImport').onclick = openImport;
  $('#ieFile').addEventListener('change', e => {
    const f = e.target.files && e.target.files[0]; if (!f) return;
    const r = new FileReader();
    r.onload = () => { $('#ieText').value = String(r.result || '').trim(); ieArm = false; $('#ieNote').textContent = `'${f.name}'을 불러왔습니다. '가져오기'를 누르세요.`; };
    r.onerror = () => { $('#ieNote').textContent = '파일을 읽지 못했습니다.'; };
    r.readAsText(f);
  });
  $('#shopEnd').onclick = endTrade;
  $('#mapBack').onclick = () => { if (S.mapId === 'havel') leaveHavel(); else backToTown(); };
  $('#sleepWake').onclick = () => endSleep(false);
  $('#sleepSkip').onclick = skipSleep;
  $('#drinkEnd').onclick = () => { showOv(null); if (!dlgActive) run(curMenu === 'tavern' ? [L('jack', '허허, 다음에 또 오슈, 사서 양반.')] : [N('여관 주인이 손을 흔든다. "또 오세요!"')]); };
  $('#drinkInfo').onclick = () => { if (S.entry !== S.day) { drinkQuip = '"정보는 공짜가 아니야. 술 한 잔이 입장료지."'; renderDrink(); return; } showOv(null); if (!dlgActive) run(infoBeats()); };
  $('#goldIcon').src = ICON.coin;
  $('#pResume').onclick = () => showOv(null);
  $('#pSave').onclick = () => { $('#slotNote').textContent = ''; openSlots('save'); };
    $('#pLoad').onclick = () => { if (!anySave()) { toast('불러올 저장 파일이 없습니다'); return; } $('#slotNote').textContent = ''; openSlots('load'); };
  $('#pOpt').onclick = () => { syncOpt(); showOv('#ovOpt'); };
  $('#pTitle').onclick = () => arm($('#pTitle'), '저장하지 않은 진행은 사라집니다 · 한 번 더', '', () => { showOv(null); toTitle(); });
  $('#pReset').onclick = () => arm($('#pReset'), '현재 진행이 사라집니다 · 한 번 더', '', () => { toTitle(); titleHush = true; playBgm(); $('#ovName').classList.remove('hidden'); setTimeout(() => $('#nameInput').focus(), 50); });
  const syncOpt = () => { $('#optBgm').value = Math.round(OPT.bgm * 100); $('#optBgmV').textContent = Math.round(OPT.bgm * 100); $$('#optSpeed button').forEach(b => b.classList.toggle('cur', +b.dataset.v === OPT.speed)); };
  $('#optBgm').oninput = e => { OPT.bgm = e.target.value / 100; $('#optBgmV').textContent = e.target.value; saveOpt(); };
  $$('#optSpeed button').forEach(b => b.onclick = () => { OPT.speed = +b.dataset.v; saveOpt(); syncOpt(); toast('글자 속도: ' + b.textContent); });
  $('#optHelp').onclick = () => showOv('#ovHelp');
  $('#keyReset').onclick = () => { KEYDEF.forEach(k => { KEYS[k.id] = k.d; }); keyCap = null; saveKeys(); renderKeyHints(); renderKeyList(); toast('조작키를 기본값으로 되돌렸습니다', 'item'); };
  renderKeyHints();
  $('#giftBack').onclick = () => showOv(null);
  $('#stQuest').onclick = () => toggleQuest(); $('#stInv').innerHTML = ic('backpack'); $('#stInv').onclick = () => { if (dlgActive) return; toggleInv(); }; $('#invPanel .t').onclick = () => { if (!$('#invPanel').classList.contains('hidden')) toggleInv(); };
  { const ip = $('#invPanel'), sync = () => $('#stInv').classList.toggle('off', !ip.classList.contains('hidden')); new MutationObserver(sync).observe(ip, { attributes:true, attributeFilter:['class'] }); sync(); }
  $('#hbSkill').onclick = () => { if (dlgActive) return; openSkills(); };
  $$('#rlTabs button').forEach(b => b.onclick = () => { rlTab = b.dataset.t; renderRel(); });
  $('#hbSave').onclick = () => { if (dlgActive) { toast('대화 중에는 저장할 수 없습니다'); return; } $('#slotNote').textContent = ''; openSlots('save'); };
  $('#hbMenu').onclick = openPause;
  $('#minimap').addEventListener('click', e => { if (e.target.closest('.mb')) return; openWorld(); });
  { const g = $('.mb[data-mb="menu"]'); if (g) { g.dataset.mb = 'keys'; g.title = '조작키 설정'; } }
  $$('.mb').forEach(b => b.onclick = e => { e.stopPropagation(); const k = b.dataset.mb;
    if (k === 'here') { if (dlgActive) return; if (S.place) leavePlace(); else if (S.mapId === 'home') backToTown(); else openWorld(); }
    if (k === 'explore') { document.body.classList.toggle('explore'); b.classList.toggle('on'); toast(document.body.classList.contains('explore') ? '탐색 모드: 갈 수 있는 장소가 강조됩니다' : '탐색 모드 해제'); }
    if (k === 'journal') openJournal();
    if (k === 'keys') { openKeys(); } });
  $('#dlgBox').onclick = advanceDlg;
  // map drag
  const mv = $('#mapView'); let drag = null;
  mv.addEventListener('pointerdown', e => { if (e.target.closest('.pin')) return; drag = { y:e.clientY, t:mv.scrollTop }; mv.setPointerCapture(e.pointerId); });
  const sv = $('#sceneView'); let wd = null, dragged = false;
  sv.addEventListener('pointerdown', e => { if (wide && wide.ok) { wd = { x:e.clientX, t:wide.t, moved:false }; } });
  addEventListener('pointermove', e => { if (!wd || !wide) return; const dx = e.clientX - wd.x; if (Math.abs(dx) > 6) { wd.moved = true; sv.classList.add('grabbing'); } if (wd.moved) { wide.t = wide.cur = Math.min(1, Math.max(0, wd.t - dx / scale / (wide.W - 1280))); applyWide(); } });
  addEventListener('pointerup', () => { if (wd && wd.moved) { dragged = true; setTimeout(() => { dragged = false; }, 0); } wd = null; sv.classList.remove('grabbing'); });
  sv.addEventListener('click', e => { if (dragged) { e.stopPropagation(); e.preventDefault(); } }, true);
  mv.addEventListener('pointermove', e => { if (drag) mv.scrollTop = drag.t - (e.clientY - drag.y) / scale; });
  mv.addEventListener('pointerup', () => drag = null);
  addEventListener('keydown', e => {
    if (keyCap) { if ($('#ovKeys').classList.contains('hidden')) keyCap = null; else { e.preventDefault(); capKey(e); return; } }
    if (sleeping) { if (e.code === 'Escape') endSleep(false); return; }
    if (cineActive) { if (e.code === 'Escape') cineFinish(); else if (e.code === 'Space' || e.code === 'Enter') { e.preventDefault(); cineAdvance(); } return; }
    if (!started) return;
    if (e.code === 'Escape') { if (anyOv()) showOv(null); else if (!dlgActive) openPause(); return; }
    if (e.code === 'Space' || e.code === 'Enter') { if (dlgActive) { e.preventDefault(); advanceDlg(); } return; }
    if (dlgActive) return;
    const AR = { ArrowLeft:'left', ArrowRight:'right', ArrowUp:'up', ArrowDown:'down' };
    const act = AR[e.code] || Object.keys(KEYS).find(id => KEYS[id] === e.code);
    if (!act) return;
    if (anyOv()) {
      const SW = { '#ovSkill':['skill','rel'], '#ovWorld':['map'], '#ovJournal':['journal'], '#ovStash':[], '#ovCraft':[] };
      const open = Object.keys(SW).find(k => !$(k).classList.contains('hidden'));
      if (!open || !['quest','inv','map','journal','skill','rel','shop'].includes(act)) return;
      e.preventDefault();
      const same = open === '#ovSkill' ? ((act === 'skill' && rlTab === 'sk') || (act === 'rel' && rlTab === 'rel')) : SW[open].includes(act);
      if (open === '#ovSkill' && (act === 'skill' || act === 'rel') && !same) { openSkills(act === 'skill' ? 'sk' : 'rel'); return; }
      showOv(null);
      if (same) return;
    }
    const MVD = { left:'L', right:'R', up:'U', down:'D' };
    if (MVD[act]) { e.preventDefault(); moveKey(MVD[act]); return; }
    if (act === 'quest') toggleQuest(); else if (act === 'inv') toggleInv(); else if (act === 'shop') toggleShop(); else if (act === 'map') openWorld(); else if (act === 'journal') openJournal(); else if (act === 'skill') openSkills('sk'); else if (act === 'rel') openSkills('rel'); else if (act === 'rest') rest();
    else if (/^q[1-5]$/.test(act)) { const id = S.quick[+act[1] - 1]; if (id) { if (ITEMS[id].use) useItem(id); else toast(`${ITEMS[id].n}: 지금은 쓸 곳이 없다`); } }
  });
  setInterval(() => { if (S && started && !document.hidden) S.playSec = (S.playSec || 0) + 1; if (!$('#ovPause').classList.contains('hidden')) updPlay(); }, 1000);
  window.__bw = { get S(){ return S; }, advance, run, SC, enterPlace, startSleep, endSleep, openMenu, wellFill, openStash, get sleeping(){ return sleeping; }, get bgm(){ return bgmVoices; }, renderAll, openStall, runAndCheck, SKILLS };
}
init();
