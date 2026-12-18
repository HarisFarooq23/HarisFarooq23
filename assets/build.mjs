// Draws every SVG in this folder. Run: node assets/build.mjs
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const OUT = dirname(fileURLToPath(import.meta.url));
const save = (n, s) => writeFileSync(join(OUT, n), s.replace(/\n\s*/g, '\n').trim() + '\n');

const C = { ink:'#0d1b2a', night:'#14304a', teal:'#24566b', rose:'#c8644f', amber:'#f2b544', cream:'#f6e7c8', paper:'#f4e6c6', green:'#0f6b4a', dgreen:'#0a4733', rust:'#a63d2f', blue:'#1f6f8b', steel:'#6f8594' };
const MONO = "ui-monospace,SFMono-Regular,Menlo,Consolas,'Liberation Mono',monospace";
const CALM = '@media (prefers-reduced-motion:reduce){*{animation:none!important}.mover{display:none}}';

// 5x7 pixel font, one 5-bit number per row
const F = Object.fromEntries(Object.entries({
A:'0E11111F111111',B:'1E11111E11111E',C:'0E11101010110E',D:'1E11111111111E',E:'1F10101E10101F',F:'1F10101E101010',G:'0E11101711110F',H:'1111111F111111',I:'0E04040404040E',J:'0702020202120C',K:'11121418141211',L:'1010101010101F',M:'111B1515111111',N:'11191513111111',O:'0E11111111110E',P:'1E11111E101010',Q:'0E11111115120D',R:'1E11111E141211',S:'0F10100E01011E',T:'1F040404040404',U:'1111111111110E',V:'11111111110A04',W:'11111115151B11',X:'11110A040A1111',Y:'11110A04040404',Z:'1F01020408101F',
0:'0E11131519110E',1:'040C040404040E',2:'0E11010204081F',3:'1F02040201110E',4:'02060A121F0202',5:'1F101E0101110E',6:'0608101E11110E',7:'1F010204080808',8:'0E11110E11110E',9:'0E11110F01020C',
'.':'00000000000C0C',',':'000000000C0408','-':'0000001F000000','+':'0004041F040400','/':'00010204081000',' ':'00000000000000'
}).map(([k,v]) => [k, v.match(/../g).map(h => parseInt(h,16))]));
const glyph = (ch, x, y, s) => { let d=''; (F[ch] ?? F[' ']).forEach((row,r) => { for (let c=0;c<5;c++) if (row>>(4-c)&1) { let n=1; while (c+n<5 && row>>(4-c-n)&1) n++; d+=`M${x+c*s} ${y+r*s}h${n*s}v${s}h${-n*s}z`; c+=n; } }); return d; };
const text = (t, x, y, s) => [...t].map((ch,i) => glyph(ch, x+i*6*s, y, s)).join('');
const wide = (t, s) => (t.length*6-1)*s;
const P = 4; // one art pixel
const r = (x,y,w,h,f) => `<rect x="${x*P}" y="${y*P}" width="${w*P}" height="${h*P}" fill="${f}"/>`;

// dithered sky: Bayer 4x4 between palette stops
const B = [0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
function sky(id, h, stops) {
  let by = {};
  for (let y=0;y<h;y++) { const t=y/(h-1)*(stops.length-1), i=Math.min(stops.length-2,Math.floor(t)), f=t-i;
    for (let x=0;x<4;x++) { const c = f > (B[(y%4)*4+x]+.5)/16 ? stops[i+1] : stops[i]; (by[c]??=[]).push(`M${x*P} ${y*P}h${P}v${P}h-${P}z`); } }
  return `<pattern id="${id}" width="16" height="${h*P}" patternUnits="userSpaceOnUse">${Object.entries(by).map(([c,d])=>`<path fill="${c}" d="${d.join('')}"/>`).join('')}</pattern>`;
}
// periodic ridge, so the landscape loops with no seam
const ridge = (W, base, waves, bottom) => { let d=`M0 ${bottom*P}`; for (let x=0;x<W;x+=2) { const y=Math.round(base+waves.reduce((a,[k,amp,ph])=>a+amp*Math.sin(2*Math.PI*k*x/W+ph),0)); d+=`V${y*P}H${(x+2)*P}`; } return d+`V${bottom*P}z`; };
const loop = (W, cls, inner) => `<g class="${cls}"><g>${inner}</g><g transform="translate(${W*P} 0)">${inner}</g></g>`;

const mazar = (x,y,f) => r(x,y-9,18,9,f)+r(x+2,y-12,14,3,f)+r(x+3,y-15,12,3,f)+r(x+5,y-18,8,3,f)+r(x+8,y-21,2,3,f)+r(x+7,y-6,4,6,C.amber);
const minar = (x,y,f) => r(x-4,y-3,12,3,f)+r(x-2,y-7,8,4,f)+r(x,y-24,4,17,f)+r(x-1,y-25,6,2,f)+r(x+1,y-30,2,5,f)+r(x+1,y-20,1,2,C.amber)+r(x+1,y-14,1,2,C.amber);
const faisal = (x,y,f) => { let s=''; for(let i=0;i<9;i++) s+=r(x+6+i,y-3-i*1.5,20-2*i,1.5,f); return s+r(x+6,y-3,20,3,f)+[2,29].map(a=>r(x+a,y-22,1,22,f)+r(x+a-.5,y-16,2,1,f)).join('')+r(x+14,y-3,4,3,C.amber); };

function coach(x, y, n) { let s = r(x,y,46,17,C.green)+r(x+1,y-1,44,1,C.dgreen)+r(x,y+10,46,2,C.amber)+r(x,y+15,46,2,C.dgreen)+r(x+46,y+13,3,1,C.ink);
  for (let i=0;i<6;i++) { const wx=x+3+i*7; s+=r(wx,y+3,5,5,(i+n)%5===3?'#28594c':'#ffd978'); if ((i*3+n)%4===0) s+=r(wx+1,y+5,2,3,'#5b3527')+r(wx+1,y+4,2,1,'#2a1712'); }
  return s+wheels(x+5,y+17)+wheels(x+33,y+17); }
const wheels = (x,y) => r(x,y,9,1,'#1c2730')+[0,5].map(a=>`<g class="w">${r(x+a,y,4,3,'#1c2730')}${r(x+a+1,y+1,1,1,C.steel)}</g>`).join('');
function train(x, y) { let s=''; for (let i=0;i<3;i++) s+=coach(x+i*49,y,i); const l=x+147;
  s+=r(l,y+1,44,16,C.green)+r(l+4,y-1,24,2,C.dgreen)+r(l+30,y-3,12,4,C.green)+r(l+30,y-4,11,1,C.dgreen)+r(l+33,y-1,7,5,'#ffd978')+r(l+36,y,2,4,'#5b3527')+r(l+44,y+6,3,11,C.green)+r(l,y+10,47,2,C.amber)+r(l,y+15,47,2,C.dgreen)+r(l+46,y+7,2,2,'#fff6d8');
  for (let i=0;i<5;i++) s+=r(l+4+i*5,y+3,3,5,C.dgreen);
  s+=wheels(l+5,y+17)+wheels(l+31,y+17)+`<path fill="#ffe9a8" opacity=".22" d="M${(l+48)*P} ${(y+7)*P}L${(l+110)*P} ${(y+1)*P}V${(y+20)*P}L${(l+48)*P} ${(y+9)*P}z"/>`;
  for (let i=0;i<4;i++) s+=`<rect class="puff" style="animation-delay:${-i*.6}s" x="${(l+10)*P}" y="${(y-5)*P}" width="12" height="12" fill="${C.cream}"/>`;
  return s; }
const rails = (W,y) => { let s=r(0,y,W,1,'#8d9aa2')+r(0,y+1,W,1,'#33424d'); for (let x=0;x<W;x+=5) s+=r(x,y+2,3,1,'#5a3e2e'); return s; };
const TRAINCSS = `.bob{animation:bob .5s steps(2) infinite}@keyframes bob{50%{transform:translateY(2px)}}.puff{opacity:0;animation:puff 2.4s linear infinite}@keyframes puff{0%{opacity:.55;transform:none}100%{opacity:0;transform:translate(-150px,-52px)}}`;

{ // hero
  const W=300,H=130,title='HARIS FAROOQ',ts=12,tx=(1200-wide(title,ts))/2,ty=64;
  let stars='',seed=7; const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  for(let i=0;i<70;i++) stars+=`<rect class="st" style="animation-delay:${(-rnd()*5).toFixed(1)}s" x="${Math.floor(rnd()*W)*P}" y="${Math.floor(rnd()*52)*P}" width="4" height="4" fill="${C.cream}"/>`;
  const moon=[[4,8],[2,12],[1,14],[0,16],[0,16],[0,16],[0,16],[0,16],[0,16],[0,16],[0,16],[1,14],[2,12],[4,8]].map(([a,w],i)=>r(266+a,5+i,w,1,C.cream)).join('')+r(270,9,3,2,'#dcc79c')+r(276,13,3,2,'#dcc79c')+r(271,15,2,1,'#dcc79c');
  const letters=[...title].map((ch,i)=>`<g class="l" style="animation-delay:${(i*.09).toFixed(2)}s"><path fill="${C.rust}" d="${glyph(ch,tx+i*6*ts+6,ty+6,ts)}"/><path fill="${C.cream}" d="${glyph(ch,tx+i*6*ts,ty,ts)}"/></g>`).join('');
  const sub='I TRAIN MODELS. SOMETIMES I MODEL TRAINS.';
  const far=`<path fill="#2b4f66" d="${ridge(W,74,[[3,6,0],[7,4,1],[13,2,2]],H)}"/>`;
  const mid=`<path fill="#173848" d="${ridge(W,90,[[2,3,1],[5,2,0]],H)}"/>`+mazar(30,91,'#173848')+minar(122,90,'#173848')+faisal(205,92,'#173848');
  let near=`<path fill="#0f2a30" d="${ridge(W,104,[[4,2,0],[9,1,2]],H)}"/>`; for(const x of [12,58,71,140,188,236,281]) near+=r(x,98,1,8,'#0b1f24')+r(x-3,94,7,5,'#0b1f24')+r(x-2,92,5,2,'#0b1f24');
  let poles=''; for(let x=20;x<W;x+=75) poles+=r(x,86,1,40,'#08161b')+r(x-4,89,9,1,'#08161b')+r(x-4,88,1,1,C.cream)+r(x+4,88,1,1,C.cream);
  save('hero.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 520" role="img" aria-label="Haris Farooq. I train models. Sometimes I model trains."><title>Haris Farooq</title><defs>${sky('s',100,[C.ink,C.night,C.teal,C.rose,C.amber])}<clipPath id="c"><rect width="1200" height="520" rx="14"/></clipPath></defs>
  <style>.far,.mid,.near,.pole{animation:go 90s linear infinite}.mid{animation-duration:45s}.near{animation-duration:18s}.pole{animation-duration:5s}@keyframes go{to{transform:translateX(-1200px)}}.st{animation:tw 5s steps(3) infinite}@keyframes tw{50%{opacity:.15}}.l{animation:hop 7s ease-in-out infinite}@keyframes hop{0%,8%,100%{transform:none}4%{transform:translateY(-18px)}}${TRAINCSS}${CALM}</style>
  <g clip-path="url(#c)" shape-rendering="crispEdges"><rect width="1200" height="520" fill="url(#s)"/>${stars}${moon}${loop(W,'far',far)}${loop(W,'mid',mid)}${loop(W,'near',near)}
  ${r(0,119,W,11,'#0b1f24')}${rails(W,121)}<g class="bob">${train(38,101)}</g>${loop(W,'pole',poles)}${letters}<path fill="${C.amber}" d="${text(sub,(1200-wide(sub,4))/2,180,4)}"/></g></svg>`);
}
{ // footer
  const t='MIND THE GAP BETWEEN TRAIN AND TEST.';
  save('footer.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 220" role="img" aria-label="Mind the gap between train and test."><defs>${sky('s',55,[C.ink,C.night,C.teal])}<clipPath id="c"><rect width="1200" height="220" rx="14"/></clipPath></defs><style>.run{animation:run 16s linear infinite}@keyframes run{from{transform:translateX(-1260px)}to{transform:translateX(1240px)}}${TRAINCSS}${CALM}</style>
  <g clip-path="url(#c)" shape-rendering="crispEdges"><rect width="1200" height="220" fill="url(#s)"/>${r(0,47,300,8,'#0b1f24')}${rails(300,49)}<g class="run"><g class="bob">${train(50,29)}</g></g><path fill="${C.cream}" d="${text(t,(1200-wide(t,4))/2,34,4)}"/></g></svg>`);
}
// 16x16 ticket sprites. letters index the colour key below
const K={c:C.cream,a:C.amber,k:C.ink,r:C.rust,g:C.green,s:C.steel};
const S={
shield:['................','..cccccccccccc..','..c....aa....c..','..c...aaa....c..','..c..aaa.....c..','..c.aaaaaaa..c..','..c....aaaa..c..','..c....aaa...c..','..c...aaa....c..','..c...aa.....c..','...c..a.....c...','...c........c...','....c......c....','.....c....c.....','......cccc......','................'],
window:['................','.cccccccccccccc.','.ckkkkkkkkkkkkc.','.ckkkkkkkkkaakc.','.ckkkkkkkkkaakc.','.ckkkkkkkkkkkkc.','.ckkkcckkkkkkkc.','.ckkcccckkcckkc.','.ckccccccccccck.','.cggggggggggggc.','.cggggggggggggc.','.cccccccccccccc.','................','..aaaaaaaaaaaa..','..a..........a..','................'],
orb:['................','....cccccc......','...cssssssc.....','..cssaasssc.....','..cssaassssc....','..csssssassc....','..cssssssasc....','..csssssassc....','...csssssssc....','....cssssscc....','.....cccccacc...','...........aaa..','............aaa.','.............aa.','................','................'],
doc:['................','.ccccccc........','.c.....cc.......','.c.rrr..c.......','.c......c..aaaa.','.c.rrrr.c..a..a.','.c......c..aaaa.','.c.rrr..caaa..a.','.c......c..aaaa.','.c.rrrr.c..a..a.','.c......c..aaaa.','.c.rr...c..a..a.','.c......c..aaaa.','.cccccccc.......','................','................'],
chart:['................','.............a..','.............a..','............aaa.','.........a..aaa.','.........a..aaa.','...r....aaa.aaa.','...r....aaa..a..','..rrr.a.aaa..a..','..rrr.a..a......','..rrraaa.a......','..rrraaa........','...r.aaa........','...r..a.........','.cccccccccccccc.','................'],
bus:['................','................','..cccccccccccc..','.cccccccccccccc.','.ckkkckkkckkkkc.','.ckkkckkkckkkkc.','.ckkkckkkckkkkc.','.cccccccccccccc.','.aaaaaaaaaaaaaa.','.ccccccccccccca.','.cccccccccccccc.','..kkk......kkk..','..ksk......ksk..','..kkk......kkk..','................','................']};
const sprite=(n,x,y,s)=>S[n].map((row,j)=>[...row].map((ch,i)=>K[ch]?`<rect x="${x+i*s}" y="${y+j*s}" width="${s}" height="${s}" fill="${K[ch]}"/>`:'').join('')).join('');
const esc=t=>t.replace(/&/g,'&amp;');
[
['pasbaan','PASBAAN','shield',C.green,['AI guardian against unfair','electricity bills and','one-sided contracts.'],'Next.js / FastAPI / Gemini / RAG','LIVE'],
['window-seat','WINDOW SEAT','window',C.blue,['Pixel-art railway game across','Pakistan. Every sprite and','sound is made in code.'],'Phaser / React / Solidity','GAME'],
['gitoracle','GITORACLE','orb',C.night,['Searches 1.8M+ GitHub repos','and estimates how hard each','one is to work on.'],'Flask / PostgreSQL / TypeScript','DATA'],
['llm-extract','LLM EXTRACT','doc',C.dgreen,['Drop in scientific PDFs,','run one command, get back','a clean, typed dataset.'],'Python / Ollama / Parquet','RESEARCH'],
['kse-100','KSE-100','chart',C.ink,['Forecasts Pakistan\u2019s stock','index. 76.54% accuracy on','market regimes. Team build.'],'XGBoost / LightGBM / BiLSTM','MARKETS'],
['transit','GIKI TRANSIT','bus',C.rust,['Campus shuttle dispatch in','pure C++. No STL: every data','structure built by hand.'],'C++ / AVL / BST / Queues','SYSTEMS'],
].forEach(([file,name,icon,col,desc,tech,tag],i)=>save(`ticket-${file}.svg`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 270" role="img" aria-label="${name}: ${esc(desc.join(' '))}"><defs><mask id="m"><rect width="600" height="270" rx="12" fill="#fff"/><circle cx="170" cy="0" r="14"/><circle cx="170" cy="270" r="14"/></mask></defs><style>.i{animation:f 4s steps(4) infinite;animation-delay:${-i*.7}s}@keyframes f{50%{transform:translateY(-8px)}}.g{animation:g 8s ease-in-out infinite;animation-delay:${i*.5}s}@keyframes g{0%,70%{transform:translateX(0)}100%{transform:translateX(1000px)}}${CALM}</style>
  <g mask="url(#m)"><rect width="600" height="270" fill="${C.paper}"/><rect width="170" height="270" fill="${col}"/><g class="i" shape-rendering="crispEdges">${sprite(icon,29,52,7)}</g><path fill="${C.cream}" d="${text('NO. 0'+(i+1),85-wide('NO. 0'+(i+1),3)/2,212,3)}"/><path d="M170 22V250" stroke="${C.ink}" stroke-opacity=".45" stroke-width="3" stroke-dasharray="7 7"/>
  <path fill="${C.ink}" d="${text(name,198,30,5)}"/><g font-family="${MONO}" fill="${C.ink}"><g font-size="21">${desc.map((d,j)=>`<text x="198" y="${104+j*29}">${esc(d)}</text>`).join('')}</g><text x="198" y="${238}" font-size="17" fill="#5b4a2e">${esc(tech)}</text></g>
  <path fill="${C.rust}" d="${text(tag,578-wide(tag,2),198,2)}"/><path class="g mover" d="M-160 0h60l-90 270h-60z" fill="#fff" opacity=".35"/></g></svg>`));

{ // stack as a transit map
  const L=[
   ['MODELS',C.rust,'M90 138H130L198 70H850',70,[[300,'scikit-learn'],[470,'XGBoost'],[640,'LightGBM'],[810,'BiLSTM']]],
   ['LANGUAGE','#c98a12','M90 160H850',160,[[300,'spaCy'],[470,'BERT'],[640,'Hugging Face'],[810,'Gemini']]],
   ['SERVERS',C.green,'M90 182H130L198 250H910',250,[[300,'Flask'],[470,'FastAPI'],[640,'PostgreSQL']]],
   ['SCREENS',C.blue,'M90 340H800L868 272H910',340,[[300,'React'],[470,'Next.js'],[610,'Phaser'],[750,'Tailwind']]],
   ['HERITAGE LINE',C.steel,'M90 430H640',430,[[300,'Linked lists'],[470,'AVL trees'],[640,'Dijkstra']]]];
  const st=(x,y)=>`<circle cx="${x}" cy="${y}" r="9" fill="${C.paper}" stroke="${C.ink}" stroke-width="4"/>`, cap=(x,y,h)=>`<rect x="${x-12}" y="${y-12}" width="24" height="${h+24}" rx="12" fill="${C.paper}" stroke="${C.ink}" stroke-width="4"/>`;
  save('stack-map.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 490" role="img" aria-label="Tech stack drawn as a transit map"><style>${CALM}</style><rect width="1000" height="490" rx="14" fill="${C.paper}"/>
  ${L.map(([n,c,d],i)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"${i===4?' stroke-dasharray="16 14"':''}/>`).join('')}
  ${L.map(([n,c,d],i)=>[0,1].map(k=>`<g class="mover"><rect x="-17" y="-7" width="34" height="14" rx="4" fill="${C.ink}"/><path d="M-11-3h6v5h-6zM-2-3h6v5h-6zM7-3h5v5h-5z" fill="#ffd978"/><animateMotion dur="${11+i*2}s" begin="${-k*(5.5+i)}s" repeatCount="indefinite" rotate="auto" path="${d}"/></g>`).join('')).join('')}
  ${L.map(([n,c,,y,s])=>`<path fill="${c}" d="${text(n,205,y-30,2)}"/>`+s.map(([x])=>st(x,y)).join('')).join('')}${cap(90,138,44)}${cap(910,250,22)}${st(90,340)}${st(90,430)}
  <g font-family="${MONO}" font-size="20" fill="${C.ink}" text-anchor="middle">${L.map(([,,,y,s])=>s.map(([x,t])=>`<text x="${x}" y="${y+35}">${t}</text>`).join('')).join('')}<g font-weight="700"><text x="90" y="222">Python</text><text x="910" y="312">Firebase</text><text x="90" y="375">TypeScript</text><text x="90" y="465">C++</text></g></g></svg>`);
}
for (const [f,t,c] of [['portfolio','PORTFOLIO',C.green],['linkedin','LINKEDIN',C.blue]]) save(`button-${f}.svg`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 60" role="img" aria-label="${t}"><rect width="260" height="60" rx="8" fill="${c}"/><rect x="5" y="5" width="250" height="50" rx="5" fill="none" stroke="${C.cream}" stroke-width="2" stroke-dasharray="6 5"/><path fill="${C.cream}" d="${text(t,130-wide(t,3)/2,20,3)}"/></svg>`);
