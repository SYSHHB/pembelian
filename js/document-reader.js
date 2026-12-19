/* Local document reader: works out the document type and pulls out the details, without AI. */
(function(root){
  const MONTHS = {jan:1,january:1,januari:1,feb:2,february:2,februari:2,mar:3,march:3,mac:3,apr:4,april:4,may:5,mei:5,jun:6,june:6,jul:7,july:7,julai:7,aug:8,august:8,ogos:8,sep:9,sept:9,september:9,oct:10,october:10,okt:10,oktober:10,nov:11,november:11,dec:12,december:12,dis:12,disember:12};
  const pad = n=>String(n).padStart(2,"0");
  function isoFrom(s){
    if(!s) return "";
    let m = String(s).match(/(\d{1,2})\s*[\/.\-]\s*(\d{1,2})\s*[\/.\-]\s*(\d{2,4})/);
    if(m){ let y = +m[3]; if(y<100) y += 2000; const d=+m[1], mo=+m[2]; if(mo>=1&&mo<=12&&d>=1&&d<=31) return `${y}-${pad(mo)}-${pad(d)}`; }
    m = String(s).match(/(\d{1,2})(?:st|nd|rd|th)?\s+([A-Za-z]{3,9})\.?,?\s+(\d{4})/);
    if(m && MONTHS[m[2].toLowerCase()]) return `${m[3]}-${pad(MONTHS[m[2].toLowerCase()])}-${pad(+m[1])}`;
    return "";
  }
  const num = s=>{ const m = String(s||"").replace(/,/g,"").match(/\d+(?:\.\d+)?/); return m ? m[0] : ""; };
  const sq = s=>String(s||"").replace(/[ \t]+/g," ").trim();
  const first = (t, re)=>{ const m = t.match(re); return m ? m[1] : ""; };
  const last = (t, re)=>{ const g = new RegExp(re.source, re.flags.includes("g")?re.flags:re.flags+"g"); let m, out=""; while((m = g.exec(t))) out = m[1]; return out; };
  const DATE = String.raw`(\d{1,2}\s*[\/.\-]\s*\d{1,2}\s*[\/.\-]\s*\d{2,4})`;
  const TICK = "[✓✔🗸☑🗹☒√xX]";
  const WORDNUM = {one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,satu:1,dua:2,tiga:3,empat:4,lima:5,enam:6};
  function period(s){
    s = String(s||"").toLowerCase();
    const m = s.match(/(\d+|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|satu|dua|tiga|empat|lima|enam)\s*(day|days|hari|week|weeks|minggu|month|months|bulan|year|years|tahun)/);
    if(!m) return "";
    const n = isNaN(+m[1]) ? WORDNUM[m[1]] : +m[1];
    const u = /day|hari/.test(m[2]) ? "Hari" : /week|minggu/.test(m[2]) ? "Minggu" : /month|bulan/.test(m[2]) ? "Bulan" : "Tahun";
    return `${n} ${u}`;
  }
  function detectType(t, name){
    const T = t.toUpperCase(), N = String(name||"").toUpperCase();
    if(/DELIVERY\s*ORDER|D\s*\/\s*O\s*NO/.test(T)) return "do";
    if(/TAX\s*INVOICE|\bINVOICE\b|\bINVOIS\b/.test(T) && !/QUOTATION/.test(T)) return "invoice";
    if(/T-?607|MEMOHON PENYEDIAAN BORANG PESANAN/.test(T)) return "t607";
    if(/JUMLAH TUNTUTAN|YSHHB-PO-|BORANG PESANAN/.test(T) && /KEPADA/.test(T)) return "indent";
    if(/BORANG\s*602|SECARA TERUS \[NOTA|BAHAGIAN III\s*:\s*SOKONGAN/.test(T)) return "602";
    if(/BORANG\s*601|PERMOHONAN BAGI PEMBELIAN \/ PENYEDIAAN KERJA/.test(T)) return "601";
    if(/QUOTATION|SEBUT\s*HARGA/.test(T)) return "quotation";
    if(/T-?607/.test(N)) return "t607"; if(/\b602\b/.test(N)) return "602"; if(/\b601\b/.test(N)) return "601";
    if(/INDENT|PESANAN|\bPO\b/.test(N)) return "indent"; if(/\bDO\b|DELIVERY/.test(N)) return "do"; if(/INV/.test(N)) return "invoice"; if(/QUOT|\bQT/.test(N)) return "quotation";
    return "other";
  }
  function fromFileName(name){
    const base = String(name||"").replace(/\.[a-z0-9]+$/i,"").replace(/_/g," ");
    const parts = base.split(/\s+-\s+/).map(s=>s.trim()).filter(Boolean);
    const out = {};
    if(/^\d{1,4}$/.test(parts[0]||"")) out.fileNo = parts[0];
    const rest = parts.filter(p=>!/^\d{1,4}$/.test(p) && !/^(T-?607|601|602)\b/i.test(p) && !/^\d{6,8}$/.test(p) && !/^SYSHHB|^YSHHB/i.test(p) && !/^[A-Z]{2,3}$/.test(p));
    const firstP = parts.find(p=>/^(T-?607|601|602)\s+Pembelian/i.test(p));
    if(firstP){ const words = firstP.replace(/^(T-?607|601|602)\s+/i,""); out.title = sq([words, ...rest.filter(p=>p!==firstP)].join(" ")); }
    else if(rest.some(p=>/pembelian|penggantian|perolehan/i.test(p))) out.title = sq(rest.join(" "));
    return out;
  }
  function budgetHead(s){
    const u = String(s||"").toUpperCase();
    if(/PERALATAN ICT/.test(u)) return "3F - Perbelanjaan Khas - Peralatan ICT Pejabat/Kelas (Sekolah Yayasan)";
    if(/TELEFON/.test(u)) return "2F - Perbelanjaan Berulang-ulang - Telefon & Kawat (Sekolah Yayasan)";
    if(/PEMELIHARAAN KOMPUTER/.test(u)) return "2F - Pemeliharaan Komputer (Sekolah Yayasan)";
    return "";
  }
  function paragraphs(s){ return String(s||"").split(/\n\s*\n/).map(p=>sq(p.replace(/\s*\n\s*/g," "))).filter(Boolean).join("\n\n"); }
  function supplierLike(t){
    const re = /^[ \t]*([A-Z][A-Za-z&.'() ]{2,60}?(?:Computer|Computers|Sdn\.? Bhd\.?|Enterprise|Trading|Company|Services|Technologies|Technology|Solutions|Systems))\b/gim;
    let m, best = ""; while((m = re.exec(t))){ if(!/Yayasan|Sultan/i.test(m[1])) { best = sq(m[1]); if(best) break; } }
    return best;
  }

  function parse601(t){
    const r = {general:{}, lines:[], stage:{}};
    r.stage.date = isoFrom(last(t, new RegExp(String.raw`Tarikh\s*:?\s*` + DATE, "i")));
    r.general.approvedBudget = num(first(t, /Anggaran yang diluluskan\s*:?\s*B?\$?\s*([\d,]+(?:\.\d+)?)/i));
    r.general.budgetHead = budgetHead(first(t, /TAJUK PERBELANJAAN\s*[–\-]\s*([\s\S]{0,140}?)(?:Adakah|\n\s*\n)/i));
    r.general.inBudget = new RegExp(String.raw`\bYa\s*` + TICK).test(t) ? "Ya" : (new RegExp(String.raw`Tidak\s*` + TICK).test(t) ? "Tidak" : "");
    r.general.notes = paragraphs(first(t, /Ulasan mengenai keperluan[^\n]*\n([\s\S]*?)Jika perbelanjaan ini diluluskan/i));
    if(new RegExp(TICK + String.raw`\s*Terus kepada Pembekal`).test(t)) r.general.method = "Terus kepada Pembekal";
    else if(new RegExp(TICK + String.raw`\s*Sebutharga`).test(t)) r.general.method = "Sebutharga";
    else if(new RegExp(TICK + String.raw`\s*Tender`).test(t)) r.general.method = "Tender";
    const tbl = first(t, /Keterangan Barang\s*\/\s*Kerja[\s\S]*?Jumlah\s*\n([\s\S]*?)ANGGARAN JUMLAH/i);
    if(tbl){
      // layout text: one row per line
      tbl.split("\n").forEach(line=>{
        const m = line.match(/^\s*(\d{1,2})\.?\s+(.+?)\s{2,}(\d+)\s+(?:B?\$\s*([\d,]+\.\d{2})\s+)?B?\$?\s*([\d,]+\.\d{2})\s*$/);
        if(m){ const q = +m[3], tot = +num(m[5]); r.lines.push({desc: sq(m[2]), qty: String(q), unitPrice: m[4] ? num(m[4]) : (q ? String(+(tot/q).toFixed(2)) : "")}); }
      });
      // cell-per-line text (Word files)
      if(!r.lines.length){
        const cells = tbl.split(/\n/).map(sq).filter(Boolean);
        for(let i=0;i<cells.length;i++){
          if(/^\d{1,2}$/.test(cells[i]) && cells[i+1] && !/^[\d$.,B]+$/.test(cells[i+1])){
            const desc = cells[i+1], q = /^\d+$/.test(cells[i+2]||"") ? +cells[i+2] : 0;
            const money = cells.slice(i+3, i+5).filter(c=>/\$?[\d,]+\.\d{2}/.test(c)).map(num);
            const tot = money.length ? +money[money.length-1] : 0;
            r.lines.push({desc, qty: q ? String(q) : "", unitPrice: money.length>1 ? money[0] : (q && tot ? String(+(tot/q).toFixed(2)) : "")});
          }
        }
      }
    }
    return r;
  }
  function parse602(t){
    const r = {general:{}, lines:[], stage:{}};
    r.stage.date = isoFrom(last(t, new RegExp(String.raw`Tarikh\s*:?\s*` + DATE, "i")));
    r.stage.amount = num(first(t, /Harga sebutharga yang disokong\s*:?\s*B?\$?\s*([\d,]+(?:\.\d+)?)/i));
    r.general.supplier = sq(first(t, /Nama syarikat yang disokong\s*:?\s*([^\n]+?)(?:\s{2,}|\n|B\.\s*No)/i));
    r.general.supplierCert = first(t, /No\.?\s*Sijil Pembekal\s*:?\s*(YSHHB\s*\/\s*SP\s*\/\s*\d+)/i).replace(/\s+/g,"");
    r.general.notes = paragraphs(first(t, /Keterangan pembelian barang[^\n:]*:\s*-?\s*\n?([\s\S]*?)(?:B\.\s*)?Anggaran pembelian/i));
    const sec = first(t, /Ringkasan sebutharga[\s\S]*?\n([\s\S]*?)BAHAGIAN II/i);
    const periods = (sec.match(/\d+\s*(?:Hari|Minggu|Bulan|Tahun|Days?|Weeks?|Months?|Years?)/gi) || []);
    if(periods.length) r.stage.quoteValidity = period(periods[periods.length-1]);
    const dt = sec.match(/\b(In\s*stock|Ex-?stock[^\n]*?(?=\s{2,}|\n|$))/i) || (periods.length>1 ? [null, periods[0]] : null);
    if(dt) r.stage.deliveryTerm = sq(dt[1]);
    return r;
  }
  function parse607(t){
    const r = {general:{}, lines:[], stage:{}};
    r.stage.ref = first(t, /Rujukan\s*:?\s*([A-Z0-9][A-Z0-9\/\-]+\d)/i);
    r.stage.date = isoFrom(first(t, new RegExp(String.raw`Tarikh\s*:?\s*` + DATE, "i")));
    r.general.supplierCert = first(t, /No\s*Sijil Pembekal\s*:?\s*(YSHHB\s*\/\s*SP\s*\/\s*\d+)/i).replace(/\s+/g,"");
    r.general.supplier = sq(first(t, /Nama Syarikat\s*:?\s*(.+?)(?:\s{2,}|\n|Sila nyatakan)/i));
    const docs = [];
    const has = re=>new RegExp("[☑🗹☒✓✔🗸]" + String.raw`\s*` + re, "i").test(t);
    if(has(String.raw`Salinan asal Borang 601 yang telah`)) docs.push("Original 601");
    if(has(String.raw`Salinan asal Borang 602 yang telah`)) docs.push("Original 602");
    if(has(String.raw`Salinan asal kebenaran bagi pemberian bantuan`)) docs.push("Bantuan approval");
    if(has(String.raw`Salinan asal sebutharga`)) docs.push("Original quotation");
    if(has(String.raw`Salinan Surat kebenaran bagi Penerimaan`)) docs.push("Acceptance letter");
    if(has(String.raw`Salinan .{0,3}Award Letter`)) docs.push("Award letter");
    if(has(String.raw`Salinan Kontrak`)) docs.push("Contract");
    if(has(String.raw`Salinan dokumen-dokumen sokongan`)) docs.push("Supporting documents");
    r.stage.docs = docs;
    return r;
  }
  function parseIndent(t){
    const r = {general:{}, lines:[], stage:{}};
    const po = first(t, /(YSHHB\s*-\s*PO\s*-\s*(?:S\s*-\s*)?\d{4,})/i);
    r.stage.ref = po.replace(/\s+/g,"").toUpperCase();
    r.stage.amount = num(first(t, /JUMLAH TUNTUTAN\s*:?[^\d\n]*([\d,]+\.\d{2})/i));
    r.stage.date = isoFrom(first(t, new RegExp(String.raw`Tarikh\s*:?[\s.…]*` + DATE, "i")));
    r.stage.remarks = sq(first(t, /Remarks\s*:\s*([A-Z]{1,3}\d{2}\s*\/\s*\d+\s+(?:dated|bertarikh|bth\.?)\s+\d{1,2}\s*[\/.\-]\s*\d{1,2}\s*[\/.\-]\s*\d{2,4})/i) || first(t, /Remarks\s*:\s*([^\n]{1,80}?)(?=\s{2,}|\n|$)/i));
    r.general.supplier = sq(first(t, /Kepada\s*:\s*([^\n]+)/i));
    const re = /(?:^|\n)\s*\d+[.,]\s*(.+?)\s*-\s*(\d+)\s*p[a-z]{0,2}\s*@\s*\$?\s*([\d,]+\.\d{2})/gi; let m;
    while((m = re.exec(t))) r.lines.push({desc: sq(m[1]), qty: m[2], unitPrice: num(m[3])});
    return r;
  }
  function parseDO(t){
    const r = {general:{}, lines:[], stage:{}};
    r.stage.ref = (first(t, /\b((?:[A-Z0-9]{2,8}\s*-\s*)?D\s*\/?\s*O\s*-\s*[A-Z]*\s*-?\s*\d{3,})\b/i) || first(t, /(?:D\s*\/\s*O|Delivery\s*Order)\s*(?:No\.?|Number|#)?\s*:?\s*([A-Z0-9][A-Z0-9\/\-]{3,})/i) || first(t, /\b(DO-?[A-Z]*\d{3,})\b/i)).replace(/\s+/g,"").toUpperCase();
    r.stage.date = isoFrom(first(t, new RegExp(String.raw`(?:Date|Tarikh)\s*:?\s*` + DATE, "i")));
    r.stage.receivedBy = sq(first(t, /(?:Received\s*by|Diterima\s*oleh|Receiver(?:'s)?\s*Name)\s*:?\s*([A-Za-z][A-Za-z .'@-]{1,40}?)(?=\s{2,}|\n|\s+(?:Date|Tarikh|Sign|Tandatangan|IC|Chop)|$)/i)).toUpperCase();
    const w = first(t, /([A-Za-z0-9]+\s+(?:year|years|month|months|tahun|bulan))s?\s+warranty/i) || first(t, /warranty[^\n]{0,20}?(\d+\s*(?:year|month|tahun|bulan)s?)/i);
    r.stage.warranty = period(w);
    r.general.supplier = supplierLike(t);
    const lines = t.split("\n"); let cur = null;
    for(const line of lines){
      const m = line.match(/^\s*(\d{1,2})[.)]\s+(.+?)\s+(?:UNIT|PCS|PC|SET|EA|NOS?)\s+(\d+)\s*$/i);
      if(m){ cur = {desc: sq(m[2]), qty: m[3], unitPrice: "", serials: ""}; r.lines.push(cur); continue; }
      if(cur){
        if(/^\s*(Hardware|Software|Notes?|Total|Warranty)\b/i.test(line)){ cur = null; continue; }
        const sns = (line.replace(/^\s*S\/?N\s*[:.]?/i,"").match(/\b[A-Z0-9]{8,20}\b/g) || []).filter(x=>/\d/.test(x) && /[A-Z]/.test(x) || /^\d{10,}$/.test(x));
        if(sns.length) cur.serials = (cur.serials ? cur.serials + "\n" : "") + sns.join("\n");
      }
    }
    return r;
  }
  function parseInvoice(t){
    const r = {general:{}, lines:[], stage:{}};
    r.stage.ref = (first(t, /\b((?:[A-Z0-9]{2,8}\s*-\s*)?INV\s*-\s*[A-Z]*\s*-?\s*\d{3,})\b/i).replace(/\s+/g,"").toUpperCase()) || first(t, /(?:Invoice|Invois|Inv)\.?\s*(?:No\.?|Number|#)\s*:?\s*([A-Z0-9][A-Z0-9\-\/]+)/i);
    r.stage.date = isoFrom(first(t, new RegExp(String.raw`(?:Invoice\s*|Tarikh\s*)?Date\s*:?\s*` + DATE, "i")) || first(t, new RegExp(String.raw`Tarikh\s*:?\s*` + DATE, "i")));
    r.stage.amount = num(last(t, /(?:Grand\s*Total|Total\s*Amount|Total\s*Payable|Amount\s*Due|\bTotal)\s*(?:\(?B?\$\)?)?\s*:?\s*\$?\s*([\d,]+\.\d{2})/i));
    r.general.supplier = supplierLike(t);
    return r;
  }
  function parseQuotation(t){
    const r = {general:{}, lines:[], stage:{}};
    r.stage.quoteNo = first(t, /\b(QT-?[A-Z]*\d{3,})\b/i).toUpperCase() || first(t, /Quotation\s*No\.?\s*:?\s*([A-Z0-9\-\/]+)/i);
    r.stage.quoteDate = isoFrom(first(t, new RegExp(String.raw`Date\s*:?\s*` + DATE, "i")));
    r.stage.amount = num(last(t, /\bTotal\s*:?\s*\$?\s*([\d,]+\.\d{2})/i));
    r.stage.deliveryTerm = sq(first(t, /Delivery\s*Term\s*:\s*([^\n]+?)(?:\s{2,}|\n|$)/i));
    r.stage.quoteValidity = period(first(t, /Validity\s*:\s*([^\n]+)/i)) || "";
    r.general.supplier = supplierLike(t);
    const re = /^\s*(\d{1,2})[.)]\s+(.+?)\s{2,}(\d+)\s{2,}([\d,]+\.\d{2})\s+(?:[\d.]+%?\s+)?([\d,]+\.\d{2})\s*$/gm; let m;
    while((m = re.exec(t))) r.lines.push({desc: sq(m[2]), qty: m[3], unitPrice: num(m[4])});
    return r;
  }
  function parseDocument(text, fileName){
    const t = String(text||"").replace(/\r/g,"");
    const docType = detectType(t, fileName);
    const P = {"601":parse601, "602":parse602, "t607":parse607, "indent":parseIndent, "do":parseDO, "invoice":parseInvoice, "quotation":parseQuotation}[docType];
    if(!P) return {docType:"other"};
    const r = P(t);
    const fn = fromFileName(fileName);
    r.general = {...fn, ...r.general};
    if(!r.general.title && r.lines.length && /^(Pembelian|Penggantian|Perolehan)/i.test(r.lines[0].desc)) r.general.title = r.lines[0].desc.replace(/\b\w/, c=>c.toUpperCase());
    Object.keys(r.general).forEach(k=>{ if(!r.general[k]) delete r.general[k]; });
    Object.keys(r.stage).forEach(k=>{ if(r.stage[k]==="" || (Array.isArray(r.stage[k]) && !r.stage[k].length)) delete r.stage[k]; });
    return {docType, ...r};
  }
  root.parseDocument = parseDocument;
})(typeof window !== "undefined" ? window : globalThis);

/* Auto-fill without AI: read the text in the file (OCR for scans and photos), then pick out the details. */
(function(){
  const TESS = "https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js";
  async function pdfLayout(doc){
    const pages = [];
    for(let p = 1; p <= Math.min(doc.numPages, 6); p++){
      const page = await doc.getPage(p);
      const tc = await page.getTextContent();
      const rows = new Map();
      tc.items.forEach(it=>{ if(!it.str) return; const y = Math.round(it.transform[5] / 3); (rows.get(y) || rows.set(y, []).get(y)).push(it); });
      const lines = [...rows.entries()].sort((a,b)=>b[0]-a[0]).map(([, items])=>{
        items.sort((a,b)=>a.transform[4]-b.transform[4]);
        let line = "", end = null;
        items.forEach(it=>{ const x = it.transform[4]; if(end !== null){ const gap = x - end; line += gap > 12 ? "   " : gap > 1.5 ? " " : ""; } line += it.str; end = x + (it.width || 0); });
        return line;
      });
      pages.push(lines.join("\n"));
    }
    return pages.join("\n\n");
  }
  /* ---- OCR: clean the picture first, read it with tuned settings, then repair common misreads ---- */
  let ocrProgress = null, ocrW = null, ocrWP = null, ocrIdle = null;
  async function getOcrWorker(){
    if(ocrW) return ocrW;
    return ocrWP ||= (async()=>{
      await loadScript(TESS);
      const T = window.Tesseract, logger = m=>{ if(ocrProgress && m && m.status === "recognizing text") ocrProgress(m.progress || 0); };
      let w; try{ w = await T.createWorker("eng+msa", 1, {logger}); }catch(e){ try{ w = await T.createWorker("eng", 1, {logger}); }catch(e2){ ocrWP = null; throw {code:"lib"}; } }
      await w.setParameters({preserve_interword_spaces:"1", user_defined_dpi:"300"});
      return ocrW = w;
    })();
  }
  async function toBitmap(src){
    if(src instanceof HTMLCanvasElement) return {w: src.width, h: src.height, draw: (ctx,W,H)=>ctx.drawImage(src,0,0,W,H)};
    let bmp; try{ bmp = await createImageBitmap(src, {imageOrientation:"from-image"}); }catch(e){ bmp = await createImageBitmap(src); }
    return {w: bmp.width, h: bmp.height, draw: (ctx,W,H)=>ctx.drawImage(bmp,0,0,W,H)};
  }
  /* mode "gray": stretch the contrast. mode "bin": also remove uneven lighting and shadows (adaptive threshold). */
  async function prepImage(src, mode, longSide){
    const bm = await toBitmap(src), long = Math.max(bm.w, bm.h);
    const scale = Math.min(3, Math.max(0.4, (longSide || 2600) / long));
    const W = Math.max(1, Math.round(bm.w * scale)), H = Math.max(1, Math.round(bm.h * scale));
    const c = document.createElement("canvas"); c.width = W; c.height = H;
    const ctx = c.getContext("2d", {willReadFrequently:true}); ctx.fillStyle = "#fff"; ctx.fillRect(0,0,W,H);
    ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = "high"; bm.draw(ctx, W, H);
    const img = ctx.getImageData(0,0,W,H), px = img.data, n = W*H, g = new Uint8ClampedArray(n), hist = new Uint32Array(256);
    for(let i=0,j=0;i<n;i++,j+=4){ const v = (px[j]*299 + px[j+1]*587 + px[j+2]*114) / 1000 | 0; g[i] = v; hist[v]++; }
    let lo = 0, hi = 255, acc = 0; const cut = n * 0.01;
    for(let v=0; v<256; v++){ acc += hist[v]; if(acc > cut){ lo = v; break; } }
    acc = 0; for(let v=255; v>=0; v--){ acc += hist[v]; if(acc > cut){ hi = v; break; } }
    if(hi - lo < 40){ lo = 0; hi = 255; }
    const span = hi - lo, lut = new Uint8ClampedArray(256);
    for(let v=0; v<256; v++) lut[v] = Math.max(0, Math.min(255, (v - lo) * 255 / span));
    for(let i=0;i<n;i++) g[i] = lut[g[i]];
    if(mode === "bin"){
      const integ = new Uint32Array(n);
      for(let y=0;y<H;y++){ let row = 0; for(let x=0;x<W;x++){ row += g[y*W+x]; integ[y*W+x] = row + (y ? integ[(y-1)*W+x] : 0); } }
      const r = Math.max(8, Math.round(W / 24)), t = 0.12, out = new Uint8ClampedArray(n);
      for(let y=0;y<H;y++){
        const y0 = Math.max(0,y-r), y1 = Math.min(H-1,y+r);
        for(let x=0;x<W;x++){
          const x0 = Math.max(0,x-r), x1 = Math.min(W-1,x+r), cnt = (x1-x0+1)*(y1-y0+1);
          const A = (x0 && y0) ? integ[(y0-1)*W+x0-1] : 0, B = y0 ? integ[(y0-1)*W+x1] : 0, C = x0 ? integ[y1*W+x0-1] : 0, D = integ[y1*W+x1];
          out[y*W+x] = g[y*W+x] * cnt < (D - B - C + A) * (1 - t) ? 0 : 255;
        }
      }
      g.set(out);
    }
    for(let i=0,j=0;i<n;i++,j+=4){ px[j]=px[j+1]=px[j+2]=g[i]; px[j+3]=255; }
    ctx.putImageData(img,0,0);
    return c;
  }
  function rotated(c, deg){
    const o = document.createElement("canvas"), sw = deg % 180 !== 0; o.width = sw ? c.height : c.width; o.height = sw ? c.width : c.height;
    const x = o.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0,0,o.width,o.height); x.translate(o.width/2, o.height/2); x.rotate(deg*Math.PI/180); x.drawImage(c, -c.width/2, -c.height/2);
    return o;
  }
  async function ocrOne(w, src){
    const run = async (canvas, psm)=>{ await w.setParameters({tessedit_pageseg_mode: String(psm)}); const r = await w.recognize(canvas); return {text: (r.data && r.data.text) || "", conf: Math.round((r.data && r.data.confidence) || 0)}; };
    const gray = await prepImage(src, "gray");
    let best = await run(gray, 3);
    if(best.conf < 78){
      const bin = await prepImage(src, "bin");
      for(const psm of [3, 6]){ const r2 = await run(bin, psm); if(r2.conf > best.conf + 2) best = r2; if(best.conf >= 78) break; }
    }
    if(best.conf < 55){
      const small = await prepImage(src, "gray", 1600);
      for(const deg of [90, 270, 180]){
        const r3 = await run(rotated(small, deg), 3);
        if(r3.conf >= best.conf + 15){ const full = await run(rotated(gray, deg), 3); best = full.conf >= r3.conf - 5 ? full : r3; break; }
      }
    }
    return best;
  }
  /* Repair what OCR gets wrong most often in these documents: look-alike characters inside numbers, dates and reference numbers. */
  function cleanOcr(t){
    t = String(t||"").replace(/[\u2010-\u2015\u2212]/g,"-").replace(/[\u2018\u2019]/g,"'").replace(/[\u201C\u201D]/g,'"').replace(/\u00A0/g," ").replace(/[ \t]+$/gm,"");
    const dig = x=>x.replace(/[Oo]/g,"0").replace(/[Il|]/g,"1").replace(/S/g,"5").replace(/B/g,"8");
    t = t.replace(/\b[YV]SHH[B8]\b/g,"YSHHB");
    t = t.replace(/\b(YSHHB)\s*-\s*P[O0]\s*-\s*([SM5])\s*-\s*([0-9OoIlBS|]{3,8})\b/gi, (m,a,k,d)=>`YSHHB-PO-${/5/.test(k)?"S":k.toUpperCase()}-${dig(d)}`);
    t = t.replace(/\b([A-Z]{2,8})\s*-\s*(D[O0]|[I1l]NV)\s*-\s*([0-9OoIlBS|]{3,10})\b/g, (m,a,k,d)=>`${a}-${/^D/.test(k)?"DO":"INV"}-${dig(d)}`);
    t = t.replace(/\(\s*([0-9OoIl]{2,4})\s*\)\s*(YSHHB)/g, (m,d,y)=>`(${dig(d)}) ${y}`);
    t = t.replace(/\b([0-3OoIl]?[0-9OoIl])\s*([\/.\-])\s*([01OoIl]?[0-9OoIl])\s*\2\s*((?:19|20|[OoIl2]{1,2})[0-9OoIl]{2}|[0-9OoIl]{2})\b/g, (m,a,sep,b,y)=>`${dig(a)}${sep}${dig(b)}${sep}${dig(y)}`);
    t = t.replace(/\b(\d{1,3}(?:,\d{3})+),(\d{2})\b/g, "$1.$2");
    t = t.replace(/\bIn?v[o0]ice\b/gi,"Invoice").replace(/\bDe[l1I]ivery\s+Ord[e3]r\b/gi,"Delivery Order").replace(/\bQu[o0]tat[i1l][o0]n\b/gi,"Quotation").replace(/\bWarr[a4]nty\b/gi,"Warranty");
    return t;
  }
  async function ocrImages(images, onProgress){
    const w = await getOcrWorker();
    let text = "", confSum = 0, wsum = 0;
    for(let i=0;i<images.length;i++){
      ocrProgress = p=>{ if(onProgress) onProgress((i + p) / images.length); };
      const r = await ocrOne(w, images[i]);
      const cleaned = cleanOcr(r.text); text += cleaned + "\n\n";
      const wgt = Math.max(1, cleaned.replace(/\s/g,"").length); confSum += r.conf * wgt; wsum += wgt;
    }
    ocrProgress = null;
    clearTimeout(ocrIdle); ocrIdle = setTimeout(()=>{ const w0 = ocrW; ocrW = null; ocrWP = null; try{ w0 && w0.terminate(); }catch(e){} }, 60000);
    return {text, conf: wsum ? Math.round(confSum / wsum) : 0};
  }
  async function pdfPagesAsImages(doc){
    const out = [];
    for(let p = 1; p <= Math.min(doc.numPages, 4); p++){
      const page = await doc.getPage(p);
      const v0 = page.getViewport({scale: 1}), vp = page.getViewport({scale: Math.min(4, Math.max(2, 2600 / Math.max(v0.width, v0.height)))});
      const c = document.createElement("canvas"); c.width = Math.round(vp.width); c.height = Math.round(vp.height);
      const ctx = c.getContext("2d"); ctx.fillStyle = "#fff"; ctx.fillRect(0,0,c.width,c.height);
      await page.render({canvasContext: ctx, viewport: vp}).promise;
      out.push(c);
    }
    return out;
  }
  const ocrToast = f=>p=>{ const pc = Math.round(p*100); if(pc - (f.last||0) >= 10 || pc === 100){ f.last = pc; try{ toast(`Membaca teks daripada imej (${pc}%)\u2026`, 4000); }catch(e){} } };
  window.cleanOcr = cleanOcr; window.prepImage = prepImage;
  window.ocrText = async function(file){
    const name = file.name.toLowerCase(), f = {};
    if(name.endsWith(".pdf")){ const lib = await pdfLib(); const doc = await lib.getDocument({isEvalSupported: false, data: new Uint8Array(await file.arrayBuffer())}).promise; return await ocrImages(await pdfPagesAsImages(doc), ocrToast(f)); }
    if(/\.(jpe?g|png|webp)$/.test(name)) return await ocrImages([file], ocrToast(f));
    return {text:"", conf:0};
  };
  window.localExtractDoc = async function(file){
    const name = file.name.toLowerCase();
    let text = "", ocr = null; const f = {};
    if(name.endsWith(".pdf")){
      const lib = await pdfLib();
      const doc = await lib.getDocument({isEvalSupported: false, data: new Uint8Array(await file.arrayBuffer())}).promise;
      text = await pdfLayout(doc);
      if(text.replace(/\s/g,"").length < 80){ ocr = await ocrImages(await pdfPagesAsImages(doc), ocrToast(f)); text = ocr.text; }
    } else if(name.endsWith(".docx")){
      await loadScript(LIBS.mammoth);
      text = (await window.mammoth.extractRawText({arrayBuffer: await file.arrayBuffer()})).value || "";
    } else if(/\.(jpe?g|png|webp)$/.test(name)){
      ocr = await ocrImages([file], ocrToast(f)); text = ocr.text;
    } else throw {code: "type"};
    if(!text.trim()) throw {code: "empty"};
    const res = window.parseDocument(text, file.name);
    if(ocr) res.ocr = {conf: ocr.conf};
    return res;
  };
})();
