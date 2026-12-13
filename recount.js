// Поштучний перерахунок: спільний для складу кур'єра і «Керування».
window.Recount=(function(){
const CSS=`.x-two{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:0 0 10px}.x-two button{border-radius:14px;padding:11px 6px;border:1px solid #1d3557;background:#0f1a2c;color:#dff1ff;font:inherit;font-weight:800}.x-two button.x-g{border-color:#c99a2e;background:#1d1910}.x-two small{display:block;font-weight:500;font-size:12px;color:#9c9585}
#rc{position:fixed;inset:0;z-index:80;background:#0a0a0b;color:#f3ecd8;overflow:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;font:15px/1.4 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif}
#rc .x-w{max-width:560px;margin:0 auto;padding:max(30px,env(safe-area-inset-top)) 14px 120px}#rc h1{margin:4px 0 2px;font-size:24px}#rc .x-mut{color:#9c9585;font-size:13px}#rc button{font:inherit;touch-action:manipulation}
#rc .x-bk{background:none;border:0;color:#7cc8ff;font-weight:700;padding:4px 0;margin:0}#rc .x-m{color:#f5d77a;font-weight:900;margin:18px 0 6px}#rc .x-sec{color:#9c9585;font-size:11.5px;font-weight:800;letter-spacing:1px;text-transform:uppercase;margin:16px 0 6px}
#rc .x-c{background:#151517;border:1px solid #2a2620;border-radius:14px;padding:8px 12px;margin-bottom:6px}#rc .x-l{display:flex;justify-content:space-between;gap:10px;padding:6px 0;border-top:1px solid #2a2620}#rc .x-l:first-child{border-top:0}#rc .x-l b{white-space:nowrap}
#rc .x-top{display:flex;justify-content:space-between;gap:8px}#rc .x-st{display:flex;gap:6px;margin-top:7px}#rc .x-st button,#rc .x-st input{border:1px solid #2a2620;border-radius:10px;background:#0a0a0b;color:#f3ecd8;height:42px;width:46px;text-align:center;font-weight:800;padding:0}#rc .x-st input{width:58px;color:#f5d77a;font-size:17px;font-family:inherit}#rc .x-st .x-y{flex:1;width:auto;background:#0f1a2c;border-color:#1d3557}#rc .x-st .x-y.x-on{background:#12271b;border-color:#2f7a52;color:#5dcaa5}
#rc .x-big,#rc .x-alt{display:block;width:100%;border-radius:14px;padding:14px;font-weight:800;margin-top:10px}#rc .x-big{border:0;background:linear-gradient(135deg,#f5d77a,#c99a2e);color:#1a1308}#rc .x-big:disabled{opacity:.5}#rc .x-alt{border:1px solid #1d3557;background:#0f1a2c;color:#dff1ff}#rc .x-del{display:block;margin:14px auto 0;background:none;border:0;color:#ff9d8f}
#rc .x-r{display:flex;align-items:center;gap:8px;padding:7px 0;border-top:1px solid #2a2620}#rc .x-r .x-n{flex:1;min-width:0}#rc .x-r:first-child{border-top:0}#rc .x-r small{display:block;color:#9c9585}#rc .x-r button{border:1px solid #2a2620;border-radius:8px;background:#0a0a0b;color:#f3ecd8;width:34px;height:34px;font-weight:800}#rc .x-r>b{min-width:22px;text-align:center}#rc .x-bad{color:#ff9d8f;font-weight:800;min-width:30px;text-align:right}#rc .x-ok{color:#5dcaa5;font-weight:800;min-width:30px;text-align:right}
#rc .x-sold{background:#0f1a2c;border:1px solid #1d3557;border-radius:14px;padding:10px 12px;margin:10px 0 4px;display:grid;grid-template-columns:1fr auto;gap:2px 10px;align-items:baseline}#rc .x-sold b{font-size:22px;color:#f5d77a}#rc .x-sold small{grid-column:1/-1;color:#9c9585;font-size:13px}
#rc .x-warn{background:#2a2110;border:1px solid #6b5420;border-radius:12px;padding:10px 12px;margin:8px 0;font-size:13.5px}#rc .x-tot{background:#1d1910;border:2px solid #c99a2e;border-radius:14px;padding:12px;text-align:center;margin-top:12px}#rc .x-tot b{display:block;font-size:32px;color:#f5d77a}
#rc input[type=date],#rc input.x-q{width:100%;box-sizing:border-box;background:#0f1a2c;border:1px solid #1d3557;border-radius:12px;padding:11px 12px;color:#f3ecd8;font:inherit;color-scheme:dark}
#rc .x-pk{display:flex;justify-content:space-between;width:100%;text-align:left;background:#151517;border:1px solid #2a2620;border-radius:12px;padding:11px 12px;margin-top:5px;color:#f3ecd8}
#rc .x-t{position:fixed;left:14px;right:14px;bottom:20px;max-width:532px;margin:0 auto;background:#0f3d31;border:1px solid #1D9E75;border-radius:14px;padding:12px;color:#bff0dd;text-align:center}`;
const st=document.createElement("style");st.textContent=CSS;document.head.appendChild(st);
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const eur=v=>(Math.round(v*100)/100).toFixed(2).replace(".",",")+" €";
const dm=t=>t?new Date(t).toLocaleDateString("uk-UA",{day:"2-digit",month:"2-digit"}):"—";
const ls={get(k){try{return JSON.parse(localStorage.getItem(k)||"null")}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let O=null,cur=null,dirty={},screen="start",timer=null,saving=null,busy=false,extra=[],pq="",info={},tt=null,touched=new Set(),P=null,due=null;
const key=()=>"rc_"+O.point;
const nm=f=>info[f]?info[f].name:f;
const mid=f=>info[f]?info[f].mid:String(f).split("__")[0];
const mname=m=>info["m:"+m]||m;
function maps(){info={};for(const c in CATALOG)for(const m of CATALOG[c]){info["m:"+m.id]=m.name;info["c:"+m.id]=c;for(const f of m.flavors)info[f.id]={name:f.name,mid:m.id}}}
const rows=()=>(cur&&cur.rows)||{};
const fids=()=>{const s=O.stock(),set=new Set(Object.keys(s).filter(f=>s[f]>0).concat(Object.keys(rows()),extra));
  const order=[];for(const c in CATALOG)for(const m of CATALOG[c])for(const f of m.flavors)if(set.delete(f.id))order.push(f.id);return order.concat([...set])};
const val=f=>rows()[f]?rows()[f][0]:null;
const exp=f=>rows()[f]?rows()[f][1]:(O.stock()[f]||0);
const diffs=()=>Object.keys(rows()).map(f=>({f,exp:rows()[f][1],fact:rows()[f][0],d:rows()[f][0]-rows()[f][1]}));
function toast(s){const r=document.getElementById("rc");if(!r)return;let e=r.querySelector(".x-t");if(!e){e=document.createElement("div");e.className="x-t";r.appendChild(e)}e.textContent=s;clearTimeout(tt);tt=setTimeout(()=>e.remove(),2600)}
function apply(j){cur=j.cur||null;if(j.period){P=j.period;due=j.due||null;if(O.got)O.got(P,due)}if(cur)for(const f in dirty){const d=dirty[f];cur.rows[f]=[d[0],d[1]&&cur.rows[f]?cur.rows[f][1]:(O.stock()[f]||0)]}if(O.upd)O.upd(cur)}
function set(f,v,keep,later){v=Math.max(0,Math.min(999,v));const e=keep&&rows()[f]?rows()[f][1]:(O.stock()[f]||0);
  cur.rows[f]=[v,e];dirty[f]=[v,keep?1:0];ls.set(key(),{id:cur.id,dirty});later?setTimeout(draw,300):draw();clearTimeout(timer);timer=setTimeout(save,900)}
async function call(body){const j=await O.send(body);if(!j||!j.ok)throw (j&&j.error)||"net";return j}
async function save(){
  if(saving){await saving;return save()}
  if(!Object.keys(dirty).length)return true;
  saving=(async()=>{const batch=Object.assign({},dirty),a={},k={};for(const f in batch)(batch[f][1]?k:a)[f]=batch[f][0];
    try{if(O.before&&!(await O.before()))throw "net";const j=await call({op:"save",id:cur.id,rows:a,keepRows:k});
      for(const f in batch)if(dirty[f]===batch[f])delete dirty[f];apply(j);ls.set(key(),{id:cur&&cur.id,dirty});return true}
    catch(e){toast(e==="sent"?"Перерахунок уже відправлено":"Немає зв'язку: збережено в телефоні, надішлю пізніше");return false}})();
  const ok=await saving;saving=null;return ok}
async function op(body,done){if(busy)return;busy=true;draw();
  try{if(!(await save()))throw 0;const j=await call(body);busy=false;done(j)}catch(e){busy=false;draw();if(e)toast("Не вдалося. Перевір інтернет і спробуй ще раз.")}}
function units(sales,diff){const n={all:0,liquid:0,disposable:0},add=(f,v)=>{n.all+=v;const c=info["c:"+mid(f)];if(c in n)n[c]+=v};
  for(const f in sales||{})add(f,sales[f]);for(const x of diff||[])add(x.f,-x.d);return n}
const period=()=>O.money?(cur?{from:cur.from,sales:cur.sales,self:cur.self}:O.period()):P;
function sold(diff){const p=period();if(!p)return"";const n=units(p.sales,diff),self=units(p.self).all;
  return `<div class="x-sold"><span>Продано ${p.from?"з "+dm(p.from):"за весь час обліку"}</span><b>${n.all} шт</b><small>рідин ${n.liquid} · одноразок ${n.disposable}${self?" · взяв собі "+self:""}</small></div>`}
async function count(){busy=true;draw();
  try{if(!(await save()))throw 0;if(cur.status!=="sent"){if(O.before&&!(await O.before()))throw 0;apply(await call({op:"save",id:cur.id,rows:{},keepRows:{}}))}}
  catch(e){if(!O.money)due=null;toast("Немає зв'язку: суму покажу, коли з'явиться інтернет")}
  busy=false;screen="result";draw()}
function start(){op({op:"save",id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),rows:{},keepRows:{}},j=>{dirty={};apply(j);screen="count";draw()})}

function money(){const M=O.money,by={},g=f=>by[mid(f)]||(by[mid(f)]={sales:0,diff:0,self:0});
  for(const f in cur.sales||{})g(f).sales+=cur.sales[f];
  for(const f in cur.self||{})g(f).self+=cur.self[f];
  for(const x of diffs())g(x.f).diff+=x.d;
  const R={lines:[],sold:0,sum:0,selfN:0,selfSum:0,profit:0,miss:0,short:0,extra:0};
  for(const x of diffs()){if(x.d<0)R.short-=x.d;else R.extra+=x.d}
  for(const m in by){const b=by[m],n=b.sales-b.diff,rate=M.rates[m]||[],give=O.point==="haid"?M.price(m):rate[0],cost=rate[1];
    R.sold+=n;R.selfN+=b.self;
    if(n){if(give>0){R.sum+=n*give;R.lines.push([mname(m),n,give]);if(cost>=0)R.profit+=n*(give-cost)}else R.miss+=n}
    if(b.self&&O.point!=="haid"){if(cost>0)R.selfSum+=b.self*cost;else R.miss+=b.self}}
  R.pays=M.pays.filter(p=>p[2]===O.point);R.card=R.pays.reduce((a,p)=>a+p[3],0);
  R.total=Math.round((R.sum+R.selfSum-R.card)*100)/100;return R}

function head(t,sub){return `<button class="x-bk" data-rc="close">← Назад</button><h1>${t}</h1><div class="x-mut">${esc(O.title)}${sub?" · "+sub:""}</div>`}
function vStart(){const last=O.last(),days=last?Math.floor((Date.now()-new Date(last))/864e5):null,H=O.hist();
  const done=cur?Object.keys(rows()).length:0;
  return head("Розрахунок")+sold()+`<div class="x-c" style="margin-top:12px"><div class="x-l"><span>Минулий розрахунок</span><b>${last?dm(last):"ще не було"}</b></div><div class="x-l"><span>Сьогодні</span><b>${dm(Date.now())}</b></div>${last?`<div class="x-l"><span>Минуло днів</span><b>${days}</b></div>`:""}</div>
   ${cur?`<button class="x-big" data-rc="go">${cur.status==="sent"?"Переглянути відправлений":"Продовжити перерахунок · пораховано "+done}</button>`:`<button class="x-big" data-rc="start" ${busy?"disabled":""}>Почати новий перерахунок</button>`}
   ${H.length?`<div class="x-sec">Попередні</div><div class="x-c">${H.map(h=>{const q=h.report;if(q&&q.total!=null)return `<div class="x-l"><span>${dm(h.sent)} · продано ${q.sold} шт${q.liq!=null?` (рідин ${q.liq}, одноразок ${q.disp})`:""}</span><b>${eur(q.total)}</b></div>`;let s=0,x=0;for(const f in h.rows){const d=h.rows[f][0]-h.rows[f][1];d<0?s-=d:x+=d}return `<div class="x-l"><span>${dm(h.sent)}</span><b>бракувало ${s} · зайвих ${x}</b></div>`}).join("")}</div>`:""}`}
function vCount(){const L=fids(),n=L.filter(f=>val(f)!==null).length;let h=head("Перерахунок",`пораховано ${n} з ${L.length}`)+`<div class="x-mut">Можна вийти й продовжити пізніше.</div>`,m="";
  for(const f of L){if(mid(f)!==m){m=mid(f);h+=`<div class="x-m">${esc(mname(m))}</div>`}
    const v=val(f),e=exp(f);
    h+=`<div class="x-c" data-row="${esc(f)}"><div class="x-top"><b>${esc(nm(f))}</b><span class="x-mut">має бути ${e}</span></div><div class="x-st"><button class="x-y${v===e?" x-on":""}" data-rc="same" data-f="${esc(f)}">✓ є ${e}</button><button data-rc="dec" data-f="${esc(f)}">−</button><input type="number" inputmode="numeric" min="0" data-rcv="${esc(f)}" value="${v===null?"":v}" placeholder="?"><button data-rc="inc" data-f="${esc(f)}">+</button></div></div>`}
  return h+`<button class="x-alt" data-rc="pick">＋ Є смак, якого немає в списку</button><button class="x-big" data-rc="result">Порахувати</button><button class="x-del" data-rc="cancel">Скасувати перерахунок</button>`}
function vPick(){const q=pq.trim().toLowerCase(),have=new Set(fids());let L=[];
  for(const c in CATALOG)for(const m of CATALOG[c])for(const f of m.flavors)if(!have.has(f.id)&&(!q||(m.name+" "+f.name).toLowerCase().includes(q)))L.push([f.id,f.name,m.name]);
  return L.slice(0,40).map(x=>`<button class="x-pk" data-rc="add" data-f="${esc(x[0])}"><b>${esc(x[1])}</b><span class="x-mut">${esc(x[2])}</span></button>`).join("")||`<div class="x-mut">Нічого не знайдено</div>`}
function line(x,edit){return `<div class="x-r"><span class="x-n">${esc(nm(x.f))}<small>${esc(mname(mid(x.f)))} · має ${x.exp}</small></span>${edit?`<button data-rc="kdec" data-f="${esc(x.f)}">−</button><b>${x.fact}</b><button data-rc="kinc" data-f="${esc(x.f)}">+</button>`:`<b>${x.fact}</b>`}<span class="${x.d<0?"x-bad":"x-ok"}">${x.d>0?"+"+x.d:x.d<0?"−"+-x.d:"✓"}</span></div>`}
function vResult(){const D=diffs(),order=fids(),bad=D.filter(x=>x.d||touched.has(x.f)).sort((a,b)=>order.indexOf(a.f)-order.indexOf(b.f)),good=D.filter(x=>!x.d&&!touched.has(x.f)),owner=!!O.money,edit=owner||cur.status==="draft";
  let s=0,e=0;bad.forEach(x=>x.d<0?s-=x.d:e+=x.d);
  let h=head(s+e?"Що не сходиться":"Все сходиться",owner?(cur.from?dm(cur.from):"з початку")+" – "+dm(cur.sent||Date.now()):"")+
    sold(D)+`<div class="x-warn">Бракує <b>${s} шт</b> · зайвих <b>${e} шт</b></div>${bad.length?`<div class="x-c">${bad.map(x=>line(x,edit)).join("")}</div>`:""}
    <details><summary class="x-mut">Зійшлося: ${good.length}</summary><div class="x-c">${good.map(x=>line(x,edit)).join("")}</div></details>`;
  if(!owner){if(due)h+=`<div class="x-tot">${due.total<0?"ВЛАСНИК ТОБІ ВИНЕН":"ДО ЗДАЧІ ЗА ПЕРІОД"}<b>${eur(Math.abs(due.total))}</b><span class="x-mut">${due.card?"вже враховано "+eur(due.card)+" на карту · ":""}${due.miss?"сума неповна, власник перевірить":"остаточно після перевірки власником"}</span></div>`;
    return h+(cur.status==="sent"?`<div class="x-warn">Відправлено власнику ${dm(cur.sent)}. Залишки зміняться, коли він підтвердить.</div>`
    :`<button class="x-alt" data-rc="go">← Повернутись до підрахунку</button><button class="x-big" data-rc="send" ${busy?"disabled":""}>Відправити власнику</button>`)}
  const M=money(),who=O.who,left=fids().filter(f=>val(f)===null).length;
  h+=`<div class="x-sec">Рахувати продажі з дати</div><input type="date" id="rcfrom" value="${cur.from?new Date(cur.from).toLocaleDateString("sv-SE"):""}">
   ${O.last()?"":`<div class="x-warn">Це перший розрахунок тут: без дати продажі рахуються з самого початку журналу. Якщо частину вже розрахували, вкажи дату.</div>`}
   <div class="x-sec">Гроші (бачиш тільки ти)</div><div class="x-c">${M.lines.map(l=>`<div class="x-l"><span>${esc(l[0])} · ${l[1]} × ${eur(l[2])}</span><b>${eur(l[1]*l[2])}</b></div>`).join("")}
   <div class="x-l"><span>Продано разом з нестачею · ${M.sold} шт</span><b>${eur(M.sum)}</b></div>
   ${O.point!=="haid"?`<div class="x-l"><span>${esc(who)} взяв собі · ${M.selfN} шт, по закупці</span><b>+${eur(M.selfSum)}</b></div>`:""}
   ${M.pays.map(p=>`<div class="x-l"><span>На карту ${p[1].slice(8)}.${p[1].slice(5,7)}${p[4]?" · "+esc(p[4]):""}</span><b class="x-ok">−${eur(p[3])}</b></div>`).join("")}</div>
   ${M.selfN>4?`<div class="x-warn">Собі взято ${M.selfN} шт, а можна 4 на місяць.</div>`:""}
   ${e?`<div class="x-warn">Є зайві ${e} шт. Перевір, чи не переплутані смаки і чи внесена вся поставка.</div>`:""}
   ${cur.manual?`<div class="x-warn">За цей час були ручні перерахунки (${cur.manual>0?"+":""}${cur.manual} шт). У гроші вони не входять.</div>`:""}
   ${M.miss?`<div class="x-warn">Без ставки: ${M.miss} шт, вони не пораховані. Впиши ставку в «Журналі».</div>`:""}
   ${left?`<div class="x-warn">Не пораховано смаків: ${left}. Вони залишаться без змін.</div>`:""}
   <div class="x-tot">${O.point==="haid"?"ПРОДАЖІ":M.total<0?"ТИ ВИНЕН: "+esc(who):"ЗАБРАТИ · "+esc(who)}<b>${eur(Math.abs(M.total))}</b><span class="x-mut">твій прибуток після закупки: ${eur(M.profit)}</span></div>
   <button class="x-alt" data-rc="go">← Повернутись до підрахунку</button><button class="x-big" data-rc="confirm" ${busy?"disabled":""}>Підтвердити розрахунок</button><button class="x-del" data-rc="cancel">Скасувати перерахунок</button>`;
  return h}
function draw(){const r=document.getElementById("rc");if(!r)return;const y=r.scrollTop,same=r.dataset.s===screen,open=r.querySelector("details")?.open;
  r.dataset.s=screen;
  r.innerHTML=`<div class="x-w">${screen==="start"?vStart():screen==="count"?vCount():screen==="pick"?head("Додати смак")+`<input class="x-q" id="rcq" placeholder="Пошук смаку або моделі" value="${esc(pq)}"><div id="rcl">${vPick()}</div><button class="x-alt" data-rc="go">← До підрахунку</button>`:vResult()}</div>`;
  r.scrollTop=same?y:0;if(same&&open){const d=r.querySelector("details");if(d)d.open=true}
  const q=r.querySelector("#rcq");if(q)q.oninput=()=>{pq=q.value;r.querySelector("#rcl").innerHTML=vPick()};
  const d=r.querySelector("#rcfrom");if(d)d.onchange=()=>op({op:"from",id:cur.id,from:d.value},j=>{apply(j);draw()})}
function close(){const r=document.getElementById("rc");if(r)r.remove();clearTimeout(timer);const o=O;save().then(()=>o&&o.reload&&o.reload())}
async function click(ev){const b=ev.target.closest("[data-rc]");if(!b)return;const a=b.dataset.rc,f=b.dataset.f;
  if(a==="close")close();
  else if(a==="start")start();
  else if(a==="go"){screen=cur&&cur.status==="sent"&&!O.money?"result":screen==="start"&&cur.status==="sent"?"result":"count";draw()}
  else if(a==="same")set(f,exp(f));
  else if(a==="inc")set(f,val(f)===null?exp(f)+1:val(f)+1);
  else if(a==="dec")set(f,val(f)===null?Math.max(0,exp(f)-1):val(f)-1);
  else if(a==="kinc"){touched.add(f);set(f,val(f)+1,true)}
  else if(a==="kdec"){touched.add(f);set(f,val(f)-1,true)}
  else if(a==="pick"){pq="";screen="pick";draw()}
  else if(a==="add"){extra.push(f);screen="count";draw();const r=document.querySelector(`#rc [data-row="${CSS_esc(f)}"]`);if(r)r.scrollIntoView({block:"center"})}
  else if(a==="result"){const miss=fids().filter(x=>val(x)===null);
    if(miss.length&&!O.money){toast("Ще не пораховано: "+miss.length);const r=document.querySelector(`#rc [data-row="${CSS_esc(miss[0])}"]`);if(r)r.scrollIntoView({block:"center"});return}
    count()}
  else if(a==="send"){if(await O.ask("Відправити перерахунок власнику? Після цього змінити його зможе тільки він."))op({op:"send",id:cur.id},j=>{apply(j);draw();toast("Відправлено")})}
  else if(a==="cancel"){if(await O.ask("Скасувати цей перерахунок? Залишки не зміняться."))op({op:"cancel",id:cur.id},()=>{cur=null;dirty={};ls.set(key(),null);if(O.upd)O.upd(null);screen="start";draw()})}
  else if(a==="confirm"){const M=money();
    if(!(await O.ask("Підтвердити розрахунок на "+eur(M.total)+"? Залишки складу стануть як по факту.")))return;
    op({op:"confirm",id:cur.id,report:{liq:units(cur.sales,diffs()).liquid,disp:units(cur.sales,diffs()).disposable,sold:M.sold,sum:M.sum,self:M.selfN,selfSum:M.selfSum,card:M.card,total:M.total,profit:M.profit,short:M.short,extra:M.extra,pays:M.pays.map(p=>p[0])}},()=>{ls.set(key(),null);cur=null;dirty={};if(O.upd)O.upd(null);close();O.done&&O.done()})}}
const CSS_esc=s=>String(s).replace(/["\\]/g,"\\$&");
function open(o){O=o;maps();cur=o.cur()?JSON.parse(JSON.stringify(o.cur())):null;dirty={};extra=[];touched=new Set();screen="start";busy=false;P=o.period?o.period():null;due=o.due?o.due():null;
  const s=ls.get(key());if(cur&&s&&s.id===cur.id&&s.dirty){dirty=s.dirty;apply({cur});setTimeout(save,300)}
  let r=document.getElementById("rc");if(r)r.remove();r=document.createElement("div");r.id="rc";document.body.appendChild(r);
  r.addEventListener("click",e=>{e.stopPropagation();click(e)});
  r.addEventListener("change",e=>{const i=e.target.closest("[data-rcv]");if(i&&i.value!=="")set(i.dataset.rcv,Math.round(+i.value),false,true)});
  draw()}
function btn(el,calc){if(!el)return;if(!calc){el.style.display="none";return}el.style.display="";
  const c=calc.cur;el.innerHTML="🧮 Розрахунок<small>"+(c?(c.status==="sent"?"чекає перевірки":"не завершений"):calc.last?"останній "+dm(calc.last):"ще не було")+"</small>"}
return{open,btn,dm,save}
})();
