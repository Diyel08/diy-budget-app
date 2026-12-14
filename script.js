/* Budget app logic · version 100. Upload together with index.html, style.css and sw.js. */
window.APPV=100;
/* appearance: light, dark, or follow the phone (auto) */
const themePref=()=>{try{return localStorage.getItem('dc_bud_theme')||'auto'}catch(e){return 'auto'}};
const darkMQ=matchMedia('(prefers-color-scheme: dark)');
function applyTheme(){const p=themePref(),t=p==='auto'?(darkMQ.matches?'dark':'light'):p;document.documentElement.dataset.theme=t;
  const m=document.querySelector('meta[name=theme-color]');if(m)m.content=t==='light'?'#f5f5f7':'#0b0b0c';document.querySelectorAll('[data-th]').forEach(b=>b.classList.toggle('on',b.dataset.th===p))}
applyTheme();try{darkMQ.addEventListener('change',applyTheme)}catch(e){darkMQ.addListener&&darkMQ.addListener(applyTheme)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-th]');if(!b)return;try{localStorage.setItem('dc_bud_theme',b.dataset.th)}catch(_){}applyTheme();if(typeof renderHome==='function')renderHome()});
/* ========== HELPERS ========== */
const $=id=>document.getElementById(id);
function escapeHTML(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;')}
function store(key,fallback){try{const v=localStorage.getItem(key);return v?JSON.parse(v):fallback}catch(e){return fallback}}
function persist(key,val){try{localStorage.setItem(key,JSON.stringify(val))}catch(e){}}
/* save a file: on phones use the Share sheet (Save to Files, AirDrop, Drive...), because iPhone Home Screen apps block normal downloads */
function dlFile(name,data,type,done){const blob=new Blob([data],{type});const touch=matchMedia('(pointer:coarse)').matches;
  let file=null;try{file=new File([blob],name,{type})}catch(e){}
  if(touch&&file&&navigator.canShare&&navigator.canShare({files:[file]})){navigator.share({files:[file]}).then(()=>done&&done(true)).catch(e=>{if(e&&e.name==='AbortError')toast('Backup not saved');else plainDl(blob,name,done)});return}
  plainDl(blob,name,done)}
function plainDl(blob,name,done){try{const u=URL.createObjectURL(blob),l=document.createElement('a');l.href=u;l.download=name;document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);done&&done(true)}catch(e){toast('Could not save the file')}}
function toast(msg,act){let t=$('miniToast');if(!t){t=document.createElement('div');t.id='miniToast';t.setAttribute('role','status');t.setAttribute('aria-live','polite');document.body.appendChild(t)}
  t.textContent=msg;t.classList.toggle('act',!!act);if(act){const b=document.createElement('button');b.type='button';b.textContent=act.label||'Undo';b.onclick=()=>{t.classList.remove('on');try{act.fn()}catch(e){console.error(e)}};t.appendChild(b)}
  t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('on'),act?6000:2400)}
const ICONS_D='M94.5,686.9C72.0,683.3 67.8,682.0 60.0,676.9C46.1,667.6 36.7,655.5 28.5,636.3C19.1,614.5 20.0,551.9 29.9,529.2C32.0,524.4 34.5,518.0 35.5,515.0C40.1,500.6 64.7,452.2 78.0,431.5C82.2,424.9 86.9,417.2 88.5,414.5C90.0,411.8 93.8,406.2 96.8,402.2C111.6,382.4 108.8,374.4 86.4,371.9C69.9,370.1 59.2,364.6 46.0,351.1C37.9,342.8 28.7,327.1 25.6,316.0C19.3,293.5 20.1,245.9 27.0,230.2C34.5,213.4 59.6,211.4 74.6,226.4C84.6,236.5 85.4,244.2 78.1,261.4C72.0,275.7 72.4,280.4 81.3,294.3C90.3,308.5 96.2,311.5 114.0,311.4C125.0,311.4 128.7,310.6 144.3,305.0C149.6,303.1 157.5,301.3 164.3,300.5C178.8,298.6 178.9,298.6 189.4,293.8C194.4,291.6 202.5,288.9 207.4,287.9C212.4,286.8 220.3,284.2 225.0,282.0C229.7,279.9 236.9,277.1 241.0,275.9C245.1,274.7 251.7,272.2 255.7,270.4C259.7,268.6 266.9,265.9 271.7,264.4C276.5,262.9 284.0,260.0 288.4,257.8C292.7,255.6 300.1,252.5 304.9,250.8C309.6,249.1 315.5,246.7 318.0,245.5C320.5,244.2 325.9,242.2 330.0,241.0C334.1,239.7 341.8,236.6 347.0,234.0C352.2,231.4 357.6,228.9 359.0,228.5C360.4,228.1 366.7,225.4 373.0,222.4C379.3,219.5 388.6,215.5 393.5,213.7C403.0,210.0 415.9,204.5 430.0,198.0C434.7,195.9 441.9,193.1 446.0,191.9C450.1,190.7 457.3,188.0 462.0,186.0C466.7,183.9 474.1,181.3 478.5,180.1C482.9,178.9 490.4,176.1 495.1,174.0C507.4,168.5 513.1,167.8 540.4,168.2C563.8,168.5 563.8,168.5 581.6,177.4C598.6,185.9 599.8,186.6 608.0,194.9C621.7,208.7 624.2,215.6 624.4,239.0C624.6,265.0 618.3,268.2 602.6,250.0C584.7,229.2 572.3,225.4 549.2,234.0C543.3,236.2 534.3,238.8 529.2,239.9C524.1,241.0 516.0,243.7 511.2,245.8C506.4,248.0 499.1,250.7 495.0,251.9C490.9,253.2 484.4,255.8 480.6,257.7C476.7,259.7 468.6,262.9 462.5,265.0C451.1,268.8 441.4,272.9 425.0,280.7C419.8,283.2 411.7,286.6 407.0,288.2C402.3,289.9 395.6,292.7 392.0,294.5C388.4,296.3 382.4,298.8 378.5,300.0C374.6,301.3 366.8,304.4 361.0,307.0C355.2,309.6 348.7,312.3 346.5,313.0C344.3,313.7 339.5,315.8 335.9,317.6C332.3,319.4 324.8,322.4 319.3,324.4C313.7,326.3 307.0,329.0 304.4,330.3C301.7,331.7 296.1,334.0 292.0,335.4C287.9,336.9 280.6,339.9 275.8,342.1C270.1,344.7 263.5,346.8 256.4,348.1C249.9,349.3 241.9,351.7 236.4,354.1C231.3,356.3 223.2,358.9 218.3,359.9C213.5,361.0 204.8,363.6 199.0,365.8C193.2,368.0 186.7,370.3 184.5,371.0C171.2,375.2 166.1,380.6 156.6,400.5C153.1,407.7 146.9,419.7 142.7,427.1C132.4,445.5 123.4,463.8 120.3,472.3C118.9,476.3 116.1,483.6 114.0,488.5C111.9,493.4 109.2,502.0 108.0,507.5C106.7,513.0 104.0,521.4 101.9,526.1C96.4,538.3 95.7,542.8 96.3,560.9C96.9,582.7 99.7,588.8 113.4,599.0C133.7,613.9 153.0,616.0 176.8,605.8C181.9,603.6 189.1,601.4 192.8,600.9C209.3,598.5 213.0,597.6 221.0,594.1C225.7,592.0 232.2,589.5 235.5,588.6C238.8,587.6 246.2,584.7 252.0,582.1C257.8,579.5 265.6,576.5 269.5,575.5C273.4,574.5 279.9,572.1 284.0,570.3C288.1,568.4 295.3,565.5 300.0,563.8C304.7,562.1 311.4,559.3 315.0,557.5C318.6,555.7 324.7,553.1 328.6,551.7C332.5,550.3 338.8,547.7 342.6,546.0C346.4,544.3 352.8,541.5 356.8,539.9C360.8,538.3 367.1,535.5 370.8,533.6C374.5,531.8 381.3,529.0 386.0,527.5C390.7,526.0 397.1,523.4 400.2,521.9C403.4,520.3 409.3,517.7 413.5,516.0C417.7,514.3 423.8,511.6 427.1,510.0C430.4,508.3 437.4,505.8 442.8,504.4C448.1,502.9 456.6,500.1 461.5,497.9C466.4,495.8 474.7,493.2 479.8,492.1C484.9,491.0 493.2,488.3 498.3,486.2C510.7,480.9 515.6,480.0 532.9,480.0C552.5,480.0 556.4,480.9 575.1,490.1C602.0,503.3 610.2,510.6 620.3,530.5C627.5,544.8 626.1,573.7 618.1,574.8C616.2,575.1 613.7,573.1 605.6,564.8C589.1,547.9 582.6,546.1 553.0,550.3C530.3,553.5 527.6,554.1 518.9,558.0C514.1,560.2 506.5,562.9 501.9,564.0C497.3,565.2 489.7,567.9 485.0,569.9C480.3,572.0 473.4,574.7 469.5,576.0C462.3,578.3 446.2,585.2 428.0,593.8C422.2,596.5 415.0,599.5 412.0,600.5C409.0,601.5 403.4,603.8 399.7,605.7C395.9,607.6 389.6,610.2 385.7,611.7C381.7,613.1 375.4,615.8 371.7,617.7C368.0,619.5 360.7,622.6 355.6,624.4C350.5,626.3 344.4,628.8 342.1,630.0C339.7,631.2 333.3,633.7 327.7,635.6C322.2,637.6 314.7,640.6 311.1,642.5C307.5,644.3 301.5,646.7 297.8,647.8C294.2,649.0 287.0,651.7 281.8,653.9C276.7,656.0 268.7,658.8 264.1,660.0C259.5,661.1 251.9,663.8 247.1,666.0C241.1,668.7 235.0,670.5 226.7,672.0C220.3,673.1 212.4,675.2 209.2,676.6C196.4,682.4 193.1,683.1 175.9,684.0C159.2,684.9 151.7,685.8 138.8,688.5C128.7,690.7 114.9,690.2 94.5,686.9ZM293.7,121.0C270.8,117.0 260.1,111.0 254.7,99.2C251.3,91.9 251.4,52.6 254.7,46.3C260.9,34.9 280.0,26.2 293.7,28.6C319.0,33.2 335.3,39.8 346.1,49.8C362.2,64.7 363.0,73.4 350.6,100.5C343.3,116.5 340.0,119.4 325.2,122.5C315.6,124.5 312.5,124.3 293.7,121.0Z';
const ICONS={
  copy:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>',
  pie2:'',
  user:'<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="7.5" r="4.5"/><rect x="3.5" y="14" width="17" height="7.5" rx="3.75"/></svg>',
  cal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
  trash:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13M10 11v6M14 11v6"/></svg>',
  pie:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 3v9h9"/></svg>',
  gear:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
  logi:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2.5"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>',
  eye:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
  eyeoff:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3l18 18M10.6 5.1A10.6 10.6 0 0 1 12 5c6.4 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.1M6.6 6.6C3.8 8.4 2 12 2 12s3.6 7 10 7a9.7 9.7 0 0 0 5.4-1.6M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>',
  x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  ok:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg>',
  warn:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 8v5M12 16.5v.5"/><circle cx="12" cy="12" r="9"/></svg>',
  down:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7.5 10.5L12 15l4.5-4.5M5 19h14"/></svg>',
  up:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V4M7.5 8.5L12 4l4.5 4.5M5 19h14"/></svg>',
  reset:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4"/></svg>',
  card:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M15 15h3"/></svg>',
  bill:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/></svg>',
  log:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  bank:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 9l9-5 9 5M5 9v9M19 9v9M9.5 9v9M14.5 9v9M3 20h18"/></svg>',
  target:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.3"/></svg>'
};
document.querySelectorAll('[data-icon]').forEach(e=>{e.innerHTML=ICONS[e.dataset.icon]||''});
/* stop the long-press menu and drag ghost on everything except text fields */
document.addEventListener('contextmenu',e=>{if(!e.target.closest('input,textarea'))e.preventDefault()});
document.addEventListener('dragstart',e=>e.preventDefault());

/* ========== BUDGET DATA ========== */
const KEY='dc_budget_plan_v2';
const WHEN=['Daily','Every payday','Split','15th only','30th only'];
const WHEN_HINT={'Daily':'Amount per work day','Every payday':'Full amount each cutoff','Split':'Monthly amount, half each cutoff','15th only':'Only on the 15th cutoff','30th only':'Only on the 30th cutoff'};
const blank=()=>({payday:new Date().getDate()<=15?'15th':'30th',net:0,days:0,bills:[],loans:[],sched:0,cushion:0,pct:[50,30,20],accts:[],bank:[],usd:0,balAt:'',log:[],payAcct:null});
const DWHEN=['Every payday','15th only','30th only','Split'];
const LTYPES=[['Savings','var(--green)'],['Loan & Coop','var(--yellow)'],['Living cost','var(--pink)'],['Income','#0066cc'],['Other','var(--white)']];
const LTC=Object.fromEntries(LTYPES);
/* older saves had one loan; turn it into the debts list */
function norm(src){src=src||{};const o=Object.assign(blank(),src);
  if(!Array.isArray(src.loans)){o.loans=[];const l=o.loan;if(l&&(parseFloat(l.amt)||0)>0)o.loans.push({n:'Loan',a:+l.amt||0,w:'Every payday',total:+l.total||0,paid:+l.paid||0})}
  /* who the app belongs to: a fresh copy (someone you shared the link with) starts blank; an existing save keeps its owner */
  if(!o.me||typeof o.me!=='object')o.me=((src.bank&&src.bank.length)||(src.log&&src.log.length)||parseFloat(src.net))?{name:'Diyelo Dulay',av:'di'}:{name:'',av:'init'};
  delete o.loan;
  try{(o.accts||[]).forEach(g=>{if(Array.isArray(g.links))return;const k=String(g.n||'').trim().toLowerCase();g.links=k?(o.bank||[]).filter(b=>String(b.role||'').trim().toLowerCase()===k).map(b=>({a:b.n})):[];if(g.links.length&&!g.acct)g.acct=g.links[0].a})}catch(_){}
  ['bills','accts','bank','log','loans'].forEach(k=>{if(!Array.isArray(o[k]))o[k]=[]});
  o.log.forEach(p=>{if(!Array.isArray(p.items))p.items=[]});
  /* accounts made before balance history existed get a starting line, so every account looks the same */
  const today=new Date(),td=today.getFullYear()+'-'+String(today.getMonth()+1).padStart(2,'0')+'-'+String(today.getDate()).padStart(2,'0');
  o.bank.forEach(a=>{
    /* lines made only while setting the account up (same day, no deposit) fold into the hidden starting point */
    if(Array.isArray(a.hist)&&a.hist.length&&a.hist.every(e=>e.amt==null&&(e.note==='Starting balance'||e.note==='Updated')&&e.d===a.hist[0].d)){const l=a.hist[a.hist.length-1];a.hist=[{d:a.hist[0].d,bal:l.bal,note:'Starting balance'}]}
    if(Array.isArray(a.hist)&&a.hist.length)return;const b=Array.isArray(a.subs)&&a.subs.length?a.subs.reduce((x,u)=>x+(parseFloat(u.bal)||0),0):(parseFloat(a.bal)||0);
    if(b)a.hist=[{d:o.balAt||td,bal:Math.round(b*100)/100,note:'Starting balance'}]});
  return o}
let s=norm(store(KEY,null));
/* accepts pasted text like "₱27,157.26" or "$156.38" */
const cleanAmt=v=>{let t=String(v==null?'':v).replace(/[^0-9.\-]/g,'');const i=t.indexOf('.');if(i>=0)t=t.slice(0,i+1)+t.slice(i+1).replace(/\./g,'');return t.replace(/(?!^)-/g,'')};
const num=v=>{const n=typeof v==='number'?v:parseFloat(cleanAmt(v));return isFinite(n)?n:0};
/* money fields are text fields with a decimal keypad, so pasting works; strip peso signs, commas and spaces */
document.addEventListener('paste',e=>{const el=e.target;if(!el.matches||!el.matches('input[inputmode=decimal]'))return;
  const raw=(e.clipboardData||window.clipboardData).getData('text');const c=cleanAmt(raw);e.preventDefault();if(!c)return;
  const st=el.selectionStart??el.value.length,en=el.selectionEnd??el.value.length;el.value=cleanAmt(el.value.slice(0,st)+c+el.value.slice(en));
  el.dispatchEvent(new Event('input',{bubbles:true}))},true);
/* a Paste / Clear button in every money field: "Paste" when empty, "Clear" when it has an amount */
function syncPst(inp){const b=inp&&inp.parentElement&&inp.parentElement.querySelector('.pst:not(#fxRefresh)');if(!b)return;const has=inp.value.trim()!=='';
  if(b.dataset.mode!==(has?'clear':'paste')){b.dataset.mode=has?'clear':'paste';if(has)b.innerHTML=ICONS.x;else b.textContent='Paste';b.setAttribute('aria-label',has?'Clear amount':'Paste amount');b.classList.toggle('clr',has)}}
function addPasteBtns(root){(root||document).querySelectorAll('.in input[inputmode=decimal]').forEach(inp=>{const box=inp.parentElement;
  if(!box.querySelector('.pst:not(#fxRefresh)')){const b=document.createElement('button');b.type='button';b.className='pst';const rf=box.querySelector('#fxRefresh');rf?box.insertBefore(b,rf):box.appendChild(b)}
  syncPst(inp)})}
new MutationObserver(()=>addPasteBtns()).observe(document.body,{childList:true,subtree:true});addPasteBtns();
/* values set by the app itself (switching pages, opening sheets) don't fire events, so re-check now and then */
['focusin','focusout','change'].forEach(ev=>document.addEventListener(ev,e=>{if(e.target.matches&&e.target.matches('input[inputmode=decimal]'))syncPst(e.target)},true));
document.addEventListener('click',()=>setTimeout(()=>addPasteBtns(),0));
document.addEventListener('pointerdown',e=>{if(e.target.closest('.pst'))e.preventDefault()},true);
document.addEventListener('click',e=>{const b=e.target.closest('.pst');if(!b||b.id==='fxRefresh')return;e.preventDefault();e.stopPropagation();const inp=b.parentElement.querySelector('input');
  if(inp.value.trim()!==''){const isBal=ed&&ed.type==='acct'&&(inp.dataset.eaF==='bal'||inp.dataset.subB!==undefined);if(isBal){const a=s.bank[ed.i];ed.snap={i:ed.i,bal:a.bal,subs:JSON.parse(JSON.stringify(a.subs||null)),hist:JSON.parse(JSON.stringify(a.hist||[])),balAt:s.balAt}}
    /* × only empties the box so you can type a new amount; leaving it empty puts the old amount back */
    inp.dataset.was=inp.value;inp.value='';inp.dispatchEvent(new Event('input',{bubbles:true}));syncPst(inp);inp.focus();return}
  const put=t=>{const c=cleanAmt(t);if(!c||!isFinite(parseFloat(c))){toast('No amount found in what you copied');return}inp.value=c;inp.dispatchEvent(new Event('input',{bubbles:true}));inp.dispatchEvent(new Event('change',{bubbles:true}));syncPst(inp);toast('Pasted '+c)};
  if(navigator.clipboard&&navigator.clipboard.readText)navigator.clipboard.readText().then(put).catch(()=>toast('Allow paste, or long-press the box and tap Paste'));
  else toast('Long-press the box and tap Paste')},true);
document.addEventListener('focusout',e=>{const el=e.target;if(!el.matches||!el.matches('input[inputmode=decimal]')||el.dataset.was==null)return;const w=el.dataset.was;delete el.dataset.was;
  if(el.value.trim()!=='')return;el.value=w;el.dispatchEvent(new Event('input',{bubbles:true}));syncPst(el);if(ed&&ed.snap)ed.snap=null;toast('Kept '+w+'. Type 0 to clear it.')},true);
document.addEventListener('input',e=>{const el=e.target;if(el.matches&&el.matches('input[inputmode=decimal]')){const c=cleanAmt(el.value);if(c!==el.value)el.value=c;syncPst(el)}},true);
const peso=(n,dec)=>'₱'+(Number(n)||0).toLocaleString('en-PH',{minimumFractionDigits:dec?2:0,maximumFractionDigits:2});
const peso2=n=>peso(n,true);
const get=k=>k.split('.').reduce((o,x)=>o[x],s);
const setv=(k,v)=>{const a=k.split('.');const last=a.pop();a.reduce((o,x)=>o[x],s)[last]=v};
const C={bills:'#ff6f61',loan:'#ffb547',save:'#98ff98',wants:'#a89cff',main:'#0066cc',acc:['var(--green)','#0066cc','var(--purple)']};
const splitName=i=>((s.accts.find(a=>a.k===i)||{}).n||'Split '+(i+1));
const hasSplit=i=>s.accts.some(a=>a.k===i);

/* ========== PAY SCHEDULE: twice a month (any two days), monthly, every 2 weeks, or weekly ========== */
const PAYT={semi:'Twice a month',monthly:'Monthly',biweekly:'Every 2 weeks',weekly:'Weekly'};
function pay(){const p=s.pay||{};return {t:PAYT[p.t]?p.t:'semi',d1:Math.min(31,Math.max(1,+p.d1||15)),d2:Math.min(31,Math.max(1,+p.d2||30)),a:p.a||''}}
const ord=n=>n+(n%100>=11&&n%100<=13?'th':['th','st','nd','rd'][n%10]||'th');
const dayIn=(y,m,d)=>Math.min(d,new Date(y,m+1,0).getDate());
/* every payday in a month, in order */
function paydaysInMonth(y,m){const P=pay();
  if(P.t==='semi'){const a=dayIn(y,m,Math.min(P.d1,P.d2)),b=dayIn(y,m,Math.max(P.d1,P.d2));return a===b?[new Date(y,m,a)]:[new Date(y,m,a),new Date(y,m,b)]}
  if(P.t==='monthly')return [new Date(y,m,dayIn(y,m,P.d1))];
  const step=P.t==='weekly'?7:14,an=T.parse(P.a)||new Date(2026,0,2),first=new Date(y,m,1),last=new Date(y,m+1,0);
  const k=Math.ceil(Math.round((first-an)/864e5)/step);let d=new Date(an.getFullYear(),an.getMonth(),an.getDate()+k*step);const out=[];
  while(d<=last){out.push(d);d=new Date(d.getFullYear(),d.getMonth(),d.getDate()+step)}return out}
const perMonth=()=>({semi:2,monthly:1,biweekly:26/12,weekly:52/12})[pay().t];
/* the latest payday on or before a date */
function pdBefore(dt){let y=dt.getFullYear(),m=dt.getMonth();for(let k=0;k<3;k++){const L=paydaysInMonth(y,m).filter(d=>d<=dt);if(L.length)return L[L.length-1];m--;if(m<0){m=11;y--}}return dt}
/* which kind of payday: first of the month and/or last of the month (monthly pay is both) */
function ctxOf(w){const P=pay();
  if(/^\d{4}-\d\d-\d\d$/.test(String(w))){const d=T.parse(w);if(d){const L=paydaysInMonth(d.getFullYear(),d.getMonth()),i=L.findIndex(x=>x.getDate()===d.getDate());return {first:i<=0,last:i<0||i===L.length-1,date:w}}}
  if(P.t==='semi')return {first:w!=='30th',last:w==='30th'||paydaysInMonth(2026,0).length<2,date:null};
  return ctxOf(curPd())}
/* the cuts that make up a month, for the monthly and yearly views */
function monthCuts(){if(pay().t==='semi')return ['15th','30th'];const n=new Date();return paydaysInMonth(n.getFullYear(),n.getMonth()).map(iso)}
/* how a payday is named */
function cutName(w){const P=pay();if(P.t!=='semi'){const c=ctxOf(w);return c.date?dShort(T.parse(c.date))+' payday':'This payday'}
  const d=w==='30th'?Math.max(P.d1,P.d2):Math.min(P.d1,P.d2);return (d>=31?'End of month':ord(d))}
/* labels for "when you pay it" follow your schedule */
function wLabel(w){const P=pay(),lo=Math.min(P.d1,P.d2),hi=Math.max(P.d1,P.d2);
  if(w==='15th only')return P.t==='semi'?ord(lo)+' only':P.t==='monthly'?'Once a month':'First payday of the month';
  if(w==='30th only')return P.t==='semi'?(hi>=31?'End of month':ord(hi))+' only':P.t==='monthly'?'Once a month':'Last payday of the month';
  if(w==='Split')return P.t==='monthly'?'Monthly':'Monthly, spread';return w}
function wHint(w){const P=pay();
  return {'Daily':'Amount per work day','Every payday':'Full amount each payday','Split':P.t==='semi'?'Monthly amount, half each cutoff':P.t==='monthly'?'Monthly amount':'Monthly amount, spread across your paydays','15th only':P.t==='monthly'?'Paid from your monthly pay':'Only on the first payday of each month','30th only':P.t==='monthly'?'Paid from your monthly pay':'Only on the last payday of each month'}[w]||''}
/* date (yyyy-mm-dd) of the payday a cutoff refers to: this payday if it matches, otherwise the next one */
function pdDateFor(which){if(/^\d{4}-/.test(String(which)))return which;const c=curPd();if(pay().t!=='semi')return c;const want=which!=='30th';
  if(ctxOf(c).first===want)return c;const n=paydaysFrom(new Date(),6).find(d=>ctxOf(iso(d)).first===want);return n?iso(n):c}
const notYet=(b,payday)=>!!(b.from&&String(pdDateFor(payday))<String(b.from));
function amountFor(b,payday){payday=payday||s.payday;if(notYet(b,payday))return 0;const a=num(b.a),d=num(s.days),c=ctxOf(payday);switch(b.w){case'Daily':return a*d;case'Every payday':return a;case'Split':return a/perMonth();case'15th only':return c.first?a:0;case'30th only':return c.last?a:0;default:return 0}}
/* a bill that really moves money into savings (CIMB buckets, EF, reserve) counts as Savings, not a cost */
const SAVERX=/\b(UP ?SAVE|G ?SAVE|SAVE|SAVINGS?|IPON|FUND|RESERVE|SINKING)\b/i;
const isSave=b=>b&&(b.sv!=null?!!b.sv:SAVERX.test(String(b.n||'')));
function calc(payday){
  payday=payday||s.payday;
  const bills=s.bills.map(b=>amountFor(b,payday)),sub=bills.reduce((a,v,i)=>a+(isSave(s.bills[i])?0:v),0),bsv=bills.reduce((a,v,i)=>a+(isSave(s.bills[i])?v:0),0);
  const loans=s.loans.map(l=>debtLeft(l)!==0?amountFor(l,payday):0),loan=loans.reduce((a,b)=>a+b,0);
  const sched=num(s.sched)+bsv,left=num(s.net)-sub-loan,after=left-sched,extra=Math.max(after-num(s.cushion),0);
  const parts=s.pct.map((p,i)=>hasSplit(i)?extra*num(p)/100:0);
  const stay=num(s.net)-(parts.reduce((a,b)=>a+b,0)+sched)-sub-loan;
  return {bills,sub,bsv,loan,loans,left,after,extra,parts,stay,sched,schedOwn:num(s.sched),net:num(s.net)};
}
function save(){persist(KEY,s)}
/* payments left on a debt: -1 means no end date */
function debtLeft(l){const t=num(l.total);return t>0?Math.max(t-num(l.paid),0):-1}
/* an account with sub-accounts (e.g. CIMB with several accounts in one app) takes its balance from them */
const hasSubs=a=>Array.isArray(a.subs)&&a.subs.length>0;
const acctBal=a=>hasSubs(a)?a.subs.reduce((x,u)=>x+num(u.bal),0):num(a.bal);
const bankPHP=a=>a.cur==='USD'?acctBal(a)*num(s.usd):acctBal(a);
/* goals can count real accounts: "Saved so far" = what's in the accounts you picked for it */
function linkVal(l){const a=s.bank.find(b=>b.n===l.a);if(!a)return 0;const fx=a.cur==='USD'?num(s.usd):1;if(l.s&&hasSubs(a)){const u=a.subs.find(x=>x.n===l.s);return u?num(u.bal)*fx:0}return bankPHP(a)}
const linksOf=g=>(Array.isArray(g&&g.links)?g.links:[]).filter(l=>s.bank.some(b=>b.n===l.a));
const linkName=l=>l.s?l.a+' › '+l.s:l.a;
const shortAcct=n=>String(n||'').replace(/\s*\(.*\)\s*/,'');
function goalSaved(g){const L=linksOf(g);return L.length?L.reduce((x,l)=>x+linkVal(l),0):num(g.b)}
function goalFrom(g){const L=linksOf(g);return L.map(l=>l.s?shortAcct(l.a)+' '+l.s:shortAcct(l.a)).join(' + ')}
const money=(a,v)=>a.cur==='USD'?'$'+num(v).toLocaleString('en-PH',{minimumFractionDigits:2,maximumFractionDigits:2}):peso2(v);
const bankTotal=()=>s.bank.reduce((x,a)=>x+bankPHP(a),0);
const fmtDay=x=>{const d=T.parse(x);return d?dLong(d):'No date'};
const DEBTC='var(--yellow)';

/* ========== NAVIGATION ========== */
const pages=[...document.querySelectorAll('.pg')];
function show(tab){
  if((tab==='payday'||tab==='plan')&&!pdPicked&&typeof curPd==='function'){const d=T.parse(curPd());if(d){const c=ctxOf(curPd()),w=c.first&&!(c.last&&pay().t==='semi'&&paydaysInMonth(d.getFullYear(),d.getMonth()).length>1)?'15th':'30th';if(s.payday!==w){s.payday=w;save()}}}
  if(tab==='plan'||tab==='log'){pyPane(tab==='plan'?'plan':'hist');tab='payday'}
  pages.forEach(p=>p.classList.toggle('on',p.dataset.pg===tab));
  document.querySelectorAll('#tabbar button').forEach(b=>{const on=b.dataset.tab===tab;b.classList.toggle('on',on);on?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current')});
  window.scrollTo(0,0);render();setTimeout(()=>{try{gestureTip(tab)}catch(_){}},0);
}
function segSet(box,attr,val){box.querySelectorAll('button[data-'+attr+']').forEach(b=>{const on=b.dataset[attr]===val;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)})}
$('tabbar').addEventListener('click',e=>{const b=e.target.closest('button[data-tab]');if(b)show(b.dataset.tab)});
document.addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(!g)return;const[t,w,sub]=g.dataset.go.split(':');show(t);if(t==='plan'&&w)planTab(w);if(t==='wallet'&&w)wallet(w);});

/* ========== IN-APP CONFIRM (browser pop-ups can be blocked when opened as a file) ========== */
function ask(title,sub,yes){return new Promise(res=>{const c=$('cfm');$('cfmT').textContent=title;$('cfmS').textContent=sub||'';$('cfmS').hidden=!sub;$('cfmYes').textContent=yes||'Delete';
  c.classList.add('on');c.setAttribute('aria-hidden','false');setTimeout(()=>$('cfmNo').focus({preventScroll:true}),50);
  const done=v=>{c.classList.remove('on');c.setAttribute('aria-hidden','true');$('cfmYes').onclick=$('cfmNo').onclick=c.onclick=null;removeEventListener('keydown',kd,true);res(v)};
  const kd=e=>{if(e.key==='Escape'){e.stopPropagation();done(false)}};addEventListener('keydown',kd,true);
  $('cfmYes').onclick=()=>done(true);$('cfmNo').onclick=()=>done(false);c.onclick=e=>{if(e.target===c)done(false)}})}

/* ========== SHEETS ========== */
let openSh=null;
function openSheet(id){closeSheet(true);const ae=document.activeElement;if(ae&&ae.blur&&ae!==document.body)ae.blur();const el=$(id);openSh=el;el.classList.add('on');el.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';document.body.classList.add('sh-open')}
function closeSheet(quiet){if(!openSh)return;const el=openSh;openSh=null;el.classList.remove('on');el.setAttribute('aria-hidden','true');document.body.style.overflow='';document.body.classList.remove('sh-open');if(!quiet&&el.id==='editSheet')endEdit();if(el.id==='lSheet')lEnd(quiet)}
document.querySelectorAll('.sheet').forEach(sh=>sh.addEventListener('click',e=>{if(e.target===sh||e.target.closest('[data-close]'))closeSheet()}));
addEventListener('keydown',e=>{if(e.key==='Escape'&&openSh)closeSheet()});
/* swipe down on the grab bar or header closes a sheet */
document.querySelectorAll('.sh').forEach(sh=>sh.addEventListener('scroll',()=>sh.classList.toggle('scrolled',sh.scrollTop>4),{passive:true}));
document.querySelectorAll('.sh').forEach(sh=>{let y0=null;sh.addEventListener('touchstart',e=>{if(e.target.closest('.sh-top')&&!e.target.closest('button'))y0=e.touches[0].clientY},{passive:true});
  sh.addEventListener('touchmove',e=>{if(y0===null)return;const dy=Math.max(0,e.touches[0].clientY-y0);sh.style.transition='none';sh.style.transform='translateY('+dy+'px)'},{passive:true});
  sh.addEventListener('touchend',e=>{if(y0===null)return;const dy=e.changedTouches[0].clientY-y0;y0=null;sh.style.transition='';sh.style.transform='';if(dy>90)closeSheet()})});

/* ========== HOME ========== */
let range='pay',hidden=store('dc_bud_hide',true),focusSeg=null;
function setEye(){
  const useBank=s.bank.length>0,tot=useBank?bankTotal():s.accts.reduce((a,x)=>a+num(x.b),0);
  $('balV').textContent=hidden?'••••••••••••':peso2(tot);$('balV').classList.toggle('mask',hidden);
  $('eye').innerHTML=hidden?ICONS.eye:ICONS.eyeoff;$('eye').setAttribute('aria-label',hidden?'Show balance':'Hide balance');$('eye').setAttribute('aria-pressed',String(!hidden));
  $('balSub').textContent=useBank?s.bank.length+' account'+(s.bank.length===1?'':'s')+(s.balAt?' · updated '+dShort(T.parse(s.balAt)):''):s.accts.length?'Total in '+s.accts.length+' savings goal'+(s.accts.length===1?'':'s'):'Add your accounts in Money';
  $('setHide').setAttribute('aria-checked',String(hidden));
}
const toggleHide=()=>{hidden=!hidden;persist('dc_bud_hide',hidden);setEye();renderHomeX();try{renderDk()}catch(_){};if(document.querySelector('.pg.on[data-pg=wallet]'))renderWallet()};
$('eye').addEventListener('click',toggleHide);$('setHide').addEventListener('click',toggleHide);
$('range').addEventListener('click',e=>{const b=e.target.closest('button[data-r]');if(!b)return;range=b.dataset.r;segSet($('range'),'r',range);renderHome()});

function segments(){
  const add=r=>({bills:r.sub,loan:r.loan,save:r.sched+r.parts[0]+r.parts[1],wants:r.parts[2]||0,main:Math.max(r.stay,0),net:r.net});
  if(range==='pay')return add(calc(s.payday));
  const cs=monthCuts().map(w=>add(calc(w))),m={};Object.keys(cs[0]).forEach(k=>m[k]=cs.reduce((x,c)=>x+c[k],0));
  if(range==='year')Object.keys(m).forEach(k=>m[k]*=12);
  return m;
}
function setStatus(st,r,compact){
  let cls='status',ic=ICONS.ok,t='',sub='',go=null;
  if(!num(s.net)){cls='status mid';ic=ICONS.warn;t='Set up your first payday';sub='Enter your net pay in Plan.';go=()=>{show('plan');planTab('pay')}}
  else if(r.after<0){cls='status bad';ic=ICONS.warn;t='Short by '+peso2(-r.after);sub='Skip the scheduled savings or use the cushion.';go=()=>{show('plan');planTab('split')}}
  else if(r.extra>0&&!s.accts.length){cls='status mid';ic=ICONS.warn;t=peso2(r.extra)+' extra this payday';sub='Add a savings goal so it gets saved.';go=()=>{show('wallet');wallet('goals')}}
  else if(r.extra>0){t=compact?'Extra: save it':peso2(r.extra)+' extra to save';sub=compact?'Move the amounts on payday.':peso2(r.stay)+' stays in your main account.'}
  else{cls='status mid';t='Bills are covered';sub='No extra to save this payday.'}
  st.className=cls;st.innerHTML=`<i>${ic}</i><div>${t}<small>${sub}</small></div>`+(go?'<span class="go" aria-hidden="true">›</span>':'');
  st.onclick=go;st.style.cursor=go?'pointer':'default';if(st.tagName==='BUTTON')st.disabled=!go;
}
function renderHome(){
  setEye();
  const g=segments();
  const L=[['bills','Bills',C.bills],['loan','Debts',C.loan],['save','Savings',C.save],['wants','Wants',C.wants],['main','Main account',C.main]];
  const total=L.reduce((a,x)=>a+g[x[0]],0)||1;
  drawRing(g,L,total);
  renderSegInfo(g,L,total);
  const lbl={pay:pay().t==='semi'?cutName(s.payday)+' cutoff':'Per payday',month:'Per month · est.',year:'Per year · est.'}[range];
  const f=focusSeg&&L.find(x=>x[0]===focusSeg);
  $('ringL').textContent=f?f[1]:(g.net?'Net pay':'No pay yet');{const rv=$('ringV'),v=f?g[f[0]]:g.net,txt=range==='pay'?peso(v):peso(Math.round(v));rv.textContent=txt;countUp(rv);rv.style.fontSize=(txt.length<=8?25:txt.length<=10?22:txt.length<=12?19:16)+'px'}$('ringS').textContent=f?Math.round(g[f[0]]/total*100)+'% of pay':(g.net?lbl:'Set it in Plan');
  $('legend').innerHTML=L.map(([k,n,c])=>`<li><button type="button" data-seg="${k}" class="${focusSeg===k?'on':''}" style="--c:${c}" aria-pressed="${focusSeg===k}"><span>${n}</span><b>${peso(range==='pay'?g[k]:Math.round(g[k]))}</b></button></li>`).join('');
  setStatus($('status'),calc(s.payday));
  renderUpcoming();renderHomeX();renderPdCard();try{renderDk()}catch(e){console.error(e)}
}
function renderPdCard(){const c=$('pdCard');if(!c)return;const p=pdRec(false),{L}=ckPlan(),n=p?L.filter(x=>p.items.find(y=>y.key===x.key)).length:0,d=T.parse(curPd()),fut=pdFuture();
  const dn=Math.round((d-new Date(new Date().toDateString()))/864e5);let t,sub,pr=L.length?n/L.length:0;c.dataset.to='check';
  if(!num(s.net)&&!L.length){t='Set up your payday plan';sub='Add your pay, bills and savings once';c.dataset.to='plan'}
  else if(L.length&&n===L.length){t='Payday done ✓';sub=dShort(d)+' · all '+L.length+' items checked off'}
  else if(fut){t='Next payday '+dShort(d);sub=(dn<=1?'Tomorrow':'In '+dn+' days')+' · '+L.length+' things to do'}
  else{t=dn===0?"It's payday!":'Payday checklist · '+dShort(d);sub=n+' of '+L.length+' done · tap to continue'}
  c.innerHTML=`<i class="pc-ic">${ICONS.logi}</i><span><b>${t}</b><small>${sub}</small><i class="bar"><i style="width:${pr*100}%"></i></i></span><em aria-hidden="true">›</em>`
}/* desktop home: accounts and goals at a glance (hidden on phones to keep Home short) */
function renderHomeX(){const box=$('homeX');if(!box)return;const mask=v=>hidden?'••••••':v;
  const acc=s.bank.length?`<div class="sec-h"><h2>Accounts</h2><button class="lnk" type="button" data-go="wallet:accts">Manage</button></div><div class="list">${s.bank.map((a,i)=>`<button class="it" type="button" data-go="wallet:accts"><i class="ic" style="--c:#0066cc">${ICONS.bank}</i><span><b>${escapeHTML(a.n||'Untitled account')}</b><small>${escapeHTML(hasSubs(a)?a.subs.length+' sub-accounts':(a.role||(a.cur==='USD'?'Dollar account':'Peso account')))}</small></span><span class="val">${mask(money(a,acctBal(a)))}</span></button>`).join('')}</div>`:'';
  const gl=s.accts.length?`<div class="sec-h"><h2>Goals</h2><button class="lnk" type="button" data-go="wallet:goals">Manage</button></div><div class="list">${s.accts.map(g=>{const pr=num(g.g)?Math.min(goalSaved(g)/num(g.g),1):0;return `<button class="it hg" type="button" data-go="wallet:goals"><span><b>${escapeHTML(g.n||'Untitled goal')}</b><small>${mask(peso(goalSaved(g)))} of ${peso(g.g)}</small><i class="bar" style="--c:var(--green)"><i style="width:${pr*100}%"></i></i></span><span class="val">${Math.round(pr*100)}%</span></button>`}).join('')}</div>`:'';
  const dt=s.loans.length?`<div class="sec-h"><h2>Debts</h2><button class="lnk" type="button" data-go="bills">Manage</button></div><div class="list">${s.loans.map(l=>{const t=num(l.total),pr=t?Math.min(num(l.paid)/t,1):0,i=debtInfo(l);return `<button class="it hg" type="button" data-go="bills"><span><b>${escapeHTML(l.n||'Debt')}</b><small>${i?mask(peso(Math.round(i.amt)))+' left · done '+i.last.toLocaleDateString('en-GB',{month:'short',year:'numeric'}):'Paid off ✓'}</small><i class="bar" style="--c:var(--yellow)"><i style="width:${pr*100}%"></i></i></span><span class="val">${t?Math.round(pr*100)+'%':''}</span></button>`}).join('')}</div>`:'';
  box.innerHTML=acc+gl+dt;box.hidden=!(acc||gl||dt);box.style.setProperty('--hxc',[acc,gl,dt].filter(Boolean).length||1)}
$('legend').addEventListener('click',e=>{const b=e.target.closest('[data-seg]');if(!b)return;{const g=segments(),tot=['bills','loan','save','wants','main'].reduce((a,k)=>a+g[k],0)||1;glassTing(g[b.dataset.seg]/tot)}focusSeg=focusSeg===b.dataset.seg?null:b.dataset.seg;segTap();renderHome()});
/* tap a slice of the donut to focus it; tap the middle or the same slice again to go back */
function segTap(){if(navigator.vibrate)try{navigator.vibrate(6)}catch(_){}}

/* ========== 3D DONUT (extruded, like an infographic): tap a slice to slide it out; drag around to spin ========== */
const DC={cx:130,cy:84,RO:112,RI:64,H:26,k:.56};let ringRot=0,ringSegs=[],ringAnim=null,ringTilt=.56;
const PAL3={empty:['#ffffff','#c7c7cc','#6e6e73'],bills:['#ffa197','#ff6f61','#c94a3e'],loan:['#ffd38a','#ffb547','#c98118'],save:['#d4ffd4','#98ff98','#3fbf5f'],wants:['#cfc8ff','#a89cff','#6e5fd6'],main:['#4d94e0','#0066cc','#004a94']};
function pr3(r,a,z,ox,oy){const t=a*Math.PI/180;return [DC.cx+ox+r*Math.sin(t),DC.cy+oy-r*Math.cos(t)*ringTilt+z]}
function arcPts(r,a0,a1,z,ox,oy){const n=Math.max(2,Math.ceil((a1-a0)/4)),out=[];for(let i=0;i<=n;i++)out.push(pr3(r,a0+(a1-a0)*i/n,z,ox,oy));return out}
const P=pts=>'M'+pts.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L')+'Z';
/* visible part of [a0,a1] inside a window [w0,w1] (degrees, any turn) */
function clipArc(a0,a1,w0,w1){const out=[];for(let off=-720;off<=720;off+=360){const s=Math.max(a0,w0+off),e=Math.min(a1,w1+off);if(e>s)out.push([s,e])}return out}
const chartStyle=()=>{let v='glass';try{v=localStorage.getItem('dc_bud_chart')||'glass'}catch(e){}return v};
/* Each slice is drawn in small steps from back to front (painter's order), inside its own group so
   see-through effects apply to the whole slice at once and never show inner seams */
function sliceSVG(sg,glass){const H=DC.H,k=sg.k,c=PAL3[k],a0=sg.a0+ringRot,a1=sg.a1+ringRot,full=sg.a1-sg.a0>=359,mid=(a0+a1)/2,
    d=k===focusSeg?14:0,t=mid*Math.PI/180,ox=Math.sin(t)*d,oy=-Math.cos(t)*d*ringTilt,Y=a=>-Math.cos(a*Math.PI/180),F=[];
  const q=pts=>P(pts),n=Math.max(1,Math.ceil((a1-a0)/4)),st=(a1-a0)/n;
  for(let i=0;i<n;i++){const x=a0+i*st,y=x+st,m=(x+y)/2,dp=Y(m);
    if(dp<0)F.push([dp-.001,'in',q(arcPts(DC.RI,x,y,0,ox,oy).concat(arcPts(DC.RI,x,y,H,ox,oy).reverse()))]);
    else F.push([dp-.001,'out',q(arcPts(DC.RO,x,y,0,ox,oy).concat(arcPts(DC.RO,x,y,H,ox,oy).reverse()))]);
    F.push([dp+.002,'top',q(arcPts(DC.RO,x,y,0,ox,oy).concat(arcPts(DC.RI,x,y,0,ox,oy).reverse()))])}
  if(!full)[[a0,Math.sin(a0*Math.PI/180)<0],[a1,Math.sin(a1*Math.PI/180)>0]].forEach(([a,vis])=>{if(vis)F.push([Y(a)+.001,'cap',q([pr3(DC.RI,a,0,ox,oy),pr3(DC.RO,a,0,ox,oy),pr3(DC.RO,a,H,ox,oy),pr3(DC.RI,a,H,ox,oy)])])});
  F.sort((x,y)=>x[0]-y[0]);
  const fill={top:`url(#g3t-${k})`,out:`url(#g3o-${k})`,in:`url(#g3i-${k})`,cap:c[2]};
  let s=F.map(([,kind,dd])=>`<path d="${dd}" fill="${fill[kind]}" stroke="${fill[kind]}" stroke-width=".7" stroke-linejoin="round"/>`).join('');
  const topAll=q(arcPts(DC.RO,a0,a1,0,ox,oy).concat(arcPts(DC.RI,a0,a1,0,ox,oy).reverse()));
  const front=clipArc(a0,a1,90,270).map(([x,y])=>arcPts(DC.RO,x,y,0,ox,oy));
  s+=front.map(e=>`<path d="M${e.map(p=>p[0].toFixed(1)+' '+(p[1]+1).toFixed(1)).join('L')}" fill="none" stroke="#fff" stroke-opacity="${glass?.75:.45}" stroke-width="1.1" stroke-linecap="round"/>`).join('');
  if(glass)s+=`<path d="${topAll}" fill="url(#gspec)"/>`+(full?`<path d="M${arcPts(DC.RO,a0,a1,0,ox,oy).map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L')}" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1"/>`:`<path d="${topAll}" fill="none" stroke="${c[0]}" stroke-opacity=".9" stroke-width="1"/>`);
  return s}
function paintRing(){const G=$('ringG');if(!G)return;const glass=chartStyle()==='glass';
  /* slices nearer the front are drawn last */
  const near=sg=>{const a0=sg.a0+ringRot,a1=sg.a1+ringRot;let best=-2;for(let a=a0;a<=a1;a+=3)best=Math.max(best,-Math.cos(a*Math.PI/180));return best+(sg.k===focusSeg?.5:0)};
  const order=ringSegs.slice().sort((x,y)=>near(x)-near(y));let html='';
  const f=focusSeg&&ringSegs.find(x=>x.k===focusSeg);
  if(glass&&f){const mid=(f.a0+f.a1)/2+ringRot,[gx,gy]=pr3((DC.RO+DC.RI)/2,mid,DC.H+14,0,0);html+=`<ellipse cx="${gx.toFixed(1)}" cy="${gy.toFixed(1)}" rx="54" ry="15" fill="url(#gg-${f.k})" pointer-events="none"/>`}
  order.forEach(sg=>{const empty=sg.k==='empty',dim=focusSeg&&focusSeg!==sg.k;
    const lt=document.documentElement.dataset.theme==='light',op=empty?(lt?.55:.32):glass?(dim?.22:(lt?.95:.82)):(dim?.3:1);
    html+=`<g class="wd${empty?' empty':''}" data-s="${sg.k}" opacity="${op}">${sliceSVG(sg,glass||empty)}</g>`});
  G.innerHTML=html}
function drawRing(g,L,total){const svg=$('ring');const vis=L.filter(([k])=>g[k]>0);
  if(!svg.querySelector('#ringG')){svg.setAttribute('viewBox','0 0 260 196');svg.innerHTML='<defs id="ringD"></defs><ellipse class="rsh" cx="130" cy="126" rx="118" ry="52"/><g id="ringG"></g>'}
  const D=svg.querySelector('#ringD');
  D.innerHTML=Object.entries(PAL3).map(([k,[l,m,d]])=>`<linearGradient id="g3t-${k}" gradientUnits="userSpaceOnUse" x1="20" y1="20" x2="240" y2="150"><stop offset="0" stop-color="${l}"/><stop offset="1" stop-color="${m}"/></linearGradient>
    <linearGradient id="g3o-${k}" gradientUnits="userSpaceOnUse" x1="0" y1="96" x2="0" y2="176"><stop offset="0" stop-color="${m}"/><stop offset="1" stop-color="${d}"/></linearGradient>
    <linearGradient id="g3i-${k}" gradientUnits="userSpaceOnUse" x1="0" y1="44" x2="0" y2="122"><stop offset="0" stop-color="${d}"/><stop offset="1" stop-color="${m}" stop-opacity=".9"/></linearGradient>`).join('')
    +Object.entries(PAL3).map(([k,[l,m,d]])=>`<linearGradient id="gt-${k}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${l}" stop-opacity=".55"/><stop offset=".6" stop-color="${m}" stop-opacity=".32"/><stop offset="1" stop-color="${d}" stop-opacity=".45"/></linearGradient>
      <linearGradient id="gw-${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${m}" stop-opacity=".6"/><stop offset=".5" stop-color="${m}" stop-opacity=".28"/><stop offset="1" stop-color="${l}" stop-opacity=".5"/></linearGradient>
      <radialGradient id="gg-${k}"><stop offset="0" stop-color="${m}" stop-opacity=".55"/><stop offset="1" stop-color="${m}" stop-opacity="0"/></radialGradient>`).join('')
    +'<radialGradient id="gspec" cx="30%" cy="15%" r="75%"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".35" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>'
    +'<linearGradient id="g3streak" x1="0" y1="0" x2="1" y2=".35"><stop offset=".28" stop-color="#fff" stop-opacity="0"/><stop offset=".4" stop-color="#fff" stop-opacity=".45"/><stop offset=".48" stop-color="#fff" stop-opacity="0"/><stop offset=".62" stop-color="#fff" stop-opacity=".18"/><stop offset=".68" stop-color="#fff" stop-opacity="0"/></linearGradient>'
    +'<radialGradient id="g3sh"><stop offset="0" stop-color="#000" stop-opacity=".55"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>';
  let a=0;ringSegs=vis.map(([k])=>{const sw=g[k]/total*360,o={k,a0:a+.9,a1:a+sw-.9};a+=sw;return o});
  if(!ringSegs.length)ringSegs=[{k:'empty',a0:0,a1:360}];
  const f=focusSeg&&ringSegs.find(x=>x.k===focusSeg);
  if(f){const mid=(f.a0+f.a1)/2;let target=180-mid,diff=((target-ringRot)%360+540)%360-180;spinTo(ringRot+diff)}else paintRing()}
function spinTo(target){cancelAnimationFrame(ringAnim);const from=ringRot,t0=performance.now();
  const step=t=>{const p=Math.min(1,(t-t0)/650),e=1-Math.pow(1-p,4);ringRot=from+(target-from)*e;paintRing();if(p<1)ringAnim=requestAnimationFrame(step)};ringAnim=requestAnimationFrame(step)}
function countUp(el){const txt=el.textContent,m=/([\d,]+(?:\.\d+)?)/.exec(txt);if(!m||el.dataset.last===txt)return;el.dataset.last=txt;const target=parseFloat(m[1].replace(/,/g,'')),dec=(m[1].split('.')[1]||'').length,t0=performance.now();
  const step=t=>{const p=Math.min(1,(t-t0)/450),e=1-Math.pow(1-p,3),v=target*e;el.textContent=txt.replace(m[1],v.toLocaleString('en-PH',{minimumFractionDigits:dec,maximumFractionDigits:dec}));if(p<1)requestAnimationFrame(step);else el.textContent=txt};requestAnimationFrame(step)}
(function(){const wrap=$('ring').closest('.ring-wrap'),svg=$('ring');let st=null;
  const toSvg=(x,y)=>{const r=svg.getBoundingClientRect(),sx=260/r.width;return [(x-r.left)*sx,(y-r.top)*sx]};
  const ang=(x,y)=>{const [sx,sy]=toSvg(x,y);return Math.atan2(sx-DC.cx,-(sy-DC.cy)/ringTilt)*180/Math.PI};
  wrap.addEventListener('pointerdown',e=>{let wd=e.target.closest('[data-s]'),emp=false;if(wd&&wd.dataset.s==='empty'){wd=null;emp=true}cancelAnimationFrame(ringAnim);st={x:e.clientX,y:e.clientY,a:ang(e.clientX,e.clientY),rot:ringRot,k:wd&&wd.dataset.s,empty:emp,mode:null,id:e.pointerId}});
  wrap.addEventListener('pointermove',e=>{if(!st)return;const dx=e.clientX-st.x,dy=e.clientY-st.y;
    if(!st.mode&&Math.hypot(dx,dy)>12){const [sx,sy]=toSvg(st.x,st.y),rx=sx-DC.cx,ry=(sy-DC.cy)/ringTilt,rl=Math.hypot(rx,ry)||1,rad=(dx*rx+dy*ry)/rl,tan=(dx*ry-dy*rx)/rl;
      st.mode=Math.abs(tan)>Math.abs(rad)?'spin':'pull';try{wrap.setPointerCapture(st.id)}catch(_){}}
    if(st.mode==='spin'){const da=((ang(e.clientX,e.clientY)-st.a+540)%360)-180;ringRot=st.rot+da;paintRing()}
    else if(st.mode==='pull'&&st.k){const kk=Math.min(1,20/Math.max(1,Math.hypot(dx,dy))),sc=260/svg.getBoundingClientRect().width;$('ringG').querySelectorAll(`[data-s="${st.k}"]`).forEach(el=>{el.style.transform=`translate(${dx*sc*kk}px,${dy*sc*kk}px)`})}});
  const end=()=>{if(!st)return;const s0=st;st=null;if(s0.mode==='spin')return;
    if(s0.k)$('ringG').querySelectorAll(`[data-s="${s0.k}"]`).forEach(el=>{el.style.transform=''});
    const hitK=s0.k||(s0.empty?'empty':null);
    if(hitK){const g=segments(),tot=['bills','loan','save','wants','main'].reduce((a,k)=>a+g[k],0)||1;glassTing(hitK==='empty'?0:g[hitK]/tot)}
    focusSeg=s0.k?(focusSeg===s0.k?null:s0.k):null;segTap();renderHome()};
  wrap.addEventListener('pointerup',end);wrap.addEventListener('pointercancel',()=>{st=null})})();

/* ========== GLASS "TING" ==========
   A struck wine glass: a few inharmonic partials that ring and fade. The fuller the slice, the lower the note
   (like adding water to a glass); an empty glass rings high and bright. */
let AC=null;const soundOn=()=>{try{return localStorage.getItem('dc_bud_snd')!=='off'}catch(e){return true}};
function glassTing(fill){if(!soundOn())return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();
  const t=AC.currentTime,f0=1568*Math.pow(2,-(Math.max(0,Math.min(1,fill))*1.25)),out=AC.createGain();out.gain.value=.22;out.connect(AC.destination);
  [[1,1,2.4],[2.32,.45,1.3],[4.25,.22,.7],[6.8,.09,.35]].forEach(([r,a,dur])=>{const o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.value=f0*r;
    o.frequency.setValueAtTime(f0*r*1.003,t);o.frequency.exponentialRampToValueAtTime(f0*r,t+.08);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(a,t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+dur*(fill>0?.85:1.15));
    o.connect(g);g.connect(out);o.start(t);o.stop(t+dur*1.2)});
  /* soft click of the strike */
  const n=AC.createBufferSource(),b=AC.createBuffer(1,AC.sampleRate*.02,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,4);
  const hp=AC.createBiquadFilter(),ng=AC.createGain();hp.type='highpass';hp.frequency.value=3000;ng.gain.value=.15;n.buffer=b;n.connect(hp);hp.connect(ng);ng.connect(out);n.start(t)}catch(e){}}
/* what makes up the focused slice */
function segItems(k){const mult=range==='year'?12:1,cuts=range==='pay'?[s.payday]:monthCuts(),out={};
  const add=(n,v)=>{if(v>0)out[n]=(out[n]||0)+v*mult};
  cuts.forEach(w=>{const r=calc(w);
    if(k==='bills')s.bills.forEach((b,i)=>{if(!isSave(b))add(b.n||'Bill',r.bills[i])});
    if(k==='loan')s.loans.forEach((l,i)=>add(l.n||'Debt',r.loans[i]));
    if(k==='save'){add('Scheduled savings',r.schedOwn);s.bills.forEach((b,i)=>{if(isSave(b))add(b.n||'Savings',r.bills[i])});[0,1].forEach(i=>add(splitName(i),r.parts[i]))}
    if(k==='wants')add(splitName(2),r.parts[2]);
    if(k==='main')add('Stays in your pay account',Math.max(r.stay,0))});
  return Object.entries(out).sort((a,b)=>b[1]-a[1])}
function renderSegInfo(g,L,total){const box=$('segInfo');if(!box)return;if(!focusSeg){box.hidden=true;box.innerHTML='';return}
  const f=L.find(x=>x[0]===focusSeg),items=segItems(focusSeg),tip={main:'Money left after bills, debts and savings. Keep it as a cushion or move it to a goal.',wants:'The Wants split of your extra. Spend it guilt-free.'}[focusSeg];
  box.hidden=false;box.style.setProperty('--c',f[2]);
  box.innerHTML=`<div class="si-h"><i></i><b>${f[1]}</b><span>${Math.round(g[focusSeg]/total*100)}% · ${peso2(g[focusSeg])}</span><button type="button" class="x" id="segX" aria-label="Close">${ICONS.x}</button></div>`
    +(items.length?items.map(([n,v])=>`<div class="si-r"><span>${escapeHTML(n)}</span><i class="si-b"><i style="width:${Math.max(4,v/(g[focusSeg]||1)*100)}%"></i></i><b>${peso2(v)}</b></div>`).join(''):'<p class="note">Nothing here yet.</p>')
    +(tip?`<p class="note">${tip}</p>`:'')}
document.addEventListener('click',e=>{if(e.target.closest('#segX')){focusSeg=null;renderHome()}});

/* ========== PLAN ========== */
let ptab='pay';
function planTab(p){if(p==='loan'){show('bills');return}ptab=p;segSet($('planSeg'),'p',p);document.querySelectorAll('[data-pp]').forEach(x=>x.hidden=x.dataset.pp!==p)}
$('planSeg').addEventListener('click',e=>{const b=e.target.closest('button[data-p]');if(b)planTab(b.dataset.p)});
let pdPicked=false;
$('pdSeg').addEventListener('click',e=>{const b=e.target.closest('button[data-v]');if(!b)return;pdPicked=true;s.payday=b.dataset.v;changed()});
function fillInputs(){document.querySelectorAll('[data-yp=plan] [data-k]').forEach(el=>{if(document.activeElement!==el){const v=get(el.dataset.k);el.value=(v===0&&!el.dataset.k.startsWith('pct'))?'':v}})}
function billRows(){
  const r=calc(s.payday);
  $('bills').innerHTML=s.bills.map((b,i)=>`<button class="it" type="button" data-eb="${i}"><i class="dot" style="--c:${isSave(b)?C.save:'var(--pink)'}"></i><span><b>${escapeHTML(b.n||'Untitled bill')}</b><small>${isSave(b)?'Savings · ':''}${peso(b.a)} · ${escapeHTML(wLabel(b.w))}${b.from&&notYet(b,s.payday)?' · starts '+escapeHTML(fmtDay(b.from)):''}</small></span><span class="val">${peso(r.bills[i])}</span><i class="chev"></i></button>`).join('')
    +'<button class="it add" type="button" id="addBill">+ Add bill</button>';
}

function debtRows(r){const CIR=2*Math.PI*16;
  $('debts').innerHTML=s.loans.map((l,i)=>{const t=num(l.total),pd=Math.min(num(l.paid),t||Infinity),left=debtLeft(l),pr=t?pd/t:0;
    const trk=trFor(l.n),nx=trk&&T.info(trk).next,sub=peso(l.a)+' · '+escapeHTML(wLabel(l.w))+(t?' · '+(left?left+' left':'done'):'')+(nx?' · next '+dShort(nx.d):'');
    return `<button class="it" type="button" data-ed="${i}"><span class="gring" style="--c:${DEBTC}"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="16"/><circle cx="20" cy="20" r="16" stroke-dasharray="${CIR}" stroke-dashoffset="${CIR*(1-pr)}"/></svg><b>${t?Math.round(pr*100)+'%':'∞'}</b></span><span><b>${escapeHTML(l.n||'Untitled debt')}</b><small>${sub}</small></span><span class="val">${peso(r.loans[i])}</span><i class="chev"></i></button>`}).join('')
    +'<button class="it add" type="button" id="addDebt">+ Add debt</button>';
}
function splitRows(){
  $('splitIn').innerHTML=[0,1,2].map(i=>`<label class="fld"><span style="--c:${C.acc[i]}">${escapeHTML(splitName(i))}</span><div class="in"><input type="number" inputmode="numeric" min="0" max="100" data-k="pct.${i}" value="${s.pct[i]}"><em>%</em></div></label>`).join('');
}
function breakdown(r){
  const anyGoal=[0,1,2].some(i=>hasSplit(i));
  return [['Net pay',r.net,null,''],['Bills',r.sub,C.bills,'− '],['Debts',r.loan,C.loan,'− '],['Left after bills and debts',r.left,null,'= '],[r.bsv?'Savings (scheduled + savings bills)':'Scheduled savings',r.sched,C.save,'− '],
    [anyGoal?'Extra, split to your goals':'Extra (no goal linked yet, so it stays)',r.extra,null,'']].map(([l,v,c,op])=>`<div class="ln"><span>${c?`<i style="--c:${c}"></i>`:''}${l}</span><b>${op}${peso2(v)}</b></div>`).join('')
    +[0,1,2].map(i=>hasSplit(i)?`<div class="ln"><span><i style="--c:${C.acc[i]}"></i>→ ${escapeHTML(splitName(i))}</span><b>${peso2(r.parts[i])}</b></div>`:'').join('')
    +`<div class="ln big"><span>Stays in main account</span><b>${peso2(r.stay)}</b></div>`;
}
function renderPlan(){
  const r=calc(s.payday);
  segSet($('pdSeg'),'v',s.payday);{const P=pay(),bs=$('pdSeg').querySelectorAll('button');if(bs.length===2){bs[0].textContent=ord(Math.min(P.d1,P.d2));bs[1].textContent=Math.max(P.d1,P.d2)>=31?'End':ord(Math.max(P.d1,P.d2))}}
  $('sumStay').textContent=peso2(r.stay);$('sumStay').classList.toggle('neg',r.stay<0);$('sumBills').textContent=peso(r.sub);$('sumLoan').textContent=peso(r.loan);$('sumSave').textContent=peso(r.sched+r.parts.reduce((a,b)=>a+b,0));
  $('bdInline').innerHTML=breakdown(r);$('bdLines').innerHTML=breakdown(r);
  setStatus($('resStatus'),r,true);
  billRows();$('billsSum').textContent=peso2(r.sub+r.bsv);try{renderPlanDebts(r)}catch(e){console.error(e)}
  debtRows(r);$('debtSum').textContent=peso2(r.loan);
  $('loanNote').textContent=s.loans.length?'Tap a debt to mark a payment. It stops being deducted once all payments are made.':'Add loans and coop deductions here so they come off each payday.';
  const sum=s.pct.reduce((a,b)=>a+num(b),0),bad=!!s.accts.length&&Math.abs(sum-100)>=1e-4;
  $('pctNote').textContent=!s.accts.length?'Add savings goals in Money, then choose which split each one gets.':bad?'The three percentages must add up to 100 (now '+sum+').':'';$('pctNote').classList.toggle('bad',bad);
  $('splitBar').innerHTML=s.pct.map((p,i)=>`<i style="--c:${C.acc[i]};flex:0 0 calc(${Math.max(num(p),0)/Math.max(sum,100)*100}% - 2px);opacity:${hasSplit(i)?1:.3}"></i>`).join('');
}
$('bdOpen').addEventListener('click',()=>openSheet('bdSheet'));

/* ========== WALLET ========== */
function wallet(w){if(w==='pay'){show('bills');return}if(w==='goals')setTimeout(()=>{const g=$('goals');g&&g.scrollIntoView({behavior:'smooth',block:'center'})},80)}
function renderWallet(){
  const r=calc(s.payday),CIR=2*Math.PI*16;
  $('goals').innerHTML=s.accts.map((a,i)=>{const g=num(a.g),b=goalSaved(a),pr=g?Math.min(b/g,1):0,k=r.parts[a.k]||0,need=Math.max(g-b,0),c=C.acc[a.k]||'var(--sub)';
    const fr=goalFrom(a),sub=(g?peso(b)+' of '+peso(g)+(need===0?' · reached':k>0?' · ~'+Math.ceil(need/k)+' paydays':''):'Set a goal amount')+(fr?' · '+fr:'');
    return `<button class="it" type="button" data-eg="${i}"><span class="gring" style="--c:${c}"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="16"/><circle cx="20" cy="20" r="16" stroke-dasharray="${CIR}" stroke-dashoffset="${CIR*(1-pr)}"/></svg><b>${Math.round(pr*100)}%</b></span><span><b>${escapeHTML(a.n||'Untitled goal')}</b><small>${sub}</small></span><span class="val">${a.k>=0&&a.k<=2?num(s.pct[a.k])+'%':'—'}<small>of extra</small></span><i class="chev"></i></button>`}).join('')
    +'<button class="it add" type="button" id="addGoal">+ Add savings goal</button>';
  renderBank();try{renderAlloc();renderTrend()}catch(e){console.error(e)}
  const tot=s.accts.reduce((a,x)=>a+num(x.b),0);
  walletSubSet();
}

function walletSubSet(){const n=(k,x)=>x+' '+k+(x===1?'':'s');
  $('walletSub').textContent=s.bank.length?n('account',s.bank.length)+(hidden?'':' · '+peso(Math.round(bankTotal()))+' total')+(s.accts.length?' · '+n('goal',s.accts.length):''):'Your banks, e-wallets and savings goals.'}
function renderBank(){
  const tot=bankTotal(),usd=s.bank.filter(a=>a.cur==='USD'),miss=usd.length&&!num(s.usd);
  $('aSum').innerHTML=`<div><span>Total</span><b>${hidden?'••••••':peso(Math.round(tot))}</b></div><div><span>Accounts</span><b>${s.bank.length}</b></div><div><span>Updated</span><b>${s.balAt?dShort(T.parse(s.balAt)):'—'}</b></div>`;
  $('bankList').innerHTML=s.bank.map((a,i)=>`<button class="it" type="button" data-ea="${i}"><i class="ic" style="--c:#0066cc">${ICONS.bank}</i><span><b>${escapeHTML(a.n||'Untitled account')}</b><small>${escapeHTML([hasSubs(a)?a.subs.length+' sub-account'+(a.subs.length===1?'':'s'):'',(()=>{const G=s.accts.filter(g=>linksOf(g).some(l=>l.a===a.n)).map(g=>g.n);return G.length?'For '+G.join(', '):''})()||a.role||(hasSubs(a)?'':a.cur==='USD'?'Dollar account':'Peso account')].filter(Boolean).join(' · '))}</small></span><span class="val">${money(a,acctBal(a))}${a.cur==='USD'?'<small>'+(num(s.usd)?'≈ '+peso(bankPHP(a)):'set rate')+'</small>':''}</span><i class="chev"></i></button>`).join('')
    +'<button class="it add" type="button" id="addAcct">+ Add account</button>';
  const u=$('usdRate');if(document.activeElement!==u)u.value=num(s.usd)||'';$('fxBox').hidden=!usd.length;fxNote();
  if(miss)$('aSum').lastElementChild.className='bad';
}
/* live USD→PHP rate: fetched automatically when you have a dollar account; typing your own rate pauses it */
let fxBusy=false,fxErr=false;
function fxNote(){const n=$('fxNote');if(!n)return;const at=s.usdAt?new Date(s.usdAt):null;
  const when=at?at.toLocaleString('en-GB',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'}):'';
  n.textContent=fxBusy?'Getting the latest rate…':s.usdAuto===false?'Your own rate. Tap Refresh to use the live rate again.':fxErr&&!num(s.usd)?'Could not get the rate automatically. Tap “Look up rate”, copy the number, then tap Paste.':at?'Live rate, updated '+when+(fxErr?' (offline, showing last rate)':''):'Tap Refresh to get the live rate.'}
async function fxGet(){const tries=[['https://open.er-api.com/v6/latest/USD',j=>j&&j.rates&&j.rates.PHP],
  ['https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json',j=>j&&j.usd&&j.usd.php],
  ['https://latest.currency-api.pages.dev/v1/currencies/usd.json',j=>j&&j.usd&&j.usd.php]];
  for(const [u,pick] of tries){try{const ctl=new AbortController(),t=setTimeout(()=>ctl.abort(),8000);const r=await fetch(u,{cache:'no-store',signal:ctl.signal});clearTimeout(t);if(!r.ok)continue;const v=parseFloat(pick(await r.json()));if(v>0)return v}catch(e){}}
  /* opened from the Files app, the browser may block normal requests; a script tag still loads, so try that way (JSONP) */
  for(const [u,pick] of tries.slice(0,2)){try{const j=await jsonp('https://api.allorigins.win/get?url='+encodeURIComponent(u)+'&callback=');const v=parseFloat(pick(JSON.parse(j.contents)));if(v>0)return v}catch(e){}}
  return null}
function jsonp(url,ms){return new Promise((res,rej)=>{const cb='__fx'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),sc=document.createElement('script');let done=false;
  const end=()=>{done=true;try{delete window[cb]}catch(e){window[cb]=undefined}sc.remove();clearTimeout(t)};
  const t=setTimeout(()=>{if(!done){end();rej(new Error('timeout'))}},ms||9000);
  window[cb]=d=>{if(done)return;end();res(d)};sc.onerror=()=>{if(!done){end();rej(new Error('load'))}};sc.src=url+cb;document.head.appendChild(sc)})}
async function fxUpdate(force){if(fxBusy)return;if(!s.bank.some(a=>a.cur==='USD'))return;if(!force&&s.usdAuto===false)return;
  if(!force&&s.usdAt&&Date.now()-new Date(s.usdAt).getTime()<6*3600e3)return;
  fxBusy=true;fxNote();const v=await fxGet();fxBusy=false;
  if(v){fxErr=false;s.usd=r2(v);s.usdAt=new Date().toISOString();s.usdAuto=true;save();setEye();if($('usdRate'))$('usdRate').value=s.usd;if(document.querySelector('.pg.on[data-pg=wallet]'))renderBank();if(force)toast('Rate updated: $1 = ₱'+s.usd)}
  else{fxErr=true;if(force)toast('Could not get the rate. Check your internet.')}
  fxNote()}
$('fxLook').addEventListener('click',()=>{window.open('https://www.google.com/search?q=1+USD+to+PHP','_blank')});
$('usdRate').addEventListener('input',e=>{s.usd=num(e.target.value);s.usdAuto=false;save();setEye();renderBank()});
$('fxRefresh').addEventListener('click',e=>{e.preventDefault();e.stopPropagation();fxUpdate(true)},true);
addEventListener('online',()=>fxUpdate());document.addEventListener('visibilitychange',()=>{if(!document.hidden)fxUpdate()});

/* ========== EDIT SHEET (bills, goals, debts, accounts) ========== */
const LISTS={bill:()=>s.bills,goal:()=>s.accts,debt:()=>s.loans,acct:()=>s.bank};
const NAMES={bill:'bill',goal:'goal',debt:'debt',acct:'account'};
let ed=null;
function editBill(i,isNew){
  ed={type:'bill',i,isNew};const b=s.bills[i];
  $('editTitle').textContent=isNew?'New bill':'Edit bill';
  $('editBody').innerHTML=`<label class="fld"><span>Name</span><div class="in"><input data-eb-f="n" value="${escapeHTML(b.n)}" placeholder="e.g. Rent" enterkeyhint="next"></div></label>
    <label class="fld"><span>Amount</span><div class="in"><i>₱</i><input type="text" inputmode="decimal" autocomplete="off" min="0" step="0.01" data-eb-f="a" value="${b.a||''}" placeholder="0"></div></label>
    <p class="cap">When you pay it</p><div class="chips" id="whenChips">${WHEN.filter(w=>!(pay().t==='monthly'&&w==='30th only')).map(w=>`<button type="button" data-when="${w}" class="${w===b.w||(pay().t==='monthly'&&w==='15th only'&&b.w==='30th only')?'on':''}">${escapeHTML(wLabel(w))}</button>`).join('')}</div>
    <p class="note" id="whenHint"></p>
    <p class="cap">What kind is it</p><div class="chips" id="bKind"><button type="button" data-bk="0" class="${isSave(b)?'':'on'}">Cost</button><button type="button" data-bk="1" class="${isSave(b)?'on':''}">Savings</button></div>
    <p class="note">Savings = money you move into your own account (CIMB buckets, emergency fund, bills reserve). It shows as Savings, not Bills.</p>
    <label class="fld" style="margin-top:12px"><span>Starts on (optional)</span><div class="in"><input type="date" data-eb-f="from" data-opt value="${escapeHTML(b.from||'')}"><button type="button" class="dclr" aria-label="Clear start date"${b.from?'':' hidden'}>Clear</button></div></label>
    <p class="note">Leave empty if it already applies. Paydays before this date skip it.</p>
    <div class="calc"><span>${pay().t==='semi'?'This cutoff ('+cutName(s.payday)+')':'Each payday'}</span><b id="billNow"></b></div>
    ${!isNew?mvHTML(s.bills.length,i,'[data-eb]','editBill'):''}
    <button class="del" type="button" id="edDel">${isNew?'Cancel':'Delete bill'}</button>`;
  updBillSheet();openSheet('editSheet');
}
function updBillSheet(){const b=s.bills[ed.i];$('whenHint').textContent=wHint(b.w);$('billNow').textContent=peso2(amountFor(b,s.payday))}
function editGoal(i,isNew){
  ed={type:'goal',i,isNew};const a=s.accts[i];
  $('editTitle').textContent=isNew?'New savings goal':'Edit goal';
  $('editBody').innerHTML=`<label class="fld"><span>Name</span><div class="in"><input data-eg-f="n" value="${escapeHTML(a.n)}" placeholder="e.g. Emergency fund" enterkeyhint="next"></div></label>
    <div class="g2" style="margin-top:12px"><label class="fld"><span id="gSavedL">${linksOf(a).length?'Saved so far · from accounts':'Saved so far'}</span><div class="in"><i>₱</i><input type="text" inputmode="decimal" autocomplete="off" min="0" step="0.01" data-eg-f="b" id="gSaved" value="${linksOf(a).length?r2(goalSaved(a)):(a.b||'')}" placeholder="0" ${linksOf(a).length?'readonly':''}></div></label>
    <label class="fld"><span>Goal</span><div class="in"><i>₱</i><input type="text" inputmode="decimal" autocomplete="off" min="0" step="0.01" data-eg-f="g" value="${a.g||''}" placeholder="0"></div></label></div>
    <p class="cap">Gets from the extra each payday</p><div class="chips" id="kChips">${[0,1,2].map(k=>`<button type="button" data-kk="${k}" class="${a.k===k?'on':''}">Split ${k+1} · ${num(s.pct[k])}%</button>`).join('')}<button type="button" data-kk="-1" class="${a.k<0||a.k>2?'on':''}">None</button></div>
    <p class="note">Change the percentages in Plan › Split.</p>
    ${s.bank.length?gLinksHTML(a):''}
    ${!isNew?mvHTML(s.accts.length,i,'[data-eg]','editGoal'):''}
    <button class="del" type="button" id="edDel">${isNew?'Cancel':'Delete goal'}</button>`;
  openSheet('editSheet');
}
function editDebt(i,isNew){
  ed={type:'debt',i,isNew};const l=s.loans[i];
  $('editTitle').textContent=isNew?'New debt':'Edit debt';
  $('editBody').innerHTML=`<label class="fld"><span>Name</span><div class="in"><input data-ed-f="n" value="${escapeHTML(l.n)}" placeholder="e.g. Coop loan" enterkeyhint="next"></div></label>
    <label class="fld" style="margin-top:12px"><span>Amount deducted</span><div class="in"><i>₱</i><input type="text" inputmode="decimal" autocomplete="off" min="0" step="0.01" data-ed-f="a" value="${l.a||''}" placeholder="0"></div></label>
    <p class="cap">When it is deducted</p><div class="chips" id="dWhen">${DWHEN.filter(w=>!(pay().t==='monthly'&&w==='30th only')).map(w=>`<button type="button" data-dw="${w}" class="${w===l.w||(pay().t==='monthly'&&w==='15th only'&&l.w==='30th only')?'on':''}">${escapeHTML(wLabel(w))}</button>`).join('')}</div>
    <p class="note" id="dHint"></p>
    <div class="g2" style="margin-top:12px"><label class="fld"><span>Total payments</span><div class="in"><input type="number" inputmode="numeric" min="0" step="1" data-ed-f="total" value="${l.total||''}" placeholder="No end"></div></label>
    <label class="fld"><span>Paid so far</span><div class="in"><input type="number" inputmode="numeric" min="0" step="1" data-ed-f="paid" value="${l.paid||''}" placeholder="0"></div></label></div>
    <div class="bar" style="--c:${DEBTC};margin-top:12px"><i id="dBar"></i></div>
    <p class="note" id="dNote"></p>
    <div class="g2" style="margin-top:4px"><button class="btn ghost" type="button" id="dMinus">− Undo one</button><button class="btn" type="button" id="dPlus">+ Mark one paid</button></div>
    ${!isNew&&num(l.total)&&debtLeft(l)>0?xpHTML(l):''}
    ${!isNew?mvHTML(s.loans.length,i,'[data-ed]','editDebt'):''}
    <button class="del" type="button" id="edDel">${isNew?'Cancel':'Delete debt'}</button>`;
  updDebtSheet();openSheet('editSheet');
}
function updDebtSheet(){const l=s.loans[ed.i],t=num(l.total),pd=num(l.paid),left=debtLeft(l);
  $('dHint').textContent=wHint(l.w);$('dBar').style.width=(t?Math.min(pd/t,1)*100:0)+'%';
  $('dNote').textContent=!t?'No end set. Enter the total number of payments to see how many are left.':left?pd+' of '+t+' paid · '+left+' left · '+peso2(Math.max(left*num(l.a)-num(l.cr),0))+' to go':'Paid off. It is no longer deducted from your pay.';
  $('dPlus').disabled=t>0&&!left;$('dMinus').disabled=!pd;
  const p=$('editBody').querySelector('[data-ed-f=paid]');if(p&&document.activeElement!==p)p.value=pd||'';
  const tr=trFor(l.n);if(p)p.readOnly=!!tr;if(tr)$('dNote').textContent+=' · Synced with the '+tr.name+' due-date tracker'}
/* balance history: one line each time a balance is saved, a deposit or a withdrawal */
function recBal(a,note,d,amt){d=d||iso(new Date());a.hist=Array.isArray(a.hist)?a.hist:[];const b=r2(acctBal(a)),last=a.hist[a.hist.length-1];
  if(!a.hist.length)note='Starting balance';
  /* still setting the account up today: keep one starting line instead of a row per typed sub-account */
  if(note==='Updated'&&a.hist.length===1&&last.note==='Starting balance'&&last.d===d){last.bal=b;return}
  if(note==='Updated'&&last&&last.d===d&&last.note==='Updated'){last.bal=b;return}
  if(note!=='Starting balance'&&last&&last.bal===b&&amt==null)return;
  const e={d,bal:b,note};if(amt!=null)e.amt=r2(amt);a.hist.push(e)}
function histRows(a,all){const H=(a.hist||[]).map((e,k)=>({...e,k})).sort((x,y)=>String(x.d).localeCompare(String(y.d))||x.k-y.k);
  H.forEach((e,j)=>{e.ch=e.amt!=null?e.amt:e.was!=null?r2(e.bal-e.was):j?r2(e.bal-H[j-1].bal):null});
  /* the starting balance is only the point changes are measured from; it is not shown as history */
  const R=H.reverse().filter(e=>e.note!=='Starting balance'),show=all?R:R.slice(0,8);
  if(!R.length)return '<p class="none">No changes yet. Deposits, withdrawals and balance updates will show here.</p>';
  const sgn=v=>v>0?'+'+money(a,v):v<0?'−'+money(a,-v):money(a,0);
  const openK=ed&&ed.type==='acct'?ed.hedit:null;
  return show.map(e=>`<div class="it ent hrow${openK===e.k?' open':''}" data-hrow="${e.k}"><span><b>${fmtDay(e.d)}</b><small>${escapeHTML(e.note||'')}${e.was!=null&&e.note==='Updated'?' · was '+money(a,e.was):''}</small>${e.was!=null&&e.note==='Updated'&&e.k===a.hist.length-1&&(e.wasB!=null||e.wasS)?`<button type="button" class="hrest" data-hrest="${e.k}">Restore ${money(a,e.was)}</button>`:''}${e.why&&openK!==e.k?`<small class="why">For: ${escapeHTML(e.why)}</small>`:openK!==e.k?'<small class="why add">+ Add what it was for</small>':''}${openK===e.k?`<input class="hwhy" data-hwhy="${e.k}" value="${escapeHTML(e.why||'')}" placeholder="e.g. Groceries, rent, sent to Maya" autocomplete="off" enterkeyhint="done">`:''}</span><span class="val">${money(a,e.bal)}${e.ch!=null&&e.ch!==0?`<small class="${e.ch>0?'up':'dn'}">${sgn(e.ch)}</small>`:''}</span><button type="button" class="x" data-hx="${e.k}" aria-label="Remove history line">${ICONS.x}</button></div>`).join('')
    +(!all&&R.length>8?`<button class="it add" type="button" id="aHistAll">Show all ${R.length}</button>`:'')}
function editAcct(i,isNew,histAll){
  const same=ed&&ed.type==='acct'&&ed.i===i;ed={type:'acct',i,isNew,msub:same?ed.msub||0:0,mvd:same?ed.mvd:''};const a=s.bank[i],sy=a.cur==='USD'?'$':'₱',subs=hasSubs(a);if(subs&&ed.msub>=a.subs.length)ed.msub=0;
  const hist=(a.hist||[]).length;
  $('editTitle').textContent=isNew?'New account':'Edit account';
  $('editBody').innerHTML=`<label class="fld"><span>Name</span><div class="in"><input data-ea-f="n" value="${escapeHTML(a.n)}" placeholder="e.g. CIMB" autocomplete="off"></div></label>
    ${subs?`<div class="calc"><span>Total of sub-accounts</span><b id="aTot">${money(a,acctBal(a))}</b></div>`
      :`<label class="fld" style="margin-top:12px"><span>Balance now (from your bank app)</span><div class="in"><i class="aSym">${sy}</i><input type="text" inputmode="decimal" autocomplete="off" data-ea-f="bal" value="${a.bal||''}" placeholder="0.00"></div></label>`}
    <p class="cap">Deposit or withdraw</p>
    ${subs?`<div class="chips sm" id="aMvSub">${a.subs.map((u,j)=>`<button type="button" data-msub="${j}" class="${ed.msub===j?'on':''}">${escapeHTML(u.n||'Sub '+(j+1))}</button>`).join('')}</div>`:''}
    <div class="g2"><label class="fld"><span>Amount</span><div class="in"><i class="aSym">${sy}</i><input type="text" inputmode="decimal" autocomplete="off" id="aMv" placeholder="0.00"></div></label>
    <label class="fld"><span>Date</span><div class="in"><input type="date" id="aMvD" value="${ed.mvd||iso(new Date())}"></div></label></div>
    <p class="cap" style="margin-top:10px">If withdrawing, move it to (optional)</p><div class="chips sm" id="aMvTo"><button type="button" data-mto="" class="on">Spent / cash</button>${s.bank.flatMap((b,bi)=>bi===i?[]:hasSubs(b)?b.subs.map(u=>`<button type="button" data-mto="${escapeHTML(b.n)}" data-msu="${escapeHTML(u.n||'')}">${escapeHTML(refLabel(refOf(b.n,u.n)))}</button>`):[`<button type="button" data-mto="${escapeHTML(b.n)}">${escapeHTML(refLabel(refOf(b.n,null)))}</button>`]).join('')}</div>
    <label class="fld" style="margin-top:10px"><span>What for (optional)</span><div class="in"><input id="aMvWhy" placeholder="e.g. Groceries, rent, sent to Maya" autocomplete="off" enterkeyhint="done"></div></label>
    <div class="g2" style="margin-top:10px"><button class="btn ghost" type="button" id="aWd">− Withdraw</button><button class="btn" type="button" id="aDep">+ Deposit</button></div>
    <p class="note">Adds to or takes from the balance and saves it in the history below.</p>
    <p class="cap">Currency</p><div class="chips" id="aCur">${['PHP','USD'].map(c=>`<button type="button" data-cur="${c}" class="${(a.cur||'PHP')===c?'on':''}">${c}</button>`).join('')}</div>
    <p class="cap">Sub-accounts${subs?' · '+a.subs.length:''}</p>
    <div id="aSubs">${subs?a.subs.map((u,j)=>`<div class="subrow"><div class="in"><input data-sub-n="${j}" value="${escapeHTML(u.n||'')}" placeholder="Name" autocomplete="off"></div><div class="in"><i class="aSym">${sy}</i><input type="text" inputmode="decimal" autocomplete="off" data-sub-b="${j}" value="${u.bal||''}" placeholder="0.00"></div><button type="button" class="x" data-sub-x="${j}" aria-label="Remove sub-account">${ICONS.x}</button></div>`).join(''):''}</div>
    <button class="btn ghost" type="button" id="aSubAdd">+ Add sub-account</button>
    <p class="note">${subs?'The balance is the total of these sub-accounts.':'For one bank app with several accounts inside, like CIMB. Your current balance moves to the first sub-account.'}</p>
    <label class="fld" style="margin-top:12px"><span>What it is for (optional)</span><div class="in"><input data-ea-f="role" value="${escapeHTML(a.role||'')}" placeholder="e.g. Emergency fund" autocomplete="off"></div></label>
    <p class="cap">Balance history</p>
    <div class="list" id="aHist">${histRows(a,histAll)}</div>
    ${!isNew?mvHTML(s.bank.length,i,'[data-ea]','editAcct'):''}
    <button class="del" type="button" id="edDel">${isNew?'Cancel':'Delete account'}</button>`;
  if(!$('editSheet').classList.contains('on'))openSheet('editSheet');
}
function reAcct(all){const sh=$('editSheet').querySelector('.sh'),y=sh.scrollTop;editAcct(ed.i,ed.isNew,all);sh.scrollTop=y}
/* a typed balance is saved to history when you leave the box */
/* remember the account as it was before a balance box is touched, so a typed or cleared amount can be undone */
$('editBody').addEventListener('focusin',e=>{if(!ed||ed.type!=='acct')return;const el=e.target;if((el.dataset.eaF==='bal'||el.dataset.subB!==undefined)&&el.dataset.was==null){const a=s.bank[ed.i];ed.snap={i:ed.i,bal:a.bal,subs:JSON.parse(JSON.stringify(a.subs||null)),hist:JSON.parse(JSON.stringify(a.hist||[])),balAt:s.balAt}}});
function balRestore(sn){const a=s.bank[sn.i];if(!a)return;a.bal=sn.bal;if(sn.subs)a.subs=sn.subs;a.hist=sn.hist;s.balAt=sn.balAt;save();if(ed&&ed.type==='acct'&&ed.i===sn.i)reAcct();else render();if(ed&&ed.type==='acct')try{render()}catch(_){}}
$('editBody').addEventListener('change',e=>{if(!ed||ed.type!=='acct')return;const el=e.target,isSub=el.dataset.subB!==undefined;if(!(el.dataset.eaF==='bal'||isSub))return;
  const a=s.bank[ed.i],sn=ed.snap&&ed.snap.i===ed.i?ed.snap:null;ed.snap=null;
  const prev=sn?(isSub?((sn.subs||[])[+el.dataset.subB]||{}).bal:sn.bal):null,lbl=isSub?(a.subs[+el.dataset.subB]||{}).n||'Sub-account':a.n;
  /* an emptied box is not a zero: put the old amount back. Type 0 to really clear it */
  if(el.value.trim()===''&&sn&&num(prev)){balRestore(sn);toast('Kept '+money(a,prev)+' for '+lbl+'. Type 0 to clear it.');return}
  if(sn&&r2(num(prev))===r2(num(el.value)))return;
  recBal(a,'Updated');const L=a.hist[a.hist.length-1];if(L&&L.note==='Updated'&&sn&&L.was==null){L.wasB=num(sn.bal);if(sn.subs)L.wasS=sn.subs.map(u=>num(u.bal))}if(L&&L.note==='Updated'&&sn&&L.was==null)L.was=r2(sn.hist.length?sn.hist[sn.hist.length-1].bal:acctBal({...a,bal:sn.bal,subs:sn.subs}));
  save();const hb=$('aHist');if(hb)hb.innerHTML=histRows(a);
  if(sn)toast(lbl+': '+money(a,num(prev))+' → '+money(a,num(el.value)),{label:'Undo',fn:()=>{balRestore(sn);toast('Back to '+money(a,num(prev)))}})});
$('editBody').addEventListener('input',e=>{const el=e.target;if(!ed)return;
  if(el.dataset.edF){const f=el.dataset.edF;s.loans[ed.i][f]=f==='n'?el.value:num(el.value);{const tr=f!=='n'&&trFor(s.loans[ed.i].n);if(tr){if(f==='a')tr.amount=num(el.value);if(f==='total')tr.periods=num(el.value)||null;persist(TKEY,ts)}}updDebtSheet();changed();return}
  if(el.dataset.hwhy!==undefined){const a=s.bank[ed.i],e2=a.hist&&a.hist[+el.dataset.hwhy];if(e2){e2.why=el.value.trim();save()}return}
  if(el.dataset.subN!==undefined||el.dataset.subB!==undefined){const a=s.bank[ed.i],j=+(el.dataset.subN??el.dataset.subB);if(!a.subs[j])return;
    if(el.dataset.subN!==undefined){a.subs[j].n=el.value;const ch=$('editBody').querySelector('[data-msub="'+j+'"]');if(ch)ch.textContent=el.value||'Sub '+(j+1)}else{a.subs[j].bal=num(el.value);s.balAt=iso(new Date());const t=$('aTot');if(t)t.textContent=money(a,acctBal(a))}changed();return}
  if(el.dataset.eaF){const f=el.dataset.eaF;s.bank[ed.i][f]=f==='bal'?num(el.value):el.value;if(f==='bal')s.balAt=iso(new Date());changed();return}
  if(el.dataset.ebF){const f=el.dataset.ebF;s.bills[ed.i][f]=f==='a'?num(el.value):el.value;updBillSheet();changed()}
  else if(el.dataset.egF){const f=el.dataset.egF;s.accts[ed.i][f]=f==='n'?el.value:num(el.value);changed()}});
$('editBody').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.classList.contains('hwhy')){e.preventDefault();ed.hedit=null;$('aHist').innerHTML=histRows(s.bank[ed.i],true);toast('Saved');return}
  if(e.key==='Enter'&&e.target.tagName==='INPUT'){e.preventDefault();const ins=[...$('editBody').querySelectorAll('input')],i=ins.indexOf(e.target);if(ins[i+1])ins[i+1].focus();else e.target.blur()}});
$('editBody').addEventListener('click',e=>{if(!ed)return;const w=e.target.closest('[data-when]'),k=e.target.closest('[data-kk]');
  const dw=e.target.closest('[data-dw]'),cur=e.target.closest('[data-cur]');
  const ga=e.target.closest('[data-ga]');if(ga&&ed.type==='goal'){const g=s.accts[ed.i];g.acct=ga.dataset.ga||null;g.sub=ga.dataset.gs||null;$('gAcct').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===ga));changed();return}
  if(dw){s.loans[ed.i].w=dw.dataset.dw;$('dWhen').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===dw));updDebtSheet();changed()}
  else if(cur){s.bank[ed.i].cur=cur.dataset.cur;$('aCur').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===cur));if(cur.dataset.cur==='USD'&&s.usdAuto!==false&&!num(s.usd))setTimeout(()=>fxUpdate(true),0);$('editBody').querySelectorAll('.aSym').forEach(x=>x.textContent=cur.dataset.cur==='USD'?'$':'₱');const t=$('aTot');if(t)t.textContent=money(s.bank[ed.i],acctBal(s.bank[ed.i]));changed()}
  else if(e.target.closest('[data-msub]')){ed.msub=+e.target.closest('[data-msub]').dataset.msub;$('aMvSub').querySelectorAll('button').forEach(b=>b.classList.toggle('on',+b.dataset.msub===ed.msub))}
  else if(e.target.closest('#aDep')||e.target.closest('#aWd')){const a=s.bank[ed.i],v=num($('aMv').value),d=$('aMvD').value||iso(new Date()),dep=!!e.target.closest('#aDep');
    if(!(v>0)){toast('Enter the amount first');return}if(!T.parse(d)){toast('Pick a date');return}ed.mvd=d;
    const me={i:ed.i,sj:hasSubs(a)?ed.msub:null},why=(($('aMvWhy')||{}).value||'').trim(),to=!dep&&ed.mvTo?refOf(ed.mvTo.a,ed.mvTo.sub):null;
    let mvId;if(dep)mvId=moveMoney({to:me,amt:v,d,why:why||'Deposit',t:'Income'});
    else mvId=moveMoney({from:me,to,amt:v,d,why:why||(to?'Moved to '+refLabel(to):'Withdrawal'),t:to?'Savings':'Living cost'});
    ed.mvTo=null;changed();reAcct();toast(dep?'Deposited '+money(a,v)+' · now '+money(a,acctBal(a))+' · logged in Payday':to?'Moved '+money(a,v)+' to '+refLabel(to)+' · logged in Payday':'Withdrew '+money(a,v)+' · logged in Payday',mvId?{label:'Undo',fn:()=>{undoMove(mvId);changed();if(ed&&ed.type==='acct')editAcct(ed.i,false);toast('Undone · balance restored')}}:null)}
  else if(e.target.closest('[data-mto]')){const b2=e.target.closest('[data-mto]'),v2=b2.dataset.mto;ed.mvTo=v2?{a:v2,sub:b2.dataset.msu||null}:null;$('aMvTo').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b2))}
  else if(e.target.closest('#aHistAll'))reAcct(true)
  else if(e.target.closest('[data-hrest]')){const a=s.bank[ed.i],k=+e.target.closest('[data-hrest]').dataset.hrest,L=a.hist[k];if(!L)return;
    const sn={i:ed.i,bal:a.bal,subs:JSON.parse(JSON.stringify(a.subs||null)),hist:JSON.parse(JSON.stringify(a.hist)),balAt:s.balAt};
    if(a.subs&&L.wasS&&L.wasS.length===a.subs.length)a.subs.forEach((u,j)=>u.bal=L.wasS[j]);else if(L.wasB!=null&&!a.subs)a.bal=L.wasB;else{toast('Sub-accounts changed since then. Type the amounts again.');return}
    a.hist.splice(k,1);save();reAcct();try{render()}catch(_){}
    toast('Restored '+money(a,L.was),{label:'Undo',fn:()=>{balRestore(sn);toast('Back to '+money(a,acctBal(a)))}})}
  else if(e.target.closest('[data-hrow]')&&!e.target.closest('[data-hx]')&&!e.target.closest('.hwhy')){const k=+e.target.closest('[data-hrow]').dataset.hrow;ed.hedit=ed.hedit===k?null:k;const hb=$('aHist');hb.innerHTML=histRows(s.bank[ed.i],true);const inp=hb.querySelector('.hwhy');if(inp)inp.focus()}
  else if(e.target.closest('[data-hx]')){const a=s.bank[ed.i],k=+e.target.closest('[data-hx]').dataset.hx,ln=a.hist[k];
    if(ln&&ln.mv)ask('Undo this?','The balance goes back, and any linked account and payday entry are undone too.','Undo').then(ok=>{if(!ok)return;undoMove(ln.mv);changed();reAcct();toast('Undone')});
    else ask('Remove this history line?','Your current balance stays the same.','Remove').then(ok=>{if(!ok)return;a.hist.splice(k,1);save();reAcct()})}
  else if(e.target.closest('#aSubAdd')){const a=s.bank[ed.i];if(!hasSubs(a)){a.subs=[];a.subs.push({n:'',bal:num(a.bal)})}else a.subs.push({n:'',bal:0});a.bal=0;changed();reAcct()}
  else if(e.target.closest('[data-sub-x]')){const a=s.bank[ed.i],j=+e.target.closest('[data-sub-x]').dataset.subX,u=a.subs[j];
    const go=()=>{a.subs.splice(j,1);if(!a.subs.length){delete a.subs}changed();reAcct()};
    if(!u.n&&!num(u.bal))go();else ask('Remove '+(u.n||'this sub-account')+'?','Its balance will be taken out of the total.','Remove').then(ok=>{if(ok)go()})}
  else if(e.target.closest('#dPlus')||e.target.closest('#dMinus')){const l=s.loans[ed.i],up=!!e.target.closest('#dPlus');if(trMark(l,up)){loanSync();updDebtSheet();changed();return}l.paid=Math.max(0,num(l.paid)+(up?1:-1));if(num(l.total))l.paid=Math.min(l.paid,num(l.total));updDebtSheet();changed();if(up)toast(debtLeft(l)===0?'Paid off. Nice work!':'Marked one payment')}
  else if(w){s.bills[ed.i].w=w.dataset.when;$('whenChips').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===w));updBillSheet();changed()}
  else if(k){const v=parseInt(k.dataset.kk,10);s.accts[ed.i].k=v;$('kChips').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===k));splitRows();changed()}
  else if(e.target.closest('#edDel')){const isNew=ed.isNew,t=ed.type,list=LISTS[t](),n=list[ed.i].n,nm=NAMES[t];
    const go=()=>{list.splice(ed.i,1);ed=null;splitRows();changed();closeSheet(true);if(!isNew)toast('Deleted '+(n||nm))};
    const sub={bill:'It will be removed from your plan.',goal:'Its saved balance will be removed.',debt:'It will stop being deducted in your plan.',acct:'Its balance will be removed from your total.'}[t];
    if(isNew)go();else ask('Delete '+(n||'this '+nm)+'?',sub).then(ok=>{if(ok)go()})}});
function endEdit(){if(!ed)return;const t=ed.type,list=LISTS[t](),it=list[ed.i];
  const empty=it&&!it.n&&!(it.subs&&it.subs.length)&&!num(it.a)&&!num(it.g)&&!num(it.b)&&!num(it.bal)&&!num(it.total);
  if(ed.isNew&&empty){list.splice(ed.i,1);changed()}
  else if(it&&!it.n){it.n='Untitled '+NAMES[t];changed()}
  ed=null;splitRows();render()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-eb],[data-eg],[data-ed],[data-ea],#addBill,#addGoal,#addDebt,#addAcct');if(!b||b.closest('#editBody'))return;
  if(b.id==='addBill')addBill();else if(b.id==='addGoal')addGoal();else if(b.id==='addDebt')addDebt();else if(b.id==='addAcct')addAcct();
  else if(b.dataset.eb!==undefined)editBill(+b.dataset.eb);else if(b.dataset.eg!==undefined)editGoal(+b.dataset.eg);else if(b.dataset.ed!==undefined)editDebt(+b.dataset.ed);else editAcct(+b.dataset.ea)});
function addDebt(){s.loans.push({n:'',a:0,w:'Every payday',total:0,paid:0});save();editDebt(s.loans.length-1,true)}
function addAcct(){s.bank.push({n:'',role:'',cur:'PHP',bal:0});save();editAcct(s.bank.length-1,true)}
function addBill(){s.bills.push({n:'',a:0,w:'Every payday'});save();editBill(s.bills.length-1,true)}
function addGoal(){const used=new Set(s.accts.map(a=>a.k));s.accts.push({n:'',b:0,g:0,k:[0,1,2].find(k=>!used.has(k))??-1});save();editGoal(s.accts.length-1,true)}

/* ========== PLAN INPUTS ========== */
function changed(){save();render()}
document.addEventListener('input',e=>{const el=e.target;if(el.dataset.k&&el.closest('[data-yp=plan]')){if(el.dataset.k==='net')syncNet(el.value);else setv(el.dataset.k,(el.type==='number'||el.inputMode==='decimal')?num(el.value):el.value);changed()}});
/* Enter on a phone keyboard closes it instead of doing nothing */
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('[data-pg] input'))e.target.blur()});

/* ========== ADD NEW ========== */
$('addNew').addEventListener('click',()=>openSheet('addSheet'));
document.addEventListener('click',e=>{const a=e.target.closest('[data-add]');if(!a)return;const k=a.dataset.add;closeSheet(true);
  if(k==='bill'){show('plan');planTab('bills');setTimeout(addBill,60)}
  else if(k==='goal'){show('wallet');wallet('goals');setTimeout(addGoal,60)}
  else if(k==='tracker'){show('bills');setTimeout(()=>tEdit(null),60)}
  else if(k==='debt'){show('bills');setTimeout(addDebt,60)}
  else if(k==='acct'){show('wallet');wallet('accts');setTimeout(addAcct,60)}
  else if(k==='payday'){show('payday');pyPane('check')}});

/* ========== PAYMENT TRACKERS (native; same saved format as the old tracker) ========== */
const TKEY='dc_budget_payments_v2';
const SYM={PHP:'₱',USD:'$',EUR:'€',GBP:'£',INR:'₹'};
let ts=store(TKEY,null);if(!ts||!Array.isArray(ts.trackers))ts={version:1,currency:'PHP',trackers:[]};
function tnorm(t){t.payments=t.payments||{};t.paid=t.paid||{};t.type=t.type||'fixed';t.frequency=t.frequency||'monthly';t.category=t.category||'Other';t.periods=t.periods?Number(t.periods):null;t.amount=Number(t.amount)||0;t.targetTotal=Number(t.targetTotal)||0;t.customPerMonth=Number(t.customPerMonth)||1;t.day1=Number(t.day1)||15;t.day2=Number(t.day2)||30;t.method=t.method||'';t.bank=t.bank||'';t.notes=t.notes||'';return t}
ts.trackers.forEach(tnorm);
function tsave(){persist(TKEY,ts);renderUpcoming();if(document.querySelector('.pg.on[data-pg=bills]'))renderBills()}
const sym=()=>SYM[ts.currency]||'₱';
const tm=(n,dec)=>sym()+(Number(n)||0).toLocaleString('en-PH',{minimumFractionDigits:dec?2:0,maximumFractionDigits:2});
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const dShort=d=>d.toLocaleDateString('en-GB',{day:'2-digit',month:'short'});
const dLong=d=>d.toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'});
const CATS=['Loan','Cooperative','Auto Debit','Savings','Bill','Other'];
const CATC={Loan:'var(--yellow)',Cooperative:'var(--green)',Bill:'var(--pink)','Auto Debit':'#0066cc',Savings:'var(--green)',Other:'var(--white)'};
const FREQ=[['monthly','Monthly'],['twice','Twice a month'],['biweekly','Every 2 weeks'],['weekly','Weekly']];
const FREQL={monthly:'Monthly',twice:'Twice a month',biweekly:'Every 2 weeks',weekly:'Weekly',custom:'Custom'};
const PER={monthly:'/month',twice:'/cutoff',weekly:'/week',biweekly:'/2 wks',custom:''};
const METHODS=['Bank Transfer','Bank Auto Debit','GCash','Maya','Cash','Other'];
const T={
  parse(x){if(!x)return null;const p=String(x).split('-');if(p.length!==3)return null;const d=new Date(+p[0],+p[1]-1,+p[2]);return isNaN(d)?null:d},
  addD(x,n){const d=T.parse(x);if(!d)return null;d.setDate(d.getDate()+n);return d},
  date(t,i){const st=T.parse(t.start);if(!st)return null;
    if(t.frequency==='weekly')return T.addD(t.start,i*7);
    if(t.frequency==='biweekly')return T.addD(t.start,i*14);
    if(t.frequency==='monthly'){const m=st.getMonth()+i,last=new Date(st.getFullYear(),m+1,0).getDate();return new Date(st.getFullYear(),m,Math.min(st.getDate(),last))}
    if(t.frequency==='twice'){const d1=Math.max(1,Math.min(31,Number(t.day1)||15)),d2=Math.max(1,Math.min(31,Number(t.day2)||30));let y=st.getFullYear(),m=st.getMonth();
      const pd=(day,o)=>{const last=new Date(y,m+o+1,0).getDate();return new Date(y,m+o,Math.min(day,last))};
      const fc=[{date:pd(d1,0),slot:0},{date:pd(d2,0),slot:1}].sort((a,b)=>a.date-b.date||a.slot-b.slot);let first=fc.findIndex(x=>x.date>=st);if(first<0){first=0;m++}
      const n=i+first,mo=Math.floor(n/2),ch=fc[n%2],last=new Date(y,m+mo+1,0).getDate();return new Date(y,m+mo,Math.min(ch.slot===0?d1:d2,last))}
    if(t.frequency==='custom'){const ppm=Math.max(1,Number(t.customPerMonth)||1),mi=Math.floor(i/ppm),sl=i%ppm;let day=Math.floor((sl+1)*(28/ppm));day=Math.max(1,Math.min(28,day));return new Date(st.getFullYear(),st.getMonth()+mi,day)}
    return T.addD(t.start,i)},
  key(i,d){return i+':'+iso(d)},
  list(t){const out=[];const lim=new Date();lim.setMonth(lim.getMonth()+12);const max=t.periods?Number(t.periods):600;
    for(let i=0;i<max;i++){const d=T.date(t,i);if(!d)break;if(!t.periods&&d>lim)break;out.push({i,d,key:T.key(i,d)})}return out},
  ents(t,k){return Array.isArray(t.payments[k])?t.payments[k]:[]},
  got(t,k){return T.ents(t,k).reduce((a,e)=>a+(Number(e.amount)||0),0)},
  req(t){return t.type==='fixed'?Number(t.amount)||0:0},
  paid(t,k){const r=T.req(t);return t.paid[k]===true||(r>0&&T.got(t,k)>=r)},
  target(t){const o=Number(t.targetTotal)||0;if(o>0)return o;if(t.type==='fixed'&&t.periods&&Number(t.amount)>0)return Number(t.amount)*Number(t.periods);return 0},
  info(t){const today=new Date();today.setHours(23,59,59,999);const all=T.list(t);let paid=0,overdue=0,recorded=0,owedNow=0,next=null;
    all.forEach(p=>{recorded+=T.got(t,p.key);const pd=T.paid(t,p.key);if(pd)paid++;else{if(!next)next=p;if(p.d<=today){overdue++;owedNow+=Math.max(T.req(t)-T.got(t,p.key),0)}}});
    const target=T.target(t);return {all,paid,overdue,recorded,next,target,remaining:target?Math.max(target-recorded,0):owedNow,total:t.periods?all.length:null}},
  next(t){return T.info(t).next}
};
function status(t,p){const today=new Date();today.setHours(0,0,0,0);if(T.paid(t,p.key))return ['paid','Paid'];const days=Math.round((p.d-today)/864e5);return days<0?['late','Overdue']:days===0?['today','Today']:days<=7?['soon','In '+days+'d']:['up','Upcoming']}

/* Home: upcoming payments */
function renderUpcoming(){
  const box=$('upList');if(!box)return;
  if(!ts.trackers.length){box.innerHTML='<div class="empty">No upcoming payments yet.<br>Track a loan, installment or contribution to see its due dates here.<br><button class="pill" type="button" data-add="tracker">Add payment tracker</button></div>';return}
  const items=ts.trackers.map(t=>{const n=T.next(t);return n&&{t,n}}).filter(Boolean).sort((a,b)=>a.n.d-b.n.d);
  if(!items.length){box.innerHTML='<div class="empty">All your trackers are paid up.</div>';return}
  const wide=matchMedia('(min-width:900px)').matches;
  box.innerHTML=items.slice(0,dkMoved?12:wide?6:3).map(({t,n})=>{const st=status(t,n),tag=st[0]==='late'?'<span class="tag late">Overdue</span>':st[0]==='today'?'<span class="tag today">Today</span>':'';
    return `<button class="pay" type="button" data-tid="${escapeHTML(t.id)}"><span class="ic" style="--c:${CATC[t.category]||'var(--white)'}">${escapeHTML((t.name||'?').charAt(0).toUpperCase())}</span><span><small>${dLong(n.d)}${tag}</small><b>${escapeHTML(t.name)}</b></span><span class="amt">${t.amount?tm(t.amount):'—'}<em>${PER[t.frequency]||''}</em></span></button>`}).join('');
}

/* Wallet › Payments */
function renderTrackers(){
  const sum=$('tSum'),list=$('tList');if(!sum)return;
  let rec=0,rem=0,late=0;ts.trackers.forEach(t=>{const f=T.info(t);rec+=f.recorded;rem+=f.remaining;late+=f.overdue});
  sum.innerHTML=`<div><span>Paid so far</span><b>${tm(Math.round(rec))}</b></div><div><span>Remaining</span><b>${tm(Math.round(rem))}</b></div><div class="${late?'bad':''}"><span>Overdue</span><b>${late}</b></div>`;
  list.innerHTML=ts.trackers.map(t=>{const f=T.info(t),st=f.next?status(t,f.next):null;
    const sub=!f.next?'Paid off':st[0]==='late'?'Overdue since '+dShort(f.next.d):'Next '+dShort(f.next.d)+(t.amount?' · '+tm(t.amount):'');
    const pr=f.total?f.paid/f.total:0,CIR=2*Math.PI*16,c=CATC[t.category]||'var(--white)';
    return `<button class="it" type="button" data-tid="${escapeHTML(t.id)}"><span class="gring" style="--c:${c}"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="16"/><circle cx="20" cy="20" r="16" stroke-dasharray="${CIR}" stroke-dashoffset="${CIR*(1-pr)}"/></svg><b>${escapeHTML((t.name||'?').charAt(0).toUpperCase())}</b></span><span><b>${escapeHTML(t.name)}</b><small class="${st&&st[0]==='late'?'red':''}">${sub}</small></span><span class="val">${f.total?f.paid+'/'+f.total:f.paid}<small>paid</small></span><i class="chev"></i></button>`}).join('')
    +'<button class="it add" type="button" data-tnew>+ Add payment tracker</button>';
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-tid]');if(b&&!b.closest('#tSheet')){const id=b.dataset.tid;if(b.closest('#upList'))show('bills');tDetail(id);return}
  if(e.target.closest('[data-tnew]'))tEdit(null)});

/* sheet navigation: detail → period / edit */
let tv=null;const tget=id=>ts.trackers.find(t=>t.id===id);
function tNav(title,back,act){$('tTitle').textContent=title;const b=$('tBack'),a=$('tAct');b.textContent=back?'‹ '+back:'';b.style.visibility=back?'visible':'hidden';b.disabled=!back;a.textContent=act||'';a.style.visibility=act?'visible':'hidden';a.disabled=!act}
function tOpen(){if(!$('tSheet').classList.contains('on'))openSheet('tSheet');$('tSheet').querySelector('.sh').scrollTop=0}
let tFilter='open';
function tDetail(id){const t=tget(id);if(!t)return;tv={v:'detail',id};const f=T.info(t);
  tNav(t.name,'','Edit');
  const meta=[FREQL[t.frequency],t.category,t.method].filter(Boolean).join(' · ');
  const rows=f.all.filter(p=>tFilter==='all'||(tFilter==='open'?!T.paid(t,p.key):T.paid(t,p.key)));
  const pr=f.total?f.paid/f.total*100:(f.all.length?f.paid/f.all.length*100:0);
  $('tBody').innerHTML=`<p class="tmeta">${escapeHTML(meta)}</p>
    <div class="tiles"><div><span>Paid</span><b>${f.paid}${f.total?' of '+f.total:''}</b></div><div><span>Remaining</span><b>${tm(Math.round(f.remaining))}</b></div><div class="${f.overdue?'bad':''}"><span>${f.overdue?'Overdue':'Next due'}</span><b>${f.overdue?f.overdue:f.next?dShort(f.next.d):'Done'}</b></div></div>
    <div class="bar" style="--c:${CATC[t.category]||'var(--blue)'};margin:0 2px 14px"><i style="width:${pr}%"></i></div>
    <div class="chips sm" id="tFil"><button type="button" data-f="open" class="${tFilter==='open'?'on':''}">To pay</button><button type="button" data-f="paid" class="${tFilter==='paid'?'on':''}">Paid</button><button type="button" data-f="all" class="${tFilter==='all'?'on':''}">All</button></div>
    <div class="list sched">${rows.length?rows.map(p=>{const st=status(t,p),g=T.got(t,p.key),pd=st[0]==='paid';
      return `<div class="srow"><button type="button" class="ck ${pd?'on':''}" data-ck="${escapeHTML(p.key)}" aria-label="${pd?'Mark unpaid':'Mark paid'}: ${dLong(p.d)}" aria-pressed="${pd}">${ICONS.ok}</button><button type="button" class="sbody" data-pk="${escapeHTML(p.key)}"><span><b>${dLong(p.d)}</b><small>${g?tm(g,1)+' recorded':t.amount?tm(t.amount,1)+' due':'Any amount'}</small></span><span class="st ${st[0]}">${st[1]}</span><i class="chev"></i></button></div>`}).join(''):`<p class="none">${tFilter==='open'?'Nothing left to pay. 🎉':'No payments here yet.'}</p>`}</div>`;
  tOpen();
}
function tPeriod(id,key){const t=tget(id);if(!t)return;const p=T.list(t).find(x=>x.key===key);if(!p)return;tv={v:'period',id,key};
  tNav(dLong(p.d),'Back','');
  const e=T.ents(t,key),g=T.got(t,key),req=T.req(t),pd=T.paid(t,key),left=Math.max(req-g,0);
  const td=new Date(),dflt=iso(p.d<=td?p.d:td);
  $('tBody').innerHTML=`<p class="tmeta">${escapeHTML(t.name)}</p>
    <div class="tiles"><div><span>Required</span><b>${req?tm(req,1):'Any'}</b></div><div><span>Recorded</span><b>${tm(g,1)}</b></div><div class="${pd?'ok':''}"><span>Status</span><b>${pd?'Paid':left&&g?'Partial':'Unpaid'}</b></div></div>
    ${e.length?`<p class="cap">Payments</p><div class="list">${e.map((x,i)=>`<div class="it ent"><span><b>${tm(x.amount,1)}</b><small>${escapeHTML([x.date,x.method,x.ref].filter(Boolean).join(' · '))}</small></span><button type="button" class="x" data-del="${i}" aria-label="Delete payment">${ICONS.x}</button></div>`).join('')}</div>`:''}
    ${pd&&!e.length?'<p class="note" style="margin:0 2px 10px">Marked as paid without an amount.</p>':''}
    ${pd?'<button class="btn ghost" type="button" id="pShow">Add another payment</button><div id="pForm" hidden>':'<div id="pForm">'}
    <p class="cap">${e.length?'Add another payment':'Record a payment'}</p>
    <div class="g2"><label class="fld"><span>Amount</span><div class="in"><i>${sym()}</i><input type="text" inputmode="decimal" autocomplete="off" min="0" step="0.01" id="pAmt" value="${left||''}" placeholder="0"></div></label>
    <label class="fld"><span>Date paid</span><div class="in"><input type="date" id="pDate" value="${dflt}"></div></label></div>
    <p class="cap">Method</p><div class="chips" id="pMeth">${METHODS.map(m=>`<button type="button" data-m="${m}" class="${(t.method||'Bank Transfer')===m?'on':''}">${m}</button>`).join('')}</div>
    <label class="fld" style="margin-top:12px"><span>Reference (optional)</span><div class="in"><input id="pRef" placeholder="e.g. last 4 digits of the receipt"></div></label>
    <button class="btn" type="button" id="pAdd">Add payment</button></div>
    ${pd?'<button class="del" type="button" id="pUnpay">Mark as unpaid</button>':''}`;
  tOpen();
}
function tEdit(id){const t=id?tget(id):null;tv={v:'edit',id};
  const v=t||{name:'',category:'Loan',frequency:'monthly',start:iso(new Date()),amount:0,periods:null,day1:15,day2:30,method:'Bank Transfer',notes:''};
  tNav(t?'Edit tracker':'New tracker',t?'Back':'','Save');
  $('tBody').innerHTML=`<label class="fld"><span>Name</span><div class="in"><input id="fName" value="${escapeHTML(v.name)}" placeholder="e.g. Coop loan" enterkeyhint="next"></div></label>
    <p class="cap">Category</p><div class="chips" id="fCat">${CATS.map(c=>`<button type="button" data-v="${c}" class="${v.category===c?'on':''}">${c}</button>`).join('')}</div>
    <p class="cap">How often</p><div class="chips" id="fFreq">${FREQ.map(([k,l])=>`<button type="button" data-v="${k}" class="${v.frequency===k?'on':''}">${l}</button>`).join('')}${v.frequency==='custom'?'<button type="button" data-v="custom" class="on">Custom</button>':''}</div>
    <div class="g2" id="fDays" style="margin-top:12px" ${v.frequency==='twice'?'':'hidden'}><label class="fld"><span>1st payday</span><div class="in"><input type="number" inputmode="numeric" min="1" max="31" id="fD1" value="${v.day1}"></div></label><label class="fld"><span>2nd payday</span><div class="in"><input type="number" inputmode="numeric" min="1" max="31" id="fD2" value="${v.day2}"></div></label></div>
    <div class="g2" style="margin-top:12px"><label class="fld"><span>Amount each time</span><div class="in"><i>${sym()}</i><input type="text" inputmode="decimal" autocomplete="off" min="0" step="0.01" id="fAmt" value="${v.amount||''}" placeholder="0"></div></label>
    <label class="fld"><span>Number of payments</span><div class="in"><input type="number" inputmode="numeric" min="1" step="1" id="fPer" value="${v.periods||''}" placeholder="No end"></div></label></div>
    <label class="fld" style="margin-top:12px"><span>First payment date</span><div class="in"><input type="date" id="fStart" value="${escapeHTML(v.start||'')}"></div></label>
    <p class="note" id="fTot"></p>
    <p class="cap">Usual method</p><div class="chips" id="fMeth">${METHODS.map(m=>`<button type="button" data-v="${m}" class="${v.method===m?'on':''}">${m}</button>`).join('')}</div>
    <p class="note bad" id="fErr"></p>
    ${t?'<button class="del" type="button" id="fDel">Delete tracker</button>':''}`;
  const tot=()=>{const a=num($('fAmt').value),n=parseInt($('fPer').value,10);$('fTot').textContent=a>0&&n>0?'Total: '+tm(a*n,1)+' over '+n+' payments.':''};
  $('fAmt').addEventListener('input',tot);$('fPer').addEventListener('input',tot);tot();
  tOpen();
}
function chipVal(id){const b=$(id)&&$(id).querySelector('button.on');return b?b.dataset.v:''}
function tSaveForm(){const id=tv.id,old=id?tget(id):null;
  const name=$('fName').value.trim(),start=$('fStart').value,freq=chipVal('fFreq'),amount=num($('fAmt').value),per=$('fPer').value===''?null:parseInt($('fPer').value,10),d1=parseInt($('fD1').value,10)||15,d2=parseInt($('fD2').value,10)||30;
  const err=m=>{$('fErr').textContent=m;$('fErr').scrollIntoView({block:'center',behavior:'smooth'})};
  if(!name)return err('Give the tracker a name.');if(!T.parse(start))return err('Pick the first payment date.');
  if((old?old.type:'fixed')==='fixed'&&!(amount>0))return err('Enter the amount you pay each time.');
  if(per!==null&&!(per>0))return err('Number of payments must be more than 0, or leave it empty.');
  if(freq==='twice'&&(d1<1||d1>31||d2<1||d2>31||d1===d2))return err('Enter two different paydays between 1 and 31.');
  const obj=Object.assign(old||{id:Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,8),type:'fixed',targetTotal:0,bank:'',notes:'',customPerMonth:1,payments:{},paid:{}},{name,category:chipVal('fCat')||'Other',frequency:freq||'monthly',start,amount:(old&&old.type==='flexible')?0:amount,periods:per,day1:d1,day2:d2,method:chipVal('fMeth')});
  if(old&&window._trkRename&&window._trkRename.v&&nmKey(window._trkRename.v)!==nmKey(name)){renameItem(window._trkRename.v,name,obj);save()}window._trkRename=null;
  if(!old)ts.trackers.push(tnorm(obj));ts.demo=false;try{loanSync()}catch(_){}tsave();toast(old?'Tracker updated':'Tracker added');tFilter='open';tDetail(obj.id)}
function setPaid(t,key,on){const req=T.req(t),e=T.ents(t,key).slice(),g=T.got(t,key);
  if(on){if(req>g){const p=T.list(t).find(x=>x.key===key),td=new Date();e.push({date:iso(p&&p.d<=td?p.d:td),amount:req-g,paidTo:t.name,ref:'',method:t.method||'',notes:'',auto:true});t.payments[key]=e}t.paid[key]=true}
  else{const clear=()=>{delete t.payments[key];delete t.paid[key];tsave();return true};
    if(e.some(x=>!x.auto))return ask('Mark as unpaid?','The payments you recorded for this date will be removed.','Mark unpaid').then(ok=>ok&&clear());return Promise.resolve(clear())}
  tsave();return Promise.resolve(true)}
$('tAct').addEventListener('click',()=>{if(!tv)return;if(tv.v==='detail')tEdit(tv.id);else if(tv.v==='edit')tSaveForm()});
$('tBack').addEventListener('click',()=>{if(!tv)return;if(tv.v==='period'||(tv.v==='edit'&&tv.id))tDetail(tv.id);else closeSheet()});
$('tBody').addEventListener('click',e=>{if(!tv)return;const t=tget(tv.id);
  const chip=e.target.closest('.chips button');
  if(chip&&chip.parentElement.id!=='tFil'){chip.parentElement.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===chip));if(chip.parentElement.id==='fFreq')$('fDays').hidden=chip.dataset.v!=='twice';return}
  const fil=e.target.closest('#tFil button');if(fil){tFilter=fil.dataset.f;tDetail(tv.id);return}
  const ck=e.target.closest('[data-ck]');if(ck&&t){const k=ck.dataset.ck,on=!T.paid(t,k);setPaid(t,k,on).then(ok=>{if(!ok)return;const sh=$('tSheet').querySelector('.sh'),y=sh.scrollTop;if(on)toast('Marked as paid');tDetail(t.id);sh.scrollTop=y});return}
  const pk=e.target.closest('[data-pk]');if(pk&&t){tPeriod(t.id,pk.dataset.pk);return}
  const del=e.target.closest('[data-del]');if(del&&t){const k=tv.key;ask('Delete this payment?').then(ok=>{if(!ok)return;tv.key=k;const e2=T.ents(t,tv.key).slice();e2.splice(+del.dataset.del,1);if(e2.length)t.payments[tv.key]=e2;else delete t.payments[tv.key];if(T.req(t)>0&&T.got(t,tv.key)<T.req(t))delete t.paid[tv.key];tsave();tPeriod(t.id,tv.key)});return}
  if(e.target.closest('#pAdd')&&t){const a=num($('pAmt').value),d=$('pDate').value;if(!(a>0)||!T.parse(d)){toast('Enter an amount and a date');return}
    const e2=T.ents(t,tv.key).slice();e2.push({date:d,amount:a,paidTo:t.name,ref:$('pRef').value.trim(),method:($('pMeth').querySelector('.on')||{dataset:{}}).dataset.m||'',notes:''});t.payments[tv.key]=e2;if(T.req(t)>0&&T.got(t,tv.key)>=T.req(t))t.paid[tv.key]=true;tsave();toast('Payment added');tPeriod(t.id,tv.key);return}
  if(e.target.closest('#pShow')){$('pShow').hidden=true;$('pForm').hidden=false;$('pAmt').focus();return}
  if(e.target.closest('#pUnpay')&&t){const k=tv.key;setPaid(t,k,false).then(ok=>{if(ok)tPeriod(t.id,k)});return}
  if(e.target.closest('#fDel')&&t){ask('Delete '+t.name+'?','The tracker and all its payments will be removed.').then(ok=>{if(!ok)return;ts.trackers=ts.trackers.filter(x=>x.id!==t.id);tsave();closeSheet();toast('Tracker deleted')})}});
$('tBody').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.tagName==='INPUT'){e.preventDefault();e.target.blur()}});

/* backup for trackers (same file format as before) */
addEventListener('storage',e=>{if(e.key===TKEY){const j=store(TKEY,null);if(j&&Array.isArray(j.trackers)){ts=j;ts.trackers.forEach(tnorm);renderUpcoming();renderTrackers()}}});


/* ========== PAYDAY LOG ========== */
let lv=null;
const lget=id=>s.log.find(p=>p.id===id);
const r2=v=>{v=+v;if(!isFinite(v))return 0;return Math.sign(v)*Math.round((Math.abs(v)+Number.EPSILON)*100)/100};
function lTot(p){let inc=num(p.net),out=0;const by={};p.items.forEach(x=>{const a=num(x.a);if(x.t==='Income')inc+=a;else out+=a;by[x.t]=(by[x.t]||0)+a});return {inc,out,left:inc-out,by}}
/* most recent payday on or before today (15th or end of month, max 30th) */
function defDate(){return iso(pdBefore(new Date(new Date().toDateString())))}
const sortedLog=()=>s.log.slice().sort((a,b)=>String(b.date).localeCompare(String(a.date)));
function renderLog(){
  const L=sortedLog(),last=L[0],saved=s.log.reduce((a,p)=>a+(lTot(p).by['Savings']||0),0);
  /* history pane has no subtitle of its own */
  $('logSum').innerHTML=`<div><span>Saved, all paydays</span><b>${peso(Math.round(saved))}</b></div><div><span>Last payday</span><b>${last?dShort(T.parse(last.date)||new Date()):'—'}</b></div><div class="${last&&lTot(last).left<0?'bad':''}"><span>Left last time</span><b>${last?peso(Math.round(lTot(last).left)):'—'}</b></div>`;
  $('logSum').hidden=!L.length;try{renderLogChart();renderLogTypes()}catch(e){console.error(e)}
  const q=String(($('logQ')||{}).value||'').trim().toLowerCase(),qn=q.replace(/[₱,\s]/g,'');$('logQw').hidden=L.length<3&&!q;
  const hit=p=>!q||fmtDay(p.date).toLowerCase().includes(q)||String(p.date).includes(q)||p.items.some(x=>String(x.n||'').toLowerCase().includes(q)||String(x.t||'').toLowerCase().includes(q)||(qn&&String(r2(num(x.a))).includes(qn))),LL=L.filter(hit);
  if(q&&!LL.length){$('logList').innerHTML='<div class="empty">No payday has an entry matching "'+escapeHTML(q)+'".</div>';return}
  $('logList').innerHTML=LL.length?LL.map(p=>{const t=lTot(p),sv=t.by['Savings']||0,m=q?p.items.filter(x=>String(x.n||'').toLowerCase().includes(q)).map(x=>x.n).slice(0,2).join(', '):'';
    return `<button class="it" type="button" data-lp="${escapeHTML(p.id)}"><i class="ic" style="--c:var(--blue);color:#fff">${ICONS.bill}</i><span><b>${fmtDay(p.date)}</b><small>${m?'Has '+escapeHTML(m):'Saved '+peso(sv)+' · '+p.items.length+' entr'+(p.items.length===1?'y':'ies')}</small></span><span class="val${t.left<0?' red':''}">${peso2(t.left)}<small>left</small></span><i class="chev"></i></button>`}).join('')
    :'<div class="empty">No paydays logged yet.<br>After each payday, log your net pay and every transfer or expense.<br><button class="pill" type="button" id="logNew2">Log a payday</button></div>';
}
function logNew(){const p={id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),date:defDate(),net:0,items:[]};s.log.push(p);save();lDetail(p.id)}
$('logNew').addEventListener('click',logNew);
document.addEventListener('click',e=>{if(e.target.closest('#logNew2')){logNew();return}const b=e.target.closest('[data-lp]');if(b)lDetail(b.dataset.lp)});
function lNav(title,back,act){$('lTitle').textContent=title;const b=$('lBack'),a=$('lAct');b.textContent=back?'‹ '+back:'';b.style.visibility=back?'visible':'hidden';b.disabled=!back;a.textContent=act||'';a.style.visibility=act?'visible':'hidden';a.disabled=!act}
function lOpen(){if(!$('lSheet').classList.contains('on'))openSheet('lSheet');$('lSheet').querySelector('.sh').scrollTop=0}
function lTiles(p){const t=lTot(p);$('lTiles').innerHTML=`<div><span>Came in</span><b>${peso(t.inc)}</b></div><div><span>Moved / spent</span><b>${peso(t.out)}</b></div><div class="${t.left<0?'bad':'ok'}"><span>Left</span><b>${peso2(t.left)}</b></div>`;
  $('lTypes').innerHTML=LTYPES.filter(([k])=>k!=='Income'&&t.by[k]).map(([k,c])=>`<div class="ln"><span><i style="--c:${c}"></i>${k}</span><b>${peso2(t.by[k])}</b></div>`).join('');$('lTypes').hidden=!$('lTypes').innerHTML}
function lDetail(id){const p=lget(id);if(!p)return;lv={v:'detail',id};
  lNav('Payday','','Done');
  const planHas=s.bills.length||s.loans.length||num(s.sched)||num(s.net);
  $('lBody').innerHTML=`<div class="g2"><label class="fld"><span>Payday date</span><div class="in"><input type="date" id="lDate" value="${escapeHTML(p.date||'')}"></div></label>
    <label class="fld"><span>Net pay received</span><div class="in"><i>₱</i><input type="text" inputmode="decimal" autocomplete="off" min="0" step="0.01" id="lNet" value="${p.net||''}" placeholder="0.00"></div></label></div>
    <div class="tiles" id="lTiles" style="margin-top:12px"></div>
    <div class="list" id="lTypes" style="padding:4px 14px;margin-bottom:12px"></div>
    <p class="cap">Where it went</p>
    <div class="list">${p.items.map((x,i)=>`<button class="it" type="button" data-li="${i}"><i class="dot" style="--c:${LTC[x.t]||'var(--white)'}"></i><span><b>${escapeHTML(x.n||x.t)}</b><small>${escapeHTML([x.t,x.acct].filter(Boolean).join(' · '))}</small></span><span class="val">${x.t==='Income'?'+':'−'}${peso2(x.a)}</span><i class="chev"></i></button>`).join('')}<button class="it add" type="button" id="lAdd">+ Add entry</button></div>
    ${!p.items.length&&planHas?'<button class="btn ghost" type="button" id="lFill">Fill from my plan</button><p class="note">Adds your plan\'s bills, debts and savings for this cutoff. Then change any amount to what you really did.</p>':''}
    <button class="del" type="button" id="lDel">Delete this payday</button>`;
  lTiles(p);lOpen();
}
function lEntry(id,i,isNew){const p=lget(id);if(!p)return;const x=p.items[i];lv={v:'entry',id,i,isNew};
  lNav(isNew?'New entry':'Edit entry','Back','Done');
  const accts=[...new Set(s.bank.map(a=>a.n).filter(Boolean))];const SEP=' › ';
  const subChips=()=>{const bk=s.bank.find(a=>a.n&&(x.acct===a.n||String(x.acct||'').startsWith(a.n+SEP)));return bk&&hasSubs(bk)?bk.subs.filter(u=>u.n).map(u=>{const v=bk.n+SEP+u.n;return `<button type="button" data-ls="${escapeHTML(v)}" class="${x.acct===v?'on':''}">${escapeHTML(u.n)}</button>`}).join(''):''};
  lv.subChips=subChips;
  const ph={Savings:'e.g. Emergency fund top-up','Loan & Coop':'e.g. Coop contribution','Living cost':'e.g. Groceries',Income:'e.g. Side job',Other:'e.g. Gift'};
  $('lBody').innerHTML=`<p class="cap" style="margin-top:0">Type</p><div class="chips" id="lType">${LTYPES.map(([k])=>`<button type="button" data-lt="${k}" class="${x.t===k?'on':''}">${k}</button>`).join('')}</div>
    <label class="fld" style="margin-top:12px"><span>What</span><div class="in"><input id="lN" value="${escapeHTML(x.n||'')}" placeholder="${ph[x.t]||''}" enterkeyhint="next"></div></label>
    <label class="fld" style="margin-top:12px"><span>Amount</span><div class="in"><i>₱</i><input type="text" inputmode="decimal" autocomplete="off" min="0" step="0.01" id="lA" value="${x.a||''}" placeholder="0.00"></div></label>
    <label class="fld" style="margin-top:12px"><span>${x.t==='Income'?'Received in':x.t==='Living cost'?'Paid from':'Sent to'} (account)</span><div class="in"><input id="lAc" value="${escapeHTML(x.acct||'')}" placeholder="e.g. GoTyme"></div></label>
    ${accts.length?`<div class="chips sm" id="lAccts" style="margin-top:8px">${accts.map(n=>`<button type="button" data-la="${escapeHTML(n)}" class="${x.acct===n||String(x.acct||'').startsWith(n+SEP)?'on':''}">${escapeHTML(n)}</button>`).join('')}</div><div class="chips sm" id="lSubs" style="margin-top:6px">${subChips()}</div>`:'<p class="note">Add your accounts in Money to pick them with one tap.</p>'}
    <label class="fld" style="margin-top:12px"><span>Note (optional)</span><div class="in"><input id="lNote" value="${escapeHTML(x.note||'')}" placeholder=""></div></label>
    <button class="del" type="button" id="lDelE">${isNew?'Cancel':'Delete entry'}</button>`;
  lOpen();
}
function refFromLabel(l){l=String(l||'').trim();if(!l)return null;const k=l.indexOf(' › '),n=k<0?l:l.slice(0,k),u=k<0?null:l.slice(k+3);const i=accIx(n);if(i<0)return null;
  const a=s.bank[i];if(hasSubs(a)&&u!=null&&!a.subs.some(x=>x.n===u))return null;return refOf(n,u)}
/* An entry tied to one of your accounts moves real money: Income adds to it, Living cost / Debt / Other takes from it,
   Savings goes from your pay account into it. Only for entries dated on/after that account's starting balance. */
function settleEntry(p,i){let x=p.items[i];if(!x||x.key)return '';const r=refFromLabel(x.acct),amt=r2(num(x.a));
  const h0=r&&(s.bank[r.i].hist||[])[0],after=!h0||String(p.date)>=String(h0.d);const want=!!(r&&amt>0&&after);
  if(x.mv){if(want&&x.mvAc===x.acct)return '';const keep={...x};delete keep.mv;delete keep.mvAc;undoMove(x.mv);p.items.splice(i,0,keep);x=keep}
  if(!want)return '';const o={amt,why:x.n||x.t,t:x.t,noLog:true};
  if(x.t==='Income')o.to=r;else if(x.t==='Savings'){const pr=payRef();o.to=r;if(pr&&!(pr.i===r.i&&pr.sj===r.sj))o.from=pr}else o.from=r;
  x.mv=moveMoney(o);x.mvAc=x.acct;return (o.to&&!o.from?'Added to ':o.from&&!o.to?'Taken from ':'Moved to ')+refLabel(r)}
function settleAll(){let n=0;s.log.forEach(p=>{for(let i=0;i<p.items.length;i++){const x=p.items[i];if(!x.mv&&!x.key&&settleEntry(p,i))n++}});if(n)save();return n}
function lCleanEntry(){if(!lv||lv.v!=='entry')return;const p=lget(lv.id);if(!p)return;const x=p.items[lv.i];if(x&&lv.isNew&&!x.n&&!num(x.a)){p.items.splice(lv.i,1);save();return}
  const m=settleEntry(p,lv.i);save();if(m)toast(m)}
function lEnd(quiet){lCleanEntry();const p=lv&&lget(lv.id);if(p&&!p.items.length&&!num(p.net)){s.log=s.log.filter(x=>x!==p);save()}lv=null;if(!quiet)render();else renderLog()}
$('lAct').addEventListener('click',()=>{if(!lv)return;if(lv.v==='entry'){lCleanEntry();lDetail(lv.id)}else closeSheet()});
$('lBack').addEventListener('click',()=>{if(!lv)return;if(lv.v==='entry'){lCleanEntry();lDetail(lv.id)}else closeSheet()});
$('lBody').addEventListener('input',e=>{if(!lv)return;const p=lget(lv.id);if(!p)return;const el=e.target;
  if(lv.v==='detail'){if(el.id==='lDate'){p.date=el.value;save()}else if(el.id==='lNet'){syncNet(el.value,p);save();lTiles(p)}return}
  const x=p.items[lv.i];if(!x)return;if(el.id==='lN')x.n=el.value;else if(el.id==='lA'){x.a=num(el.value);if(x.mv)setMoveAmt(x.mv,x.a)}else if(el.id==='lNote')x.note=el.value;
  else if(el.id==='lAc'){x.acct=el.value;const c=$('lAccts');c&&c.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.la===el.value))}save()});
$('lBody').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.tagName==='INPUT'){e.preventDefault();const ins=[...$('lBody').querySelectorAll('input')],i=ins.indexOf(e.target);if(ins[i+1]&&lv&&lv.v==='entry')ins[i+1].focus();else e.target.blur()}});
$('lBody').addEventListener('click',e=>{if(!lv)return;const p=lget(lv.id);if(!p)return;
  const li=e.target.closest('[data-li]');if(li){lEntry(p.id,+li.dataset.li);return}
  if(e.target.closest('#lAdd')){const last=p.items[p.items.length-1];p.items.push({t:last?last.t:'Savings',n:'',acct:'',a:0,note:''});lEntry(p.id,p.items.length-1,true);return}
  if(e.target.closest('#lFill')){const which=cutName(p.date),r=calc(p.date);
    if(!num(p.net))p.net=num(s.net);
    s.bills.forEach((b,i)=>{if(r.bills[i]>0)p.items.push({t:isSave(b)?'Savings':'Living cost',n:b.n,acct:'',a:r2(r.bills[i]),note:''})});
    s.loans.forEach((l,i)=>{if(r.loans[i]>0)p.items.push({t:'Loan & Coop',n:l.n,acct:'',a:r2(r.loans[i]),note:''})});
    if(r.schedOwn>0)p.items.push({t:'Savings',n:'Scheduled savings',acct:'',a:r2(r.schedOwn),note:''});
    r.parts.forEach((v,i)=>{if(v>0)p.items.push({t:'Savings',n:splitName(i),acct:'',a:r2(v),note:''})});
    save();lDetail(p.id);toast(p.items.length?'Filled from your '+which+' plan':'Your plan has nothing for this cutoff yet');return}
  if(e.target.closest('#lDel')){ask('Delete this payday?','All its entries will be removed.').then(ok=>{if(!ok)return;s.log=s.log.filter(x=>x!==p);lv=null;save();closeSheet(true);render();toast('Payday deleted')});return}
  if(lv.v!=='entry')return;const x=p.items[lv.i];if(!x)return;
  const lt=e.target.closest('[data-lt]');if(lt){x.t=lt.dataset.lt;save();const y=$('lN').value,a=$('lA').value,ac=$('lAc').value;lEntry(p.id,lv.i,lv.isNew);return}
  const la=e.target.closest('[data-la]');if(la){x.acct=la.dataset.la;$('lAc').value=x.acct;$('lAccts').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b===la));$('lSubs').innerHTML=lv.subChips();save();return}
  const ls=e.target.closest('[data-ls]');if(ls){x.acct=ls.dataset.ls;$('lAc').value=x.acct;$('lSubs').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b===ls));save();return}
  if(e.target.closest('#lDelE')){const it=p.items[lv.i],go=()=>{if(it&&it.mv)undoMove(it.mv);else p.items.splice(lv.i,1);if(it&&it.dl!=null&&s.loans[it.dl])s.loans[it.dl].paid=Math.max(0,num(s.loans[it.dl].paid)-1);save();lDetail(p.id)};
    if(lv.isNew)go();else ask('Delete this entry?',it&&it.mv?'The account balances it changed will go back too.':'').then(ok=>{if(ok)go()})}});

/* ========== MONEY FLOW: one action updates balances, history and the payday log together ========== */
const accIx=n=>s.bank.findIndex(a=>a.n===n);
function refOf(name,sub){const i=accIx(name);if(i<0)return null;const a=s.bank[i];let sj=null;if(hasSubs(a)){sj=a.subs.findIndex(u=>u.n===sub);if(sj<0)sj=0}return {i,sj}}
function refLabel(r){if(!r||!s.bank[r.i])return '';const a=s.bank[r.i],u=r.sj!=null&&hasSubs(a)?a.subs[r.sj]:null;return String(a.n||'Account').replace(/\s*\(.*\)\s*/,'')+(u?' › '+(u.n||'Sub '+(r.sj+1)):'')}
/* the account your pay lands in: the one you picked, else the one marked Salary/Pay */
const PAYRX=/salary|payroll|\bpay\b|income|sweldo/i;
function payRef(){const pa=s.payAcct||{};let r=pa.a?refOf(pa.a,pa.sub):null;if(r)return r;
  for(const a of s.bank)if(hasSubs(a)){const u=a.subs.find(u=>PAYRX.test(u.n||''));if(u)return refOf(a.n,u.n)}
  const i=s.bank.findIndex(a=>PAYRX.test(a.role||'')||PAYRX.test(a.n||''));return i<0?null:refOf(s.bank[i].n,null)}
/* where a planned savings item goes: the goal's chosen account, else an account whose name/role matches the goal */
function destRef(x){if(x.t!=='Savings')return null;let g=null;if(/^g\d+$/.test(x.key)){const k=+x.key.slice(1);g=s.accts.find(a=>a.k===k)||null}
  if(x.key==='sv'){g=s.accts.find(a=>/emerg/i.test(a.n||''))||s.accts[0]||{n:'emergency'}}
  if(g&&g.acct){const r=refOf(g.acct,g.sub);if(r)return r}
  const words=String(g?g.n:x.n).toLowerCase().replace(/save to|savings?|fund|goal/g,' ').split(/\W+/).filter(w=>w.length>2);
  for(let i=0;i<s.bank.length;i++){const a=s.bank[i],hay=((a.role||'')+' '+(a.n||'')).toLowerCase();if(words.some(w=>hay.includes(w))){let sj=null;if(hasSubs(a)){sj=a.subs.findIndex(u=>words.some(w=>String(u.n||'').toLowerCase().includes(w)));if(sj<0)sj=0}return {i,sj}}
    if(hasSubs(a)){const sj=a.subs.findIndex(u=>words.some(w=>String(u.n||'').toLowerCase().includes(w)));if(sj>=0)return {i,sj}}}
  return null}
function adjBal(r,delta){const a=s.bank[r.i];if(!a)return;if(r.sj!=null&&hasSubs(a)&&a.subs[r.sj])a.subs[r.sj].bal=r2(num(a.subs[r.sj].bal)+delta);else a.bal=r2(num(a.bal)+delta)}
function lineFor(r,delta,d,note,why,mv){const a=s.bank[r.i];if(!(a.hist||[]).length)recBal(a,'Starting balance',d);adjBal(r,delta);
  a.hist.push({d,bal:r2(acctBal(a)),note,amt:r2(delta),why:why||'',mv,sj:r.sj})}
/* the payday a date belongs to: latest 15th / end-of-month on or before it */
function pdOn(ds){const d=T.parse(ds)||new Date();return iso(pdBefore(new Date(d.getFullYear(),d.getMonth(),d.getDate())))}
function recFor(pd){let p=s.log.find(x=>x.date===pd);if(!p){p={id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),date:pd,net:pd===curPd()?num(s.net):0,items:[]};s.log.push(p)}return p}
function moveMoney(o){const mv='m'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),d=o.d||iso(new Date()),amt=r2(o.amt);
  if(o.from)lineFor(o.from,-amt,d,o.to?'Sent to '+refLabel(o.to):(o.t==='Loan & Coop'?'Payment':'Spent'),o.why,mv);
  if(o.to)lineFor(o.to,amt,d,o.from?'From '+refLabel(o.from):(o.t==='Income'?'Pay received':'Deposit'),o.why,mv);
  if(o.from||o.to)s.balAt=iso(new Date());
  if(!o.noLog){const p=o.rec||recFor(pdOn(d));p.items.push({key:o.key,t:o.t,n:o.why||o.t,a:amt,acct:o.to?refLabel(o.to):o.from?refLabel(o.from):'',note:'',mv,...(o.dl!=null?{dl:o.dl}:{})})}
  return mv}
function undoMove(mv){if(!mv)return;s.bank.forEach(a=>{const H=a.hist||[];for(let k=H.length-1;k>=0;k--){const e=H[k];if(e.mv!==mv)continue;
    adjBal({i:s.bank.indexOf(a),sj:e.sj},-num(e.amt));for(let j=k+1;j<H.length;j++)H[j].bal=r2(num(H[j].bal)-num(e.amt));H.splice(k,1)}});
  s.log.forEach(p=>{p.items=p.items.filter(x=>x.mv!==mv)})}
/* change the amount of a linked move: balances and later history lines shift by the difference */
function setMoveAmt(mv,newAmt){s.bank.forEach(a=>{const H=a.hist||[];H.forEach((e,k)=>{if(e.mv!==mv)return;const sign=num(e.amt)<0?-1:1,delta=sign*r2(newAmt)-num(e.amt);if(!delta)return;
    adjBal({i:s.bank.indexOf(a),sj:e.sj},delta);e.amt=r2(num(e.amt)+delta);for(let j=k;j<H.length;j++)H[j].bal=r2(num(H[j].bal)+delta)})})}

/* One net pay everywhere: Plan, Checklist and the payday's History record stay in sync,
   and if pay was already ticked, the deposit into the pay account follows the new amount. */
function syncNet(v,rec){v=r2(num(v));const cur=rec||s.log.find(x=>x.date===curPd());
  if(!rec||rec.date===curPd())s.net=v;
  if(cur){cur.net=v;if(cur.payMv&&v>0)setMoveAmt(cur.payMv,v)}}
/* ========== PAYDAY: checklist / plan / history ========== */
let pyCur='check';
function pyPane(v){pyCur=v;$('pdSeg').hidden=v!=='plan'||pay().t!=='semi';segSet($('pyTop'),'y',v);document.querySelectorAll('[data-yp]').forEach(x=>x.hidden=x.dataset.yp!==v);if(v==='check')renderCheck();if(v==='plan')fillInputs();if(v==='hist')renderLog()}
$('pyTop').addEventListener('click',e=>{const b=e.target.closest('button[data-y]');if(b)pyPane(b.dataset.y)});
/* the payday being worked on: the latest 15th / end-of-month on or before today */
/* within 6 days after a payday, work on that one; otherwise get ready for the next one */
const curPd=()=>{const last=defDate(),since=Math.round((new Date(new Date().toDateString())-T.parse(last))/864e5);return since<=6?last:iso(paydaysFrom(new Date(Date.now()+864e5),1)[0])};
const pdFuture=()=>T.parse(curPd())>new Date(new Date().toDateString());
function pdRec(create){const d=curPd();let p=s.log.find(x=>x.date===d);if(!p&&create){p={id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),date:d,net:num(s.net),items:[]};s.log.push(p)}return p}
function ckPlan(){const d=T.parse(curPd()),which=pay().t==='semi'?cutName(ctxOf(curPd()).first&&paydaysInMonth(d.getFullYear(),d.getMonth()).length>1?'15th':'30th')+' cutoff':PAYT[pay().t]+' pay',r=calc(curPd()),L=[];
  const pr=payRef(),pdx=s.log.find(x=>x.date===curPd()),net=pdx?num(pdx.net):num(s.net);if(pr&&net>0)L.push({key:'pay',t:'Income',n:'Pay received',a:r2(net)});
  s.loans.forEach((l,i)=>{if(r.loans[i]>0)L.push({key:'l'+i,t:'Loan & Coop',n:l.n||'Debt',a:r2(r.loans[i]),dl:i})});
  if(r.schedOwn>0)L.push({key:'sv',t:'Savings',n:'Scheduled savings',a:r2(r.schedOwn)});
  r.parts.forEach((v,i)=>{if(v>0)L.push({key:'g'+i,t:'Savings',n:'Save to '+splitName(i),a:r2(v)})});
  s.bills.forEach((b,i)=>{if(r.bills[i]>0)L.push({key:'b'+i,t:isSave(b)?'Savings':'Living cost',n:b.n||'Bill',a:r2(r.bills[i])})});
  return {which,L}}
function flowTxt(x){const pr=payRef(),from=pr?refLabel(pr):'',to=destRef(x);
  if(x.t==='Income')return 'Into '+(from||'your pay account');
  if(x.t==='Savings')return (from||'Pay')+' → '+(to?refLabel(to):'not linked to an account (only logged)');
  return 'From '+(from||'pay')+' · '+x.t}
function payBox(){const pr=payRef(),opts=[];s.bank.forEach(a=>{if(hasSubs(a))a.subs.forEach(u=>opts.push([a.n,u.n]));else opts.push([a.n,null])});
  if(!s.bank.length)return '<div class="flowtip">Add your accounts in <b>Money</b> so checking items here also updates their balances.</div>';
  return `<div class="paypick${pr?'':' need'}"><span>${pr?'Pay goes into <b>'+escapeHTML(refLabel(pr))+'</b>':'Pick the account your pay goes into'}</span><button type="button" class="lnk" id="payPickT">${pr?'Change':'Choose'}</button>
    <div class="chips sm" id="payPick" hidden>${opts.map(([n,u])=>{const r=refOf(n,u),on=pr&&r&&r.i===pr.i&&r.sj===pr.sj;return `<button type="button" data-pa="${escapeHTML(n)}" data-pu="${escapeHTML(u||'')}" class="${on?'on':''}">${escapeHTML(refLabel(r))}</button>`}).join('')}</div></div>`}
/* An entry you logged by hand that matches something now in your plan (same name) becomes that planned item,
   so it shows as already done instead of appearing twice. It's taken from the pay account like any ticked item. */
const nmKey=v=>String(v||'').toUpperCase().replace(/\s+/g,' ').trim();
function adoptExtras(p,L){if(!p)return false;let ch=false;const pr=payRef();
  p.items.forEach((x,i)=>{if(x.key)return;const c=L.filter(y=>y.key!=='pay'&&nmKey(y.n)===nmKey(x.n)&&!p.items.some(z=>z.key===y.key)&&!(p.skip||[]).includes(y.key));
    if(!c.length)return;const y=c.sort((a,b)=>Math.abs(a.a-num(x.a))-Math.abs(b.a-num(x.a)))[0];
    if(!x.mv&&!x.acct&&pr&&y.t!=='Income'){x.acct=refLabel(pr);settleEntry(p,i);x=p.items[i]}
    x.key=y.key;x.t=y.t;if(y.dl!=null&&s.loans[y.dl]){x.dl=y.dl;const l=s.loans[y.dl];l.paid=num(l.paid)+1;if(num(l.total))l.paid=Math.min(l.paid,num(l.total))}ch=true});
  if(ch)save();return ch}
function renderCheck(){const box=$('ckBody');if(!box)return;adoptExtras(pdRec(false),ckPlan().L);const p=pdRec(false),{which,L}=ckPlan(),d=T.parse(curPd());
  const done=k=>p&&(k==='pay'?(p.payMv?{a:num(p.net),acct:refLabel(payRef())}:null):p.items.find(x=>x.key===k)),sk=k=>!!(p&&p.skip&&p.skip.includes(k)&&!done(k)),Lc=L.filter(x=>!sk(x.key)),n=Lc.filter(x=>done(x.key)).length,pr=Lc.length?n/Lc.length:0;
  const extras=p?p.items.filter(x=>!x.key):[],net=p?num(p.net):num(s.net),t=p?lTot(p):{inc:net,out:0,left:net,by:{}};
  const next=paydaysFrom(new Date(Date.now()+864e5),1)[0],dn=Math.round((next-new Date(new Date().toDateString()))/864e5);
  const all=Lc.length&&n===Lc.length;
  $('pySub').textContent=dLong(d)+' · '+which;
  const row=x=>{const dd=done(x.key);if(sk(x.key))return `<button class="ckr skip" type="button" data-unskip="${x.key}"><i class="ckb" aria-hidden="true"></i><span><b>${escapeHTML(x.n)}</b><small>Skipped this payday · tap to bring back</small></span><em>${peso2(x.a)}</em></button>`;return `<button class="ckr${dd?' done':''}" type="button" data-ck="${x.key}"><i class="ckb" aria-hidden="true">${ICONS.ok}</i><span><b>${escapeHTML(x.n)}</b><small>${escapeHTML(flowTxt(x))}</small></span><em>${peso2(dd?dd.a:x.a)}</em>${dd?'':`<i class="ckskip" data-skip="${x.key}" role="button" aria-label="Skip ${escapeHTML(x.n)} this payday">Skip</i>`}</button>`};
  const grp=(title,keys)=>{const R=L.filter(x=>keys.includes(x.t));return R.length?`<p class="cap">${title}</p><div class="list ckl">${R.map(row).join('')}</div>`:''};
  box.innerHTML=`<div class="ck-left"><div class="ck-hero${all?' win':''}">
      <div class="ck-top"><div><small>${all?'Payday complete':pdFuture()?'Upcoming payday · get ready':'Payday checklist'}</small><b>${all?'All done 🎉':n+' of '+Lc.length+' done'}</b></div>
      <div class="ck-ring"><svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="18"/><circle cx="22" cy="22" r="18" stroke-dasharray="${2*Math.PI*18}" stroke-dashoffset="${2*Math.PI*18*(1-pr)}"/></svg><span>${Math.round(pr*100)}%</span></div></div>
      <label class="fld"><span>Net pay received</span><div class="in"><i>₱</i><input type="text" inputmode="decimal" autocomplete="off" id="ckNet" value="${net||''}" placeholder="0.00"></div></label>
      <div class="ck-m"><div><span>Moved / spent</span><b id="ckOut">${peso2(t.out)}</b></div>${(()=>{const pr=payRef();if(!pr)return `<div><span>Left in pay account</span><b id="ckLeft" class="${t.left<0?'neg':''}">${peso2(t.left)}</b></div>`;const a=s.bank[pr.i],v=pr.sj!=null&&hasSubs(a)?num(a.subs[pr.sj].bal):num(a.bal);return `<div><span>${escapeHTML(a.n)} balance now</span><b id="ckLeft" data-real="1" class="${v<0?'neg':''}">${peso2(v)}</b></div>`})()}</div>
    </div>${ckSide(p,t)}</div>
    ${L.length?'<p class="note" style="margin:10px 4px 0">Tap an item once it\'s done. Only ticked items count and move money. Not this time? Tap Skip.</p>':'<div class="empty" style="margin-top:12px">Nothing planned yet.<br>Add your pay, bills and savings in the Plan tab, then come back here on payday.<br><button class="pill" type="button" data-y-go="plan">Open Plan</button></div>'}
    ${payBox()}${grp('Pay',['Income'])}${grp('Debts & contributions',['Loan & Coop'])}${grp('Savings',['Savings'])}${grp('Bills & living costs',['Living cost'])}
    ${extras.length?`<p class="cap">Also this payday · not in your plan</p><div class="list ckl">${extras.map(x=>`<button type="button" class="ckr done extra" data-cx="${p.items.indexOf(x)}"><i class="ckb" aria-hidden="true">${ICONS.ok}</i><span><b>${escapeHTML(x.n||x.t)}</b><small>${escapeHTML(x.t)}${x.acct?' · '+escapeHTML(x.acct):''} · tap to edit or remove</small></span><em>${x.t==='Income'?'+':''}${peso2(x.a)}</em></button>`).join('')}</div>`:''}
    <button class="it add solo" type="button" id="ckAdd">+ Add something else</button>
    ${all?`<div class="ck-done"><b>Nice work!</b><span>You saved ${peso2(t.by['Savings']||0)}${t.inc?' · '+Math.round((t.by['Savings']||0)/t.inc*100)+'% of your pay':''}.</span><button class="pill" type="button" data-go="wallet">Update balances</button></div>`:''}
    <p class="note" style="text-align:center;margin-top:14px">Next payday: ${dLong(next)} · ${dn<=1?'tomorrow':'in '+dn+' days'}</p>`;
}
$('pdCard').addEventListener('click',()=>{const to=$('pdCard').dataset.to||'check';show('payday');pyPane(to)});
$('ckBody').addEventListener('click',e=>{
  const yg=e.target.closest('[data-y-go]');if(yg){pyPane(yg.dataset.yGo);return}
  const skb=e.target.closest('[data-skip]');if(skb){const p=pdRec(true);p.skip=p.skip||[];if(!p.skip.includes(skb.dataset.skip))p.skip.push(skb.dataset.skip);save();renderCheck();toast('Skipped for this payday');return}
  const usk=e.target.closest('[data-unskip]');if(usk){const p=pdRec(false);if(p&&p.skip)p.skip=p.skip.filter(k=>k!==usk.dataset.unskip);save();renderCheck();return}
  const cx=e.target.closest('[data-cx]');if(cx){const p=pdRec(false);if(p)lEntry(p.id,+cx.dataset.cx,false);return}
  if(e.target.closest('#ckAdd')){const p=pdRec(true),pr=payRef();p.items.push({t:'Living cost',n:'',acct:pr?refLabel(pr):'',a:0,note:''});save();lEntry(p.id,p.items.length-1,true);return}
  if(e.target.closest('#payPickT')){const c=$('payPick');c.hidden=!c.hidden;return}
  const pa=e.target.closest('[data-pa]');if(pa){s.payAcct={a:pa.dataset.pa,sub:pa.dataset.pu||null};save();renderCheck();toast('Pay goes into '+refLabel(payRef()));return}
  const b=e.target.closest('[data-ck]');if(!b)return;const k=b.dataset.ck,{L}=ckPlan(),x=L.find(y=>y.key===k);if(!x)return;
  const p=pdRec(true),pr=payRef();
  if(k==='pay'){if(p.payMv){undoMove(p.payMv);p.payMv=null}else{p.payMv=moveMoney({to:pr,amt:x.a,why:'Salary',t:'Income',noLog:true});if(navigator.vibrate)try{navigator.vibrate(8)}catch(_){}}}
  else{const ix=p.items.findIndex(y=>y.key===k);
  if(ix>=0){const it=p.items[ix];if(it.mv)undoMove(it.mv);else p.items.splice(ix,1);if(it.dl!=null&&s.loans[it.dl]){s.loans[it.dl].paid=Math.max(0,num(s.loans[it.dl].paid)-1)}}
  else{moveMoney({from:pr,to:destRef(x),amt:x.a,why:x.n,t:x.t,key:k,rec:p,dl:x.dl});
    if(x.dl!=null&&s.loans[x.dl]){const l=s.loans[x.dl];l.paid=num(l.paid)+1;if(num(l.total))l.paid=Math.min(l.paid,num(l.total))}
    if(navigator.vibrate)try{navigator.vibrate(8)}catch(_){}}}
  if(!p.items.length&&!num(p.net)&&!p.payMv&&!(p.skip&&p.skip.length))s.log=s.log.filter(y=>y!==p);
  save();try{trackSync()}catch(_){}renderCheck();
  const {L:L2}=ckPlan(),p2=pdRec(false);if(p2&&L2.length&&L2.every(y=>p2.items.find(z=>z.key===y.key)||(p2.skip||[]).includes(y.key)||(y.key==='pay'&&p2.payMv)))toast('Payday complete! 🎉')});
$('ckBody').addEventListener('input',e=>{if(e.target.id!=='ckNet')return;const p=pdRec(true);syncNet(e.target.value,p);save();const t=lTot(p);const pe=document.querySelector('[data-ck=pay] em');if(pe)pe.textContent=peso2(num(p.net));$('ckOut').textContent=peso2(t.out);const l=$('ckLeft');if(!l.dataset.real){l.textContent=peso2(t.left);l.className=t.left<0?'neg':''}else{const pr=payRef(),a=s.bank[pr.i],v=pr.sj!=null&&hasSubs(a)?num(a.subs[pr.sj].bal):num(a.bal);l.textContent=peso2(v)}});
$('ckBody').addEventListener('change',e=>{if(e.target.id==='ckNet')renderCheck()});
/* Debts page */
function renderBills(){const r=calc(s.payday);debtRows(r);$('debtSum').textContent=r.loan?peso2(r.loan)+' this cutoff':'';
  $('loanNote').textContent=s.loans.length?'Checking a debt off in the payday checklist counts the payment automatically.':'Add loans and coop deductions that come out of each payday.';
  renderTrackers();try{renderDebtTime()}catch(e){console.error(e)}let left=0;s.loans.forEach(l=>{const i=debtInfo(l);if(i)left+=i.amt});
  $('billsSub').textContent=s.loans.length||ts.trackers.length?(left?peso(Math.round(left))+' left to pay':'All paid up')+' · '+(s.loans.length+ts.trackers.length)+' item'+(s.loans.length+ts.trackers.length===1?'':'s'):'Loans, installments and contributions.'}

/* ========== ME (profile sheet from the logo) ========== */
const pdEnd=(y,m)=>Math.min(30,new Date(y,m+1,0).getDate());
function paydaysFrom(start,count){const out=[];let y=start.getFullYear(),m=start.getMonth(),guard=0;const t0=new Date(start.getFullYear(),start.getMonth(),start.getDate()).getTime();
  while(out.length<count&&guard++<600){for(const dt of paydaysInMonth(y,m)){if(dt.getTime()>=t0&&out.length<count)out.push(dt)}m++;if(m>11){m=0;y++}}return out}
const whichPd=d=>iso(d);
function debtInfo(l){const left=debtLeft(l);if(left<=0)return null;let n=0,amt=0,last=null;
  for(const d of paydaysFrom(new Date(),400)){const a=amountFor(l,whichPd(d));if(a>0){amt+=a;n++;last=d;
    if(l.w==='Split'?n>=left*perMonth()-1e-9:n>=left)break}}return {amt:Math.max(amt-num(l.cr),0),last}}
function meData(){const now=new Date(),next=paydaysFrom(now,1)[0],days=Math.round((new Date(next.getFullYear(),next.getMonth(),next.getDate())-new Date(now.getFullYear(),now.getMonth(),now.getDate()))/864e5);
  const worth=s.bank.length?bankTotal():s.accts.reduce((a,g)=>a+num(g.b),0);
  /* emergency fund: money in accounts marked "Emergency fund" counts automatically; otherwise the goal's saved amount */
  const ef=s.accts.find(g=>/emerg/i.test(g.n||''))||s.accts[0]||null,efAc=s.bank.filter(a=>/emerg/i.test(a.role||'')||/emerg/i.test(a.n||''));
  const efL=ef&&linksOf(ef).length,efSaved=efL?goalSaved(ef):efAc.length?efAc.reduce((x,a)=>x+bankPHP(a),0):ef?num(ef.b):0,efp=ef&&num(ef.g)?Math.min(efSaved/num(ef.g),1):0;
  const efFrom=efL?goalFrom(ef):efAc.length?efAc.map(a=>String(a.n||'').replace(/\s*\(.*\)\s*/,'')).join(' + '):'';
  let dAmt=0,dLast=null,anyDone=false;s.loans.forEach(l=>{if(num(l.total)&&debtLeft(l)===0)anyDone=true;const i=debtInfo(l);if(i){dAmt+=i.amt;if(!dLast||i.last>dLast)dLast=i.last}});
  const L=sortedLog(),last=L[0],lt=last?lTot(last):null,rate=lt&&lt.inc>0?(lt.by['Savings']||0)/lt.inc:null;
  return {next,days,worth,ef,efp,efSaved,efFrom,dAmt,dLast,anyDone,last,rate}}
function renderMe(){const m=meData(),hr=new Date().getHours(),greet=hr<12?'Good morning':hr<18?'Good afternoon':'Good evening';
  const mask=v=>hidden?'••••••':v,CIR=2*Math.PI*26;
  const badges=[['First payday logged',s.log.length>0],['Accounts set up',s.bank.length>=3],['Emergency fund 50%',m.efp>=.5],['Emergency fund 75%',m.efp>=.75],['Emergency fund full',m.efp>=1],['A debt paid off',m.anyDone],['Debt-free',s.loans.length>0&&s.loans.every(l=>debtLeft(l)===0)]];
  const got=badges.filter(b=>b[1]).length;
  $('meBody').innerHTML=`<div class="me-hero"><div class="me-av">${avHTML('<svg viewBox="0 0 648 720" aria-hidden="true"><path d="'+ICONS_D+'" fill="#fff"/></svg>')}</div><div>${firstName()?`<small>${greet},</small><b>${escapeHTML(firstName())}</b>`:`<small>Welcome</small><b>${greet}</b>`}${firstName()?'':'<button type="button" class="me-name" data-me="name">Add your name ›</button>'}<span>Next payday <em>${dLong(m.next)}</em> · ${m.days===0?'today':m.days===1?'tomorrow':'in '+m.days+' days'}</span></div></div>
  <div class="me-grid">
    <div class="me-c wide"><span>Net worth</span><b>${mask(peso2(m.worth))}</b><small>${s.bank.length?'All '+s.bank.length+' accounts'+(s.balAt?' · as of '+dShort(T.parse(s.balAt)):''):'Add accounts in Money to see this'}</small></div>
    <div class="me-c ring"><div class="rw"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="26"/><circle cx="32" cy="32" r="26" stroke-dasharray="${CIR}" stroke-dashoffset="${CIR*(1-m.efp)}"/></svg><b>${m.ef?Math.round(m.efp*100)+'%':'—'}</b></div><span>Emergency fund</span><small>${m.ef?mask(peso(m.efSaved))+' of '+peso(m.ef.g):'Add an Emergency fund goal'}</small>${m.efFrom?`<small class="from">${escapeHTML(m.efFrom)}</small>`:''}</div>
    <div class="me-c"><span>Debts left</span><b>${m.dAmt?mask(peso(Math.round(m.dAmt))):'₱0'}</b><small>${m.dLast?'Free by '+m.dLast.toLocaleDateString('en-GB',{month:'short',year:'numeric'}):s.loans.length?'All paid off':'No debts added'}</small></div>
    <div class="me-c"><span>Saved last payday</span><b>${m.rate==null?'—':Math.round(m.rate*100)+'%'}</b><small>${m.last?'of pay · '+dShort(T.parse(m.last.date)||new Date()):'Log a payday to see this'}</small></div>
    <div class="me-c wide row"><div><span>Paydays logged</span><small>${s.log.length?'Keep logging every payday':'Start after your next pay'}</small></div><b>${s.log.length}</b></div>
  </div>
  <p class="cap">Milestones · ${got} of ${badges.length}</p>
  <div class="me-badges">${badges.map(([t,ok])=>`<span class="${ok?'ok':''}">${ok?'★':'☆'} ${t}</span>`).join('')}</div>
  <p class="cap">Quick actions</p>
  <div class="me-acts">
    <button type="button" data-me="log"><i>${ICONS.logi}</i>Payday checklist</button>
    <button type="button" data-me="acct"><i>${ICONS.bank}</i>Add account</button>
    <button type="button" data-me="hide"><i>${ICONS[hidden?'eye':'eyeoff']||ICONS.eyeoff}</i>${hidden?'Show balance':'Hide balance'}</button>
    <button type="button" data-me="plan"><i>${ICONS.pie||ICONS.target}</i>Payday plan</button>
    <button type="button" data-me="export"><i>${ICONS.down}</i>Export backup</button>
    <button type="button" data-me="settings"><i>${ICONS.gear||ICONS.reset}</i>Settings</button>
  </div>`}
function openMe(){renderMe();openSheet('meSheet')}
$('meBtn').addEventListener('click',openMe);$('meBtn2').addEventListener('click',openMe);
$('meBody').addEventListener('click',e=>{const b=e.target.closest('[data-me]');if(!b)return;const k=b.dataset.me;
  if(k==='hide'){toggleHide();renderMe();return}
  if(k==='export'){$('bdExport').click();return}
  closeSheet(true);
  if(k==='log'){show('payday');pyPane('check')}else if(k==='acct'){show('wallet');wallet('accts');setTimeout(addAcct,60)}else if(k==='settings')show('settings');else if(k==='name'){show('settings');setTimeout(()=>{const i=$('setName');if(i){i.scrollIntoView({block:'center'});i.focus()}},80)}else if(k==='plan')show('plan')});


/* ========== SWIPE TO DELETE (like Messages): drag a row left; drag far or tap the red button to delete ========== */
const SWIPE_SEL='[data-li],[data-lp],[data-eb],[data-ed],[data-eg],[data-ea],[data-cx],[data-tid]';
function swipeDelete(row){
  if(row.dataset.li!==undefined&&lv){const p=lget(lv.id),it=p&&p.items[+row.dataset.li];if(!it)return;if(it.mv)undoMove(it.mv);else p.items.splice(+row.dataset.li,1);if(it.dl!=null&&s.loans[it.dl])s.loans[it.dl].paid=Math.max(0,num(s.loans[it.dl].paid)-1);save();lDetail(p.id);toast('Deleted'+(it.mv?' · balances restored':''));return}
  if(row.dataset.cx!==undefined){const p=pdRec(false),it=p&&p.items[+row.dataset.cx];if(!it)return;if(it.mv)undoMove(it.mv);else p.items.splice(+row.dataset.cx,1);save();renderCheck();toast('Deleted');return}
  if(row.dataset.lp!==undefined){const p=lget(row.dataset.lp);if(!p)return;ask('Delete this payday?','All its entries go too'+(p.items.some(x=>x.mv)||p.payMv?', and the balances they changed go back.':'.'),'Delete').then(ok=>{if(!ok)return swipeReset();p.items.filter(x=>x.mv).forEach(x=>undoMove(x.mv));if(p.payMv)undoMove(p.payMv);s.log=s.log.filter(x=>x!==p);save();render();toast('Payday deleted')});return}
  if(row.dataset.eb!==undefined){const i=+row.dataset.eb,n=s.bills[i]&&s.bills[i].n;s.bills.splice(i,1);changed();toast('Deleted '+(n||'bill'));return}
  const conf=(title,sub,go)=>ask(title,sub,'Delete').then(ok=>{if(ok)go();else swipeReset()});
  if(row.dataset.ed!==undefined){const i=+row.dataset.ed;conf('Delete '+(s.loans[i].n||'this debt')+'?','It will stop showing in your payday checklist.',()=>{s.loans.splice(i,1);changed();toast('Debt deleted')});return}
  if(row.dataset.eg!==undefined){const i=+row.dataset.eg;conf('Delete '+(s.accts[i].n||'this goal')+'?','Its saved amount and target will be removed.',()=>{s.accts.splice(i,1);splitRows();changed();toast('Goal deleted')});return}
  if(row.dataset.ea!==undefined){const i=+row.dataset.ea;conf('Delete '+(s.bank[i].n||'this account')+'?','Its balance and history will be removed from your total.',()=>{s.bank.splice(i,1);changed();toast('Account deleted')});return}
  if(row.dataset.tid!==undefined){const t=ts.trackers.find(x=>x.id===row.dataset.tid);if(!t)return;conf('Delete '+t.name+'?','The tracker and all its payments will be removed.',()=>{ts.trackers=ts.trackers.filter(x=>x.id!==t.id);tsave();toast('Tracker deleted')})}
}
/* ========== SWIPE RIGHT TO DUPLICATE: drag a bill, debt, goal, account or tracker right ========== */
const DUP_SEL='[data-eb],[data-ed],[data-eg],[data-ea],[data-tid]';
const cpName=n=>{n=String(n||'').trim();return n?n+' (copy)':'Copy'};
function shiftAfter(prefix,i,by){const map={};for(let j=0;j<400;j++)map[j]=j>i?j+by:j;remapIdx(prefix,map)}
function swipeDup(row){let undo,open,nm;
  if(row.dataset.eb!==undefined){const i=+row.dataset.eb,o=s.bills[i];if(!o)return;const c=JSON.parse(JSON.stringify(o));c.n=cpName(o.n);nm=o.n;s.bills.splice(i+1,0,c);shiftAfter('b',i,1);
    undo=()=>{const k=s.bills.indexOf(c);if(k<0)return;s.bills.splice(k,1);shiftAfter('b',k-1,-1);changed()};open=()=>editBill(s.bills.indexOf(c))}
  else if(row.dataset.ed!==undefined){const i=+row.dataset.ed,o=s.loans[i];if(!o)return;const c=JSON.parse(JSON.stringify(o));c.n=cpName(o.n);c.paid=0;delete c.xp;delete c.cr;nm=o.n;s.loans.splice(i+1,0,c);shiftAfter('l',i,1);
    undo=()=>{const k=s.loans.indexOf(c);if(k<0)return;s.loans.splice(k,1);shiftAfter('l',k-1,-1);changed()};open=()=>editDebt(s.loans.indexOf(c))}
  else if(row.dataset.eg!==undefined){const i=+row.dataset.eg,o=s.accts[i];if(!o)return;const c=JSON.parse(JSON.stringify(o));c.n=cpName(o.n);c.b=0;nm=o.n;s.accts.splice(i+1,0,c);
    undo=()=>{const k=s.accts.indexOf(c);if(k<0)return;s.accts.splice(k,1);splitRows();changed()};open=()=>editGoal(s.accts.indexOf(c))}
  else if(row.dataset.ea!==undefined){const i=+row.dataset.ea,o=s.bank[i];if(!o)return;
    /* a copied account starts at zero so your total is not counted twice */
    const c={n:cpName(o.n),role:o.role||'',cur:o.cur||'PHP',bal:0,hist:[]};if(o.subs)c.subs=o.subs.map(u=>({n:u.n,bal:0}));nm=o.n;s.bank.splice(i+1,0,c);
    undo=()=>{const k=s.bank.indexOf(c);if(k<0)return;s.bank.splice(k,1);changed()};open=()=>editAcct(s.bank.indexOf(c),false)}
  else if(row.dataset.tid!==undefined){const o=ts.trackers.find(x=>x.id===row.dataset.tid);if(!o)return;const c=JSON.parse(JSON.stringify(o));c.id=Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,8);c.name=cpName(o.name);c.payments={};c.paid={};nm=o.name;
    ts.trackers.splice(ts.trackers.indexOf(o)+1,0,c);tsave();toast('Copied '+nm+' (no payments)',{label:'Undo',fn:()=>{ts.trackers=ts.trackers.filter(x=>x!==c);tsave();toast('Copy removed')}});return}
  else return;
  changed();if(row.dataset.eg!==undefined)try{splitRows()}catch(_){}
  setTimeout(()=>{try{open()}catch(_){}toast('Copied '+(nm||'item')+'. Rename it here.',{label:'Undo',fn:()=>{try{closeSheet()}catch(_){}undo();toast('Copy removed')}})},60)}
let sw=null,swOpen=null,swEat=false;
function swWrap(row){let wrap=row.parentNode.classList.contains('swp')?row.parentNode:null;
  if(!wrap){wrap=document.createElement('div');wrap.className='swp';row.parentNode.insertBefore(wrap,row);wrap.appendChild(row);
    const a=document.createElement('button');a.type='button';a.className='swp-act';a.setAttribute('aria-label','Delete');a.innerHTML=ICONS.trash||'🗑';wrap.appendChild(a);
    if(row.matches(DUP_SEL)){const d=document.createElement('button');d.type='button';d.className='swp-dup';d.setAttribute('aria-label','Duplicate');d.innerHTML=ICONS.copy;wrap.appendChild(d)}}
  return wrap}
function swipeReset(){if(!swOpen)return;const {row,wrap}=swOpen;row.style.transition='transform .3s cubic-bezier(.2,.8,.2,1)';row.style.transform='';
  wrap.querySelectorAll('.swp-act,.swp-dup').forEach(a=>{a.style.transition='width .3s cubic-bezier(.2,.8,.2,1)';a.style.width='0px'});
  setTimeout(()=>{if(wrap.parentNode){wrap.parentNode.insertBefore(row,wrap);wrap.remove()}row.style.transition='';row.style.transform=''},310);swOpen=null}
function swUnwrap(s2){const r=s2.row;swOpen=null;if(s2.wrap.parentNode){s2.wrap.parentNode.insertBefore(r,s2.wrap);s2.wrap.remove()}r.style.transform='';return r}
document.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')return;const row=e.target.closest(SWIPE_SEL);
  if(swOpen&&!e.target.closest('.swp')){swipeReset();swEat=true;return}
  if(!row||e.target.closest('.swp-act')||e.target.closest('.swp-dup'))return;if(swOpen&&swOpen.row!==row)swipeReset();sw={row,x:e.clientX,y:e.clientY,dx:0,on:false,id:e.pointerId}},true);
document.addEventListener('pointermove',e=>{if(!sw||e.pointerId!==sw.id||(dg&&dg.on))return;const dx=e.clientX-sw.x,dy=e.clientY-sw.y;
  if(!sw.on){if(Math.abs(dy)>10&&Math.abs(dy)>Math.abs(dx)){sw=null;return}
    const open=swOpen&&swOpen.row===sw.row?swOpen.dir:0,canDup=sw.row.matches(DUP_SEL);
    if(Math.abs(dx)>10&&Math.abs(dx)>Math.abs(dy)&&(dx<0||canDup||open<0)){sw.on=true;sw.dir=open||(dx<0?-1:1);
      sw.wrap=swWrap(sw.row);sw.w=sw.row.offsetWidth;sw.base=open?open*96:0;swOpen=null}else return}
  let x=sw.base+dx;if(sw.dir<0)x=Math.min(0,x);else x=Math.max(0,x);sw.dx=x;sw.row.style.transition='none';sw.row.style.transform=`translateX(${x}px)`;
  const act=sw.wrap.querySelector(sw.dir<0?'.swp-act':'.swp-dup');if(!act)return;act.style.transition='none';act.style.width=Math.max(0,Math.abs(x)-8)+'px';act.classList.toggle('full',Math.abs(x)>sw.w*.55)},{passive:true});
function swEnd(){if(!sw)return;const s2=sw;sw=null;if(!s2.on)return;swEat=Date.now();const dir=s2.dir,act=s2.wrap.querySelector(dir<0?'.swp-act':'.swp-dup'),ax=Math.abs(s2.dx);
  if(ax>s2.w*.55){s2.row.style.transition='transform .2s ease';s2.row.style.transform=`translateX(${dir*s2.w}px)`;act.style.transition='width .2s ease';act.style.width=(s2.w-8)+'px';swOpen={row:s2.row,wrap:s2.wrap,dir};
    if(navigator.vibrate)try{navigator.vibrate(10)}catch(_){}setTimeout(()=>{const r=swUnwrap(s2);if(dir<0)swipeDelete(r);else swipeDup(r)},200)}
  else if(ax>60){s2.row.style.transition='transform .3s cubic-bezier(.2,.8,.2,1)';s2.row.style.transform=`translateX(${dir*96}px)`;act.style.transition='width .3s cubic-bezier(.2,.8,.2,1)';act.style.width='88px';act.classList.remove('full');swOpen={row:s2.row,wrap:s2.wrap,dir}}
  else{swOpen={row:s2.row,wrap:s2.wrap,dir};swipeReset()}}
document.addEventListener('pointerup',swEnd,true);document.addEventListener('pointercancel',swEnd,true);
document.addEventListener('click',e=>{const a=e.target.closest('.swp-act,.swp-dup');if(a){e.preventDefault();e.stopPropagation();swEat=false;const r=a.parentNode.querySelector(SWIPE_SEL);swOpen=null;a.parentNode.parentNode.insertBefore(r,a.parentNode);a.parentNode.remove();r.style.transform='';if(a.classList.contains('swp-dup'))swipeDup(r);else swipeDelete(r);return}
  if(swEat){const t=swEat;swEat=false;if(t===true||Date.now()-t<450){e.preventDefault();e.stopPropagation()}}},true);

/* ========== LONG-PRESS TO REARRANGE: hold a row, then drag it up or down ========== */
function remapIdx(prefix,map){s.log.forEach(p=>p.items.forEach(x=>{if(x.key&&x.key[0]===prefix&&/^\w\d+$/.test(x.key)){const o=+x.key.slice(1);if(map[o]!=null)x.key=prefix+map[o]}
  if(prefix==='l'&&x.dl!=null&&map[x.dl]!=null)x.dl=map[x.dl]}))}
const DRAG={
  '[data-ea]':{arr:()=>s.bank,done:()=>changed()},
  '[data-eg]':{arr:()=>s.accts,done:()=>{splitRows();changed()}},
  '[data-eb]':{arr:()=>s.bills,remap:'b',done:()=>changed()},
  '[data-ed]':{arr:()=>s.loans,remap:'l',done:()=>changed()},
  '[data-tid]':{arr:()=>ts.trackers,done:()=>tsave()},
  '[data-li]':{arr:()=>{const p=lv&&lget(lv.id);return p?p.items:null},done:()=>{save();lv&&lDetail(lv.id)}}};
let dg=null,dgTimer=null;
function dgSel(row){return Object.keys(DRAG).find(k=>row.matches(k))}
document.addEventListener('touchstart',e=>{if(e.touches.length!==1)return;const row=e.target.closest(Object.keys(DRAG).join(','));if(!row||row.closest('.swp'))return;
  const k=dgSel(row),list=row.parentNode,rows=[...list.children].filter(r=>r.matches(k));if(rows.length<2)return;
  const t=e.touches[0];dg={row,k,list,rows,y0:t.clientY,x0:t.clientX,on:false};
  clearTimeout(dgTimer);dgTimer=setTimeout(()=>{if(!dg||sw&&sw.on)return;dg.on=true;swEat=true;sw=null;
    dg.from=dg.rows.indexOf(row);dg.to=dg.from;dg.tops=dg.rows.map(r=>r.getBoundingClientRect().top);dg.hs=dg.rows.map(r=>r.getBoundingClientRect().height);
    document.body.classList.add('dragging');row.classList.add('lifted');dg.rows.forEach(r=>{if(r!==row)r.style.transition='transform .22s cubic-bezier(.2,.8,.2,1)'});
    if(navigator.vibrate)try{navigator.vibrate(12)}catch(_){}},420)},{passive:true});
document.addEventListener('touchmove',e=>{if(!dg)return;const t=e.touches[0];
  if(!dg.on){if(Math.hypot(t.clientX-dg.x0,t.clientY-dg.y0)>8){clearTimeout(dgTimer);dg=null}return}
  e.preventDefault();const dy=t.clientY-dg.y0;dg.row.style.transform=`translateY(${dy}px) scale(1.03)`;
  const mid=dg.tops[dg.from]+dg.hs[dg.from]/2+dy;let to=dg.from;
  dg.rows.forEach((r,i)=>{const c=dg.tops[i]+dg.hs[i]/2;if(i<dg.from&&mid<c)to=Math.min(to,i);if(i>dg.from&&mid>c)to=Math.max(to,i)});
  if(to!==dg.to){dg.to=to;if(navigator.vibrate)try{navigator.vibrate(5)}catch(_){}
    const H=dg.hs[dg.from];dg.rows.forEach((r,i)=>{if(r===dg.row)return;let y=0;if(dg.from<to&&i>dg.from&&i<=to)y=-H;if(dg.from>to&&i<dg.from&&i>=to)y=H;r.style.transform=y?`translateY(${y}px)`:''})}},{passive:false});
function dgEnd(){clearTimeout(dgTimer);if(!dg)return;const d=dg;dg=null;if(!d.on)return;document.body.classList.remove('dragging');setTimeout(()=>{swEat=false},400);
  const H=d.hs[d.from],target=d.tops[d.to]-d.tops[d.from]+(d.to>d.from?d.hs[d.to]-H:0);
  d.row.style.transition='transform .22s cubic-bezier(.2,.8,.2,1)';d.row.style.transform=`translateY(${target}px)`;
  setTimeout(()=>{d.row.classList.remove('lifted');d.rows.forEach(r=>{r.style.transition='';r.style.transform=''});
    if(d.to===d.from)return;const conf=DRAG[d.k],arr=conf.arr();if(!arr)return;
    const idx=arr.map((_,i)=>i),[m]=idx.splice(d.from,1);idx.splice(d.to,0,m);const [item]=arr.splice(d.from,1);arr.splice(d.to,0,item);
    if(conf.remap){const map={};idx.forEach((old,nw)=>map[old]=nw);remapIdx(conf.remap,map)}
    conf.done();toast('Order saved')},230)}
document.addEventListener('touchend',dgEnd,{passive:true});document.addEventListener('touchcancel',dgEnd,{passive:true});
document.addEventListener('contextmenu',e=>{if(e.target.closest(Object.keys(DRAG).join(',')))e.preventDefault()});
/* ========== DESKTOP: hover tools, mouse drag, right-click menu, Delete key ========== */
const FINE=matchMedia('(hover:hover) and (pointer:fine)');
function rowReorder(k,from,to){const conf=DRAG[k],arr=conf&&conf.arr();if(!arr||to<0||to>=arr.length||from===to)return false;
  const idx=arr.map((_,i)=>i),[m]=idx.splice(from,1);idx.splice(to,0,m);const [item]=arr.splice(from,1);arr.splice(to,0,item);
  if(conf.remap){const map={};idx.forEach((old,nw)=>map[old]=nw);remapIdx(conf.remap,map)}conf.done();return true}
function rowInfo(row){const k=dgSel(row);if(!k)return null;const rows=[...row.parentNode.children].filter(r=>r.matches(k));return {k,rows,i:rows.indexOf(row)}}
function rowName(row){const b=row.querySelector('b');return b?b.textContent.trim():'this item'}
/* one click from the hover tools still asks first for the items that the swipe deletes without asking */
function deskDelete(row){if(row.dataset.eb!==undefined||row.dataset.cx!==undefined||row.dataset.li!==undefined){ask('Delete '+rowName(row)+'?','You can add it again any time.','Delete').then(ok=>{if(ok)swipeDelete(row)})}else swipeDelete(row)}
let rt=null,rtRow=null;
function rtEl(){if(rt)return rt;rt=document.createElement('div');rt.id='rowTools';rt.innerHTML=`<button type="button" class="rt-grip" title="Drag to reorder" aria-label="Drag to reorder"><svg viewBox="0 0 24 24" fill="currentColor"><circle cx="9" cy="6" r="1.6"/><circle cx="15" cy="6" r="1.6"/><circle cx="9" cy="12" r="1.6"/><circle cx="15" cy="12" r="1.6"/><circle cx="9" cy="18" r="1.6"/><circle cx="15" cy="18" r="1.6"/></svg></button><button type="button" class="rt-dup" title="Duplicate" aria-label="Duplicate">${ICONS.copy}</button><button type="button" class="rt-del" title="Delete" aria-label="Delete">${ICONS.trash}</button>`;
  document.body.appendChild(rt);
  rt.addEventListener('mouseleave',e=>{if(!rtRow||!rtRow.contains(e.relatedTarget))rtHide()});
  rt.querySelector('.rt-dup').addEventListener('click',e=>{e.stopPropagation();const r=rtRow;rtHide();if(r)swipeDup(r)});
  rt.querySelector('.rt-del').addEventListener('click',e=>{e.stopPropagation();const r=rtRow;rtHide();if(r)deskDelete(r)});
  rt.querySelector('.rt-grip').addEventListener('pointerdown',e=>{if(!rtRow||e.button!==0)return;e.preventDefault();mDragStart(rtRow,e)});
  return rt}
function rtShow(row){if(!FINE.matches||dg||document.body.classList.contains('dragging'))return;const el=rtEl(),r=row.getBoundingClientRect(),info=rowInfo(row);
  const ng=!info||info.rows.length<2;el.classList.toggle('nogrip',ng);el.classList.toggle('nodup',!row.matches(DUP_SEL));row.classList.toggle('rt-nd',!row.matches(DUP_SEL));rtRow=row;row.classList.add('rt-on');row.classList.toggle('rt-1',ng);
  el.style.top=(r.top+r.height/2)+'px';el.style.left=(r.right-8)+'px';el.classList.add('on')}
function rtHide(){if(rtRow)rtRow.classList.remove('rt-on','rt-1','rt-nd');rtRow=null;if(rt)rt.classList.remove('on')}
document.addEventListener('mouseover',e=>{if(!FINE.matches)return;const row=e.target.closest&&e.target.closest(SWIPE_SEL);if(row&&row!==rtRow){rtHide();rtShow(row)}});
document.addEventListener('mouseout',e=>{if(!rtRow)return;const to=e.relatedTarget;if(to&&(rtRow.contains(to)||(rt&&rt.contains(to))))return;if(e.target.closest&&e.target.closest(SWIPE_SEL)===rtRow)rtHide()});
addEventListener('scroll',rtHide,true);addEventListener('resize',rtHide);
/* drag with the mouse (grip): same feel as the phone's hold-and-drag */
function mDragStart(row,e){const info=rowInfo(row);if(!info||info.rows.length<2)return;rtHide();
  dg={row,k:info.k,list:row.parentNode,rows:info.rows,y0:e.clientY,x0:e.clientX,on:true,mouse:true,z:parseFloat(getComputedStyle(document.querySelector('.app')).zoom)||1};
  dg.from=info.i;dg.to=dg.from;dg.tops=dg.rows.map(r=>r.getBoundingClientRect().top);dg.hs=dg.rows.map(r=>r.getBoundingClientRect().height);
  document.body.classList.add('dragging');row.classList.add('lifted');dg.rows.forEach(r=>{if(r!==row)r.style.transition='transform .22s cubic-bezier(.2,.8,.2,1)'});swEat=true}
document.addEventListener('pointermove',e=>{if(!dg||!dg.mouse)return;const dy=e.clientY-dg.y0;dg.row.style.transform=`translateY(${dy/dg.z}px) scale(1.02)`;
  const mid=dg.tops[dg.from]+dg.hs[dg.from]/2+dy;let to=dg.from;
  dg.rows.forEach((r,i)=>{const c=dg.tops[i]+dg.hs[i]/2;if(i<dg.from&&mid<c)to=Math.min(to,i);if(i>dg.from&&mid>c)to=Math.max(to,i)});
  if(to!==dg.to){dg.to=to;const H=dg.hs[dg.from];dg.rows.forEach((r,i)=>{if(r===dg.row)return;let y=0;if(dg.from<to&&i>dg.from&&i<=to)y=-H;if(dg.from>to&&i<dg.from&&i>=to)y=H;r.style.transform=y?`translateY(${y/dg.z}px)`:''})}});
document.addEventListener('pointerup',()=>{if(dg&&dg.mouse)dgEnd()});
/* right-click menu */
let cm=null;
function cmHide(){if(cm){cm.remove();cm=null}}
document.addEventListener('contextmenu',e=>{if(!FINE.matches)return;const row=e.target.closest(SWIPE_SEL);if(!row)return;e.preventDefault();cmHide();rtHide();
  const info=rowInfo(row),opts=[['edit','Open']];if(info&&info.rows.length>1){if(info.i>0)opts.push(['up','Move up']);if(info.i<info.rows.length-1)opts.push(['down','Move down'])}if(row.matches(DUP_SEL))opts.push(['dup','Duplicate']);opts.push(['del','Delete']);
  cm=document.createElement('div');cm.id='ctxMenu';cm.setAttribute('role','menu');cm.innerHTML=opts.map(([k,l])=>`<button type="button" role="menuitem" data-cm="${k}" class="${k==='del'?'bad':''}">${l}</button>`).join('');document.body.appendChild(cm);
  const w=cm.offsetWidth,h=cm.offsetHeight;cm.style.left=Math.min(e.clientX,innerWidth-w-8)+'px';cm.style.top=Math.min(e.clientY,innerHeight-h-8)+'px';
  cm.addEventListener('click',ev=>{const b=ev.target.closest('[data-cm]');if(!b)return;const k=b.dataset.cm;cmHide();
    if(k==='edit')row.click();else if(k==='dup')swipeDup(row);else if(k==='del')deskDelete(row);else if(info&&rowReorder(info.k,info.i,info.i+(k==='up'?-1:1)))toast('Order saved')});
  cm.querySelector('button').focus()});
document.addEventListener('pointerdown',e=>{if(cm&&!e.target.closest('#ctxMenu'))cmHide()},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&cm){cmHide();return}
  if(cm&&(e.key==='ArrowDown'||e.key==='ArrowUp')){e.preventDefault();const bs=[...cm.querySelectorAll('button')],i=bs.indexOf(document.activeElement);bs[(i+(e.key==='ArrowDown'?1:-1)+bs.length)%bs.length].focus();return}
  /* keyboard: Delete removes the focused row, Alt+Up/Down moves it */
  const row=document.activeElement&&document.activeElement.matches&&document.activeElement.matches(SWIPE_SEL)?document.activeElement:null;if(!row)return;
  if(e.key==='Delete'||e.key==='Backspace'){e.preventDefault();deskDelete(row)}
  else if(e.altKey&&(e.key==='ArrowUp'||e.key==='ArrowDown')){const info=rowInfo(row);if(info&&rowReorder(info.k,info.i,info.i+(e.key==='ArrowUp'?-1:1))){e.preventDefault();toast('Order saved')}}});
/* ========== PROFILE: your name and picture (each person who opens the link sets their own) ========== */
const meName=()=>String((s.me&&s.me.name)||'').trim();
const firstName=()=>meName().split(/\s+/)[0]||'';
const initials=()=>{const w=meName().split(/\s+/).filter(Boolean);return ((w[0]||'')[0]||'')+((w.length>1?w[w.length-1][0]:'')||'')};
function avHTML(logo){return s.me&&s.me.av==='di'?logo:`<span class="av-in">${escapeHTML(initials().toUpperCase())||'<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="7.5" r="4.5"/><rect x="3.5" y="14" width="17" height="7.5" rx="3.75"/></svg>'}</span>`}
const AV0={};
function applyProfile(){const n=meName();document.title='Budget'+(n?' · '+n:'');
  ['meBtn','meBtn2'].forEach(id=>{const b=$(id);if(!b)return;const av=id==='meBtn'?b:b.querySelector('.av');if(!av)return;if(AV0[id]==null)AV0[id]=av.innerHTML;av.innerHTML=avHTML(AV0[id])});
  const sm=document.querySelector('.tb-brand small');if(sm){sm.textContent=n||'Add your name';sm.classList.toggle('muted',!n)}
  const inp=$('setName');if(inp&&document.activeElement!==inp)inp.value=n;
  document.querySelectorAll('[data-av]').forEach(b=>b.classList.toggle('on',b.dataset.av===((s.me&&s.me.av)||'init')))}
document.addEventListener('input',e=>{if(e.target.id!=='setName')return;s.me=s.me||{av:'init'};s.me.name=e.target.value;save();applyProfile()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-av]');if(!b)return;s.me=s.me||{name:''};s.me.av=b.dataset.av;save();applyProfile();toast(b.dataset.av==='di'?'Using the logo':'Using your initials')});
/* ========== PAY SCHEDULE settings ========== */
function payDesc(){const P=pay(),lo=Math.min(P.d1,P.d2),hi=Math.max(P.d1,P.d2);
  return P.t==='semi'?'Twice a month · '+ord(lo)+' & '+(hi>=31?'end of month':ord(hi)):P.t==='monthly'?'Monthly · every '+(P.d1>=31?'end of month':ord(P.d1)):PAYT[P.t]+(P.a?' · from '+dShort(T.parse(P.a)):'')}
function renderPaySet(){const box=$('payFields');if(!box)return;const P=pay();
  document.querySelectorAll('[data-pt]').forEach(b=>b.classList.toggle('on',b.dataset.pt===P.t));
  const nx=paydaysFrom(new Date(),3);$('payNext').textContent='Next: '+nx.map(d=>dShort(d)).join(' · ');
  const dayF=(id,lbl,v,hint)=>`<label class="fld"><span>${lbl}</span><div class="in"><input type="number" inputmode="numeric" min="1" max="31" id="${id}" value="${v}"><em>${hint||'day'}</em></div></label>`;
  box.innerHTML=P.t==='semi'?`<div class="g2">${dayF('payD1','First payday',P.d1)}${dayF('payD2','Second payday',P.d2)}</div><p class="note">Short months use their last day (30 becomes 28 in February). Use 31 for the very last day.</p>`
    :P.t==='monthly'?`${dayF('payD1','Payday',P.d1)}<p class="note">Use 31 for the very last day of each month.</p>`
    :`<label class="fld"><span>A recent payday</span><div class="in"><input type="date" id="payA" value="${escapeHTML(P.a)}"></div></label><p class="note">Pick any payday you already got. The app counts every ${P.t==='weekly'?'7':'14'} days from it.</p>`;
  const pi=$('payInfo');if(pi)pi.innerHTML=escapeHTML(payDesc())+' · <button type="button" class="lnk" data-go="settings">Change</button>'}
function setPay(ch){s.pay=Object.assign({},pay(),ch);pdPicked=false;save();renderPaySet();render()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-pt]');if(!b)return;const ch={t:b.dataset.pt};if((ch.t==='weekly'||ch.t==='biweekly')&&!pay().a)ch.a=iso(new Date());setPay(ch);toast(PAYT[ch.t])});
document.addEventListener('change',e=>{const id=e.target.id;if(id==='payD1'||id==='payD2'){const v=Math.min(31,Math.max(1,parseInt(e.target.value,10)||0));if(!v)return renderPaySet();setPay(id==='payD1'?{d1:v}:{d2:v})}else if(id==='payA'&&e.target.value)setPay({a:e.target.value})});
/* ========== DESKTOP BENTO: every card earns its space (≥1100px wide) ========== */
const DK=matchMedia('(min-width:1100px)');
const pesoDk=(v,mask)=>{if(mask)return '••••••';const n=Number(v)||0,s2=Math.abs(n).toLocaleString('en-PH',{minimumFractionDigits:2,maximumFractionDigits:2}),[w,d]=s2.split('.');return `${n<0?'−':''}₱${w}<span class="dec">.${d}</span>`};
const chg=(a,b)=>{if(!b)return '';const p=Math.round((a-b)/Math.abs(b)*100);if(!isFinite(p)||!p)return '';return `<span class="chg ${p>0?'up':'dn'}">${p>0?'▲':'▼'} ${Math.abs(p)}%</span>`};
let dkMoved=null;
function dkMount(){const sec=document.querySelector('[data-pg=home]');if(!sec)return;
  if(DK.matches&&!dkMoved){
    const g=document.createElement('div');g.className='ws';g.id='dkGrid';
    g.innerHTML=`<header class="ws-top"><div class="ws-stat" id="wsStat"></div><button type="button" class="ws-me" id="wsMe"></button></header><header class="ws-h"><div class="ws-hero"><p class="ws-kick" id="wsTitle">Home</p><h1 id="wsBig"></h1><small id="wsSub"></small></div><div class="ws-act"><button type="button" class="ws-btn ghost ws-k" id="wsK"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>Search<kbd>Ctrl K</kbd></button><button type="button" class="ws-btn ghost" id="wsEye"></button><button type="button" class="ws-btn" id="wsAdd">+ Add new</button></div></header>
      <div class="ws-kpi"><div class="ws-c kpi" id="dkBal"></div><div class="ws-c kpi" id="dkInc"></div><div class="ws-c kpi" id="dkStay"></div><div class="ws-c kpi" id="dkDebt"></div></div>
      <div class="ws-main"><section class="ws-c" id="dkAct"></section><aside class="ws-side"><div id="dkNext"></div><section class="ws-c" id="dkUp"></section><section class="ws-c" id="dkGoal"></section></aside></div>
      <div class="ws-row"><section class="ws-c" id="dkAcc"></section><section class="ws-c ws-donut" id="dkDonut"><div class="dk-h" id="dkDonutH"><h3>Your pay</h3></div></section><section class="ws-c" id="dkChart"></section></div>`;
    sec.appendChild(g);
    const mv=[[$('setupCard'),'dkNext'],[$('pdCard'),'dkNext'],[sec.querySelector('.home-r .sec-h'),'dkUp'],[$('upList'),'dkUp'],[sec.querySelector('.ring-wrap'),'dkDonut'],[$('legend'),'dkDonut'],[$('segInfo'),'dkDonut'],[$('range'),'dkDonutH']];
    dkMoved=mv.filter(([el])=>el).map(([el,to])=>{const r={el,parent:el.parentNode,next:el.nextSibling};$(to).appendChild(el);return r});
    sec.classList.add('dk-on');
    $('wsAdd').addEventListener('click',()=>openSheet('addSheet'));$('wsK').addEventListener('click',()=>cpOpen());$('wsMe').addEventListener('click',()=>{const b=$('meBtn2');b&&b.click()});$('wsEye').addEventListener('click',()=>toggleHide())}
  else if(!DK.matches&&dkMoved){dkMoved.slice().reverse().forEach(r=>r.parent.insertBefore(r.el,r.next));dkMoved=null;const g=$('dkGrid');if(g)g.remove();sec.classList.remove('dk-on')}}
try{DK.addEventListener('change',()=>{dkMount();render()})}catch(_){DK.addListener&&DK.addListener(()=>{dkMount();render()})}
function lastPaydays(n){const today=iso(new Date());return sortedLog().filter(p=>String(p.date)<=today||p.date===curPd()).slice(0,n)}
function renderDk(){if(!dkMoved)return;const H=hidden,hp=v=>H?'••••••':v;
  const hr=new Date().getHours(),greet=hr<12?'Good morning':hr<18?'Good afternoon':'Good evening',fn=firstName();
  $('wsTitle').textContent=greet+(fn?', '+fn:'');
  const cp=curPd(),cd=T.parse(cp);$('wsSub').textContent='Total balance across '+s.bank.length+' account'+(s.bank.length===1?'':'s')+' · '+dLong(new Date());
  $('wsEye').innerHTML=(H?ICONS.eye||'':ICONS.eyeoff||'')+(H?' Show amounts':' Hide amounts');
  const tot=s.bank.reduce((x,a)=>x+bankPHP(a),0);
  $('wsBig').innerHTML=hp(pesoDk(tot));
  const isToday=cp===iso(new Date());$('wsStat').innerHTML=`<small>${isToday?'Payday':'Next payday'}</small><b>${cd?(isToday?'Today · ':'')+dLong(cd):'—'}</b>`;document.body.classList.toggle('hid',!!H);
  const av=($('meBtn2')||{}).querySelector?$('meBtn2').querySelector('.av'):null;
  $('wsMe').innerHTML=`<span class="wm-t"><b>${escapeHTML(meName()||'Add your name')}</b><small>${s.bank.length} account${s.bank.length===1?'':'s'} · ${s.log.length} payday${s.log.length===1?'':'s'}</small></span>${av?av.outerHTML.replace(/id="(avG\d*)"/g,'id="$1w"').replace(/url\(#(avG\d*)\)/g,'url(#$1w)'):''}`;
  $('dkBal').innerHTML=`<small>Total balance</small><b>${hp(pesoDk(tot))}</b><em>${s.bank.length?s.bank.length+' account'+(s.bank.length>1?'s':''):'<button type="button" class="lnk" data-go="wallet">Add your accounts</button>'}</em>`;
  const L=lastPaydays(2),p=L[0],q=L[1],a=p?lTot(p):{inc:num(s.net),out:0,by:{}},b=q?lTot(q):null;
  $('dkInc').innerHTML=`<small>This payday</small><b>${hp(pesoDk(a.inc))}</b><em>${p?'Out '+(H?'••••':peso(Math.round(a.out)))+' · '+dShort(T.parse(p.date)):'Your net pay'}${b?' '+chg(a.inc,b.inc):''}</em>`;
  const r=calc(cp);
  $('dkStay').innerHTML=`<small>Stays in main account</small><b class="${r.stay<0?'neg':''}">${num(s.net)?hp(pesoDk(r.stay)):'—'}</b><em>${num(s.net)?(()=>{const nx=paydaysFrom(new Date(Date.now()+864e5),1)[0],dd=nx?Math.max(1,Math.round((nx-new Date(new Date().toDateString()))/864e5)):0;return r.stay>0&&dd?'≈ '+(H?'••••':peso(Math.floor(r.stay/dd)))+' a day for '+dd+' days':'After bills, debts and savings'})():'<button type="button" class="lnk" data-go="plan">Set up your plan</button>'}</em>`;
  const m=meData();let dt=0,dp=0;s.loans.forEach(l=>{const t2=num(l.total);if(t2){dt+=t2*num(l.a);dp+=Math.min(num(l.paid),t2)*num(l.a)}});
  $('dkDebt').innerHTML=`<small>Debts left</small><b>${hp(pesoDk(m.dAmt||0))}</b><em>${m.dAmt?(dt?Math.round(dp/dt*100)+'% paid':'')+(m.dLast?' · free by '+m.dLast.toLocaleDateString('en-GB',{month:'short',year:'numeric'}):''):(s.loans.length?'All paid off 🎉':'No debts added')}</em>`;
  /* recent activity: every payday entry, newest first */
  const act=[];s.log.forEach(pp=>pp.items.forEach((x,ix)=>{if(!(num(x.a)>0))return;act.push({id:pp.id,ix,d:pp.date,n:x.n||x.t,t:x.t,ac:x.acct||'',a:num(x.a)})}));
  act.sort((x,y)=>String(y.d).localeCompare(String(x.d)));
  $('dkAct').innerHTML=`<div class="dk-h"><h3>Recent activity</h3><small class="dk-sub">${act.length} entr${act.length===1?'y':'ies'}</small><button class="dk-go" type="button" data-go="payday" aria-label="Open Payday">↗</button></div>
    ${act.length?`<table class="ws-t"><thead><tr><th>Date</th><th>Item</th><th>Type</th><th>Account</th><th class="r">Amount</th></tr></thead><tbody>${act.slice(0,12).map(x=>{const inc=x.t==='Income';return `<tr data-act="${x.id}"><td>${dShort(T.parse(x.d))}</td><td class="n">${escapeHTML(x.n)}</td><td><span class="tag" style="--c:${inc?C.main:x.t==='Savings'?C.save:x.t==='Loan & Coop'?C.loan:C.bills}">${escapeHTML(x.t==='Loan & Coop'?'Debt':x.t)}</span></td><td class="ac">${escapeHTML(shortAcct(x.ac)||'—')}</td><td class="r ${inc?'pos':''}">${H?'••••':(inc?'+':'−')+peso2(x.a)}</td></tr>`}).join('')}</tbody></table>`
      :emptyGuide('Nothing logged yet',['Set up your Plan once: pay, bills, debts, savings.','On payday, tick each item in the Checklist.','Every tick shows up here with its account and amount.'],'Open the Plan','plan')}`;
  /* goals */
  $('dkGoal').innerHTML=`<div class="dk-h"><h3>Savings goals</h3><button class="dk-go" type="button" data-go="wallet:goals" aria-label="Open goals">↗</button></div>${s.accts.length?s.accts.map(g=>{const sv=goalSaved(g),gg=num(g.g),pr=gg?Math.min(sv/gg,1):0;return `<button type="button" class="gl" data-go="wallet:goals"><span><b>${escapeHTML(g.n||'Goal')}</b><em>${Math.round(pr*100)}%</em></span><i class="dk-bar"><i style="width:${pr*100}%"></i></i><small>${H?'••••':peso(Math.round(sv))} of ${peso(gg)}</small></button>`}).join(''):'<small>No goals yet. <button type="button" class="lnk" data-go="wallet:goals">Add one</button></small>'}`;
  /* paydays chart: where each payday went */
  const P=sortedLog().slice(0,6).reverse(),K=[['Living cost','Bills',C.bills],['Loan & Coop','Debts',C.loan],['Savings','Savings',C.save]];
  const rows=P.map(x=>{const t2=lTot(x);return {d:x.date,by:t2.by,inc:t2.inc,left:Math.max(t2.inc-t2.out,0)}});
  const top=Math.max(...rows.map(r=>Math.max(r.inc,K.reduce((s2,k)=>s2+(r.by[k[0]]||0),0)+r.left)),1);
  $('dkChart').innerHTML=`<div class="dk-h"><h3>Paydays</h3><small class="dk-sub">Where each payday went</small><button class="dk-go" type="button" data-go="payday" aria-label="Open Payday">↗</button></div>
    ${rows.length?`<div class="dk-bars">${rows.map(r=>`<div class="dk-col" title="${dShort(T.parse(r.d))}"><div class="dk-stack">${[...K.map(k=>[r.by[k[0]]||0,k[2],k[1]]),[r.left,C.main,'Left']].map(([v,c,n])=>v>0?`<i style="height:${v/top*100}%;--c:${c}" title="${n}: ${H?'••••':peso(Math.round(v))}"></i>`:'').join('')}</div><span>${dShort(T.parse(r.d))}</span></div>`).join('')}</div>
    <div class="dk-leg">${[...K.map(k=>[k[1],k[2]]),['Left',C.main]].map(([n,c])=>`<span style="--c:${c}">${n}</span>`).join('')}</div>`:emptyGuide('How a payday works here',['<b>Plan</b>: enter your net pay, bills, debts and savings once.','<b>Checklist</b>: on payday, tick each item as you move the money.','<b>History</b>: every payday is saved, and this chart fills in.'],'Open the Plan','plan')}`;
  /* accounts */
  $('dkAcc').innerHTML=`<div class="dk-h"><h3>Accounts</h3><button class="dk-go" type="button" data-go="wallet" aria-label="Open Money">↗</button></div>${s.bank.length?`<table class="ws-t"><tbody>${s.bank.map((acc,i)=>{const G=s.accts.filter(g=>linksOf(g).some(l=>l.a===acc.n)).map(g=>g.n);return `<tr data-acc="${i}"><td class="n">${escapeHTML(acc.n||'Account')}<small>${escapeHTML(G.length?'For '+G.join(', '):acc.role||'')}</small></td><td class="r">${H?'••••':money(acc,acctBal(acc))}</td></tr>`}).join('')}</tbody></table>`:emptyGuide('Add your accounts',['Start with the account your pay goes into.','Add e-wallets and savings banks.'],'Open Money','wallet')}`;
}
document.addEventListener('click',e=>{const a=e.target.closest('tr[data-act]');if(a){lDetail(a.dataset.act);return}const b=e.target.closest('tr[data-acc]');if(b){editAcct(+b.dataset.acc,false)}});
/* desktop-only side cards: fill the space with what helps on payday */
function ckSide(p,tt){if(!DK.matches)return '';const H=hidden,mask=v=>H?'••••':v;
  const K=[['Income','Extra income',C.main],['Loan & Coop','Debts',C.loan],['Savings','Savings',C.save],['Living cost','Bills & living',C.bills],['Other','Other','#a1a1a6']];
  const inc=Math.max(tt.inc,1),rows=K.filter(k=>tt.by[k[0]]);
  const by=`<div class="dk-c ck-card"><div class="dk-h"><h3>This payday</h3><small class="dk-sub">${p?dShort(T.parse(p.date)):''}</small></div>
    ${rows.length?rows.map(([k,n,c])=>`<div class="hb"><span><i style="--c:${c}"></i>${n}</span><b>${mask(peso(tt.by[k]))}</b><em><i style="width:${Math.min(tt.by[k]/inc,1)*100}%;--c:${c}"></i></em></div>`).join(''):'<small>Nothing ticked yet.</small>'}
    <div class="hb tot"><span>Left from this payday</span><b class="${tt.left<0?'neg':''}">${mask(peso2(tt.left))}</b></div></div>`;
  const nx=paydaysFrom(new Date(Date.now()+864e5),4),now=new Date(new Date().toDateString());
  const up=`<div class="dk-c ck-card"><div class="dk-h"><h3>Coming paydays</h3></div>${nx.map(d=>{const r=calc(iso(d)),out=r.sub+r.loan+r.sched,dn=Math.round((d-now)/864e5);
    return `<div class="np"><b>${dShort(d)}</b><small>${dn<=1?'tomorrow':'in '+dn+' days'}</small><span>${out?mask(peso(Math.round(out)))+' planned out':'—'}</span></div>`}).join('')}</div>`;
  return `<div class="ck-side">${by}${up}</div>`}
function renderLogChart(){const box=$('logChart');if(!box)return;if(!DK.matches){box.innerHTML='';return}const H=hidden;
  const P=sortedLog().slice(0,10).reverse();if(!P.length){box.innerHTML=emptyGuide('Your payday history',['Each payday you tick in the Checklist is saved here.','You can also log a past payday by hand.','Once there are a few, this chart shows what came in vs what went out.']);return}
  const R2=P.map(x=>{const t2=lTot(x);return {d:x.date,inc:t2.inc,out:t2.out,sv:t2.by['Savings']||0}}),top=Math.max(...R2.map(r=>Math.max(r.inc,r.out)),1);
  const tin=R2.reduce((a,r)=>a+r.inc,0),tout=R2.reduce((a,r)=>a+r.out,0),tsv=R2.reduce((a,r)=>a+r.sv,0);
  box.innerHTML=`<div class="dk-h"><h3>In vs out</h3><small class="dk-sub">last ${R2.length} payday${R2.length>1?'s':''}</small></div>
    <div class="dk-bars pair">${R2.map(r=>`<div class="dk-col"><div class="dk-pair"><i style="height:${r.inc/top*100}%;--c:${C.main}" title="In"></i><i style="height:${r.out/top*100}%;--c:${C.bills}" title="Out"></i></div><span>${dShort(T.parse(r.d))}</span></div>`).join('')}</div>
    <div class="dk-leg"><span style="--c:${C.main}">Came in</span><span style="--c:${C.bills}">Moved / spent</span></div>
    <div class="dk-trio"><div><small>Came in</small><b>${H?'••••':peso(Math.round(tin))}</b></div><div><small>Moved / spent</small><b>${H?'••••':peso(Math.round(tout))}</b></div><div><small>Saved</small><b>${H?'••••':peso(Math.round(tsv))}</b><small>${tin?Math.round(tsv/tin*100)+'% of pay':''}</small></div></div>`}
function renderAlloc(){const box=$('mAlloc');if(!box)return;if(!DK.matches||!s.bank.length){box.innerHTML='';box.hidden=true;return}box.hidden=false;const H=hidden;
  const A=s.bank.map(a=>({n:a.n||'Account',v:Math.max(bankPHP(a),0)})).sort((a,b)=>b.v-a.v),tot=A.reduce((x,a)=>x+a.v,0)||1;
  const pal=['#0066cc','#4d94e0','#98ff98','#ffb547','#ff6f61','#a89cff','#8fd3ff','#c7c7cc','#6e6e73'];
  box.innerHTML=`<div class="dk-h"><h3>Where your money is</h3><small class="dk-sub">${H?'••••':peso(Math.round(tot))} total</small></div>
    <div class="alloc">${A.map((a,i)=>`<i style="width:${a.v/tot*100}%;--c:${pal[i%pal.length]}" title="${escapeHTML(a.n)}"></i>`).join('')}</div>
    <div class="alloc-l">${A.map((a,i)=>`<div><span><i style="--c:${pal[i%pal.length]}"></i>${escapeHTML(a.n)}</span><b>${Math.round(a.v/tot*100)}%</b><em>${H?'••••':peso(Math.round(a.v))}</em></div>`).join('')}</div>`}
function renderDebtTime(){const box=$('dTime');if(!box)return;if(DK.matches&&!s.loans.length){box.hidden=false;box.innerHTML=emptyGuide('Track what you owe',['<b>Add debt</b> for amounts taken from each payday (loans, coop).','<b>Add payment tracker</b> for due dates (installments, phone loan).','Use the same name for both and they stay in sync: ticking it on payday marks it paid.']);const nb=$('dNext');if(nb){nb.innerHTML='';nb.hidden=true}return}if(!DK.matches||!s.loans.length){box.innerHTML='';box.hidden=true;const nb=$('dNext');if(nb){nb.innerHTML='';nb.hidden=true}return}box.hidden=false;const H=hidden;
  const rows=s.loans.map(l=>{const t2=num(l.total),pd=Math.min(num(l.paid),t2||Infinity),i=debtInfo(l);return {n:l.n||'Debt',pr:t2?pd/t2:0,left:debtLeft(l),i}});
  const nx=paydaysFrom(new Date(Date.now()-864e5*6),8).filter(d=>d>=new Date(new Date().toDateString())).slice(0,6),outs=nx.map(d=>{const r=calc(iso(d));return r.loan}),top=Math.max(...outs,1);
  let pdT=0,lfT=0;s.loans.forEach(l=>{const t2=num(l.total);if(t2){pdT+=Math.min(num(l.paid),t2)*num(l.a)}const ii=debtInfo(l);if(ii)lfT+=ii.amt});const lastAll=rows.reduce((m2,r)=>r.i&&(!m2||r.i.last>m2)?r.i.last:m2,null);
  box.innerHTML=`<div class="dk-trio top"><div><small>Paid so far</small><b>${H?'••••':peso(Math.round(pdT))}</b></div><div><small>Left to pay</small><b>${H?'••••':peso(Math.round(lfT))}</b></div><div><small>Debt-free by</small><b>${lastAll?lastAll.toLocaleDateString('en-GB',{month:'short',year:'numeric'}):'Now 🎉'}</b></div></div><div class="dk-h" style="margin-top:14px"><h3>Payoff timeline</h3></div>${rows.map(r=>`<div class="pt"><div><b>${escapeHTML(r.n)}</b><small>${r.i?(r.left>0?r.left+' payments left · done '+r.i.last.toLocaleDateString('en-GB',{month:'short',year:'numeric'}):''):'Paid off ✓'}</small></div><em><i style="width:${r.pr*100}%"></i></em><span>${Math.round(r.pr*100)}%</span></div>`).join('')}
`;const nb=$('dNext');if(nb){nb.hidden=false;nb.innerHTML=`<div class="dk-h"><h3>Debt payments, next paydays</h3><small class="dk-sub">${H?'••••':peso(Math.round(outs.reduce((x,y)=>x+y,0)))} over ${nx.length}</small></div>
    <div class="dk-bars mini">${nx.map((d,k)=>`<div class="dk-col"><div class="dk-stack"><i style="height:${outs[k]/top*100}%;--c:${C.loan}"></i></div><b>${outs[k]?(H?'••':peso(Math.round(outs[k]))):'—'}</b><span>${dShort(d)}</span></div>`).join('')}</div>`}}
/* ========== Payday ⇄ due-date trackers: paying it in the checklist marks the tracker paid ========== */
function trackSync(){if(!ts||!Array.isArray(ts.trackers)||!ts.trackers.length)return false;let ch=false;const live=new Set(),TY=['Loan & Coop','Living cost','Savings','Other'];
  s.log.forEach(p=>p.items.forEach(x=>{if(!TY.includes(x.t)||!(num(x.a)>0))return;const tr=ts.trackers.find(k=>nmKey(k.name)===nmKey(x.n));if(!tr)return;
    const src=x.mv||(p.id+':'+nmKey(x.n));live.add(src);
    if(Object.values(tr.payments||{}).some(E=>Array.isArray(E)&&E.some(e=>e.src===src)))return;
    const pd=T.parse(p.date);if(!pd)return;const lim=new Date(pd.getFullYear(),pd.getMonth(),pd.getDate()+10);
    const per=T.list(tr).find(q=>!T.paid(tr,q.key)&&q.d<=lim);if(!per)return;
    tr.payments=tr.payments||{};tr.paid=tr.paid||{};
    tr.payments[per.key]=[...T.ents(tr,per.key),{date:p.date,amount:num(x.a),paidTo:tr.name,ref:'',method:tr.method||'',notes:'From payday checklist',auto:true,src}];tr.paid[per.key]=true;ch=true}));
  /* untick in the checklist → the tracker goes back to unpaid */
  ts.trackers.forEach(tr=>Object.keys(tr.payments||{}).forEach(k=>{const E=tr.payments[k];if(!Array.isArray(E)||!E.some(e=>e.src&&!live.has(e.src)))return;
    const keep=E.filter(e=>!(e.src&&!live.has(e.src)));if(keep.length)tr.payments[k]=keep;else{delete tr.payments[k];delete tr.paid[k]}ch=true}));
  if(ch)persist(TKEY,ts);try{loanSync()}catch(_){}return ch}
/* ========== EXTRA PAYMENT on a debt's principal (any amount) ========== */
let xp={mode:'short',from:null};
function xpHTML(l){const pr=payRef();xp={mode:'short',from:pr?[s.bank[pr.i].n,pr.sj!=null&&hasSubs(s.bank[pr.i])?s.bank[pr.i].subs[pr.sj].n:'']:null};
  const opts=[];s.bank.forEach(a=>{if(hasSubs(a))a.subs.forEach(u=>opts.push([a.n,u.n]));else opts.push([a.n,''])});
  return `<div class="xp"><p class="cap">Pay extra on the principal</p>
    <label class="fld"><span>Extra amount</span><div class="in"><i>₱</i><input type="text" inputmode="decimal" autocomplete="off" id="xAmt" placeholder="e.g. 30000"></div></label>
    ${opts.length?`<p class="cap sm">Paid from</p><div class="chips sm" id="xFrom">${opts.map(([n,u])=>{const on=xp.from&&xp.from[0]===n&&xp.from[1]===u;return `<button type="button" data-xa="${escapeHTML(n)}" data-xu="${escapeHTML(u)}" class="${on?'on':''}">${escapeHTML(u?n+' › '+u:n)}</button>`}).join('')}<button type="button" data-xa="" data-xu="" class="${xp.from?'':'on'}">Cash / not tracked</button></div>`:''}
    <p class="cap sm">After this payment</p><div class="chips sm" id="xMode"><button type="button" data-xm="short" class="on">Finish sooner</button><button type="button" data-xm="lower">Lower each payment</button></div>
    <p class="note" id="xPrev">Enter an amount to see what changes.</p>
    <button class="btn" type="button" id="xPay" disabled>Pay extra</button>
    ${l.xp?`<button class="lnk xundo" type="button" id="xUndo">Undo last extra payment (${peso2(l.xp.amt)})</button>`:''}
    <p class="note">Interest rules differ per lender. If your lender gives you a new schedule, set Total payments and Amount deducted to match it.</p></div>`}
function xpCalc(l,X){const a=num(l.a),left=debtLeft(l),bal=Math.max(left*a-num(l.cr),0);X=Math.min(X,bal);const rest=r2(bal-X);
  if(rest<=0.004)return {rest:0,left:0,a,cr:0,X};
  if(xp.mode==='lower')return {rest,left,a:r2(rest/left),cr:0,X};
  const nl=Math.ceil(rest/a-1e-9);return {rest,left:nl,a,cr:r2(nl*a-rest),X}}
function xpDone(l,c){const tmp=Object.assign({},l,{total:num(l.paid)+c.left,a:c.a,cr:c.cr});const i=c.left?debtInfo(tmp):null;return i?i.last.toLocaleDateString('en-GB',{month:'short',year:'numeric'}):'today'}
function xpPreview(){const l=s.loans[ed.i],X=num(($('xAmt')||{}).value),b=$('xPay'),pv=$('xPrev');if(!pv)return;b.disabled=!(X>0);
  if(!(X>0)){pv.textContent='Enter an amount to see what changes.';return}
  const c=xpCalc(l,X),was=debtInfo(l);
  pv.innerHTML=c.left===0?`<b>Paid off in full</b> · ${peso2(c.X)} clears the rest.`:xp.mode==='lower'?`<b>${peso2(c.a)}</b> per payment instead of ${peso2(num(l.a))} · still ${c.left} payments · ${peso2(c.rest)} left`
    :`<b>${c.left} payment${c.left===1?'':'s'} left</b> instead of ${debtLeft(l)} · done ${xpDone(l,c)}${was?' instead of '+was.last.toLocaleDateString('en-GB',{month:'short',year:'numeric'}):''} · ${peso2(c.rest)} left`;
  if(xp.from&&xp.from[0]){const r=refOf(xp.from[0],xp.from[1]||null),acc=r&&s.bank[r.i],have=acc?(r.sj!=null&&hasSubs(acc)?num(acc.subs[r.sj].bal):num(acc.bal)):0;if(acc&&have<c.X)pv.innerHTML+=`<br><span class="warn">${escapeHTML(xp.from[1]||xp.from[0])} only has ${peso2(have)} in the app. Pick the account the money really comes from.</span>`}
  b.textContent='Pay '+peso2(c.X)}
function xpPay(){const l=s.loans[ed.i],X=num($('xAmt').value);if(!(X>0))return;const c=xpCalc(l,X);
  const tr=ts.trackers.find(k=>nmKey(k.name)===nmKey(l.n)),info=tr?T.info(tr):null;
  const from=xp.from&&xp.from[0]?refOf(xp.from[0],xp.from[1]||null):null;
  const mv=moveMoney({from,amt:c.X,why:(l.n||'Debt')+' · extra payment',t:'Loan & Coop',rec:pdRec(true)});
  l.xp={amt:c.X,mv,total:num(l.total),a:num(l.a),cr:num(l.cr),tr:tr?{id:tr.id,periods:tr.periods,amount:tr.amount}:null};
  l.total=num(l.paid)+c.left;l.a=c.a;l.cr=c.cr;
  if(tr){if(c.left===0||xp.mode==='short')tr.periods=info.paid+c.left;else tr.amount=c.a;persist(TKEY,ts)}
  changed();editDebt(ed.i,false);toast(c.left===0?'Paid off! 🎉':'Extra payment saved · '+(xp.mode==='lower'?'now '+peso2(c.a)+' each':c.left+' payments left'))}
function xpUndo(){const l=s.loans[ed.i],u=l.xp;if(!u)return;ask('Undo this extra payment?','The '+peso2(u.amt)+' goes back and the debt returns to how it was.','Undo').then(ok=>{if(!ok)return;
  if(u.mv)undoMove(u.mv);l.total=u.total;l.a=u.a;l.cr=u.cr;delete l.xp;
  if(u.tr){const tr=ts.trackers.find(k=>k.id===u.tr.id);if(tr){tr.periods=u.tr.periods;tr.amount=u.tr.amount;persist(TKEY,ts)}}
  changed();editDebt(ed.i,false);toast('Extra payment undone')})}
document.addEventListener('input',e=>{if(e.target.id==='xAmt')xpPreview()});
document.addEventListener('click',e=>{if(!ed||ed.type!=='debt')return;
  const m=e.target.closest('[data-xm]');if(m){xp.mode=m.dataset.xm;$('xMode').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b===m));xpPreview();return}
  const f=e.target.closest('[data-xa]');if(f){xp.from=f.dataset.xa?[f.dataset.xa,f.dataset.xu]:null;$('xFrom').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b===f));xpPreview();return}
  if(e.target.closest('#xPay')){xpPay();return}
  if(e.target.closest('#xUndo')){xpUndo();return}});
/* ---- more desktop cards so every tab uses its space ---- */
function renderPlanDebts(r){const box=$('planDebts');if(!box)return;if(!DK.matches){box.innerHTML='';return}const net=num(s.net)||1;
  const parts=[['Bills',r.sub,C.bills],['Debts',r.loan,C.loan],['Savings',r.sched+r.parts.reduce((a,b)=>a+b,0),C.save],['Stays',Math.max(r.stay,0),C.main]];
  box.innerHTML=`<div class="dk-h"><h3>Debts this ${pay().t==='semi'?'cutoff':'payday'}</h3><small class="dk-sub">${peso2(r.loan)}</small><button class="dk-go" type="button" data-go="bills" aria-label="Open Debts">↗</button></div>
    ${s.loans.length?s.loans.map((l,i)=>`<div class="pdrow"><span><b>${escapeHTML(l.n||'Debt')}</b><small>${escapeHTML(wLabel(l.w))}${num(l.total)?' · '+debtLeft(l)+' left':''}</small></span><em>${r.loans[i]>0?peso2(r.loans[i]):'—'}</em></div>`).join(''):'<small>No debts added.</small>'}
    <div class="dk-h" style="margin-top:16px"><h3>Where this pay goes</h3></div>
    <div class="alloc">${parts.map(([n,v,c])=>v>0?`<i style="width:${v/net*100}%;--c:${c}" title="${n}"></i>`:'').join('')}</div>
    <div class="alloc-l one">${parts.map(([n,v,c])=>`<div><span><i style="--c:${c}"></i>${n}</span><b>${Math.round(v/net*100)}%</b><em>${peso(Math.round(v))}</em></div>`).join('')}</div>`}
function renderLogTypes(){const box=$('logTypes');if(!box)return;if(!DK.matches||!s.log.length){box.innerHTML='';return}const H=hidden,by={};let inc=0;
  s.log.forEach(p=>{const t2=lTot(p);inc+=t2.inc;Object.keys(t2.by).forEach(k=>by[k]=(by[k]||0)+t2.by[k])});
  const K=[['Income','Extra income',C.main],['Loan & Coop','Debts',C.loan],['Savings','Savings',C.save],['Living cost','Bills & living',C.bills],['Other','Other','#a1a1a6']].filter(k=>by[k[0]]);
  box.innerHTML=`<div class="dk-h"><h3>All paydays, by type</h3><small class="dk-sub">${s.log.length} payday${s.log.length>1?'s':''}</small></div>
    ${K.map(([k,n,c])=>`<div class="hb"><span><i style="--c:${c}"></i>${n}</span><b>${H?'••••':peso(Math.round(by[k]))}</b><em><i style="width:${Math.min(by[k]/Math.max(inc,1),1)*100}%;--c:${c}"></i></em></div>`).join('')}
    <div class="hb tot"><span>Total that came in</span><b>${H?'••••':peso(Math.round(inc))}</b></div>`}
function renderTrend(){const box=$('mTrend');if(!box)return;if(!DK.matches){box.innerHTML='';return}if(!s.bank.length){box.innerHTML=emptyGuide('Start with your accounts',['Add the account your pay goes into first.','Add your e-wallets and savings banks. Banks with many pockets can have sub-accounts.','Make savings goals and pick which accounts hold them. Progress then updates by itself.']);return}const H=hidden;
  const today=new Date(new Date().toDateString()),firstD=s.bank.reduce((m2,acc)=>{const h0=(acc.hist||[])[0];return h0&&(!m2||String(h0.d)<m2)?String(h0.d):m2},''),since=firstD?Math.round((today-T.parse(firstD))/864e5)+1:7,days=Math.max(7,Math.min(30,since)),pts=[];
  for(let k=days-1;k>=0;k--){const dd=new Date(today.getFullYear(),today.getMonth(),today.getDate()-k),d=iso(dd);let tot=0;s.bank.forEach(acc=>{const Hh=(acc.hist||[]).filter(e=>String(e.d)<=d);if(Hh.length){const v=num(Hh[Hh.length-1].bal);tot+=acc.cur==='USD'?v*num(s.usd):v}});pts.push([dd,tot])}
  const vs=pts.map(p=>p[1]),mx=Math.max(...vs,1),mn=Math.min(...vs),rg=mx-mn||1,ch=vs[vs.length-1]-vs[0];
  box.innerHTML=`<div class="dk-h"><h3>Total balance</h3><small class="dk-sub">last ${days} days</small>${vs[0]?`<span class="chg ${ch>=0?'up':'dn'}">${ch>=0?'▲':'▼'} ${H?'••••':peso(Math.round(Math.abs(ch)))}</span>`:''}</div>
    <div class="trend">${pts.map(([d,v])=>`<i style="height:${12+(v-mn)/rg*88}%" title="${dShort(d)}: ${H?'••••':peso(Math.round(v))}"></i>`).join('')}</div>
    <div class="trend-x"><span>${dShort(pts[0][0])}</span><span>Today</span></div>`}
function renderAbout(){const box=$('aboutCard');if(!box)return;let kb=0;try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(/^dc_bud/.test(k))kb+=(localStorage.getItem(k)||'').length}}catch(_){}
  const lb=store('dc_bud_lastbk',null),rows=[['Pay schedule',payDesc()],['Next payday',dLong(paydaysFrom(new Date(),1)[0])],['Data size',(kb/1024).toFixed(1)+' KB of about 5 MB'],['Last backup',lb?dShort(new Date(lb)):'Never'],['Works offline','Yes, after the first visit']];
  box.innerHTML=rows.map(([a,b])=>`<div class="dr"><span>${a}</span><b>${escapeHTML(b)}</b></div>`).join('')}
/* ---- goal ⇄ accounts picker ---- */
function gLinksHTML(g){const L=linksOf(g),has=(a,sb)=>L.some(l=>l.a===a&&(l.s||null)===(sb||null)),used=(a,sb)=>s.accts.filter(x=>x!==g&&linksOf(x).some(l=>l.a===a&&(!l.s||!sb||l.s===sb))).map(x=>x.n);
  const chip=(a,sb,lbl)=>{const u=used(a,sb);return `<button type="button" data-gl="${escapeHTML(a)}" data-gls="${escapeHTML(sb||'')}" class="${has(a,sb)?'on':''}">${escapeHTML(lbl)}${u.length?` <small class="also">· ${escapeHTML(u[0])}</small>`:''}</button>`};
  return `<p class="cap">Accounts for this goal</p><p class="note" style="margin:-4px 4px 8px">Pick every account that holds this goal's money. Their balances add up to "Saved so far".</p>
    <div class="chips sm" id="gLinks">${s.bank.map(b=>hasSubs(b)?chip(b.n,'',shortAcct(b.n)+' · all')+b.subs.filter(u=>u.n).map(u=>chip(b.n,u.n,shortAcct(b.n)+' › '+u.n)).join(''):chip(b.n,'',shortAcct(b.n))).join('')}</div>
    <p class="note" id="gLinkNote">${gLinkNote(g)}</p>`}
function gLinkNote(g){const L=linksOf(g);if(!L.length)return 'No accounts picked: type "Saved so far" yourself.';const m=L[0];
  return escapeHTML(L.length+' account'+(L.length>1?'s':'')+' · '+peso2(goalSaved(g))+' in total. Payday savings for this goal go to '+(m.s?shortAcct(m.a)+' › '+m.s:shortAcct(m.a))+' (the first one you picked).')}
document.addEventListener('click',e=>{const b=e.target.closest('[data-gl]');if(!b||!ed||ed.type!=='goal')return;const g=s.accts[ed.i];g.links=linksOf(g);
  const a=b.dataset.gl,sb=b.dataset.gls||null,ix=g.links.findIndex(l=>l.a===a&&(l.s||null)===sb);
  if(ix>=0)g.links.splice(ix,1);else{if(!sb)g.links=g.links.filter(l=>l.a!==a);else g.links=g.links.filter(l=>!(l.a===a&&!l.s));g.links.push(sb?{a,s:sb}:{a})}
  const m=g.links[0];g.acct=m?m.a:null;g.sub=m&&m.s?m.s:null;
  $('gLinks').outerHTML=gLinksHTML(g).match(/<div class="chips sm" id="gLinks">[\s\S]*?<\/div>/)[0];$('gLinkNote').innerHTML=gLinkNote(g);
  const inp=$('gSaved');if(inp){const on=!!g.links.length;inp.readOnly=on;if(on)inp.value=r2(goalSaved(g));$('gSavedL').textContent=on?'Saved so far · from accounts':'Saved so far'}
  changed()});
/* ========== INTERLINK: one change flows everywhere ========== */
const trFor=n=>ts&&Array.isArray(ts.trackers)?ts.trackers.find(k=>nmKey(k.name)===nmKey(n)):null;
/* rename an account → goals, pay account, payday entries all follow */
function renameAcct(o,n){if(!o||!n||o===n)return;
  s.accts.forEach(g=>{(g.links||[]).forEach(l=>{if(l.a===o)l.a=n});if(g.acct===o)g.acct=n});
  if(s.payAcct&&s.payAcct.a===o)s.payAcct.a=n;
  s.log.forEach(p=>p.items.forEach(x=>['acct','mvAc'].forEach(k=>{const v=String(x[k]||'');if(v===o)x[k]=n;else if(v.startsWith(o+' › '))x[k]=n+v.slice(o.length)})))}
function renameSub(a,o,n){if(!o||!n||o===n)return;const L=a+' › '+o;
  s.accts.forEach(g=>{(g.links||[]).forEach(l=>{if(l.a===a&&l.s===o)l.s=n});if(g.acct===a&&g.sub===o)g.sub=n});
  if(s.payAcct&&s.payAcct.a===a&&s.payAcct.sub===o)s.payAcct.sub=n;
  s.log.forEach(p=>p.items.forEach(x=>['acct','mvAc'].forEach(k=>{if(x[k]===L)x[k]=a+' › '+n})))}
/* rename a debt, bill or tracker → the others with the same name and the payday entries follow */
function renameItem(o,n,skip){if(!o||!n||nmKey(o)===nmKey(n))return;const K=nmKey(o);
  s.loans.forEach(l=>{if(l!==skip&&nmKey(l.n)===K)l.n=n});s.bills.forEach(b=>{if(b!==skip&&nmKey(b.n)===K)b.n=n});
  (ts.trackers||[]).forEach(k=>{if(k!==skip&&nmKey(k.name)===K)k.name=n});
  s.log.forEach(p=>p.items.forEach(x=>{if(nmKey(x.n)===K)x.n=n}));persist(TKEY,ts)}
let rnOld=null;
document.addEventListener('focusin',e=>{const el=e.target;if(!el.matches)return;
  if(el.matches('[data-ea-f=n]')&&ed)rnOld={k:'acct',v:s.bank[ed.i].n};
  else if(el.matches('[data-sub-n]')&&ed){const u=s.bank[ed.i].subs[+el.dataset.subN];rnOld={k:'sub',a:s.bank[ed.i].n,v:u&&u.n}}
  else if(el.matches('[data-ed-f=n]')&&ed)rnOld={k:'item',v:s.loans[ed.i].n,obj:s.loans[ed.i]};
  else if(el.matches('[data-eb-f=n]')&&ed)rnOld={k:'item',v:s.bills[ed.i].n,obj:s.bills[ed.i]};
  else if(el.id==='fName')rnOld={k:'trk',v:el.value}});
document.addEventListener('change',e=>{const el=e.target;if(!rnOld||!el.matches)return;const r=rnOld;rnOld=null;
  if(r.k==='acct'&&el.matches('[data-ea-f=n]'))renameAcct(r.v,el.value);
  else if(r.k==='sub'&&el.matches('[data-sub-n]'))renameSub(r.a,r.v,el.value);
  else if(r.k==='item'&&(el.matches('[data-ed-f=n]')||el.matches('[data-eb-f=n]')))renameItem(r.v,el.value,r.obj);
  else if(r.k==='trk'&&el.id==='fName'){r.newName=el.value.trim();window._trkRename=r;return}
  else return;save()},true);
/* debts ⇄ due-date trackers: the tracker keeps the detailed record, the debt follows its count */
function loanSync(){let ch=false;s.loans.forEach(l=>{const tr=trFor(l.n);if(!tr)return;const i=T.info(tr);
  if(num(l.paid)!==i.paid){l.paid=i.paid;ch=true}if(num(tr.periods)>0&&num(l.total)!==num(tr.periods)){l.total=num(tr.periods);ch=true}});if(ch)save();return ch}
function trMark(l,up){const tr=trFor(l.n);if(!tr)return false;tr.payments=tr.payments||{};tr.paid=tr.paid||{};
  if(up){const q=T.list(tr).find(x=>!T.paid(tr,x.key));if(!q)return true;tr.payments[q.key]=[...T.ents(tr,q.key),{date:iso(new Date()),amount:num(l.a),paidTo:tr.name,ref:'',method:tr.method||'',notes:'Marked in Debts',auto:true}];tr.paid[q.key]=true}
  else{const q=T.list(tr).filter(x=>T.paid(tr,x.key)&&!T.ents(tr,x.key).some(e=>e.src)).pop();if(!q){toast('That payment came from the Payday checklist. Untick it there.');return true}delete tr.payments[q.key];delete tr.paid[q.key]}
  persist(TKEY,ts);return true}
/* ---- nudges: backup reminder dot + one-time gesture tip on phones ---- */
function bkBadge(){const lb=store('dc_bud_lastbk',null),old=!lb||(Date.now()-new Date(lb))/864e5>=14;document.body.classList.toggle('needbk',!!(hasData()&&old))}
const TOUCH=matchMedia('(hover:none) and (pointer:coarse)');
function gestureTip(pgName){document.querySelectorAll('.gtip').forEach(x=>x.remove());if(!TOUCH.matches||store('dc_bud_tip',false)||!['wallet','bills'].includes(pgName))return;
  const row=document.querySelector(`.pg[data-pg=${pgName}] `+SWIPE_SEL.split(',').map(x=>x.trim()).join(`,.pg[data-pg=${pgName}] `));if(!row)return;
  const tip=document.createElement('div');tip.className='gtip';tip.innerHTML='<span>👆 <b>Swipe left</b> to delete · <b>Swipe right</b> to duplicate · <b>Hold and drag</b> to reorder</span><button type="button" aria-label="Got it">Got it</button>';
  row.parentNode.parentNode.insertBefore(tip,row.parentNode);tip.querySelector('button').addEventListener('click',()=>{persist('dc_bud_tip',true);tip.remove()})}
document.addEventListener('click',e=>{const k=e.target.closest('[data-bk]');if(!k||!ed||ed.type!=='bill')return;s.bills[ed.i].sv=k.dataset.bk==='1';$('bKind').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===k));changed();toast(k.dataset.bk==='1'?'Counts as Savings':'Counts as a cost')});
/* reorder without gestures: Move up / Move down inside every editor */
function mvHTML(n,i,k,fn){if(n<2)return '';return `<div class="g2 mvrow"><button class="btn ghost" type="button" data-mv="-1" data-mvk="${k}" data-mvf="${fn}" ${i<=0?'disabled':''}>↑ Move up</button><button class="btn ghost" type="button" data-mv="1" data-mvk="${k}" data-mvf="${fn}" ${i>=n-1?'disabled':''}>↓ Move down</button></div>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-mv]');if(!b||!ed)return;const d=+b.dataset.mv,to=ed.i+d;if(rowReorder(b.dataset.mvk,ed.i,to)){const f=window[b.dataset.mvf]||{editBill,editGoal,editDebt,editAcct}[b.dataset.mvf];f(to,false);toast(d<0?'Moved up':'Moved down')}});
/* first run: a short setup list on Home until the basics are in */
function setupSteps(){return [
  ['pay','Set your pay schedule',!!s.pay||s.log.length>0,'settings'],
  ['net','Enter your net pay',num(s.net)>0,'plan'],
  ['acct','Add the account your pay goes into',s.bank.length>0,'wallet'],
  ['bill','Add your regular bills and debts',s.bills.length+s.loans.length>0,'plan:bills'],
  ['goal','Create a savings goal',s.accts.length>0,'wallet:goals']]}
function renderSetup(){const box=$('setupCard');if(!box)return;const S=setupSteps(),n=S.filter(x=>x[2]).length;
  if(n===S.length||store('dc_bud_setup_hide',false)){box.hidden=true;box.innerHTML='';return}box.hidden=false;
  box.innerHTML=`<div class="su-h"><div><b>Get started</b><small>${n} of ${S.length} done · you can skip any step</small></div><button type="button" class="su-x" id="suHide" aria-label="Hide setup">Hide</button></div>
    <i class="su-bar"><i style="width:${n/S.length*100}%"></i></i>
    ${S.map(([k,l,ok,go])=>`<button type="button" class="su-i${ok?' ok':''}" ${ok?'disabled':`data-su="${k}" data-go="${go}"`}><i aria-hidden="true">${ok?ICONS.ok:''}</i><span>${l}</span>${ok?'':'<em aria-hidden="true">›</em>'}</button>`).join('')}
    <p class="note">Your data stays on this device. Export a backup from Settings once you're set up.</p>`}
document.addEventListener('click',e=>{if(e.target.closest('#suHide')){persist('dc_bud_setup_hide',true);renderSetup();toast('Setup hidden',{label:'Show',fn:()=>{persist('dc_bud_setup_hide',false);renderSetup()}})}
  const su=e.target.closest('[data-su=pay]');if(su)setTimeout(()=>{const x=$('payType');x&&x.scrollIntoView({block:'center'})},80)});
/* desktop empty states: a short guide instead of a big blank card */
function emptyGuide(title,steps,btn,go){return `<div class="eg"><b>${title}</b><ol>${steps.map(s2=>`<li>${s2}</li>`).join('')}</ol>${btn?`<button type="button" class="btn sm" data-go="${go}">${btn}</button>`:''}</div>`}
/* ========== COMMAND PALETTE (Ctrl/⌘+K or /) + keyboard shortcuts ========== */
let cp=null;
const typing=()=>{const a=document.activeElement;return a&&(a.tagName==='INPUT'||a.tagName==='TEXTAREA'||a.tagName==='SELECT'||a.isContentEditable)};
function cpItems(){const L=[],go=(g,l,k,f)=>L.push({g,l,k:k||'',f});
  [['Home','home',()=>show('home'),'1'],['Payday checklist','check',()=>{show('payday');pyPane('check')},'2'],['Payday plan','plan',()=>{show('payday');pyPane('plan')}],['Payday history','hist',()=>{show('payday');pyPane('hist')}],['Money','wallet',()=>show('wallet'),'3'],['Debts','bills',()=>show('bills'),'4'],['Settings','settings',()=>show('settings'),'5']].forEach(([l,,f,k])=>go('Go to',l,k,f));
  [['Add account','acct'],['Add bill','bill'],['Add debt','debt'],['Add savings goal','goal'],['Add payment tracker','tracker'],['Log a payday','payday']].forEach(([l,k])=>go('Create',l,'',()=>{const b=document.querySelector(`[data-add="${k}"]`);b&&b.click()}));
  go('Do',hidden?'Show amounts':'Hide amounts','H',()=>toggleHide());
  go('Do','Clear cache and update','',()=>clearCache());
  go('Do','Export backup','',()=>{show('settings');$('bdExport').click()});
  go('Do','Switch light / dark','',()=>{const n=document.documentElement.dataset.theme==='dark'?'light':'dark';const b=document.querySelector(`[data-th="${n}"]`);b&&b.click()});
  s.bank.forEach((a,i)=>go('Account',a.n||'Account','',()=>{show('wallet');editAcct(i,false)}));
  s.accts.forEach((g,i)=>go('Goal',g.n||'Goal','',()=>{show('wallet');editGoal(i,false)}));
  s.loans.forEach((l,i)=>go('Debt',l.n||'Debt','',()=>{show('bills');editDebt(i,false)}));
  s.bills.forEach((b,i)=>go('Bill',b.n||'Bill','',()=>{show('payday');pyPane('plan');editBill(i,false)}));
  (ts.trackers||[]).forEach(k=>go('Tracker',k.name||'Tracker','',()=>{show('bills');setTimeout(()=>{const r=document.querySelector(`[data-tid="${k.id}"]`);r&&r.click()},60)}));
  sortedLog().forEach(p=>go('Payday',dLong(T.parse(p.date)),'',()=>{show('payday');pyPane('hist');lDetail(p.id)}));
  return L}
function cpOpen(){if(cp)return;cmHide&&cmHide();closeSheet&&openSh&&closeSheet();
  cp=document.createElement('div');cp.id='cmdK';cp.innerHTML=`<div class="ck-box" role="dialog" aria-label="Search and commands"><div class="ck-in"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input id="ckQ" type="text" placeholder="Search accounts, goals, debts, or type a command" autocomplete="off" aria-label="Search"><kbd>Esc</kbd></div><div class="ck-list" id="ckL" role="listbox"></div><div class="ck-foot"><span><kbd>↑</kbd><kbd>↓</kbd> move</span><span><kbd>Enter</kbd> open</span><span><kbd>1</kbd>–<kbd>5</kbd> pages</span><span><kbd>N</kbd> add new</span><span><kbd>H</kbd> hide amounts</span></div></div>`;
  document.body.appendChild(cp);cp.addEventListener('mousedown',e=>{if(e.target===cp)cpClose()});
  const all=cpItems();let sel=0,cur=[];
  const draw=()=>{const q=$('ckQ').value.trim().toLowerCase();cur=q?all.filter(x=>(x.l+' '+x.g).toLowerCase().includes(q)):all.filter(x=>['Go to','Create','Do'].includes(x.g));sel=Math.min(sel,Math.max(cur.length-1,0));
    let lg='';$('ckL').innerHTML=cur.length?cur.map((x,i)=>{const h=x.g!==lg?`<p class="ck-g">${x.g}</p>`:'';lg=x.g;return h+`<button type="button" role="option" class="ck-i${i===sel?' on':''}" data-ci="${i}"><span>${escapeHTML(x.l)}</span>${x.k?`<kbd>${x.k}</kbd>`:''}</button>`}).join(''):'<p class="ck-none">Nothing matches.</p>';
    const on=$('ckL').querySelector('.on');on&&on.scrollIntoView({block:'nearest'})};
  const run=i=>{const x=cur[i];if(!x)return;cpClose();setTimeout(()=>x.f(),0)};
  $('ckQ').addEventListener('input',()=>{sel=0;draw()});
  $('ckQ').addEventListener('keydown',e=>{if(e.key==='ArrowDown'){e.preventDefault();sel=Math.min(sel+1,cur.length-1);draw()}else if(e.key==='ArrowUp'){e.preventDefault();sel=Math.max(sel-1,0);draw()}else if(e.key==='Enter'){e.preventDefault();run(sel)}else if(e.key==='Escape'){e.preventDefault();cpClose()}});
  $('ckL').addEventListener('click',e=>{const b=e.target.closest('[data-ci]');if(b)run(+b.dataset.ci)});
  draw();$('ckQ').focus()}
function cpClose(){if(cp){cp.remove();cp=null}}
addEventListener('keydown',e=>{
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();cp?cpClose():cpOpen();return}
  if(cp||typing()||openSh||e.ctrlKey||e.metaKey||e.altKey)return;if(document.querySelector('#cfm.on'))return;
  const k=e.key;
  if(k==='/'){e.preventDefault();cpOpen()}
  else if(k>='1'&&k<='5'){show(['home','payday','wallet','bills','settings'][+k-1]);if(k==='2')pyPane('check')}
  else if(k==='n'||k==='N'){e.preventDefault();openSheet('addSheet')}
  else if(k==='h'||k==='H'){toggleHide();toast(hidden?'Amounts hidden':'Amounts shown')}
  else if(k==='?'){cpOpen()}});
/* clear the app's offline copy and load the newest version; saved data stays */
async function clearCache(){try{if(navigator.serviceWorker){const rs=await navigator.serviceWorker.getRegistrations();await Promise.all(rs.filter(r=>r.scope.includes(location.pathname.replace(/[^/]*$/,''))).map(r=>r.unregister()))}
  if(window.caches){const ks=await caches.keys();await Promise.all(ks.filter(k=>k.startsWith('budget-')).map(k=>caches.delete(k)))}}catch(e){console.error(e)}
  toast('Cache cleared · loading the newest version');setTimeout(()=>location.reload(),700)}
document.addEventListener('click',e=>{if(e.target.closest('#bdCache'))ask('Clear cache and update?','Loads the newest version of the app. Your accounts, plan and history stay.','Clear cache').then(ok=>{if(ok)clearCache()})});

/* checklist: right-hand items live in one column wrapper so the two columns size independently */
{const _rc=renderCheck;renderCheck=function(){_rc.apply(this,arguments);const box=$('ckBody');if(!box||box.querySelector(':scope>.ck-right'))return;const L=box.querySelector(':scope>.ck-left');if(!L)return;const w=document.createElement('div');w.className='ck-right';[...box.children].forEach(c=>{if(c!==L)w.appendChild(c)});box.appendChild(w)}}
/* ========== APP SIZE on desktop ==========
   Picked once per device from the monitor (not from the window), so browser zoom (Ctrl +/−, 25%–500%)
   works the normal way instead of being undone. The person can override it in Settings. */
function autoSize(){let a=store('dc_bud_sz_auto',null);if(a==null){const w=screen.width||innerWidth;a=w>=2300?1.25:w>=1900?1.12:1;persist('dc_bud_sz_auto',a)}return a}
function applySize(){const pref=store('dc_bud_sz','auto'),v=pref==='auto'?autoSize():+pref||1;document.documentElement.style.setProperty('--uz',v);
  document.querySelectorAll('[data-sz]').forEach(b=>b.classList.toggle('on',b.dataset.sz===String(pref)));const n=$('sizeNote');if(n)n.textContent=pref==='auto'?'Auto: '+({1:'S','1.12':'M','1.25':'L','1.4':'XL'}[v]||v)+' for this monitor · browser zoom still works':'Fixed for this device · browser zoom still works'}
document.addEventListener('click',e=>{const b=e.target.closest('[data-sz]');if(!b)return;persist('dc_bud_sz',b.dataset.sz);applySize()});
applySize();
document.addEventListener('input',e=>{if(e.target.id==='logQ')renderLog()});
/* ---- dialogs: keep keyboard focus inside the open sheet, give it back when it closes ---- */
let shRet=null;
{const _o=openSheet,_c=closeSheet;
 openSheet=function(id){const ae=document.activeElement;_o.apply(this,arguments);shRet=ae&&ae!==document.body?ae:null;const el=$(id);el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');
   setTimeout(()=>{if(openSh!==el||!FINE.matches)return;const f=el.querySelector('.sh button,.sh input,.sh [tabindex]');f&&f.focus({preventScroll:true})},60)};
 closeSheet=function(){const was=openSh;_c.apply(this,arguments);if(was&&!openSh&&shRet&&FINE.matches){setTimeout(()=>{let el=shRet;if(!document.contains(el)){const d=Object.entries(shRet.dataset||{})[0];el=d?document.querySelector(`[data-${d[0].replace(/[A-Z]/g,m=>'-'+m.toLowerCase())}="${CSS.escape(d[1])}"]`):null}try{el&&el.focus({preventScroll:true})}catch(_){}},30)}}}
document.addEventListener('keydown',e=>{if(e.key!=='Tab'||!openSh)return;const F=[...openSh.querySelectorAll('button,input,select,textarea,a[href],[tabindex]:not([tabindex="-1"])')].filter(x=>!x.disabled&&x.offsetParent);if(!F.length)return;
  const a=F[0],z=F[F.length-1];if(!openSh.contains(document.activeElement)){e.preventDefault();a.focus();return}if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}});
/* ---- install button where the browser supports it (Chrome / Edge on desktop and Android) ---- */
let instEv=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();instEv=e;const b=$('bdInstall');if(b)b.hidden=false});
addEventListener('appinstalled',()=>{instEv=null;const b=$('bdInstall');if(b)b.hidden=true;toast('Installed · open Budget from your apps')});
document.addEventListener('click',e=>{if(e.target.closest('#bdInstall')&&instEv){instEv.prompt();instEv.userChoice.finally(()=>{instEv=null;$('bdInstall').hidden=true})}});
/* phones: page headers stay at the top; after a little scrolling they shrink to a compact bar */
{let tk=0;const hdr=()=>document.querySelector('.pg.on>.ph,.pg.on>.stk,.pg.on .hd');
 const upd=()=>{tk=0;const B=document.body,on=B.classList.contains('scrolled'),y=scrollY;
   /* collapse past 56px, expand only near the very top: no flicker in between */
   const want=on?y>1:y>72;if(want===on)return;const h=hdr(),h0=h?h.offsetHeight:0;B.classList.toggle('scrolled',want);
   /* keep the content under your finger still while the header changes height */
   if(h&&want&&!matchMedia('(min-width:900px)').matches){const d=h0-h.offsetHeight;if(d>0)scrollBy(0,-d)}};
 addEventListener('scroll',()=>{if(!tk)tk=requestAnimationFrame(upd)},{passive:true});upd();
 const _s=show;show=function(){document.body.classList.remove('scrolled');return _s.apply(this,arguments)}}
/* ========== SETTINGS ========== */
function syncChartChips(){const v=chartStyle();document.querySelectorAll('[data-cs]').forEach(b=>b.classList.toggle('on',b.dataset.cs===v));const sn=$('setSnd');if(sn)sn.setAttribute('aria-checked',soundOn())}
document.addEventListener('click',e=>{if(!e.target.closest('#setSnd'))return;try{localStorage.setItem('dc_bud_snd',soundOn()?'off':'on')}catch(_){}syncChartChips();if(soundOn())glassTing(.3)});
document.addEventListener('click',e=>{const b=e.target.closest('[data-cs]');if(!b)return;try{localStorage.setItem('dc_bud_chart',b.dataset.cs)}catch(_){}syncChartChips();paintRing();toast(b.dataset.cs==='glass'?'Glass chart':'Solid chart')});
setTimeout(syncChartChips,0);
function renderSettings(){try{renderAbout()}catch(e){console.error(e)}const lb=store('dc_bud_lastbk',null),days=lb?Math.floor((Date.now()-new Date(lb))/864e5):null;
  const el=$('bkLast');if(el){el.textContent=lb?'Last backup: '+dShort(new Date(lb))+(days>=14?' · it has been '+days+' days, export a new one':''):'No backup yet. Export one so you never lose your data.';el.className='bk-last'+(!lb||days>=14?' warn':'')}
  const n=(x,k)=>x+' '+k+(x===1?'':'s'),subs=s.bank.reduce((a,b)=>a+(hasSubs(b)?b.subs.length:0),0),ents=s.log.reduce((a,p)=>a+p.items.length,0);
  const rows=[['Accounts',n(s.bank.length,'account')+(subs?' · '+n(subs,'sub-account'):'')],['Savings goals',n(s.accts.length,'goal')],['Debts',n(s.loans.length,'debt')+' · '+n(ts.trackers.length,'tracker')],['Payday history',n(s.log.length,'payday')+' · '+n(ents,'entry').replace('entrys','entries')],['Bills in plan',n(s.bills.length,'bill')],['Stored on','This device and browser only']];
  const dc=$('dataCard');if(dc)dc.innerHTML=rows.map(([k,v])=>`<div><span>${k}</span><b>${escapeHTML(v)}</b></div>`).join('')}
/* one backup file for everything; older budget-only or trackers-only files still import */
function afterImport(){applyProfile();renderPaySet();fillInputs();splitRows();changed();tsave()}
const hasData=()=>!!(num(s.net)||s.bills.length||s.loans.length||s.accts.length||s.bank.length||s.log.length||ts.trackers.length);
$('bdExport').addEventListener('click',()=>{if(!hasData()){toast('Nothing to back up yet. Add your data first.');return}const d=iso(new Date());dlFile('budget-backup-'+d+'.json',JSON.stringify({app:'diyelo-budget',version:3,exported:new Date().toISOString(),budget:s,trackers:ts}),'application/json',()=>{persist('dc_bud_lastbk',new Date().toISOString());if(document.querySelector('.pg.on[data-pg=settings]'))renderSettings();toast('Backup saved')})});
$('bdImport').addEventListener('click',()=>$('bdFile').click());
$('bdFile').addEventListener('change',e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const r=new FileReader();
  r.onload=()=>{let j;try{j=JSON.parse(r.result)}catch(x){toast('That file is not a valid backup');return}
    const okB=b=>b&&Array.isArray(b.bills)&&Array.isArray(b.accts)&&Array.isArray(b.pct),okT=t=>t&&Array.isArray(t.trackers);
    let B=null,Tr=null,what='';
    if(j&&j.app==='diyelo-budget'){B=okB(j.budget)?j.budget:null;Tr=okT(j.trackers)?j.trackers:null;what='everything'}
    else if(okB(j)){B=j;what='budget only (older backup)'}else if(okT(j)){Tr=j;what='payment trackers only (older backup)'}
    if(!B&&!Tr){toast('That file is not a valid backup');return}
    ask('Restore this backup?','This replaces your current '+(B&&Tr?'data':B?'plan, debts, goals, accounts and log':'payment trackers')+' with the backup ('+what+').','Restore').then(ok=>{if(!ok)return;
      const snap={s:JSON.stringify(s),ts:JSON.stringify(ts)};
      if(B){s=norm(B);settleAll()}if(Tr){ts=Tr;ts.currency=SYM[ts.currency]?ts.currency:'PHP';ts.trackers.forEach(tnorm)}
      afterImport();toast('Backup restored · '+s.bank.length+' accounts, '+s.log.length+' paydays',{label:'Undo',fn:()=>{s=norm(JSON.parse(snap.s));ts=JSON.parse(snap.ts);afterImport();toast('Your previous data is back')}})})};
  r.readAsText(f)});
$('bdReset').addEventListener('click',()=>{ask('Erase all data?','Plan, debts, goals, accounts, payday log and payment trackers will all be cleared. Export a backup first if you want to keep them.','Erase').then(ok=>{if(!ok)return;const snap={s:JSON.stringify(s),ts:JSON.stringify(ts)};s=blank();ts={version:1,currency:ts.currency||'PHP',trackers:[]};afterImport();toast('All data erased',{label:'Undo',fn:()=>{s=norm(JSON.parse(snap.s));ts=JSON.parse(snap.ts);afterImport();toast('Your data is back')}})})});

/* ========== RENDER ========== */
function render(){setTimeout(()=>addPasteBtns(),0);try{renderSetup()}catch(e){console.error(e)}try{bkBadge()}catch(_){}try{renderPaySet()}catch(_){}try{trackSync()}catch(e){console.error(e)}const p=(document.querySelector('.pg.on')||{dataset:{}}).dataset.pg;
  if(p==='home')renderHome();else if(p==='payday'){fillInputs();renderPlan();renderLog();renderCheck()}else if(p==='wallet')renderWallet();else if(p==='bills')renderBills();else if(p==='settings'){setEye();renderSettings()}else setEye()}
settleAll();try{trackSync()}catch(_){}applyProfile();renderPaySet();dkMount();fillInputs();splitRows();planTab('pay');pyPane('check');
setTimeout(()=>fxUpdate(),1500);
/* tab bar shrinks while scrolling down and grows back when scrolling up (like Instagram) */
(function(){let last=0,ticking=false;const tb=$('tabbar');
  /* the page may scroll on window or on <body>; sheets scroll too, so ignore scrolling inside them */
  document.addEventListener('scroll',e=>{const t=e.target;if(t&&t.closest&&t.closest('.sheet'))return;if(ticking)return;ticking=true;requestAnimationFrame(()=>{const y=Math.max(scrollY,document.body.scrollTop,document.documentElement.scrollTop),d=y-last;
    if(y<40||d<-6)tb.classList.remove('mini');else if(d>6)tb.classList.add('mini');
    if(Math.abs(d)>6)last=y;ticking=false})},{passive:true,capture:true});
  document.addEventListener('click',e=>{if(e.target.closest('[data-tab]'))tb.classList.remove('mini')},true)})();
show('home');

/* ========== BOOT: logo and loading bar, then straight into the app ========== */
(function(){
  const boot=$('boot'),bl=$('bootLog'),fill=$('bootFill');
  const LINES=['Starting','Loading Budget','Reading saved numbers','Loading payment tracker','Checking offline mode','Ready'];
  const P=[7,17,26,38,47,61,70,83,92,100];
  let bt=null,booted=false;
  function finish(){if(booted)return;booted=true;clearInterval(bt);fill.style.width='100%';boot.classList.add('out');setTimeout(()=>{boot.hidden=true},520);render()}
  /* write the Di stroke by stroke. Done in JS (not CSS) because iPhone Safari does not repaint animated masks */
  function writeDi(done0){const mk=boot.querySelector('.boot-mark');if(!mk)return;const ps=[...mk.querySelectorAll('.dm')];mk.classList.remove('lit');
    const plan=[[250,700],[950,850],[1850,250]],ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,t0=performance.now();
    /* real lengths in drawing units: iPhone Safari ignores pathLength on dashes, which left a faint full logo showing */
    const L=ps.map(p=>{let l=0;try{l=p.getTotalLength()}catch(e){}return (l||3000)+20});
    const CAP=90;ps.forEach((p,i)=>{p.setAttribute('stroke-dasharray',L[i]+' '+(L[i]+CAP*2));p.setAttribute('stroke-dashoffset',L[i]+CAP);p.style.visibility='visible'});
    if(matchMedia('(prefers-reduced-motion: reduce)').matches){ps.forEach(p=>p.setAttribute('stroke-dashoffset','0'));mk.classList.add('lit');done0&&done0();return}
    const step=now=>{const t=now-t0;let done=true;ps.forEach((p,i)=>{const [st,du]=plan[i]||[0,1],k=Math.max(0,Math.min(1,(t-st)/du));if(k<1)done=false;p.setAttribute('stroke-dashoffset',((L[i]+CAP)*(1-ease(k))).toFixed(1))});
      if(done){mk.classList.add('lit');done0&&done0()}else requestAnimationFrame(step)};requestAnimationFrame(step)}
  function run(){
    booted=false;boot.hidden=false;boot.classList.remove('out','card','loading');fill.style.width='0';clearInterval(bt);writeDi(()=>{if(booted)return;boot.classList.add('loading');startLoad()});return}
  function startLoad(){
    if(matchMedia('(prefers-reduced-motion: reduce)').matches){bl.textContent='Ready';fill.style.width='100%';setTimeout(finish,300);return}
    let i=0;clearInterval(bt);bt=setInterval(()=>{bl.textContent=LINES[Math.min(LINES.length-1,Math.floor(i/P.length*LINES.length))];fill.style.width=P[i]+'%';if(++i>=P.length){clearInterval(bt);setTimeout(finish,400)}},190);
  }
  boot.addEventListener('click',finish);
  addEventListener('keydown',e=>{if(!booted&&(e.key==='Enter'||e.key==='Escape'||e.key===' ')){e.preventDefault();finish()}});
  run();
})();

/* optional dates: iPhone's date picker has no way to empty the box, so give it a Clear button */
document.addEventListener('click',e=>{const b=e.target.closest('.dclr');if(!b)return;e.preventDefault();const inp=b.parentElement.querySelector('input[type=date]');if(!inp)return;
  inp.value='';inp.dispatchEvent(new Event('input',{bubbles:true}));inp.dispatchEvent(new Event('change',{bubbles:true}));b.hidden=true;toast('Start date cleared')});
['input','change'].forEach(ev=>document.addEventListener(ev,e=>{const el=e.target;if(el.matches&&el.matches('input[type=date][data-opt]')){const b=el.parentElement.querySelector('.dclr');if(b)b.hidden=!el.value}},true));
