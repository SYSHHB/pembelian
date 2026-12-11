/* WhatsApp tab: choose a purchase and a recipient, check the plain text, then open WhatsApp with it.
   Opening the app with ?p=ID goes straight to that purchase. */
(function(){
  const q = id => document.getElementById(id);
  const lang = () => typeof LANG !== "undefined" && LANG === "en";
  const tt = (ms, en) => lang() ? en : ms;
  const S = {sel: null, to: null, contacts: []};
  try{ S.contacts = JSON.parse(localStorage.getItem("apt-wa-contacts") || "[]") || []; }catch(e){}

  // ---- the tab itself ----
  const sec = document.createElement("section");
  sec.className = "wa-wrap"; sec.id = "waView";
  sec.innerHTML = `
    <div class="wa-grid">
      <div class="wa-card">
        <h3 data-ms="1. Pilih pembelian" data-en="1. Choose a purchase"></h3>
        <input type="search" id="waQ" data-pms="Cari tajuk, no. PO atau syarikat…" data-pen="Search title, PO no. or company…" aria-label="Cari pembelian">
        <div class="wa-plist" id="waPList"></div>
      </div>
      <div class="wa-card">
        <h3 data-ms="2. Pilih penerima" data-en="2. Choose a recipient"></h3>
        <div class="wa-clist" id="waCList"></div>
        <div class="wa-add" id="waAddRow">
          <input id="waName" data-pms="Nama" data-pen="Name" aria-label="Nama">
          <input id="waPhone" inputmode="tel" data-pms="No. telefon, cth. 7123456" data-pen="Phone no., e.g. 7123456" aria-label="No. telefon">
          <button type="button" class="btn" id="waAdd" data-ms="Tambah" data-en="Add"></button>
          <p class="wa-hint" data-ms="Nombor 7 digit akan ditambah kod negara 673 secara automatik." data-en="A 7-digit number gets country code 673 added automatically."></p>
        </div>
      </div>
    </div>
    <div class="wa-card">
      <h3 data-ms="3. Semak mesej dan hantar" data-en="3. Check the message and send"></h3>
      <p class="wa-to" id="waTo"></p>
      <textarea id="waText" rows="11" data-pms="Pilih pembelian dahulu." data-pen="Choose a purchase first." aria-label="Mesej WhatsApp"></textarea>
      <div class="wa-prev" id="waPrev"></div>
      <div class="wa-acts">
        <button type="button" class="btn wa-go" id="waSend" data-ms="Buka WhatsApp" data-en="Open WhatsApp"></button>
        <button type="button" class="btn" id="waCopy" data-ms="Salin teks" data-en="Copy text"></button>
        <button type="button" class="btn" id="waLink" data-ms="Salin pautan" data-en="Copy link"></button>
        <button type="button" class="btn" id="waOpen" data-ms="Buka pembelian" data-en="Open purchase"></button>
      </div>
    </div>`;
  document.querySelector(".wrap").appendChild(sec);

  // ---- text helpers ----
  function waShort(it){
    const cur = stageIndex(it), ci = cancelIdx(it);
    if(ci >= 0) return tt("Dibatalkan di ", "Cancelled at ") + STAGES[ci].code;
    if(cur >= STAGES.length) return tt("Selesai", "Completed");
    const pct = Math.round(STAGES.filter(s => it.stages?.[s.k]?.done).length / STAGES.length * 100);
    return tt("Sekarang di ", "Now at ") + STAGES[cur].code + " · " + pct + "%";
  }
  function linkOf(id){ return location.href.split(/[?#]/)[0] + "?p=" + encodeURIComponent(id); }
  // live date and time (Brunei time), e.g. 20-Nov-2026, 14:35
  function stampNow(){
    const f = new Intl.DateTimeFormat("en-GB", {timeZone: "Asia/Brunei", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23"});
    const p = Object.fromEntries(f.formatToParts(new Date()).map(x => [x.type, x.value]));
    const M = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    return p.day + "-" + M[+p.month - 1] + "-" + p.year + ", " + p.hour + ":" + p.minute;
  }
  // refresh the date/time in the header right before sharing or copying
  function freshText(){
    const ta = q("waText");
    const v = ta.value.replace(/^([^\n(]*\()[^)\n]*\)/, (m, a) => a + stampNow() + ")");
    ta.value = v; renderPrev();
    return v;
  }
  function waMessage(it){
    const en = lang();
    // stage name follows the language: Invois (Malay) / Invoice (English)
    const cd = st => (st.k === "inv" && en) ? "Invoice" : st.code;
    const L = {
      head: en ? "Update from Purchase Tracker System" : "Kemas kini daripada Purchase Tracker System",
      title: en ? "Title" : "Tajuk", po: en ? "PO no." : "No. PO", co: en ? "Company" : "Syarikat", tot: en ? "Total" : "Jumlah",
      done: en ? "Done" : "Sudah selesai", now: en ? "Now at" : "Sekarang di", todo: en ? "Still to do" : "Belum selesai",
      link: en ? "Open purchase" : "Buka pembelian", none: en ? "none yet" : "belum ada", completed: en ? "Completed" : "Selesai",
      cancelled: en ? "Cancelled at " : "Dibatalkan di ", wait: en ? " (waiting N days)" : " (menunggu N hari)"
    };
    const cur = stageIndex(it), ci = cancelIdx(it), done = [], todo = [];
    STAGES.forEach((s, i) => {
      const st = it.stages?.[s.k];
      if(st?.done){ const d = (s.k === "indent" && st.pdDate) ? st.pdDate : st.date; done.push(cd(s) + (d ? " (" + dmy(d) + ")" : "")); }
      else if(ci < 0 && cur < STAGES.length && i > cur) todo.push(cd(s));
    });
    const w = (ci < 0 && cur < STAGES.length) ? waitDays(it) : -1;
    let now;
    if(ci >= 0) now = L.cancelled + cd(STAGES[ci]);
    else if(cur >= STAGES.length) now = L.completed;
    else now = cd(STAGES[cur]) + (w > 0 ? L.wait.replace("N", w) : "");
    const po = it.stages?.indent?.ref || "-", sup = supplierVal(it) || "-", amt = bestAmount(it);
    const lines = [
      L.head + " (" + stampNow() + ")",
      "",
      L.title + ": " + nameOf(it),
      L.po + ": " + po,
      L.co + ": " + sup,
      L.tot + ": " + (amt ? money(amt) : "-"),
      "",
      L.done + ": " + (done.length ? done.join(", ") : L.none),
      L.now + ": " + now,
    ];
    if(todo.length) lines.push(L.todo + ": " + todo.join(", "));
    lines.push("", L.link + ": " + linkOf(it.id));
    return lines.join("\n");
  }
  function waNorm(v){
    let d = String(v || "").replace(/\D/g, "");
    if(d.startsWith("00")) d = d.slice(2);
    if(d.length === 7) d = "673" + d;
    return d.length >= 9 && d.length <= 15 ? d : "";
  }
  function copy(txt, msg){
    const fallback = () => { const t = document.createElement("textarea"); t.value = txt; document.body.appendChild(t); t.select(); let ok = false; try{ ok = document.execCommand("copy"); }catch(e){} t.remove(); toast(ok ? msg : tt("Tidak dapat menyalin.", "Could not copy.")); };
    if(navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(() => toast(msg), fallback);
    else fallback();
  }

  // ---- rendering ----
  function labels(){
    document.querySelectorAll("#waView [data-ms]").forEach(e => e.textContent = lang() ? e.dataset.en : e.dataset.ms);
    document.querySelectorAll("#waView [data-pms]").forEach(e => e.placeholder = lang() ? e.dataset.pen : e.dataset.pms);
  }
  function renderPurchases(){
    const qq = (q("waQ").value || "").trim().toLowerCase();
    let list = items.slice().sort((a, b) => (isOngoing(b) ? 1 : 0) - (isOngoing(a) ? 1 : 0) || (Number(b.fileNo) || 0) - (Number(a.fileNo) || 0));
    if(qq) list = list.filter(it => [nameOf(it), supplierVal(it), it.fileNo, it.stages?.indent?.ref, it.stages?.do?.ref, it.stages?.inv?.ref].some(v => String(v || "").toLowerCase().includes(qq)));
    q("waPList").innerHTML = list.length
      ? list.slice(0, 300).map(it => `<button type="button" class="wa-item ${it.id === S.sel ? "on" : ""}" data-id="${esc(it.id)}"><b>${esc(nameOf(it))}</b><small>${esc(waShort(it))}</small></button>`).join("")
      : `<p class="wa-empty">${tt("Tiada pembelian dijumpai.", "No purchases found.")}</p>`;
    q("waPList").querySelectorAll("[data-id]").forEach(b => b.onclick = () => pick(b.dataset.id));
  }
  function renderContacts(){
    q("waAddRow").hidden = !canEdit;
    const host = q("waCList");
    host.innerHTML = S.contacts.length
      ? S.contacts.map(c => `<div class="wa-crow"><button type="button" class="wa-item ${c.p === S.to ? "on" : ""}" data-p="${esc(c.p)}"><b>${esc(c.n)}</b><small>+${esc(c.p)}</small></button>${canEdit ? `<button type="button" class="wa-del" data-dp="${esc(c.p)}" aria-label="${tt("Buang", "Remove")}">✕</button>` : ""}</div>`).join("")
      : `<p class="wa-empty">${tt("Belum ada nama. Tambah di bawah.", "No contacts yet. Add one below.")}</p>`;
    host.querySelectorAll("[data-p]").forEach(b => b.onclick = () => { S.to = b.dataset.p; renderContacts(); renderSend(); });
    host.querySelectorAll("[data-dp]").forEach(b => b.onclick = () => {
      const c = S.contacts.find(x => x.p === b.dataset.dp); if(!c) return;
      if(!confirm(tt("Buang " + c.n + " dari senarai?", "Remove " + c.n + " from the list?"))) return;
      if(S.to === c.p) S.to = null;
      saveContacts(S.contacts.filter(x => x.p !== c.p));
    });
  }
  function renderSend(){
    const c = S.contacts.find(x => x.p === S.to), ok = !!S.sel;
    q("waTo").textContent = c
      ? tt("Kepada: ", "To: ") + c.n + " (+" + c.p + ")"
      : tt("Belum pilih penerima. Butang akan buka WhatsApp supaya anda boleh pilih sendiri.", "No recipient chosen. The button opens WhatsApp so you can pick one.");
    ["waSend", "waCopy", "waLink", "waOpen"].forEach(id => q(id).disabled = !ok);
  }
  function renderPrev(){
    const E = c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]);
    const t = q("waText").value || "";
    q("waPrev").innerHTML = t.replace(/[&<>"']/g, E)
      .replace(/https?:\/\/[^\s<]+/g, u => '<a href="' + u + '" target="_blank" rel="noopener">' + u + '</a>')
      .replace(/\n/g, "<br>");
  }
  let genLang = null;
  function renderWa(){
    labels();
    // rebuild the message when the app language changed (keeps edits otherwise)
    if(S.sel && genLang !== lang()){ const it = items.find(x => x.id === S.sel); if(it){ q("waText").value = waMessage(it); genLang = lang(); } }
    renderPurchases(); renderContacts(); renderSend(); renderPrev();
  }
  function pick(id){
    S.sel = id; const it = items.find(x => x.id === id);
    q("waText").value = it ? waMessage(it) : ""; genLang = lang(); renderPrev();
    renderPurchases(); renderSend();
  }

  // ---- shared contacts (same storage as the other settings), with a local copy ----
  function saveContacts(list){
    S.contacts = list;
    try{ localStorage.setItem("apt-wa-contacts", JSON.stringify(list)); }catch(e){}
    if(typeof db !== "undefined" && db && typeof col !== "undefined" && col){
      Promise.resolve(db.collection("settings").doc("waContacts").set({list, updated: Date.now()}))
        .catch(() => toast(tt("Tidak dapat menyimpan ke storan kongsi. Cuba lagi.", "Could not save to shared storage. Try again.")));
    }
    renderContacts(); renderSend();
  }
  let watched = false;
  function watch(){
    if(watched || typeof db === "undefined" || !db || typeof col === "undefined" || !col) return;
    watched = true;
    db.collection("settings").onSnapshot(snap => {
      const d = snap.docs.find(x => x.id === "waContacts"); if(!d) return;
      const v = d.data() || {};
      if(Array.isArray(v.list)){
        S.contacts = v.list.filter(c => c && c.n && c.p);
        try{ localStorage.setItem("apt-wa-contacts", JSON.stringify(S.contacts)); }catch(e){}
        renderContacts(); renderSend();
      }
    });
  }
  const wt = setInterval(() => { watch(); if(watched) clearInterval(wt); }, 500);

  // ---- events ----
  q("waQ").addEventListener("input", renderPurchases);
  q("waAdd").onclick = () => {
    if(!canEdit) return;
    const n = q("waName").value.trim(), p = waNorm(q("waPhone").value);
    if(!n){ toast(tt("Sila isi nama.", "Please enter a name.")); return; }
    if(!p){ toast(tt("Nombor telefon tidak sah.", "Phone number is not valid.")); return; }
    S.to = p; q("waName").value = ""; q("waPhone").value = "";
    saveContacts(S.contacts.filter(c => c.p !== p).concat({n, p}).sort((a, b) => a.n.localeCompare(b.n)));
  };
  q("waText").addEventListener("input", renderPrev);
  q("waSend").onclick = () => {
    const url = "https://wa.me/" + (S.to || "") + "?text=" + encodeURIComponent(freshText());
    window.open(url, "_blank", "noopener");
  };
  q("waCopy").onclick = () => copy(freshText(), tt("Teks disalin.", "Text copied."));
  q("waLink").onclick = () => S.sel && copy(linkOf(S.sel), tt("Pautan disalin.", "Link copied."));
  q("waOpen").onclick = () => S.sel && openDlg(S.sel);

  // ---- side menu item and view switching ----
  const nb = q("navBud"), wb = nb.cloneNode(false);
  wb.id = "navWaTab"; wb.innerHTML = '<svg class="wa-ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#25D366"/><path d="M12 5.4a6.6 6.6 0 0 0-5.7 9.9l-.9 3.2 3.3-.9A6.6 6.6 0 1 0 12 5.4z" fill="none" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/><path d="M9.4 9.3c.2-.4.4-.4.6-.4h.4c.1 0 .3 0 .4.3l.6 1.4c.1.2 0 .4-.1.5l-.4.5c.5 1 1.3 1.8 2.3 2.3l.5-.5c.1-.1.3-.2.5-.1l1.4.7c.2.1.3.2.3.4v.4c0 .2-.2.6-.5.8-.4.3-1 .4-1.6.2-1.7-.5-3.2-1.8-4.1-3.5-.4-.8-.5-1.6-.3-2.2z" fill="#fff"/></svg><span>WhatsApp</span>'; wb.classList.remove("active");
  nb.after(wb);
  wb.onclick = () => hdSetView("wa");

  { const hv = hdSetView; hdSetView = function(v){ hv(v); if(v === "wa") renderWa(); try{ q("navWaTab").classList.toggle("active", v === "wa"); }catch(e){} }; }
  { const hp = hdUpdatePg; hdUpdatePg = function(){
      if(hdView === "wa"){ q("pgTitle").textContent = "WhatsApp"; q("pgSub").textContent = tt("Pilih pembelian dan penerima, semak mesej, kemudian hantar.", "Pick a purchase and a recipient, check the message, then send."); return; }
      hp(); }; }
  { const r0 = render; render = function(){ r0.apply(this, arguments); try{ if(hdView === "wa") renderPurchases(); }catch(e){} }; }
  { const al = applyLang; applyLang = function(){ al.apply(this, arguments); try{ labels(); if(hdView === "wa"){ renderWa(); const it = S.sel && items.find(x => x.id === S.sel); if(it){ q("waText").value = waMessage(it); renderPrev(); } } }catch(e){} }; }

  // ---- open a purchase straight from a link: ...?p=ID ----
  const pid = new URLSearchParams(location.search).get("p"); if(pid){ try{ history.replaceState(null, "", location.pathname); }catch(e){} } /* so a refresh does not reopen the purchase */
  if(pid){
    let tries = 0;
    const t = setInterval(() => {
      tries++;
      if(typeof items !== "undefined" && items.some(x => x.id === pid)){ clearInterval(t); pick(pid); openDlg(pid); }
      else if(tries > 360){ clearInterval(t); toast(tt("Pembelian ini tidak dijumpai.", "This purchase was not found.")); }
    }, 500);
  }
  labels();
})();
