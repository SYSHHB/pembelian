/* ---------- Purchase report (after every step is done) ---------- */
FORMS.report = {title:"Laporan Pembelian", page:"A4", pdf:{format:"a4", orientation:"portrait"}};
function repVal(f, v){
  if(v==null || v==="") return "";
  if(Array.isArray(v)) return v.join(", ");
  if(f.type==="date") return dmy(v);
  if(f.type==="month"){ const [y,m] = String(v).split("-"); return m ? (dpShow(String(v), true) || `${m}/${y}`) : v; }
  if(f.type==="number" && /amount|price|Amount/.test(f.k+(f.label||"")) || /B\$/.test(f.label||"")) return isNaN(+v) ? v : money(+v);
  return String(v);
}
function repDetails(def, st, it){
  const out = [];
  if(def.k==="s601"){
    const lines = (it.lines||[]).filter(l=>l.desc||l.qty);
    const add = (a,b)=>{ if(b) out.push(`<b>${esc(a)}:</b> ${esc(b)}`); };
    add("Pemohon", [it.requester, it.position].filter(Boolean).join(", "));
    add("Bahagian", it.division);
    add("Untuk", it.forWho);
    add("Barang", lines.map(l=>`${l.desc||""}${l.qty?` (${l.qty})`:""}`).join("; "));
    add("Jumlah dimohon", (lines.length || extrasOf(it).length) ? reqText(it, money) : "");
    add("Tajuk Perbelanjaan", it.budgetHead);
    add("Anggaran diluluskan", it.approvedBudget ? money(+it.approvedBudget) : "");
    add("Dalam anggaran", it.inBudget);
    add("Ulasan keperluan", it.notes);
  }
  (def.fields||[]).forEach(f=>{
    if(f.k==="date") return;
    let v = f.mirror ? mirrorVal(it, f.mirror) : st[f.k];
    if(f.type==="list"){
      const list = Array.isArray(st[f.k+"List"]) && st[f.k+"List"].length ? st[f.k+"List"] : String(st[f.k]||"").split(",").map(x=>x.trim()).filter(Boolean).map(name=>({name}));
      if(list.length) out.push(`<b>${esc(f.label)}:</b><br>${list.map(x=>esc(x.name)+(x.ref?` ${esc(/^\(/.test(x.ref) ? x.ref : "("+x.ref+")")}`:"")).join("<br>")}`);
      return;
    }
    const s = repVal(f, v); if(s) out.push(`<b>${esc(f.label)}:</b> ${esc(s)}`);
  });
  if(def.k === "advert" && st.closed) out.unshift("<b>Tender tertutup:</b> Ya, jemputan melalui e-mel sahaja (tiada iklan)"); if(def.k === "advert" && st.openTender) out.unshift("<b>Tender terbuka:</b> Ya, melalui laman web, Instagram dan Facebook");
  if(st.note) out.push(`<b>Catatan:</b> ${esc(st.note)}`);
  return out.join("<br>");
}
function buildReport(it){
  const st = it.stages || {}, lines = (it.lines||[]).filter(l=>l.desc||l.qty||l.unitPrice||l.total);
  const total = itemsTotal(lines);
  const steps = [];
  if(needsMinit(it)) [...MINIT, ...BOXES].forEach(d=>steps.push({code:d.code, def:d, st:st[d.k]||{}}));
  STAGES.forEach(s=>steps.push({code:s.code, what:s.what, def:s, st:st[s.k]||{}}));
  const dates = steps.map(x=>x.st.date).filter(d=>/^\d{4}-\d{2}-\d{2}$/.test(d||"")).sort();
  const span = dates.length>1 ? daysBetween(dates[0], dates[dates.length-1]) : null;
  const files = steps.flatMap(x=>(x.st.files||[]).map(f=>({step:x.code, name:f.name}))).concat(((st.req601 && st.req601.files) || []).map(f=>({step:"601 (E-mel / Minit)", name:f.name})));
  const row = (a,b)=>b ? `<tr><th>${esc(a)}</th><td>${b}</td></tr>` : "";
  const head = `<div class="rep-head"><img src="${IMG_CREST}" alt=""><div><p>YAYASAN SULTAN HAJI HASSANAL BOLKIAH</p><h2>LAPORAN PEMBELIAN</h2></div></div>`;
  const page1 = `<div class="a4 rep">${head}
    <h3>1. Ringkasan</h3>
    <table class="rep-kv">
      ${row("Tajuk pembelian", esc(it.title||""))}
      
      ${row("Jenis pembelian", esc(CAT_LABEL[it.category]||it.category||""))}
      ${row("Kaedah pembelian", esc(METHOD_LABEL[it.method]||it.method||""))}
      ${row("Pemohon", esc([it.requester, it.position].filter(Boolean).join(", ")))}
      ${row("Bahagian", esc(it.division||""))}
      ${row("Tajuk Perbelanjaan", esc(it.budgetHead||""))}
      ${row("Anggaran diluluskan", it.approvedBudget ? esc(money(+it.approvedBudget)) : "")}
      ${row("Syarikat", esc(supplierVal(it)))}
      ${row("Jumlah pembelian", `<b>${esc(money(total))}</b>`)}
      ${row("Tempoh keseluruhan", span!==null ? `${span} hari (${dmy(dates[0])} hingga ${dmy(dates[dates.length-1])})` : "")}
      ${row("Status", isComplete(it) ? "Selesai, semua dokumen lengkap" : "Semua langkah selesai")}
    </table>
    <h3>2. Senarai barang</h3>
    <table class="rep-tbl"><thead><tr><th style="width:7%">Bil.</th><th>Keterangan</th><th style="width:11%">Kuantiti</th><th style="width:17%">Harga seunit</th><th style="width:18%">Jumlah</th></tr></thead>
      <tbody>${lines.length ? lines.map((l,i)=>`<tr><td class="c">${i+1}</td><td>${esc(l.desc||"")}</td><td class="c">${esc(l.qty||"")}</td><td class="r">${l.unitPrice?esc(money(+l.unitPrice)):""}</td><td class="r">${esc(money(lineTotal(l)))}</td></tr>`).join("") : `<tr><td colspan="5" class="c">Tiada barang direkodkan</td></tr>`}</tbody>
      <tfoot><tr><th colspan="4" class="r">Jumlah keseluruhan</th><th class="r">${esc(money(total))}</th></tr></tfoot></table>
    ${it.notes ? `<h3>3. Ulasan keperluan</h3><p class="rep-p">${esc(it.notes)}</p>` : ""}
    <p class="rep-foot">Laporan dijana pada ${dmy(today())}</p>
  </div>`;
  const procRows = steps.map((x,i)=>`<tr><td class="c">${i+1}</td><td><b>${esc(x.code)}</b>${x.what?`<br><small>${esc(x.what)}</small>`:""}</td><td class="c">${x.def.fields?.find(f=>f.k==="date")?.type==="month" ? esc(repVal({type:"month"}, x.st.date)) : dmy(x.st.date)}</td><td>${repDetails(x.def, x.st, it)}</td><td class="c">${x.st.cancelled?"Batal":x.st.done?"Selesai":"Belum"}</td></tr>`).join("");
  const page2 = `<div class="a4 rep">${head}
    <h3>${it.notes?4:3}. Langkah proses</h3>
    <table class="rep-tbl"><thead><tr><th style="width:6%">Bil.</th><th style="width:24%">Langkah</th><th style="width:13%">Tarikh</th><th>Butiran</th><th style="width:11%">Status</th></tr></thead><tbody>${procRows}</tbody></table>
    <h3>${it.notes?5:4}. Dokumen dilampirkan</h3>
    ${files.length ? `<table class="rep-tbl"><thead><tr><th style="width:6%">Bil.</th><th style="width:30%">Langkah</th><th>Nama fail</th></tr></thead><tbody>${files.map((f,i)=>`<tr><td class="c">${i+1}</td><td>${esc(f.step)}</td><td>${esc(f.name)}</td></tr>`).join("")}</tbody></table>` : `<p class="rep-p">Tiada dokumen dilampirkan.</p>`}
    <p class="rep-foot">Laporan dijana pada ${dmy(today())}</p>
  </div>`;
  return page1 + page2;
}
function openReport(){
 pvVO = false; pvForm = "report"; pvEdit = false;
  pvDraft = draftFromForm();
  pvName = `${pvDraft.fileNo?pvDraft.fileNo+" - ":""}Laporan ${pvDraft.title||"Pembelian"}`.replace(/[\\/:*?"<>|]/g,"-").trim();
  $("#pvTitle").textContent = "Laporan Pembelian";
  $("#pvHint").textContent = "Laporan lengkap pembelian ini. Muat turun PDF atau cetak.";
  $("#pvSave").hidden = true; $("#pvWord").hidden = true;
  $("#pageSize").textContent = "@media print{@page{size:A4;margin:0}}";
  renderPv();
  if(LANG==="en") translatePages();
  $("#printView").showModal();
  requestAnimationFrame(fitPages);
  audit("Opened report", nameOf(pvDraft), "");
}
let pvPayId = "";
function rentalPayDraft(d, pid){
  const r = d.rental || {}, p = rentalPaymentsOf(r).find(x=>x.id === pid) || {}, mo = rentalPayMonths(p), from = mnMonthTxt(p.from), to = mnMonthTxt(p.to);
  const units = [["Laptop", r.laptopUnits], ["Desktop", r.desktopUnits]].concat((r.extras || []).map(x=>[x.name, x.units])).filter(([n, u])=>n && Number(u) > 0).map(([n, u])=>`${u} unit ${n}`).join(", ");
  const o2 = p.s602 || {}, o7 = p.t607 || {};
  d.method = "Tender"; d.lines = [];
  d.notes = (o2.notes != null ? o2.notes : r.bill ? `Bayaran bil ${d.supplier || "langganan"} bagi ${from}${mo > 1 ? " hingga " + to : ""}.` : `Bayaran sewaan ${r.type || ""}${units ? " (" + units + ")" : ""} bagi ${mo} bulan, ${from} hingga ${to}.`.replace(/\s+/g, " "));
  d.stages = {...d.stages, s602: {...o2, amount: rentalPayAmount(r, p)}, t607: {...o7}};
  return d;
}
function openPrint601Pay(pid){
  const d = draftFromForm(), r = d.rental || {}, p = rentalPaymentsOf(r).find(x=>x.id === pid) || {}, s6 = p.s601 || {};
  d.method = "Lain-lain"; d.lines = [{desc: `Bayaran bil ${d.supplier || d.title || "langganan"} (${mnMonthTxt(p.from)}${p.to && p.to !== p.from ? " - " + mnMonthTxt(p.to) : ""})`, qty: "1", unitPrice: String(rentalPayAmount(r, p))}];
  d.stages = {...d.stages, s601: {...(d.stages.s601 || {}), date: s6.date || ""}}; d.notes = s6.note || "";
  pvName = `${d.fileNo ? d.fileNo + " - " : ""}601 ${d.title || "Pembelian"}`.replace(/[\\/:*?"<>|]/g, "-").trim();
  $("#pvPages").innerHTML = build601(d); $("#printView").showModal();
}
function openPrint(form, payId){
 pvVO = false; $("#pvWord").hidden = false;
  pvForm = form;
  pvEdit = canEdit;
  pvPayId = payId || "";
  pvDraft = draftFromForm();
  if(pvPayId) pvDraft = rentalPayDraft(pvDraft, pvPayId);
  const f = FORMS[form];
  const code = form==="607" ? "T-607" : form;
  pvName = `${pvDraft.fileNo?pvDraft.fileNo+" - ":""}${code} ${pvDraft.title||"Pembelian"}`.replace(/[\\/:*?"<>|]/g,"-").trim();
  $("#pvTitle").textContent = f.title;
  $("#pvHint").textContent = pvEdit ? "Taip dalam kotak kuning untuk mengisi borang. Tutup akan mengekalkan perubahan dalam pembelian; Simpan akan menyimpannya." : "Pratonton borang dengan butiran pembelian ini.";
  $("#pvSave").hidden = !pvEdit;
  $("#pageSize").textContent = `@media print{@page{size:${f.page};margin:0}}`;
  renderPv();
  $("#printView").showModal();
  modPages();
  fitPages();
}
function applyPv(){
  if(pvPayId){
    const id = pvPayId; pvPayId = "";
    if(pvDraft && pvEdit){
      const r = rentalRead() || rentalDraft, p = (r.payments || []).find(x=>x.id === id), S = pvDraft.stages || {};
      if(p){
        const a = S.s602 || {}, b = S.t607 || {};
        p.s602 = {...(p.s602 || {}), date: a.date || "", quoteNo: a.quoteNo || "", quoteDate: a.quoteDate || "", quoteValidity: a.quoteValidity || "", deliveryTerm: a.deliveryTerm || "", notes: pvDraft.notes || ""};
        p.t607 = {...(p.t607 || {}), ref: b.ref || "", date: b.date || "", docs: Array.isArray(b.docs) ? b.docs : ((p.t607 || {}).docs || [])}; if(Array.isArray(b.work)) p.t607.work = b.work;
        const f = $("#frm"); if(f.supplier && pvDraft.supplier != null) f.supplier.value = pvDraft.supplier; if(f.supplierCert && pvDraft.supplierCert != null) f.supplierCert.value = pvDraft.supplierCert;
        rentalRerender(r);
      }
    }
    return;
  }
  if(pvVO){
    const kind = pvVO; pvVO = false;
    if(pvDraft && pvEdit){
      const pd = pvDraft, d = draftFromForm(), v = {...(d.stages[kind] || draftExtra[kind] || {})}, s6 = pd.stages?.s601 || {};
      v.lines = (pd.lines || []).filter(l=>l.desc || l.qty || l.unitPrice); v.notes = pd.notes || ""; v.budgetHead = pd.budgetHead || ""; v.approvedBudget = pd.approvedBudget || ""; v.inBudget = pd.inBudget || "";
      v.date = s6.date || ""; v.other1 = s6.other1 || ""; v.other2 = s6.other2 || "";
      d.stages[kind] = v; draftExtra[kind] = v; syncPicks(); $("#steps").innerHTML = stepsHTML(d); wireSteps(); updDocProg(d); updDocBtns();
    }
    return;
  }
  if(pvDraft && pvEdit){ pvDraft.lines = (pvDraft.lines||[]).filter(l=>l.desc||l.qty||l.unitPrice); fillDialog(pvDraft); } }
(function wirePv(){
  const host = $("#pvPages");
  host.addEventListener("input", e=>{
    const f = e.target.closest(".fld"); if(!f) return;
    const v = parseVal(f.dataset.type, f.innerText);
    f.classList.toggle("bad", v===null);
    f.classList.toggle("empty", !f.innerText.trim());
    if(v!==null){ setPath(pvDraft, f.dataset.bind, v); pvChanged = true; if(f.dataset.bind.startsWith("lines.")) liveTotals(f); }
  });
  host.addEventListener("focusout", e=>{
    const f = e.target.closest(".fld"); if(!f || !pvChanged) return;
    const nextEl = e.relatedTarget && e.relatedTarget.closest ? e.relatedTarget.closest(".fld") : null;
    const all = [...host.querySelectorAll(".fld")];
    const idx = nextEl ? all.indexOf(nextEl) : -1;
    const dlg = $("#printView"), top = dlg.scrollTop;
    renderPv();
    dlg.scrollTop = top;
    if(idx>=0){ const el = host.querySelectorAll(".fld")[idx]; if(el){ el.focus(); const r = document.createRange(); r.selectNodeContents(el); r.collapse(false); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); } }
  });
  host.addEventListener("keydown", e=>{
    const f = e.target.closest(".fld");
    if(f && e.key==="Enter" && !f.classList.contains("blk")){ e.preventDefault(); const all=[...host.querySelectorAll(".fld")]; const n = all[all.indexOf(f)+1]; n ? n.focus() : f.blur(); }
    const t = e.target.closest(".tk");
    if(t && (e.key===" " || e.key==="Enter")){ e.preventDefault(); t.click(); }
  });
  host.addEventListener("paste", e=>{
    if(!e.target.closest(".fld")) return;
    e.preventDefault();
    document.execCommand("insertText", false, (e.clipboardData||window.clipboardData).getData("text/plain"));
  });
  host.addEventListener("mousedown", e=>{ if(e.target.closest(".tk")) e.preventDefault(); });
  host.addEventListener("click", e=>{
    const t = e.target.closest(".tk"); if(!t || !pvEdit) return;
    const [k, v] = t.dataset.toggle.split(/:(.+)/);
    if(k==="method"){ pvDraft.method = pvDraft.method===v ? "" : v; }
    else if(k==="inBudget"){ pvDraft.inBudget = v; }
    else if(k==="docs"){ const st = (pvDraft.stages ||= {}).t607 ||= {}; const a = Array.isArray(st.docs) ? st.docs : []; st.docs = a.includes(v) ? a.filter(x=>x!==v) : [...a, v]; }
    const dlg = $("#printView"), top = dlg.scrollTop;
    renderPv(); dlg.scrollTop = top;
  });
})();

/* ---------- Uploaded document viewer ---------- */
const DOC_TITLE = {sg601:"Signed 601", s602:"Sebutharga", req601:"Permintaan E-mel / Minit", indent:"Indent (Borang Pesanan)", do:"Delivery Order", inv:"Invois"};
let dvFiles = [], dvIdx = 0, dvKey = "";
/* files behind a document button; "sg601" = the signed 601 of the toner tender (the tender itself, or the tender an order is linked to) */
function docFiles(k){
  if(k === "sg601"){
    const f = $("#frm"), m = f && f.method ? f.method.value : "";
    if(m === "Toner" && curTenderFirst()) return (draftFiles.s601 || []).slice();
    const cur = editingId ? items.find(x=>x.id === editingId) : null, tid = (cur && cur.tenderId) || (draftLink && draftLink.tenderId) || "", t = tid ? items.find(x=>x.id === tid) : null;
    return ((t && t.stages && t.stages.s601 && t.stages.s601.files) || []).slice();
  }
  if(k === "do" || k === "inv"){ const out = []; for(let p = 1; p <= PART_MAX; p++) out.push(...(draftFiles[partK(k, p)] || [])); return out; }
  return (k === "s602" ? [...(draftFiles.s601 || []), ...(draftFiles.s602 || [])] : (draftFiles[k] || [])).slice();
}
function updDocBtns(){
  { const rb = $("#btnReport"); if(rb){ let ok = false; try{ const d = draftFromForm(); ok = stageIndex(d)===STAGES.length && cancelIdx(d)<0; }catch(e){} rb.hidden = !ok; } }
  document.querySelectorAll("[data-doc]").forEach(b=>{
    const dk = b.dataset.doc, n = docFiles(dk).length;
    b.classList.toggle("has", n>0); b.classList.toggle("none", n===0); if(dk === "req601") b.hidden = n === 0;   // optional: only shown when a request e-mail / minute is uploaded
    b.title = n ? `${n} fail` : "Belum ada fail dimuat naik";
  });
}
async function openDoc(k){
  const files = docFiles(k);
  if(!files.length){ toast(k === "sg601" ? mnT("Belum ada 601 bertandatangan dimuat naik di tender.", "No signed 601 has been uploaded to the tender yet.") : `Belum ada fail ${DOC_TITLE[k]} dimuat naik. Lampirkan fail di langkah ${(k==="s602"||k==="req601")?"601":STAGES.find(s=>s.k===k).code}.`, 4500); return; }
  dvFiles = files; dvIdx = files.length-1; dvKey = k;
  $("#dvTitle").textContent = DOC_TITLE[k];
  $("#dvTabs").innerHTML = files.length>1 ? files.map((f,i)=>`<button type="button" data-i="${i}" aria-pressed="${i===dvIdx}">${esc(f.name)}</button>`).join("") : "";
  $("#dvTabs").querySelectorAll("button").forEach(b=>b.onclick=()=>{ dvIdx = +b.dataset.i; $("#dvTabs").querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed", String(x===b))); showDoc(); });
  $("#docView").showModal();
  showDoc();
}
function dvError(host, f, e){
  const st = e && e.status, access = st===401 || st===403 || st===404;
  const hint = window.MS_MODE
    ? (access ? "Fail ini mungkin belum dikongsi dengan anda, atau telah dialih. Minta pemilik sistem menyemak perkongsian folder OneDrive, atau gunakan Buka di OneDrive."
              : "Semak sambungan internet anda, kemudian tekan Cuba lagi. Anda juga boleh menggunakan Buka di OneDrive atau Muat turun.")
    : "Semak sambungan internet anda, kemudian tekan Cuba lagi.";
  const det = [st ? `ralat ${st}` : "", e && e.message ? String(e.message).slice(0,120) : "", e && e.code && !st ? e.code : ""].filter(Boolean).join(": ");
  host.innerHTML = `<div class="dv-msg dv-err"><strong></strong><p class="dv-h"></p>${det?'<p class="dv-det"></p>':""}<div class="dv-acts"><button type="button" class="btn primary" data-a="retry"></button>${f.od?'<a class="btn" target="_blank" rel="noopener"></a>':""}<button type="button" class="btn" data-a="dl"></button></div></div>`;
  host.querySelector("strong").textContent = "Dokumen belum dapat dipaparkan";
  host.querySelector(".dv-h").textContent = hint;
  if(det) host.querySelector(".dv-det").textContent = "Butiran: " + det;
  host.querySelector('[data-a="retry"]').textContent = "Cuba lagi";
  host.querySelector('[data-a="retry"]').onclick = showDoc;
  host.querySelector('[data-a="dl"]').textContent = "Muat turun";
  host.querySelector('[data-a="dl"]').onclick = downloadDoc;
  const a = host.querySelector("a.btn"); if(a){ a.textContent = "Buka di OneDrive"; a.href = safeUrl(f.od); }
}
async function showDoc(){
  const f = dvFiles[dvIdx], host = $("#dvPages");
  $("#dvHint").textContent = f.name;
  const od = $("#dvOd"); od.hidden = !f.od; if(f.od) od.href = safeUrl(f.od);
  host.innerHTML = `<div class="dv-msg">Memuatkan dokumen…</div>`;
  let blob;
  try{ blob = await (await fetchFile(f.url)).blob(); }
  catch(e){ dvError(host, f, e); return; }
  const isPdf = /\.pdf$/i.test(f.name) || blob.type==="application/pdf";
  if(/\.docx$/i.test(f.name)){
    try{
      await loadScript(LIBS.mammoth);
      const r = await window.mammoth.convertToHtml({arrayBuffer: await blob.arrayBuffer()});
      host.innerHTML = `<div class="dv-doc"></div>`;
      const cleaned = cleanDocxHtml(r.value || "");
      host.firstElementChild.appendChild(cleaned.childNodes.length ? cleaned : document.createElement("p"));
      return;
    }catch(e){}
  }
  if(OFFICE_RX.test(f.name)){
    host.innerHTML = `<div class="dv-msg"><p></p><button type="button" class="btn primary">Muat turun</button></div>`;
    host.querySelector("p").textContent = `${f.name} ialah fail ${/\.xlsx?$/i.test(f.name)?"Excel":"Word"}. Muat turun untuk membukanya.`;
    host.querySelector("button").onclick = downloadDoc;
    return;
  }
  if(!isPdf){
    host.innerHTML = `<img alt="">`;
    const img = host.querySelector("img"); img.alt = f.name; img.src = URL.createObjectURL(blob);
    return;
  }
  try{
    const lib = await pdfLib();
    const doc = await lib.getDocument({isEvalSupported: false, data:new Uint8Array(await blob.arrayBuffer())}).promise;
    host.innerHTML = "";
    for(let p=1;p<=doc.numPages;p++){
      const page = await doc.getPage(p);
      const vp0 = page.getViewport({scale:1});
      const vp = page.getViewport({scale: Math.min(2.2, 1600/vp0.width)});
      const c = document.createElement("canvas"); c.width = Math.round(vp.width); c.height = Math.round(vp.height);
      const ctx = c.getContext("2d"); ctx.fillStyle = "#fff"; ctx.fillRect(0,0,c.width,c.height);
      await page.render({canvasContext:ctx, viewport:vp}).promise;
      c.setAttribute("aria-label", `${f.name}, halaman ${p}`);
      host.appendChild(c);
    }
  }catch(e){
    // Fall back to the browser's own PDF viewer
    const url = URL.createObjectURL(blob.type==="application/pdf" ? blob : new Blob([blob], {type:"application/pdf"}));
    host.innerHTML = `<iframe class="dv-frame" title="" src="${url}"></iframe>`;
    host.querySelector("iframe").title = f.name;
  }
}
/* ---------- File storage ----------
   PDF and images go to the artifact's asset store. Word and Excel files are not accepted there,
   so they are kept in the database in pieces (blobs/<id> + blobs/<id>/parts/<n>) and rebuilt on download. */
const OFFICE_RX = /\.(docx?|xlsx?)$/i;
const FILE_ACCEPT = ".pdf,.jpg,.jpeg,.png,.webp,.doc,.docx,.xls,.xlsx";
const FILE_MAX = 10*1024*1024, CHUNK = 180000;
const OFFICE_TYPE = {doc:"application/msword", docx:"application/vnd.openxmlformats-officedocument.wordprocessingml.document", xls:"application/vnd.ms-excel", xlsx:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"};
async function storeFile(file){
  if(window.MS_MODE || !OFFICE_RX.test(file.name)){ const r = await assets.upload(file); return {id:r.id, url:r.url, name:file.name, od:r.webUrl}; }
  if(file.size > FILE_MAX) throw {code:"too_big"};
  const b64 = toB64(await file.arrayBuffer());
  const ext = file.name.split(".").pop().toLowerCase(), type = OFFICE_TYPE[ext] || file.type || "application/octet-stream";
  if(!db) return {id:"local"+Date.now(), url:`data:${type};base64,${b64}`, name:file.name};
  const id = "f" + Date.now().toString(36) + Math.random().toString(36).slice(2,7);
  const n = Math.max(1, Math.ceil(b64.length/CHUNK));
  for(let i=0;i<n;i++) await db.collection(`blobs/${id}/parts`).doc(String(i)).set({d: b64.slice(i*CHUNK, (i+1)*CHUNK)});
  await db.collection("blobs").doc(id).set({name:file.name, type, size:file.size, parts:n});
  return {id, url:"db:"+id, name:file.name, size:file.size};
}
async function fetchFile(url){
  url = String(url||"");
  if(url.startsWith("odx:") && window.msFetchFile) return window.msFetchFile(url);
  if(url.startsWith("db:")){
    if(!db) throw {code:"unavailable"};
    const id = url.slice(3);
    const meta = await db.collection("blobs").doc(id).get();
    if(!meta || !meta.exists) throw {code:"not_found"};
    const m = meta.data(); let b64 = "";
    for(let i=0;i<m.parts;i++){ const p = await db.collection(`blobs/${id}/parts`).doc(String(i)).get(); b64 += (p && p.exists ? p.data().d : ""); }
    const bin = atob(b64), u8 = new Uint8Array(bin.length); for(let i=0;i<bin.length;i++) u8[i] = bin.charCodeAt(i);
    return new Response(new Blob([u8], {type: m.type||"application/octet-stream"}));
  }
  return fetch(url);
}
async function saveFileOut(f){
  toast(`Menyediakan ${f.name}…`);
  try{
    const buf = await (await fetchFile(f.url)).arrayBuffer();
    let dl = null; try{ dl = window.claude ? await claude.use("downloads") : null; }catch(e){}
    if(dl){ try{ await dl.save({filename:f.name, data:buf}); }catch(e){ toast("Fail tidak disimpan."); } }
    else { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([buf])); a.download = f.name; document.body.appendChild(a); a.click(); a.remove(); }
  }catch(e){ toast("Tidak dapat memuat turun fail. Cuba lagi."); }
}
async function downloadDoc(){
  const f = dvFiles[dvIdx]; if(!f) return;
  try{
    const buf = await (await fetchFile(f.url)).arrayBuffer();
    let dl = null; try{ dl = window.claude ? await claude.use("downloads") : null; }catch(e){}
    if(dl){ try{ await dl.save({filename:f.name, data:buf}); }catch(e){ toast("Fail tidak disimpan."); } }
    else { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([buf])); a.download = f.name; document.body.appendChild(a); a.click(); a.remove(); }
  }catch(e){ toast("Tidak dapat memuat turun fail. Cuba lagi."); }
}
function printDoc(){
  const fr = document.querySelector("#dvPages iframe.dv-frame");
  if(fr){ try{ fr.contentWindow.focus(); fr.contentWindow.print(); return; }catch(e){ downloadDoc(); return; } }
  document.body.classList.add("dv-printing");
  const t0 = performance.now();
  try{ window.print(); }catch(e){}
  const took = performance.now() - t0;
  setTimeout(()=>document.body.classList.remove("dv-printing"), 500);
  if(took < 400){ toast("Cetakan disekat dalam tetingkap ini, jadi fail asal sedang dimuat turun. Buka fail itu dan cetak dari situ.", 6000); downloadDoc(); }
}
