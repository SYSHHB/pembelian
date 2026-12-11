(function(){
  const LS = "apt-wa-contacts";
  let contacts = []; try{ contacts = JSON.parse(localStorage.getItem(LS) || "[]") || []; }catch(e){}
  const saveC = ()=>{ try{ localStorage.setItem(LS, JSON.stringify(contacts)); }catch(e){} };
  const T = (ms, en)=> (typeof LANG !== "undefined" && LANG === "en") ? en : ms;
  const $w = s=>document.querySelector(s);
  let pick = null, who = null;

  const link = it => location.href.split("#")[0] + "#p=" + encodeURIComponent(it.id);

  function buildText(it){
    const L = [];
    L.push("*" + (it.title || "-") + "*");
    const po = it.stages?.indent?.ref; if(po) L.push(T("No. PO", "PO No.") + ": " + po);
    const amt = bestAmount(it); if(amt) L.push(T("Jumlah", "Total") + ": " + money(amt));
    L.push("");
    const cur = stageIndex(it), ci = cancelIdx(it), fin = ci < 0 && cur === STAGES.length;
    STAGES.forEach((s, i)=>{
      const st = it.stages?.[s.k] || {};
      let icon, status;
      if(ci >= 0 && i === ci){ icon = "❌"; status = T("dibatalkan", "cancelled"); }
      else if(st.done){ icon = "✅"; const d = (s.k === "indent" && st.pdDate) ? st.pdDate : st.date; status = d ? fmtDate(d) : T("selesai", "done"); }
      else if(ci < 0 && !fin && i === cur){ icon = "⏳"; status = T("SEDANG DI SINI", "CURRENT"); }
      else { icon = "⬜"; status = T("belum", "not yet"); }
      L.push(icon + " " + s.code + " - " + status);
    });
    L.push("");
    if(ci >= 0) L.push(T("Status: Dibatalkan di " + STAGES[ci].code, "Status: Cancelled at " + STAGES[ci].code));
    else if(fin) L.push(T("Status: Selesai ✅", "Status: Completed ✅"));
    else {
      const w = waitDays(it);
      L.push(T("Kini di: " + STAGES[cur].code, "Now at: " + STAGES[cur].code) + (w > 0 ? T(", menunggu " + w + " hari", ", waiting " + w + " days") : ""));
    }
    L.push("", T("Lihat pembelian:", "View purchase:"), link(it));
    return L.join("\n");
  }

  function renderList(){
    const q = ($w("#waQ").value || "").trim().toLowerCase();
    const list = items.filter(it=>{
      if(!q) return true;
      const hay = [it.title, it.stages?.indent?.ref, it.stages?.do?.ref, it.stages?.inv?.ref, supplierVal(it), it.id].join(" ").toLowerCase();
      return hay.includes(q);
    }).slice(0, 60);
    $w("#waList").innerHTML = list.length ? list.map(it=>{
      const cur = stageIndex(it), ci = cancelIdx(it), fin = ci < 0 && cur === STAGES.length;
      const now = ci >= 0 ? T("Dibatalkan", "Cancelled") : fin ? T("Selesai", "Completed") : T("Kini di ", "Now at ") + STAGES[cur].code;
      return `<button type="button" class="wam-row ${pick && pick.id === it.id ? "on" : ""}" data-id="${esc(it.id)}">${esc(it.title || "-")}<small>${esc(now)}${it.stages?.indent?.ref ? " · PO " + esc(it.stages.indent.ref) : ""}</small></button>`;
    }).join("") : `<p class="u-note">${T("Tiada padanan.", "No match.")}</p>`;
  }

  function renderChips(){
    const chips = contacts.map((c, i)=>`<span class="wam-chip ${who === i ? "on" : ""}" data-i="${i}">${esc(c.n)}<span class="x" data-del="${i}" title="${T("Buang", "Remove")}">✕</span></span>`);
    chips.push(`<span class="wam-chip ${who === -1 ? "on" : ""}" data-i="-1">${T("Pilih sendiri dalam WhatsApp", "Pick in WhatsApp")}</span>`);
    $w("#waChips").innerHTML = chips.join("");
  }

  function refresh(){
    renderList(); renderChips();
    if(pick) $w("#waTxt").value = buildText(pick);
    else $w("#waTxt").value = "";
    const ready = !!pick && who !== null;
    $w("#waSend").disabled = !ready;
    $w("#waNote").textContent = !pick ? T("Pilih pembelian dahulu.", "Pick a purchase first.")
      : who === null ? T("Pilih penerima.", "Pick a recipient.") : "";
  }

  function open(itId){
    if(itId){ const f = items.find(x=>x.id === itId); if(f) pick = f; }
    refresh(); $w("#waDlg").showModal();
  }

  function send(){
    if(!pick || who === null) return;
    const txt = $w("#waTxt").value;
    const url = who === -1 ? "https://wa.me/?text=" + encodeURIComponent(txt)
      : "https://wa.me/" + contacts[who].p + "?text=" + encodeURIComponent(txt);
    window.open(url, "_blank", "noopener");
  }

  function copy(){
    const ta = $w("#waTxt"); ta.select();
    const done = ()=>{ $w("#waNote").textContent = T("Teks telah disalin.", "Text copied."); };
    if(navigator.clipboard) navigator.clipboard.writeText(ta.value).then(done, ()=>{ document.execCommand("copy"); done(); });
    else { document.execCommand("copy"); done(); }
  }

  // wiring
  $w("#navWa").onclick = ()=>{ try{ hdSetView("wa"); }catch(e){ open(); } };
  $w("#waClose").onclick = ()=>$w("#waDlg").close();
  $w("#waQ").addEventListener("input", renderList);
  $w("#waList").addEventListener("click", e=>{ const b = e.target.closest("[data-id]"); if(!b) return; pick = items.find(x=>x.id === b.dataset.id) || null; refresh(); });
  $w("#waChips").addEventListener("click", e=>{
    const del = e.target.closest("[data-del]");
    if(del){ const i = +del.dataset.del; contacts.splice(i, 1); saveC(); if(who === i) who = null; else if(who > i) who--; refresh(); return; }
    const c = e.target.closest("[data-i]"); if(!c) return; who = +c.dataset.i; refresh();
  });
  $w("#waAdd").onclick = ()=>{
    const n = $w("#waName").value.trim(), p = $w("#waPhone").value.replace(/\D/g, "");
    if(!n || !p){ $w("#waNote").textContent = T("Isi nama dan no. WhatsApp.", "Enter a name and WhatsApp number."); return; }
    contacts.push({n, p}); saveC(); who = contacts.length - 1;
    $w("#waName").value = ""; $w("#waPhone").value = ""; refresh();
  };
  $w("#waSend").onclick = send;
  $w("#waCopy").onclick = copy;
  $w("#waTxt").addEventListener("input", ()=>{ $w("#waNote").textContent = ""; });

  // deep link: https://.../index.html#p=<purchase id> opens that purchase once data is loaded
  let tries = 0;
  const t = setInterval(()=>{
    tries++;
    const m = /#p=([^&]+)/.exec(location.hash);
    if(!m || tries > 240){ clearInterval(t); return; }
    let id; try{ id = decodeURIComponent(m[1]); }catch(e){ clearInterval(t); return; }
    if(typeof items !== "undefined" && items.some(x=>x.id === id) && !document.querySelector("dialog[open]")){
      clearInterval(t); openDlg(id);
    }
  }, 500);
})();
