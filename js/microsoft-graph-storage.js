/* =====================================================================
   Sistem Pemantauan Pembelian — syayasan.edu.bn version
   Sign-in: Microsoft (school accounts only).
   Storage: the "Sistem Pemantauan Pembelian" folder in the owner's OneDrive.
     purchases.json, members.json, audit-YYYY-MM.json  (the system's data)
     Dokumen/                                          (uploaded documents)
   Who can open or change data is decided by OneDrive folder sharing.
   Fill in clientId below (see SETUP.md).
   ===================================================================== */
window.MS_MODE = true;
/* Script integrity (see SRI-hashes.md): paste the sha384 value of each file here. An empty value means "not checked yet". */
const SRI = {
  "https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js": "",
  "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js": "",
  "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js": "",
  "https://cdn.jsdelivr.net/npm/mammoth@1.6.0/mammoth.browser.min.js": "",
  "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js": "",
  "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js": ""
};
const sriApply = (sc, src)=>{ const h = (typeof SRI !== "undefined" && SRI[src]) || ""; if(h){ sc.integrity = h; sc.crossOrigin = "anonymous"; } };

const CONFIG = {
  clientId: "598ea952-e9df-4684-a109-85832dc34e59",
  tenant: "syayasan.edu.bn",
  emailDomain: "@syayasan.edu.bn",
  emailDomains: ["@syayasan.edu.bn", "@yshhb.org.bn"],   // every sign-in domain allowed to use the system
  ownerEmail: "it.helpdesk@syayasan.edu.bn",
  oneDriveHost: "syayasanedu-my.sharepoint.com",   // the school's OneDrive address
  folderUrl: "https://syayasanedu-my.sharepoint.com/personal/it_helpdesk_syayasan_edu_bn/Documents/Sistem%20Pemantauan%20Pembelian",   // the shared folder in the owner's OneDrive
  folderName: "Sistem Pemantauan Pembelian",
  docsFolder: "Dokumen",
  pollSeconds: 30,
  tenantId: "",               // optional: your Microsoft Entra Directory (tenant) ID. If filled in, accounts from any other directory are refused.
  backupTime: "18:30",        // daily backup starts at this time (Brunei time)
  backupKeepDays: 30,         // how many daily backups to keep
  approvalRemindSeconds: 60,  // while a purchase waits for the Boss, the Boss gets a pop-up and sound this often
  approvalEmail: true,        // also e-mail the Boss (needs Microsoft mail permission, asked once)
  approvalEmailMinutes: 30,   // e-mail reminder interval
  timezone: "Asia/Brunei",
  idleMinutes: 30,            // sign out automatically after this many minutes with no activity (0 = off)
  tokenStorage: "localStorage" // "sessionStorage" = sign-in is forgotten when the tab/browser closes (safer on shared computers)
};
Object.freeze(CONFIG); Object.freeze(CONFIG.emailDomains);   // settings cannot be changed while the page is running

(function(){
  // Stop here with a clear message if the system isn't set up yet, instead of opening in "saved on this device" mode.
  function setupScreen(title, msg){
    const show = ()=>{
      const o = document.createElement("section"); o.className = "gate"; o.id = "msSetup";
      o.innerHTML = `<div class="gate-card"><div class="gate-band"><div><p>Yayasan Sultan Haji Hassanal Bolkiah</p><strong>Sistem Pemantauan Pembelian</strong></div></div><div class="gate-body"><h2>${title}</h2><div class="no">${msg}</div></div></div>`;
      document.body.appendChild(o);
    };
    document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", show) : show();
    window.claude = {use: ()=>new Promise(()=>{})};   // keep the app waiting behind this screen
  }
  if(!CONFIG.clientId || /PASTE/.test(CONFIG.clientId)){
    setupScreen("Sistem belum disediakan", "Application (client) ID dari Microsoft Entra belum dimasukkan dalam <b>index.html</b>. Ikut langkah 1 dan 2 dalam SETUP.md, kemudian muat naik index.html sekali lagi.");
    return;
  }
  // Load the Microsoft sign-in library, trying several copies in case one is blocked.
  // The Microsoft sign-in library is built into this file. It is deliberately NOT downloaded from any CDN:
  // that code handles the access tokens, so it must never come from outside.
  const MSAL_SOURCES = [];
  const loadScript = src=>new Promise((res, rej)=>{ const sc = document.createElement("script"); sc.src = src; sriApply(sc, src); sc.onload = res; sc.onerror = rej; document.head.appendChild(sc); });
  let useImpl = null, implReady;
  const implPromise = new Promise(r=>implReady = r);
  window.claude = {use: async name=>{ await implPromise; return useImpl(name); }};
  (async()=>{
    for(const src of MSAL_SOURCES){
      if(typeof msal !== "undefined" && msal.PublicClientApplication) break;   // built-in copy is already loaded
      try{ await loadScript(src); if(typeof msal !== "undefined" && msal.PublicClientApplication) break; }catch(e){}
    }
    if(typeof msal === "undefined" || !msal.PublicClientApplication){
      setupScreen("Tidak dapat memuatkan log masuk Microsoft", "Komponen log masuk Microsoft tidak dapat dimuatkan. Semak sambungan internet anda, atau cuba pelayar lain (Edge atau Chrome), kemudian muat semula halaman.");
      return;
    }
    main();
  })();
  function main(){
  const GRAPH = "https://graph.microsoft.com/v1.0";
  const SCOPES = ["User.Read", "User.ReadBasic.All", "Files.ReadWrite.All"];
  const esc = s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const redirectUri = location.origin + location.pathname.replace(/index\.html$/, "");
  const pca = new msal.PublicClientApplication({
    auth: {clientId: CONFIG.clientId, authority: `https://login.microsoftonline.com/${CONFIG.tenant}`, redirectUri},
    cache: {cacheLocation: CONFIG.tokenStorage === "sessionStorage" ? "sessionStorage" : "localStorage"}
  });
  let account = null, me = null, readyResolve;
  const ready = new Promise(r=>readyResolve = r);

  /* ---------- Screens ---------- */
  function themeColor(c){ let m = document.querySelector("meta[name=\"theme-color\"]"); if(!m){ m = document.createElement("meta"); m.name = "theme-color"; document.head.appendChild(m); } if(c){ if(m.dataset.keep === undefined) m.dataset.keep = m.content || ""; m.content = c; } else if(m.dataset.keep !== undefined){ m.content = m.dataset.keep; delete m.dataset.keep; } }
  function removeLogin(){ const L = document.getElementById("msLogin"); if(L){ clearInterval(L._t); L.remove(); } themeColor(null); }
  function overlay(html){
    removeLogin();
    if(window.__splash) window.__splash.hide();
    let o = document.getElementById("msGate");
    if(!o){ o = document.createElement("section"); o.id = "msGate"; o.className = "gate"; document.body.appendChild(o); }
    o.hidden = false;
    o.innerHTML = `<div class="gate-card"><div class="gate-band"><img id="msCrest" alt=""><div><p>Yayasan Sultan Haji Hassanal Bolkiah</p><strong>Sistem Pemantauan Pembelian</strong></div></div><div class="gate-body">${html}</div></div>`;
    if(typeof IMG_CREST2 !== "undefined") o.querySelector("#msCrest").src = IMG_CREST2;
    return o;
  }
  /* Sign-in page: the same layout as the IT Helpdesk System (big dates, greeting, live clock, language switch, Microsoft button) */
  function showSignIn(msg, lang){
    const gate = document.getElementById("msGate"); if(gate) gate.hidden = true;
    if(window.__splash) window.__splash.hide();
    removeLogin(); themeColor("#19923e");
    let lg = lang; if(!lg){ try{ lg = localStorage.getItem("apt-lang") === "en" ? "en" : "ms"; }catch(e){ lg = "ms"; } }
    const doms = CONFIG.emailDomains[0], crest = (document.querySelector("#splash .sp-logo img") || {}).src || "";
    const T = lg === "en"
      ? {title:"SYSHHB IT Purchase Tracker", greg:"Gregorian", hijri:"Hijri", tag:"Track every purchase from request to invoice, and follow every step with ease.", use:`Use your school email (${doms}) to manage purchases.`, btn:"Sign in with Microsoft", opening:"Opening the Microsoft page\u2026", wel:"Welcome", sub:"Sign in to continue", f1:"Create requests", f2:"Track progress", f3:"Get reminders", secure:"Secure sign-in with your school Microsoft account"}
      : {title:"SYSHHB IT Sistem Pemantauan Pembelian", greg:"Masihi", hijri:"Hijrah", tag:"Pantau setiap pembelian dari permohonan hingga invois dengan mudah.", use:`Log masuk dengan e-mel sekolah (${doms}).`, btn:"Log masuk dengan Microsoft", opening:"Membuka halaman Microsoft\u2026", wel:"Selamat datang", sub:"Log masuk untuk meneruskan", f1:"Buat permohonan", f2:"Jejaki langkah", f3:"Terima peringatan", secure:"Log masuk selamat dengan akaun Microsoft sekolah anda"};
    const MS = ["Muharram","Safar","Rabiulawal","Rabiulakhir","Jamadilawal","Jamadilakhir","Rejab","Syaaban","Ramadan","Syawal","Zulkaedah","Zulhijjah"], EN = ["Muharram","Safar","Rabi\u2019 I","Rabi\u2019 II","Jumada I","Jumada II","Rajab","Sha\u2019ban","Ramadan","Shawwal","Dhu al-Qi\u2019dah","Dhu al-Hijjah"], TZ = "Asia/Brunei";
    document.title = T.title;
    const L = document.createElement("section"); L.id = "msLogin"; document.body.appendChild(L);
    L.innerHTML = `<div class="ml-hero">
        <header class="ml-top"><span class="ml-crest"><img alt="" src="${crest}"></span><h1>${esc(T.title)}</h1></header>
        <div class="ml-dates"><div class="ml-d"><b class="d1" id="mlD1">&nbsp;</b><strong id="mlG">&nbsp;</strong><small>${T.greg}</small></div><div class="ml-d hj"><b class="d2" id="mlD2">&nbsp;</b><strong id="mlH">&nbsp;</strong><small>${T.hijri}</small></div></div>
        <div class="ml-row"><span class="ml-greet" id="mlGreet">&nbsp;</span><span class="ml-clock" id="mlClock">--:--:-- BNT</span></div>
        <p class="ml-tag">${esc(T.tag)}</p></div>
      <div class="ml-panel"><div class="ml-seg" role="group" aria-label="Language"><button type="button" data-l="en" class="${lg === "en" ? "on" : ""}">English</button><button type="button" data-l="ms" class="${lg === "ms" ? "on" : ""}">Bahasa Melayu</button></div>
        <div class="ml-card"><h2 class="ml-wel">${esc(T.wel)}</h2><p class="ml-sub">${esc(T.sub)}</p>
          <p class="ml-use">${esc(T.use)}</p>${msg ? `<div class="ml-err">${esc(msg)}</div>` : ""}
          <button type="button" class="ml-go" id="msSignIn"><svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><rect x="2" y="2" width="9.5" height="9.5" fill="#f25022"/><rect x="12.5" y="2" width="9.5" height="9.5" fill="#7fba00"/><rect x="2" y="12.5" width="9.5" height="9.5" fill="#00a4ef"/><rect x="12.5" y="12.5" width="9.5" height="9.5" fill="#ffb900"/></svg><span>${esc(T.btn)}</span></button>
          <div class="ml-feat"><div><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></i><span>${esc(T.f1)}</span></div><div><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 20V10M12 20V4M19 20v-7"/></svg></i><span>${esc(T.f2)}</span></div><div><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg></i><span>${esc(T.f3)}</span></div></div>
          <p class="ml-secure"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>${esc(T.secure)}</p></div></div>`;
    const q = id=>L.querySelector("#" + id);
    function fitRow(){ const g = q("mlGreet"), c = q("mlClock"); if(!g || !c) return; g.style.fontSize = c.style.fontSize = ""; const row = g.parentNode, need = g.getBoundingClientRect().width + c.getBoundingClientRect().width + 14; if(need > row.clientWidth){ const k = row.clientWidth / need; g.style.fontSize = (parseFloat(getComputedStyle(g).fontSize) * k) + "px"; c.style.fontSize = (parseFloat(getComputedStyle(c).fontSize) * k) + "px"; } }
    function tick(){
      const d = new Date(), loc = lg === "en" ? "en-GB" : "ms-MY";
      const day = new Intl.DateTimeFormat("en-GB", {day:"numeric", timeZone:TZ}).format(d), my = new Intl.DateTimeFormat(loc, {month:"long", year:"numeric", timeZone:TZ}).format(d);
      let hj = ["", "", ""]; try{ const f = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn", {day:"numeric", month:"numeric", year:"numeric", timeZone:TZ}).formatToParts(new Date(d.getTime() + (parseInt(localStorage.getItem("apt-hijri-off"), 10) || 0) * 864e5)), g = k=>+f.find(x=>x.type === k).value; hj = [g("day"), MS[g("month") - 1], g("year")]; }catch(e){}
      const h = +new Intl.DateTimeFormat("en-GB", {hour:"2-digit", hour12:false, timeZone:TZ}).format(d) % 24;
      const gr = lg === "en" ? (h < 5 ? "Good night" : h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : h < 21 ? "Good evening" : "Good night") : (h < 5 ? "Selamat malam" : h < 12 ? "Selamat pagi" : h < 15 ? "Selamat tengah hari" : h < 19 ? "Selamat petang" : "Selamat malam");
      L.classList.toggle("day", h >= 5 && h < 17);
      const grChanged = L._gr !== gr; L._gr = gr;
      q("mlD1").textContent = day; q("mlG").textContent = my; q("mlD2").textContent = hj[0]; q("mlH").textContent = hj[1] + " " + hj[2] + "H"; q("mlGreet").textContent = gr;
      q("mlClock").textContent = new Intl.DateTimeFormat("en-GB", {hour:"2-digit", minute:"2-digit", second:"2-digit", hour12:false, timeZone:TZ}).format(d) + " BNT";
      if(grChanged) fitRow();
    }
    tick(); try{ new ResizeObserver(fitRow).observe(L); }catch(e){} L._t = setInterval(tick, 1000);
    L.querySelectorAll(".ml-seg button").forEach(bt=>bt.onclick = ()=>{ try{ localStorage.setItem("apt-lang", bt.dataset.l); }catch(e){} showSignIn(msg, bt.dataset.l); });
    q("msSignIn").onclick = e=>{
      const b = e.currentTarget; b.disabled = true; b.querySelector("span").textContent = T.opening;
      pca.loginRedirect({scopes: SCOPES, prompt: "select_account"});
    };
  }
  function showMessage(title, msg, retry, extra){
    const ex = extra || {};
    const o = overlay(`<h2>${esc(title)}</h2><div class="no" style="margin-bottom:14px">${esc(msg)}</div>${ex.detail?`<p class="ms-detail">${esc(ex.detail)}</p>`:""}${retry?`<button type="button" class="btn primary" id="msRetry">Cuba lagi</button>`:""}${ex.ask?`<button type="button" class="btn" id="msAsk" style="margin-top:8px">Salin mesej untuk pemilik sistem</button><a class="btn" id="msMail" style="margin-top:8px;text-align:center;text-decoration:none">E-mel pemilik sistem</a>`:""}<button type="button" class="btn" id="msOut" style="margin-top:8px">Log keluar</button>`);
    if(retry) o.querySelector("#msRetry").onclick = ()=>location.reload();
    if(ex.ask){
      const ab = o.querySelector("#msAsk");
      ab.onclick = async ()=>{ try{ await navigator.clipboard.writeText(ex.ask); ab.textContent = "Mesej disalin"; }catch(e){ window.prompt("Salin mesej ini:", ex.ask); } };
      o.querySelector("#msMail").href = "mailto:" + CONFIG.ownerEmail + "?subject=" + encodeURIComponent(ex.subject || "") + "&body=" + encodeURIComponent(ex.ask);
    }
    o.querySelector("#msOut").onclick = signOut;
  }
  function hideOverlay(){ const o = document.getElementById("msGate"); if(o) o.hidden = true; removeLogin(); }
  let signingOut = false;
  async function signOut(){
    if(signingOut) return; signingOut = true;
    try{ if(window.__beforeSignOut) await Promise.race([window.__beforeSignOut(), new Promise(r=>setTimeout(r, 3000))]); }catch(e){}   // lets the system record when this session ended
    try{ sessionStorage.clear(); }catch(e){}
    pca.logoutRedirect({account, postLogoutRedirectUri: redirectUri});
  }
  function addSignOut(){
    if(document.getElementById("msSignOut")) return;
    const host = document.querySelector("#heroTools"); if(!host) return;
    const b = document.createElement("button");
    b.type = "button"; b.className = "btn"; b.id = "msSignOut"; b.textContent = "Log keluar"; b.title = "Log keluar"; b.onclick = signOut;
    host.appendChild(b);
  }

  /* ---------- Automatic sign-out after inactivity ---------- */
  function startIdleLock(){
    const ms = (+CONFIG.idleMinutes || 0) * 60000; if(!ms) return;
    const KEY = "apt-last-active";   // shared by all open tabs, so activity in any tab keeps the others signed in
    let last = 0, done = false;
    const mark = ()=>{ const n = Date.now(); if(n - last < 5000) return; last = n; try{ localStorage.setItem(KEY, String(n)); }catch(e){} };
    const idleFor = ()=>{ let t = 0; try{ t = +localStorage.getItem(KEY) || 0; }catch(e){} return Date.now() - (t || last || Date.now()); };
    const check = ()=>{ if(!done && idleFor() > ms){ done = true; try{ localStorage.removeItem(KEY); }catch(e){} signOut(); } };
    mark();
    ["pointerdown", "keydown", "touchstart", "wheel", "mousemove"].forEach(ev=>addEventListener(ev, mark, {passive:true, capture:true}));
    document.addEventListener("visibilitychange", ()=>{ if(document.visibilityState === "visible") check(); });
    setInterval(check, 20000);
  }

  /* ---------- Microsoft Graph ---------- */
  async function token(){
    try{ return (await pca.acquireTokenSilent({scopes: SCOPES, account})).accessToken; }
    catch(e){ pca.acquireTokenRedirect({scopes: SCOPES, account}); throw {code:"needs_reauth"}; }
  }
  async function graph(path, opts){
    const t = await token();
    const res = await fetch(path.startsWith("http") ? path : GRAPH + path, {...(opts||{}), headers:{Authorization: "Bearer " + t, ...((opts && opts.headers) || {})}});
    if(!res.ok){ let msg = ""; try{ msg = (await res.json()).error.message; }catch(e){} throw {code: "graph_" + res.status, status: res.status, message: msg}; }
    return res;
  }

  /* ---------- The shared folder ---------- */
  let ROOT = null, DOCS = null;
  async function resolveFolder(){
    const isOwner = String(me.email||"").toLowerCase() === CONFIG.ownerEmail.toLowerCase();
    if(isOwner){
      const name = encodeURIComponent(CONFIG.folderName);
      let item;
      try{ item = await (await graph(`/me/drive/root:/${name}`)).json(); }
      catch(e){
        if(e.status !== 404) throw e;
        item = await (await graph(`/me/drive/root/children`, {method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify({name: CONFIG.folderName, folder:{}, "@microsoft.graph.conflictBehavior":"fail"})})).json();
      }
      ROOT = {driveId: item.parentReference.driveId, id: item.id, webUrl: item.webUrl};
    } else {
      // 1) Open the owner's folder straight from its address (works as soon as it is shared)
      const diag = [];
      const tryGet = async (label, path)=>{ try{ return await (await graph(path)).json(); }catch(e){ if(e.status===401 || e.code==="needs_reauth") throw e; diag.push(label + " " + (e.status || e.code || "error")); return null; } };
      const ownerSite = CONFIG.ownerEmail.toLowerCase().replace(/[@.]/g, "_");
      const folderUrl = CONFIG.folderUrl || `https://${CONFIG.oneDriveHost}/personal/${ownerSite}/Documents/${encodeURIComponent(CONFIG.folderName)}`;
      const shareId = "u!" + btoa(unescape(encodeURIComponent(folderUrl))).replace(/=+$/,"").replace(/\//g,"_").replace(/\+/g,"-");
      let item = await tryGet("link", `/shares/${shareId}/driveItem`);
      // 2) Through the owner's drive by path
      if(!item) item = await tryGet("owner-drive", `/users/${encodeURIComponent(CONFIG.ownerEmail)}/drive/root:/${encodeURIComponent(CONFIG.folderName)}`);
      if(item && item.id){
        ROOT = {driveId: item.parentReference.driveId, id: item.id, webUrl: item.webUrl};
      } else {
        // 3) "Shared with me" list (can take a while to update after sharing)
        let url = `/me/drive/sharedWithMe?$top=200`, found = null;
        try{
          while(url && !found){
            const r = await (await graph(url)).json();
            found = (r.value||[]).find(x=>(x.name === CONFIG.folderName || x.remoteItem?.name === CONFIG.folderName) && x.remoteItem && x.remoteItem.folder);
            url = r["@odata.nextLink"] || null;
          }
        }catch(e){ if(e.code==="needs_reauth") throw e; diag.push("shared-with-me " + (e.status || e.code || "error")); }
        if(!found) throw {code:"not_shared", diag};
        ROOT = {driveId: found.remoteItem.parentReference.driveId, id: found.remoteItem.id, webUrl: found.remoteItem.webUrl || found.webUrl};
      }
    }
    try{ DOCS = await (await graph(`/drives/${ROOT.driveId}/items/${ROOT.id}:/${encodeURIComponent(CONFIG.docsFolder)}`)).json(); }
    catch(e){
      if(e.status !== 404 || !isOwner) { DOCS = null; return; }
      DOCS = await (await graph(`/drives/${ROOT.driveId}/items/${ROOT.id}/children`, {method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify({name: CONFIG.docsFolder, folder:{}, "@microsoft.graph.conflictBehavior":"fail"})})).json();
    }
  }

  /* Share the system folder with a person: Can edit for Pentadbir and Penyunting, Can view for Pemerhati */
  window.msShareFolder = async function(email, role){
    if(!ROOT) throw {code:"no_folder"};
    await graph(`/drives/${ROOT.driveId}/items/${ROOT.id}/invite`, {method:"POST", headers:{"Content-Type":"application/json"},
      body: JSON.stringify({requireSignIn:true, sendInvitation:false, roles:[role === "viewer" ? "read" : "write"], recipients:[{email}]})});
    return true;
  };

  /* ---------- JSON files in the folder ---------- */
  const fileUrl = name=>`/drives/${ROOT.driveId}/items/${ROOT.id}:/${encodeURIComponent(name)}`;
  const cache = {};   // name -> {etag, data}
  async function meta(name){
    try{ return await (await graph(fileUrl(name) + "?select=id,eTag,@microsoft.graph.downloadUrl")).json(); }
    catch(e){ if(e.status === 404) return null; throw e; }
  }
  async function readJson(name, force){
    const m = await meta(name);
    if(!m){ cache[name] = {etag: null, data: null}; return cache[name]; }
    if(!force && cache[name] && cache[name].etag === m.eTag) return cache[name];
    const txt = await (await fetch(m["@microsoft.graph.downloadUrl"])).text();
    let data = null; try{ data = JSON.parse(txt || "null"); }catch(e){ data = null; }
    cache[name] = {etag: m.eTag, data};
    return cache[name];
  }
  async function writeJson(name, data, etag){
    const headers = {"Content-Type": "application/json"};
    if(etag) headers["If-Match"] = etag;
    const r = await (await graph(fileUrl(name) + ":/content" + (etag ? "" : "?@microsoft.graph.conflictBehavior=fail"), {method:"PUT", headers, body: JSON.stringify(data, null, 1)})).json();   // no etag = new file: fail (and retry) if someone else created it first, instead of overwriting theirs
    cache[name] = {etag: r.eTag, data};
  }
  async function mutate(name, fn, empty){
    for(let i = 0; i < 6; i++){
      const cur = await readJson(name, true);
      const next = fn(JSON.parse(JSON.stringify(cur.data ?? empty)));
      try{ await writeJson(name, next, cur.etag); notify(name); return next; }
      catch(e){
        if(e.status === 412 || e.status === 409){ await new Promise(r=>setTimeout(r, 300 + Math.random()*700)); continue; }
        throw e;
      }
    }
    throw {code:"conflict"};
  }

  /* ---------- Live refresh (polling) ---------- */
  const listeners = {};   // name -> Set(fn)
  function notify(name){ (listeners[name] || []).forEach(fn=>fn()); }
  function watch(names, fire){
    names.forEach(n=>(listeners[n] ||= new Set()).add(fire));
    let stop = false;
    const tick = async()=>{ if(stop) return; if(document.visibilityState === "visible"){ try{ await Promise.all(names.map(n=>readJson(n))); fire(); }catch(e){} } setTimeout(tick, CONFIG.pollSeconds*1000); };
    setTimeout(tick, CONFIG.pollSeconds*1000);
    return ()=>{ stop = true; names.forEach(n=>listeners[n] && listeners[n].delete(fire)); };
  }

  /* ---------- Data adapter with the shape the app expects ---------- */
  const clean = v=>JSON.parse(JSON.stringify(v === undefined ? null : v));
  const mapErr = e=>{ throw (e && (e.status === 403 || e.status === 401)) ? {code:"invalid_argument", message:"Tiada kebenaran"} : e; };
  const dayKey = ts=>new Date((ts || Date.now()) + 8*36e5).toISOString().slice(0, 10);   // calendar day in Brunei (UTC+8)
  const monthFile = d=>`audit-${(d || new Date()).toISOString().slice(0,7)}.json`;
  const searchCache = {};
  function filesFor(col){
    if(col === "audit"){ const now = new Date(); const prev = new Date(now.getFullYear(), now.getMonth()-1, 15); return [monthFile(now), monthFile(prev)]; }
    if(col === "presence"){ const t = Date.now(); return [`presence-${dayKey(t)}.json`, `presence-${dayKey(t - 864e5)}.json`]; }
    return [col + ".json"];
  }
  async function readMap(col){
    const maps = await Promise.all(filesFor(col).map(n=>readJson(n).then(r=>r.data || {})));
    return Object.assign({}, ...maps.reverse());
  }
  const toSnap = (map, order, lim)=>{
    let docs = Object.entries(map).map(([id, d])=>({id, d}));
    if(order) docs.sort((a,b)=>{ const x = a.d[order.f], y = b.d[order.f]; return (x>y?1:x<y?-1:0) * (order.dir === "desc" ? -1 : 1); });
    if(lim) docs = docs.slice(0, lim);
    return {docs: docs.map(x=>({id: x.id, data: ()=>x.d}))};
  };
  function collection(col){
    const presFile = id=>{ const m = /^p(\d{4})(\d{2})(\d{2})-/.exec(String(id)); return m ? `presence-${m[1]}-${m[2]}-${m[3]}.json` : `presence-${dayKey()}.json`; };
    const writeFile = id=> col === "audit" ? monthFile() : col === "presence" ? presFile(id) : col + ".json";
    function q(order, lim){
      return {
        orderBy: (f, dir)=>q({f, dir: dir || "asc"}, lim),
        limit: n=>q(order, n),
        get: async()=>toSnap(await readMap(col), order, lim),
        onSnapshot: (cb, err)=>{
          const fire = ()=>readMap(col).then(m=>cb(toSnap(m, order, lim))).catch(e=>err && err(e));
          fire();
          return watch(filesFor(col), fire);
        }
      };
    }
    return {
      ...q(null, null),
      doc: id=>({
        get: async()=>{ const m = await readMap(col); return {exists: !!m[id], id, data: ()=>m[id]}; },
        set: d=>{
          let data = clean(d);
          if(col === "members" && searchCache[id]) data = {...data, name: searchCache[id].name, email: searchCache[id].email};
          return mutate(writeFile(id), m=>{ m[id] = data; return m; }, {}).catch(mapErr);
        },
        update: d=>mutate(writeFile(id), m=>{ m[id] = {...(m[id] || {}), ...clean(d)}; return m; }, {}).catch(mapErr),
        delete: ()=>mutate(writeFile(id), m=>{ delete m[id]; return m; }, {}).catch(mapErr)
      })
    };
  }
  const db = {collection};

  /* ---------- Documents ---------- */
  const safeName = n=>String(n || "fail").replace(/[\u0000-\u001f\u007f\\/:*?"<>|#%]/g, "-").replace(/^[.\s]+/, "").trim().slice(-120) || "fail";
  /* Accept only the document types the system is meant for, and check the file really is that type (not just its name). */
  const UPLOAD_MAX = 50*1024*1024;
  async function checkUpload(blob){
    const ext = (String(blob.name || "").match(/\.([a-z0-9]+)$/i) || [])[1];
    const e = String(ext || "").toLowerCase();
    if(!["pdf","jpg","jpeg","png","webp","doc","docx","xls","xlsx"].includes(e)) throw {code:"bad_file"};
    if(!(blob.size > 0) || blob.size > UPLOAD_MAX) throw {code:"bad_file"};
    const b = new Uint8Array(await blob.slice(0, 1024).arrayBuffer());
    const at = (s, o=0)=>[...s].every((c, i)=>b[o + i] === c.charCodeAt(0));
    const has = s=>{ for(let i = 0; i + s.length <= b.length; i++) if(at(s, i)) return true; return false; };
    const ok = e === "pdf" ? has("%PDF-")
      : (e === "jpg" || e === "jpeg") ? (b[0] === 0xFF && b[1] === 0xD8 && b[2] === 0xFF)
      : e === "png" ? (b[0] === 0x89 && at("PNG", 1))
      : e === "webp" ? (at("RIFF") && at("WEBP", 8))
      : (e === "docx" || e === "xlsx") ? (at("PK") && b[2] === 3 && b[3] === 4)
      : (b[0] === 0xD0 && b[1] === 0xCF && b[2] === 0x11 && b[3] === 0xE0);   // doc, xls
    if(!ok) throw {code:"bad_file"};
  }
  async function upload(blob){
    if(!DOCS) throw {code:"no_docs_folder"};
    await checkUpload(blob);
    const name = `${new Date().toISOString().slice(0,10)} ${safeName(blob.name)}`;
    const base = `/drives/${ROOT.driveId}/items/${DOCS.id}:/${encodeURIComponent(name)}`;
    let item;
    if(blob.size <= 4*1024*1024){
      item = await (await graph(`${base}:/content?@microsoft.graph.conflictBehavior=rename`, {method:"PUT", headers:{"Content-Type": blob.type || "application/octet-stream"}, body: blob})).json();
    } else {
      const s = await (await graph(`${base}:/createUploadSession`, {method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify({item:{"@microsoft.graph.conflictBehavior":"rename"}})})).json();
      const CHUNK = 320*1024*10;
      for(let start = 0; start < blob.size; start += CHUNK){
        const end = Math.min(start + CHUNK, blob.size);
        const r = await fetch(s.uploadUrl, {method:"PUT", headers:{"Content-Range": `bytes ${start}-${end-1}/${blob.size}`}, body: blob.slice(start, end)});
        if(!r.ok && r.status !== 202) throw {code:"upload_failed"};
        if(end === blob.size) item = await r.json();
      }
    }
    return {id: item.id, url: `odx:${encodeURIComponent(ROOT.driveId)}|${encodeURIComponent(item.id)}`, webUrl: item.webUrl, sizeBytes: item.size, contentType: blob.type};
  }
  const objUrls = new Map();
  // File address: odx:<driveId>|<itemId>. Older links used "!" between them, but a work-account
  // drive id itself starts with "b!", so those are split carefully.
  const odParse = url=>{
    const rest = String(url).slice(4);
    if(rest.includes("|")){ const [d,i] = rest.split("|"); return [decodeURIComponent(d), decodeURIComponent(i)]; }
    const at = rest.startsWith("b!") ? rest.indexOf("!", 2) : rest.indexOf("!");
    return [rest.slice(0, at), rest.slice(at + 1)];
  };
  window.msFetchFile = async function(url){
    if(!String(url).startsWith("odx:")) return fetch(url);
    const [driveId, itemId] = odParse(url);
    const base = `/drives/${encodeURIComponent(driveId)}/items/${encodeURIComponent(itemId)}`;
    let last = null;
    try{
      const m = await (await graph(base)).json();
      const u = m["@microsoft.graph.downloadUrl"];
      if(u){ try{ const r = await fetch(u); if(r.ok) return r; last = {message: "download " + r.status}; }catch(e){ last = e; } }
    }catch(e){ last = e; }
    try{ return await graph(base + "/content"); }
    catch(e){ if(e && e.status) throw e; throw {...(e||{}), message: (e && e.message) || (last && last.message) || "Tiada sambungan"}; }
  };
  window.fileObjectUrl = async function(url){
    if(!String(url).startsWith("odx:")) return url;
    if(objUrls.has(url)) return objUrls.get(url);
    const u = URL.createObjectURL(await (await window.msFetchFile(url)).blob());
    objUrls.set(url, u); return u;
  };

  /* ---------- People ---------- */
  const initials = n=>String(n || "?").split(/\s+/).filter(Boolean).slice(0,2).map(w=>w[0].toUpperCase()).join("") || "?";
  const avatar = n=>"data:image/svg+xml;utf8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"><rect width="64" height="64" rx="32" fill="#0B5D33"/><text x="32" y="40" font-family="Arial,sans-serif" font-size="24" font-weight="700" fill="#E0BD4B" text-anchor="middle">${initials(n).replace(/[<&]/g,"")}</text></svg>`);
  const isOwner = ()=>!!me && String(me.email||"").toLowerCase() === CONFIG.ownerEmail.toLowerCase();
  const user = {
    id: async()=>me.email,
    isOwner: async()=>isOwner(),
    canEdit: async()=>isOwner(),
    can: async()=>null,
    me: async()=>({id: me.email, name: me.name, email: me.email, avatarUrl: avatar(me.name), isOwner: isOwner(), canEdit: isOwner(), guest: false}),
    profiles: async ids=>{
      const members = (cache["members.json"] && cache["members.json"].data) || {};
      const out = {};
      (ids || []).forEach(id=>{
        const name = (me && id === me.email) ? me.name : (members[id] && members[id].name) || (searchCache[id] && searchCache[id].name) || (id === CONFIG.ownerEmail ? "Pemilik sistem" : id);
        out[id] = {id, name, email: id, avatarUrl: avatar(name)};
      });
      return out;
    },
    search: async q=>{
      q = String(q || "").trim().replace(/'/g, "''"); if(!q) return [];
      // A full e-mail address from an allowed domain can always be added, even if the directory search does not list it.
      const ql = q.toLowerCase(), typed = (/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(ql) && CONFIG.emailDomains.some(d=>ql.endsWith(d)))
        ? [{id: ql, name: ql, email: ql, avatarUrl: avatar(ql), isMe: ql === me.email, guest: false}] : [];
      try{
        const enc = encodeURIComponent(q);
        const r = await (await graph(`/users?$filter=startswith(displayName,'${enc}') or startswith(mail,'${enc}')&$select=displayName,mail,userPrincipalName&$top=10`)).json();
        const hits = (r.value || []).map(u=>{
          const email = String(u.mail || u.userPrincipalName || "").toLowerCase();
          searchCache[email] = {name: u.displayName, email};
          return {id: email, name: u.displayName, email, avatarUrl: avatar(u.displayName), isMe: email === me.email, guest: false};
        }).filter(h=>CONFIG.emailDomains.some(d=>h.id.endsWith(d)));
        if(!hits.length && typed.length){ searchCache[typed[0].email] = {name: typed[0].name, email: typed[0].email}; return typed; }
        return hits;
      }catch(e){ if(typed.length) searchCache[typed[0].email] = {name: typed[0].name, email: typed[0].email}; return typed; }
    }
  };

  const downloads = {
    save: async ({filename, data})=>{
      const blob = data instanceof Blob ? data : new Blob([data]);
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = filename;
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(a.href), 4000);
    }
  };

  /* ==== EXTRA-ADAPTER-START: backup and restore, e-mail, sign-in history ==== */
  const BK_DIR = "Backup";
  const BK_FILES = ["purchases", "members", "minit", "settings", "trash", "comments", "assign", "mail"];
  const BK_NAME_OK = /^(purchases|members|minit|settings|trash|comments|assign|mail|audit-\d{4}-\d{2})\.json$/;
  const itemUrl = (id, name)=>`/drives/${ROOT.driveId}/items/${id}` + (name ? `:/${encodeURIComponent(name)}` : "");
  async function child(parentId, name, create){
    try{ return await (await graph(itemUrl(parentId, name))).json(); }
    catch(e){
      if(e.status !== 404) throw e;
      if(!create) return null;
      try{ return await (await graph(itemUrl(parentId) + "/children", {method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify({name, folder:{}, "@microsoft.graph.conflictBehavior":"fail"})})).json(); }
      catch(e2){ if(e2.status === 409) return await (await graph(itemUrl(parentId, name))).json(); throw e2; }
    }
  }
  async function putFile(dirId, name, text){
    const base = itemUrl(dirId, name), blob = new Blob([text], {type:"application/json"});
    if(blob.size <= 3.5*1024*1024){
      await graph(`${base}:/content?@microsoft.graph.conflictBehavior=replace`, {method:"PUT", headers:{"Content-Type":"application/json"}, body: blob});
      return;
    }
    const s = await (await graph(`${base}:/createUploadSession`, {method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify({item:{"@microsoft.graph.conflictBehavior":"replace"}})})).json();
    const CH = 320*1024*10;
    for(let st = 0; st < blob.size; st += CH){
      const en = Math.min(st + CH, blob.size);
      const r = await fetch(s.uploadUrl, {method:"PUT", headers:{"Content-Range": `bytes ${st}-${en-1}/${blob.size}`}, body: blob.slice(st, en)});
      if(!r.ok && r.status !== 202) throw {code:"upload_failed"};
    }
  }
  async function getText(dirId, name){
    const m = await (await graph(itemUrl(dirId, name) + "?select=id,@microsoft.graph.downloadUrl")).json();
    return await (await fetch(m["@microsoft.graph.downloadUrl"])).text();
  }
  const backup = {
    async status(day){
      const root = await child(ROOT.id, BK_DIR, false); if(!root) return {done:false};
      const dir = await child(root.id, day, false); if(!dir) return {done:false};
      return {done: !!(await child(dir.id, "_complete.json", false))};
    },
    /* Copies every data file into Backup/<day>/. Two people never run the same day's backup at once (a claim file is created first). */
    async run(day, by, force){
      const root = await child(ROOT.id, BK_DIR, true), dir = await child(root.id, day, true);
      if(!force){
        try{ await graph(itemUrl(dir.id, "_claim.json") + ":/content?@microsoft.graph.conflictBehavior=fail", {method:"PUT", headers:{"Content-Type":"application/json"}, body: JSON.stringify({by, at: Date.now()})}); }
        catch(e){
          if(e.status !== 409) throw e;
          const c = await (await graph(itemUrl(dir.id, "_claim.json"))).json();
          if(Date.now() - Date.parse(c.lastModifiedDateTime) < 20*60000) return {skipped:true};
        }
      }
      const names = [...BK_FILES.map(n=>n + ".json"), ...filesFor("audit")], done = [];
      for(const n of names){
        const r = await readJson(n, true);
        if(r && r.data != null){ await putFile(dir.id, n, JSON.stringify(r.data, null, 1)); done.push(n); }
      }
      await putFile(dir.id, "_complete.json", JSON.stringify({at: Date.now(), by, files: done}));
      await backup.prune(+CONFIG.backupKeepDays || 30, root.id);
      return {day, files: done.length};
    },
    /* Keeps the newest <keep> daily folders; safety copies made before a restore are never removed automatically. */
    async prune(keep, rootId){
      const root = rootId ? {id: rootId} : await child(ROOT.id, BK_DIR, false); if(!root) return;
      const kids = ((await (await graph(itemUrl(root.id) + "/children?$select=id,name,folder&$top=500")).json()).value || [])
        .filter(k=>k.folder && /^\d{4}-\d{2}-\d{2}$/.test(k.name)).sort((a, b)=>b.name.localeCompare(a.name));
      for(const k of kids.slice(keep)){ try{ await graph(itemUrl(k.id), {method:"DELETE"}); }catch(e){} }
    },
    async list(){
      const root = await child(ROOT.id, BK_DIR, false); if(!root) return [];
      const kids = ((await (await graph(itemUrl(root.id) + "/children?$select=id,name,folder&$top=500")).json()).value || []).filter(k=>k.folder);
      return kids.map(k=>({id: k.id, name: k.name, kind: /^\d{4}-\d{2}-\d{2}$/.test(k.name) ? "daily" : "safety"})).sort((a, b)=>b.name.localeCompare(a.name));
    },
    async files(dirId){
      const kids = ((await (await graph(itemUrl(dirId) + "/children?$select=id,name,size,file&$top=100")).json()).value || []).filter(k=>k.file && !k.name.startsWith("_"));
      return kids.map(k=>({name: k.name, size: k.size || 0}));
    },
    /* Replaces the chosen live files with the copies from a backup. A safety copy of the current data is made first. */
    async restore(dirId, names, by){
      // 1) read and check EVERY chosen file first, so a damaged file stops the restore before anything is changed
      const loaded = [];
      for(const name of names){
        if(!BK_NAME_OK.test(name)) continue;
        let data = null; try{ data = JSON.parse(await getText(dirId, name)); }catch(e){}
        if(!data || typeof data !== "object" || Array.isArray(data)) throw {code:"bad_backup", message:name};
        loaded.push([name, data]);
      }
      if(!loaded.length) return {restored: 0};
      // 2) safety copy of the data as it is now (so this restore can itself be undone)
      const t = new Date(Date.now() + 8*36e5).toISOString();
      await backup.run("pra-pulih-" + t.slice(0, 10) + "-" + t.slice(11, 16).replace(":", ""), by, true);
      // 3) replace
      let n = 0;
      for(const [name, data] of loaded){
        const cur = await readJson(name, true);
        await writeJson(name, data, cur.etag);
        notify(name); n++;
      }
      return {restored: n};
    }
  };
  /* Mail.Send is asked for separately, only when an e-mail is actually sent, so a tenant that blocks it never affects sign-in. */
  const MAIL_SCOPE = ["Mail.Send"];
  const mail = {
    async send(to, subject, text){
      let t; try{ t = (await pca.acquireTokenSilent({scopes: MAIL_SCOPE, account})).accessToken; }catch(e){ return {ok:false, reason:"consent"}; }
      try{
        const r = await fetch(GRAPH + "/me/sendMail", {method:"POST", headers:{Authorization:"Bearer " + t, "Content-Type":"application/json"},
          body: JSON.stringify({message:{subject, body:{contentType:"Text", content:text}, toRecipients: to.map(a=>({emailAddress:{address:a}}))}, saveToSentItems:true})});
        return r.ok ? {ok:true} : {ok:false, reason:"error", status:r.status};
      }catch(e){ return {ok:false, reason:"network"}; }
    },
    grant(){ return pca.acquireTokenRedirect({scopes: MAIL_SCOPE, account}); }
  };
  /* Sign-in history (one file per day) for the user activity report */
  const history = {
    async load(days){
      const names = []; for(let i = 0; i < days; i++) names.push(`presence-${dayKey(Date.now() - i*864e5)}.json`);
      const out = [];
      for(let i = 0; i < names.length; i += 6){
        const maps = await Promise.all(names.slice(i, i + 6).map(n=>readJson(n).then(r=>r.data || {}).catch(()=>({}))));
        maps.forEach(m=>Object.entries(m).forEach(([id, d])=>{ if(d && typeof d === "object") out.push({...d, id}); }));
      }
      return out;
    },
    async prune(){ try{ await graph(fileUrl(`presence-${dayKey(Date.now() - 100*864e5)}.json`), {method:"DELETE"}); }catch(e){} }
  };
  /* ==== EXTRA-ADAPTER-END ==== */

  useImpl = async name=>{
      await ready;
      switch(name){
        case "db": return db;
        case "user": return user;
        case "assets": return DOCS ? {upload} : null;
        case "downloads": return downloads;
        case "backup": return backup;
        case "mail": return mail;
        case "history": return history;
        case "sample": return {local: true};
        default: return null;
      }
  };
  implReady();

  /* ---------- Start ---------- */
  (async function start(){
    try{
      await pca.initialize();
      const res = await pca.handleRedirectPromise();
      account = (res && res.account) || pca.getAllAccounts()[0] || null;
    }catch(e){ showSignIn("Log masuk tidak berjaya. Cuba lagi."); return; }
    if(!account){ showSignIn(""); return; }
    if(CONFIG.tenantId && String(account.tenantId || "").toLowerCase() !== CONFIG.tenantId.toLowerCase()){ showSignIn("Akaun ini bukan daripada organisasi yang dibenarkan."); return; }
    // A guest invited from another organisation signs in as name_theirdomain#EXT#@..., so use their real e-mail address.
    const uname = String(account.username || ""), claims = account.idTokenClaims || {};
    const gm = uname.match(/^(.+)_([^_#]+)#ext#@/i);
    const email = (/#ext#/i.test(uname) ? String(gm ? `${gm[1]}@${gm[2]}` : (claims.email || uname)) : uname).toLowerCase();   // the account name wins over the "email" claim, which the user can influence
    if(!CONFIG.emailDomains.some(d=>email.endsWith(d))){ showSignIn(`Akaun ${email} bukan akaun ${CONFIG.emailDomains.map(d=>d.slice(1)).join(" / ")}. Log masuk dengan akaun sekolah anda.`); return; }
    me = {email, name: account.name || email};
    hideOverlay(); if(window.__splash) window.__splash.show();   // the loading screen is shown while the folder opens
    try{ await resolveFolder(); }
    catch(e){
      if(e.code === "not_shared") showMessage("Belum ada akses", `Folder "${CONFIG.folderName}" di OneDrive belum dikongsi dengan ${email}. Minta pemilik sistem berkongsi folder itu dengan anda, kemudian cuba lagi.`, true, {
      detail: "Butiran: " + (e.diag && e.diag.length ? e.diag.join("; ") : "folder not found"),
      subject: "Mohon akses: SYSHHB IT Purchase Tracker",
      ask: `Salam, mohon kongsikan folder OneDrive "${CONFIG.folderName}" dengan ${email} (boleh sunting) dan tambahkan saya dalam Pengguna, supaya saya boleh menggunakan SYSHHB IT Purchase Tracker. Terima kasih.`
    });
      else if(e.code !== "needs_reauth") showMessage("Tidak dapat menyambung", "OneDrive tidak dapat dibuka sekarang. Semak sambungan internet anda dan cuba lagi.", true);
      return;
    }
    hideOverlay();
    addSignOut();
    startIdleLock();
    readyResolve();
  })();
  }
})();
