/* ---------- Export ---------- */
async function exportCsv(){
  audit("Exported to Excel", "", `${items.length} pembelian`);
  const head = ["No. Fail","Tajuk","Pemohon","Bahagian","Untuk","Tajuk Perbelanjaan","Kaedah","Pembekal","No. Sijil Pembekal","Barang","Jumlah Barang (B$)","No. Siri","Langkah Semasa","Dibuat oleh"];
  STAGES.forEach(s=>{ head.push(`${s.code} selesai`); s.fields.forEach(f=>head.push(`${s.code} ${f.label}`)); head.push(`${s.code} catatan`); });
  head.push("Jenis Pembelian","Kaedah (paparan)");
  MINIT.forEach(m=>{ head.push(`${m.code} selesai`); m.fields.forEach(f=>head.push(`${m.code} ${f.label}`)); head.push(`${m.code} catatan`); });
  BOXES.forEach(B=>{ head.push(`${B.code} selesai`); B.fields.forEach(f=>head.push(`${B.code} ${f.label}`)); head.push(`${B.code} catatan`); });
  head.push(CSV_DATA_COL);
  const rows = items.map(it=>{
    const cur = stageIndex(it);
    const r = [it.fileNo,it.title,it.requester,it.division,it.forWho,it.budgetHead,it.method,it.supplier,it.supplierCert,
      (it.lines||[]).map(l=>`${l.desc} x${l.qty} @ ${l.unitPrice}`).join("; "), itemsTotal(it.lines).toFixed(2),
      (it.lines||[]).map(l=>l.serials).filter(Boolean).join(" / ").replace(/\n/g," / "),
      cur===STAGES.length?"Selesai":STAGES[cur].code, it.createdBy||""];
    STAGES.forEach(s=>{ const st=it.stages?.[s.k]||{}; r.push(st.done?"Ya":"Tidak"); s.fields.forEach(f=>r.push(Array.isArray(st[f.k])?st[f.k].join("; "):st[f.k])); r.push(st.note); });
    r.push(CAT_LABEL[it.category]||"", METHOD_LABEL[it.method]||it.method||"");
    MINIT.forEach(m=>{ const st=it.stages?.[m.k]||{}; if(!needsMinit(it)){ r.push("", ...m.fields.map(()=>""), ""); return; } r.push(st.done?"Ya":"Tidak"); m.fields.forEach(f=>r.push(st[f.k])); r.push(st.note); });
    BOXES.forEach(B=>{ const st=it.stages?.[B.k]||{}; if(!needsTender(it)) r.push("", ...B.fields.map(()=>""), ""); else { r.push(st.done?"Ya":"Tidak"); B.fields.forEach(f=>r.push(f.type==="list" && Array.isArray(st[f.k+"List"]) ? st[f.k+"List"].map(x=>x.ref?`${x.name} ${/^\(/.test(x.ref) ? x.ref : "("+x.ref+")"}`:x.name).join("; ") : st[f.k])); r.push(st.note); } });
    r.push(JSON.stringify(it));
    return r;
  });
  const csv = "\uFEFF" + [head,...rows].map(r=>r.map(csvCell).join(",")).join("\r\n");
  const filename = `pembelian-aset-${today()}.csv`;
  try{
    const dl = window.claude ? await claude.use("downloads") : null;
    if(dl){ await dl.save({filename, data: csv}); return; }
  }catch(e){ if(e && e.code){ toast("Eksport dibatalkan."); return; } }
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([csv],{type:"text/csv"}));
  a.download = filename; document.body.appendChild(a); a.click(); a.remove();
}

/* ---------- Import from Excel (CSV) ---------- */
const CSV_DATA_COL = "Data sistem (jangan ubah)";
function parseCsv(text){
  const first = text.split(/\r?\n/)[0] || "", d = (first.split(";").length > first.split(",").length) ? ";" : ",";
  const rows = []; let row = [], cell = "", q = false;
  for(let i=0;i<text.length;i++){
    const c = text[i];
    if(q){ if(c==='"'){ if(text[i+1]==='"'){ cell+='"'; i++; } else q = false; } else cell += c; }
    else if(c==='"') q = true;
    else if(c===d){ row.push(cell); cell = ""; }
    else if(c==='\n' || c==='\r'){ if(c==='\r' && text[i+1]==='\n') i++; row.push(cell); rows.push(row); row = []; cell = ""; }
    else cell += c;
  }
  if(cell!=="" || row.length){ row.push(cell); rows.push(row); }
  return rows;
}
function rowToItem(head, r){
  const get = name=>{ const i = head.indexOf(name); return i>=0 ? String(r[i]??"").trim() : ""; };
  const yes = v=>/^(ya|yes|true|1|\u2713|selesai|done)$/i.test(String(v).trim());
  const rev = (map, v)=>{ v = String(v||"").trim(); if(!v) return ""; if(map[v]!==undefined) return v; const k = Object.keys(map).find(k=>String(map[k]).toLowerCase()===v.toLowerCase() || String(map[k]).replace(/\s*\(.*\)$/,"").toLowerCase()===v.replace(/\s*\(.*\)$/,"").toLowerCase()); return k || v; };
  const it = {fileNo:get("No. Fail"), title:get("Tajuk"), requester:get("Pemohon"), division:get("Bahagian"), forWho:get("Untuk"), budgetHead:get("Tajuk Perbelanjaan"),
    method: rev(METHOD_LABEL, get("Kaedah") || get("Kaedah (paparan)")), supplier:get("Pembekal"), supplierCert:get("No. Sijil Pembekal"),
    category: rev(CAT_LABEL, get("Jenis Pembelian")), stages:{}};
  if(/^tender$/i.test(it.method) || /^tawaran/i.test(it.method)) it.method = "Tender";
  it.lines = get("Barang").split(/;\s*/).map(x=>x.trim()).filter(Boolean).map(x=>{ const m = x.match(/^(.*) x(.*?) @ (\S*)$/); return m ? {desc:m[1], qty:m[2]==="undefined"?"":m[2], unitPrice:m[3]==="undefined"?"":m[3]} : {desc:x}; });
  if(!it.lines.length) it.lines = [{}];
  [...STAGES, ...MINIT, ...BOXES].forEach(def=>{
    const st = {}, done = get(`${def.code} selesai`);
    if(done) st.done = yes(done);
    (def.fields||[]).forEach(f=>{
      let v = get(`${def.code} ${f.label}`); if(!v) return;
      if(f.type==="checks") v = v.split(/;\s*/).filter(Boolean);
      if(f.type==="list"){ const list = v.split(/;\s*/).filter(Boolean).map(x=>{ const m = x.match(/^(.*?)\s+(\(.*)$/); return m ? {name:m[1].trim(), ref:m[2].trim()} : {name:x.trim(), ref:""}; }); st[f.k+"List"] = list; v = list.map(x=>x.name).join(", "); }
      st[f.k] = v;
    });
    const note = get(`${def.code} catatan`); if(note) st.note = note;
    if(Object.keys(st).length) it.stages[def.k] = st;
  });
  return it;
}
let impPlan = [];
async function importCsv(file){
  if(!canEdit){ toast("Anda tidak mempunyai kebenaran untuk mengimport."); return; }
  if(file.size > 8*1024*1024){ toast("Fail terlalu besar untuk diimport."); return; }
  let rows;
  try{ rows = parseCsv((await file.text()).replace(/^\uFEFF/, "")).filter(r=>r.some(c=>String(c).trim())).slice(0, 5001).map(r=>r.map(c=>/^'[=+\-@]/.test(c) ? c.slice(1) : c)); }catch(e){ toast("Fail tidak dapat dibaca. Gunakan fail CSV."); return; }
  if(rows.length < 2){ toast("Tiada pembelian dalam fail ini."); return; }
  const head = rows[0].map(h=>String(h).trim()), ji = head.indexOf(CSV_DATA_COL);
  if(head.indexOf("Tajuk")<0 && ji<0){ toast("Lajur \u201cTajuk\u201d tidak dijumpai. Gunakan fail daripada Eksport ke Excel (CSV)."); return; }
  const found = [];
  rows.slice(1).forEach(r=>{
    let it = null;
    if(ji>=0 && r[ji]){ try{ it = JSON.parse(r[ji]); }catch(e){} }
    if(!it) it = rowToItem(head, r);
    if(it && typeof it === "object" && String(it.title||"").trim()) found.push(cleanImported(it));
  });
  const newId = ()=>"p"+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
  const same = (a,b)=>String(a||"").trim().toLowerCase()===String(b||"").trim().toLowerCase();
  impPlan = found.map(it=>{
    const ex = items.find(x=>(it.id && x.id===it.id) || (same(x.title, it.title) && same(x.fileNo, it.fileNo)));
    const rec = {...it, id: ex ? ex.id : (it.id && !items.some(x=>x.id===it.id) ? it.id : newId()), created: ex?.created || it.created || Date.now(), updated: Date.now()};
    if(ex){ if(ex.sa) rec.sa = ex.sa; else delete rec.sa; }   // an import never changes the approval status of a purchase that already exists
    return {rec, isNew: !ex};
  });
  if(!impPlan.length){ toast("Tiada pembelian dengan tajuk dalam fail ini."); return; }
  const nNew = impPlan.filter(x=>x.isNew).length;
  $("#impSum").textContent = `${impPlan.length} pembelian dijumpai: ${nNew} baharu, ${impPlan.length-nNew} akan dikemas kini.`;
  $("#impList").innerHTML = impPlan.map(x=>`<li><span class="tag ${x.isNew?"cat":"met"}">${x.isNew?"Baharu":"Kemas kini"}</span> ${esc(nameOf(x.rec))}</li>`).join("");
  $("#impDlg").showModal();
}
$("#btnImport").onclick = ()=>{ $("#importFile").value = ""; $("#importFile").click(); };
$("#importFile").onchange = e=>{ const f = e.target.files[0]; if(f) importCsv(f); };
$("#impClose").onclick = $("#impCancel").onclick = ()=>$("#impDlg").close();
$("#impGo").onclick = async ()=>{
  const b = $("#impGo"); b.disabled = true;
  let ok = 0;
  try{
    for(const {rec} of impPlan){
      if(col) await col.doc(rec.id).set(rec);
      else { const i = items.findIndex(x=>x.id===rec.id); if(i>=0) items[i] = rec; else items.push(rec); }
      ok++;
    }
    if(!col){ persistLocal(); render(); }
    audit("Imported from Excel", "", `${ok} pembelian`);
    toast(`${ok} pembelian diimport.`);
    $("#impDlg").close();
  }catch(e){ toast(`${ok} pembelian diimport sebelum ralat berlaku. Cuba lagi.`); }
  b.disabled = false;
};

/* ---------- Login and users ---------- */
let userCap = null, me = null, isAdmin = false, isBoss = false, memCol = null, members = [], shareAdmin = false, myRole = "viewer", auditSub = false;
function applyRole(r){ myRole = r; canEdit = r==="editor" || r==="admin" || r==="boss"; isAdmin = r==="admin" || r==="boss"; isBoss = r==="boss"; }
function subscribeAudit(){
  if(auditSub || !auditCol) return; auditSub = true;
  auditCol.orderBy("at","desc").limit(500).onSnapshot(snap=>{ auditRows = snap.docs.map(d=>({...d.data(), id:d.id})); renderAudit(); }, ()=>{ auditSub = false; });
}
function setGate(html){ $("#gateBody").innerHTML = html; $("#gate").hidden = false; }
function hideGate(){ $("#gate").hidden = true; }
function showMe(){
  if(!me) return;
  $("#meChip").hidden = false;
  $("#meAvatar").src = me.avatarUrl;
  $("#meName").textContent = me.name || "Telah log masuk";
}
let uChosen = null, uHits = [];
const ROLE_NAME = {viewer:"Pemerhati", editor:"Penyunting", admin:"Pentadbir", boss:"Bos"};
function shareBtn(m){ return window.msShareFolder ? `<button type="button" class="btn" data-share="${esc(m.id)}">Kongsi folder</button>` : ""; }
async function renderMembers(){
  const admins = $("#uAdmins"), host = $("#uMembers"); if(!host) return;
  admins.innerHTML = `<li><img alt=""><span class="who"><b></b><small>Anda</small></span><span class="tag admin">Pentadbir</span></li>`;
  admins.querySelector("img").src = me.avatarUrl;
  admins.querySelector("b").textContent = me.name || "Anda";
  $("#uCount").textContent = members.length;
  $("#uPolicy").textContent = members.length
    ? "Hanya orang dalam senarai ini (dan pentadbir) boleh log masuk. Peranan mereka menentukan apa yang boleh dilakukan."
    : "Belum ada pengguna ditambah. Hanya orang dalam senarai ini (dan pemilik sistem) boleh log masuk.";
  const ids = members.map(m=>m.id);
  const ps = ids.length && userCap ? await userCap.profiles(ids) : {};
  const roleSel = m=>`<select class="u-role" data-role="${esc(m.id)}" aria-label="Peranan">${["viewer","editor","admin","boss"].map(r=>`<option value="${r}" ${ (m.role||"viewer")===r?"selected":""}>${ROLE_NAME[r]}</option>`).join("")}</select>`;
  host.innerHTML = members.map(m=>`<li data-id="${esc(m.id)}"><img alt=""><span class="who"><b></b><small></small></span>${roleSel(m)}${shareBtn(m)}<button type="button" class="btn danger" data-rm="${esc(m.id)}">Buang</button></li>`).join("");
  host.querySelectorAll("[data-role]").forEach(sel=>sel.onchange=async()=>{
    try{ await memCol.doc(sel.dataset.role).update({role: sel.value}); audit("Changed user role", "", "kepada " + ROLE_NAME[sel.value], {target: sel.dataset.role}); toast("Peranan dikemas kini."); shareFolderWith(sel.dataset.role, sel.value, true); }
    catch(e){ toast("Tidak dapat menukar peranan. Cuba lagi."); }
  });
  host.querySelectorAll("li[data-id]").forEach(li=>{
    const p = ps[li.dataset.id] || {}, m = members.find(x=>x.id===li.dataset.id);
    li.querySelector("img").src = p.avatarUrl || "";
    li.querySelector("b").textContent = p.name || "Rakan sekerja";
    li.querySelector("small").textContent = p.email || (m && m.added ? "Ditambah " + fmtDate(new Date(m.added).toISOString().slice(0,10)) : "");
  });
  host.querySelectorAll("[data-share]").forEach(b=>b.onclick=async()=>{ b.disabled = true; const m = members.find(x=>x.id === b.dataset.share); await shareFolderWith(b.dataset.share, (m && m.role) || "viewer"); b.disabled = false; });
  host.querySelectorAll("[data-rm]").forEach(b=>b.onclick=async()=>{
    if(!b.dataset.armed){ b.dataset.armed="1"; b.classList.add("armed"); b.textContent="Sahkan buang"; setTimeout(()=>{ if(b.isConnected){ delete b.dataset.armed; b.classList.remove("armed"); b.textContent="Buang"; } },5000); return; }
    try{ await memCol.doc(b.dataset.rm).delete(); audit("Removed user", "", "", {target:b.dataset.rm}); toast("Pengguna dibuang."); }
    catch(e){ toast("Tidak dapat membuang pengguna. Cuba lagi."); }
  });
}
function renderPick(){
  const wrap = $("#usersDlg .ua-pick"), inp = $("#uSearch");
  let chip = wrap.querySelector(".ua-chosen");
  if(uChosen){
    inp.hidden = true; $("#uResults").hidden = true;
    if(!chip){ chip = document.createElement("div"); chip.className = "ua-chosen"; wrap.prepend(chip); }
    chip.innerHTML = `<img alt=""><b></b><button type="button" aria-label="Kosongkan">✕</button>`;
    chip.querySelector("img").src = uChosen.avatarUrl; chip.querySelector("b").textContent = uChosen.name;
    chip.querySelector("button").onclick = ()=>{ uChosen = null; renderPick(); inp.value = ""; inp.focus(); };
  } else { if(chip) chip.remove(); inp.hidden = false; }
  $("#uAdd").disabled = !uChosen;
}
async function searchUsers(q){
  const menu = $("#uResults");
  if(!q.trim()){ menu.hidden = true; menu.innerHTML = ""; return; }
  const hits = userCap ? await userCap.search(q) : [];
  uHits = hits.filter(h=>!h.isMe);
  menu.hidden = false;
  if(!uHits.length){ menu.innerHTML = `<li class="none">Tiada rakan sekerja dengan nama itu.</li>`; return; }
  menu.innerHTML = uHits.map((h,i)=>{ const taken = members.some(m=>m.id===h.id); return `<li role="option" data-i="${i}" class="${taken?"taken":""}"><img alt=""><span class="who"><b></b><small>${taken?"Sudah ditambah":""}</small></span></li>`; }).join("");
  menu.querySelectorAll("li[data-i]").forEach(li=>{
    const h = uHits[+li.dataset.i];
    li.querySelector("img").src = h.avatarUrl; li.querySelector("b").textContent = h.name;
    if(!li.classList.contains("taken")){ const sm = li.querySelector("small"); sm.textContent = h.email || (h.guest ? "Tetamu" : ""); }
    li.onmousedown = e=>{ e.preventDefault(); if(li.classList.contains("taken")) return; uChosen = h; renderPick(); };
  });
}
async function shareFolderWith(email, role, quiet){
  if(!window.msShareFolder) return null;
  try{ await window.msShareFolder(email, role); if(!quiet) toast("Folder OneDrive dikongsi dengan " + email + "."); return true; }
  catch(e){ toast("Tidak dapat berkongsi folder dengan " + email + " secara automatik (" + ((e && (e.status || e.code)) || "ralat") + "). Kongsi folder itu dalam OneDrive secara manual.", 6500); return false; }
}
async function addChosen(){
  if(!uChosen) return;
  const b = $("#uAdd"); b.disabled = true; b.textContent = "Menambah…";
  try{
    await memCol.doc(uChosen.id).set({id:uChosen.id, role:$("#uRole").value, added:Date.now()});
    audit("Added user", "", "sebagai " + ROLE_NAME[$("#uRole").value], {target:uChosen.id});
    toast(`${uChosen.name} ditambah sebagai ${ROLE_NAME[$("#uRole").value]}.`);
    await shareFolderWith(uChosen.id, $("#uRole").value);
    uChosen = null; $("#uSearch").value = ""; renderPick();
  }catch(e){ toast("Tidak dapat menambah pengguna. Cuba lagi."); }
  b.textContent = "Tambah pengguna"; $("#uAdd").disabled = !uChosen;
}
function openUsers(){ uChosen = null; $("#uSearch").value = ""; $("#uResults").hidden = true; renderPick(); renderMembers(); $("#usersDlg").showModal(); setTimeout(()=>$("#uSearch").focus(), 50); }

function gateLogin(onEnter){
  setGate(`<img class="av" alt="" id="gAv"><h2 id="gName"></h2><p id="gSub"></p><button type="button" class="btn primary" id="gEnter">Log masuk</button>`);
  $("#gAv").src = me.avatarUrl;
  $("#gName").textContent = me.name ? "Selamat datang, " + me.name : "Selamat datang";
  $("#gSub").textContent = (me.email ? me.email + ", " : "") + ROLE_NAME[myRole];
  $("#gEnter").onclick = ()=>{ try{ sessionStorage.setItem("apt-login","1"); }catch(e){} audit("Logged in", "", "Sebagai " + ROLE_NAME[myRole].toLowerCase()); hideGate(); onEnter(); };
  { let seen = false; try{ seen = sessionStorage.getItem("apt-login")==="1"; sessionStorage.setItem("apt-login","1"); }catch(e){}
    if(!seen) audit("Logged in", "", "Sebagai " + ROLE_NAME[myRole].toLowerCase());
    hideGate(); onEnter(); }
}
function gateDenied(){
  setGate(`<img class="av" alt="" id="gAv"><h2 id="gName"></h2><div class="no">Anda belum mempunyai akses ke sistem ini. Minta pentadbir menambah anda di bahagian <b>Pengguna</b>, kemudian muat semula halaman ini.</div>`);
  $("#gAv").src = me.avatarUrl;
  $("#gName").textContent = me.name || "Telah log masuk";
}
function gateNoId(){
  setGate(`<h2>Sila log masuk</h2><div class="no">Buka halaman ini semasa log masuk ke akaun Claude dalam organisasi anda, kemudian muat semula.</div>`);
}

/* ---------- Audit log ---------- */
let auditCol = null, auditRows = [];
const AUDIT_KIND = {"Logged in":"login","Created purchase":"create","Updated purchase":"update","Uploaded file":"upload","Removed file":"delete","Deleted purchase":"delete","Added user":"create","Removed user":"delete","Changed user role":"update","Downloaded PDF":"login","Exported to Excel":"login","Exported audit log":"login"};
const FIELD_LABEL = {fileNo:"No. Fail",title:"Tajuk",requester:"Pemohon",position:"Jawatan",division:"Bahagian",forWho:"Untuk",budgetHead:"Tajuk Perbelanjaan",approvedBudget:"Anggaran yang diluluskan",category:"Jenis pembelian",method:"Kaedah pembelian",supplier:"Nama Syarikat",supplierCert:"No. Sijil Pembekal",notes:"Ulasan mengenai keperluan",inBudget:"Dalam anggaran (Ya/Tidak)",lines:"Senarai barang"};
const AUDIT_MS = {"Logged in":"Log masuk","Created purchase":"Cipta pembelian","Updated purchase":"Kemas kini pembelian","Uploaded file":"Muat naik fail","Removed file":"Buang fail","Deleted purchase":"Padam pembelian","Added user":"Tambah pengguna","Removed user":"Buang pengguna","Changed user role":"Tukar peranan","Downloaded PDF":"Muat turun PDF","Exported to Excel":"Eksport ke Excel","Exported audit log":"Eksport log audit"};
function audit(action, purchase, detail, extra){
  if(!auditCol || !me || !me.id) return;
  const at = Date.now();
  const id = at.toString(36) + Math.random().toString(36).slice(2,7);
  auditCol.doc(id).set({at, by: me.id, action, purchase: purchase||"", detail: detail||"", ...(extra||{})}).catch(()=>{});
}
/* ---------- Who is signed in, and for how long ----------
   Every user's session is recorded in presence.json (start, last seen, end). Administrators get a notification when
   someone else signs in and can see how long each person has been using the system. Users with view-only OneDrive
   access cannot write the file, so their sessions are not recorded here (Microsoft Entra sign-in logs still show them). */
let presCol = null, presRows = [], presSub = false, presSid = null, presBeat = null;
const PRES_BEAT = 60000, PRES_LIVE = 150000, PRES_KEEP = 3*864e5;
const lt = (ms, en)=>LANG === "en" ? en : ms;
function presDur(ms){
  const s = Math.max(0, Math.round(ms / 1000));
  if(s < 60) return s + lt(" saat", " sec");
  const m = Math.floor(s / 60);
  if(m < 60) return m + lt(" minit", " min");
  const h = Math.floor(m / 60), r = m % 60;
  return h + lt(" jam", " h") + (r ? " " + r + lt(" minit", " min") : "");
}
function presInfo(r, now){
  const seenAt = r.last || r.start;
  const live = !r.end && now - seenAt < PRES_LIVE;
  const stop = r.end || (live ? now : seenAt);
  return {live, ms: Math.max(0, stop - r.start)};
}
const presState = {ok:false, why:"", tries:0, at:0};
window.__presState = presState;
async function presTry(){
  const now = Date.now();
  let sid = null; try{ sid = sessionStorage.getItem("apt-sid"); }catch(e){}
  if(sid){ const s = await presCol.doc(sid).get(); if(!s.exists || !s.data() || s.data().end || s.data().by !== me.id) sid = null; }   // a page refresh continues the same session
  if(sid){ await presCol.doc(sid).update({last: now}); }
  else {
    sid = "p" + bnDayOf(now).replace(/-/g, "") + "-" + now.toString(36) + Math.random().toString(36).slice(2, 6);
    await presCol.doc(sid).set({by: me.id, name: me.name || me.id, role: myRole, dev: /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent) ? "Telefon" : "Komputer", start: now, last: now});
    try{ sessionStorage.setItem("apt-sid", sid); }catch(e){}
  }
  presSid = sid;
}
async function startPresence(){
  if(!presCol || !me || !me.id) return;
  const waits = [0, 5000, 20000, 60000, 180000];   // a temporary problem (busy network, many people signing in together) must not lose the whole session
  for(let i = 0; i < waits.length; i++){
    if(waits[i]) await new Promise(r=>setTimeout(r, waits[i]));
    presState.tries = i + 1;
    try{ await presTry(); presState.ok = true; presState.why = ""; presState.at = Date.now(); break; }
    catch(e){
      presState.ok = false; presState.at = Date.now();
      presState.why = (e && e.code === "invalid_argument") ? "noaccess" : "error";
      if(presState.why === "noaccess") break;   // no permission: trying again cannot help
    }
  }
  if(!presState.ok){
    // tell the person, but only if their role says they SHOULD be recorded (view-only users are not recorded by design)
    if(myRole && myRole !== "viewer") toast(presState.why === "noaccess"
      ? lt("Log masuk anda tidak direkodkan: peranan anda ialah " + (ROLE_NAME[myRole] || myRole) + " tetapi OneDrive hanya membenarkan lihat. Minta pentadbir tekan Kongsi folder.", "Your sign-in is not being recorded: your role is " + (ROLE_NAME[myRole] || myRole) + " but OneDrive only lets you view. Ask an administrator to press Share folder.")
      : lt("Log masuk anda tidak dapat direkodkan sekarang.", "Your sign-in could not be recorded right now."));
    return;
  }
  clearInterval(presBeat);
  presBeat = setInterval(()=>{ presCol.doc(presSid).update({last: Date.now()}).catch(()=>{}); }, PRES_BEAT);
}
window.__beforeSignOut = async ()=>{
  clearInterval(presBeat);
  if(presCol && presSid){ const t = Date.now(); try{ await presCol.doc(presSid).update({end: t, last: t}); }catch(e){} }
};
function subscribePresence(){
  if(presSub || !presCol) return; presSub = true;
  let first = true; const known = new Set();
  presCol.onSnapshot(snap=>{
    const now = Date.now();
    presRows = snap.docs.map(d=>({...d.data(), id:d.id})).filter(r=>r && r.by && r.start);
    presRows.forEach(r=>{
      if(known.has(r.id)) return; known.add(r.id);
      if(!first && me && r.by !== me.id && now - r.start < 5*60000 && !r.end) toast(lt(`${r.name || r.by} baru log masuk.`, `${r.name || r.by} just signed in.`));
    });
    first = false;
    renderNotes();
  }, ()=>{ presSub = false; });
  setInterval(()=>{ if(!$("#notePanel").hidden) renderNotes(); }, 30000);   // keep the durations moving while the panel is open
}
function presNotes(){
  const now = Date.now();
  return presRows.filter(r=>(!me || r.by !== me.id) && now - r.start < 864e5).sort((a, b)=>b.start - a.start).map(r=>{
    const p = presInfo(r, now), who = r.name || r.by, role = ROLE_NAME[r.role] ? " (" + ROLE_NAME[r.role] + ")" : "";
    return {id:`login:${r.id}`, cat:"login", kind: p.live ? "info" : "ok", pri: p.live ? 5 : 45, item:"",
      title: p.live ? lt("Pengguna sedang dalam sistem", "User is signed in") : lt("Pengguna telah log keluar", "User has signed out"),
      text: p.live
        ? lt(`${who}${role} log masuk pada ${fmtStamp(r.start)}. Sudah menggunakan sistem selama ${presDur(p.ms)}.`, `${who}${role} signed in at ${fmtStamp(r.start)}. Using the system for ${presDur(p.ms)}.`)
        : lt(`${who}${role} log masuk pada ${fmtStamp(r.start)}. Tempoh penggunaan: ${presDur(p.ms)}.`, `${who}${role} signed in at ${fmtStamp(r.start)}. Time used: ${presDur(p.ms)}.`)};
  });
}
/* ===================== Backup, recycle bin, e-mail, reports, activity, comments and tasks ===================== */
const cfg = (k, d)=>(typeof CONFIG !== "undefined" && CONFIG[k] != null) ? CONFIG[k] : d;
let trashCol = null, commentsCol = null, assignCol = null, trashRows = [], commentRows = [], assignRows = [];
const TRASH_KEEP = 30*864e5, COMMENT_MAX = 1000;
function bnParts(){   // the calendar day and clock time in Brunei, whatever the computer's own time zone is
  const o = {};
  new Intl.DateTimeFormat("en-CA", {timeZone: cfg("timezone", "Asia/Brunei"), year:"numeric", month:"2-digit", day:"2-digit", hour:"2-digit", minute:"2-digit", hourCycle:"h23"})
    .formatToParts(new Date()).forEach(p=>{ o[p.type] = p.value; });
  return {day: `${o.year}-${o.month}-${o.day}`, mins: (+o.hour)*60 + (+o.minute)};
}
const bnDayOf = ts=>new Date(ts + 8*36e5).toISOString().slice(0, 10);

/* ---------- Daily backup ---------- */
let bkBusy = false, bkDoneDay = "", bkFailAt = 0;
async function backupTick(force){
  if(bkBusy || !col || !canEdit || !me) return;
  if(!force && Date.now() - bkFailAt < 10*60000) return;
  let bk = null; try{ bk = await claude.use("backup"); }catch(e){}
  if(!bk) return;
  const t = bnParts(), hm = String(cfg("backupTime", "18:30")).split(":"), at = (+hm[0] || 0)*60 + (+hm[1] || 0);
  if(!force && (t.mins < at || bkDoneDay === t.day)) return;
  bkBusy = true;
  try{
    if(!force){ const s = await bk.status(t.day); if(s.done){ bkDoneDay = t.day; return; } }
    const r = await bk.run(t.day, me.id, !!force);
    if(r && r.skipped) return;
    bkDoneDay = t.day;
    audit("Backup done", "", lt(`${r.files} fail disandarkan`, `${r.files} files backed up`));
    if(force) toast(lt(`Sandaran siap (${r.files} fail).`, `Backup complete (${r.files} files).`));
    bkRender();
  }catch(e){ bkFailAt = Date.now(); if(force) toast(lt("Sandaran gagal. Semak sambungan dan cuba lagi.", "Backup failed. Check your connection and try again.")); }
  finally{ bkBusy = false; }
}
function startBackupScheduler(){ setTimeout(()=>backupTick(false), 20000); setInterval(()=>backupTick(false), 60000); }
async function bkRender(){
  const host = $("#bkList"); if(!host || !$("#bkDlg").open) return;
  let bk = null, list = [];
  try{ bk = await claude.use("backup"); list = bk ? await bk.list() : []; }
  catch(e){ host.textContent = lt("Tidak dapat membaca senarai sandaran.", "Could not read the backup list."); return; }
  $("#bkInfo").textContent = lt(`Sandaran automatik setiap hari selepas ${cfg("backupTime", "18:30")} (waktu Brunei), sebaik sahaja seorang pengguna yang boleh menyunting membuka sistem. ${cfg("backupKeepDays", 30)} hari terkini disimpan.`,
    `Automatic backup every day after ${cfg("backupTime", "18:30")} (Brunei time), as soon as a user who can edit has the system open. The latest ${cfg("backupKeepDays", 30)} days are kept.`);
  host.innerHTML = list.length ? list.map(b=>`<li class="bk-row"><div><b>${esc(b.name)}</b>${b.kind === "safety" ? ` <span class="tag">${esc(lt("Salinan keselamatan", "Safety copy"))}</span>` : ""}</div><button type="button" class="btn mini" data-bk="${esc(b.id)}" data-bkn="${esc(b.name)}">${esc(lt("Pulihkan…", "Restore…"))}</button></li>`).join("")
    : `<li class="none">${esc(lt("Belum ada sandaran.", "No backups yet."))}</li>`;
  host.querySelectorAll("[data-bk]").forEach(btn=>btn.onclick=()=>bkRestoreOpen(btn.dataset.bk, btn.dataset.bkn));
}
async function bkRestoreOpen(id, name){
  let bk = null, files = [];
  try{ bk = await claude.use("backup"); files = await bk.files(id); }catch(e){ toast(lt("Tidak dapat membuka sandaran ini.", "Could not open this backup.")); return; }
  const box = $("#bkRestore"), safe = new Set(["purchases.json", "minit.json", "settings.json", "trash.json", "comments.json", "assign.json", "mail.json"]);
  box.hidden = false;
  box.innerHTML = `<h4>${esc(lt("Pulihkan daripada", "Restore from"))} ${esc(name)}</h4>
    <p class="set-note">${esc(lt("Fail yang dipilih akan MENGGANTIKAN data semasa. Salinan keselamatan data semasa dibuat dahulu, supaya pemulihan ini juga boleh dibatalkan.", "The files you choose will REPLACE the current data. A safety copy of the current data is made first, so this restore can itself be undone."))}</p>
    <div class="bk-files">${files.map(f=>`<label><input type="checkbox" value="${esc(f.name)}" ${safe.has(f.name) ? "checked" : ""}> ${esc(f.name)}${f.name === "members.json" ? " (" + esc(lt("pengguna dan peranan", "users and roles")) + ")" : ""}</label>`).join("") || esc(lt("Tiada fail.", "No files."))}</div>
    <div class="set-foot"><button type="button" class="btn" id="bkCancel">${esc(lt("Batal", "Cancel"))}</button><button type="button" class="btn danger" id="bkGo">${esc(lt("Pulihkan fail terpilih", "Restore selected files"))}</button></div>`;
  $("#bkCancel").onclick = ()=>{ box.hidden = true; };
  $("#bkGo").onclick = async ()=>{
    const names = [...box.querySelectorAll("input:checked")].map(i=>i.value); if(!names.length) return;
    if(!confirm(lt(`Gantikan data semasa dengan sandaran ${name}?\n\n${names.join(", ")}`, `Replace the current data with the backup from ${name}?\n\n${names.join(", ")}`))) return;
    $("#bkGo").disabled = true;
    try{ const r = await bk.restore(id, names, me.id); audit("Restored backup", "", `${name}: ${r.restored}`); toast(lt(`Dipulihkan: ${r.restored} fail.`, `Restored: ${r.restored} files.`)); box.hidden = true; bkRender(); }
    catch(e){ toast(lt("Pemulihan gagal. Fail yang belum dipulihkan tidak diubah.", "Restore failed. Files not yet restored were left unchanged.")); $("#bkGo").disabled = false; }
  };
}

/* ---------- Recycle bin ---------- */
function subscribeTrash(){
  if(!trashCol || !isAdmin) return;
  let first = true;
  trashCol.onSnapshot(snap=>{
    trashRows = snap.docs.map(d=>({...d.data(), id:d.id})).filter(r=>r && r.data && r.deletedAt);
    if(first && canEdit){ trashRows.filter(r=>Date.now() - r.deletedAt > TRASH_KEEP).slice(0, 20).forEach(r=>trashCol.doc(r.id).delete().catch(()=>{})); }
    first = false;
    trRender();
  }, ()=>{});
}
function trRender(){
  const host = $("#trList"); if(!host) return;
  const now = Date.now(), rows = [...trashRows].sort((a, b)=>b.deletedAt - a.deletedAt);
  host.innerHTML = rows.length ? rows.map(r=>`<li class="bk-row"><div><b>${esc(r.name || r.id)}</b><small>${esc(lt("Dipadam oleh", "Deleted by"))} ${esc(r.deletedByName || r.deletedBy || "?")}, ${esc(fmtStamp(r.deletedAt))}. ${esc(lt("Dipadam kekal dalam", "Removed for good in"))} ${Math.max(0, Math.ceil((r.deletedAt + TRASH_KEEP - now)/864e5))} ${esc(lt("hari", "days"))}.</small></div><div class="bk-act"><button type="button" class="btn mini" data-trr="${esc(r.id)}">${esc(lt("Pulihkan", "Restore"))}</button> <button type="button" class="btn mini danger" data-trx="${esc(r.id)}">${esc(lt("Padam kekal", "Delete forever"))}</button></div></li>`).join("")
    : `<li class="none">${esc(lt("Tong kitar semula kosong. Pembelian yang dipadam disimpan di sini selama 30 hari.", "The recycle bin is empty. Deleted purchases are kept here for 30 days."))}</li>`;
  host.querySelectorAll("[data-trr]").forEach(b=>b.onclick=()=>trRestore(b.dataset.trr));
  host.querySelectorAll("[data-trx]").forEach(b=>b.onclick=()=>trPurge(b.dataset.trx));
}
async function trRestore(id){
  const r = trashRows.find(x=>x.id === id); if(!r || !r.data || !col) return;
  if(items.some(x=>x.id === id)){ toast(lt("Pembelian ini sudah wujud semula.", "This purchase already exists again.")); return; }
  try{ await col.doc(id).set(r.data); await trashCol.doc(id).delete(); audit("Restored purchase", r.name || "", ""); toast(lt("Pembelian dipulihkan.", "Purchase restored.")); }
  catch(e){ toast(lt("Tidak dapat memulihkan. Cuba lagi.", "Could not restore. Try again.")); }
}
async function trPurge(id){
  const r = trashRows.find(x=>x.id === id); if(!r) return;
  if(!confirm(lt(`Padam kekal “${r.name || id}”? Ini tidak boleh dibatalkan.`, `Delete “${r.name || id}” for good? This cannot be undone.`))) return;
  try{ await trashCol.doc(id).delete(); }catch(e){ toast(lt("Tidak dapat memadam.", "Could not delete.")); }
}

/* ---------- E-mail when a purchase is complete ---------- */
async function notifyComplete(rec){
  try{
    if(!col || !canEdit || !db || !rec || !me) return;
    const svc = await claude.use("mail"); if(!svc) return;
    const log = db.collection("mail");
    const prev = await log.doc(rec.id).get(); if(prev && prev.exists) return;   // already e-mailed once
    const doms = cfg("emailDomains", []), ok = a=>/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(a) && doms.some(d=>a.endsWith(d));
    const to = [...new Set([rec.createdByEmail, ...members.filter(m=>m.role === "admin" || m.role === "boss").map(m=>m.id), cfg("ownerEmail", "")]
      .filter(Boolean).map(s=>String(s).toLowerCase()).filter(ok).filter(notifyEmailOk))];
    if(!to.length) return;
    await log.doc(rec.id).set({at: Date.now(), by: me.id, to});   // mark first, so two people never send it twice
    const nm = String(rec.title || "Pembelian").replace(/[\r\n]+/g, " ").slice(0, 150);
    const link = location.origin + location.pathname.replace(/index\.html$/, "") + "#p=" + encodeURIComponent(rec.id);
    const text = [`Salam,`, ``, `Pembelian berikut telah SELESAI (semua langkah dan dokumen Indent, Delivery Order dan Invois lengkap):`, ``,
      `No. Fail : ${rec.fileNo || "-"}`, `Tajuk    : ${nm}`, `Pemohon  : ${[rec.requester, rec.division].filter(Boolean).join(", ") || "-"}`,
      `Kaedah   : ${METHOD_LABEL[rec.method] || rec.method || "-"}`, `Jumlah   : ${money(bestAmount(rec))}`, `Disahkan oleh: ${me.name || me.id}`, ``,
      `Buka dalam sistem: ${link}`, ``, `E-mel ini dihantar secara automatik oleh Sistem Pemantauan Pembelian SYSHHB.`].join("\n");
    const r = await svc.send(to, `Pembelian selesai: ${(rec.fileNo ? rec.fileNo + " - " : "") + nm}`.slice(0, 250), text);
    if(r.ok){ audit("Sent completion email", nm, lt(`${to.length} penerima`, `${to.length} recipients`)); toast(lt("E-mel pemberitahuan dihantar.", "Notification e-mail sent.")); return; }
    await log.doc(rec.id).delete().catch(()=>{});   // let it try again later
    if(r.reason === "consent") askMailConsent(svc, rec.id);
    else toast(lt("E-mel pemberitahuan tidak dapat dihantar.", "The notification e-mail could not be sent."));
  }catch(e){}
}
function askMailConsent(svc, id){
  try{ if(sessionStorage.getItem("apt-mail-asked")){ toast(lt("E-mel tidak dihantar: kebenaran e-mel diperlukan.", "E-mail not sent: mail permission is needed.")); return; } sessionStorage.setItem("apt-mail-asked", "1"); }catch(e){}
  if(confirm("Pembelian ini telah selesai. Untuk menghantar e-mel pemberitahuan, sistem memerlukan kebenaran e-mel daripada Microsoft (sekali sahaja). Teruskan?\n\nThis purchase is complete. To send the notification e-mail the system needs mail permission from Microsoft (one time). Continue?")){
    try{ localStorage.setItem("apt-mail-pending", id); }catch(e){}
    svc.grant();
  }
}
async function mailRetryPending(){
  try{ const nid = localStorage.getItem("apt-mail-new-pending"); if(nid){ localStorage.removeItem("apt-mail-new-pending"); const nit = items.find(x=>x.id === nid); if(nit && typeof notifyNew === "function") notifyNew(nit); } }catch(e){}
  let id = null; try{ id = localStorage.getItem("apt-mail-pending"); }catch(e){}
  if(!id) return;
  try{ localStorage.removeItem("apt-mail-pending"); }catch(e){}
  const it = items.find(x=>x.id === id); if(it && isComplete(it)) notifyComplete(it);
}

/* ---------- Management report ---------- */
let mgYear = "", mgMonth = "";
function stageDate(it, i){
  const s = it.stages && it.stages[STAGES[i].k]; if(!s || !s.done) return "";
  const d = STAGES[i].k === "indent" && s.pdDate ? s.pdDate : s.date;
  return /^\d{4}-\d{2}-\d{2}/.test(d || "") ? d.slice(0, 10) : "";
}
function mgMonthOf(it){ const d = (it.stages && it.stages.s601 && it.stages.s601.date) || (it.created ? new Date(it.created).toISOString().slice(0, 10) : ""); return d.slice(5, 7); }
function mgCompute(year, month){
  const list = items.filter(it=>yearOf(it) === year && (!month || mgMonthOf(it) === month));
  const live = list.filter(it=>isLive(it)), done = live.filter(it=>stageIndex(it) === STAGES.length);
  const months = Array.from({length: 12}, (_, i)=>({m: String(i + 1).padStart(2, "0"), n: 0, v: 0}));
  items.filter(it=>yearOf(it) === year && isLive(it)).forEach(it=>{ const row = months[(+mgMonthOf(it) || 0) - 1]; if(row){ row.n++; row.v += bestAmount(it); } });
  const steps = STAGES.map(s=>({code: s.code, what: s.what, d: []}));
  live.forEach(it=>{ let prev = ""; STAGES.forEach((s, i)=>{ const d = stageDate(it, i); if(d && prev){ const n = daysBetween(prev, d); if(n >= 0 && n < 1000) steps[i].d.push(n); } if(d) prev = d; }); });
  const budget = CATS.map(c=>({c, rows: (((BUDGETS[year] || {})[c]) || []).map(h=>({t: h.t, amt: h.amt, used: items.filter(it=>isLive(it) && yearOf(it) === year && it.category === c).reduce((a, it)=>a + headShare(it, h.t), 0)}))})).filter(b=>b.rows.length);
  const stuck = items.filter(it=>isLive(it) && stageIndex(it) < STAGES.length).map(it=>{ const f = lastDate(it, stageIndex(it)); return {it, at: STAGES[stageIndex(it)].code, days: f ? Math.max(0, daysBetween(f, today())) : 0}; }).filter(x=>x.days >= 14).sort((a, b)=>b.days - a.days).slice(0, 15);
  const grp = (keyFn)=>{ const m = new Map(); live.forEach(it=>{ const k = keyFn(it) || "-"; const g = m.get(k) || {k, n: 0, v: 0}; g.n++; g.v += bestAmount(it); m.set(k, g); }); return [...m.values()].sort((a, b)=>b.v - a.v); };
  return {total: list.length, live: live.length, cancelled: list.length - live.length, done: done.length, active: live.length - done.length, value: live.reduce((a, it)=>a + bestAmount(it), 0),
    months, steps, budget, stuck, methods: grp(it=>METHOD_LABEL[it.method]), divisions: grp(it=>it.division).slice(0, 8)};
}
const avg = a=>a.length ? a.reduce((x, y)=>x + y, 0)/a.length : 0;
function mgRender(){
  const y = mgYear, mo = mgMonth, D = mgCompute(y, mo), MON = ["Jan", "Feb", "Mac", "Apr", "Mei", "Jun", "Jul", "Ogos", "Sep", "Okt", "Nov", "Dis"];
  const maxV = Math.max(1, ...D.months.map(m=>m.v)), slow = D.steps.map(s=>avg(s.d)), slowMax = Math.max(...slow);
  const period = mo ? `${MON[+mo - 1]} ${y}` : lt(`Tahun ${y}`, `Year ${y}`);
  $("#mgPaper").innerHTML = `
    <h2>${esc(lt("Laporan Pengurusan Pembelian", "Purchasing Management Report"))}</h2>
    <p class="mg-sub">${esc(lt("Yayasan Sultan Haji Hassanal Bolkiah", "Yayasan Sultan Haji Hassanal Bolkiah"))} · ${esc(period)} · ${esc(lt("Dijana", "Generated"))} ${esc(dmy(today()))}</p>
    <div class="mg-cards">
      <div class="mg-card"><span>${esc(lt("Pembelian", "Purchases"))}</span><b>${D.total}</b></div>
      <div class="mg-card"><span>${esc(lt("Selesai", "Complete"))}</span><b>${D.done}</b></div>
      <div class="mg-card"><span>${esc(lt("Dalam proses", "In progress"))}</span><b>${D.active}</b></div>
      <div class="mg-card"><span>${esc(lt("Dibatalkan", "Cancelled"))}</span><b>${D.cancelled}</b></div>
      <div class="mg-card wide"><span>${esc(lt("Jumlah nilai", "Total value"))}</span><b>${esc(money(D.value))}</b></div>
    </div>
    <h3>${esc(lt(`Jumlah bulanan ${y}`, `Monthly totals ${y}`))}</h3>
    <div class="mg-bars">${D.months.map((m, i)=>`<div class="row"><span>${MON[i]}</span><div><i style="width:${Math.round(m.v/maxV*100)}%"></i></div><span>${m.n} · ${esc(money(m.v))}</span></div>`).join("")}</div>
    <h3>${esc(lt("Penggunaan anggaran", "Budget use"))}</h3>
    ${D.budget.length ? D.budget.map(b=>`<p class="mg-cat">${esc(CAT_LABEL[b.c] || b.c)}</p><table class="mg-tbl"><thead><tr><th>${esc(lt("Tajuk Perbelanjaan", "Expenditure head"))}</th><th class="r">${esc(lt("Anggaran", "Budget"))}</th><th class="r">${esc(lt("Digunakan", "Used"))}</th><th class="r">%</th></tr></thead><tbody>${b.rows.map(r=>{ const p = r.amt > 0 ? Math.round(r.used/r.amt*100) : 0; return `<tr class="${p > 100 ? "bad" : p >= 80 ? "warn" : ""}"><td>${esc(r.t)}</td><td class="r">${esc(money(r.amt))}</td><td class="r">${esc(money(r.used))}</td><td class="r">${r.amt > 0 ? p + "%" : "-"}</td></tr>`; }).join("")}</tbody></table>`).join("") : `<p class="mg-none">${esc(lt("Tiada anggaran ditetapkan untuk tahun ini.", "No budget is set for this year."))}</p>`}
    <h3>${esc(lt("Purata hari bagi setiap langkah", "Average days per step"))}</h3>
    <table class="mg-tbl"><thead><tr><th>${esc(lt("Langkah", "Step"))}</th><th class="r">${esc(lt("Pembelian diukur", "Measured"))}</th><th class="r">${esc(lt("Purata (hari)", "Average (days)"))}</th><th class="r">${esc(lt("Terlama (hari)", "Longest (days)"))}</th></tr></thead><tbody>${D.steps.map((s, i)=>`<tr class="${s.d.length && slow[i] === slowMax && slowMax > 0 ? "warn" : ""}"><td><b>${esc(s.code)}</b> ${esc(s.what)}</td><td class="r">${s.d.length || "-"}</td><td class="r">${s.d.length ? avg(s.d).toFixed(1) : "-"}</td><td class="r">${s.d.length ? Math.max(...s.d) : "-"}</td></tr>`).join("")}</tbody></table>
    <p class="mg-note">${esc(lt("Masa dikira daripada tarikh langkah sebelumnya. Baris kuning ialah langkah yang paling lambat.", "Time is counted from the previous step's date. The highlighted row is the slowest step."))}</p>
    <h3>${esc(lt("Pembelian tersangkut (14 hari atau lebih)", "Stuck purchases (14 days or more)"))}</h3>
    ${D.stuck.length ? `<table class="mg-tbl"><thead><tr><th>${esc(lt("Pembelian", "Purchase"))}</th><th>${esc(lt("Menunggu di", "Waiting at"))}</th><th class="r">${esc(lt("Hari", "Days"))}</th></tr></thead><tbody>${D.stuck.map(x=>`<tr><td>${esc(x.it.title || "-")}</td><td>${esc(x.at)}</td><td class="r">${x.days}</td></tr>`).join("")}</tbody></table>` : `<p class="mg-none">${esc(lt("Tiada pembelian tersangkut.", "No stuck purchases."))}</p>`}
    <div class="mg-two"><div><h3>${esc(lt("Mengikut kaedah", "By method"))}</h3><table class="mg-tbl"><tbody>${D.methods.map(g=>`<tr><td>${esc(g.k)}</td><td class="r">${g.n}</td><td class="r">${esc(money(g.v))}</td></tr>`).join("") || `<tr><td>-</td></tr>`}</tbody></table></div>
    <div><h3>${esc(lt("Mengikut bahagian", "By division"))}</h3><table class="mg-tbl"><tbody>${D.divisions.map(g=>`<tr><td>${esc(g.k)}</td><td class="r">${g.n}</td><td class="r">${esc(money(g.v))}</td></tr>`).join("") || `<tr><td>-</td></tr>`}</tbody></table></div></div>`;
}
function openMg(){
  const ys = [...new Set([...items.map(yearOf), ...Object.keys(BUDGETS), curYear()])].sort().reverse();
  if(!mgYear || !ys.includes(mgYear)) mgYear = ys.includes(curYear()) ? curYear() : ys[0];
  $("#mgYearSel").innerHTML = ys.map(v=>`<option value="${esc(v)}" ${v === mgYear ? "selected" : ""}>${esc(v)}</option>`).join("");
  const MON = ["Januari", "Februari", "Mac", "April", "Mei", "Jun", "Julai", "Ogos", "September", "Oktober", "November", "Disember"];
  $("#mgMonthSel").innerHTML = `<option value="">${esc(lt("Sepanjang tahun", "Whole year"))}</option>` + MON.map((n, i)=>`<option value="${String(i + 1).padStart(2, "0")}" ${mgMonth === String(i + 1).padStart(2, "0") ? "selected" : ""}>${esc(n)}</option>`).join("");
  mgRender(); $("#mgDlg").showModal();
}
async function mgPdf(){
  const btn = $("#mgPdf"); btn.disabled = true;
  try{
    await loadScript(PV_LIBS.h2c); await loadScript(PV_LIBS.jspdf);
    const c = await window.html2canvas($("#mgPaper"), {scale: 2, backgroundColor: "#ffffff"});
    const pdf = new window.jspdf.jsPDF({unit: "mm", format: "a4"}), M = 10, pw = 210 - 2*M, ph = 297 - 2*M, slicePx = Math.floor(c.width * ph / pw);
    for(let off = 0, first = true; off < c.height; off += slicePx, first = false){
      const sl = document.createElement("canvas"); sl.width = c.width; sl.height = Math.min(slicePx, c.height - off);
      sl.getContext("2d").drawImage(c, 0, off, c.width, sl.height, 0, 0, c.width, sl.height);
      if(!first) pdf.addPage();
      pdf.addImage(sl.toDataURL("image/jpeg", 0.92), "JPEG", M, M, pw, sl.height * pw / c.width);
    }
    pdf.save(`laporan-pengurusan-${mgYear}${mgMonth ? "-" + mgMonth : ""}.pdf`);
    audit("Downloaded PDF", "", lt("Laporan Pengurusan", "Management report"));
  }catch(e){ toast(lt("PDF tidak dapat dijana. Semak sambungan internet.", "The PDF could not be made. Check your internet connection.")); }
  finally{ btn.disabled = false; }
}

/* ---------- User activity report ---------- */
let acCache = {at: 0, rows: []};
async function acLoad(force){
  const host = $("#acBody"); host.textContent = lt("Memuatkan…", "Loading…");
  let h = null; try{ h = await claude.use("history"); }catch(e){}
  if(!h){ host.textContent = lt("Laporan ini hanya tersedia dalam versi Microsoft.", "This report is only available in the Microsoft version."); return; }
  if(force || Date.now() - acCache.at > 60000){
    try{ acCache = {at: Date.now(), rows: await h.load(90)}; }catch(e){ host.textContent = lt("Tidak dapat membaca rekod.", "Could not read the records."); return; }
  }
  acRender();
}
function acAgg(days){
  const now = Date.now(), cut = days === 1 ? Date.parse(bnParts().day + "T00:00:00+08:00") : now - days*864e5, by = new Map();
  acCache.rows.forEach(r=>{
    if(!r.by || !r.start) return;
    const u = by.get(r.by) || {id: r.by, name: "", role: "", n: 0, ms: 0, lastAny: 0, last: 0, days: new Set(), seenAt: 0};
    if(r.start >= u.seenAt){ u.seenAt = r.start; u.name = r.name || u.name; u.role = r.role || u.role; }
    u.lastAny = Math.max(u.lastAny, r.start);
    if(r.start >= cut){ u.n++; u.ms += presInfo(r, now).ms; u.last = Math.max(u.last, r.start); u.days.add(bnDayOf(r.start)); }
    by.set(r.by, u);
  });
  const rows = [...by.values()].filter(u=>u.n > 0).sort((a, b)=>b.ms - a.ms);
  const inactive = members.filter(m=>!(by.get(m.id) && by.get(m.id).lastAny > now - 30*864e5)).map(m=>({id: m.id, name: m.name || m.id, role: m.role, lastAny: by.get(m.id) ? by.get(m.id).lastAny : 0}));
  return {rows, inactive};
}
function acRender(){
  const days = +$("#acDays").value || 7, {rows, inactive} = acAgg(days), tot = rows.reduce((a, u)=>a + u.ms, 0), sess = rows.reduce((a, u)=>a + u.n, 0);
  $("#acBody").innerHTML = `
    <div class="mg-cards"><div class="mg-card"><span>${esc(lt("Pengguna aktif", "Active users"))}</span><b>${rows.length}</b></div><div class="mg-card"><span>${esc(lt("Jumlah sesi", "Sessions"))}</span><b>${sess}</b></div><div class="mg-card wide"><span>${esc(lt("Jumlah masa digunakan", "Total time used"))}</span><b>${esc(presDur(tot))}</b></div></div>
    <h3>${esc(lt("Penggunaan mengikut pengguna", "Use by person"))}</h3>
    ${rows.length ? `<table class="mg-tbl"><thead><tr><th>${esc(lt("Pengguna", "User"))}</th><th>${esc(lt("Peranan", "Role"))}</th><th class="r">${esc(lt("Sesi", "Sessions"))}</th><th class="r">${esc(lt("Jumlah masa", "Total time"))}</th><th class="r">${esc(lt("Purata sesi", "Avg session"))}</th><th class="r">${esc(lt("Hari aktif", "Active days"))}</th><th>${esc(lt("Log masuk terakhir", "Last sign-in"))}</th></tr></thead><tbody>${rows.map(u=>`<tr><td>${esc(u.name || u.id)}<br><small>${esc(u.id)}</small></td><td>${esc(ROLE_NAME[u.role] || "-")}</td><td class="r">${u.n}</td><td class="r">${esc(presDur(u.ms))}</td><td class="r">${esc(presDur(u.ms/u.n))}</td><td class="r">${u.days.size}</td><td>${esc(fmtStamp(u.last))}</td></tr>`).join("")}</tbody></table>` : `<p class="mg-none">${esc(lt("Tiada sesi direkodkan dalam tempoh ini.", "No sessions were recorded in this period."))}</p>`}
    <h3>${esc(lt("Tidak log masuk dalam 30 hari", "No sign-in in 30 days"))}</h3>
    ${inactive.length ? `<table class="mg-tbl"><tbody>${inactive.map(u=>`<tr><td>${esc(u.name)}<br><small>${esc(u.id)}</small></td><td>${esc(ROLE_NAME[u.role] || "-")}</td><td>${u.lastAny ? esc(lt("Terakhir", "Last") + " " + fmtStamp(u.lastAny)) : esc(lt("Tiada rekod dalam 90 hari", "No record in 90 days"))}</td></tr>`).join("")}</tbody></table>` : `<p class="mg-none">${esc(lt("Semua pengguna aktif dalam 30 hari terakhir.", "Every user was active in the last 30 days."))}</p>`}
    <p class="mg-note">${esc(lt("Hanya pengguna yang boleh menulis ke folder OneDrive (Penyunting, Pentadbir, Bos) direkodkan. Pemerhati (lihat sahaja) tidak muncul di sini, jadi mereka mungkin disenaraikan sebagai tidak aktif.", "Only users who can write to the OneDrive folder (Editor, Admin, Boss) are recorded. View-only users do not appear here and may be listed as inactive."))}</p>`;
}
/* Adds to the report: is MY sign-in being recorded, since when does the record exist, and why might someone show "no record". */
function acDecorate(){
  const host = $("#acBody"); if(!host || !host.firstElementChild) return;
  const st = window.__presState || {}, first = acCache.rows.reduce((m, r)=>r.start && (!m || r.start < m) ? r.start : m, 0);
  const mine = st.ok ? lt("Log masuk anda sedang direkodkan.", "Your own sign-in is being recorded.")
    : st.why === "noaccess" ? lt("Log masuk anda TIDAK direkodkan: OneDrive hanya membenarkan anda melihat folder. Tekan Kongsi folder untuk akaun anda.", "Your own sign-in is NOT recorded: OneDrive only lets you view the folder. Press Share folder for your account.")
    : st.tries ? lt("Log masuk anda belum dapat direkodkan (sedang cuba semula).", "Your own sign-in could not be recorded yet (retrying).")
    : lt("Rekod log masuk anda belum bermula.", "Your own sign-in recording has not started.");
  const since = first ? lt("Rekod bermula " + fmtStamp(first).slice(0, 11) + ".", "Records start " + fmtStamp(first).slice(0, 11) + ".") : lt("Belum ada rekod.", "No records yet.");
  const why = lt("Seseorang disenaraikan sebagai tiada rekod jika dia belum log masuk selepas sistem ini dikemas kini (pastikan dia memuat semula halaman), atau jika akses OneDrive-nya hanya \"lihat\" (tekan Kongsi folder pada namanya di senarai pengguna).",
    "Someone is listed as having no record if they have not signed in since this system was updated (make sure they reload the page), or if their OneDrive access is \"view only\" (press Share folder next to their name in the users list).");
  const top = document.createElement("p"); top.className = "mg-note"; top.textContent = mine + " " + since;
  const bot = document.createElement("p"); bot.className = "mg-note"; bot.textContent = why;
  host.insertBefore(top, host.firstChild); host.appendChild(bot);
}
{ const acRenderBase = acRender; acRender = function(){ acRenderBase(); acDecorate(); }; }
async function acCsv(){
  const {rows} = acAgg(+$("#acDays").value || 7);
  const head = [lt("Pengguna", "User"), "E-mel", lt("Peranan", "Role"), lt("Sesi", "Sessions"), lt("Jumlah minit", "Total minutes"), lt("Hari aktif", "Active days"), lt("Log masuk terakhir", "Last sign-in")];
  const csv = "\uFEFF" + [head, ...rows.map(u=>[u.name, u.id, ROLE_NAME[u.role] || "", u.n, Math.round(u.ms/60000), u.days.size, fmtStamp(u.last)])].map(r=>r.map(csvCell).join(",")).join("\r\n");
  try{ const dl = await claude.use("downloads"); if(dl) await dl.save({filename: `aktiviti-pengguna-${today()}.csv`, data: csv}); }catch(e){}
}

/* ---------- Comments and tasks on each purchase ---------- */
function assignees(){
  const list = members.filter(m=>m.role !== "viewer" && String(m.id || "").toLowerCase() !== String(cfg("ownerEmail", "")).toLowerCase() && !/it\s*support|pemilik\s*sistem|system\s*owner/i.test(m.name || "")).map(m=>({id: m.id, name: m.name || m.id}));   // shared "IT SUPPORT" mailbox and the "System owner" entry are not people to assign tasks to
  return list.sort((a, b)=>a.name.localeCompare(b.name));
}
function collabChips(it){
  let s = "";
  const a = assignRows.find(x=>x.id === it.id);
  if(a && a.to && isLive(it) && !isComplete(it)) s += ` <span class="tag asg" title="${esc(lt("Perlu tindakan oleh", "Action needed from"))}">&#128100; ${esc(a.toName || a.to)}</span>`;
  const n = commentRows.filter(c=>c.pid === it.id).length;
  if(n) s += ` <span class="tag cm" title="${esc(lt("Komen", "Comments"))}">&#128172; ${n}</span>`;
  return s;
}
function featNotes(){
  if(!me || !me.id) return [];
  const out = [], now = Date.now(), byId = new Map(items.map(i=>[i.id, i]));
  assignRows.forEach(a=>{
    const it = byId.get(a.id); if(!it || a.to !== me.id || cancelIdx(it) >= 0 || isComplete(it)) return;
    out.push({id: `as:${a.id}:${a.at}`, cat: "task", kind: "warn", pri: 3, item: a.id, title: lt("Tugasan untuk anda", "Task for you"), text: `${nameOf(it)}: ${lt("ditugaskan oleh", "assigned by")} ${a.byName || a.by}${a.note ? " - " + a.note : ""}`});
  });
  commentRows.filter(c=>c.by !== me.id && now - c.at < 14*864e5).forEach(c=>{
    const it = byId.get(c.pid); if(!it) return;
    const a = assignRows.find(x=>x.id === c.pid);
    const involved = String(it.createdByEmail || "").toLowerCase() === me.id || (a && a.to === me.id) || commentRows.some(x=>x.pid === c.pid && x.by === me.id);
    if(!involved) return;
    out.push({id: `cm:${c.id}`, cat: "task", kind: "info", pri: 20, item: c.pid, title: lt("Komen baharu", "New comment"), text: `${c.name || c.by} (${nameOf(it)}): ${String(c.text).slice(0, 140)}`});
  });
  return out;
}
function renderCollab(){
  const box = $("#collab"); if(!box) return;
  const id = editingId; box.hidden = !(col && id); if(box.hidden) return;
  const a = assignRows.find(x=>x.id === id), sel = $("#coWho"), keep = sel.value;
  sel.innerHTML = `<option value="">${esc(lt("– Pilih orang –", "– Choose a person –"))}</option>` + assignees().map(p=>`<option value="${esc(p.id)}">${esc(p.name)}</option>`).join("");
  sel.value = a ? a.to : keep || "";
  $("#coCur").textContent = a ? lt(`Perlu tindakan oleh ${a.toName || a.to}. Ditugaskan oleh ${a.byName || a.by} pada ${fmtStamp(a.at)}${a.note ? ": " + a.note : ""}.`, `Action needed from ${a.toName || a.to}. Assigned by ${a.byName || a.by} on ${fmtStamp(a.at)}${a.note ? ": " + a.note : ""}.`) : lt("Belum ditugaskan kepada sesiapa.", "Not assigned to anyone yet.");
  $("#coAssignRow").hidden = !canEdit; $("#coNew").hidden = !canEdit; $("#coClear").hidden = !(canEdit && a);
  const ul = $("#coList"); ul.textContent = "";
  const list = commentRows.filter(c=>c.pid === id).sort((x, y)=>x.at - y.at);
  list.forEach(c=>{
    const li = document.createElement("li"), h = document.createElement("div"), b = document.createElement("b"), s = document.createElement("small"), p = document.createElement("p");
    h.className = "co-h"; b.textContent = c.name || c.by; s.textContent = " " + fmtStamp(c.at); h.append(b, s);
    if(c.by === me.id || isAdmin){ const x = document.createElement("button"); x.type = "button"; x.className = "mini"; x.textContent = "✕"; x.setAttribute("aria-label", lt("Padam komen", "Delete comment")); x.onclick = ()=>coDelete(c.id); h.append(x); }
    p.textContent = c.text; li.append(h, p); ul.append(li);
  });
  if(!list.length){ const li = document.createElement("li"); li.className = "none"; li.textContent = lt("Belum ada komen.", "No comments yet."); ul.append(li); }
}
async function coAssign(){
  const id = editingId, to = $("#coWho").value, p = assignees().find(x=>x.id === to);
  if(!col || !canEdit || !id) return;
  if(!p){ toast(lt("Pilih seseorang dahulu.", "Choose a person first.")); return; }
  try{ await assignCol.doc(id).set({to, toName: p.name, note: $("#coNote").value.trim().slice(0, 200), by: me.id, byName: me.name || me.id, at: Date.now()}); audit("Assigned purchase", nameOf(items.find(x=>x.id === id) || {}), p.name); $("#coNote").value = ""; toast(lt("Tugasan disimpan.", "Task saved.")); }
  catch(e){ toast(lt("Tidak dapat menyimpan tugasan.", "Could not save the task.")); }
}
async function coClear(){ const id = editingId; if(!id || !canEdit) return; try{ await assignCol.doc(id).delete(); toast(lt("Tugasan dikosongkan.", "Task cleared.")); }catch(e){} }
async function coSend(){
  const id = editingId, text = $("#coText").value.trim();
  if(!col || !canEdit || !id || !text) return;
  const cid = "c" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  try{ await commentsCol.doc(cid).set({pid: id, by: me.id, name: me.name || me.id, at: Date.now(), text: text.slice(0, COMMENT_MAX)}); audit("Added comment", nameOf(items.find(x=>x.id === id) || {}), ""); $("#coText").value = ""; }
  catch(e){ toast(lt("Komen tidak dapat dihantar.", "The comment could not be sent.")); }
}
async function coDelete(cid){ if(!confirm(lt("Padam komen ini?", "Delete this comment?"))) return; try{ await commentsCol.doc(cid).delete(); }catch(e){} }
let featT = 0;
function featRefresh(){ clearTimeout(featT); featT = setTimeout(()=>{ try{ render(); if($("#dlg").open) renderCollab(); }catch(e){} }, 150); }
function subscribeCollab(){
  if(!commentsCol || !assignCol) return;
  commentsCol.onSnapshot(snap=>{ commentRows = snap.docs.map(d=>({...d.data(), id: d.id})).filter(c=>c && c.pid && c.text); featRefresh(); }, ()=>{});
  assignCol.onSnapshot(snap=>{ assignRows = snap.docs.map(d=>({...d.data(), id: d.id})).filter(a=>a && a.to); featRefresh(); }, ()=>{});
}

/* ---------- Start-up, role visibility and wiring ---------- */
function featMode(){
  const adm = !!(col && isAdmin);
  ["navAc", "navBk", "navTr"].forEach(id=>{ const el = document.getElementById(id); if(el) el.hidden = !adm; });
}
function featStart(){
  subscribeCollab();
  if(isAdmin){ subscribeTrash(); try{ claude.use("history").then(h=>{ if(h && h.prune) h.prune(); }).catch(()=>{}); }catch(e){} }
  startBackupScheduler();
  setTimeout(mailRetryPending, 8000);
}
function featWire(){
  Object.assign(EN, {"Tender Toner": "Toner Tender", "Pesanan Toner": "Toner Order", "Pesanan": "Orders", "Tender selesai": "Tender complete", "Proses tender": "Tender in progress", "Mulakan dengan proses tender. Selepas tender selesai, tandakan Sewaan Tahunan / Bulanan atau Pembelian Toner di bawah. Tajuk Perbelanjaan Pejabat dipilih ikut jenis pembelian (2F Sekolah, 2A Office).": "Start with the tender process. When the tender is complete, tick Yearly / Monthly Rental or Toner Purchase below. The Office Expenses head follows the purchase type (2F School, 2A Office).", "Pesanan toner bermula dari 602. Pilih pembekal daripada syarikat tender.": "The toner order starts from 602. Choose the supplier from the tender companies.", "Cetak Borang 602": "Print Form 602", "Cetak T-607": "Print T-607", "Pembelian Toner": "Toner Purchase", "Dokumen Tender Sewaan": "Rental Tender Documents", "Tajuk 2F / 2A Pejabat, mula dari 602": "2F / 2A Office head, starts at 602", "Dokumen Tender Toner": "Toner Tender Documents", "Dua dokumen ini kekal di atas untuk setiap pembelian toner. Pembelian bermula dari 602.": "These two documents stay at the top of every toner purchase. The purchase starts at 602.", "Muat naik Dokumen Tender": "Upload Tender Document", "Dokumen tender toner": "Toner tender document", "Muat naik 601 Tender": "Upload 601 Tender", "Borang 601 tender toner": "Toner tender 601 form", "Tajuk Perbelanjaan Pejabat dipilih ikut jenis pembelian (2F Sekolah, 2A Office). Dokumen Tender dan 601 Tender kekal di atas, kemudian mula dari 602.": "The Office Expenses head follows the purchase type (2F School, 2A Office). Tender Document and 601 Tender stay at the top, then start from 602.", "Susun: bulan terkini": "Sort: latest month", "Susun: bulan terawal": "Sort: first month", "Laporan Pengurusan": "Management Report", "Aktiviti Pengguna": "User Activity", "Sandaran": "Backup", "Tong Kitar Semula": "Recycle Bin",
    "Muat turun PDF": "Download PDF", "Sandarkan sekarang": "Back up now", "Tugasan & Perbincangan": "Tasks & Discussion", "Perlu tindakan oleh": "Action needed from",
    "Tugaskan": "Assign", "Kosongkan": "Clear", "Hantar": "Send", "Tahun": "Year", "Bulan": "Month", "Tempoh": "Period"});
  Object.assign(AUDIT_KIND, {"Restored purchase":"update", "Backup done":"login", "Restored backup":"update", "Sent completion email":"login", "Added comment":"create", "Assigned purchase":"update"});
  Object.assign(AUDIT_MS, {"Restored purchase":"Pulihkan pembelian", "Backup done":"Sandaran siap", "Restored backup":"Pulih sandaran", "Sent completion email":"E-mel pembelian selesai", "Added comment":"Tambah komen", "Assigned purchase":"Tugaskan pembelian"});
  $("#navMg").onclick = openMg;
  $("#mgClose").onclick = ()=>$("#mgDlg").close();
  $("#mgPdf").onclick = mgPdf;
  $("#mgYearSel").onchange = e=>{ mgYear = e.target.value; mgRender(); };
  $("#mgMonthSel").onchange = e=>{ mgMonth = e.target.value; mgRender(); };
  $("#navAc").onclick = ()=>{ $("#acDlg").showModal(); acLoad(false); };
  $("#acClose").onclick = ()=>$("#acDlg").close();
  $("#acDays").onchange = ()=>{ if(acCache.rows.length) acRender(); else acLoad(false); };
  $("#acCsv").onclick = acCsv;
  $("#acRefresh").onclick = ()=>acLoad(true);
  $("#navBk").onclick = ()=>{ $("#bkRestore").hidden = true; $("#bkDlg").showModal(); bkRender(); };
  $("#bkClose").onclick = ()=>$("#bkDlg").close();
  $("#bkNow").onclick = ()=>backupTick(true);
  $("#navTr").onclick = ()=>{ $("#trDlg").showModal(); trRender(); };
  $("#trClose").onclick = ()=>$("#trDlg").close();
  $("#coAssign").onclick = coAssign; $("#coClear").onclick = coClear; $("#coSend").onclick = coSend;
  $("#coText").addEventListener("keydown", e=>{ if(e.key === "Enter" && (e.ctrlKey || e.metaKey)){ e.preventDefault(); coSend(); } });
  $("#coNote").addEventListener("keydown", e=>{ if(e.key === "Enter"){ e.preventDefault(); coAssign(); } });
}

function logSave(old, rec){
  const nm = nameOf(rec);
  if(!old){ audit("Created purchase", nm, ""); }
  const changed = [];
  if(old){
    Object.keys(FIELD_LABEL).forEach(k=>{ if(JSON.stringify(old[k]??"")!==JSON.stringify(rec[k]??"")) changed.push(FIELD_LABEL[k]); });
  }
  const doneNow = [], undone = [], stepEdits = [], cancelledNow = [];
  [...STAGES, ...MINIT, ...BOXES].forEach(s=>{
    const a = old?.stages?.[s.k] || {}, b = rec.stages?.[s.k] || {};
    if(b.done && !a.done) doneNow.push(s.code);
    if(!b.done && a.done) undone.push(s.code);
    if(b.cancelled && !a.cancelled) cancelledNow.push(s.code);
    if(old){
      const keys = new Set([...Object.keys(a),...Object.keys(b)]); keys.delete("files"); keys.delete("done");
      if([...keys].some(k=>JSON.stringify(a[k]??"")!==JSON.stringify(b[k]??""))) stepEdits.push(s.code);
    }
    const before = new Set((a.files||[]).map(f=>f.id)), after = new Set((b.files||[]).map(f=>f.id));
    (b.files||[]).filter(f=>!before.has(f.id)).forEach(f=>audit("Uploaded file", nm, `${f.name} (langkah ${s.code})`));
    (a.files||[]).filter(f=>!after.has(f.id)).forEach(f=>audit("Removed file", nm, `${f.name} (langkah ${s.code})`));
  });
  const parts = [];
  if(doneNow.length) parts.push("Selesai: "+doneNow.join(", "));
  if(undone.length) parts.push("Dibatalkan tanda: "+undone.join(", "));
  if(cancelledNow.length) parts.push("Pembelian dibatalkan di: "+cancelledNow.join(", "));
  if(stepEdits.length) parts.push("Butiran langkah diubah: "+stepEdits.join(", "));
  if(changed.length) parts.push("Diubah: "+changed.join(", "));
  if(old && parts.length) audit("Updated purchase", nm, parts.join(". "));
  else if(!old && doneNow.length) audit("Updated purchase", nm, "Selesai: "+doneNow.join(", "));
}
function fmtStamp(t){ const d = new Date(t); if(isNaN(d)) return ""; const p = n=>String(n).padStart(2, "0"); return dmy(`${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`) + " " + p(d.getHours()) + ":" + p(d.getMinutes()) + ":" + p(d.getSeconds()); }
async function renderAudit(){
  const body = $("#aRows"); if(!body || !$("#auditDlg").open) return;
  const sel = $("#aType");
  const kinds = [...new Set(auditRows.map(r=>r.action))].sort();
  const cur = sel.value;
  sel.innerHTML = `<option value="">Semua tindakan</option>` + kinds.map(k=>`<option value="${esc(k)}" ${k===cur?"selected":""}>${esc(AUDIT_MS[k]||k)}</option>`).join("");
  const ids = [...new Set(auditRows.map(r=>r.by))];
  const ps = ids.length && userCap ? await userCap.profiles(ids) : {};
  const q = $("#aQ").value.trim().toLowerCase();
  const list = auditRows.filter(r=>(!sel.value || r.action===sel.value) && (!q || [ps[r.by]?.name, r.action, AUDIT_MS[r.action], r.purchase, r.detail].join(" ").toLowerCase().includes(q)));
  body.innerHTML = list.length ? list.map((r,i)=>`<tr data-i="${i}"><td class="t">${esc(fmtStamp(r.at))}</td><td><span class="who"><img alt=""><span class="nm"></span></span></td><td><span class="a-act ${AUDIT_KIND[r.action]||""}">${esc(AUDIT_MS[r.action]||r.action)}</span></td><td class="d">${r.purchase?`<b>${esc(r.purchase)}</b>`:""}${r.detail||r.target?`<small class="dt2"></small>`:""}</td></tr>`).join("")
    : `<tr><td colspan="4" class="a-empty">Belum ada aktiviti direkodkan.</td></tr>`;
  const tps = {};
  const tIds = list.map(r=>r.target).filter(Boolean);
  if(tIds.length && userCap) Object.assign(tps, await userCap.profiles(tIds));
  body.querySelectorAll("tr[data-i]").forEach(tr=>{
    const r = list[+tr.dataset.i], p = ps[r.by] || {};
    tr.querySelector("img").src = p.avatarUrl || "";
    tr.querySelector(".nm").textContent = p.name || "Seseorang";
    const d = tr.querySelector(".dt2");
    if(d) d.textContent = r.target ? (tps[r.target]?.name || "rakan sekerja") + (r.detail ? " " + r.detail : "") : r.detail;
  });
  $("#aNote").textContent = `Memaparkan ${list.length} daripada ${auditRows.length} rekod terkini.`;
}
function openAudit(){ $("#aQ").value = ""; $("#auditDlg").showModal(); renderAudit(); }
async function exportAudit(){
  const ids = [...new Set(auditRows.flatMap(r=>[r.by, r.target]).filter(Boolean))];
  const ps = ids.length && userCap ? await userCap.profiles(ids) : {};
  const rows = [["Tarikh dan masa","Pengguna","Tindakan","Pembelian","Butiran"], ...auditRows.map(r=>[fmtStamp(r.at), ps[r.by]?.name||"Seseorang", AUDIT_MS[r.action]||r.action, r.purchase, (r.target?(ps[r.target]?.name||"rakan sekerja")+" ":"")+(r.detail||"")])];
  const csv = "\uFEFF" + rows.map(r=>r.map(csvCell).join(",")).join("\r\n");
  const filename = `log-audit-${today()}.csv`;
  audit("Exported audit log", "", "");
  try{ const dl = await claude.use("downloads"); if(dl){ await dl.save({filename, data: csv}); return; } }catch(e){ if(e && e.code){ toast("Eksport dibatalkan."); return; } }
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([csv],{type:"text/csv"})); a.download = filename; document.body.appendChild(a); a.click(); a.remove();
}
