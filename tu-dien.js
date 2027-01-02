/* Tra từ điển Pháp - Việt, dùng chung cho các trang ôn từ vựng Édito.
   Trang đưa các hàm cần dùng qua window.EDITO. Dữ liệu nằm ở tu-dien-data.js, chỉ tải khi người học tra từ lần đầu. */
(()=>{
const {ALL,TOPICS,esc,norm,strip,spk,say}=window.EDITO;
const DATA=new URL('tu-dien-data.js',document.currentScript.src).href,VERBS=new URL('tu-dien-chia.js',document.currentScript.src).href,SENT=new URL('tu-dien-vidu.js',document.currentScript.src).href;
const css=document.createElement('style');
css.textContent=`
.dfab{position:fixed;right:max(16px,env(safe-area-inset-right));bottom:max(16px,env(safe-area-inset-bottom));z-index:8;border-radius:999px;box-shadow:0 6px 20px #0005;display:inline-flex;gap:8px;align-items:center;min-height:48px}
.dfab[hidden],.dpop[hidden],.dpan[hidden]{display:none}
.dpop{position:fixed;z-index:12;border-radius:999px;box-shadow:0 6px 20px #0005;padding:8px 14px;font-size:15px;max-width:min(320px,calc(100vw - 24px));overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dpan{position:fixed;z-index:11;right:16px;bottom:16px;width:min(420px,calc(100vw - 32px));height:min(660px,calc(100dvh - 32px));background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:20px;box-shadow:0 16px 50px #0006;display:flex;flex-direction:column;overflow:hidden}
.dhd{display:flex;align-items:center;gap:8px;padding:12px 12px 8px 18px}
.dhd h2{font-size:19px;flex:1}
.dhd button{min-width:44px;min-height:44px;border-radius:12px;font-size:20px}
.dhd button:hover{background:var(--line)}
.dsr{padding:0 16px 10px;border-bottom:1px solid var(--line)}
.dsr .search{margin:0}
.dbd{overflow-y:auto;overscroll-behavior:contain;padding:14px 18px 20px;flex:1}
.dbd p{margin:0 0 10px}.dbd .hint{font-size:14px}
.dbd h3{font-size:14px;color:var(--mute);margin:16px 0 6px}
.dbd h3:first-child{margin-top:0}
.drow{display:block;width:100%;text-align:left;padding:9px 10px;border-radius:10px;min-height:44px;margin:0 -10px;width:calc(100% + 20px)}
.drow:hover,.drow:focus-visible{background:var(--bg)}
.drow b{margin-right:8px}.drow span{color:var(--mute);font-size:15px}
.dw{display:flex;align-items:center;gap:10px 12px;flex-wrap:wrap;margin:0 0 4px}
.dw strong{font-size:26px;line-height:1.15;overflow-wrap:anywhere}
.dipa{color:var(--mute)}
.dform{color:var(--mute);font-size:15px}
.dent+.dent{border-top:1px solid var(--line);margin-top:18px;padding-top:16px}
.dpos{font-weight:700;margin:14px 0 4px!important}
.dg{margin:0;padding-left:22px}.dg li{margin:0 0 8px}
.dg li::marker{color:var(--mute)}
.dex{display:block;font-size:15px;color:var(--mute);margin-top:2px}
.dex i{color:var(--ink)}
.dme{background:var(--bg);border-radius:14px;padding:10px 14px;margin:10px 0}
.dme small{display:block;color:var(--mute);font-size:13px}
.dln{display:flex;gap:6px 16px;flex-wrap:wrap;margin-top:18px;font-size:14px}
.dln a,.dsrc a{color:inherit}
.dsrc{font-size:13px;color:var(--mute);margin-top:14px!important}
.dch{display:flex;gap:8px;flex-wrap:wrap}
.dtap{cursor:pointer}
.dvd{margin:12px 0}
.dvx{display:flex;gap:10px;align-items:center;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--line)}
.dvx:last-child{border-bottom:0}
.dvx .dex{margin:0;min-width:0;font-size:16px}.dvx i{display:block;font-style:normal}.dvx span{font-size:15px}.dvx a{color:inherit;font-size:13px;white-space:nowrap}
.dcj{margin:12px 0 4px}
.dcj>summary,.dcj details>summary{cursor:pointer;min-height:44px;display:flex;align-items:center;font-weight:700}
.dcj summary::before{content:'▸';margin-right:8px;color:var(--mute)}.dcj details[open]>summary::before,details.dcj[open]>summary::before{content:'▾'}
.dch2{display:flex;align-items:center;justify-content:space-between;gap:6px 10px;flex-wrap:wrap;margin-bottom:8px}
.dch2 b{font-size:16px}
.dgr{display:grid;grid-template-columns:repeat(auto-fit,minmax(168px,1fr));gap:10px}
.dt{background:var(--bg);border-radius:14px;padding:10px 6px 6px;min-width:0}
.dt h4{font-size:15px;margin:0 8px 4px;line-height:1.25}.dt h4 small{display:block;font-weight:400;color:var(--mute);font-size:13px}
.dt button{display:block;width:100%;text-align:left;padding:4px 8px;min-height:32px;border-radius:8px;font-size:15px;line-height:1.35;overflow-wrap:anywhere}
.dt button:hover,.dt button:focus-visible{background:var(--line)}
.dt button span{color:var(--mute)}.dt button b{font-weight:700}
.dt .on{outline:2px solid currentColor;outline-offset:-2px}
.dcj .hint{margin:8px 0 0}
body{padding-bottom:72px}
@media(max-width:640px){
 .dpan{left:0;right:0;bottom:0;width:100%;height:min(76dvh,640px);border-radius:20px 20px 0 0;border-width:1px 0 0;padding-bottom:env(safe-area-inset-bottom)}
 .dfab{padding:0;width:52px;height:52px;justify-content:center;font-size:22px}.dfab span{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
}`;
document.head.append(css);
document.body.insertAdjacentHTML('beforeend',`
<button class="btn dfab" id="dFab" aria-haspopup="dialog" aria-label="Tra từ điển">📖<span>Tra từ điển</span></button>
<button class="btn dpop" id="dPop" hidden></button>
<section class="dpan" id="dPan" role="dialog" aria-labelledby="dTtl" hidden>
 <div class="dhd"><button id="dBack" aria-label="Quay lại" hidden>←</button><h2 id="dTtl">Từ điển Pháp - Việt</h2><button id="dClose" aria-label="Đóng từ điển">✕</button></div>
 <form class="dsr" id="dForm"><input class="search" id="dQ" type="search" enterkeyhint="search" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Gõ từ tiếng Pháp hoặc tiếng Việt" aria-label="Từ cần tra"></form>
 <div class="dbd" id="dBody" aria-live="polite"></div>
</section>`);
const el=id=>document.getElementById(id),fab=el('dFab'),pop=el('dPop'),pan=el('dPan'),q=el('dQ'),body=el('dBody'),back=el('dBack');

/* ---------- dữ liệu ---------- */
let E=null,FORM,PLAIN,loading=null;
const tidy=s=>s.toLowerCase().replace(/['‘`ʼ]/g,'’').replace(/\u00ad/g,'').replace(/\s+/g,' ').replace(/^[^\p{L}]+|[^\p{L}’]+$/gu,'').normalize('NFC');
function load(){
  return loading||(loading=new Promise((ok,no)=>{const s=document.createElement('script');s.src=DATA;s.onload=ok;s.onerror=no;document.head.append(s)}).then(()=>{
    E=new Map();FORM=new Map();PLAIN=new Map();
    const add=(m,k,v)=>{const a=m.get(k);if(a)a.push(v);else m.set(k,[v])};
    for(const l of window.DICT_RAW.split('\n')){const [w,ipa,r,b,f,bk]=l.split('\t');
      const k=w.toLowerCase(),n=norm(w),e={w,k,n,ipa,r:Math.min(9,+r),fr:+r,b,bk:bk?bk.split('|').map(x=>x.split('›')):[]};
      if(!E.has(k))E.set(k,e);add(PLAIN,n,e);
      if(f)for(let c of f.split(',')){const top=c[0]==='!';if(top)c=c.slice(1);
        const x=c[0]==='~'?c.slice(1):w.slice(0,w.length-(c.charCodeAt(0)-48))+c.slice(1);add(FORM,x,{e,top})}}
    delete window.DICT_RAW;
    return Promise.all([loadVerbs(),loadSent()]);
  }).catch(e=>{loading=null;E=null;throw e}));
}
// bảng chia nằm ở tệp riêng; tải lỗi thì từ điển vẫn dùng được, chỉ thiếu bảng
let VB=new Map(),TP=[];
const loadVerbs=()=>new Promise(ok=>{const s=document.createElement('script');s.src=VERBS;s.onerror=ok;s.onload=()=>{
  const d=window.DICT_CHIA;if(d){
    TP=d.t.split('\n').map(l=>{const [end,c]=l.split('\t');return{end,c:c.split('|').map(t=>t?t.split(',').map(x=>x==='-'?[]:x.split('/')):[])}});
    for(const l of d.v.split('\n')){const m=l.match(/^(.+) (\d+)(\D*)$/);VB.set(m[1],{t:TP[+m[2]],fl:m[3]})}}
  ok()};document.head.append(s)});
// câu ví dụ: cũng là tệp riêng, thiếu thì bỏ qua
let SE=[],SX=new Map();
const loadSent=()=>new Promise(ok=>{const s=document.createElement('script');s.src=SENT;s.onerror=ok;s.onload=()=>{
  const d=window.DICT_VIDU;if(d){SE=d.s.split('\n').map(l=>l.split('\t'));
    for(const l of d.w.split('\n')){const [w,a]=l.split('\t');SX.set(w,a.split(' ').map(x=>parseInt(x,36)))}
    delete window.DICT_VIDU}
  ok()};document.head.append(s)});
const parse=e=>e.p||(e.p=e.b.split('¦').map(b=>{const [h,...g]=b.split('¬'),[pos,gen]=h.split('°');
  return{pos,gen,g:g.map(x=>{const [t,...ex]=x.split('›');return{t,ex:ex.map(y=>y.split('‹'))}})}}));
const brief=e=>[...new Set([...e.bk.slice(0,1).map(x=>x[2]),...parse(e)[0].g.slice(0,3).map(g=>g.t)])].slice(0,3).join('; ');
const LEVEL=(document.title.match(/Édito ([ABC][12])/)||[])[1];
// các mục khớp đúng một dạng viết: chính từ đó và từ gốc của dạng chia
function exact(w){
  const out=[],e=E.get(w),f=(FORM.get(w)||[]).slice().sort((a,b)=>b.e.fr-a.e.fr);
  f.filter(x=>x.top).forEach(x=>out.push({e:x.e,from:w}));if(e)out.push({e});
  f.filter(x=>!x.top).forEach(x=>out.push({e:x.e,from:w}));
  return out.filter((x,i)=>out.findIndex(y=>y.e===x.e)===i).slice(0,4)}
const ART=/^(le |la |les |un |une |des |du |de la |de l’|se |s’|l’|d’|j’|m’|t’|n’|c’|qu’|jusqu’|lorsqu’|puisqu’)/;
const variants=s=>{const v=[s],a=s.replace(ART,'');if(a!==s)v.push(a);
  for(const x of [s,a]){const h=x.replace(/-(t-)?(je|tu|il|elle|on|nous|vous|ils|elles|le|la|les|moi|toi|lui|leur|y|en|ce|ci|là)$/,'');if(h!==x)v.push(h)}
  return v};
function find(s){
  const w=tidy(s);if(!w)return[];
  for(const v of variants(w)){const r=exact(v);if(r.length)return r}
  // dạng chia ít gặp, không có trong danh sách dạng: dò theo mẫu chia
  for(const v of variants(w)){const r=[];for(const [b,{t}] of VB){const a=b.slice(0,b.length-t.end.length);
    if(v.startsWith(a)&&E.has(b)){const x=v.slice(a.length);if(t.c.some(c=>c.some(p=>p.includes(x))))r.push(E.get(b))}}
    if(r.length)return r.sort((a,b)=>b.fr-a.fr).slice(0,3).map(e=>({e,from:v}))}
  for(const v of variants(w)){const r=PLAIN.get(norm(v));if(r)return r.slice().sort((a,b)=>b.r-a.r).slice(0,3).map(e=>({e}))}
  return[]}

/* ---------- từ trong các bài học của trang ---------- */
const bare=s=>norm(strip(s.replace(/\s*\((m|f)\.\)/,'')).replace(/^(se |s’)/i,''));
let MINE=null;
const mine=w=>{MINE=MINE||ALL.map(x=>({x,k:strip(x.fr).split(/\s*[,=/]\s*/).map(bare)}));const n=bare(w);
  return MINE.filter(m=>m.k.includes(n)).map(m=>m.x).filter((x,i,a)=>a.findIndex(y=>y.fr===x.fr&&y.vi===x.vi)===i).slice(0,3)};

/* ---------- tìm khi gõ ---------- */
const isVi=s=>/[ăđơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹáíóúýãõũĩò]/i.test(s);
function byMeaning(s){
  const vi=isVi(s),f=vi?x=>x.toLowerCase():norm,k0=f(s).trim(),k=k0.replace(/^(sự|cái|con|cây|quả|người|tính|việc) /,'');if(k.length<2)return[];
  const key=vi?'lv':'nv',hit=[];
  for(const e of E.values()){
    const t=e[key]||(e[key]=f(e.b.replace(/›[^¬¦]*/g,'')+e.bk.map(x=>'¬'+x[2]).join('')));
    if(!t.includes(k))continue;
    let best=0;t.split(/[¬¦]/).forEach((g,i)=>{if(!i||!g.includes(k))return;
      for(const p of g.replace(/\([^)]*\)/g,'').split(/[,;]/)){const x=p.trim().replace(/^(sự|cái|con|cây|quả|người|tính|việc) /,'');
        const sc=p.trim()===k0||x===k?6-Math.min(i,4)*.6:(' '+x+' ').includes(' '+k+' ')?1.5-Math.min(i,4)*.2:0;if(sc>best)best=sc}});
    if(best)hit.push([best+e.r*.45,e])}
  return hit.sort((a,b)=>b[0]-a[0]).slice(0,12).map(x=>x[1])}
function byPrefix(s){const k=norm(s),out=[];for(const [n,a] of PLAIN)if(n.startsWith(k))out.push(...a);
  return out.sort((a,b)=>(b.n===k)-(a.n===k)||b.r-a.r||a.w.length-b.w.length).slice(0,8)}

/* ---------- đọc ----------
   Luôn đúng một giọng: giọng đang chọn trong phần Cài đặt giọng đọc của trang, dùng chung cho năm trang.
   Khi trang để "xen kẽ nam và nữ", từ điển vẫn giữ một giọng cho tới khi người học đổi cài đặt. */
let fixed={};
const setting=()=>{try{return localStorage.getItem('editoVoiceA2')||''}catch(e){return''}};
const ready=()=>new Promise(ok=>{const S=speechSynthesis;if(S.getVoices().length)return ok();
  const t=setTimeout(ok,1500);S.addEventListener('voiceschanged',()=>{clearTimeout(t);ok()},{once:true})});
async function read(t,l){
  if(!window.speechSynthesis||typeof window.pickVoice!=='function')return say(t,l);
  // giọng của máy có thể tải chậm; đọc ngay lúc đó sẽ ra giọng mặc định khác với trang
  if(!speechSynthesis.getVoices().length)await ready();
  const k=setting(),f=fixed[l],now=speechSynthesis.getVoices();
  let v=f&&f.k===k&&now.find(x=>x.voiceURI===f.uri);
  if(!v){v=window.pickVoice(l);if(!v)return say(t,l);fixed[l]={k,uri:v.voiceURI}}
  speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(t.replace(/\(.*?\)/g,'').replace(/\s*(=|≠|→|\/)\s*/g,', '));
  u.voice=v;u.lang=v.lang;u.rate=l==='fr'?.9:1;speechSynthesis.speak(u)}

/* ---------- bảng chia động từ ---------- */
const SUJ=['je','tu','il/elle','nous','vous','ils/elles'],REF=['me','te','se','nous','vous','se'],IMP=['-toi','-nous','-vous'];
const TENSES=[['Présent','hiện tại',0],['Passé composé','quá khứ kép',0,0],['Imparfait','quá khứ chưa hoàn thành',1],['Futur simple','tương lai đơn',2],
  ['Conditionnel présent','điều kiện, hiện tại',4],['Subjonctif présent','giả định, hiện tại',5],['Impératif','mệnh lệnh',7],['Plus-que-parfait','tiền quá khứ',1,1],
  ['Futur antérieur','tương lai hoàn thành',2,2],['Conditionnel passé','điều kiện, quá khứ',4,4],['Subjonctif passé','giả định, quá khứ',5,5],['Passé simple','quá khứ đơn, dùng khi viết',3]];
// động từ phản thân mà "se" là tân ngữ gián tiếp: phân từ không đổi
const INV=/^(plaire|déplaire|complaire|parler|reparler|téléphoner|ressembler|succéder|sourire|rire|nuire|mentir|suffire|demander|imaginer|procurer|permettre|rappeler)$/;
// tách mục từ thành: phản thân hay không, en/y, động từ, phần còn lại
function verbOf(e,want){
  const m=e.w.match(/^(se |s’)?(en |y |l’)?([\p{L}-]+)(.*)$/u);if(!m||!VB.has(m[3]))return null;
  const ph=!!(m[1]||m[2]||m[4]),P=parse(e);
  if(ph?!P.some(b=>/động từ|cụm từ|thành ngữ/.test(b.pos)&&!b.gen):!P.some(b=>/động từ/.test(b.pos)))return null;
  const v=VB.get(m[3]),rest=m[4].trim();
  return{v:m[3],fl:v.fl,se:!!m[1]||!ph&&(want||v.fl.includes('o')),sw:!ph&&(want||v.fl.includes('p'))&&!v.fl.includes('o'),
    // nội động từ dùng avoir: phân từ không có dạng giống cái, số nhiều
    iv:!/[eb]/.test(v.fl)&&(INV.test(m[3])&&!/demander|imaginer|procurer|permettre|rappeler/.test(m[3])||/^(pouvoir|falloir|pleuvoir|être|luire|reluire|dormir)$/.test(m[3])||!ph&&P.some(b=>/nội động từ/.test(b.pos))&&!P.some(b=>/ngoại động từ|^động từ/.test(b.pos))),en:m[1]&&/^(en|y) /.test(m[2]||'')?m[2].trim():'',rest,open:rest.length<4,
    inv:INV.test(m[3])||!!m[1]&&/^(compte|les |la |le |l’|une? |des |du |\p{L}+(er|ir|re)\b)/u.test(rest)}}
const cells=(v,i)=>{const {t}=VB.get(v),a=v.slice(0,v.length-t.end.length);return t.c[i].map(c=>c.map(x=>a+x))};
function table(o,from){
  const {v,se,en}=o,asp=VB.get(v).fl.includes('h'),el=(w,x,h)=>!h&&/^[aeiouàâäéèêëîïôöûùüœæh]/.test(x)?w.slice(0,-1)+'’':w+' ';
  const has=[0,1,2].map(i=>cells(v,i)),per=SUJ.map((_,i)=>has.some(c=>c[i]&&c[i].length)),imp=per.filter(Boolean).length===1&&per[2];
  const [ms,mp,fs,fp]=cells(v,9).map(c=>c[0]),both=o.fl.includes('b'),etre=se||o.fl.includes('e')||both,aux=etre?'être':'avoir';
  const pp=i=>{if(!etre||imp||se&&o.inv)return ms;const pl=i>2,s=fs===ms+'e'?'(e)':null;if(!fs)return ms;
    return !s?(pl?mp+'/'+fp:ms+'/'+fs):i===4?ms+s+(mp===ms?'':'(s)'):pl?(mp===ms?ms+'(es)':ms+s+'s'):ms+s};
  // một ô: đại từ + dạng chia; que trước thức giả định
  const cell=(i,f,sub,h,tail='')=>{
    const r=f.map(x=>{const p=!se?'':en?(/e$/.test(REF[i])?REF[i].slice(0,-1)+'’':REF[i]+' ')+en+' ':/e$/.test(REF[i])?el(REF[i],x,h):REF[i]+' ';return p+x+tail});
    let s=i===0?(se?'je ':el('je',f[0],h)):SUJ[i]+' ';if(imp&&i===2)s='il ';if(sub)s=(/^i/.test(s)?'qu’':'que ')+s;
    return{s,f:r,say:(s.replace(/\/elles?/,'')+r[0]).replace(/(\S+)\/\S+/g,'$1'),on:!!from&&!tail&&f.some(x=>x===from)}};
  const rows=([,,i,k])=>{
    if(k!==undefined){if(!ms)return[];const a=cells(aux,k);return SUJ.map((_,j)=>per[j]?cell(j,[a[j][0]],k===5,0,' '+pp(j)):null).filter(Boolean)}
    const c=cells(v,i);
    if(i===7){if(en==='y')return[];return c.map((f,j)=>{if(!f.length)return null;
      const r=f.map(x=>!se?x:en?(j?x+IMP[j]+'-en':x+'-t’en'):x+IMP[j]);return{s:'',f:r,say:r[0],on:!!from&&f.includes(from)}}).filter(Boolean)}
    return c.map((f,j)=>f.length?cell(j,f,i===5,asp):null).filter(Boolean)};
  const box=(n,vi,r)=>r.length?`<div class="dt"><h4><span lang="fr">${n}</span><small>${vi}</small></h4>${r.map(x=>`<button data-say="${esc(x.say)}" lang="fr"${x.on?' class="on"':''}><span>${esc(x.s)}</span><b>${x.f.map(esc).join(' / ')}</b></button>`).join('')}</div>`:'';
  const all=TENSES.map(t=>[t,rows(t)]),pr=cells(v,8)[0]||[],seP=x=>se?(en?'s’'+en+' ':el('se',x,asp)):'';
  const on=x=>!!from&&x===from,parts=[];
  if(pr[0]){const g=seP(pr[0])+pr[0];parts.push({s:'',f:pr.map(x=>seP(x)+x),say:g,on:pr.some(on)},{s:'en ',f:[g],say:'en '+g})}
  if(ms){const u=[...new Set((o.iv&&(!se||o.inv)?[ms]:[ms,fs,mp,fp]).filter(Boolean))];parts.push(...u.map(x=>({s:'',f:[x],say:x,on:on(x)})))}
  const more=all.slice(4),hit=!all.slice(0,4).some(x=>x[1].some(r=>r.on))&&(more.some(x=>x[1].some(r=>r.on))||parts.some(r=>r.on));
  const inf=se?(en?'s’'+en+' ':el('se',v,asp))+v:v;
  const note=both&&!se?`Có tân ngữ trực tiếp thì dùng <b lang="fr">avoir</b>: <i lang="fr">j’ai ${esc(ms)}…</i>`:etre&&ms&&!imp?`Các thì kép dùng <b lang="fr">être</b>${se&&o.inv?'.':', phân từ hợp giống và số với chủ ngữ.'}`:'';
  const alt=o.sw?`<button class="chip" data-dse="${se?'':1}" lang="fr">${esc(se?v:el('se',v,asp)+v)}</button>`:'';
  return `<div class="dch2"><b>Chia động từ <span lang="fr">${esc(inf)}</span></b>${alt}</div>
   <div class="dgr">${all.slice(0,4).map(([t,r])=>box(t[0],t[1],r)).join('')}</div>${note?`<p class="hint">${note}</p>`:''}
   <details${hit?' open':''}><summary>Các thì khác</summary><div class="dgr">${more.map(([t,r])=>box(t[0],t[1],r)).join('')}${box('Participes, gérondif','phân từ, động danh từ',parts)}</div></details>`}
function verbHTML(e,from,want){
  const o=verbOf(e,want);if(!o)return'';
  const d=`data-dv="${esc(JSON.stringify([o,from||'']))}"`;
  return o.open?`<div class="dcj" ${d}>${table(o,from)}</div>`:`<details class="dcj"><summary>Bảng chia ${esc(o.v)}</summary><div ${d}>${table(o,from)}</div></details>`}

/* ---------- hiển thị ---------- */
let stack=[],view=null;
const RK='editoTuDien';
const recent=()=>{try{const r=JSON.parse(localStorage.getItem(RK)||'[]');return Array.isArray(r)?r.filter(x=>typeof x==='string'):[]}catch(e){return[]}};
const remember=w=>{try{localStorage.setItem(RK,JSON.stringify([w,...recent().filter(x=>x!==w)].slice(0,12)))}catch(e){}};
const row=(e,w)=>`<button class="drow" data-dw="${esc(w||e.w)}"><b lang="fr">${esc(e.w)}</b><span>${esc(brief(e))}</span></button>`;
const GEN={m:' · giống đực',f:' · giống cái',b:' · giống đực / cái'};
const links=w=>{const u=encodeURIComponent(w.replace(/’/g,"'"));return `<div class="dln"><a href="https://fr.wiktionary.org/wiki/${encodeURIComponent(w)}" target="_blank" rel="noopener">Wiktionnaire ↗</a><a href="https://www.larousse.fr/dictionnaires/francais/${u}" target="_blank" rel="noopener">Larousse ↗</a><a href="https://translate.google.com/?sl=fr&tl=vi&text=${u}" target="_blank" rel="noopener">Google Dịch ↗</a></div>`};
const SRC=`<p class="dsrc">Nghĩa và ví dụ lấy từ <a href="https://vi.wiktionary.org" target="_blank" rel="noopener">Wiktionary tiếng Việt</a>, phiên âm và dạng chia từ <a href="http://www.lexique.org" target="_blank" rel="noopener">Lexique</a>, bảng chia từ <a href="http://sarrazip.com/dev/verbiste.html" target="_blank" rel="noopener">Verbiste</a> (GNU GPL), câu ví dụ một phần từ <a href="https://tatoeba.org" target="_blank" rel="noopener">Tatoeba</a> (<a href="https://creativecommons.org/licenses/by/2.0/deed.vi" target="_blank" rel="noopener">CC BY 2.0</a>), đã rút gọn và bổ sung (<a href="https://creativecommons.org/licenses/by-sa/4.0/deed.vi" target="_blank" rel="noopener">CC BY-SA 4.0</a>).</p>`;
const mineHTML=(l,e)=>l.map(x=>`<div class="dme"><small>Trong bài · ${esc(TOPICS[x.t].name)}</small><b lang="fr">${esc(x.fr)}</b>: ${esc(x.vi)}</div>`).join('')+(e?e.bk.filter(b=>b[0]!==LEVEL&&!l.some(x=>x.vi===b[2])).slice(0,2).map(b=>`<div class="dme"><small>Trong Édito ${esc(b[0])}</small><b lang="fr">${esc(b[1])}</b>: ${esc(b[2])}</div>`).join(''):'');
// câu ví dụ: mỗi từ tiếng Pháp chạm được để tra tiếp
const entry=({e,from},want)=>`<div class="dent">${from?`<p class="dform"><b lang="fr">${esc(from)}</b> là một dạng của <b lang="fr">${esc(e.w)}</b></p>`:''}
  <div class="dw"><strong lang="fr">${esc(e.w)}</strong>${e.ipa?`<span class="dipa">/${esc(e.ipa)}/</span>`:''}${spk(e.w)}</div>
  ${mineHTML(mine(e.w),e)}
  ${meanings(e,from,want===true)}</div>`;
const block=b=>`<p class="dpos">${esc(b.pos[0].toUpperCase()+b.pos.slice(1))}${GEN[b.gen]||''}</p><ol class="dg">${b.g.map(g=>`<li>${esc(g.t)}${g.ex.map(([a,v])=>`<span class="dex"><i lang="fr">${esc(a)}</i>: ${esc(v||'')}</span>`).join('')}</li>`).join('')}</ol>`;
// động từ: nghĩa ngắn rồi tới bảng chia ngay, nghĩa đầy đủ ở dưới. Từ vừa là danh từ vừa là động từ (bouche, devoir): bảng đứng trước phần động từ.
// in đậm từ đang tra trong câu, kể cả khi đã chia
function mark(f,e){
  const parts=e.w.replace(/^(se |s’|le |la |les |l’|un |une |des )/,'').split(' ').filter(x=>x.length>2||e.w.length<4);
  const same=t=>{const w=tidy(t);return !!w&&(parts.includes(w)||exact(w).some(x=>x.e===e||parts.length&&/ |’/.test(e.w)&&parts.includes(x.e.k)))};
  return f.split(/([\p{L}\p{M}]+(?:-[\p{L}\p{M}]+)*’?)/u).map((t,i)=>i%2&&same(t)?`<b>${esc(t)}</b>`:esc(t)).join('')}
function exHTML(e,n){
  const a=(SX.get(e.k)||[]).slice(0,n).map(i=>SE[i]).filter(Boolean);if(!a.length)return'';
  return `<div class="dvd"><p class="dpos">Câu ví dụ</p>${a.map(([f,v,t])=>`<div class="dvx"><div class="dex"><i lang="fr">${mark(f,e)}</i><span>${esc(v)}${t?` <a href="https://tatoeba.org/vi/sentences/show/${esc(t)}" target="_blank" rel="noopener">Tatoeba ↗</a>`:''}</span></div>${spk(f)}</div>`).join('')}</div>`}
function meanings(e,from,want){
  const P=parse(e),t=verbHTML(e,from,want);if(!t)return block(P[0])+exHTML(e,3)+P.slice(1).map(block).join('');
  const k=Math.max(0,P.findIndex(b=>/động từ/.test(b.pos))),v=P[k];
  return P.slice(0,k).map(block).join('')+`<p><b>${esc(v.pos[0].toUpperCase()+v.pos.slice(1))}:</b> ${esc(v.g.slice(0,3).map(g=>g.t).join('; '))}</p>`+exHTML(e,2)+t+P.slice(k).map(block).join('')}
function showWord(s){
  const w=tidy(s),r=find(s);let h='';
  if(r.length){const se=/^(se |s’)/.test(w);h=r.map(x=>entry(x,se&&!/^(se |s’)/.test(x.e.w))).join('')+links(r[0].e.w)+SRC;remember(r[0].from||r[0].e.w)}
  else{const m=mine(w);const parts=w.split(/[\s’]+/).filter(x=>x.length>1&&find(x).length);
    h=`<div class="dw"><strong lang="fr">${esc(w)}</strong>${spk(w)}</div>${mineHTML(m)}`;
    if(!m.length)h+=`<p>Từ điển chưa có mục này.</p>`;
    if(parts.length>1||(parts[0]&&parts[0]!==w))h+=`<h3>Tra từng từ</h3><div class="dch">${[...new Set(parts)].map(p=>`<button class="chip" lang="fr" data-dw="${esc(p)}">${esc(p)}</button>`).join('')}</div>`;
    h+=links(w)}
  body.innerHTML=h}
function showSearch(s){
  const t=s.trim();
  if(!t){const r=recent();body.innerHTML=(r.length?`<h3>Tra gần đây</h3><div class="dch">${r.map(w=>`<button class="chip" lang="fr" data-dw="${esc(w)}">${esc(w)}</button>`).join('')}</div>`:'')+`<h3>Cách tra</h3><p>Gõ từ tiếng Pháp, kể cả dạng đã chia như <i lang="fr">allait</i> hay <i lang="fr">chevaux</i>. Không cần gõ dấu.</p><p>Mở một động từ là thấy ngay bảng chia. Chạm vào một dạng để nghe đọc.</p><p>Gõ tiếng Việt để tìm từ tiếng Pháp tương ứng.</p><p>Trong hội thoại, đoạn văn, câu ví dụ: chạm vào một từ, hoặc bôi đen cụm từ rồi bấm nút 📖.</p>`+SRC;return}
  const w=tidy(t),fr=isVi(t)&&!E.has(w)?[]:byPrefix(w),ex=isVi(t)&&!E.has(w)?[]:find(t).filter(x=>!fr.includes(x.e)||x.from),vi=byMeaning(t);
  const f=[...ex.map(x=>row(x.e,x.from)),...fr.filter(e=>!ex.some(x=>x.e===e)).map(e=>row(e))].slice(0,8);
  const sec=[f.length?`<h3>Từ tiếng Pháp</h3>${f.join('')}`:'',vi.length?`<h3>Theo nghĩa tiếng Việt</h3>${vi.map(e=>row(e)).join('')}`:''];
  if(isVi(t))sec.reverse();
  body.innerHTML=sec.join('')||`<p>Không tìm thấy “${esc(t)}”.</p>${links(t)}`}
async function render(v){
  view=v;back.hidden=!stack.length;if(q.value!==v.s)q.value=v.s;
  if(!E){body.innerHTML='<p class="hint">Đang tải từ điển, chỉ mất vài giây ở lần đầu…</p>';
    try{await load()}catch(e){if(view===v){body.innerHTML='<p>Chưa tải được từ điển. Bạn kiểm tra mạng rồi thử lại nhé.</p><button class="btn" id="dRetry">Thử lại</button>';el('dRetry').onclick=()=>render(view)}return}
    if(view!==v)return}
  (v.word?showWord:showSearch)(v.s);body.scrollTop=v.y||0}
function go(v){if(view&&(view.word||view.s)){view.y=body.scrollTop;stack.push(view)}render(v)}
let last=null;
function open(){if(pan.hidden){last=document.activeElement;pan.hidden=false;fab.hidden=true}hidePop()}
function close(){pan.hidden=true;fab.hidden=false;stack=[];view=null;q.value='';if(last&&last.isConnected&&last!==document.body)last.focus({preventScroll:true});else fab.focus({preventScroll:true})}
function lookup(w){open();go({word:true,s:tidy(w)})}
fab.onclick=()=>{open();render({s:''});q.focus()};
el('dClose').onclick=close;
back.onclick=()=>{const v=stack.pop();if(v)render(v)};
let tm;q.oninput=()=>{clearTimeout(tm);tm=setTimeout(()=>{if(view&&view.word){view.y=body.scrollTop;stack.push(view)}render({s:q.value})},140)};
el('dForm').onsubmit=e=>{e.preventDefault();clearTimeout(tm);const s=q.value.trim();if(!s)return;
  load().then(()=>{const w=tidy(s);if(isVi(s)&&!E.has(w)||!find(s).length&&(!/[ ’]/.test(w)||byMeaning(s).length))render({s});else{if(view&&view.word&&view.s===tidy(s))return;if(view&&!view.word)view.s=s;go({word:true,s:tidy(s)})}if(matchMedia('(hover:none)').matches)q.blur()}).catch(()=>render({s}))};
pan.addEventListener('click',e=>{
  const s=e.target.closest('[data-say]');if(s)return read(s.dataset.say,s.dataset.lang||'fr');
  const a=e.target.closest('[data-dse]');if(a){const d=a.closest('[data-dv]'),[o,f]=JSON.parse(d.dataset.dv);o.se=!!a.dataset.dse;d.innerHTML=table(o,f);d.dataset.dv=JSON.stringify([o,f]);d.querySelector('[data-dse]').focus();return}
  const b=e.target.closest('[data-dw]');if(b)return go({word:true,s:b.dataset.dw});
  const ex=e.target.closest('.dex i');if(ex){const w=wordAt(e);if(w)go({word:true,s:w})}});
// phím bấm trong khung từ điển không được điều khiển trò chơi phía sau
pan.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape'){e.preventDefault();close()}});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!pan.hidden)close()});

/* ---------- tra từ ngay trên trang ---------- */
const TAP='.tline p,.tpara,.cs,.gex b,.gfull b,.rvq,.gt td,.li b,.dex i';
function wordAt(e){
  let n,o;const p=document.caretPositionFromPoint?.(e.clientX,e.clientY);
  if(p){n=p.offsetNode;o=p.offset}else{const r=document.caretRangeFromPoint?.(e.clientX,e.clientY);if(!r)return'';n=r.startContainer;o=r.startOffset}
  if(!n||n.nodeType!==3)return'';
  const t=n.data,ok=c=>c&&/[\p{L}\p{M}’'-]/u.test(c);let a=o,b=o;while(ok(t[a-1]))a--;while(ok(t[b]))b++;
  if(a===b)return'';
  const g=document.createRange();g.setStart(n,a);g.setEnd(n,b);
  if(![...g.getClientRects()].some(r=>e.clientX>=r.left-6&&e.clientX<=r.right+6&&e.clientY>=r.top-6&&e.clientY<=r.bottom+6))return'';
  // l’école: lấy phần được chạm, trừ các từ như aujourd’hui
  let w=t.slice(a,b).replace(/'/g,'’');
  if(/’/.test(w)&&!/^(aujourd’hui|quelqu’un|d’abord|d’accord|d’ailleurs)$/i.test(w)){const i=w.indexOf('’')+1;if(i<w.length)w=o-a<i&&i>2?w.slice(0,i):w.slice(i)}
  return w}
document.addEventListener('click',e=>{
  if(!e.target.isConnected||pan.contains(e.target)||e.target.closest('button,a,input,select,textarea,label,summary'))return;
  const z=e.target.closest(TAP);if(!z||String(getSelection()).trim())return;
  // bảng ngữ pháp có cả tiếng Việt: chỉ tra khi chữ được chạm không phải tiếng Việt
  const w=wordAt(e);if(w&&/\p{L}/u.test(w)&&!(z.matches('.gt td')&&isVi(w)))lookup(w)});
function hidePop(){pop.hidden=true}
let st;document.addEventListener('selectionchange',()=>{clearTimeout(st);st=setTimeout(()=>{
  const s=getSelection(),t=String(s).trim();
  if(!s.rangeCount||!t||t.length>60||t.includes('\n')||!/\p{L}{2}/u.test(t)||document.activeElement===q)return hidePop();
  const r=s.getRangeAt(0).getBoundingClientRect();if(!r.width)return hidePop();
  pop.dataset.w=t;pop.textContent='📖 Tra “'+t+'”';pop.hidden=false;
  const w=pop.offsetWidth,h=pop.offsetHeight,touch=matchMedia('(hover:none)').matches;
  // trên điện thoại đặt bên dưới để không chạm thanh sao chép của máy
  let y=touch?r.bottom+22:r.top-h-8;if(y<8)y=r.bottom+10;if(y+h>innerHeight-8)y=Math.max(8,r.top-h-(touch?60:8));
  pop.style.left=Math.max(12,Math.min(innerWidth-w-12,r.left+r.width/2-w/2))+'px';pop.style.top=y+'px'},180)});
pop.onpointerdown=e=>e.preventDefault();
pop.onclick=()=>{const w=pop.dataset.w;getSelection().removeAllRanges();lookup(w)};
addEventListener('scroll',hidePop,{passive:true});
})();
