/* ---------- Boss approval for Borang 601 ---------- */
/* Boss approval for Borang 601 is switched off. Set APPROVAL_ON to true to bring back the box, the lock, the tags, the banner and the notices. */
const APPROVAL_ON = false;
const apprActive = ()=>APPROVAL_ON && typeof col !== "undefined" && !!col;
if(!APPROVAL_ON){ const tb = document.querySelector('[data-nt="approval"]'); if(tb) tb.style.display = "none"; }
try{ const tb = document.querySelector('[data-nt="approval"]'); if(tb) tb.style.display = ""; }catch(e){}   // the Kelulusan tab is used by the Boss approval to start a purchase
function apprHash(str){ let h = 5381; for(let i = 0; i < str.length; i++) h = ((h * 33) ^ str.charCodeAt(i)) >>> 0; return h.toString(36); }
/* A fingerprint of what the Boss checks: title, items, justification, budget head and any extra 601 form */
function s601Digest(it){
  const st = it.stages || {}, s6 = st.s601 || {}, has = l=>l && (l.desc || l.qty || l.unitPrice || l.total);
  const ln = l=>[String(l.desc || "").trim(), String(l.qty == null ? "" : l.qty).trim(), Number(l.unitPrice || 0).toFixed(2), Number(lineTotal(l) || 0).toFixed(2)];
  const ex = (k, on)=>{ const v = st[k]; return (s6[on] && v) ? {h: v.budgetHead || "", a: String(v.approvedBudget || ""), d: v.date || "", l: (v.lines || []).filter(has).map(ln)} : null; };
  return apprHash(JSON.stringify({t: String(it.title || "").trim(), n: String(it.notes || "").trim(), h: it.budgetHead || "", a: String(it.approvedBudget || ""), d: s6.date || "", l: (it.lines || []).filter(has).map(ln), vo: ex("vo601", "voOn"), tb: ex("tb601", "tbOn")}));
}
const apprLegacy = it=>!!(it.stages?.s601?.done || STAGES.some((x, i)=>i > 0 && it.stages?.[x.k]?.done));
function apprState(it){
  const a = it.approval601;
  if(!a || !a.status) return apprLegacy(it) ? "legacy" : "none";
  if(a.status === "approved") return a.digest === s601Digest(it) ? "approved" : "changed";
  return a.status;
}
const apprOK = it=>{ if(!apprActive()) return true; const t = apprState(it); return t === "approved" || t === "legacy"; };
function apprOKFor(old, d){
  if(!apprActive()) return true;
  if(old && !old.approval601 && apprLegacy(old)) return true;
  const a = old && old.approval601; return !!(a && a.status === "approved" && a.digest === s601Digest(d));
}
const apprDate = ts=>ts ? dmy(new Date(ts).toLocaleDateString("en-CA")) : "";
function apprInner(){
  const it = items.find(x=>x.id === editingId) || null, a = (it && it.approval601) || {}, stt = it ? apprState(it) : "none";
  const chip = (c, t)=>`<span class="appr-chip ${c}">${t}</span>`;
  const canReq = canEdit && !isBoss && it, resend = stt === "changed" || stt === "rejected";
  let h = `<h4>Kelulusan Bos</h4>`;
  if(stt === "legacy") return h + chip("", "Tiada kelulusan diperlukan") + `<p>Pembelian ini dibuat sebelum sistem kelulusan Bos.</p>`;
  if(stt === "pending") h += chip("pend", "Menunggu kelulusan Bos") + `<p>${esc("Dihantar oleh " + (a.requestedByName || "pengguna") + " pada " + apprDate(a.requestedAt))}</p>`;
  else if(stt === "approved") h += chip("ok", "Diluluskan") + `<p>${esc("Diluluskan oleh " + (a.byName || "Bos") + " pada " + apprDate(a.at))}</p><p>601 boleh diteruskan.</p>`;
  else if(stt === "changed") h += chip("chg", "Diubah selepas kelulusan") + `<p>Butiran 601 telah diubah selepas diluluskan. Hantar semula untuk kelulusan Bos.</p>`;
  else if(stt === "rejected") h += chip("bad", "Ditolak") + `<p>${esc("Ditolak oleh " + (a.byName || "Bos") + " pada " + apprDate(a.at) + ". Sebab: " + (a.note || ""))}</p>`;
  else h += chip("", "Belum dihantar") + `<p>Borang 601 perlu diluluskan oleh Bos sebelum diteruskan. Bos akan menyemak butiran dahulu.</p>`;
  if(!it) h += `<p>Simpan pembelian dahulu, kemudian hantar untuk kelulusan.</p>`;
  const btns = [];
  if(canReq && (stt === "none" || resend)) btns.push(`<button type="button" class="btn primary" id="apprReq">${resend ? "Hantar semula untuk kelulusan" : "Hantar untuk kelulusan Bos"}</button>`);
  if(isBoss && it && stt !== "approved") btns.push(`<button type="button" class="btn primary" id="apprOk">Terima</button>`);
  if(btns.length) h += `<div class="appr-btns">${btns.join("")}</div>`;
  if(isBoss && it && stt === "pending") h += `<textarea id="apprNote" rows="2" placeholder="Sebab penolakan (wajib jika menolak)" aria-label="Sebab penolakan"></textarea><div class="appr-btns"><button type="button" class="btn danger" id="apprNo">Tolak</button></div>`;
  if(isAdmin && !isBoss && !(members || []).some(m=>m.role === "boss")) h += `<p>Belum ada pengguna dengan peranan Bos. Tambah Bos di menu Pengguna.</p>`;
  return h;
}
const apprBoxHTML = ()=>apprActive() ? `<div class="appr full" id="apprBox">${apprInner()}</div>` : "";
function lockAppr(){
  const box = document.querySelector('#steps .step[data-k="s601"]'); if(!box) return;
  const cb = box.querySelector('input[data-f="done"]'); if(!cb) return;
  const it = items.find(x=>x.id === editingId), ok = !apprActive() || (it && apprOK(it));
  if(!ok && !cb.checked){ cb.disabled = true; cb.title = "Perlu kelulusan Bos dahulu"; } else { cb.disabled = false; cb.title = ""; }
}
function refreshAppr(){ const box = $("#apprBox"); if(box) box.innerHTML = apprInner(); lockAppr(); }
async function apprWrite(id, approval){
  const i = items.findIndex(x=>x.id === id); if(i < 0) return false;
  const rec = {...items[i], approval601: approval, updated: Date.now()};
  if(col){ await col.doc(id).set(rec); }
  items[i] = rec; if(!col) persistLocal();
  render(); refreshAppr(); return true;
}
async function apprRequest(){
  const it = items.find(x=>x.id === editingId); if(!it || !canEdit || isBoss) return;
  if(s601Digest(draftFromForm()) !== s601Digest(it)){ toast("Simpan perubahan pada Borang 601 dahulu."); return; }
  try{
    await apprWrite(it.id, {status: "pending", digest: s601Digest(it), requestedBy: (me && me.id) || "", requestedByName: (me && (me.name || me.id)) || "", requestedAt: Date.now()});
    try{ audit("Requested 601 approval", nameOf(it), ""); }catch(e){}
    toast("Permintaan kelulusan dihantar kepada Bos.");
  }catch(e){ toast("Tidak dapat menyimpan kelulusan. Cuba lagi."); }
}
async function apprDecide(ok){
  const it = items.find(x=>x.id === editingId); if(!it) return;
  if(!isBoss){ toast("Hanya Bos boleh memberi kelulusan."); return; }
  if(s601Digest(draftFromForm()) !== s601Digest(it)){ toast("Simpan perubahan pada Borang 601 dahulu."); return; }
  const noteEl = $("#apprNote"), note = (noteEl && noteEl.value || "").trim().slice(0, 300);
  if(!ok && !note){ toast("Sila nyatakan sebab penolakan."); if(noteEl) noteEl.focus(); return; }
  const prev = it.approval601 || {};
  try{
    await apprWrite(it.id, {...prev, status: ok ? "approved" : "rejected", digest: s601Digest(it), by: (me && me.id) || "", byName: (me && (me.name || me.id)) || "", at: Date.now(), note: ok ? "" : note});
    try{ audit(ok ? "Approved 601" : "Rejected 601", nameOf(it), ok ? "" : note); }catch(e){}
    toast(ok ? "601 diluluskan." : "601 ditolak.");
  }catch(e){ toast("Tidak dapat menyimpan kelulusan. Cuba lagi."); }
}
function apprTag(it){
  if(!apprActive()) return "";
  const stt = apprState(it), done = it.stages?.s601?.done;
  const t = stt === "pending" ? ["pend", "Menunggu kelulusan Bos"] : stt === "rejected" ? ["bad", "601 ditolak"] : stt === "changed" ? ["chg", "Diubah selepas kelulusan"] : (stt === "approved" && !done) ? ["ok", "601 diluluskan"] : null;
  return t ? `<div class="tags"><span class="tag appr ${t[0]}">${t[1]}</span></div>` : "";
}
function apprNotes(it){
  const out = [], a = it.approval601; if(!a || !apprActive() || cancelIdx(it) >= 0) return out;
  const stt = apprState(it), nm = nameOf(it), mine = !!(me && a.requestedBy && a.requestedBy === me.id), recent = ts=>Date.now() - (ts || 0) < 14 * 864e5;
  const base = {cat: "approval", item: it.id, step: "s601"};
  if(stt === "pending" && isBoss) out.push({...base, id: `${it.id}:apr:req:${a.requestedAt}`, kind: "warn urgent", pri: -3, title: "601 menunggu kelulusan anda", text: `${nm}: ${a.requestedByName || "Pengguna"} menghantar Borang 601 untuk kelulusan.`});
  if(stt === "approved" && mine && recent(a.at)) out.push({...base, id: `${it.id}:apr:ok:${a.at}`, kind: "ok", pri: -2, title: "601 diluluskan", text: `${nm}: diluluskan oleh ${a.byName || "Bos"}.`});
  if(stt === "rejected" && mine && recent(a.at)) out.push({...base, id: `${it.id}:apr:no:${a.at}`, kind: "warn urgent", pri: -2, title: "601 ditolak", text: `${nm}: ditolak oleh ${a.byName || "Bos"}. Sebab: ${a.note || "-"}`});
  if(stt === "changed" && (mine || isBoss) && !it.stages?.s601?.done) out.push({...base, id: `${it.id}:apr:chg:${a.at}`, kind: "warn", pri: -1, title: "Butiran 601 diubah selepas kelulusan", text: `${nm}: hantar semula untuk kelulusan Bos.`});
  return out;
}
function renderApprBanner(){
  const b = $("#apprBanner"); if(!b) return;
  const n = (isBoss && apprActive()) ? items.filter(it=>isLive(it) && apprState(it) === "pending").length : 0;
  b.hidden = !n; if(n) b.textContent = `${n} pembelian menunggu kelulusan anda. Tekan untuk menapis.`;
}
$("#apprBanner").onclick = ()=>{ filter = "appr"; render(); };
$("#steps").addEventListener("click", e=>{
  const b = e.target.closest("#apprReq, #apprOk, #apprNo"); if(!b) return; e.preventDefault();
  if(b.id === "apprReq") apprRequest(); else apprDecide(b.id === "apprOk");
});
{ const w = wireSteps; wireSteps = function(){ w.apply(this, arguments); lockAppr(); }; }
/* ---------- Boss approval to START a purchase ----------
   A new purchase begins as a DRAFT with its steps locked. The requester presses "Get Boss approval". The Boss is then alerted
   again and again (a bar that cannot be closed, a pop-up and sound every minute, a browser notification, e-mail reminders)
   until the Boss approves or does not approve. NOT APPROVED moves the purchase to its own tab. Purchases that existed before this
   feature have no approval record and count as approved, so nothing already in progress is blocked.
   Note: like the roles, this is enforced in the browser; the OneDrive folder permissions are the real lock. */
/* date and time, same style as the rest of the system (21-Nov-2026 14:35), without the seconds */
function saStamp(ts){ return ts ? fmtStamp(ts).replace(/:\d{2}$/, "") : ""; }
function saGet(it){ return it && it.sa && typeof it.sa === "object" ? it.sa : null; }
const SA_ON = false;   /* Boss approval to start a purchase is switched off. Set to true to bring it back. */
function saState(it){ if(!SA_ON) return "legacy"; const a = saGet(it); if(!a) return "legacy"; return ["draft", "pending", "approved", "rejected"].indexOf(a.status) >= 0 ? a.status : "draft"; }
function saRejected(it){ return saState(it) === "rejected"; }
function saOK(it){ const s = saState(it); return s === "legacy" || s === "approved"; }
function isLive(it){ return cancelIdx(it) < 0 && !saRejected(it); }
function saOn(){ return SA_ON && typeof col !== "undefined" && !!col; }
function saBosses(){ return (typeof members !== "undefined" ? members : []).filter(m=>m.role === "boss"); }
function saValidMail(a){ const doms = cfg("emailDomains", []); return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(a) && doms.some(d=>a.endsWith(d)); }

/* What happens to the approval record when a purchase is saved (also the gate that stops progress before approval). */
function saPrepareSave(old, d, opts){
  if(!saOn()) return {ok: true, sa: (old && old.sa) || null, requested: false};
  const now = Date.now(), who = (me && me.id) || "", nm = (me && (me.name || me.id)) || "", prev = old ? saState(old) : "new";
  let sa = old ? (old.sa || null) : (isBoss ? {status: "approved", auto: true, by: who, byName: nm, at: now, requestedAt: now} : {status: "draft"});
  const unlocked = old ? saOK(old) : isBoss;
  if(!unlocked && STAGES.some(s=>!(s.k === "s601" && isAuto601(d)) && d.stages && d.stages[s.k] && d.stages[s.k].done && !(old && old.stages && old.stages[s.k] && old.stages[s.k].done)))
    return {ok: false, msg: lt("Pembelian ini perlu diluluskan oleh Bos sebelum langkah proses boleh ditandakan selesai.", "This purchase must be approved by the Boss before any process step can be marked done.")};
  let requested = false;
  if(opts && opts.request && !isBoss && (prev === "new" || prev === "draft" || prev === "rejected")){
    if(!saBosses().length) return {ok: false, msg: lt("Belum ada pengguna dengan peranan Bos. Minta pentadbir menambahnya di menu Pengguna.", "There is no user with the Boss role yet. Ask an administrator to add one in the Users menu.")};
    const has = String(d.title || "").trim() && ((d.lines || []).some(l=>l && (l.desc || l.qty || l.unitPrice)) || String(d.notes || "").trim());
    if(!has) return {ok: false, focus: "items", msg: lt("Masukkan sekurang-kurangnya satu barang di bahagian “Senarai Barang” (dalam langkah 601, di bawah “Langkah proses”), atau tulis ulasan di situ, supaya Bos tahu apa yang dimohon.", "Add at least one item in the “Senarai Barang” list (inside step 601, under “Process steps”), or write a note there, so the Boss knows what is being requested.")};
    sa = {status: "pending", requestedBy: who, requestedByName: nm, requestedAt: now, round: ((old && old.sa && old.sa.round) || 0) + 1};
    if(old && old.sa && old.sa.status === "rejected") sa.previous = {byName: old.sa.byName || "", at: old.sa.at || 0, note: old.sa.note || ""};
    requested = true;
  }
  return {ok: true, sa, requested};
}
function saAfterSave(rec, old, sp){
  try{
    if(sp && sp.requested){
      audit("Requested purchase approval", nameOf(rec), "");
      toast(lt("Permintaan kelulusan dihantar kepada Bos. Bos akan diingatkan sehingga membuat keputusan.", "Approval request sent to the Boss. The Boss will be reminded until a decision is made."), 9000);
      saMailTick(true, rec);   // pass the just-saved record: the on-screen list may not have caught up with the save yet
    } else if(!old && sp && sp.sa && sp.sa.status === "draft"){
      toast(lt("Pembelian disimpan sebagai draf. Tekan “Dapatkan kelulusan Bos” untuk meneruskan.", "Saved as a draft. Press “Get Boss approval” to continue."), 9000);
    }
  }catch(e){}
}

/* ----- the Boss decides ----- */
async function saDecide(id, ok, note){
  if(!isBoss){ toast(lt("Hanya Bos boleh memberi kelulusan.", "Only the Boss can approve.")); return false; }
  const i = items.findIndex(x=>x.id === id); if(i < 0) return false;
  const s = saState(items[i]);
  if(s === "legacy" || s === "approved" && ok){ toast(lt("Pembelian ini sudah diluluskan.", "This purchase is already approved.")); return false; }
  note = String(note || "").trim().slice(0, 300);
  if(!ok && !note){ toast(lt("Sila nyatakan sebab tidak diluluskan.", "Please give the reason for not approving.")); return false; }
  const prev = saGet(items[i]) || {};
  const sa = {...prev, status: ok ? "approved" : "rejected", by: (me && me.id) || "", byName: (me && (me.name || me.id)) || "", at: Date.now(), note: ok ? "" : note};
  const rec = {...items[i], sa, updated: Date.now()};
  try{ if(col) await col.doc(id).set(rec); items[i] = rec; if(!col) persistLocal(); }
  catch(e){ toast(lt("Tidak dapat menyimpan keputusan. Cuba lagi.", "Could not save the decision. Try again.")); return false; }
  try{ audit(ok ? "Approved purchase start" : "Rejected purchase start", nameOf(rec), ok ? "" : note); }catch(e){}
  toast(ok ? lt("Pembelian diluluskan. Pemohon boleh meneruskan.", "Purchase approved. The requester can continue.")
           : lt("Tidak diluluskan. Pembelian dipindahkan ke tab Tidak diluluskan.", "Not approved. The purchase was moved to the Not approved tab."), 7000);
  saDecisionMail(rec);
  render();
  return true;
}

/* ----- tags and bell notices ----- */
function saTag(it){
  const s = saState(it), a = saGet(it) || {};
  if(s === "pending") return `<div class="tags"><span class="tag appr pend">${esc(lt("Menunggu kelulusan Bos", "Waiting for Boss approval"))}</span></div>`;
  if(s === "draft") return `<div class="tags"><span class="tag appr">${esc(lt("Belum dihantar untuk kelulusan", "Not sent for approval yet"))}</span></div>`;
  if(s === "rejected") return `<div class="tags"><span class="tag appr bad">${esc(lt("Tidak diluluskan", "Not approved"))}</span><span class="sa-why">${esc(lt("Sebab: ", "Reason: ") + (a.note || "-"))}</span></div>`;
  if(s === "approved" && a.at && Date.now() - a.at < 3 * 864e5 && stageIndex(it) === 0) return `<div class="tags"><span class="tag appr ok">${esc(lt("Diluluskan", "Approved"))}</span></div>`;
  return "";
}
function saNotes(it){
  const out = [], a = saGet(it); if(!a || cancelIdx(it) >= 0) return out;
  const s = saState(it), nm = nameOf(it), mine = !!(me && a.requestedBy && a.requestedBy === me.id), recent = ts=>Date.now() - (ts || 0) < 14 * 864e5, base = {cat: "approval", item: it.id, step: ""};
  if(s === "pending" && isBoss){
    const every = Math.max(15, +cfg("approvalRemindSeconds", 60)) * 1000, bucket = Math.floor((Date.now() - (a.requestedAt || 0)) / every);   // a fresh unread notice every interval: it never goes quiet
    out.push({...base, id: `${it.id}:sa:req:${a.requestedAt}:${bucket}`, kind: "warn urgent", pri: -6, title: lt("Menunggu kelulusan anda", "Waiting for your approval"), text: `${nm}: ${a.requestedByName || lt("Pengguna", "A user")} ${lt("memohon kelulusan untuk memulakan pembelian ini. Tekan untuk meluluskan atau tidak.", "asks for approval to start this purchase. Press to approve or decline.")} (${saStamp(a.requestedAt)})`});
  }
  if(s === "pending" && mine) out.push({...base, id: `${it.id}:sa:wait:${a.requestedAt}`, kind: "info", pri: -1, title: lt("Menunggu kelulusan Bos", "Waiting for Boss approval"), text: `${nm}: ${lt("Bos telah dimaklumkan dan diingatkan sehingga membuat keputusan.", "the Boss has been notified and is reminded until a decision is made.")}`});
  if(s === "approved" && mine && recent(a.at)) out.push({...base, id: `${it.id}:sa:ok:${a.at}`, kind: "ok", pri: -3, title: lt("Pembelian diluluskan", "Purchase approved"), text: `${nm}: ${lt("diluluskan oleh", "approved by")} ${a.byName || "Bos"}. ${lt("Anda boleh meneruskan.", "You can continue.")}`});
  if(s === "rejected" && mine && recent(a.at)) out.push({...base, id: `${it.id}:sa:no:${a.at}`, kind: "warn urgent", pri: -3, title: lt("Pembelian tidak diluluskan", "Purchase not approved"), text: `${nm}: ${lt("tidak diluluskan oleh", "not approved by")} ${a.byName || "Bos"}. ${lt("Sebab", "Reason")}: ${a.note || "-"}`});
  if(s === "draft" && !isBoss && me && it.createdByEmail && String(it.createdByEmail).toLowerCase() === String(me.id || "").toLowerCase())
    out.push({...base, id: `${it.id}:sa:draft`, kind: "warn", pri: -2, title: lt("Belum dihantar untuk kelulusan", "Not sent for approval yet"), text: `${nm}: ${lt("tekan “Dapatkan kelulusan Bos” supaya pembelian boleh diteruskan.", "press “Get Boss approval” so the purchase can continue.")}`});
  return out;
}

/* ----- the box at the top of a purchase ----- */
function saBoxHTML(s, a, it){
  const chip = (c, t)=>`<span class="sa-chip ${c}">${esc(t)}</span>`, p = t=>`<p>${esc(t)}</p>`, canReq = canEdit && !isBoss;
  let h = `<h4>${esc(lt("Kelulusan Bos untuk memulakan pembelian", "Boss approval to start this purchase"))}</h4>`, btns = "";
  const btn = (k, cls, t)=>`<button type="button" class="btn ${cls}" data-sa="${k}">${esc(t)}</button>`;
  if(s === "new"){
    h += chip("draft", lt("Pembelian baharu", "New purchase"));
    h += p(isBoss ? lt("Anda ialah Bos: pembelian ini diluluskan secara automatik apabila disimpan.", "You are the Boss: this purchase is approved automatically when saved.")
                  : lt("Pembelian baharu mesti diluluskan oleh Bos sebelum langkah proses boleh diteruskan. Isi tajuk, kemudian masukkan barang dalam “Senarai Barang” (dalam langkah 601, di bawah “Langkah proses”), dan tekan “Simpan & dapatkan kelulusan Bos”.", "A new purchase must be approved by the Boss before the process steps can continue. Fill in the title, add the items in the “Senarai Barang” list (inside step 601, under “Process steps”), then press “Save & get Boss approval”."));
  } else if(s === "draft"){
    h += chip("draft", lt("Belum dihantar untuk kelulusan", "Not sent for approval yet")) + p(lt("Langkah proses (tarikh, Selesai, dokumen) dikunci sehingga Bos meluluskan. Senarai Barang dan ulasan masih boleh disunting.", "The process steps (dates, Done, documents) stay locked until the Boss approves. The item list and note can still be edited."));
    if(canReq) btns += btn("req", "primary", lt("Dapatkan kelulusan Bos", "Get Boss approval"));
    if(isBoss) btns += btn("ok", "primary", lt("Luluskan", "Approve"));
  } else if(s === "pending"){
    h += chip("pend", lt("Menunggu kelulusan Bos", "Waiting for Boss approval")) + p(lt(`Dihantar oleh ${a.requestedByName || "pengguna"} pada ${saStamp(a.requestedAt)}. Bos diingatkan berulang kali sehingga membuat keputusan. Langkah proses dikunci.`, `Sent by ${a.requestedByName || "a user"} on ${saStamp(a.requestedAt)}. The Boss is reminded again and again until a decision is made. The process steps are locked.`));
    if(isBoss){ h += `<textarea id="saNote" rows="2" placeholder="${esc(lt("Sebab (wajib jika tidak diluluskan)", "Reason (required if not approved)"))}" aria-label="${esc(lt("Sebab", "Reason"))}"></textarea>`; btns += btn("ok", "primary", lt("Luluskan", "Approve")) + btn("no", "danger", lt("Tidak diluluskan", "Not approved")); }
  } else if(s === "approved"){
    h += chip("ok", lt("Diluluskan", "Approved")) + p(lt(`Diluluskan oleh ${a.byName || "Bos"} pada ${saStamp(a.at)}${a.auto ? " (Bos mencipta pembelian ini)" : ""}. Langkah proses dibuka.`, `Approved by ${a.byName || "the Boss"} on ${saStamp(a.at)}${a.auto ? " (the Boss created this purchase)" : ""}. The process steps are open.`));
  } else if(s === "rejected"){
    h += chip("bad", lt("Tidak diluluskan", "Not approved")) + p(lt(`Tidak diluluskan oleh ${a.byName || "Bos"} pada ${saStamp(a.at)}. Sebab: ${a.note || "-"}. Pembelian ini berada dalam tab Tidak diluluskan.`, `Not approved by ${a.byName || "the Boss"} on ${saStamp(a.at)}. Reason: ${a.note || "-"}. This purchase is in the Not approved tab.`));
    if(canReq) { h += p(lt("Kemas kini butiran jika perlu, kemudian hantar semula.", "Update the details if needed, then send it again.")); btns += btn("req", "primary", lt("Hantar semula untuk kelulusan", "Resubmit for approval")); }
    if(isBoss) btns += btn("ok", "primary", lt("Luluskan semula", "Approve after all"));
  }
  if(btns) h += `<div class="appr-btns">${btns}</div>`;
  if(isAdmin && !isBoss && !saBosses().length) h += p(lt("Belum ada pengguna dengan peranan Bos. Tambah Bos di menu Pengguna.", "There is no user with the Boss role yet. Add a Boss in the Users menu."));
  return h;
}
/* The Senarai Barang (items) table and the "Ulasan" note sit inside the 601 step box, but they are what the Boss is asked to approve,
   so they stay editable while the real process steps (dates, Selesai, documents, minit...) are locked. */
function saKeepOpen(el){ return !!(el.closest && el.closest("#itemsBlock")) || el.name === "notes"; }
function saFocus(what){
  if(what !== "items") return;
  const blk = $("#itemsBlock"); if(!blk) return;
  const inp = blk.querySelector("#itemRows input") || $("#btnAddItem");
  try{ blk.scrollIntoView({block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"}); }catch(e){}
  blk.classList.add("sa-flash"); setTimeout(()=>blk.classList.remove("sa-flash"), 2200);
  try{ if(inp && inp.focus) inp.focus({preventScroll: true}); }catch(e){}
}
function saLock(){
  const it = editingId ? items.find(x=>x.id === editingId) : null;
  const locked = saOn() ? (it ? !saOK(it) : !isBoss) : false;
  document.querySelectorAll("#steps input,#steps select,#steps textarea,#steps button,#autoBox input,#autoBox button").forEach(el=>{
    if(saKeepOpen(el)) return;
    if(locked){ if(!el.disabled){ el.disabled = true; el.dataset.saLock = "1"; } }
    else if(el.dataset.saLock){ el.disabled = false; delete el.dataset.saLock; }
  });
  const st = $("#steps"), ab = $("#autoBox"); if(st) st.classList.toggle("sa-locked", locked); if(ab) ab.classList.toggle("sa-locked", locked);
}
function saDialogRefresh(){
  const box = $("#saBox"); if(!box) return;
  const on = saOn(), it = editingId ? items.find(x=>x.id === editingId) : null, s = it ? saState(it) : (on ? "new" : "legacy"), a = (it && saGet(it)) || {};
  const sig = [s, a.status, a.requestedAt, a.at, a.note, a.byName, isBoss, canEdit, editingId || "", LANG].join("|");
  if(box.dataset.sig !== sig){ box.dataset.sig = sig; box.hidden = (s === "legacy"); if(!box.hidden) box.innerHTML = saBoxHTML(s, a, it); }
  const rb = $("#btnSaveReq");
  rb.hidden = !(on && canEdit && !isBoss && (s === "new" || s === "draft" || s === "rejected"));
  rb.textContent = s === "rejected" ? lt("Simpan & hantar semula untuk kelulusan", "Save & resubmit for approval") : lt("Simpan & dapatkan kelulusan Bos", "Save & get Boss approval");
  saLock();
}
$("#saBox").addEventListener("click", e=>{
  const b = e.target.closest("button[data-sa]"); if(!b) return; e.preventDefault();
  if(b.dataset.sa === "req") save({request: true});
  else if(b.dataset.sa === "ok") saDecide(editingId, true, "");
  else if(b.dataset.sa === "no"){ const n = $("#saNote"); saDecide(editingId, false, (n && n.value) || ""); }
});
$("#btnSaveReq").onclick = ()=>save({request: true});

/* ----- the Boss's inbox: every request waiting, with Approve / Not approved ----- */
function saPendingForBoss(){ return isBoss ? items.filter(it=>isLive(it) && saState(it) === "pending") : []; }
function saCardHTML(it){
  const a = saGet(it) || {}, L = (it.lines || []).filter(l=>l && (l.desc || l.qty || l.unitPrice));
  const rows = L.slice(0, 6).map(l=>`<li>${esc(l.desc || "-")}${l.qty != null && l.qty !== "" ? ` × ${esc(l.qty)}` : ""}${lineTotal(l) ? ` — ${esc(money(lineTotal(l)))}` : ""}</li>`).join("") + (L.length > 6 ? `<li>${esc(lt(`+${L.length - 6} lagi`, `+${L.length - 6} more`))}</li>` : "");
  const meta = [[lt("Pemohon", "Requested by"), [it.requester, it.position, it.division].filter(Boolean).join(", ") || a.requestedByName || ""], [lt("Untuk", "For"), it.forWho || ""], [lt("Jenis", "Type"), [it.category, METHOD_LABEL[it.method] || it.method].filter(Boolean).join(" · ")], [lt("Tajuk perbelanjaan", "Budget head"), it.budgetHead || ""], [lt("Anggaran diluluskan", "Approved budget"), it.approvedBudget ? money(+it.approvedBudget) : ""], [lt("Jumlah barang", "Items total"), bestAmount(it) ? money(bestAmount(it)) : ""], [lt("Dihantar", "Sent"), `${a.requestedByName || "-"} · ${saStamp(a.requestedAt)}`]].filter(r=>r[1]);
  const id = esc(it.id);
  return `<div class="sa-card" data-id="${id}"><h4>${esc((it.fileNo ? it.fileNo + " - " : "") + (it.title || "-"))}</h4><div class="sa-meta">${meta.map(r=>`<span><b>${esc(r[0])}:</b> ${esc(r[1])}</span>`).join("")}</div>${it.notes ? `<p class="sa-note">${esc(String(it.notes).slice(0, 300))}</p>` : ""}${rows ? `<ul class="sa-lines">${rows}</ul>` : ""}<textarea data-sa-note="${id}" rows="2" placeholder="${esc(lt("Sebab (wajib jika tidak diluluskan)", "Reason (required if not approved)"))}" aria-label="${esc(lt("Sebab", "Reason"))}"></textarea><div class="sa-row-acts"><button type="button" class="btn primary" data-sa-ok="${id}">${esc(lt("Luluskan", "Approve"))}</button><button type="button" class="btn danger" data-sa-no="${id}">${esc(lt("Tidak diluluskan", "Not approved"))}</button><button type="button" class="btn" data-sa-open="${id}">${esc(lt("Buka butiran", "Open details"))}</button></div></div>`;
}
function saInboxRender(force){
  const host = $("#saList"); if(!host) return;
  $("#saTitle").textContent = lt("Kelulusan Bos: menunggu keputusan anda", "Boss approvals: waiting for your decision"); $("#saClose").textContent = lt("Tutup", "Close");
  const list = saPendingForBoss().sort((x, y)=>((saGet(x) || {}).requestedAt || 0) - ((saGet(y) || {}).requestedAt || 0));
  const sig = list.map(it=>it.id + ":" + (saGet(it) || {}).requestedAt).join(",") + "|" + LANG;
  if(!force && host.dataset.sig === sig) return;          // nothing changed: do not wipe a reason the Boss is typing
  const typed = {}; host.querySelectorAll("textarea[data-sa-note]").forEach(t=>{ if(t.value) typed[t.dataset.saNote] = t.value; });
  host.dataset.sig = sig;
  host.innerHTML = list.length ? list.map(saCardHTML).join("") : `<p class="sa-note">${esc(lt("Tiada permintaan menunggu kelulusan. Terima kasih.", "No requests are waiting. Thank you."))}</p>`;
  host.querySelectorAll("textarea[data-sa-note]").forEach(t=>{ if(typed[t.dataset.saNote]) t.value = typed[t.dataset.saNote]; });
}
function saOpenInbox(){ if(!isBoss) return; saInboxRender(true); if(!$("#saDlg").open) $("#saDlg").showModal(); }
$("#saList").addEventListener("click", async e=>{
  const ok = e.target.closest("[data-sa-ok]"), no = e.target.closest("[data-sa-no]"), op = e.target.closest("[data-sa-open]"); const b = ok || no || op; if(!b) return;
  if(op){ $("#saDlg").close(); openDlg(op.dataset.saOpen); return; }
  const id = (ok || no).dataset[ok ? "saOk" : "saNo"], ta = $("#saList").querySelector(`textarea[data-sa-note="${CSS.escape(id)}"]`);
  b.disabled = true; const done = await saDecide(id, !!ok, ta ? ta.value : ""); b.disabled = false;
  if(done) saInboxRender(true); else if(no && ta && !ta.value.trim()) ta.focus();
});
$("#saClose").onclick = ()=>$("#saDlg").close();

/* ----- non-stop alerts for the Boss ----- */
let saPrevN = 0, saLastAlert = 0, saTitleT = null, saTitleBase = "", saCount = 0, saAC = null;
const saSoundOn = ()=>{ try{ return localStorage.getItem("apt-sa-sound") !== "0"; }catch(e){ return true; } };
function saUnlockAudio(){ try{ if(!saAC){ const AC = window.AudioContext || window.webkitAudioContext; if(AC) saAC = new AC(); } if(saAC && saAC.state === "suspended") saAC.resume(); }catch(e){} }
["click", "keydown", "touchstart"].forEach(ev=>document.addEventListener(ev, saUnlockAudio, {passive: true}));
function saBeep(){
  if(!saSoundOn() || !saAC || saAC.state !== "running") return;
  try{ [[880, 0], [660, .22], [880, .44]].forEach(([f, t])=>{ const o = saAC.createOscillator(), g = saAC.createGain(); o.frequency.value = f; o.type = "sine"; g.gain.value = .08; o.connect(g); g.connect(saAC.destination); o.start(saAC.currentTime + t); o.stop(saAC.currentTime + t + .16); }); }catch(e){}
}
function saBrowserNotify(n){
  try{
    if(!("Notification" in window) || Notification.permission !== "granted") return;
    const nt = new Notification(lt("Kelulusan Bos diperlukan", "Boss approval needed"), {body: lt(`${n} pembelian menunggu kelulusan anda.`, `${n} purchase(s) waiting for your approval.`), tag: "sa-pending", renotify: true, requireInteraction: true});
    nt.onclick = ()=>{ try{ window.focus(); }catch(e){} saOpenInbox(); nt.close(); };
  }catch(e){}
}
function saTitleBlink(n){
  if(n && !saTitleT){ saTitleBase = document.title; let f = false; saTitleT = setInterval(()=>{ f = !f; document.title = f ? `(${saCount}) ${lt("Kelulusan diperlukan", "Approval needed")}` : saTitleBase; }, 1000); }
  if(!n && saTitleT){ clearInterval(saTitleT); saTitleT = null; document.title = saTitleBase || document.title; }
}
function saBarUpdate(n){
  const bar = $("#saBar"); if(!bar) return;
  bar.hidden = !n; if(!n) return;
  $("#saBarTxt").textContent = lt(`${n} pembelian menunggu kelulusan anda. Sila luluskan atau tolak.`, `${n} purchase(s) waiting for your approval. Please approve or decline.`);
  $("#saBarOpen").textContent = lt("Semak & luluskan", "Review & approve");
  $("#saBarSound").textContent = saSoundOn() ? lt("Bunyi: hidup", "Sound: on") : lt("Bunyi: mati", "Sound: off");
  const nb = $("#saBarNotify"); nb.textContent = lt("Benarkan pemberitahuan pelayar", "Allow browser alerts"); nb.hidden = !("Notification" in window) || Notification.permission !== "default";
}
function saAlertNow(n){
  saLastAlert = Date.now();
  const bar = $("#saBar"); if(bar){ bar.classList.remove("ring"); void bar.offsetWidth; bar.classList.add("ring"); }
  toast(lt(`${n} pembelian menunggu kelulusan anda.`, `${n} purchase(s) waiting for your approval.`), 7000);
  saBeep(); saBrowserNotify(n);
}
function saTick(){
  const n = saPendingForBoss().length; saCount = n; saBarUpdate(n); saTitleBlink(n);
  if(!n){ saPrevN = 0; return; }
  const every = Math.max(15, +cfg("approvalRemindSeconds", 60)) * 1000;
  if(n > saPrevN || Date.now() - saLastAlert >= every) saAlertNow(n);
  saPrevN = n;
}
setInterval(()=>{ try{ saTick(); }catch(e){} }, 5000);
$("#saBarOpen").onclick = saOpenInbox;
$("#saBarSound").onclick = ()=>{ try{ localStorage.setItem("apt-sa-sound", saSoundOn() ? "0" : "1"); }catch(e){} saUnlockAudio(); saBarUpdate(saCount); if(saSoundOn()) saBeep(); };
$("#saBarNotify").onclick = ()=>{ try{ Notification.requestPermission().then(()=>saBarUpdate(saCount)); }catch(e){} };

/* ----- e-mail: asks the Boss by e-mail too, and keeps reminding while nobody has decided ----- */
let saMailBusy = false, saMailAt = 0;
async function saMailTick(force, fresh){
  try{
    if(saMailBusy || !cfg("approvalEmail", true) || !saOn() || typeof db === "undefined" || !db || !me || !canEdit || isBoss) return;
    if(!force && Date.now() - saMailAt < 60000) return;
    const pend = items.filter(it=>isLive(it) && saState(it) === "pending" && (saGet(it) || {}).requestedAt);
    if(fresh && saState(fresh) === "pending" && (saGet(fresh) || {}).requestedAt && !pend.some(x=>x.id === fresh.id)) pend.push(fresh);
    if(!pend.length) return; saMailAt = Date.now();
    const to = [...new Set(saBosses().map(m=>String(m.id).toLowerCase()))].filter(saValidMail).filter(notifyEmailOk); if(!to.length) return;
    const svc = await claude.use("mail"); if(!svc) return;
    saMailBusy = true;
    const every = Math.max(5, +cfg("approvalEmailMinutes", 30)) * 60000, log = db.collection("mail");
    for(const it of pend){
      const a = saGet(it), n = Math.floor((Date.now() - a.requestedAt) / every), key = `sa:${it.id}:${a.requestedAt}`;
      const prev = await log.doc(key).get(); if(prev && prev.exists && (prev.data().n || 0) >= n && prev.data().sent) continue;   // already sent for this interval
      await log.doc(key).set({at: Date.now(), by: me.id, to, n, sent: true});                                               // mark first so two people do not both send it
      const nm = String(it.title || "Pembelian").replace(/[\r\n]+/g, " ").slice(0, 150), link = location.origin + location.pathname.replace(/index\.html$/, "") + "#p=" + encodeURIComponent(it.id);
      const L = (it.lines || []).filter(l=>l && (l.desc || l.qty)).slice(0, 8).map(l=>`  - ${String(l.desc || "-").slice(0, 80)}${l.qty ? " x " + l.qty : ""}`);
      const text = [`Salam,`, ``, n ? `PERINGATAN ${n}: permohonan untuk MEMULAKAN pembelian berikut masih menunggu kelulusan anda.` : `Satu permohonan untuk MEMULAKAN pembelian menunggu kelulusan anda.`, ``,
        `Tajuk    : ${nm}`, `Pemohon  : ${[it.requester, it.division].filter(Boolean).join(", ") || a.requestedByName || "-"}`, `Dihantar : ${a.requestedByName || "-"}, ${saStamp(a.requestedAt)}`, `Anggaran : ${bestAmount(it) ? money(bestAmount(it)) : "-"}`, ...(L.length ? [`Barang   :`, ...L] : []), ``,
        `Sila buka sistem dan tekan "Luluskan" atau "Tidak diluluskan": ${link}`, ``, `Please open the system and press Approve or Not approved. Reminders continue until a decision is made.`, ``, `E-mel ini dihantar secara automatik oleh Sistem Pemantauan Pembelian SYSHHB.`].join("\n");
      const r = await svc.send(to, `${n ? "PERINGATAN: " : ""}Kelulusan Bos diperlukan: ${nm}`.slice(0, 250), text);
      if(!r.ok){ await log.doc(key).delete().catch(()=>{}); if(r.reason === "consent") saAskMailConsent(svc); return; }
    }
  }catch(e){} finally{ saMailBusy = false; }
}
function saAskMailConsent(svc){
  try{ if(sessionStorage.getItem("apt-sa-mail-asked")) return; sessionStorage.setItem("apt-sa-mail-asked", "1"); }catch(e){}
  if(confirm("Untuk menghantar e-mel peringatan kepada Bos, sistem memerlukan kebenaran e-mel daripada Microsoft (sekali sahaja). Teruskan?\n\nTo e-mail the Boss reminders, the system needs mail permission from Microsoft (one time). Continue?")) svc.grant();
}
async function saDecisionMail(rec){   // best effort, never asks for permission
  try{
    const a = saGet(rec), to = String((a && a.requestedBy) || "").toLowerCase();
    if(!cfg("approvalEmail", true) || !saOn() || typeof db === "undefined" || !db || !me || !saValidMail(to) || !notifyEmailOk(to) || to === String(me.id || "").toLowerCase()) return;
    const svc = await claude.use("mail"); if(!svc) return;
    const log = db.collection("mail"), key = `sa:${rec.id}:d:${a.at}`; const prev = await log.doc(key).get(); if(prev && prev.exists) return;
    await log.doc(key).set({at: Date.now(), by: me.id, to: [to]});
    const nm = String(rec.title || "Pembelian").replace(/[\r\n]+/g, " ").slice(0, 150), ok = a.status === "approved", link = location.origin + location.pathname.replace(/index\.html$/, "") + "#p=" + encodeURIComponent(rec.id);
    const text = [`Salam,`, ``, ok ? `Pembelian anda telah DILULUSKAN oleh ${a.byName || "Bos"}. Anda boleh meneruskan.` : `Pembelian anda TIDAK DILULUSKAN oleh ${a.byName || "Bos"}.`, ``, `Tajuk : ${nm}`, `Masa  : ${saStamp(a.at)}`, ...(ok ? [] : [`Sebab : ${a.note || "-"}`]), ``, `Buka dalam sistem: ${link}`, ``, `E-mel ini dihantar secara automatik oleh Sistem Pemantauan Pembelian SYSHHB.`].join("\n");
    const r = await svc.send([to], `${ok ? "Diluluskan" : "Tidak diluluskan"}: ${nm}`.slice(0, 250), text);
    if(!r.ok) await log.doc(key).delete().catch(()=>{});
  }catch(e){}
}
function saRefresh(){
  saTick();
  if($("#saDlg").open) saInboxRender(false);
  if($("#dlg").open) saDialogRefresh();
  saMailTick(false);
}
{ const r = render; render = function(){ const v = r.apply(this, arguments); try{ saRefresh(); }catch(e){} return v; }; }
{ const w = wireSteps; wireSteps = function(){ const v = w.apply(this, arguments); try{ saLock(); }catch(e){} return v; }; }
{ const o = openDlg; openDlg = function(){ const v = o.apply(this, arguments); try{ saDialogRefresh(); }catch(e){} return v; }; }
try{ Object.assign(AUDIT_MS, {"Requested purchase approval":"Memohon kelulusan pembelian", "Approved purchase start":"Meluluskan permulaan pembelian", "Rejected purchase start":"Tidak meluluskan pembelian"}); }catch(e){}
try{ Object.assign(AUDIT_MS, {"Requested 601 approval":"Memohon kelulusan 601", "Approved 601":"Meluluskan 601", "Rejected 601":"Menolak 601"}); }catch(e){}
/* ---------- Dates are typed or picked as 17-Nov-2026 ---------- */
const DP_MON = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const DP_ALIAS = {jan:1, feb:2, mar:3, mac:3, apr:4, may:5, mei:5, jun:6, jul:7, aug:8, ogo:8, sep:9, oct:10, okt:10, nov:11, dec:12, dis:12};
function dpShow(iso, month){
  const m = month ? /^(\d{4})-(\d{2})$/.exec(iso || "") : /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || "");
  if(!m) return ""; return month ? `${DP_MON[+m[2] - 1]}-${m[1]}` : `${m[3]}-${DP_MON[+m[2] - 1]}-${m[1]}`;
}
/* Reads 17-Nov-2026, 17 Nov 26, 17/11/2026, 17-11-2026, 17112026 or 2026-11-17. Returns "yyyy-mm-dd" (or "yyyy-mm" for a month), "" for empty text, null when it cannot be read. */
function parseDateText(txt, month){
  const t = String(txt || "").replace(/\u00a0/g, " ").trim(); if(!t) return "";
  const ok = (y, mo, d)=>{
    y = +y; mo = +mo; d = +d; if(y < 100) y += 2000;
    if(mo < 1 || mo > 12 || y < 1900 || y > 2200) return null;
    if(month) return `${y}-${String(mo).padStart(2, "0")}`;
    const dt = new Date(y, mo - 1, d); if(dt.getFullYear() !== y || dt.getMonth() !== mo - 1 || dt.getDate() !== d) return null;
    return `${y}-${String(mo).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
  };
  let m;
  if(month){
    if((m = /^(\d{4})-(\d{1,2})$/.exec(t))) return ok(m[1], m[2], 1);
    if((m = /^([A-Za-z]{3,9})[\s\-\/.,]*(\d{2,4})$/.exec(t))){ const mo = DP_ALIAS[m[1].slice(0, 3).toLowerCase()]; return mo ? ok(m[2], mo, 1) : null; }
    if((m = /^(\d{1,2})[\s\-\/.](\d{2,4})$/.exec(t))) return ok(m[2], m[1], 1);
    return null;
  }
  if((m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(t))) return ok(m[1], m[2], m[3]);
  if((m = /^(\d{1,2})[\s\-\/.,]*([A-Za-z]{3,9})[\s\-\/.,]*(\d{2,4})$/.exec(t))){ const mo = DP_ALIAS[m[2].slice(0, 3).toLowerCase()]; return mo ? ok(m[3], mo, m[1]) : null; }
  if((m = /^(\d{1,2})\s*[\/.\-\s]\s*(\d{1,2})\s*[\/.\-\s]\s*(\d{2,4})$/.exec(t))) return ok(m[3], m[2], m[1]);
  if((m = /^(\d{2})(\d{2})(\d{4})$/.exec(t))) return ok(m[3], m[2], m[1]);
  return null;
}
(function(){
  const desc = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value");
  Object.defineProperty(HTMLInputElement.prototype, "value", {configurable: true, enumerable: desc.enumerable, get(){ return desc.get.call(this); }, set(v){ desc.set.call(this, v); if(this.__dpSync) this.__dpSync(); }});
  const CAL = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>';
  function enhance(inp){
    if(inp.__dpSync || (inp.type !== "date" && inp.type !== "month")) return;
    const month = inp.type === "month";
    const wrap = document.createElement("span"); wrap.className = "dp";
    const txt = document.createElement("input"); txt.type = "text"; txt.className = "dp-text"; txt.autocomplete = "off"; txt.spellcheck = false; txt.maxLength = 24; txt.placeholder = month ? "Nov-2026" : "17-Nov-2026"; txt.setAttribute("inputmode", "text");
    const btn = document.createElement("button"); btn.type = "button"; btn.className = "dp-btn"; btn.tabIndex = -1; btn.setAttribute("aria-label", month ? "Pilih bulan" : "Pilih tarikh"); btn.innerHTML = CAL;
    const sync = ()=>{ txt.value = dpShow(inp.value, month); txt.disabled = inp.disabled; txt.readOnly = inp.readOnly; btn.disabled = inp.disabled || inp.readOnly; txt.classList.remove("dp-bad"); };
    inp.__dpSync = sync;
    inp.before(wrap); wrap.append(txt, btn, inp);
    inp.classList.add("dp-src"); inp.tabIndex = -1; inp.setAttribute("aria-hidden", "true");
    const commit = ()=>{
      const iso = parseDateText(txt.value, month);
      if(iso === null){ toast(month ? "Bulan tidak sah. Guna format Nov-2026." : "Tarikh tidak sah. Guna format 17-Nov-2026."); txt.value = dpShow(inp.value, month); return; }
      if(iso !== inp.value){ inp.value = iso; inp.dispatchEvent(new Event("input", {bubbles: true})); inp.dispatchEvent(new Event("change", {bubbles: true})); }
      txt.value = dpShow(iso, month);
    };
    txt.addEventListener("blur", commit); txt.addEventListener("change", commit);
    txt.addEventListener("keydown", e=>{ if(e.key === "Enter") commit(); });
    btn.addEventListener("click", ()=>{ try{ inp.showPicker(); }catch(e){ try{ inp.focus(); inp.click(); }catch(x){} } });
    inp.addEventListener("change", sync);
    new MutationObserver(sync).observe(inp, {attributes: true, attributeFilter: ["disabled", "readonly"]});
    sync();
  }
  const SEL = 'input[type="date"], input[type="month"]';
  const scan = root=>{ if(root.matches && root.matches(SEL)) enhance(root); if(root.querySelectorAll) root.querySelectorAll(SEL).forEach(enhance); };
  scan(document);
  new MutationObserver(ms=>{ ms.forEach(m=>m.addedNodes.forEach(n=>{ if(n.nodeType === 1) scan(n); })); }).observe(document.body, {childList: true, subtree: true});
})();
