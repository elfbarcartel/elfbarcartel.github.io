window.SHOP_CONFIG = {
  // Посилання на Google Apps Script (таблиця "Elfbar"). Поки порожньо — демо-режим, перемикачі зберігаються лише в цьому браузері.
  API_URL: "https://script.google.com/macros/s/AKfycbyuvQ_xDCmBRTvwXckJdxxjnI9ykaRAyGgPSvv11nPgUhKImQrVJwq-9knSVOxlcmWPGA/exec",
  ORDER_USERNAME: "Elfbarfreiburgde",
  // Головний міні-застосунок бота (для посилання «Запроси друга»)
  APP_LINK: "https://t.me/ElfBarCartelBot"
};

// Сервер Google інколи «губить» відповідь: запит виконався, а відповідь не дійшла. Щоб програма не висіла безкінечно,
// кожен запит до скрипта має ліміт часу; GET-запит (лише читання) при цьому повторюється один раз.
(function(){
  const f=window.fetch.bind(window);
  window.fetch=function(u,o){
    if(typeof u!=="string"||u.indexOf("script.google")<0||(o&&o.signal)||!window.AbortController)return f(u,o);
    const once=ms=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),ms);return f(u,Object.assign({},o||{},{signal:c.signal})).finally(()=>clearTimeout(t))};
    return o&&o.method==="POST"?once(30000):once(15000).catch(()=>once(20000));
  };
})();

window.Avail = {
  ok: false,
  async load() {
    const api = SHOP_CONFIG.API_URL;
    if (!api) {
      try { return new Set(JSON.parse(localStorage.getItem("demo_off") || "[]")); } catch (e) { return new Set(); }
    }
    try {
      const r = await fetch(api + "?t=" + Date.now());
      const j = await r.json();
      Avail.merge(j.add);
      Avail.stock = j.stock || null;
      Avail.ok = true;
      return new Set(j.off || []);
    } catch (e) { return new Set(); }
  },
  // Нові моделі й смаки, додані з міні-застосунку «Наявність», дописуються в каталог і ціни
  merge(add) {
    if (!add || !window.CATALOG) return;
    const P = window.PRICES || (window.PRICES = {});
    for (const c in CATALOG) {
      CATALOG[c] = CATALOG[c].filter(m => !m.x);
      for (const m of CATALOG[c]) m.flavors = m.flavors.filter(f => !f.x);
    }
    for (const k in P) if (P[k] && P[k].x) delete P[k];
    const byId = {};
    for (const c in CATALOG) for (const m of CATALOG[c]) byId[m.id] = m;
    for (const m of add.models || []) {
      if (byId[m.id] || !CATALOG[m.cat]) continue;
      const mm = { id: m.id, name: m.name, brand: m.brand || "", img: m.img || "", blend: false, flavors: [], x: 1 };
      CATALOG[m.cat].push(mm); byId[m.id] = mm;
      if (!P[m.id]) {
        const pr = { x: 1 };
        if (m.p) pr.p = m.p;
        if (m.o && m.p && m.o > m.p) pr.o = m.o;
        if (m.puffs) pr.puffs = m.puffs;
        if (m.ml) pr.ml = m.ml;
        if (m.nic) pr.nic = m.nic;
        P[m.id] = pr;
      }
    }
    for (const f of add.flavors || []) {
      const m = byId[f.mid];
      if (!m || m.flavors.some(z => z.id === f.id)) continue;
      m.flavors.push({ id: f.id, name: f.name, x: 1 });
    }
  },
  async set(id, on, key) {
    const api = SHOP_CONFIG.API_URL;
    if (!api) {
      let off = new Set();
      try { off = new Set(JSON.parse(localStorage.getItem("demo_off") || "[]")); } catch (e) {}
      on ? off.delete(id) : off.add(id);
      try { localStorage.setItem("demo_off", JSON.stringify([...off])); } catch (e) {}
      return { ok: true };
    }
    const r = await fetch(api, { method: "POST", body: JSON.stringify({ key, id, on }) });
    return r.json();
  },
  // додати смаки (і, за потреби, нову модель); del — прибрати доданий смак
  async send(payload, key) {
    const api = SHOP_CONFIG.API_URL;
    if (!api) return { ok: false, error: "demo" };
    const r = await fetch(api, { method: "POST", body: JSON.stringify(Object.assign({ key }, payload)) });
    const j = await r.json();
    if (j && j.ok && j.add) Avail.merge(j.add);
    return j;
  }
};
