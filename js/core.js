const STAGES = [
  {k:"s601", code:"601", what:"Permohonan pembelian", fields:[
    {k:"date", label:"Tarikh 601", type:"date"}
  ]},
  {k:"s602", code:"602", what:"Pembelian secara terus (≤ B$5,000)", fields:[
    {k:"date", label:"Tarikh 602", type:"date"},
    {k:"quoteNo", label:"No. Sebutharga"},
    {k:"quoteDate", label:"Tarikh Sebutharga", type:"date"},
    {k:"quoteValidity", label:"Tempoh Sah Laku Sebutharga", placeholder:"cth. 2 Minggu", quick:true},
    {k:"amount", label:"Harga sebutharga yang disokong (B$)", type:"number"},
    {k:"deliveryTerm", label:"Tempoh Siap / Pembekalan", placeholder:"cth. Instock"}
  ]},
  {k:"t607", code:"T-607", what:"Memohon penyediaan Borang Pesanan", fields:[
    {k:"ref", label:"Rujukan", placeholder:"cth. YSHHB/TM/024/2026/125", prefix:"YSHHB/TM/"},
    {k:"date", label:"Tarikh", type:"date"},
    {k:"docs", label:"Dokumen yang disertakan", type:"checks", full:true,
      options:["Original 601","Original 602","Bantuan approval","Original quotation","Acceptance letter","Award letter","Contract","Supporting documents"],
      labels:{"Original 601":"Salinan asal Borang 601","Original 602":"Salinan asal Borang 602","Bantuan approval":"Salinan asal kebenaran bantuan / sumbangan","Original quotation":"Salinan asal sebutharga / tawaran","Acceptance letter":"Surat kebenaran Penerimaan Tawaran","Award letter":"Salinan Surat Setuju Terima","Contract":"Salinan Kontrak","Supporting documents":"Dokumen-dokumen sokongan"}}
  ]},
  {k:"indent", code:"Indent", what:"Borang Pesanan (PO)", fields:[
    {k:"ref", label:"No. PO", placeholder:"cth. YSHHB-PO-S-002679", prefix:"YSHHB-PO-", prefixFn: it=>it.category==="Office" ? "YSHHB-PO-M-" : it.category==="Sekolah" ? "YSHHB-PO-S-" : "YSHHB-PO-"},
    {k:"date", label:"Tarikh PO", type:"date"},
    {k:"amount", label:"Jumlah Tuntutan (B$), ikut Harga sebutharga yang disokong", type:"number", mirror:"s602.amount"},
    {k:"hodDate", label:"Ditandatangani Ketua Bahagian", type:"date"},
    {k:"pdDate", label:"Ditandatangani Penolong Pengarah Urusan", type:"date"},
    {k:"remarks", label:"Catatan PO", placeholder:"cth. S26/336 bertarikh 11/09/2026"}
  ]},
  {k:"do", code:"Delivery Order", what:"Nota penghantaran", fields:[
    {k:"company", label:"Nama Syarikat, ikut 602", mirror:"@supplier", full:true},
    {k:"ref", label:"No. Delivery Order", placeholder:"cth. DO-ST105016"},
    {k:"date", label:"Tarikh Delivery Order", type:"date"},
    {k:"receivedBy", label:"Diterima oleh"},
    {k:"warranty", label:"Jaminan", placeholder:"cth. 1 Tahun", quick:["1 Hari","3 Hari","7 Hari","14 Hari","30 Hari","1 Minggu","2 Minggu","1 Bulan","2 Bulan","3 Bulan","6 Bulan","12 Bulan","24 Bulan","36 Bulan","1 Tahun","2 Tahun","3 Tahun"]}
  ]},
  {k:"inv", code:"Invois", what:"Invois dan bayaran", fields:[
    {k:"company", label:"Nama Syarikat, ikut 602", mirror:"@supplier", full:true},
    {k:"ref", label:"No. Invois"},
    {k:"date", label:"Tarikh Invois", type:"date"},
    {k:"amount", label:"Jumlah Invois (B$), ikut Jumlah Tuntutan Indent", type:"number", mirror:"indent.amount"}
  ]}
];
const MS_STEPS = ["s601","s602","t607"];
const AUTO_DATE_STEPS = ["s601","s602","t607"];
/* Minit: only for purchases by Tawaran (Tender) or Sebutharga. Stored in it.stages.minitP / minitS,
   but kept out of STAGES so the 601 → Invois progress line is unchanged. */
const MINIT = [
  {k:"minitP", code:"Minit Permohonan kepada PPU", what:"Minit memohon kelulusan untuk membuat pembelian", fields:[
    {k:"ref", label:"No. Rujukan Minit"},
    {k:"date", label:"Tarikh Minit", type:"date"}
  ]}
];
const MINIT_KEYS = MINIT.map(m=>m.k);
/* Dokumen Tender: shown before 601 for purchases by Tawaran (Tender). Stored in it.stages.tenderDoc. */
const TENDER = {k:"tenderDoc", code:"Dokumen Tender", what:"Dokumen tawaran sebelum Borang 601", fields:[
  {k:"ref", label:"No. Tender", placeholder:"cth. (042) JKT YSHHB/SH/BTM/2026"},
  {k:"tTitle", label:"Tajuk Tender", full:true},
  {k:"date", label:"Tarikh Dikeluarkan / Iklan", type:"date"},
  {k:"closeDate", label:"Tarikh Tutup Tender", type:"date"}
]};
function needsTender(it){ return needsMinit(it); }
TENDER.prefill = it=>{ const d = it.stages?.tenderDoc?.date; return {closeDate: d ? addPeriod(d, "2w") : ""}; };
/* Surat Setuju Terima dan Penolakan: after Dokumen Tender, before 601. Stored in it.stages.awardLetter. */
const AWARD = {k:"awardLetter", code:"Surat Setuju Terima dan Penolakan", what:"Surat setuju terima kepada syarikat berjaya dan surat penolakan kepada syarikat lain", fields:[
  {k:"awardTo", label:"Syarikat Berjaya"},
  {k:"ref", label:"No. Rujukan Surat Setuju Terima"},
  {k:"date", label:"Bulan / Tahun Surat Setuju Terima", type:"month", placeholder:"YYYY-MM"},
  {k:"rejectTo", label:"Syarikat Ditolak", placeholder:"Nama syarikat", type:"list", addLabel:"Tambah syarikat", refLabel:"No. Rujukan Surat Penolakan", full:true},
  {k:"rejectDate", label:"Bulan / Tahun Surat Penolakan", type:"month", placeholder:"YYYY-MM"}
]};
const ACCEPT = {k:"acceptLetter", code:"Surat Penerimaan daripada Pembekal", what:"Surat penerimaan daripada syarikat berjaya", fields:[
  {k:"ref", label:"No. Rujukan Surat Penerimaan"},
  {k:"date", label:"Tarikh Surat Penerimaan", type:"date"},
  {k:"vendor", label:"Nama Syarikat (Pembekal)", full:true},
  {k:"receivedDate", label:"Tarikh Diterima", type:"date"}
]};
const ADVERT = {k:"advert", code:"Iklan", what:"Iklan tawaran / sebutharga kepada syarikat", fields:[
  {k:"date", label:"Tarikh Iklan", type:"date"}
]};
const CLOSING = {k:"tenderClose", code:"Tarikh Tutup Tender", what:"Peringatan tarikh tutup tawaran / sebutharga", fields:[
  {k:"closeDate", label:"Tarikh Tutup", type:"date"},
  {k:"closeTime", label:"Masa Tutup", type:"time"},
  {k:"bids", label:"Bilangan Tawaran Diterima", type:"number"}
],
  prefill: it=>({closeDate: it.stages?.tenderDoc?.closeDate || "", closeTime: it.stages?.tenderClose?.done ? "" : "14:30"}),
  extra: (it, st)=>{
    if(st.done || !st.closeDate) return st.done ? "" : `<p class="tc-left">Masukkan tarikh tutup untuk mendapat peringatan.</p>`;
    const left = daysBetween(today(), st.closeDate);
    return `<p class="tc-left ${left<=3?"soon":""}">${left>0 ? `Tender ditutup dalam ${left} hari (${fmtDate(st.closeDate)}).` : left===0 ? `Tender ditutup hari ini (${fmtDate(st.closeDate)}).` : `Tarikh tutup telah lepas ${-left} hari (${fmtDate(st.closeDate)}).`}</p>`;
  }
};
function closeDateOf(it){ const s = it.stages || {}; return s.tenderClose?.closeDate || s.tenderDoc?.closeDate || ""; }
const EVAL = {k:"tenderEval", code:"Penilaian Tender", what:"Penilaian tawaran / sebutharga yang diterima", fields:[
  {k:"chosen", label:"Syarikat Dicadangkan", full:true},
  {k:"price", label:"Harga Dicadangkan (B$)", type:"number"}
]};
const SOKONG = {k:"minitS", code:"Minit Sokongan / T606", what:"Minit sokongan keputusan penilaian sebelum surat setuju terima", fields:[
  {k:"ref", label:"No. Rujukan Minit"},
  {k:"date", label:"Tarikh Minit", type:"date"}
]};
const REFNO = {k:"refTender", code:"Nombor Rujukan Sebutharga / Tender", what:"No. rujukan sebutharga atau tender", plain:true, optional:true, intro:"Isi nombor rujukan sebutharga / tender.", fields:[
  {k:"ref", label:"No. Rujukan Tender", placeholder:"cth. (042) JKT YSHHB/SH/BTM/2026"},
  {k:"date", label:"Tarikh Rujukan", type:"date"}
]};
const CANCEL = {k:"cancelMinit", code:"Minit Pembatalan", what:"Minit pembatalan pembelian", plain:true, optional:true, intro:"Pembelian ini dibatalkan. Isi minit pembatalan.", fields:[
  {k:"ref", label:"No. Rujukan Minit"},
  {k:"date", label:"Tarikh Minit", type:"date"}
]};
const AWARD_MULTI = {...AWARD, what:"Surat setuju terima kepada syarikat-syarikat berjaya (boleh lebih daripada satu) dan surat penolakan kepada syarikat lain", fields:[
  {k:"awardList", label:"Syarikat Berjaya", placeholder:"Nama syarikat berjaya", type:"list", addLabel:"Tambah syarikat berjaya", refLabel:"No. Rujukan Surat Setuju Terima", full:true},
  AWARD.fields[2], AWARD.fields[3], AWARD.fields[4]
]};
const EVAL_MULTI = {...EVAL, what:"Penilaian tawaran yang diterima (boleh mencadangkan lebih daripada satu syarikat)", fields:[
  {k:"chosen", label:"Syarikat Dicadangkan", placeholder:"Nama syarikat dicadangkan", type:"list", addLabel:"Tambah syarikat dicadangkan", full:true}
]};
AWARD_MULTI.prefill = it=>{ const e = (it.stages && it.stages.tenderEval) || {}; let n = Array.isArray(e.chosenList) ? e.chosenList.map(x=>String(x && x.name || "").trim()).filter(Boolean) : []; if(!n.length && e.chosen) n = String(e.chosen).split(",").map(x=>x.trim()).filter(Boolean); return n.length ? {awardListList: n.map(name=>({name, ref: ""})), awardList: n.join(", ")} : {}; };
const ACCEPT_MULTI = {...ACCEPT, what:"Surat penerimaan daripada setiap syarikat berjaya (rujukan dan tarikh berbeza)", fields:[
  {k:"vendor", label:"Syarikat yang menerima", type:"accepts", full:true}
]};
function accRowHTML(v){ v = v || {}; return `<div class="acc-row"><div class="acc-top"><label class="f acc-name">${esc(mnT("Nama syarikat", "Company name"))}<input type="text" data-a="name" value="${esc(v.name || "")}"></label><button type="button" class="mini x" data-acc-rm aria-label="Buang">✕</button></div><div class="acc-grid"><label class="f">${esc(mnT("No. rujukan surat penerimaan", "Acceptance letter ref. no."))}<input type="text" data-a="ref" value="${esc(v.ref || "")}"></label><label class="f">${esc(mnT("Tarikh surat", "Letter date"))}<input type="date" data-a="date" value="${esc(v.date || "")}"></label><label class="f">${esc(mnT("Tarikh diterima", "Date received"))}<input type="date" data-a="recv" value="${esc(v.recv || "")}"></label></div></div>`; }
function awardedOf(it){ const a = (it && it.stages && it.stages.awardLetter) || {}; let l = Array.isArray(a.awardListList) ? a.awardListList.map(x=>String(x && x.name || "").trim()).filter(Boolean) : []; if(!l.length && a.awardList) l = String(a.awardList).split(",").map(x=>x.trim()).filter(Boolean); if(!l.length && a.awardTo) l = [String(a.awardTo).trim()]; return l; }
const BOXES = [REFNO, TENDER, ADVERT, CLOSING, EVAL, SOKONG, AWARD, ACCEPT];
function vendorVal(it){ const s = it.stages || {}, v = s.acceptLetter?.vendor || "", f = s.awardLetter?.awardTo || s.tenderEval?.chosen || ""; return (f && (!s.acceptLetter?.vendorManual || !v.trim())) ? f : v; }
function supplierVal(it){ if(!needsTender(it)) return it.supplier || ""; const v = vendorVal(it); return (v && (it.supplierManual!=="1" || !String(it.supplier||"").trim())) ? v : (it.supplier || ""); }
TENDER.follow = it=>({ref: it.stages?.refTender?.ref || ""});
ACCEPT.follow = it=>({vendor: (isHolderM(it) ? awardedOf(it).join(", ") : "") || it.stages?.awardLetter?.awardTo || it.stages?.tenderEval?.chosen || ""});
AWARD.prefill = it=>({awardTo: it.stages?.tenderEval?.chosen || ""});
function tenderHTML(it){
  if(!needsTender(it)) return "";
  return BOXES.map(B=>boxHTML(B, it)).join("");
}
const AUTO_MEDIA_RX = /^(tender tertutup\. tiada iklan\. jemputan melalui e-mel sahaja\.|tender terbuka\. laman web, instagram dan facebook\.|close(d)? tender\.? no advert\.? e-?mail only\.?)$/i;
function boxHTML(B, it){
  if(B.k === "awardLetter" && isHolderM(it)) B = AWARD_MULTI;
  if(B.k === "tenderEval" && isHolderM(it)) B = EVAL_MULTI;
  if(B.k === "acceptLetter" && isHolderM(it)) B = ACCEPT_MULTI;
  let st = it.stages?.[B.k] || {};
  if(B.k === "advert" && st.media && AUTO_MEDIA_RX.test(String(st.media).trim())) st = {...st, media: ""};
  if(B.prefill){ st = {...st}; const p = B.prefill(it); for(const k in p) if(!st[k]) st[k] = p[k]; }
  if(B.follow){ st = {...st}; const p = B.follow(it); for(const k in p) if(p[k] && (!st[k+"Manual"] || !String(st[k]||"").trim())) st[k] = p[k]; }
  if(B === ACCEPT_MULTI){ const vl = (Array.isArray(st.vendorList) ? st.vendorList : []).map(x=>({...x})); awardedOf(it).forEach(n=>{ if(!vl.some(x=>String(x.name || "").trim().toLowerCase() === n.toLowerCase())){ const e = vl.find(x=>!String(x.name || "").trim() && !x.ref && !x.date && !x.recv); if(e) e.name = n; else vl.push({name: n}); } }); st = {...st, vendorList: vl}; }
  return `<div class="minit-box">
    <strong>${esc(B.code)}${B.plain ? "" : " " + esc(METHOD_LABEL[it.method])}</strong>
    <p>${B.intro ? esc(B.intro) : `Pembelian secara ${esc(METHOD_LABEL[it.method])} memerlukan ${esc(B.code)}.`} ${st.done ? "Selesai." : "Belum selesai."}</p>${B.extra ? B.extra(it, st) : ""}
    <div class="mtabs" role="tablist"><button type="button" role="tab" class="mtab ${st.done?"ok":""}" aria-selected="true"><span class="mdot" aria-hidden="true"></span>${esc(B.code)}</button></div>
    <div class="step tstep" data-k="${B.k}" role="tabpanel"><div class="card">
      <div class="card-top"><strong>${esc(B.code)}<small>${esc(B.what)}</small></strong>
        <span class="chks"><label class="chk"><input type="checkbox" data-f="done" ${st.done?"checked":""}> Selesai</label></span></div>
      <div class="fields">${B.k==="advert" ? `<label class="f full chk-row"><input type="checkbox" data-f="closed" ${st.closed?"checked":""}><span><b>Tender tertutup</b><small>Jemputan melalui e-mel sahaja, tiada iklan</small></span></label><label class="f full chk-row"><input type="checkbox" data-f="openTender" ${st.openTender?"checked":""}><span><b>Tender terbuka</b><small>Melalui laman web, Instagram dan Facebook</small></span></label>` : ""}${B.fields.map(f=>fieldHTML(f, st)).join("")}<label class="f full">Catatan<input data-f="note" value="${esc(st.note)}"></label></div>
      ${filesHTML(B.k)}
    </div></div>
  </div>`;
}
const METHOD_LABEL = {"Terus kepada Pembekal":"Pembelian Terus","Sebutharga":"Sebutharga","Tender":"Tawaran","Lain-lain":"Lain-lain","Sewaan":"Sewaan Tahunan / Bulanan","Toner":"Tender Toner","TonerOrder":"Pesanan Toner"};
const CAT_LABEL = {"Sekolah":"Pembelian Sekolah","Office":"Pembelian Office"};
function isHolderM(it){ return !!it && it.method === "Toner" && !!it.tenderFirst; }
function isOrderM(it){ return !!it && (it.method === "TonerOrder" || (it.method === "Toner" && !it.tenderFirst)); }
function isLeaseNew(it){ return !!it && it.method === "Sewaan" && !!it.tenderFirst && (it.leaseKind === "new" || it.leaseKind === undefined); }
function isLeaseChoose(it){ return !!it && it.method === "Sewaan" && !!it.tenderFirst && (it.leaseKind === "" || it.leaseKind === "existing"); }
function isTenderFirst(it){ return isHolderM(it) || isLeaseNew(it); }
function curTenderFirst(){ if(draftBill) return false; const old = editingId ? items.find(x=>x.id===editingId) : null; return old ? !!old.tenderFirst : true; }
function needsMinit(it){ return it && (it.method==="Sebutharga" || it.method==="Tender" || isTenderFirst(it)); }
function minitOk(it){ return (!isHolderM(it) || !!it.stages?.s601?.done) && (!needsMinit(it) || MINIT.every(m=>it.stages?.[m.k]?.done)) && (!needsTender(it) || BOXES.every(B=>B.optional || !!it.stages?.[B.k]?.done)); }
let minitTab = "minitP";
function minitHTML(it){
  if(!needsMinit(it)) return "";
  const nDone = MINIT.filter(m=>it.stages?.[m.k]?.done).length;
  if(!MINIT.some(m=>m.k===minitTab)) minitTab = MINIT[0].k;
  return `<div class="minit-box">
    <strong>Minit ${esc(METHOD_LABEL[it.method])}</strong>
    <p>Pembelian secara ${esc(METHOD_LABEL[it.method])} memerlukan Minit Permohonan kepada PPU. ${nDone ? "Selesai." : "Belum selesai."}</p>
    <div class="mtabs" role="tablist">${MINIT.map(m=>`<button type="button" role="tab" class="mtab ${it.stages?.[m.k]?.done?"ok":""}" data-mtab="${m.k}" aria-selected="${minitTab===m.k}"><span class="mdot" aria-hidden="true"></span>${esc(m.code)}</button>`).join("")}</div>
    ${MINIT.map(m=>{ const st = it.stages?.[m.k] || {};
      return `<div class="step mstep" data-k="${m.k}" role="tabpanel" ${minitTab===m.k?"":"hidden"}><div class="card">
        <div class="card-top"><strong>${esc(m.code)}<small>${esc(m.what)}</small></strong>
          <span class="chks"><label class="chk"><input type="checkbox" data-f="done" ${st.done?"checked":""}> Selesai</label></span></div>
        <div class="fields">${m.fields.map(f=>fieldHTML(f, st)).join("")}<label class="f full">Catatan<input data-f="note" value="${esc(st.note)}"></label></div>
        ${filesHTML(m.k)}
      </div></div>`; }).join("")}
  </div>`;
}
function syncPicks(){
  const f = $("#frm");
  document.querySelectorAll("#frm .seg[data-pick]").forEach(g=>{
    const v = f[g.dataset.pick] ? f[g.dataset.pick].value : "";
    g.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed", String(b.dataset.v===v)));
  });
  const m = f.method ? f.method.value : "";
  const h = $("#methodHint");
  if(h){
    const tot = itemsTotal(readItems()), want = (m === "Sewaan" || m === "Toner" || m === "TonerOrder") ? "" : methodFor(tot); { const dl = $("#dlg"); if(dl){ const hold = m === "Toner" && curTenderFirst(); dl.dataset.rental = (m === "Sewaan") ? "1" : ""; dl.dataset.hold = hold ? "1" : ""; dl.dataset.toner = (m === "TonerOrder" || (m === "Toner" && !hold)) ? "1" : ""; } }
    if(want && m && want!==m){ h.className = "seg-hint warn"; h.innerHTML = `Jumlah ${money(tot)} sesuai untuk ${esc(METHOD_LABEL[want])}. <button type="button" class="mini" data-pickm="${esc(want)}">Tukar ke ${esc(METHOD_LABEL[want])}</button>`; }
    else if(want && !m){ h.className = "seg-hint warn"; h.innerHTML = `Jumlah ${money(tot)}: pilih ${esc(METHOD_LABEL[want])}. <button type="button" class="mini" data-pickm="${esc(want)}">Pilih ${esc(METHOD_LABEL[want])}</button>`; }
    else { h.className = "seg-hint"; h.innerHTML = (m==="Sebutharga"||m==="Tender") ? "Tab Minit Permohonan kepada PPU dipaparkan di bawah." : (m==="Sewaan" ? rentalHint() : (m==="Toner" ? "Mulakan dengan proses tender. Selepas tender selesai, tandakan Sewaan Tahunan / Bulanan atau Pembelian Toner di bawah. Tajuk Perbelanjaan Pejabat dipilih ikut jenis pembelian (2F Sekolah, 2A Office)." : m==="TonerOrder" ? "Pesanan toner bermula dari 602. Pilih pembekal daripada syarikat tender." : "")); }
    h.querySelectorAll("[data-pickm]").forEach(b=>b.onclick=()=>{ const t = document.querySelector(`#frm .seg[data-pick="method"] [data-v="${b.dataset.pickm}"]`); if(t && f.method.value!==b.dataset.pickm) t.click(); });
  }
}
const GENERAL = ["fileNo","title","requester","position","division","forWho","budgetHead","approvedBudget","budgetYear","category","method","supplierManual","supplier","supplierCert","notes","inBudget"];
const LS_KEY = "asset-purchase-tracker-v2";
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
/* Only https: web addresses may become links. This blocks javascript:, data:, vbscript: and similar, including tricks like java&#9;script: */
/* A cell that starts with = + - @ can run as a formula when the CSV is opened in Excel. Prefix such text with an apostrophe (numbers are left alone). */
function csvCell(v){
  let s = String(v ?? "");
  if(/^[=+\-@\t\r]/.test(s) && !/^[+-]?\d+([.,]\d+)?$/.test(s)) s = "'" + s;
  return `"${s.replace(/"/g, '""')}"`;
}
function safeUrl(u, allowMail){
  const s = String(u == null ? "" : u).trim();
  if(!s) return "about:blank";
  try{
    const x = new URL(s, location.href);
    if(x.protocol === "https:" || (allowMail && (x.protocol === "http:" || x.protocol === "mailto:"))) return x.href;
  }catch(e){}
  return "about:blank";
}
/* Rebuild the HTML that mammoth makes from a .docx using an allow-list of tags and attributes (nothing else survives). */
const DOCX_KEEP = new Set(["P","BR","STRONG","B","EM","I","U","S","SUB","SUP","H1","H2","H3","H4","H5","H6","UL","OL","LI","TABLE","THEAD","TBODY","TFOOT","TR","TH","TD","A","IMG","BLOCKQUOTE","SPAN","DIV","PRE","CODE","HR"]);
const DOCX_DROP = new Set(["SCRIPT","STYLE","IFRAME","OBJECT","EMBED","LINK","META","FORM","NOSCRIPT","TEMPLATE","SVG","MATH","BASE","FRAME","FRAMESET","APPLET"]);
function cleanDocxHtml(html){
  const src = new DOMParser().parseFromString(String(html || ""), "text/html").body;
  const out = document.createDocumentFragment();
  const walk = (from, to)=>{
    from.childNodes.forEach(n=>{
      if(n.nodeType === 3){ to.appendChild(document.createTextNode(n.nodeValue)); return; }
      if(n.nodeType !== 1) return;
      const tag = n.tagName;
      if(DOCX_DROP.has(tag)) return;
      if(!DOCX_KEEP.has(tag)){ walk(n, to); return; }
      const el = document.createElement(tag.toLowerCase());
      if(tag === "A"){
        const h = safeUrl(n.getAttribute("href"), true);
        if(h !== "about:blank"){ el.setAttribute("href", h); el.target = "_blank"; el.rel = "noopener noreferrer"; }
      } else if(tag === "IMG"){
        const s = String(n.getAttribute("src") || "").trim();
        if(!/^data:image\/(png|jpe?g|gif|webp);base64,[a-z0-9+\/=\s]+$/i.test(s)) return;
        el.setAttribute("src", s); el.setAttribute("alt", String(n.getAttribute("alt") || "").slice(0, 200));
      } else if(tag === "TD" || tag === "TH"){
        ["colspan", "rowspan"].forEach(a=>{ const v = parseInt(n.getAttribute(a), 10); if(v > 0 && v < 50) el.setAttribute(a, String(v)); });
      }
      walk(n, el); to.appendChild(el);
    });
  };
  walk(src, out);
  return out;
}
const money = n => "B$" + Number(n||0).toLocaleString("en-GB",{minimumFractionDigits:2,maximumFractionDigits:2});

let items = [];
let canEdit = true;
let db = null, col = null, assets = null;
let filter = "all";
let editingId = null;
let draftFiles = {}, draftExtra = {};

function toast(msg,ms){const t=$("#toast");const host=[...document.querySelectorAll("dialog[open]")].pop()||document.body;if(t.parentNode!==host)host.appendChild(t);t.textContent=msg;t.classList.add("show");clearTimeout(toast._t);toast._t=setTimeout(()=>t.classList.remove("show"),ms||2600);}
function fmtDate(d){ if(!d) return ""; const x=new Date(d+"T00:00:00"); return isNaN(x) ? "" : dmy(d); }
function dtChip(d){ const x = fmtDate(d), m = /^(\d{2}-[A-Za-z]{3})-(\d{4})$/.exec(x); return m ? `${m[1]}<br>${m[2]}` : esc(x); }
function daysBetween(a,b){ return Math.round((new Date(b+"T00:00:00")-new Date(a+"T00:00:00"))/86400000); }
function today(){ const d=new Date(); return new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,10); }
function stageIndex(it){ if(isHolderM(it)) return minitOk(it) ? STAGES.length : 1; for(let i=(it && (it.method==="Sewaan" || isOrderM(it)) ? 1 : 0);i<STAGES.length;i++){ if(!it.stages?.[STAGES[i].k]?.done) return i; } return STAGES.length; }
function isOngoing(it){ return isLive(it) && stageIndex(it)<STAGES.length; }
function cancelIdx(it){ for(let i=0;i<STAGES.length;i++){ if(it.stages?.[STAGES[i].k]?.cancelled) return i; } return -1; }
function lastDate(it, upTo){ let d=""; for(let i=0;i<upTo;i++){ const s=it.stages?.[STAGES[i].k]; const sd = STAGES[i].k === "indent" && s?.pdDate ? s.pdDate : s?.date; if(s?.done && sd) d=sd; } return d; }
function lineTotal(r){ return (r && r.total!=null && r.total!=="") ? (Number(r.total)||0) : (Number(r?.qty)||0)*(Number(r?.unitPrice)||0); }
function itemsTotal(list){ return (list||[]).reduce((a,r)=>a+lineTotal(r),0); }
/* Qty can be a plain number (1, 4, 10, 45) or a range typed by hand (1 - 20, 10-20). A range cannot be multiplied, so the line total is typed in. */
function isRangeQty(q){ q = String(q == null ? "" : q).trim(); return q !== "" && !/^\d+(\.\d+)?$/.test(q); }
function manualTotal(){ return true; }
function bestAmountBase(it){
  if(it && it.method === "Sewaan" && it.rental) return rentalYearAmount(it.rental);
  const inv=invTotal(it), po=it.stages?.indent?.amount, q=it.stages?.s602?.amount;
  return Number(inv||po||q||itemsTotal(it.lines)||it.stages?.s601?.amount||0);
}
/* Extra 601 forms for tender / quotation purchases: Variation order and Add budget, each with its own items and budget head */
const XKINDS = [
  {k:"vo601", on:"voOn", tick:"Tambah 601 lain (Varian Order)", name:"Varian Order", title:"Varian Order (601 tambahan)", btn:"Borang 601 (Varian Order)", hint:"601 Varian Order"},
  {k:"tb601", on:"tbOn", tick:"Tambah 601 lain (Tambah budget)", name:"Tambah Budget", title:"Tambah Budget (601 tambahan)", btn:"Borang 601 (Tambah Budget)", hint:"601 Tambah Budget"}
];
function extrasOf(it){
  const out = []; if(!it || !it.stages || !it.stages.s601 || !needsMinit(it)) return out;
  XKINDS.forEach(K=>{ const v = it.stages[K.k]; if(!it.stages.s601[K.on] || !v) return; const amt = itemsTotal(v.lines || []); if(amt > 0) out.push({kind: K, head: v.budgetHead || it.budgetHead || "", amt, v}); });
  return out;
}
function voOf(it){ const e = extrasOf(it); return e.length ? {amt: e.reduce((a, x)=>a + x.amt, 0), list: e} : null; }
function voIncluded(it, vo){ const fin = Number(invTotal(it) || it.stages?.indent?.amount || it.stages?.s602?.amount || 0); return fin > 0 && fin >= itemsTotal(it.lines || []) + vo.amt - 0.005; }
function bestAmount(it){ const base = bestAmountBase(it), vo = voOf(it); return vo && !voIncluded(it, vo) ? base + vo.amt : base; }
function headShare(it, head){
  const vo = voOf(it); let main = bestAmountBase(it); if(vo && voIncluded(it, vo)) main = Math.max(0, main - vo.amt);
  return (it.budgetHead === head ? main : 0) + (vo ? vo.list.filter(x=>x.head === head).reduce((a, x)=>a + x.amt, 0) : 0);
}

/* ---------- List ---------- */
function renderOverview(){
  const counts = new Array(STAGES.length+1).fill(0);
  items.forEach(it => { if(isLive(it) && !(isHolderM(it) && stageIndex(it) < STAGES.length)) counts[stageIndex(it)]++; });
  $("#overview").innerHTML = STAGES.map((s,i)=>`
    <button type="button" data-f="${i}" class="${counts[i]?'has':''}" aria-pressed="${filter===String(i)}">
      <span class="count">${counts[i]}</span><span class="code">${esc(s.code)}</span><span class="what">${esc(s.what)}</span>
    </button>`).join("") + `
    <button type="button" data-f="done" class="fin" aria-pressed="${filter==='done'}">
      <span class="count">${counts[STAGES.length]}</span><span class="code">Selesai</span><span class="what">Invois selesai</span>
    </button>
    <button type="button" data-f="cancelled" class="cx" aria-pressed="${filter==='cancelled'}">
      <span class="count">${items.filter(it=>cancelIdx(it)>=0).length}</span><span class="code">Dibatalkan</span><span class="what">Pembelian dibatalkan</span>
    </button>`;
  $("#overview").querySelectorAll("button").forEach(b=>b.onclick=()=>{ filter = filter===b.dataset.f ? "all" : b.dataset.f; render(); });
}

function trackHTML(it){
  if(isHolderM(it)) return "";
  const ci = cancelIdx(it);
  const cur = ci>=0 ? -1 : stageIndex(it);
  return `<div class="track" aria-label="Progress">` + STAGES.map((s,i)=>{
    const st = it.stages?.[s.k] || {};
    const cls = st.cancelled ? "cancel" : st.done ? "done" : (i===cur ? "now" : "");
    const sd = s.k === "indent" && st.pdDate ? st.pdDate : st.date; const tip = `${s.code}: ${s.what}${st.done?(sd?", selesai "+fmtDate(sd):", selesai"):(i===cur?", dalam proses":", belum bermula")}. Klik untuk membuka langkah ini.`;
    return `<div class="st ${cls}" data-k="${s.k}" title="${esc(tip)}"><span class="dot"></span><span class="lbl">${esc(s.code)}</span><span class="dt">${st.cancelled?"Batal":st.done?dtChip(sd):(i===cur?"Menunggu":"")}</span></div>`;
  }).join("") + `</div>`;
}

/* ID sort key: year first, then the running number (PEMBELIAN-12-2026 > PEMBELIAN-02-2026 > PEMBELIAN-30-2025) */
function pidKey(it){ const r = /^PEMBELIAN-(\d+)-(\d{4})$/.exec(pidOf(it) || ""); return r ? +r[2] * 100000 + +r[1] : 0; }
function haystack(it){
  const parts=[pidOf(it),it.fileNo,it.title,it.createdBy,it.supplier,it.supplierCert,it.requester,it.division,it.forWho,it.budgetHead,it.notes,CAT_LABEL[it.category],METHOD_LABEL[it.method]];
  if(needsMinit(it)) MINIT.forEach(m=>{ const st=it.stages?.[m.k]||{}; parts.push(m.code, st.ref, st.to, st.by, st.result, st.note); });
  (it.lines||[]).forEach(l=>parts.push(l.desc,l.use,l.serials));
  STAGES.forEach(s=>{ const st=it.stages?.[s.k]||{}; s.fields.forEach(f=>{ if(f.type!=="checks") parts.push(st[f.k]); }); parts.push(st.note); });
  return parts.join(" ").toLowerCase();
}

/* Sort by purchase month: 601 date, else created date. Undated purchases always go last. */
function monthKey(it, desc){ const d = it.stages?.s601?.date || (it.created ? new Date(it.created).toISOString().slice(0,10) : ""); const m = /^(\d{4})-(\d{2})/.exec(d||""); return m ? (+m[1])*12 + (+m[2]) : (desc ? -1 : 1e9); }
function waitDays(it){ const cur=stageIndex(it); if(cur===STAGES.length) return -1; const from=lastDate(it,cur); return from ? daysBetween(from,today()) : 0; }
function animateNum(el, to, fmt){
  const from = Number(el.dataset.v||0); el.dataset.v = to;
  if(matchMedia("(prefers-reduced-motion: reduce)").matches || from===to){ el.textContent = fmt(to); return; }
  const t0 = performance.now(), dur = 700;
  const step = t=>{ const k = Math.min(1,(t-t0)/dur), e = 1-Math.pow(1-k,3); el.textContent = fmt(from+(to-from)*e); if(k<1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}
function renderStats(){
  const total = items.filter(it=>!saRejected(it)).length, waitN = items.filter(it=>isLive(it) && saState(it)==="pending").length, noN = items.filter(saRejected).length, cancelled = items.filter(it=>cancelIdx(it)>=0).length, done = items.filter(it=>isLive(it) && stageIndex(it)===STAGES.length).length, active = total-done-cancelled;
  const value = items.filter(it=>isLive(it)).reduce((a,it)=>a+bestAmount(it),0);
  const host = $("#stats");
  if(!host.dataset.built){
    host.innerHTML = `
      <div class="seg-bar" aria-hidden="true"><i class="sg-done"></i><i class="sg-active"></i><i class="sg-cancel"></i></div><button type="button" class="stat s-all" data-f="all"><span class="v" data-n="total">0</span><span class="l">Pembelian</span></button>
      <button type="button" class="stat s-active" data-f="active"><span class="v" data-n="active">0</span><span class="l">Dalam proses</span></button>
      <button type="button" class="stat s-done" data-f="done"><span class="v" data-n="done">0</span><span class="l">Selesai</span></button>
      <button type="button" class="stat s-cancel" data-f="cancelled"><span class="v" data-n="cancelled">0</span><span class="l">Dibatalkan</span></button>
      <div class="stat s-value"><span class="v" data-n="value">B$0</span><span class="l">Jumlah nilai</span><span class="vsplit"><span><b>Sekolah</b> <i data-n="vSek">B$0</i></span><span><b>Office</b> <i data-n="vOff">B$0</i></span></span></div>
      <button type="button" class="stat s-wait" data-f="appr"><span class="v" data-n="wait">0</span><span class="l">Menunggu kelulusan</span></button>
      <button type="button" class="stat s-notappr" data-f="notappr"><span class="v" data-n="notappr">0</span><span class="l">Tidak diluluskan</span></button>`;
    host.dataset.built = "1";
    host.querySelectorAll("button.stat").forEach(b=>b.onclick=()=>{ filter = (filter===b.dataset.f && b.dataset.f!=="all") ? "all" : b.dataset.f; render(); });
  }
  const int = v=>String(Math.round(v));
  animateNum(host.querySelector('[data-n="total"]'), total, int);
  animateNum(host.querySelector('[data-n="active"]'), active, int);
  animateNum(host.querySelector('[data-n="done"]'), done, int);
  animateNum(host.querySelector('[data-n="cancelled"]'), cancelled, int);
  { const w = host.querySelector('[data-n="wait"]'), nn = host.querySelector('[data-n="notappr"]'); if(w) animateNum(w, waitN, int); if(nn) animateNum(nn, noN, int); }
  animateNum(host.querySelector('[data-n="value"]'), value, v=>"B$"+Math.round(v).toLocaleString("en-GB"));
  { const live = items.filter(it=>isLive(it)), sum = c=>live.filter(it=>it.category===c).reduce((a,it)=>a+bestAmount(it),0), fm = v=>"B$"+Math.round(v).toLocaleString("en-GB");
    animateNum(host.querySelector('[data-n="vSek"]'), sum("Sekolah"), fm); animateNum(host.querySelector('[data-n="vOff"]'), sum("Office"), fm); }
  { const tot = Math.max(1, total), set = (c, v)=>{ const el = host.querySelector(".seg-bar ." + c); if(el) el.style.width = (v / tot * 100) + "%"; }; set("sg-done", done); set("sg-active", active); set("sg-cancel", cancelled); }
  host.querySelectorAll("button.stat").forEach(b=>b.setAttribute("aria-pressed", String(filter===b.dataset.f)));
}
function renderBudgets(){
  const host = $("#budgets"); if(!host) return;
  const ys = yearsList(); if(!bYear || !ys.includes(bYear)) bYear = ys.includes(curYear()) ? curYear() : ys[ys.length-1];
  const y = bYear, cats = ($("#fCat").value && $("#fCat").value!=="_none") ? [$("#fCat").value] : CATS;
  const live = items.filter(it=>isLive(it) && yearOf(it)===y);
  const groups = cats.map(c=>{
    const heads = headsFor(y, c), mineCat = live.filter(it=>catOf(it)===c);
    const cards = heads.map((b, i)=>{
      const amt = Number(b.amt)||0;
      const mine = mineCat.filter(it=>it.budgetHead===b.t || headShare(it, b.t) > 0);
      const used = mine.reduce((a,it)=>a+headShare(it, b.t),0);
      const pct = amt ? Math.min(100, used/amt*100) : 0, left = amt - used;
      const [code, ...rest] = b.t.split(" - ");
      const key = `bh:${y}|${c}|${i}`;
      return `<button type="button" class="bcard ${left<0?"over":pct>=80?"warn":""}" data-f="${esc(key)}" aria-pressed="${filter===key}">
      <span class="bh"><b>${esc(code)}</b><span>${esc(rest.join(" - "))}</span></span>
      <span class="bnums"><span class="bused">${money(used)}</span><span class="bof">/ ${money(amt)}</span></span>
      <span class="bbar"><i style="width:${pct.toFixed(1)}%"></i></span>
      <span class="bfoot"><span>${left<0?"Melebihi anggaran":"Baki"} ${money(Math.abs(left))}</span><span>${mine.length} pembelian</span><span class="brep" role="button" tabindex="0" data-rep="${esc(y)}|${esc(c)}|${i}">Laporan</span></span>
    </button>`;
    });
    const total = heads.reduce((a,b)=>a+(Number(b.amt)||0),0), usedAll = heads.reduce((a,b)=>a+mineCat.reduce((x,it)=>x+headShare(it, b.t),0),0);
    return `<div class="bgroup"><h3>${esc(CAT_LABEL[c])} ${esc(y)}${heads.length?` <span>Jumlah ${money(usedAll)} / ${money(total)}</span> <button type="button" class="btn mini brep-g" data-rep="${esc(y)}|${esc(c)}|all">Laporan semua tajuk</button>`:""}</h3>${heads.length ? `<div class="bgrid">${cards.join("")}</div>` : `<p class="bnone">Bajet ${esc(CAT_LABEL[c])} ${esc(y)} belum ditetapkan.${canBudget()?" Tekan Urus bajet untuk menambahnya.":""}</p>`}</div>`;
  });
  const none = live.filter(it=>cats.includes(catOf(it)) && !headsFor(y, catOf(it)).some(b=>b.t===it.budgetHead));
  host.innerHTML = `<div class="bhead"><h2>Penggunaan anggaran mengikut Tajuk Perbelanjaan</h2><div class="bctl"><select id="bYearSel" aria-label="Tahun bajet">${ys.map(v=>`<option value="${esc(v)}" ${v===y?"selected":""}>${esc(v)}</option>`).join("")}</select>${canBudget()?`<button type="button" class="btn" id="btnBudgets">Urus bajet</button>`:""}</div></div>${groups.join("")}${none.length?`<p class="bnone">${none.length} pembelian ${esc(y)} belum dipilih Tajuk Perbelanjaan.</p>`:""}`;
  host.querySelectorAll("[data-f]").forEach(b=>b.onclick=()=>{ filter = filter===b.dataset.f ? "all" : b.dataset.f; render(); });
  $("#bYearSel").onchange = e=>{ bYear = e.target.value; if(filter.startsWith("bh:")) filter = "all"; render(); };
  const bb = $("#btnBudgets"); if(bb) bb.onclick = openBudgets;
}
function parseBh(f){ const [y,c,i] = f.slice(3).split("|"); return {y, c, h: headsFor(y, c)[+i]}; }
/* ---------- Dashboard cards (needs attention, performance, last 14 days) ---------- */
function renderDash(){
  const host = $("#dashCards"); if(!host) return;
  const live = items.filter(it=>isLive(it)), fin = it=>stageIndex(it) === STAGES.length;
  const active = live.filter(it=>!fin(it)), done = live.filter(fin);
  const wait = it=>{ const f = lastDate(it, stageIndex(it)); return f ? Math.max(0, daysBetween(f, today())) : 0; };
  const waiting = active.filter(it=>wait(it) > 30).length;
  const closing = live.filter(it=>{ if(!needsTender(it) || it.stages?.tenderClose?.done) return false; const cd = closeDateOf(it); if(!cd) return false; const d = daysBetween(today(), cd); return d >= 0 && d <= 3; }).length;
  const docs = done.filter(it=>!allDocs(it) || !partsOk(it)).length, noType = live.filter(it=>!it.category).length;
  const spans = done.map(it=>[it.stages?.s601?.date, it.stages?.inv?.date]).filter(x=>x[0] && x[1]);
  const avg = spans.length ? spans.reduce((a, x)=>a + Math.max(0, daysBetween(x[0], x[1])), 0) / spans.length : 0;
  const last30 = done.filter(it=>{ const e = it.stages?.inv?.date; if(!e) return false; const d = daysBetween(e, today()); return d >= 0 && d <= 30; }).length;
  const row = (k, label, n, warn)=>`<button type="button" class="att-row" data-k="${k}"><span>${label}</span><b class="${warn && n ? "warn" : ""}">${n}</b></button>`;
  host.innerHTML = `
    <div class="dcard"><h3>Perlu perhatian</h3>
      ${row("wait", "Menunggu lebih 30 hari", waiting, true)}${row("close", "Tender ditutup dalam 3 hari", closing, true)}${row("docs", "Langkah selesai, dokumen belum lengkap", docs, true)}${row("type", "Jenis pembelian belum dipilih", noType, true)}
    </div>
    <div class="dcard"><h3>Prestasi</h3>
      <div class="perf"><div><b>${last30}</b><span>selesai dalam 30 hari</span></div><div><b>${(Math.round(avg * 10) / 10).toLocaleString("en-GB")}</b><span>hari purata untuk siap</span></div><div><b>${done.length}</b><span>selesai kesemuanya</span></div></div>
    </div>`;
  host.querySelectorAll(".att-row").forEach(b=>b.onclick = ()=>{
    const k = b.dataset.k; filter = k === "docs" ? "docs" : "active";
    if(k === "wait") $("#sort").value = "wait";
    if(k === "type") $("#fCat").value = "_none";
    render(); hdSetView("list");
  });
  const ago = ms=>{ if(!ms) return ""; const m = Math.max(0, Math.round((Date.now() - ms) / 60000)); if(m < 1) return "baru sebentar tadi"; if(m < 60) return m + " min lalu"; const h = Math.round(m / 60); return h < 24 ? h + " jam lalu" : Math.round(h / 24) + " hari lalu"; };
  const recent = items.slice().sort((a, b)=>(b.created || b.updated || 0) - (a.created || a.updated || 0)).slice(0, 12);
  $("#dashRecent").innerHTML = `<div class="rc-head"><h3>Terbaharu</h3></div>` + (recent.length ? `<div class="rc-strip">${recent.map(it=>{
    const si = stageIndex(it), cx = cancelIdx(it) >= 0, dn = si === STAGES.length, code = cx ? "\u2715" : dn ? "Selesai" : STAGES[si].code;
    return `<button type="button" class="rc-tile" data-id="${esc(it.id)}"><span class="rc-ico ${cx ? "bad" : dn ? "ok" : ""}">${esc(code)}</span><span class="rc-t">${esc(it.title || "Tanpa tajuk")}</span><span class="rc-a">${ago(it.created || it.updated)}</span></button>`; }).join("")}</div>` : `<p class="rc-none">Belum ada pembelian.</p>`);
  $("#dashRecent").querySelectorAll(".rc-tile").forEach(b=>b.onclick = ()=>openDlg(b.dataset.id));
  // new purchases per day, last 14 days
  const day = n=>{ const d = new Date(); d.setDate(d.getDate() - n); return d.toISOString().slice(0, 10); };
  const days = Array.from({length: 14}, (_, i)=>day(13 - i));
  const counts = days.map(d=>items.filter(it=>(it.stages?.s601?.date || (it.created ? new Date(it.created).toISOString().slice(0, 10) : "")) === d).length);
  const mx = Math.max(1, ...counts);
  $("#dashChart").innerHTML = `<h3>Pembelian baharu, 14 hari terakhir</h3><div class="bars">${days.map((d, i)=>`<div class="bar ${i === 13 ? "t" : ""}"><em>${counts[i] || ""}</em><i style="height:${Math.round(counts[i] / mx * 100)}%"></i><small>${+d.slice(8)}</small></div>`).join("")}</div>`;
}
function render(){ try{ _pm.items = null; }catch(e){}
  { const nc = $("#navCount"); if(nc) nc.textContent = items.length; }
  renderOverview();
  renderNotes(); renderApprBanner(); renderStats();
  try{ renderDash(); hdUpdatePg(); }catch(e){}
  renderBudgets();
  const q = $("#q").value.trim().toLowerCase();
  const sort = $("#sort").value;
  let list = items.slice().sort((a,b)=>
    sort==="new" ? (b.updated||0)-(a.updated||0) :
    sort==="wait" ? waitDays(b)-waitDays(a) :
    sort==="value" ? bestAmount(b)-bestAmount(a) :
    sort==="idold" ? pidKey(a)-pidKey(b) :
    sort==="mnew" ? monthKey(b,true)-monthKey(a,true) || (Number(b.fileNo)||0)-(Number(a.fileNo)||0) :
    sort==="mold" ? monthKey(a,false)-monthKey(b,false) || (Number(a.fileNo)||0)-(Number(b.fileNo)||0) :
    pidKey(b)-pidKey(a) || (b.updated||0)-(a.updated||0));
  list = filter==="notappr" ? list.filter(saRejected) : list.filter(it=>!saRejected(it));   // not-approved purchases only appear in their own tab
  if(filter==="active") list = list.filter(it=>isLive(it) && stageIndex(it)<STAGES.length);
  else if(filter==="done") list = list.filter(it=>isLive(it) && stageIndex(it)===STAGES.length);
  else if(filter==="docs") list = list.filter(it=>isLive(it) && stageIndex(it)===STAGES.length && (!allDocs(it) || !partsOk(it)));
  else if(filter==="cancelled") list = list.filter(it=>cancelIdx(it)>=0);
  else if(filter==="appr") list = list.filter(it=>isLive(it) && (saState(it)==="pending" || apprState(it)==="pending"));
  else if(filter==="notappr"){ /* already limited above */ }
  else if(filter.startsWith("bh:")){ const p = parseBh(filter); list = list.filter(it=>isLive(it) && p.h && yearOf(it)===p.y && catOf(it)===p.c && (it.budgetHead===p.h.t || headShare(it, p.h.t) > 0)); }
  else if(filter!=="all") list = list.filter(it=>isLive(it) && stageIndex(it)===Number(filter));
  if($("#fCat").value==="_none" && !items.some(it=>!it.category)) $("#fCat").value = "";
  { const by = $("#fBy"), cnt = {}; let none = 0; items.forEach(it=>{ if(it.createdBy) cnt[it.createdBy] = (cnt[it.createdBy] || 0) + 1; else none++; });
    const names = Object.keys(cnt).sort((a, b)=>a.localeCompare(b)), sig = JSON.stringify([names.map(n=>[n, cnt[n]]), none > 0]), keep = by.value;
    if(by.dataset.sig !== sig){ by.dataset.sig = sig; by.innerHTML = `<option value="">Semua pembuat</option>` + names.map(n=>`<option value="${esc(n)}">${esc(n)} (${cnt[n]})</option>`).join("") + (names.length && none ? `<option value="_none">Tiada pembuat (${none})</option>` : ""); by.value = [...by.options].some(o=>o.value === keep) ? keep : ""; }
    by.hidden = !names.length; }
  const fc = $("#fCat").value, fm = $("#fMethod").value, fb = $("#fBy").value;
  document.querySelectorAll("#catTabs [data-cat]").forEach(b=>{ const c = b.dataset.cat; b.setAttribute("aria-selected", String(c===fc)); const cnt = items.filter(it=>!c || (c==="_none" ? !it.category : it.category===c)).length; b.querySelector(".n").textContent = cnt; if(c==="_none") b.hidden = cnt===0 && fc!=="_none"; });
  if(fc) list = list.filter(it=>fc==="_none" ? !it.category : it.category===fc);
  if(fm) list = list.filter(it=>it.method===fm);
  if(fb) list = list.filter(it=>fb === "_none" ? !it.createdBy : String(it.createdBy || "").toLowerCase() === fb.toLowerCase());
  if(q) list = list.filter(it=>haystack(it).includes(q));

  { const ib = $("#btnImport"); if(ib) ib.hidden = !canEdit; }
  const note = $("#filterNote");
  { const cb = $("#btnClearF"); if(cb) cb.hidden = !(filter!=="all" || $("#q").value.trim() || $("#fCat").value || $("#fMethod").value || $("#fBy").value); }
  if(filter!=="all"){
    const name = filter==="docs" ? mnT("Dokumen belum lengkap", "Documents incomplete") : filter==="done" ? "Selesai" : filter==="active" ? "Dalam proses" : filter==="cancelled" ? "Dibatalkan" : filter==="appr" ? "Menunggu kelulusan Bos" : filter==="notappr" ? "Tidak diluluskan" : filter.startsWith("bh:") ? (p=>p.h ? `${p.h.t.split(" - ")[0]} ${p.h.t.split(" - ").slice(-1)[0]}, ${CAT_LABEL[p.c]} ${p.y}` : "Tajuk Perbelanjaan")(parseBh(filter)) : "Di langkah "+STAGES[Number(filter)].code;
    note.innerHTML = `Paparan: ${esc(name)} <button type="button" id="clr">Papar semua</button>`;
    $("#clr").onclick=()=>{filter="all";render();};
  } else note.textContent = list.length===items.length ? `${items.length} pembelian` : `${list.length} daripada ${items.length} pembelian`;

  const el = $("#list");
  if(!items.length){
    el.innerHTML = `<div class="empty"><img src="${IMG_CREST2}" alt=""><br><strong>Belum ada pembelian</strong><p>${canEdit?"Tambah pembelian pertama anda untuk memantaunya dari 601 hingga invois.":"Pembelian yang ditambah oleh pentadbir akan dipaparkan di sini."}</p>${canEdit?'<button class="btn primary" id="btnFirst">Pembelian baharu</button>':''}</div>`;
    const f=$("#btnFirst"); if(f) f.onclick=()=>openDlg(null);
    return;
  }
  if(!list.length && filter==="notappr"){ el.innerHTML = `<div class="empty"><strong>Tiada pembelian yang tidak diluluskan</strong><p>Pembelian yang tidak diluluskan oleh Bos akan dipindahkan ke sini secara automatik.</p></div>`; return; }
  if(!list.length){ el.innerHTML = `<div class="empty"><strong>Tiada padanan</strong><p>Cuba perkataan carian lain atau papar semua langkah.</p></div>`; return; }

  el.innerHTML = list.map((it, ix)=>{
    const cur = stageIndex(it), ci = cancelIdx(it), fin = ci<0 && cur===STAGES.length;
    let wait = "";
    if(!fin && ci<0){ const from=lastDate(it,cur); if(from){ const d=daysBetween(from,today()); if(d>=0) wait = d >= 7 ? `, menunggu ${d} hari atau ${Math.max(1, Math.round(d / 7))} minggu` : `, menunggu ${d} hari`; } }
    const amt = bestAmount(it), co = supplierVal(it);
    const kv = [["ID", pidOf(it)], ["Jumlah harga", amt?money(amt):""], ["Syarikat", co], ["PO", it.stages?.indent?.ref], ["Delivery Order", it.stages?.do?.ref], ["Invois", it.stages?.inv?.ref], ["Dibuat oleh", it.createdBy]].concat(it.method === "Sewaan" ? rentalCardLines(it) : []).concat(it.method === "TonerOrder" && it.tenderTitle ? [["Tender", it.tenderTitle]] : []).concat(isHolderM(it) ? [["Pesanan", String(items.filter(x=>x.tenderId===it.id).length)]] : []).filter(x=>x[1]);
    const meta = kv.map(([l,v])=>`<span class="kvl"><b>${l}</b>: ${esc(v)}</span>`).join("");
    const refs = "";
    const tb = BOXES.filter(B=>!B.optional), hold = isHolderM(it), doneN = hold ? tb.filter(B=>it.stages?.[B.k]?.done).length : STAGES.filter(s=>it.stages?.[s.k]?.done).length, pct = Math.round(doneN/(hold ? tb.length : STAGES.length)*100);
    return `<button type="button" class="row ${ci>=0?"is-cancel":fin?"is-fin":""}" data-id="${esc(it.id)}">
      <div>
        <p class="name">${esc(it.title||"Untitled")}</p> ${apprTag(it)}${saTag(it)}${typeof collabChips === "function" ? collabChips(it) : ""} ${(it.category||it.method)?`<div class="tags">${it.category?`<span class="tag cat">${esc(CAT_LABEL[it.category]||it.category)}</span>`:""}${it.method?`<span class="tag met">${esc(METHOD_LABEL[it.method]||it.method)}</span>`:""}${needsMinit(it)?`<div class="tags-col">${[...MINIT, ...BOXES].map(m=>`<span class="tag mn ${it.stages?.[m.k]?.done?"ok":""}">${esc(m.code)}${it.stages?.[m.k]?.done?" ✓":""}</span>`).join("")}</div>`:""}</div>`:""}
        <div style="display:flex;align-items:center"><div class="pbar" style="flex:1"><i style="width:${pct}%"></i></div><span class="pct">${pct}%</span></div>
        <div class="meta">${meta||"&nbsp;"}</div>
        ${refs?`<div class="refs">${refs}</div>`:""}
        ${(()=>{ const k = ci>=0 ? STAGES[ci] : (!fin ? STAGES[cur] : null); const n = k ? String(it.stages?.[k.k]?.note||"").trim() : ""; return n ? `<div class="rnote ${ci>=0?"cx":""}"><b>Catatan ${esc(k.code)}:</b> ${esc(n)}</div>` : ""; })()}
        <span class="state ${ci>=0?'cancel':fin&&allDocs(it)?'fin':''}">${ci>=0?"Dibatalkan di "+esc(STAGES[ci].code):fin?(allDocs(it)?(isHolderM(it) ? "Tender selesai" : it.method==="Sewaan"?(it.rental && it.rental.done ? "Sewaan selesai" : "Bayaran terkini lengkap"):"Selesai, semua dokumen dimuat naik"):"Langkah selesai, dokumen belum lengkap"):(isHolderM(it) ? "Proses tender" : "Kini di "+esc(STAGES[cur].code)+wait)}</span>
        ${(it.method==="Sewaan" || isHolderM(it)) ? "" : `<span class="docs ${allDocs(it)?'all':''}">Dokumen ${docCount(it)}/${DOC_STEPS.length}</span>`}
      </div>
      ${trackHTML(it)}
    </button>`;
  }).join("");
  el.querySelectorAll(".row").forEach(r=>r.onclick=e=>{ const st = e.target.closest(".st[data-k]"); openDlg(r.dataset.id, st ? st.dataset.k : null); });
}

/* ---------- Items table ---------- */
function itemRowHTML(l={}){
  return `<tr>
    <td><textarea data-i="desc" placeholder="cth. Tp-Link Type-C Hub 3 in 1 UH3020C">${esc(l.desc)}</textarea></td>
    <td><input class="num" data-i="qty" type="text" inputmode="text" autocomplete="off" placeholder="1 atau 10-20" title="Nombor, julat seperti 10-20, atau kosongkan jika anda hanya tahu jumlah harga" value="${esc(l.qty)}"></td>
    <td><input class="num" data-i="unitPrice" type="number" min="0" step="0.01" value="${esc(l.unitPrice)}"></td>
    ${(manualTotal() || isRangeQty(l.qty)) ? `<td class="tot"><input class="num" data-i="total" type="number" min="0" step="0.01" placeholder="Taip jumlah" value="${esc(l.total!=null && l.total!=="" ? l.total : (((Number(l.qty)||0)*(Number(l.unitPrice)||0)) || ""))}" title="Jumlah boleh diubah secara manual"${l.total!=null && l.total!=="" && Number(l.total)!==(Number(l.qty)||0)*(Number(l.unitPrice)||0) ? ' data-manual="1"' : ""}></td>` : `<td class="tot">${money((Number(l.qty)||0)*(Number(l.unitPrice)||0))}</td>`}
    <td><input type="hidden" data-i="use" value="${esc(l.use)}"><input type="hidden" data-i="serials" value="${esc(l.serials)}">${canEdit?'<button type="button" class="mini x" aria-label="Buang barang">✕</button>':''}</td>
  </tr>`;
}
function readItems(){
  return [...document.querySelectorAll("#itemRows tr")].map(tr=>{
    const o={}; tr.querySelectorAll("[data-i]").forEach(i=>o[i.dataset.i]=i.value.trim()); return o;
  }).filter(o=>o.desc||o.qty||o.unitPrice||o.total);
}
function wireItems(){
  document.querySelectorAll("#itemRows tr").forEach(tr=>{
    const bindTotal = ti=>{ ti.oninput = ()=>{ if(ti.value === "") delete ti.dataset.manual; else ti.dataset.manual = "1"; updTotal(); }; ti.onchange = ()=>{ if(ti.value === ""){ delete ti.dataset.manual; upd(); } }; };
    const upd = ()=>{
      const qi = tr.querySelector('[data-i="qty"]'), clean = qi.value.replace(/[^\d.\s\-\u2013\u2014]/g, "");
      if(clean !== qi.value) qi.value = clean;
      const range = isRangeQty(qi.value), q = Number(qi.value) || 0, p = Number(tr.querySelector('[data-i="unitPrice"]').value) || 0;
      const cell = tr.querySelector(".tot"); let ti = tr.querySelector('[data-i="total"]'), need = manualTotal() || range;
      if(need && !ti){ cell.innerHTML = '<input class="num" data-i="total" type="number" min="0" step="0.01" placeholder="Taip jumlah" title="Jumlah boleh diubah secara manual">'; ti = cell.firstElementChild; bindTotal(ti); }
      else if(!need && ti){ cell.textContent = ""; ti = null; }
      if(ti){ if(!ti.dataset.manual) ti.value = (!range && q*p) ? +(q*p).toFixed(2) : ""; } else cell.textContent = money(q*p);
      updTotal();
    };
    tr.querySelectorAll('[data-i="qty"],[data-i="unitPrice"]').forEach(i=>i.oninput = upd);
    { const ti = tr.querySelector('[data-i="total"]'); if(ti) bindTotal(ti); }
    const x=tr.querySelector(".x"); if(x) x.onclick=()=>{ tr.remove(); updTotal(); };
  });
}
function methodFor(t){ t = Number(t)||0; return t<=0 ? "" : t<=5000 ? "Terus kepada Pembekal" : t<=25000 ? "Sebutharga" : "Tender"; }
function updTotal(){ $("#itemTotal").textContent = "Jumlah " + money(itemsTotal(readItems())); syncPicks(); }

/* ---------- Steps ---------- */
function listRowHTML(ph, val, ref, refPh){ return `<div class="lrow"><input type="text" data-l="name" placeholder="${esc(ph||"")}" value="${esc(val||"")}">${refPh!=null?`<input type="text" data-l="ref" class="lref" placeholder="${esc(refPh)}" value="${esc(ref||"")}">`:""}<button type="button" class="mini x" data-list-rm aria-label="Buang">✕</button></div>`; }
function fieldHTML(f, st){
  const v = st[f.k];
  if(f.type==="accepts"){ const l = Array.isArray(st.vendorList) && st.vendorList.length ? st.vendorList : [{}]; return `<div class="full"><div class="f" style="font-size:12.5px;font-weight:600;color:var(--muted);margin-bottom:4px">${esc(mnT("Setiap syarikat menghantar surat sendiri (rujukan dan tarikh berbeza)", "Each company sends its own letter (different reference and dates)"))}</div><div class="accwrap" data-f="vendor" data-type="accepts">${l.map(accRowHTML).join("")}</div><button type="button" class="mini" data-acc-add>+ ${esc(mnT("Tambah syarikat", "Add company"))}</button></div>`; }
  if(f.type==="list"){
    const list = Array.isArray(st[f.k+"List"]) && st[f.k+"List"].length ? st[f.k+"List"] : String(v||"").split(",").map(x=>x.trim()).filter(Boolean).map(name=>({name, ref:""}));
    const refPh = f.refLabel ?? null;
    const head = refPh!=null ? `<div class="lhead"><span>${esc(f.label)}</span><span class="lref">${esc(f.refLabel)}</span><span class="lsp"></span></div>` : `<div class="f" style="font-size:12.5px;font-weight:600;color:var(--muted);margin-bottom:4px">${esc(f.label)}</div>`;
    return `<div class="full">${head}<div class="lwrap" data-f="${f.k}" data-type="list" data-ph="${esc(f.placeholder||"")}"${refPh!=null?` data-refph="${esc(refPh)}"`:""}>${(list.length?list:[{}]).map(x=>listRowHTML(f.placeholder, x.name, x.ref, refPh)).join("")}</div><button type="button" class="mini ladd" data-list-add>+ ${esc(f.addLabel||"Tambah")}</button></div>`;
  }
  if(f.type==="checks"){
    const sel = Array.isArray(v)?v:[];
    return `<div class="full"><div class="f" style="font-size:12.5px;font-weight:600;color:var(--muted);margin-bottom:4px">${esc(f.label)}</div><div class="checks" data-f="${f.k}" data-type="checks">${
      f.options.map(o=>`<label><input type="checkbox" value="${esc(o)}" ${sel.includes(o)?"checked":""}> ${esc((f.labels&&f.labels[o])||o)}</label>`).join("")
    }</div></div>`;
  }
  const lbl = `<label class="f ${f.full?'full':''}">${esc(f.label)}<input data-f="${f.k}" ${f.type?`type="${f.type}"`:""} ${f.type==="number"?'step="0.01" min="0"':""} placeholder="${esc(f.placeholder||"")}"${f.prefix?` data-prefix="${esc(f.prefix)}"`:""}${f.mirror?` readonly data-mirror="${esc(f.mirror)}" title="Diisi secara automatik daripada langkah sebelumnya"`:""} value="${esc((f.type==="month" && v ? String(v).slice(0,7) : v) || f.prefix || "")}"></label>`;
  if(!f.quick) return lbl;
  const opts = (Array.isArray(f.quick) ? f.quick : ["7 Hari","14 Hari","30 Hari","60 Hari","1 Minggu","2 Minggu","1 Bulan","2 Bulan","3 Bulan","6 Bulan"]).map(t=>[t,t]);
  return `<div class="qv">${lbl}<div class="quick" role="group" aria-label="Pilih tempoh sah laku">${opts.map(([k,t])=>`<button type="button" class="qchip" data-quick="${esc(k)}">${esc(t)}</button>`).join("")}</div></div>`;
}
function addPeriod(iso, code){
  const d = new Date(iso+"T00:00:00"), n = parseInt(code,10);
  if(code.endsWith("d")) d.setDate(d.getDate()+n);
  else if(code.endsWith("w")) d.setDate(d.getDate()+7*n);
  else { const day = d.getDate(); d.setDate(1); d.setMonth(d.getMonth()+n); const last = new Date(d.getFullYear(), d.getMonth()+1, 0).getDate(); d.setDate(Math.min(day,last)); }
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
}
function filesHTML(k){
  const list = draftFiles[k]||[];
  const links = list.map((f,i)=>`<span class="file">${String(f.url||"").startsWith("db:") || String(f.url||"").startsWith("data:") ? `<a href="#" data-dl="${k}:${i}" title="Muat turun">${esc(f.name)}</a>` : `<a href="${esc(safeUrl(f.od||f.url))}" target="_blank" rel="noopener noreferrer">${esc(f.name)}</a>`}${f.od?`<a class="od" href="${esc(safeUrl(f.od))}" target="_blank" rel="noopener noreferrer" title="Buka di OneDrive">OneDrive</a>`:""}${canEdit && k==="awardLetter" && /\.(pdf|docx|jpe?g|png|webp)$/i.test(f.name) ? `<button type="button" class="readl" data-readl="${k}:${i}" title="Baca nama syarikat dan rujukan daripada surat ini">Baca surat</button>` : ""}${canEdit?`<button type="button" data-rm="${k}:${i}" aria-label="Buang ${esc(f.name)}">✕</button>`:""}</span>`).join("");
  const up = (canEdit && assets && attachOK(k)) ? `<label class="upl">Lampirkan fail<input type="file" data-up="${k}" accept="${FILE_ACCEPT}" multiple></label>` : "";
  if(!links && !up) return "";
  return `<div class="files">${links}${up}</div>`;
}
/* ---------- Toner purchase: fixed Dokumen Tender + 601 Tender uploads, then the process starts at 602 ---------- */
const TONER_METHOD = "Toner";
/* 2F heads belong to Sekolah, 2A heads to Office. The head follows the purchase type that is chosen. */
function catHeadFor(kind, y, c){
  const rx = kind === "rental" ? /penyewaan/i : /perbelanjaan\s*pejabat/i, code = new RegExp("\\b" + (c === "Office" ? "2A" : "2F") + "\\b", "i");
  const list = headsFor(y, c).filter(h=>rx.test(h.t));
  return list.find(h=>code.test(h.t) && (kind !== "rental" || /komputer/i.test(h.t))) || list.find(h=>code.test(h.t)) || list[0] || null;
}
function catHeadInfo(kind, y){
  const cur = kind === "rental" ? "Sekolah" : (($("#frm").category && $("#frm").category.value) || "");   // rental exists under School (2F) only
  for(const c of (cur ? [cur] : CATS)){ const h = catHeadFor(kind, y, c); if(h) return {c, h}; }
  return null;
}
function tonerHeadFor(y){ return catHeadInfo("toner", y); }
function headSync(){
  const f = $("#frm"), m = f.method.value; if(m !== TONER_METHOD && m !== RENTAL_METHOD) return; if(m === RENTAL_METHOD && draftBill) return;
  if(m === RENTAL_METHOD) f.category.value = "Sekolah";
  const y = f.budgetYear.value || curYear(), r = catHeadInfo(m === TONER_METHOD ? "toner" : "rental", y), c = f.category.value || "Sekolah";
  buildBudgetSelect(r ? r.h.t : (m === RENTAL_METHOD && c === "Sekolah" ? RENTAL_HEAD : ""));
  if(r && f.approvedBudget) f.approvedBudget.value = r.h.amt;
  $("#budgetHead").dispatchEvent(new Event("change")); syncPicks();
}
/* ---------- Tender first (Toner / Rental), then Toner orders as linked purchases that start at 602 ---------- */
let draftBill = "", draftTelco = "", draftNext = "", draftKind = "", tonerDraft = {}, draftLink = {};
function isAuto601(d){ return !!d && (d.method === "Sewaan" || isOrderM(d)); }
function rentalHasData(it){ const r = (it && it.rental) || {}; return !!(r.start || r.term || Number(r.laptopUnits) || Number(r.desktopUnits) || (r.extras || []).some(x=>x && (x.name || x.units || x.price)) || rentalPaymentsOf(r).some(p=>p && (p.from || p.to || p.indentRef || p.doRef || p.invRef))); }
function tenderUnlocked(it){ return minitOk(it); }
function nextOf(it){ return (it && it.next) || ""; }
function tenderTop(it){
  return minitHTML(it) + tenderHTML(it);
}
function leaseKindHTML(it){
  const k = it.leaseKind || "", opt = (v, ms, en)=>`<label class="chk nx"><input type="checkbox" data-lk="${v}" ${k === v ? "checked" : ""}> ${esc(mnT(ms, en))}</label>`;
  return `<div class="minit-box next-box"><strong>${esc(mnT("Jenis sewaan untuk pembelian tahun ini", "Type of lease for this year's purchase"))}</strong><p>${esc(k === "existing" ? mnT("Sewaan sedia ada: tiada proses tender atau 601 baharu. Muat naik dokumen sedia ada dan rekod bayaran tahun ini sahaja.", "Existing leasing: no new tender or 601 process. Upload the existing documents and record this year's payments only.") : mnT("Tandakan satu untuk meneruskan.", "Tick one to continue."))}</p><div class="nx-row">${opt("existing", "Sewaan Sedia Ada", "Existing Leasing")}${opt("new", "Sewaan Baharu", "New Leasing")}</div></div>`;
}
function nextHTML(it){
  return "";   // no choice box: Toner goes to toner orders, Rental goes to rental payments
  const ok = tenderUnlocked(it), nx = nextOf(it);
  const opt = (v, ms, en)=>`<label class="chk nx${ok ? "" : " off"}"><input type="checkbox" data-nx="${v}" ${nx === v ? "checked" : ""} ${ok ? "" : "disabled"}> ${esc(mnT(ms, en))}</label>`;
  return `<div class="minit-box next-box"><strong>${esc(mnT("Langkah seterusnya selepas tender", "Next step after the tender"))}</strong><p>${esc(ok ? mnT("Tender selesai. Tandakan satu untuk meneruskan.", "The tender is complete. Tick one to continue.") : mnT("Lengkapkan semua langkah tender (tanda Selesai) dahulu.", "Complete every tender step (tick Done) first."))}</p><div class="nx-row">${opt("Sewaan", "Sewaan Tahunan / Bulanan", "Yearly / Monthly Rental")}${opt("Toner", "Pembelian Toner", "Toner Purchase")}</div></div>`;
}
function tvRowHTML(v){
  v = v || {}; const model = v.model != null || v.brand != null ? (v.model || "") : (v.type || "");
  return `<div class="tv-row"><input type="text" data-tv="name" value="${esc(v.name || "")}" placeholder="${esc(mnT("Nama pembekal", "Supplier name"))}"><input type="text" data-tv="brand" value="${esc(v.brand || "")}" placeholder="${esc(mnT("Jenama toner (cth. HP)", "Toner brand (e.g. HP)"))}"><input type="text" data-tv="model" value="${esc(model)}" placeholder="${esc(mnT("Model toner (cth. 26A)", "Toner model (e.g. 26A)"))}"><button type="button" class="mini tv-del" aria-label="${esc(mnT("Buang", "Remove"))}">✕</button></div>`;
}
function tvTypeOf(v){ return [v.brand, v.model].map(x=>String(x || "").trim()).filter(Boolean).join(" ") || String(v.type || "").trim(); }
function tonerRead(){
  const box = $("#tonerBox"); if(!box) return null;
  const vendors = [...box.querySelectorAll(".tv-row")].map(r=>{ const g = k=>r.querySelector(`[data-tv="${k}"]`).value.trim(), o = {name: g("name"), brand: g("brand"), model: g("model")}; o.type = tvTypeOf(o); return o; }).filter(v=>v.name || v.brand || v.model);
  const vt = box.querySelector("#tvValid"); return {vendors, validTo: vt ? vt.value : ""};
}
function tonerValidTo(it){ const t = (it && it.toner) || {}; if(t.validTo) return t.validTo; const y = (it && it.budgetYear) || curYear(); return y + "-12-31"; }
function tonerExpired(it){ const v = tonerValidTo(it); return !!v && v < today(); }
function tonerTender(it){ return it && it.tenderId ? (items.find(x=>x.id === it.tenderId) || null) : null; }
function tonerVendors(it){
  const t = tonerTender(it); let v = ((t && t.toner && t.toner.vendors) || (it && it.tenderVendors) || []).filter(x=>x && x.name).map(x=>({...x}));
  if(t) awardedOf(t).forEach(n=>{ if(!v.some(x=>String(x.name).trim().toLowerCase() === n.toLowerCase())) v.push({name: n}); });
  if(!v.length && t){ const n = vendorVal(t); if(n) v = [{name: n}]; }
  return v;
}
function tonerLinkHTML(it){
  const t = tonerTender(it), tt = t, title = (t && t.title) || (it && it.tenderTitle) || "", v = tonerVendors(it), vgrp = []; v.forEach(x=>{ let g = vgrp.find(y=>y.name.toLowerCase() === String(x.name).toLowerCase()); if(!g) vgrp.push(g = {name: x.name, types: []}); const ty = tvTypeOf(x); if(ty && !g.types.includes(ty)) g.types.push(ty); });
  return `<div class="minit-box toner-box"><strong>${esc(mnT("Pesanan Toner", "Toner Order"))}</strong><p>${title ? esc(mnT("Tender: ", "Tender: ")) + `<b>${esc(title)}</b>. ` : esc(mnT("Tiada tender dipautkan. ", "No tender linked. "))}${t && t.stages && t.stages.s601 && (t.stages.s601.files || []).length ? esc(mnT("601 rujukan: ", "601 reference: ")) + `<b>${esc(t.stages.s601.files.map(f=>f.name).join(", "))}</b>. ` : ""}${esc(mnT("Pesanan bermula dari 602. Pilih pembekal daripada syarikat tender.", "The order starts from 602. Choose the supplier from the tender companies."))}</p>
    ${tt && tonerExpired(tt) ? `<p class="r-note" style="color:#e0a030"><b>${esc(mnT("Tender ini telah tamat tempoh (" + fmtDate(tonerValidTo(tt)) + "). Buat tender toner baharu untuk tahun ini.", "This tender has expired (" + fmtDate(tonerValidTo(tt)) + "). Create a new toner tender for this year."))}</b></p>` : ""}
    ${v.length ? `<div class="quick" role="group" aria-label="${esc(mnT("Pembekal tender", "Tender suppliers"))}">${vgrp.map(x=>`<button type="button" data-tvpick="${esc(x.name)}">${esc(x.name)}${x.types.length ? " · " + esc(x.types.join(", ")) : ""}</button>`).join("")}</div>` : ""}
    <datalist id="tvList">${v.map(x=>`<option value="${esc(x.name)}">`).join("")}</datalist></div>`;
}
function tonerOrdersHTML(it){
  const t = it.toner || tonerDraft || {}, tid = editingId;
  let vs = (t.vendors && t.vendors.length) ? t.vendors.map(v=>({...v})) : [];
  awardedOf(it).forEach(n=>{ if(!vs.some(v=>String(v.name||"").trim().toLowerCase() === n.toLowerCase())){ const e = vs.find(v=>!String(v.name||"").trim()); if(e) e.name = n; else vs.push({name: n}); } });
  if(!vs.length){ const n = vendorVal(it); vs = [{name: n || ""}]; }
  const orders = tid ? items.filter(x=>x.tenderId === tid).sort((a,b)=>(b.created || 0) - (a.created || 0)) : [];
  const ordRow = o=>{ const si = stageIndex(o), fin = si === STAGES.length; return `<button type="button" class="tn-order" data-open-order="${esc(o.id)}"><b>${esc(o.title || mnT("Tanpa tajuk", "Untitled"))}</b><span>${esc(o.supplier || "")}</span><em class="${fin ? "ok" : ""}">${esc(fin ? mnT("Selesai", "Completed") : STAGES[si].code)}</em></button>`; };
  const vt = tonerValidTo({...it, toner: t}), exp = vt < today();
  return `<div class="minit-box tn-box" id="tonerBox"><strong>${esc(mnT("Pembelian Toner", "Toner Purchase"))}</strong>
    <p class="r-note">${esc(mnT("Setiap pembelian toner ialah pembelian berasingan yang bermula dari 602. Senaraikan syarikat berjaya beserta jenama dan model toner mereka. Tender toner sah sehingga hujung tahun dan perlu dibuat semula setiap tahun.", "Every toner purchase is a separate purchase that starts at 602. List the awarded companies with their toner brand and model. A toner tender is valid until the end of the year and must be tendered again every year."))}</p>
    <p class="r-note">${esc(mnT("601 bertandatangan (rujukan): ", "Signed 601 (reference): "))}<b>${esc(((it.stages && it.stages.s601 && it.stages.s601.files) || (draftFiles.s601 || [])).map(f=>f.name).join(", ") || mnT("belum dimuat naik", "not uploaded yet"))}</b></p>
    <label class="f tv-valid">${esc(mnT("Sah sehingga", "Valid until"))}<input type="date" id="tvValid" value="${esc(vt)}"></label>
    ${exp ? `<p class="r-note" style="color:#e0a030"><b>${esc(mnT("Tender ini telah tamat tempoh. Pesanan baharu tidak dibenarkan. Buat tender toner baharu.", "This tender has expired. New orders are not allowed. Create a new toner tender."))}</b></p>` : ""}
    <h4 class="r-h">${esc(mnT("Pembekal berjaya, jenama dan model toner", "Awarded suppliers, toner brand and model"))}</h4>
    <div class="tv-bulk"><button type="button" class="btn" id="tvUp">${esc(mnT("Muat naik senarai (Excel / CSV)", "Upload list (Excel / CSV)"))}</button><button type="button" class="btn" id="tvTpl">${esc(mnT("Muat turun templat", "Download template"))}</button><input type="file" id="tvFile" accept=".xlsx,.csv,.tsv,.txt,text/csv" hidden><small>${esc(mnT("Lajur: Syarikat, Jenama, Model. Baris baharu ditambah, yang sama diabaikan.", "Columns: Company, Brand, Model. New rows are added, duplicates are skipped."))}</small></div>
    <div class="tv-head"><span>${esc(mnT("Syarikat", "Company"))}</span><span>${esc(mnT("Jenama", "Brand"))}</span><span>${esc(mnT("Model", "Model"))}</span><span></span></div>
    <div id="tvRows">${vs.map(tvRowHTML).join("")}</div>
    <button type="button" class="btn r-add" id="tvAdd">${esc(mnT("+ Tambah baris", "+ Add row"))}</button>
    <h4 class="r-h">${esc(mnT("Pesanan toner", "Toner orders"))} (${orders.length})</h4>
    <div class="tn-orders">${orders.length ? orders.map(ordRow).join("") : `<p class="s6f-none">${esc(mnT("Belum ada pesanan.", "No orders yet."))}</p>`}</div>
    <button type="button" class="btn primary" id="tnNew">${esc(mnT("+ Pesanan toner baharu", "+ New toner order"))}</button>
    <div class="items-slot" hidden></div></div>`;
}
/* bulk upload of awarded companies, toner brand and model: Excel (.xlsx), CSV or tab separated text */
function xlsxCol(ref){ let n = 0; for(const c of String(ref).replace(/\d+/g, "")) n = n * 26 + c.charCodeAt(0) - 64; return n - 1; }
async function readXlsxRows(buf){
  const files = await unzipBytes(buf), dec = new TextDecoder(), get = n=>{ const f = files.find(x=>x.name === n); return f ? dec.decode(f.data) : ""; };
  const dom = s=>new DOMParser().parseFromString(s, "application/xml");
  const sst = [...dom(get("xl/sharedStrings.xml")).getElementsByTagName("si")].map(si=>[...si.getElementsByTagName("t")].map(t=>t.textContent).join(""));
  const name = (files.map(f=>f.name).filter(n=>/^xl\/worksheets\/sheet\d+\.xml$/.test(n)).sort()[0]) || "xl/worksheets/sheet1.xml";
  const rows = [];
  [...dom(get(name)).getElementsByTagName("row")].forEach(r=>{ const row = []; [...r.getElementsByTagName("c")].forEach(c=>{ const i = xlsxCol(c.getAttribute("r") || "A1"), t = c.getAttribute("t"); let v = ""; if(t === "s"){ const x = c.getElementsByTagName("v")[0]; v = x ? sst[+x.textContent] || "" : ""; } else if(t === "inlineStr") v = [...c.getElementsByTagName("t")].map(x=>x.textContent).join(""); else { const x = c.getElementsByTagName("v")[0]; v = x ? x.textContent : ""; } row[i] = String(v).trim(); }); rows.push(Array.from(row, x=>x || "")); });
  return rows;
}
function tvRowsFromTable(rows){
  rows = rows.filter(r=>r && r.some(x=>String(x || "").trim()));
  if(!rows.length) return [];
  const low = rows[0].map(x=>String(x || "").toLowerCase());
  const fi = rx=>low.findIndex(x=>rx.test(x));
  let ci = fi(/syarikat|company|pembekal|supplier|vendor|nama/), bi = fi(/jenama|brand/), mi = fi(/model|jenis|type/);
  const hasHead = ci >= 0 || bi >= 0 || mi >= 0;
  if(hasHead){ rows = rows.slice(1); if(ci < 0) ci = [0, 1, 2].find(i=>i !== bi && i !== mi); } else { ci = 0; bi = 1; mi = 2; }
  const out = []; let last = "";
  rows.forEach(r=>{ let n = String(r[ci] || "").trim(); if(!n) n = last; else last = n; const b = bi >= 0 ? String(r[bi] || "").trim() : "", m = mi >= 0 ? String(r[mi] || "").trim() : ""; if(n && (b || m || String(r[ci] || "").trim())) out.push({name: n, brand: b, model: m, type: [b, m].filter(Boolean).join(" ")}); });
  return out;
}
async function tvImport(file){
  let rows;
  try{
    if(/\.xlsx$/i.test(file.name)) rows = await readXlsxRows(await file.arrayBuffer());
    else { const txt = await file.text(); rows = /\t/.test(txt.split(/\r?\n/)[0] || "") ? txt.split(/\r?\n/).map(l=>l.split("\t")) : parseCsv(txt); }
  }catch(e){ toast(mnT("Fail tidak dapat dibaca. Gunakan Excel (.xlsx) atau CSV.", "Could not read the file. Use Excel (.xlsx) or CSV.")); return; }
  const list = tvRowsFromTable(rows); if(!list.length){ toast(mnT("Tiada baris dijumpai. Lajur: Syarikat, Jenama, Model.", "No rows found. Columns: Company, Brand, Model.")); return; }
  const box = $("#tonerBox"), rowsEl = $("#tvRows"), key = v=>[v.name, v.brand, v.model].map(x=>String(x || "").trim().toLowerCase()).join("|");
  const cur = (tonerRead() || {vendors: []}).vendors, seen = new Set(cur.map(key));
  const keep = cur.filter(v=>v.name || v.brand || v.model); let added = 0;
  list.forEach(v=>{ if(!seen.has(key(v))){ seen.add(key(v)); keep.push(v); added++; } });
  // a company that only had a bare name row gives way to its detailed rows
  const detailed = new Set(keep.filter(v=>v.brand || v.model).map(v=>v.name.toLowerCase()));
  const final = keep.filter(v=>v.brand || v.model || !detailed.has(v.name.toLowerCase()));
  rowsEl.innerHTML = (final.length ? final : [{}]).map(tvRowHTML).join("");
  toast(mnT(`${added} baris ditambah daripada ${file.name}. Tekan Simpan.`, `${added} rows added from ${file.name}. Press Save.`), 6000);
}
function tvTemplate(){
  const csv = "Syarikat,Jenama,Model\nContoh Syarikat A,HP,26A\nContoh Syarikat A,HP,83A\nContoh Syarikat B,Canon,337\nContoh Syarikat C,Lexmark,MS421\nContoh Syarikat D,Ricoh,SP 311\n";
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob(["﻿" + csv], {type: "text/csv"})); a.download = "templat-pembekal-toner.csv"; document.body.appendChild(a); a.click(); setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove(); }, 500);
}
async function tonerSaveThen(fn){
  const f = $("#frm");
  if(!f.title.value.trim()){ f.title.focus(); toast(mnT("Masukkan tajuk tender dahulu.", "Enter the tender title first.")); return; }
  if(!editingId) editingId = "p" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const keep = draftFromForm(), tid = editingId;
  await save();
  if($("#dlg").open) return;
  fn(keep, tid);
}
function tonerWire(){
  document.querySelectorAll("#steps [data-nx]").forEach(cb=>cb.onchange=()=>{
    if(!cb.checked){ cb.checked = true; return; }
    const v = cb.dataset.nx; draftNext = v; const f = $("#frm");
    if(f.method.value !== v){ const t = document.querySelector(`#frm .seg[data-pick="method"] [data-v="${v}"]`); if(t){ t.click(); return; } }
    refreshSteps();
  });
  document.querySelectorAll("#steps [data-lk]").forEach(cb=>cb.onchange=()=>{ if(!cb.checked){ cb.checked = true; return; } draftKind = cb.dataset.lk; refreshSteps(); });
  document.querySelectorAll("#steps [data-tvpick]").forEach(b=>b.onclick=()=>{ const sp = document.querySelector('#steps input[name="supplier"]'); if(sp){ sp.value = b.dataset.tvpick; sp.dispatchEvent(new Event("input", {bubbles: true})); } });
  const box = $("#tonerBox"); if(!box) return;
  const rows = $("#tvRows");
  $("#tvAdd").onclick = ()=>{ rows.insertAdjacentHTML("beforeend", tvRowHTML({})); rows.lastElementChild.querySelector("input").focus(); };
  $("#tvUp").onclick = ()=>$("#tvFile").click();
  $("#tvFile").onchange = e=>{ const f = e.target.files[0]; if(f) tvImport(f); e.target.value = ""; };
  $("#tvTpl").onclick = tvTemplate;
  rows.onclick = e=>{ const x = e.target.closest(".tv-del"); if(!x) return; const r = x.closest(".tv-row"); if(rows.children.length > 1) r.remove(); else r.querySelectorAll("input").forEach(i=>i.value = ""); };
  $("#tnNew").onclick = ()=>{ const vt = $("#tvValid") && $("#tvValid").value; if(vt && vt < today()){ toast(mnT("Tender toner ini telah tamat tempoh. Buat tender toner baharu untuk tahun ini.", "This toner tender has expired. Create a new toner tender for this year."), 8000); return; } tonerSaveThen((d, tid)=>{ openDlg(null, null, {method: "TonerOrder", tenderId: tid, tenderTitle: d.title, tenderVendors: (d.toner && d.toner.vendors) || [], category: d.category, budgetYear: d.budgetYear, budgetHead: d.budgetHead, approvedBudget: d.approvedBudget, forWho: d.forWho}); }); };
  box.querySelectorAll("[data-open-order]").forEach(b=>b.onclick=()=>tonerSaveThen(()=>openDlg(b.dataset.openOrder)));
}
function tonerAuto(){
  const f = $("#frm"), y = f.budgetYear.value || curYear(), r = tonerHeadFor(y);
  if(r){ f.category.value = r.c; buildBudgetSelect(r.h.t); if(f.approvedBudget && !String(f.approvedBudget.value).trim()) f.approvedBudget.value = r.h.amt; $("#budgetHead").dispatchEvent(new Event("change")); }
  syncPicks();
}
function stepsHTML(it){
  if(isLeaseChoose(it)) return leaseKindHTML(it) + (it.leaseKind === "existing" ? rentalHTML(it) : `<div class="items-slot" hidden></div>`);
  if(isLeaseNew(it) && it.method === "Sewaan") it = {...it, leaseKind: "new"};
  if(isTenderFirst(it)){
    const show = tenderUnlocked(it);
    return (isLeaseNew(it) ? leaseKindHTML(it) : "") + (isHolderM(it) ? stageCard(it, STAGES[0], 0, 0, false) : "") + tenderTop(it) + nextHTML(it) + (show ? (it.method === "Sewaan" ? rentalHTML(it) : tonerOrdersHTML(it)) : `<div class="items-slot" hidden></div>`);
  }
  if(it && it.method === "Sewaan") return rentalHTML(it);
  const cur = stageIndex(it);
  const toner = isOrderM(it);
  return (toner ? tonerLinkHTML(it) : minitHTML(it) + tenderHTML(it)) + STAGES.map((s,i)=>stageCard(it, s, i, cur, toner)).join("") + partsHTML(it);
}
/* ---------- Indent ready: ask whether the vendor has been informed; if not, warn and keep a reminder on the card ---------- */
let indAsking = false;
function indentAsk(){
  const x = draftExtra.indent || {}; if(indAsking || x.vendorInformed === true) return;
  indAsking = true;
  const d = document.createElement("dialog");
  d.style.cssText = "max-width:min(460px,92vw);width:100%;padding:22px;border:1px solid var(--line);border-radius:14px;background:var(--surface);color:var(--ink)";
  const btn = "padding:10px 22px;border-radius:10px;border:1px solid var(--line);font-weight:700;cursor:pointer;font-size:14.5px;";
  const show = (title, msg, btns)=>{ d.innerHTML = `<h3 style="margin:0 0 8px;font-size:18px"></h3><p style="margin:0 0 18px;line-height:1.5"></p><div style="display:flex;gap:10px;justify-content:flex-end"></div>`; d.querySelector("h3").textContent = title; d.querySelector("p").textContent = msg; btns.forEach(([t, f, pri])=>{ const b = document.createElement("button"); b.type = "button"; b.style.cssText = btn + (pri ? "background:var(--accent);color:#06140c;border-color:var(--accent)" : "background:none;color:var(--ink)"); b.textContent = t; b.onclick = f; d.querySelector("div").appendChild(b); }); };
  const close = ()=>{ indAsking = false; try{ d.close(); }catch(e){} d.remove(); refreshSteps(); };
  const set = v=>{ (draftExtra.indent ||= {}).vendorInformed = v; };
  d.addEventListener("cancel", e=>{ e.preventDefault(); });
  show(mnT("Indent sedia", "Indent ready"), mnT("Indent sudah sedia. Sudahkah anda memaklumkan kepada vendor?", "Indent is ready. Have you already informed the vendor?"), [
    [mnT("Tidak", "No"), ()=>{ set(false); show(mnT("Amaran", "Warning"), mnT("Vendor mesti dimaklumkan bahawa Indent sudah dikeluarkan. Sila maklumkan vendor secepat mungkin.", "The vendor must be told that the Indent has already been issued. Please inform the vendor as soon as possible."), [[mnT("Faham", "Understood"), close, true]]); }],
    [mnT("Ya", "Yes"), ()=>{ set(true); close(); }, true]
  ]);
  document.body.appendChild(d); d.showModal();
}
/* ---------- Partial delivery / partial invoice: ticking either adds another DO + Invoice part (do2/inv2, do3/inv3 ...) ---------- */
const PART_MAX = 10;
const partK = (base, n)=> n <= 1 ? base : base + n;
function partsOf(stages){ const st = stages || {}; let n = 1; while(n < PART_MAX && ((st[partK("do", n)] || {}).partial || (st[partK("inv", n)] || {}).partial)) n++; return n; }
function partStep(base, n){ const b = STAGES.find(x=>x.k === base); return n <= 1 ? b : {...b, k: partK(base, n)}; }
const ordOf = n=>n + (["th", "st", "nd", "rd"][(n % 100 >= 11 && n % 100 <= 13) ? 0 : (n % 10 < 4 ? n % 10 : 0)]);
const partName = (base, n)=>ordOf(n) + " " + (base === "do" ? "Delivery Order" : "Invoice");
function partLabel(it, s){ const m = /^(do|inv)(\d*)$/.exec(s.k); if(!m) return s.code; const n = +m[2] || 1; return n === 1 && partsOf(it.stages) < 2 ? s.code : partName(m[1], n); }
function invTotal(it){ const st = (it && it.stages) || {}; let t = 0; for(let p = 1; p <= partsOf(st); p++) t += Number((st[partK("inv", p)] || {}).amount || 0); return t; }
function partsOk(it){ const st = (it && it.stages) || {}; for(let p = 2; p <= partsOf(st); p++) for(const b of ["do", "inv"]){ const x = st[partK(b, p)] || {}; if(!x.done || !(x.files || []).length) return false; } return true; }
function partTickHTML(k, st){
  const m = /^(do|inv)\d*$/.exec(k); if(!m) return "";
  const dl = m[1] === "do";
  const lab = dl ? mnT("Penghantaran Separa (Partial Delivery)", "Partial Delivery") : mnT("Invois Separa (Partial Invoice)", "Partial Invoice");
  const det = dl ? mnT("Butiran penghantaran separa", "Partial delivery details") : mnT("Butiran invois separa", "Partial invoice details");
  const ph = dl ? mnT("cth. 5 daripada 10 unit dihantar, baki menyusul", "e.g. 5 of 10 units delivered, balance to follow") : mnT("cth. Invois 50% pertama", "e.g. first 50% invoice");
  return `<label class="chk vo-tick full"><input type="checkbox" data-f="partial" ${st.partial ? "checked" : ""}> ${esc(lab)}</label>` + (st.partial ? `<label class="f full">${esc(det)}<input data-f="partialNote" placeholder="${esc(ph)}" value="${esc(st.partialNote)}"></label>` : "");
}
function partsHTML(it){
  const n = partsOf(it.stages); if(n < 2) return "";
  const di = STAGES.findIndex(x=>x.k === "do"), ii = STAGES.findIndex(x=>x.k === "inv");
  let h = "";
  for(let p = 2; p <= n; p++) h += stageCard(it, partStep("do", p), di, -1, false) + stageCard(it, partStep("inv", p), ii, -1, false);
  const tot = invTotal(it), ind = Number(it.stages?.indent?.amount || 0);
  if(tot > 0 || ind > 0) h += `<div class="gap">${esc(mnT("Jumlah semua invois", "Total of all invoices"))}: B$ ${tot.toFixed(2)}${ind > 0 ? ` ${esc(mnT("daripada Indent", "of Indent"))} B$ ${ind.toFixed(2)} (${esc(mnT("baki", "balance"))} B$ ${(ind - tot).toFixed(2)})` : ""}</div>`;
  return h;
}
function stageCard(it, s, i, cur, toner){
    if(toner && s.k === "s601") return "";
    let st = it.stages?.[s.k] || {};
    if(AUTO_DATE_STEPS.includes(s.k) && !st.done && !st.cancelled && (!st.date || st.dateAuto)){ st = {...st, date: today(), dateAuto: true}; (draftExtra[s.k] ||= {}).dateAuto = true; }
    const cls = st.cancelled ? "cancel" : st.done ? "done" : (i===cur ? "now" : "");
    let gap = "";
    const ed = s.k === "indent" && st.pdDate ? st.pdDate : st.date; if(st.done && ed){ const prev = lastDate(it,i); if(prev){ const d=daysBetween(prev,ed); if(d>=0) gap = `Mengambil masa ${d} hari selepas langkah sebelumnya.`; } }
    return `<div class="step ${cls}" data-k="${s.k}">
      <span class="dot">${st.done||st.cancelled?"":(toner?i:i+1)}</span>
      <div class="card">
        <div class="card-top">
          <strong>${esc(partLabel(it, s))}<small>${esc(s.what)}</small></strong>
          ${toner && (s.k==="s602" || s.k==="t607") ? `<button type="button" class="btn mini r-print" data-tprint="${s.k==="s602"?"602":"607"}">${s.k==="s602"?"Cetak Borang 602":"Cetak T-607"}</button>` : ""}
          <span class="chks"><label class="chk"><input type="checkbox" data-f="done" ${st.done?"checked":""}> ${"Selesai"}</label>${/^(do|inv)\d+$/.test(s.k) ? "" : `<label class="chk cancel"><input type="checkbox" data-f="cancelled" ${st.cancelled?"checked":""}> Batal</label>`}</span>
        </div>
        <div class="fields">
          ${toner && s.k==="s602" ? `<div class="items-slot full"></div><label class="f full">Ulasan mengenai keperluan / penyediaan kerja<textarea name="notes" rows="3">${esc(it.notes)}</textarea></label>` : ""}
          ${s.k==="s601" ? `<div class="items-slot full"></div><label class="f full">Ulasan mengenai keperluan / penyediaan kerja<textarea name="notes" rows="4">${esc(it.notes)}</textarea></label>` : ""}
 ${s.k==="s601" && needsMinit(it) ? XKINDS.map(K=>`<label class="chk vo-tick full"><input type="checkbox" data-f="${K.on}" ${st[K.on]?"checked":""}> ${K.tick}</label>`).join("") : ""} ${s.k==="s601" ? apprBoxHTML() : ""} ${s.k==="s601" ? s601FilesHTML(isHolderM(it)) : ""} ${s.k==="s602" ? `<label class="f">Nama Syarikat<input name="supplier"${toner ? ' list="tvList"' : ""} value="${esc(supplierVal(it))}"></label><label class="f">No Sijil Pembekal<input name="supplierCert" placeholder="cth. YSHHB/SP/260017" value="${esc(it.supplierCert || CERT_PREFIX)}"></label>` : ""}
          ${s.fields.map(f0=>{ let f = f0, sv = st;
            if(f0.prefixFn){ f = {...f0, prefix: f0.prefixFn(it)}; const cur = String(st[f0.k]||"").trim().toUpperCase(); if(/^YSHHB-PO-(S-|M-)?$/.test(cur)) sv = {...st, [f0.k]: ""}; }
            if(/^inv\d*$/.test(s.k) && f0.k==="date" && !st.date && it.stages?.[s.k.replace("inv", "do")]?.date) sv = {...st, date: it.stages[s.k.replace("inv", "do")].date};
            if(/^inv\d*$/.test(s.k) && f0.k==="amount" && (s.k !== "inv" || st.partial || partsOf(it.stages) > 1)){ f = {...f, mirror: undefined, label: "Jumlah Invois (B$)"}; }
            return fieldHTML(f, f.mirror ? {...sv, [f.k]: mirrorVal(it, f.mirror)} : (f.def && !sv[f.k]) ? {...sv, [f.k]: it[f.def]||""} : sv); }).join("")}
          ${s.k === "indent" && st.vendorInformed === false && (st.done || (st.files || []).length || (draftFiles.indent || []).length) ? `<div class="full" style="color:var(--now);font-weight:700;display:flex;gap:10px;align-items:center;flex-wrap:wrap">\u26A0 ${esc(mnT("Vendor belum dimaklumkan bahawa Indent sudah dikeluarkan.", "The vendor has not yet been told the Indent is issued."))} <button type="button" class="btn mini" data-vinf>${esc(mnT("Vendor sudah dimaklumkan", "Vendor informed"))}</button></div>` : ""}
          ${partTickHTML(s.k, st)}
          ${officerFieldHTML(s.k, st)}
          <label class="f full">${"Catatan"}<input data-f="note" value="${esc(st.note)}"></label>
        </div>
        ${s.k==="s601" ? "" : filesHTML(s.k)}
        ${gap?`<div class="gap">${gap}</div>`:""}
      </div>
    </div>` + (s.k==="s601" ? voHTML(it, st) : "") + (st.cancelled && !/\d$/.test(s.k) ? boxHTML(CANCEL, it) : "");
}
function readSteps(){
  const out = {};
  document.querySelectorAll("#steps .step").forEach(el=>{
    const o = {};
    el.querySelectorAll("[data-f]").forEach(inp=>{
      if(inp.dataset.type==="accepts"){ const rows = [...inp.querySelectorAll(".acc-row")].map(r=>{ const g = k=>(r.querySelector(`[data-a="${k}"]`)?.value || "").trim(); return {name: g("name"), ref: g("ref"), date: g("date"), recv: g("recv")}; }).filter(x=>x.name || x.ref || x.date || x.recv); o.vendor = rows.map(x=>x.name).filter(Boolean).join(", "); o.vendorList = rows; o.ref = (rows[0] && rows[0].ref) || ""; o.date = (rows[0] && rows[0].date) || ""; o.receivedDate = (rows[0] && rows[0].recv) || ""; }
      else if(inp.dataset.type==="list"){ const rows = [...inp.querySelectorAll(".lrow")].map(r=>({name:(r.querySelector('[data-l="name"]')?.value||"").trim(), ref:(r.querySelector('[data-l="ref"]')?.value||"").trim()})).filter(x=>x.name||x.ref); o[inp.dataset.f]=rows.map(x=>x.name).filter(Boolean).join(", "); o[inp.dataset.f+"List"]=rows; }
      else if(inp.dataset.type==="vitems") o.lines = [...inp.querySelectorAll(".vo-rows tr")].map(tr=>{ const r = {}; tr.querySelectorAll("[data-i]").forEach(i=>r[i.dataset.i] = i.value.trim()); return r; }).filter(r=>r.desc || r.qty || r.unitPrice || r.total);
 else if(inp.dataset.type==="checks") o[inp.dataset.f]=[...inp.querySelectorAll("input:checked")].map(c=>c.value);
      else if(inp.type==="checkbox") o[inp.dataset.f]=inp.checked;
      else { let v = inp.value.trim(); if(inp.dataset.prefix && (v.toUpperCase()===inp.dataset.prefix.toUpperCase() || /^YSHHB-PO-(S-|M-)?$/i.test(v))) v = ""; o[inp.dataset.f]=v; }
    });
    o.files = draftFiles[el.dataset.k]||[];
    out[el.dataset.k]={...(draftExtra[el.dataset.k]||{}), ...o};
  });
  return out;
}
function draftFromForm(){
  const f = $("#frm"), d = {};
  GENERAL.forEach(n=>d[n]=f[n] ? f[n].value.trim() : "");
  d.division = DIVISION;
  if((d.supplierCert||"").trim().toUpperCase() === CERT_PREFIX) d.supplierCert = "";
  d.position = POSITION;
  d.requester = REQUESTER;
  d.lines = readItems();
  d.stages = readSteps();
  if(d.method === RENTAL_METHOD) rentalApply(d); else rentalBackup(d);
  d.telco = isTelcoHead(d.budgetHead) ? draftTelco : "";
  d.tenderFirst = (d.method === "Toner" || d.method === "Sewaan") && curTenderFirst(); d.next = draftNext; if(d.method === "Sewaan" && d.tenderFirst) d.leaseKind = draftKind; else delete d.leaseKind;
  if(draftLink.tenderId){ d.tenderId = draftLink.tenderId; d.tenderTitle = draftLink.tenderTitle || ""; d.tenderVendors = draftLink.tenderVendors || []; }
  if(isOrderM(d)){ const s6 = d.stages.s601 || {}; d.stages.s601 = {...s6, done:true, date:(d.stages.s602 && d.stages.s602.date) || s6.date || "", toner:true}; }
  if(isHolderM(d)){ STAGES.forEach(x=>{ if(!d.stages[x.k]) d.stages[x.k] = {}; }); d.toner = tonerRead() || tonerDraft; }
  [...MINIT_KEYS, ...BOXES.map(B=>B.k), "vo601", "tb601", "cancelMinit"].forEach(k=>{ if(!d.stages[k] && draftExtra[k] && Object.keys(draftExtra[k]).length) d.stages[k] = {...draftExtra[k], files: draftFiles[k]||[]}; });
  if((draftFiles.req601||[]).length) d.stages.req601 = {files: draftFiles.req601};
  return d;
}
function refreshSteps(){ const d = draftFromForm(); if(d.stages.cancelMinit) draftExtra.cancelMinit = {...d.stages.cancelMinit}; syncPicks(); $("#steps").innerHTML = stepsHTML(d); wireSteps(); updDocProg(d); updDocBtns(); }
function mirrorVal(it, path){
  if(path==="@supplier") return supplierVal(it);
  if(path.startsWith("@")) return it[path.slice(1)] || "";
  const [sk, fk] = path.split(".");
  const f = STAGES.find(s=>s.k===sk)?.fields.find(x=>x.k===fk);
  if(f && f.mirror) return mirrorVal(it, f.mirror);
  return (it.stages?.[sk] || {})[fk] || "";
}
const ITEMS_BLOCK = document.getElementById("itemsBlock");
function wireSteps(){ try{ mnCheckWarn(); }catch(e){} document.querySelectorAll("#steps [data-tprint]").forEach(b=>b.onclick=()=>openPrint(b.dataset.tprint)); try{ rentalWire(); }catch(e){} try{ tonerWire(); }catch(e){}
  { const ic = document.querySelector('#steps .step[data-k="indent"] [data-f="done"]'); if(ic) ic.addEventListener("change", ()=>{ if(ic.checked) setTimeout(indentAsk, 50); }); }
  document.querySelectorAll("#steps [data-vinf]").forEach(b=>b.onclick=()=>{ (draftExtra.indent ||= {}).vendorInformed = true; refreshSteps(); });
  document.querySelectorAll('#steps [data-f="partial"]').forEach(c=>c.onchange=()=>{
    if(!c.checked){
      const el = c.closest(".step"), m = /^(do|inv)(\d*)$/.exec(el ? el.dataset.k : ""), n = m ? (+m[2] || 1) : 0;
      const nx = ["do", "inv"].map(b=>document.querySelector(`#steps .step[data-k="${partK(b, n + 1)}"]`)).filter(Boolean);
      const used = nx.some(x=>(draftFiles[x.dataset.k] || []).length || [...x.querySelectorAll("input[data-f]")].some(i=>i.type !== "checkbox" && i.value.trim()));
      if(used && !confirm(mnT("Bahagian Delivery Order dan Invois seterusnya mempunyai data. Jika penanda ini dibuang, data itu akan dipadam semasa simpan. Teruskan?", "The next Delivery Order and Invoice part has data. Unticking will remove it when you save. Continue?"))){ c.checked = true; return; }
    }
    refreshSteps();
  });
  { const dd = document.querySelector('#steps .step[data-k="do"] [data-f="date"]'), id = document.querySelector('#steps .step[data-k="inv"] [data-f="date"]');
    if(dd && id){ dd.dataset.prev = dd.value; dd.addEventListener("change", ()=>{ if(!id.value || id.value===dd.dataset.prev) id.value = dd.value; dd.dataset.prev = dd.value; }); } }
  document.querySelectorAll("#steps [data-readl]").forEach(b=>b.onclick=async()=>{ const [k,i] = b.dataset.readl.split(":"); const f = (draftFiles[k]||[])[+i]; if(!f) return; b.disabled = true; b.textContent = "Membaca…"; try{ const blob = await (await fetchFile(f.url)).blob(); await fillFromLetters([new File([blob], f.name, {type: blob.type})]); }catch(e){ toast("Fail ini tidak dapat dibaca. Cuba muat naik semula."); b.disabled = false; b.textContent = "Baca surat"; } });
  document.querySelectorAll("#steps [data-dl]").forEach(a=>a.onclick=e=>{ e.preventDefault(); const [k,i] = a.dataset.dl.split(":"); const f = (draftFiles[k]||[])[+i]; if(f) saveFileOut(f); });
  { const ch = document.querySelector('#steps .step[data-k="tenderEval"] [data-f="chosen"]'), aw = document.querySelector('#steps .step[data-k="awardLetter"] [data-f="awardTo"]');
    if(ch && aw){ ch.dataset.prev = ch.value; ch.addEventListener("input", ()=>{ if(!aw.value || aw.value===ch.dataset.prev){ aw.value = ch.value; aw.dispatchEvent(new Event("input")); } ch.dataset.prev = ch.value; }); } }
  { const rn = document.querySelector('#steps .step[data-k="refTender"] [data-f="ref"]'), td = document.querySelector('#steps .step[data-k="tenderDoc"] [data-f="ref"]');
    if(rn && td){
      if(td.value.trim() && td.value.trim() !== rn.value.trim()) (draftExtra.tenderDoc ||= {}).refManual = true;
      td.addEventListener("input", ()=>{ const x = (draftExtra.tenderDoc ||= {}); x.refManual = !!td.value.trim() && td.value.trim() !== rn.value.trim(); });
      rn.addEventListener("input", ()=>{ if(!(draftExtra.tenderDoc||{}).refManual || !td.value.trim()){ td.value = rn.value; td.dispatchEvent(new Event("input")); } }); } }
  { const aw = document.querySelector('#steps .step[data-k="awardLetter"] [data-f="awardTo"]'), vd = document.querySelector('#steps .step[data-k="acceptLetter"] [data-f="vendor"]');
    if(aw && vd){
      vd.addEventListener("input", ()=>{ const x = (draftExtra.acceptLetter ||= {}); x.vendorManual = !!vd.value.trim() && vd.value.trim()!==aw.value.trim(); });
      aw.addEventListener("input", ()=>{ if(!(draftExtra.acceptLetter||{}).vendorManual || !vd.value.trim()){ vd.value = aw.value; vd.dispatchEvent(new Event("input")); } }); } }
  { const vd = document.querySelector('#steps .step[data-k="acceptLetter"] [data-f="vendor"]'), sp = document.querySelector('#steps input[name="supplier"]'), fm = document.getElementById("frm");
    if(sp && fm.supplierManual){
      sp.addEventListener("input", ()=>{ fm.supplierManual.value = (vd && sp.value.trim() && sp.value.trim()!==vd.value.trim()) ? "1" : ""; });
      if(vd) vd.addEventListener("input", ()=>{ if(fm.supplierManual.value!=="1" || !sp.value.trim()){ sp.value = vd.value; sp.dispatchEvent(new Event("input")); } }); } }
  { const aw = document.querySelector('#steps .lwrap[data-f="awardList"]'), ac = document.querySelector('#steps .accwrap');
    if(aw && ac){
      const names = ()=>[...aw.querySelectorAll('[data-l="name"]')].map(i=>i.value.trim());
      let last = names();
      const sync = ()=>{
        const now = names(), rows = ()=>[...ac.querySelectorAll(".acc-row")], nm = r=>r.querySelector('[data-a="name"]'), bare = r=>!["ref", "date", "recv"].some(k=>r.querySelector(`[data-a="${k}"]`).value.trim());
        if(now.length === last.length) now.forEach((n, i)=>{ if(n === last[i]) return; const r = rows().find(x=>nm(x).value.trim() === last[i] && last[i]) || rows().find(x=>!nm(x).value.trim() && bare(x)); if(r) nm(r).value = n; else if(n) ac.insertAdjacentHTML("beforeend", accRowHTML({name: n})); });
        else {
          last.filter(n=>n && !now.includes(n)).forEach(n=>{ const r = rows().find(x=>nm(x).value.trim() === n && bare(x)); if(r && rows().length > 1) r.remove(); else if(r) nm(r).value = ""; });
          now.filter(n=>n && !rows().some(x=>nm(x).value.trim().toLowerCase() === n.toLowerCase())).forEach(n=>{ const e = rows().find(x=>!nm(x).value.trim() && bare(x)); if(e) nm(e).value = n; else ac.insertAdjacentHTML("beforeend", accRowHTML({name: n})); });
        }
        last = now;
      };
      aw.addEventListener("input", sync); aw.addEventListener("click", e=>{ if(e.target.closest("[data-list-rm]")) setTimeout(sync, 0); });
      const add = aw.nextElementSibling; if(add) add.addEventListener("click", ()=>setTimeout(sync, 0));
    } }
  document.querySelectorAll("#steps [data-acc-add]").forEach(b=>b.onclick=()=>{ const w = b.previousElementSibling; w.insertAdjacentHTML("beforeend", accRowHTML({})); w.lastElementChild.querySelector("input").focus(); });
  document.querySelectorAll("#steps .accwrap").forEach(w=>w.onclick=e=>{ const x = e.target.closest("[data-acc-rm]"); if(!x) return; const row = x.closest(".acc-row"); if(w.children.length>1) row.remove(); else row.querySelectorAll("input").forEach(i=>i.value = ""); });
  document.querySelectorAll("#steps [data-list-add]").forEach(b=>b.onclick=()=>{ const w = b.previousElementSibling; w.insertAdjacentHTML("beforeend", listRowHTML(w.dataset.ph, "", "", w.dataset.refph ?? null)); w.lastElementChild.querySelector("input").focus(); });
  document.querySelectorAll("#steps .lwrap").forEach(w=>w.onclick=e=>{ const x = e.target.closest("[data-list-rm]"); if(!x) return; const row = x.closest(".lrow"); if(w.children.length>1) row.remove(); else row.querySelectorAll("input").forEach(i=>i.value = ""); });
  { const td = document.querySelector('#steps .step[data-k="tenderDoc"]');
    if(td){ const di = td.querySelector('[data-f="date"]'), ci = td.querySelector('[data-f="closeDate"]');
      if(di && ci){
        const CD = ["1d","3d","7d","14d"], lab = ci.closest("label");
        let box = td.querySelector(".cd-chips");
        if(!box && lab){
          box = document.createElement("div"); box.className = "full cd-chips";
          box.innerHTML = `<span class="cd-t">Tempoh tutup, dikira dari tarikh dikeluarkan</span><div class="quick" role="group" aria-label="Pilih tempoh tutup tender">${[["1d","1 Hari"],["3d","3 Hari"],["7d","7 Hari (1 Minggu)"],["14d","14 Hari (2 Minggu)"]].map(([c, t])=>`<button type="button" class="qchip" data-cd="${c}">${t}</button>`).join("")}</div>`;
          lab.after(box);
        }
        // the "Tarikh Tutup Tender" box below follows, unless it was changed by hand
        let last = ci.value;
        const push = ()=>{ const tc = document.querySelector('#steps .step[data-k="tenderClose"] [data-f="closeDate"]'); if(tc && (!tc.value || tc.value === last)) tc.value = ci.value; last = ci.value; };
        const mark = ()=>{ if(box) box.querySelectorAll("[data-cd]").forEach(b=>b.classList.toggle("on", !!di.value && ci.value === addPeriod(di.value, b.dataset.cd))); };
        if(box) box.addEventListener("click", e=>{
          const b = e.target.closest("[data-cd]"); if(!b) return;
          if(!di.value) di.value = today();
          ci.value = addPeriod(di.value, b.dataset.cd); di.dataset.prev = di.value;
          push(); ci.dispatchEvent(new Event("input", {bubbles:true})); ci.dispatchEvent(new Event("change", {bubbles:true}));
          mark(); refreshSteps();
        });
        di.dataset.prev = di.value;
        // when the issue date changes, the closing date keeps the same number of days after it
        di.addEventListener("change", ()=>{ const prev = di.dataset.prev; let code = null; if(!ci.value) code = "14d"; else if(prev) code = CD.find(c=>addPeriod(prev, c) === ci.value) || null; if(code) ci.value = di.value ? addPeriod(di.value, code) : ""; di.dataset.prev = di.value; push(); mark(); });
        ci.addEventListener("input", ()=>{ push(); mark(); }); ci.addEventListener("change", ()=>{ push(); mark(); });
        mark();
      } } }
  document.querySelectorAll("#steps [data-mtab]").forEach(b=>b.onclick=()=>{
    minitTab = b.dataset.mtab;
    document.querySelectorAll("#steps [data-mtab]").forEach(x=>x.setAttribute("aria-selected", String(x===b)));
    document.querySelectorAll("#steps .mstep").forEach(p=>p.hidden = p.dataset.k!==minitTab);
  });
  const slot = document.querySelector("#steps .items-slot");
  if(slot && ITEMS_BLOCK) slot.appendChild(ITEMS_BLOCK);
  document.querySelectorAll('#steps input[data-prefix]').forEach(inp=>inp.onfocus = ()=>{ if(inp.value===inp.dataset.prefix) setTimeout(()=>inp.setSelectionRange(inp.value.length, inp.value.length), 0); });
  document.querySelectorAll('#steps input[data-mirror]').forEach(m=>{
    const [sk, fk] = m.dataset.mirror.split(".");
    const src = m.dataset.mirror.startsWith("@") ? document.querySelector(`#steps [name="${m.dataset.mirror.slice(1)}"]`) : document.querySelector(`#steps .step[data-k="${sk}"] [data-f="${fk}"]`);
    if(src) src.addEventListener("input", ()=>{ m.value = src.value; m.dispatchEvent(new Event("input")); });
  });
  const cert = document.querySelector('#steps input[name="supplierCert"]');
  if(cert) cert.onfocus = ()=>{ if(cert.value===CERT_PREFIX) setTimeout(()=>cert.setSelectionRange(cert.value.length, cert.value.length), 0); };
  document.querySelectorAll('#steps [data-quick]').forEach(b=>b.onclick=()=>{
    const inp = b.closest(".qv").querySelector("input[data-f]");
    if(inp) inp.value = b.dataset.quick;
    refreshSteps();
  });
  document.querySelectorAll('#steps [data-f="cancelled"]').forEach(cb=>cb.onchange=()=>{
    if(cb.checked){ const d = cb.closest(".step").querySelector('[data-f="done"]'); if(d) d.checked = false; }
    refreshSteps();
  });
  document.querySelectorAll('#steps [data-f="done"]').forEach(cb=>cb.onchange=()=>{
    if(cb.checked){ const c = cb.closest(".step").querySelector('[data-f="cancelled"]'); if(c) c.checked = false; }
    const dateIn = cb.closest(".step").querySelector('[data-f="date"]');
    if(cb.checked && dateIn && !dateIn.value) dateIn.value = dateIn.type==="month" ? today().slice(0,7) : today();
    refreshSteps();
  });
  document.querySelectorAll('#steps [data-f="date"]').forEach(inp=>inp.onchange=()=>{ const k = inp.closest(".step")?.dataset.k; if(k && draftExtra[k]) delete draftExtra[k].dateAuto; refreshSteps(); });
  document.querySelectorAll('#steps [data-rm]').forEach(b=>b.onclick=()=>{
    const [k,i]=b.dataset.rm.split(":"); draftFiles[k].splice(Number(i),1); refreshSteps();
  });
  document.querySelectorAll('#steps [data-up]').forEach(inp=>inp.onchange=async()=>{
    const k=inp.dataset.up, files=[...inp.files];
    const letters = [], stepDocs = [];
    for(const file of files){
      toast(`Memuat naik ${file.name}…`);
      try{
        const rec = await storeFile(file);
        (draftFiles[k] ||= []).push(rec);
        if(!OFFICE_RX.test(file.name)) odSync(rec, file, k);
        if(k==="awardLetter") letters.push(file);
        else if(STEP_DOC[k] && /\.(pdf|docx|jpe?g|png|webp)$/i.test(file.name)) stepDocs.push(file);
      }catch(e){ toast(e && e.code==="too_big" ? `${file.name} melebihi 10 MB. Gunakan fail yang lebih kecil.` : `Tidak dapat memuat naik ${file.name}. Gunakan PDF, Word, Excel, JPG atau PNG.`); }
    }
    if(k === "indent" && files.length) setTimeout(indentAsk, 800);
    if(letters.length){ await fillFromLetters(letters); return; }
    if(stepDocs.length){ await fillStepFromDocs(k, stepDocs); return; }
    refreshSteps(); toast("Fail dilampirkan. Simpan pembelian untuk menyimpannya.");
  });
}

/* ---------- Read details from a file attached to a step (602, Indent, Delivery Order, Invois) ---------- */
const STEP_DOC = {s601:"quotation", s602:"602", indent:"indent", do:"do", inv:"invoice"};
async function extractAny(file){
  if(sampleFn && !sampleFn.local){ try{ return await extractDoc(file); }catch(e){ if(!window.localExtractDoc) throw e; } }
  if(window.localExtractDoc) return await window.localExtractDoc(file);
  return await extractDoc(file);
}
async function fillStepFromDocs(k, files){
  const code = STAGES.find(s=>s.k===(k === "s601" ? "s602" : k))?.code || k;
  const msgs = [];
  let d = draftFromForm();
  for(const file of files){
    toast(`Membaca ${file.name}… ini boleh mengambil masa sehingga seminit.`, 15000);
    let r = null; try{ r = await extractAny(file); }catch(e){}
    if(!r){ msgs.push(`${file.name}: tidak dapat dibaca`); continue; }
    const sk = STAGE_OF[r.docType];
    if(!sk || (sk!==k && r.docType!=="quotation")) r.docType = STEP_DOC[k];
    else if(r.docType==="quotation" && k!=="s602") r.docType = STEP_DOC[k];
    const tk = STAGE_OF[r.docType], tst = d.stages[tk] ||= {}, src = r.stage || {};
    (STAGES.find(x=>x.k===tk)?.fields || []).forEach(f=>{ const v = src[f.k]; if(!f.mirror && v!=null && String(v).trim()!=="" && f.type!=="checks") tst[f.k] = ""; });
    const n = mergeInto(d, r);
    msgs.push(`${file.name}: ${n} maklumat ${code} diisi` + (r.ocr && r.ocr.conf < 80 ? ` (amaran: imej kurang jelas, keyakinan ${r.ocr.conf}%, semak dengan teliti)` : ""));
    if(k==="inv" && r.stage?.amount){ const po = Number(mirrorVal(d, "indent.amount"))||0, iv = Number(String(r.stage.amount).replace(/[^\d.]/g,""))||0; if(po && iv && Math.abs(po-iv)>0.009) msgs.push(`Amaran: jumlah invois ${money(iv)} tidak sama dengan Jumlah Tuntutan Indent ${money(po)}`); }
  }
  fillDialog(d);
  const el = document.querySelector(`#steps .step[data-k="${k}"]`);
  if(el){ el.scrollIntoView({block:"center"}); el.classList.add("flash"); setTimeout(()=>el.classList.remove("flash"),1700); }
  toast(msgs.join(". ") + ". Semak, kemudian simpan pembelian.", 7000);
}

/* ---------- Award / reject letters: read company + reference from the uploaded letter ---------- */
const LETTER_PROMPT = `You read a document from Yayasan Sultan Haji Hassanal Bolkiah (YSHHB), Brunei, with one or more letters sent to companies after a tender (tawaran) or quotation (sebutharga). A single document often holds several letters, one after another, each addressed to a different company.
For EACH letter in the document, decide which kind it is:
- "award": the company's offer was accepted / successful (berjaya, diterima, setuju terima tawaran, award, tahniah)
- "reject": the company's offer was not successful (tidak berjaya, ditolak, dukacita, regret, unsuccessful)
- "other": anything else
Reply with only one JSON object: {"letters":[{"type":"award"|"reject"|"other","company":"","ref":"","date":""}]} with one entry per letter, in order.
- company: the name of the company the letter is addressed to, in capital letters (e.g. "AJYAD TRADING COMPANY")
- ref: YSHHB's own reference number for that letter ("Ruj. Kami" / "Our Ref" / the number at the top), for example "(277) YSHHB/TM/TAWARAN(A)-2". Not the company's reference.
- date: the letter date as YYYY-MM-DD, or "" if not shown
Use "" for anything you cannot find. No other text.`;
function parseLettersText(text, fname){
  const rx = /\(\s*\d+\s*\)\s*YSHHB\/[^\s,;]+/gi, hits = [...String(text).matchAll(rx)];
  const segs = hits.length ? hits.map((h,i)=>({ref: h[0].replace(/\s+/g," ").trim(), body: text.slice(h.index, i+1<hits.length ? hits[i+1].index : text.length)})) : [{ref:"", body:text}];
  const fileType = /reject|tolak|tidak berjaya/i.test(fname||"") ? "reject" : /award|berjaya/i.test(fname||"") ? "award" : "";
  const out = [];
  for(const s of segs){
    const lines = s.body.split(/\n+/).map(x=>x.replace(/\s+/g," ").trim()).filter(Boolean);
    const co = lines.find(l=>l.length<=90 && /\b(sdn\.?\s*bhd|company|enterprise|enterprises|trading|engineering|corporation|services|ventures|holdings|technology|technologies|solutions|supplies|systems)\b/i.test(l) && !/yayasan|yshhb|sultan haji/i.test(l)) || "";
    const type = /tidak berjaya|ditolak|dukacita|regret|unsuccessful/i.test(s.body) ? "reject" : /tahniah|setuju terima|telah berjaya|award|pleased/i.test(s.body) ? "award" : (fileType || "other");
    const company = co.replace(/^(kepada|to)\s*[:,-]?\s*/i,"").replace(/[,.:;]+$/,"").toUpperCase();
    const prev = out.find(x=>s.ref && x.ref===s.ref);
    if(prev){ if(!prev.company) prev.company = company; continue; }
    if(company || s.ref) out.push({type, company, ref: s.ref, date: ""});
  }
  return out;
}
async function readLetter(file){
  const name = file.name.toLowerCase();
  let text = "", imgs = [];
  const ai = sampleFn && !sampleFn.local;
  const lim = ai ? await sampleFn.limits().catch(()=>null) : null;
  const maxImgs = lim?.images?.maxCount || 0;
  if(name.endsWith(".pdf")){ const r = await readPdf(file, Math.min(maxImgs, 4)); text = r.text; imgs = r.imgs; }
  else if(name.endsWith(".docx")){ text = (await readDocx(file)).text; }
  else if(/\.(jpe?g|png|webp)$/.test(name)){ imgs = maxImgs ? [file] : []; }
  else return [];
  if(ai){
    try{
      const input = LETTER_PROMPT + `\n\nFile name: ${file.name}\n\nText taken from the file (may be empty for scans):\n"""\n${text.slice(0,60000)}\n"""`;
      const r = await sampleFn.json(input, imgs.length ? {images: imgs.slice(0, maxImgs)} : {});
      const arr = (Array.isArray(r?.letters) ? r.letters : r ? [r] : []).filter(x=>x && (x.company || x.ref));
      if(arr.length) return arr;
    }catch(e){}
  }
  // Without Claude: best effort from the text (OCR for scans and photos)
  if(!text.trim() && window.ocrText){ try{ text = (await window.ocrText(file)).text || ""; }catch(e){} }
  return text.trim() ? parseLettersText(text, file.name) : [];
}
async function fillFromLetters(files){
  const d = draftFromForm(), st = d.stages.awardLetter ||= {};
  let list = (Array.isArray(st.rejectToList) && st.rejectToList.length ? st.rejectToList : String(st.rejectTo||"").split(",").map(x=>x.trim()).filter(Boolean).map(name=>({name, ref:""}))).filter(x=>x.name||x.ref);
  const same = (a,b)=>String(a||"").replace(/[^A-Z0-9]/gi,"").toUpperCase()===String(b||"").replace(/[^A-Z0-9]/gi,"").toUpperCase();
  const msgs = [];
  for(const file of files){
    toast(`Membaca ${file.name}…`, 8000);
    let found = []; try{ found = await readLetter(file); }catch(e){}
    if(!found.length){ msgs.push(`${file.name}: nama syarikat dan rujukan tidak dijumpai`); continue; }
    for(const r of found){
    const company = String(r?.company||"").trim().toUpperCase(), ref = String(r?.ref||"").replace(/\s+/g," ").trim();
    if(r.type==="award"){
      if(company) st.awardTo = company;
      if(ref) st.ref = ref;
      if(/^\d{4}-\d{2}/.test(r.date||"")) st.date = r.date.slice(0,7);
      msgs.push(`Surat setuju terima: ${company || ref}`);
    } else {
      const hit = list.find(x=>company && same(x.name, company)) || list.find(x=>ref && same(x.ref, ref));
      if(hit){ if(!hit.name) hit.name = company; if(ref) hit.ref = ref; }
      else list.push({name: company, ref});
      if(!st.rejectDate && /^\d{4}-\d{2}/.test(r.date||"")) st.rejectDate = r.date.slice(0,7);
      msgs.push(`Surat penolakan: ${company || ref}`);
    }
    }
  }
  st.rejectToList = list; st.rejectTo = list.map(x=>x.name).filter(Boolean).join(", ");
  draftExtra.awardLetter = {...st};
  syncPicks(); $("#steps").innerHTML = stepsHTML(d); wireSteps(); updDocProg(d); updDocBtns();
  toast(msgs.join(". ") + ". Semak, kemudian simpan pembelian.", 7000);
}
