/* ---------- Dialog ---------- */
function openDlg(id, stepK, preset){
  editingId = id;
  const it = id ? items.find(x=>x.id===id) : {stages:{}, lines:[{}], ...(preset || {})};
  fillDialog(it);
  $("#dlgTitle").textContent = id ? (canEdit ? "Sunting pembelian" : "Butiran pembelian") + (pidOf(items.find(x=>x.id === id)) ? " · " + pidOf(items.find(x=>x.id === id)) : "") : "Pembelian baharu";
  $("#fs").disabled = !canEdit;
  $("#btnAddItem").hidden = !canEdit;
  $("#btnSave").hidden = !canEdit;
  $("#btnDel").hidden = !canEdit || !id;
  resetDel();
  if(typeof renderCollab === "function") renderCollab();
  $("#autoBox").hidden = !(canEdit && sampleFn);
  $("#autoLog").innerHTML = "";
  $("#dlg").showModal();
  if(stepK && MINIT_KEYS.includes(stepK)){ const b = document.querySelector(`#steps [data-mtab="${stepK}"]`); if(b) b.click(); }
  if(stepK){
    const el = document.querySelector(`#steps .step[data-k="${stepK}"]`);
    if(el){ setTimeout(()=>{ el.scrollIntoView({block:"center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"}); el.classList.add("flash"); setTimeout(()=>el.classList.remove("flash"),1700); }, 60); }
  }
}
const BUDGET_HEADS = [
  {t:"3F - Perbelanjaan Khas - Peralatan ICT Pejabat/Kelas (Sekolah Yayasan)", amt:138900},
  {t:"2F - Perbelanjaan Berulang-ulang - Telefon & Kawat (Sekolah Yayasan)", amt:45000},
  {t:"2F - Pemeliharaan Komputer (Sekolah Yayasan)", amt:11250}
];
/* ---------- Budgets per year and per purchase type (Sekolah / Office) ---------- */
const CATS = ["Sekolah","Office"];
const BUD_LS = "apt-budgets";
let BUDGETS = {"2026": {Sekolah: BUDGET_HEADS.map(b=>({...b})), Office: []}};
try{ const cb = cleanBudgets(JSON.parse(localStorage.getItem(BUD_LS)||"null")); if(Object.keys(cb).length) BUDGETS = cb; }catch(e){}
let bYear = null;
const curYear = ()=>today().slice(0,4);
function yearOf(it){
  const ok = v=>/^\d{4}$/.test(String(v == null ? "" : v)) ? String(v) : "";
  return ok(it?.budgetYear) || ok((it?.stages?.s601?.date || "").slice(0, 4)) || (it?.created ? String(new Date(it.created).getFullYear()) : curYear());
}
/* Shared data is never trusted: only 4-digit years, known purchase types, text titles and numeric amounts are kept */
function cleanBudgets(b){
  const out = {}; if(!b || typeof b !== "object") return out;
  Object.keys(b).forEach(y=>{
    if(!/^\d{4}$/.test(y) || !b[y] || typeof b[y] !== "object") return;
    out[y] = {};
    CATS.forEach(c=>{ out[y][c] = (Array.isArray(b[y][c]) ? b[y][c] : []).map(r=>({t: String(r && r.t != null ? r.t : "").trim().slice(0, 200), amt: Number(r && r.amt) || 0})).filter(r=>r.t); });
  });
  return out;
}
/* unique purchase ID: PEMBELIAN-01-2026. Numbered by the 601 date within each year (earliest 601 = 01),
   and the numbering starts again at 01 in a new year. pidV:2 marks an ID that is saved and final. */
const PID_RX = /^PEMBELIAN-(\d+)-(\d{4})$/;
function pidFmt(n, y){ return `PEMBELIAN-${String(n).padStart(2, "0")}-${y}`; }
function pidFinal(x){ return !!(x && x.pid && x.pidV >= 2); }
function pidDate(it){
  const d = it && it.stages && it.stages.s601 && it.stages.s601.date;
  return d && /^\d{4}-\d{2}-\d{2}$/.test(d) ? d : new Date((it && it.created) || Date.now()).toISOString().slice(0, 10);
}
function pidYear(it){ return +pidDate(it).slice(0, 4); }
function pidNext(year, pool){
  let m = 0; (pool || items).forEach(x=>{ const r = PID_RX.exec((x && x.pid) || ""); if(r && +r[2] === year && +r[1] > m) m = +r[1]; });
  return pidFmt(m + 1, year);
}
/* every purchase always shows an ID: the saved one, or the one it will get (by 601 date, oldest first) */
let _pm = {items: null, m: {}};
function pidMap(){
  if(_pm.items === items && _pm.n === items.length) return _pm.m;
  const m = {}, used = {};
  items.filter(pidFinal).forEach(x=>{ const r = PID_RX.exec(x.pid); if(r){ (used[r[2]] = used[r[2]] || new Set()).add(+r[1]); } });
  const next = {};
  items.filter(x=>!pidFinal(x)).sort((a, b)=>pidDate(a) < pidDate(b) ? -1 : pidDate(a) > pidDate(b) ? 1 : (a.created || 0) - (b.created || 0)).forEach(x=>{
    const y = pidYear(x), u = used[y] = used[y] || new Set(); let n = next[y] || 1; while(u.has(n)) n++; next[y] = n + 1; u.add(n); m[x.id] = pidFmt(n, y);
  });
  _pm = {items, n: items.length, m}; return m;
}
function pidOf(it){ if(!it) return ""; return pidFinal(it) ? it.pid : (pidMap()[it.id] || it.pid || ""); }
let pidTried = false;
setInterval(()=>{ try{ pidBackfill(); }catch(e){} }, 4000);
/* one-time: old purchases get their final ID, in 601 date order, so the saved numbers match what is shown */
async function pidBackfill(){
  if(pidTried || !isAdmin || !col || !db) return;
  _pm.items = null;
  const need = items.filter(x=>!pidFinal(x)); if(!need.length) return;
  pidTried = true;
  try{
    const upd = need.map(it=>[it.id, pidOf(it)]).filter(u=>u[1]);
    for(let i = 0; i < upd.length; i += 400){ const b = db.batch(); upd.slice(i, i + 400).forEach(([id, pid])=>b.update(col.doc(id), {pid, pidV: 2})); await b.commit(); }
  }catch(e){}
}
function cleanItem(it){ if(it && it.budgetYear != null && !/^\d{4}$/.test(String(it.budgetYear))) delete it.budgetYear; return it; }
function cleanImported(it){ cleanItem(it); if(it && it.id != null && !/^[\w.-]{1,64}$/.test(String(it.id))) delete it.id; return it; }
function catOf(it){ return it?.category || "Sekolah"; }
function headsFor(y, c){ return (BUDGETS[y] && BUDGETS[y][c]) || []; }
function yearsList(extra){ const s = new Set([...Object.keys(BUDGETS), curYear(), ...items.map(yearOf), ...(extra||[])].filter(Boolean)); return [...s].sort(); }
function canBudget(){ return col ? isAdmin : canEdit; }
function buildYearSelect(y){
  const sel = $("#budgetYear"); const ys = yearsList([y]);
  sel.innerHTML = ys.map(v=>`<option value="${esc(v)}">${esc(v)}</option>`).join("");
  sel.value = y;
}
function buildBudgetSelect(cur){
  const sel = $("#budgetHead"), f = $("#frm");
  const y = f.budgetYear?.value || curYear(), c = f.category?.value || "Sekolah";
  const heads = headsFor(y, c);
  const opts = heads.map(b=>b.t);
  let html = `<option value="">${heads.length ? "– Pilih tajuk perbelanjaan –" : `– Tiada bajet ${esc(CAT_LABEL[c]||c)} ${esc(y)} –`}</option>` + heads.map(b=>`<option value="${esc(b.t)}">${esc(b.t)} — Anggaran B$${(Number(b.amt)||0).toLocaleString("en-GB")}</option>`).join("");
  if(cur && !opts.includes(cur)) html += `<option value="${esc(cur)}">${esc(cur)} (tiada dalam bajet ${esc(y)})</option>`;
  sel.innerHTML = html;
  sel.value = cur || "";
}
function loadBudgets(b){ const cb = cleanBudgets(b); if(Object.keys(cb).length){ BUDGETS = cb; try{ localStorage.setItem(BUD_LS, JSON.stringify(cb)); }catch(e){} } }
async function saveBudgets(){
  try{ localStorage.setItem(BUD_LS, JSON.stringify(BUDGETS)); }catch(e){}
  if(db && col){ await db.collection("settings").doc("budgets").set({years: BUDGETS, updated: Date.now()}); }
}
/* Budget editor */
let bdDraft = null, bdYearSel = null, bdCat = "Sekolah";
function openBudgets(){
  bdDraft = JSON.parse(JSON.stringify(BUDGETS));
  bdYearSel = bYear || curYear(); if(!bdDraft[bdYearSel]) bdDraft[bdYearSel] = {Sekolah:[], Office:[]};
  bdCat = $("#fCat").value || "Sekolah";
  renderBudEditor(); $("#budDlg").showModal();
}
function readBudRows(){
  if(!bdDraft || !bdDraft[bdYearSel]) return;
  bdDraft[bdYearSel][bdCat] = [...document.querySelectorAll("#bdRows .bud-row")].map(r=>({t: r.querySelector("[data-b=t]").value.trim(), amt: Number(r.querySelector("[data-b=amt]").value)||0})).filter(x=>x.t);
}
function budRowHTML(b){ return `<div class="bud-row"><input data-b="t" placeholder="cth. 3F - Peralatan ICT (Pejabat)" value="${esc(b.t||"")}"><input data-b="amt" type="number" min="0" step="0.01" placeholder="0.00" value="${b.amt!=null && b.amt!=="" ? esc(b.amt) : ""}"><button type="button" class="mini x" data-bdrm aria-label="Buang">✕</button></div>`; }
function updBudTotal(){ const t = [...document.querySelectorAll("#bdRows [data-b=amt]")].reduce((a,i)=>a+(Number(i.value)||0),0); $("#bdTotal").textContent = `Jumlah bajet ${CAT_LABEL[bdCat]} ${bdYearSel}: ${money(t)}`; }
function renderBudEditor(){
  const ys = [...new Set([...Object.keys(bdDraft), bdYearSel])].sort();
  $("#bdYear").innerHTML = ys.map(y=>`<option value="${esc(y)}">${esc(y)}</option>`).join(""); $("#bdYear").value = bdYearSel;
  document.querySelectorAll("#bdCats [data-bc]").forEach(b=>b.setAttribute("aria-selected", String(b.dataset.bc===bdCat)));
  const rows = (bdDraft[bdYearSel]?.[bdCat]) || [];
  $("#bdRows").innerHTML = (rows.length ? rows : [{}]).map(budRowHTML).join("");
  $("#bdRows").oninput = updBudTotal;
  $("#bdRows").onclick = e=>{ const x = e.target.closest("[data-bdrm]"); if(!x) return; const r = x.closest(".bud-row"); if($("#bdRows").children.length>1) r.remove(); else r.querySelectorAll("input").forEach(i=>i.value=""); updBudTotal(); };
  updBudTotal();
}
$("#bdYear").onchange = ()=>{ readBudRows(); bdYearSel = $("#bdYear").value; renderBudEditor(); };
document.querySelectorAll("#bdCats [data-bc]").forEach(b=>b.onclick=()=>{ readBudRows(); bdCat = b.dataset.bc; renderBudEditor(); });
$("#bdAdd").onclick = ()=>{ $("#bdRows").insertAdjacentHTML("beforeend", budRowHTML({})); $("#bdRows").lastElementChild.querySelector("input").focus(); };
$("#bdNewYear").onclick = ()=>{
  readBudRows();
  const ys = Object.keys(bdDraft).sort(), last = ys[ys.length-1] || curYear();
  const next = String(Math.max(Number(last)+1, Number(curYear())));
  if(!bdDraft[next]) bdDraft[next] = JSON.parse(JSON.stringify(bdDraft[last] || {Sekolah:[], Office:[]}));
  bdYearSel = next; renderBudEditor();
  toast(`Tahun ${next} ditambah dengan tajuk dan jumlah ${last}. Kemas kini jumlah baharu, kemudian simpan.`, 6000);
};
$("#budClose").onclick = ()=>$("#budDlg").close();
$("#bdSave").onclick = async ()=>{
  readBudRows();
  const old = JSON.stringify(BUDGETS); BUDGETS = bdDraft;
  try{ await saveBudgets(); audit("Updated budget", "", `Bajet ${bdYearSel}`); toast("Bajet disimpan."); $("#budDlg").close(); bYear = bdYearSel; render(); }
  catch(e){ BUDGETS = JSON.parse(old); toast("Bajet tidak dapat disimpan. Cuba lagi."); }
};
function fillDialog(it){
  const f = $("#frm");
  buildBudgetSelect(it.budgetHead || "");
  GENERAL.forEach(n=>{ if(f[n]) f[n].value = it[n] ?? ""; });
  buildYearSelect(it.budgetYear || (it.id ? yearOf(it) : curYear())); buildBudgetSelect(it.budgetHead || "");
  if(it.method === "Sewaan" && it.budgetHead && !headsFor(f.budgetYear.value || curYear(), f.category.value || "Sekolah").some(h=>h.t === it.budgetHead)){ const rh = rentalHeadFor(f.budgetYear.value || curYear()); if(rh) buildBudgetSelect(rh.t); }
  if(it.method === "Toner" && it.budgetHead && !headsFor(f.budgetYear.value || curYear(), f.category.value || "Sekolah").some(h=>h.t === it.budgetHead)){ const th = tonerHeadFor(f.budgetYear.value || curYear()); if(th) buildBudgetSelect(th.h.t); }
  draftFiles = {};
  draftExtra = {};
  [...STAGES, ...MINIT, ...BOXES].forEach(s=>draftExtra[s.k] = {...(it.stages?.[s.k]||{})}); draftExtra.vo601 = {...(it.stages?.vo601||{})}; draftExtra.tb601 = {...(it.stages?.tb601||{})};
  [...STAGES, ...MINIT, ...BOXES].forEach(s=>draftFiles[s.k] = (it.stages?.[s.k]?.files||[]).slice());
  Object.keys(it.stages||{}).filter(k=>/^(do|inv)\d+$/.test(k)).forEach(k=>{ draftFiles[k] = (it.stages[k].files||[]).slice(); draftExtra[k] = {...it.stages[k]}; });
  draftFiles.req601 = (it.stages?.req601?.files||[]).slice(); draftFiles.cancelMinit = (it.stages?.cancelMinit?.files||[]).slice(); draftExtra.cancelMinit = {...(it.stages?.cancelMinit||{})};
  rentalLoad(it); stagesBackup = JSON.parse(JSON.stringify(it.stages||{}));
  draftLink = {tenderId: it.tenderId || "", tenderTitle: it.tenderTitle || "", tenderVendors: it.tenderVendors || []}; tonerDraft = {...(it.toner || {})}; draftKind = it.method === "Sewaan" && it.tenderFirst ? (it.leaseKind === undefined ? "new" : it.leaseKind) : ""; draftNext = it.next || (it.method === "Sewaan" && !it.tenderFirst ? "Sewaan" : ""); draftBill = it.method === "Sewaan" && it.rental && it.rental.bill ? it.rental.bill : ""; draftTelco = draftBill || it.telco || "";
  syncPicks(); try{ telcoSync(); }catch(e){}
  $("#itemRows").innerHTML = (it.lines?.length?it.lines:[{}]).map(itemRowHTML).join("");
  wireItems(); updTotal();
  $("#steps").innerHTML = stepsHTML(it);
  wireSteps();
  updDocProg(it);
  updDocBtns();
}

/* ---------- Auto-fill from documents ---------- */
let sampleFn = null, busy = false;
const LIBS = {
  pdfw: "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js",
  pdf: "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js",
  mammoth: "https://cdn.jsdelivr.net/npm/mammoth@1.6.0/mammoth.browser.min.js"
};
const loaded = {};
function loadScript(src){
  return loaded[src] ||= new Promise((res,rej)=>{ const sc=document.createElement("script"); sc.src=src; if(typeof sriApply === "function") sriApply(sc, src); sc.onload=res; sc.onerror=()=>{ delete loaded[src]; rej({code:"lib"}); }; document.head.appendChild(sc); });
}
async function pdfLib(){
  await loadScript(LIBS.pdfw); await loadScript(LIBS.pdf);
  window.pdfjsLib.GlobalWorkerOptions.workerSrc = LIBS.pdfw;
  return window.pdfjsLib;
}
async function readPdf(file, maxImgs){
  const lib = await pdfLib();
  const doc = await lib.getDocument({isEvalSupported: false, data:new Uint8Array(await file.arrayBuffer())}).promise;
  let text = ""; const imgs = [];
  const n = Math.min(doc.numPages, 4);
  for(let p=1;p<=n;p++){
    const page = await doc.getPage(p);
    const tc = await page.getTextContent();
    text += tc.items.map(i=>i.str).join(" ") + "\n";
    if(imgs.length < maxImgs){
      const vp0 = page.getViewport({scale:1});
      const vp = page.getViewport({scale:Math.min(2.5, 1500/vp0.width)});
      const c = document.createElement("canvas"); c.width = Math.round(vp.width); c.height = Math.round(vp.height);
      const ctx = c.getContext("2d"); ctx.fillStyle="#fff"; ctx.fillRect(0,0,c.width,c.height);
      await page.render({canvasContext:ctx, viewport:vp}).promise;
      const b = await new Promise(r=>c.toBlob(r,"image/jpeg",0.85)); if(b) imgs.push(b);
    }
  }
  return {text, imgs};
}
async function readDocx(file){
  await loadScript(LIBS.mammoth);
  const r = await window.mammoth.extractRawText({arrayBuffer: await file.arrayBuffer()});
  return {text:r.value||"", imgs:[]};
}

const PROMPT = `You read purchasing documents from Yayasan Sultan Haji Hassanal Bolkiah (YSHHB), Brunei. Identify which document this is and extract its details.

Document types (docType):
- "601": BORANG 601, Permohonan bagi pembelian / penyediaan kerja
- "602": BORANG 602, pembelian atau penyediaan kerja secara terus, with a summary of supplier quotations
- "quotation": a supplier's quotation
- "t607": letter "Memohon penyediaan Borang Pesanan" (form T-607)
- "indent": BORANG PESANAN (purchase order), number like YSHHB-PO-S-002679
- "do": a supplier's delivery order
- "invoice": a supplier's invoice or tax invoice / bill
- "other": anything else

Reply with only one JSON object in this shape:
{"docType":"","general":{"fileNo":"","title":"","requester":"","position":"","division":"","forWho":"","budgetHead":"","approvedBudget":"","method":"","supplier":"","supplierCert":"","notes":""},"lines":[{"desc":"","qty":"","unitPrice":"","use":"","serials":""}],"stage":{}}

"stage" holds only the keys for this docType:
- 601: ref, date, amount (estimated total), approvedBy, approvedDate
- 602: date, quoteNo, quoteDate, quoteValid, quoteValidity (Tempoh Sah Laku Sebutharga as written, e.g. "2 Minggu"), amount (harga disokong), deliveryTerm, approvedBy, approvedDate
- quotation: quoteNo, quoteDate, quoteValid, quoteValidity (validity period as written, in Malay, e.g. "2 Minggu" for two weeks), amount (total), deliveryTerm
- t607: ref (Rujukan), date, docs (array; only items ticked, chosen from: "Original 601","Original 602","Bantuan approval" (kebenaran bagi pemberian bantuan / sumbangan),"Original quotation","Acceptance letter" (Surat kebenaran bagi Penerimaan Tawaran),"Award letter","Contract","Supporting documents")
- indent: ref (PO number), date, amount (Jumlah Tuntutan), hodDate (date signed by Ketua Bahagian), pdDate (date signed by Penolong Pengarah Urusan, or Pengarah Urusan), remarks (copy exactly the text after "Remarks:" on the PO, e.g. "S26/221 dated 22/06/2026"; nothing else)
- do: company (supplier company name on the DO), ref (the D/O number exactly as printed, including any prefix, e.g. "AES-DO-213124"), date (the DO date), receivedBy (name of the person who received / signed for the goods, e.g. "ZULFA"; "" if not written), warranty (warranty period written in Malay as a number and unit: "1 Minggu", "2 Minggu", "1 Bulan", "3 Bulan", "6 Bulan", "1 Tahun", "2 Tahun", "3 Tahun" etc.; "" if none)
- invoice: company (supplier company name on the invoice), ref (the invoice number exactly as printed, including any prefix, e.g. "AES-INV-213124"), date (the invoice date), amount (the grand total payable, number only)

Rules:
- Write every date as YYYY-MM-DD. Documents use day/month/year, so 06/10/2026 is 2026-10-06 and 1/10/26 is 2026-10-01.
- Write amounts and prices as plain numbers, without B$, $ or commas.
- Use "" for anything that is not on the document. Never guess. Read handwritten dates only when they are clearly legible.
- method is one of "Terus kepada Pembekal", "Sebutharga", "Tender", or "".
- lines: one entry per item with its exact model name in desc. serials lists serial numbers one per line (\n). use is where or by whom the item will be used.
- title is a short Malay title such as "Pembelian 6 Type C Dongle". fileNo is the running number at the start of the file name, if any.
- notes is the justification in at most two sentences.
- general.supplier is the supplier company name; supplierCert is the No Sijil Pembekal such as YSHHB/SP/260017.
- requester/position/division are the YSHHB staff who applied (Pemohon), not the supplier.`;

async function extractDoc(file){
  const name = file.name.toLowerCase();
  const lim = await sampleFn.limits().catch(()=>null);
  const maxImgs = lim?.images?.maxCount || 0;
  let src;
  if(name.endsWith(".pdf")) src = await readPdf(file, maxImgs);
  else if(name.endsWith(".docx")) src = await readDocx(file);
  else if(/\.(jpe?g|png|webp)$/.test(name)) src = {text:"", imgs: maxImgs ? [file] : []};
  else throw {code:"type"};
  const imgs = src.imgs.slice(0, maxImgs);
  if(!imgs.length && !src.text.trim()) throw {code:"empty"};
  const input = PROMPT + `\n\nFile name: ${file.name}\n\nText taken from the file (may be empty or jumbled for scans):\n"""\n${src.text.slice(0,60000)}\n"""` + (imgs.length ? `\n\nThe attached image${imgs.length>1?"s are the pages":" is the page"} of this document. Trust the image over the text when they differ.` : "");
  return await sampleFn.json(input, imgs.length ? {images: imgs} : {});
}

const STAGE_OF = {"601":"s601","602":"s602","quotation":"s602","t607":"t607","indent":"indent","do":"do","invoice":"inv"};
const DOC_NAME = {"601":"Borang 601","602":"Borang 602","quotation":"sebutharga","t607":"T-607","indent":"Borang Pesanan (Indent)","do":"nota penghantaran (DO)","invoice":"invois"};
const MODEL_RE = /\b[A-Z]{1,6}-?\d{3,}[A-Z0-9]*\b/g;
const models = v => String(v||"").toUpperCase().match(MODEL_RE) || [];
const blank = v => v==null || (Array.isArray(v) ? !v.length : String(v).trim()==="");
const isDate = v => /^\d{4}-\d{2}-\d{2}$/.test(v);
const num = v => String(v??"").replace(/[^\d.]/g,"");

function mergeInto(d, r){
  let n = 0;
  const g = r.general || {};
  GENERAL.forEach(k=>{
    let v = g[k]==null ? "" : String(g[k]).trim();
    if(k==="approvedBudget") v = num(v);
    if(!blank(v) && blank(d[k])){ d[k]=v; n++; }
  });
  const newLines = (Array.isArray(r.lines)?r.lines:[]).map(l=>({
    desc:String(l.desc??"").trim(), qty:num(l.qty), unitPrice:num(l.unitPrice), use:String(l.use??"").trim(), serials:String(l.serials??"").trim()
  })).filter(l=>l.desc);
  if(newLines.length){
    const cur = (d.lines||[]).filter(l=>l.desc||l.qty||l.unitPrice);
    const curHas = cur.some(l=>models(l.desc).length), newHas = newLines.some(l=>models(l.desc).length);
    if(!cur.length || (!curHas && newHas)){ d.lines = newLines; n += newLines.length; }
    else {
      newLines.forEach(nl=>{
        const nm = models(nl.desc);
        const m = cur.find(l=>nm.length && models(l.desc).some(x=>nm.includes(x))) || cur.find(l=>l.desc.toLowerCase()===nl.desc.toLowerCase());
        if(m){ ["qty","unitPrice","use","serials"].forEach(k=>{ if(blank(m[k]) && !blank(nl[k])){ m[k]=nl[k]; n++; } }); }
        else if(curHas && newHas){ cur.push(nl); n++; }
      });
      d.lines = cur;
    }
  }
  const sk = STAGE_OF[r.docType];
  if(sk){
    const st = d.stages[sk] ||= {};
    const s = r.stage || {};
    STAGES.find(x=>x.k===sk).fields.forEach(f=>{
      let v = s[f.k];
      if(f.type==="checks"){ v = Array.isArray(v) ? v.filter(o=>f.options.includes(o)) : []; }
      else { v = v==null ? "" : String(v).trim(); if(f.type==="date" && !isDate(v)) v = ""; if(f.type==="number") v = num(v); }
      if(!blank(v) && (blank(st[f.k]) || (f.k==="date" && st.dateAuto))){ st[f.k]=v; n++; if(f.k==="date"){ delete st.dateAuto; if(draftExtra[sk]) delete draftExtra[sk].dateAuto; } }
    });
    if(r.docType!=="quotation" && !st.done){ st.done = true; n++; }
  }
  return n;
}

function errText(e){
  switch(e?.code){
    case "type": return "gunakan fail PDF, Word (.docx), JPG atau PNG.";
    case "empty": return "tiada teks yang boleh dibaca. Cuba imbasan yang lebih jelas, atau gambar dalam JPG atau PNG.";
    case "lib": return "pembaca PDF atau Word tidak dapat dimuatkan. Semak sambungan internet anda dan cuba lagi.";
    case "not_granted": return "kebenaran untuk Claude membaca fail telah ditolak. Muat semula halaman dan benarkan.";
    case "rate_limited": return "terlalu banyak fail sekali gus. Tunggu seminit, kemudian muat naik fail ini semula.";
    case "invalid_json": return "butiran tidak dapat dibaca. Muat naik semula, atau isi langkah ini secara manual.";
    case "images_unavailable": case "image_rejected": return "imej halaman tidak dapat dihantar. Cuba PDF atau imej yang lebih kecil.";
    default: return "fail ini tidak dapat dibaca. Muat naik semula, atau isi langkah ini secara manual.";
  }
}

async function autoFill(files){
  if(!files.length || busy || !sampleFn) return;
  busy = true; $("#btnSave").disabled = true;
  const log = $("#autoLog");
  for(const file of files){
    const li = document.createElement("li"); li.className="work"; li.textContent = `Membaca ${file.name}… ini boleh mengambil masa sehingga seminit.`; log.appendChild(li);
    try{
      let r; if(sampleFn && !sampleFn.local){ try{ r = await extractDoc(file); }catch(e){ if(!window.localExtractDoc) throw e; r = await window.localExtractDoc(file); } } else r = window.localExtractDoc ? await window.localExtractDoc(file) : await extractDoc(file);
      if(!r || !STAGE_OF[r.docType]){ li.className="warn"; li.textContent = `${file.name}: tidak dikenal pasti sebagai dokumen pembelian, jadi tiada maklumat diisi.`; continue; }
      const d = draftFromForm();
      const n = mergeInto(d, r);
      const sk = STAGE_OF[r.docType];
      let att = "";
      const ak = r.docType === "quotation" ? "s601" : (sk === "s601" ? null : sk);
      if(assets && ak && ATTACH_STEPS.includes(ak) && /\.(pdf|jpe?g|png|webp|docx?|xlsx?)$/i.test(file.name)){
        const list = (d.stages[ak] ||= {}).files ||= [];
        if(!list.some(f=>f.name===file.name)){
          try{ const rec = await storeFile(file); list.push(rec); if(!OFFICE_RX.test(file.name)) odSync(rec, file, ak, d.title); att = ` dan dilampirkan pada ${STAGES.find(x=>x.k===ak).code}`; }
          catch(e){ att = ", tetapi fail tidak dapat dilampirkan"; }
        }
      } else if(/\.docx$/i.test(file.name)) att = ". Fail Word tidak dilampirkan; simpan sebagai PDF untuk menyimpan salinan";
      fillDialog(d);
      li.className = "ok";
      li.textContent = `${file.name}: dibaca sebagai ${DOC_NAME[r.docType]}, ${n} maklumat diisi${att}.` + (r.ocr ? (r.ocr.conf < 80 ? ` Amaran: teks dibaca daripada imej dengan keyakinan ${r.ocr.conf}%, semak semua maklumat dengan teliti.` : ` Teks dibaca daripada imej (keyakinan ${r.ocr.conf}%), semak maklumat.`) : "");
    }catch(e){ li.className="warn"; li.textContent = `${file.name}: ${errText(e)}`; }
  }
  busy = false; $("#btnSave").disabled = false;
  if(isComplete(draftFromForm())) toast("Semua dokumen dimuat naik dan setiap langkah selesai. Simpan untuk menandakan pembelian ini selesai.", 6000);
  else toast("Semak maklumat yang diisi, kemudian simpan pembelian.");
}

async function save(opts){
  opts = (opts && opts.request === true) ? opts : {};
  const f = $("#frm");
  if(!f.title.value.trim()){ f.title.focus(); toast("Masukkan tajuk pembelian dahulu."); return; }
  const d = draftFromForm();
  let broken = false;
  STAGES.forEach((s,i)=>{ if(d.stages[s.k].done && i>0 && !d.stages[STAGES[i-1].k].done) broken = true; });
  if(broken){ toast("Lengkapkan langkah mengikut urutan: 601, 602, T-607, Indent, Delivery Order, Invois."); return; }
  const id = editingId || ("p"+Date.now().toString(36)+Math.random().toString(36).slice(2,6));
  const old = items.find(x=>x.id===id);
  const sp = saPrepareSave(old, d, opts); if(!sp.ok){ toast(sp.msg, 9000); if(sp.focus) saFocus(sp.focus); return; }
  if(d.stages.s601?.done && !isAuto601(d) && !(old && old.stages?.s601?.done) && !apprOKFor(old, d)){ toast(old?.approval601?.status === "approved" ? "Butiran 601 diubah selepas kelulusan. Hantar semula untuk kelulusan Bos." : "Borang 601 perlu diluluskan oleh Bos sebelum ditandakan selesai."); return; }
  let createdBy = old?.createdBy || "", createdByEmail = old?.createdByEmail || "";
  if(!old){ createdBy = matchCreator(personName(me)); createdByEmail = (me && (me.email || me.id)) || ""; }
  { const f2 = $("#frm"); if(isAdmin && f2.createdByName && !$("#byRow").hidden){ const v = f2.createdByName.value.trim(); if(v !== createdBy){ createdBy = v; createdByEmail = ""; } } }
  const rec = {...d, id, updated:Date.now(), created: old?.created || Date.now(), pid: old ? pidOf(old) : pidNext(pidYear(d), items.map(x=>({pid: pidOf(x)}))), pidV: 2, ...(old?.approval601 ? {approval601: old.approval601} : {}), ...(sp.sa ? {sa: sp.sa} : {}), ...(createdBy ? {createdBy, createdByEmail} : {})};
  try{
    if(col){ await col.doc(id).set(rec); }
    else { const i=items.findIndex(x=>x.id===id); if(i>=0) items[i]=rec; else items.push(rec); persistLocal(); render(); }
    $("#dlg").close();
    if(col) logSave(old, rec);
    if(isComplete(rec) && !(old && isComplete(old))){ celebrate(rec); if(typeof notifyComplete === "function") notifyComplete(rec); }
    else { const w = mnSaveWarn(rec); toast((editingId?"Pembelian disimpan.":"Pembelian ditambah.") + (w ? " " + w : ""), w ? 8000 : undefined); }
    if(!old && typeof notifyNew === "function") notifyNew(rec);
    saAfterSave(rec, old, sp);
  }catch(e){
    if(e && e.code==="invalid_argument"){ canEdit=false; applyMode(); toast("Anda hanya mempunyai akses lihat. Perubahan tidak disimpan."); }
    else toast("Tidak dapat menyimpan. Semak sambungan anda dan cuba lagi.");
  }
}

function resetDel(){ const b = $("#btnDel"); delete b.dataset.armed; b.textContent = "Padam pembelian"; b.classList.remove("armed"); }
async function del(){
  if(!editingId) return;
  const b = $("#btnDel");
  if(!b.dataset.armed){
    b.dataset.armed = "1"; b.textContent = "Klik sekali lagi untuk padam"; b.classList.add("armed");
    toast("Klik “Klik sekali lagi untuk padam” untuk mengesahkan. Pembelian akan disimpan dalam Tong Kitar Semula selama 30 hari.", 4000);
    clearTimeout(del._t); del._t = setTimeout(resetDel, 5000);
    return;
  }
  resetDel();
  const goneName = nameOf(items.find(x=>x.id===editingId) || {});
  try{
    if(col){
      const rec = items.find(x=>x.id===editingId);
      if(trashCol && rec) await trashCol.doc(editingId).set({deletedAt: Date.now(), deletedBy: (me && me.id) || "", deletedByName: (me && me.name) || "", name: goneName, data: rec});   // kept in the recycle bin for 30 days
      await col.doc(editingId).delete(); audit("Deleted purchase", goneName, "");
    }
    else { items = items.filter(x=>x.id!==editingId); persistLocal(); render(); }
    $("#dlg").close(); toast("Pembelian dipadam.");
  }catch(e){ toast("Tidak dapat memadam. Cuba lagi."); }
}

/* ---------- Notifications ---------- */
const SEEN_KEY = "asset-purchase-tracker-seen";
const DOC_STEPS = ["indent","do","inv"];
const ATTACH_STEPS = ["s601","req601","refTender","cancelMinit","rTender","rAward","rAccept","rT601","rT602","rT607","rTInd","rTDO","r601","r602","rIndent","rDO","rInv","indent","do","inv","minitP","minitS","tenderDoc","advert","tenderClose","tenderEval","awardLetter","acceptLetter"];
const DOC_STAGES = () => STAGES.filter(s=>DOC_STEPS.includes(s.k));
function docCount(it){ return DOC_STAGES().filter(s=>(it.stages?.[s.k]?.files||[]).length).length; }
function allDocs(it){ return it && (it.method === "Sewaan" || isHolderM(it)) ? true : docCount(it)===DOC_STEPS.length; }
function isComplete(it){ if(isHolderM(it)) return isLive(it) && minitOk(it); if(it && it.method === "Sewaan") return isLive(it) && !!(it.rental && it.rental.done); return isLive(it) && stageIndex(it)===STAGES.length && allDocs(it) && minitOk(it) && partsOk(it); }
function nameOf(it){ return it.title||"Untitled"; }
function loadSeen(){ try{ return new Set(JSON.parse(localStorage.getItem(SEEN_KEY)||"[]")); }catch(e){ return new Set(); } }
function saveSeen(s){ try{ localStorage.setItem(SEEN_KEY, JSON.stringify([...s].slice(-500))); }catch(e){} }
let seen = loadSeen();

function buildNotes(){
  const out = [];
  items.forEach(it=>{
    const nm = nameOf(it), cur = stageIndex(it), st = it.stages || {};
    if(cancelIdx(it)>=0) return;
    if(isComplete(it)){
      out.push({id:`${it.id}:complete`, kind:"ok", item:it.id, title:"Pembelian selesai", text:`${nm}: semua 6 langkah selesai dan dokumen Indent, Delivery Order dan Invois telah dimuat naik.`});
      return;
    }
    if(needsTender(it) && st.awardLetter?.done && !st.acceptLetter?.done) out.push({id:`${it.id}:acceptLetter`, step:"acceptLetter", kind:"warn", item:it.id, title:"Surat Penerimaan daripada Pembekal belum diterima", text:`${nm}: tunggu surat penerimaan daripada syarikat berjaya sebelum Borang 601.`});
    if(needsTender(it) && st.tenderDoc?.done && !st.advert?.done) out.push({id:`${it.id}:advert`, step:"advert", kind:"warn", item:it.id, title: st.advert?.closed ? "Jemputan e-mel belum selesai" : "Iklan belum selesai", text: st.advert?.closed ? `${nm}: hantar jemputan tender tertutup melalui e-mel sebelum Surat Setuju Terima dan Penolakan.` : `${nm}: iklankan tawaran / sebutharga sebelum Surat Setuju Terima dan Penolakan.`});
    if(needsTender(it) && !st.tenderClose?.done){
      const iss = st.tenderDoc?.date || "", cl = closeDateOf(it);
      const dl = d=>daysBetween(today(), d);
      const li = iss ? dl(iss) : null, lc = cl ? dl(cl) : null;
      const span = cl ? `, ditutup ${fmtDate(cl)}` : "", was = iss ? `, dibuka ${fmtDate(iss)}` : "";
      const T = {cat:"tender", item:it.id};
      if(!cl){
        if(st.tenderDoc?.done) out.push({...T, id:`${it.id}:tenderClose:nodate`, step:"tenderDoc", kind:"warn", pri:50, title:"Tarikh tutup tender belum dimasukkan", text:`${nm}: masukkan tarikh tutup supaya peringatan boleh dihantar.`});
      } else if(lc<0){
        out.push({...T, id:`${it.id}:tOver:${cl}`, step:"tenderClose", kind:"warn urgent", pri:-1, title:"Tarikh tutup tender telah lepas", text:`${nm}: ditutup pada ${fmtDate(cl)}. Tandakan Tarikh Tutup Tender selesai.`});
      } else if(lc<=3){
        out.push({...T, id:`${it.id}:tClose:${cl}:${lc}`, step:"tenderClose", kind: lc<=1 ? "warn urgent" : "warn", pri:lc,
          title: lc===0 ? "Tender ditutup hari ini" : "Tender akan ditutup",
          text: lc===0 ? `${nm}: tender ditutup hari ini (${fmtDate(cl)})${was}.` : `${nm}: ditutup dalam ${lc} hari (${fmtDate(cl)})${was}.`});
      }
      if(iss && li>=0 && li<=3){
        out.push({...T, id:`${it.id}:tOpen:${iss}:${li}`, step:"tenderDoc", kind:"warn", pri:li,
          title: li===0 ? "Tender dibuka hari ini" : "Tender akan dibuka",
          text: li===0 ? `${nm}: tender dibuka hari ini (${fmtDate(iss)})${span}.` : `${nm}: dibuka dalam ${li} hari (${fmtDate(iss)})${span}.`});
      }
      if(iss && cl && lc>3){
        if(li>3) out.push({...T, id:`${it.id}:tStatus:${iss}:${cl}:s`, step:"tenderDoc", kind:"info", pri:li, title:"Tender dijadualkan", text:`${nm}: akan dibuka ${fmtDate(iss)} (dalam ${li} hari)${span}.`});
        else if(li<0) out.push({...T, id:`${it.id}:tStatus:${iss}:${cl}:r`, step:"tenderClose", kind:"info", pri:lc, title:"Tender sedang berjalan", text:`${nm}: dikeluarkan ${fmtDate(iss)}, ditutup ${fmtDate(cl)} (${lc} hari lagi).`});
      }
    }
    if(needsTender(it) && st.tenderClose?.done && !st.tenderEval?.done) out.push({id:`${it.id}:tenderEval`, step:"tenderEval", kind:"warn", item:it.id, title:"Penilaian Tender belum selesai", text:`${nm}: nilai tawaran yang diterima sebelum Surat Setuju Terima dan Penolakan.`});
    if(needsTender(it) && st.tenderEval?.done && !st.minitS?.done) out.push({id:`${it.id}:minitS2`, cat:"minit", step:"minitS", kind:"warn", item:it.id, title:"Minit Sokongan belum selesai", text:`${nm}: sediakan Minit Sokongan sebelum Surat Setuju Terima dan Penolakan.`});
    if(needsTender(it) && st.minitS?.done && !st.awardLetter?.done) out.push({id:`${it.id}:awardLetter`, step:"awardLetter", kind:"warn", item:it.id, title:"Surat Setuju Terima dan Penolakan belum selesai", text:`${nm}: hantar surat setuju terima dan surat penolakan sebelum Borang 601.`});
    if(needsTender(it) && !st.tenderDoc?.done){
      const td = st.tenderDoc || {}, left = td.closeDate ? daysBetween(today(), td.closeDate) : null;
      out.push({id:`${it.id}:tenderDoc`, cat:"tender", pri:60, step:"tenderDoc", kind:"warn", item:it.id, title:"Dokumen Tender belum selesai", text: left!==null && left>=0 && left<=3 ? `${nm}: tender ditutup pada ${fmtDate(td.closeDate)}.` : `${nm}: lengkapkan Dokumen Tender sebelum Borang 601.`});
    }
    if(needsMinit(it)){
      const how = METHOD_LABEL[it.method], mp = st.minitP || {}, ms = st.minitS || {};
      if(!mp.done) out.push({id:`${it.id}:minitP`, cat:"minit", step:"minitP", kind:"warn", item:it.id, title:"Minit Permohonan kepada PPU belum selesai", text:`${nm} (${how}): sediakan dan hantar Minit Permohonan kepada PPU.`});
    }
    const missing = DOC_STAGES().filter(s=>st[s.k]?.done && !(st[s.k].files||[]).length).map(s=>s.code);
    if(missing.length) out.push({id:`${it.id}:missing:${missing.join(",")}`, kind:"warn", item:it.id, title:"Dokumen belum dimuat naik", text:`${nm}: muat naik dokumen ${missing.join(", ")}.`});
    if(cur<STAGES.length){
      const from = lastDate(it,cur);
      if(from){ const d = daysBetween(from,today()); if(d>=14) out.push({id:`${it.id}:wait:${cur}`, kind:"warn", item:it.id, title:`Menunggu di ${STAGES[cur].code}`, text:`${nm}: ${d} hari sejak langkah sebelumnya.`}); }
      const qv = st.s602?.quoteValid;
      if(qv && !st.indent?.done){
        const left = daysBetween(today(),qv);
        if(left<=3) out.push({id:`${it.id}:quote:${qv}`, kind:"warn", item:it.id, title:left<0?"Quotation expired":"Quotation expiring soon", text:`${nm}: quotation ${st.s602.quoteNo||""} ${left<0?"expired on":"is valid until"} ${fmtDate(qv)}, and the Borang Pesanan isn’t done yet.`});
      }
    }
  });
  items.forEach(it=>{ apprNotes(it).forEach(n=>out.push(n)); saNotes(it).forEach(n=>out.push(n)); });
  if(isAdmin) presNotes().forEach(n=>out.push(n));
  if(typeof featNotes === "function") featNotes().forEach(n=>out.push(n));
  return out.sort((a,b)=>((seen.has(a.id)?1:0)-(seen.has(b.id)?1:0)) || ((a.pri??99)-(b.pri??99)));
}
let noteTab = "all";
function renderNotes(){
  const all = buildNotes();
  const unread = all.filter(n=>!seen.has(n.id)).length;
  const b = $("#badge"); b.hidden = !unread; b.textContent = unread;
  { const tb = $("#tbBadge"); if(tb){ tb.hidden = !unread; tb.textContent = unread; } }
  const mn = all.filter(n=>n.cat==="minit"), mnUnread = mn.filter(n=>!seen.has(n.id)).length;
  const tn = all.filter(n=>n.cat==="tender"), tnUnread = tn.filter(n=>!seen.has(n.id)).length;
  const ap = all.filter(n=>n.cat==="approval"), apUnread = ap.filter(n=>!seen.has(n.id)).length; { const na = $("#ntAppr"); if(na){ na.textContent = ap.length; na.classList.toggle("on", apUnread>0); } }
  const lg = all.filter(n=>n.cat==="login"), lgUnread = lg.filter(n=>!seen.has(n.id)).length;
  { const lt2 = $("#ntLoginTab"); if(lt2){ lt2.hidden = !isAdmin; $("#ntLogin").textContent = lg.length; $("#ntLogin").classList.toggle("on", lgUnread>0); } }
  $("#ntTender").textContent = tn.length; $("#ntTender").classList.toggle("on", tnUnread>0);
  $("#ntAll").textContent = all.length; $("#ntAll").classList.toggle("on", unread>0);
  $("#ntMinit").textContent = mn.length; $("#ntMinit").classList.toggle("on", mnUnread>0);
  document.querySelectorAll("#notePanel [data-nt]").forEach(t=>t.setAttribute("aria-selected", String(t.dataset.nt===noteTab)));
  const notes = noteTab==="login" ? lg : noteTab==="approval" ? ap : noteTab==="minit" ? mn : noteTab==="tender" ? tn : all;
  $("#noteList").innerHTML = notes.length
    ? notes.map(n=>`<li class="${n.kind} ${seen.has(n.id)?"":"unread"}"><button type="button" data-item="${esc(n.item)}" data-cat="${esc(n.cat||"")}" data-note="${esc(n.id)}" data-step="${esc(n.step||"")}"><strong>${esc(n.title)}</strong><span>${esc(n.text)}</span></button></li>`).join("")
    : noteTab==="login" ? `<li class="none">${lt("Tiada pengguna lain log masuk dalam 24 jam lepas. Apabila seseorang log masuk, anda akan dimaklumkan di sini beserta tempoh mereka menggunakan sistem.", "No other user has signed in during the last 24 hours. When someone signs in you will be told here, with how long they use the system.")}</li>`
    : noteTab==="approval" ? `<li class="none">Tiada kelulusan tertunggak. Permintaan kelulusan Bos dan keputusannya muncul di sini.</li>`
    : noteTab==="tender" ? `<li class="none">Tiada peringatan tender. Tarikh dikeluarkan dan tarikh tutup tender dipantau di sini, termasuk peringatan 3, 2 dan 1 hari sebelum tender dibuka dan ditutup.</li>`
    : noteTab==="minit"
      ? `<li class="none">Tiada minit yang tertunggak. Pemberitahuan Minit Permohonan kepada PPU muncul di sini untuk pembelian secara Tawaran atau Sebutharga.</li>`
      : `<li class="none">Belum ada pemberitahuan. Pemberitahuan akan muncul apabila pembelian selesai atau memerlukan perhatian.</li>`;
  $("#noteList").querySelectorAll("button").forEach(btn=>btn.onclick=()=>{
    seen.add(btn.dataset.note); saveSeen(seen);
    if(btn.dataset.cat === "login"){ renderNotes(); return; }   // a login notice has no purchase to open
    closePanel(); renderNotes(); openDlg(btn.dataset.item, btn.dataset.step || null);
  });
}
function closePanel(){ $("#notePanel").hidden = true; $("#btnBell").setAttribute("aria-expanded","false"); }
function updDocProg(it){
  const n = docCount(it), miss = DOC_STAGES().filter(s=>!(it.stages?.[s.k]?.files||[]).length).map(s=>s.code);
  const el = $("#docProg");
  el.className = "docprog" + (n===DOC_STEPS.length ? " all" : "");
  el.textContent = n===DOC_STEPS.length
    ? (stageIndex(it)===STAGES.length && partsOk(it) ? "Dokumen Indent, Delivery Order dan Invois telah dimuat naik dan setiap langkah selesai. Pembelian ini selesai." : partsOk(it) ? "Dokumen Indent, Delivery Order dan Invois telah dimuat naik. Tandakan langkah yang tinggal sebagai selesai." : "Dokumen Indent, Delivery Order dan Invois telah dimuat naik. Bahagian DO / Invois tambahan masih memerlukan fail dan tanda Selesai.")
    : `Dokumen dimuat naik: ${n} daripada ${DOC_STEPS.length} (Indent, Delivery Order, Invois). Masih diperlukan: ${miss.join(", ")}.`;
}
function celebrate(it){
  $("#celText").textContent = `${nameOf(it)}: semua 6 langkah selesai dan dokumen Indent, Delivery Order dan Invois telah dimuat naik.`;
  $("#celebrate").hidden = false;
  clearTimeout(celebrate._t); celebrate._t = setTimeout(()=>{ $("#celebrate").hidden = true; }, 9000);
}
