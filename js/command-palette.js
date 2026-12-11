/* GitBook-style command palette: Ctrl/⌘K (desktop) or the Cari button (phone). Jumps to pages and purchases. */
(function(){
  const wrap = document.createElement("div");
  wrap.className = "ux-cp-back"; wrap.id = "uxCp";
  wrap.innerHTML = `<div class="ux-cp" role="dialog" aria-modal="true" aria-label="Cari">
    <div class="ux-cp-in"><span aria-hidden="true">🔍</span><input id="uxCpQ" type="search" autocomplete="off" placeholder="Cari halaman atau pembelian…" aria-label="Cari"></div>
    <div class="ux-cp-list" id="uxCpList"></div>
    <div class="ux-cp-foot"><span><kbd>↑</kbd> <kbd>↓</kbd> pilih</span><span><kbd>Enter</kbd> buka</span><span><kbd>Esc</kbd> tutup</span></div>
  </div>`;
  document.body.appendChild(wrap);
  const btn = document.createElement("button");
  btn.type = "button"; btn.className = "ux-cp-btn"; btn.id = "uxCpBtn";
  btn.innerHTML = `🔍 <span>Cari</span> <kbd>Ctrl K</kbd>`;
  document.body.appendChild(btn);

  const q = wrap.querySelector("#uxCpQ"), list = wrap.querySelector("#uxCpList");
  let cur = 0, shown = [];
  const lang = () => typeof LANG !== "undefined" && LANG === "en";
  const tt = (ms, en) => lang() ? en : ms;

  function commands(){
    const pages = [
      {ic:"▦", t:tt("Papan Pemuka","Dashboard"), s:tt("Ringkasan dan carta","Summary and charts"), run:()=>hdSetView("dash")},
      {ic:"🧾", t:tt("Pembelian","Purchases"), s:tt("Senarai semua pembelian","List of all purchases"), run:()=>hdSetView("list")},
      {ic:"₿", t:tt("Anggaran","Budget"), s:tt("Penggunaan anggaran","Budget use"), run:()=>hdSetView("bud")},
      {ic:"💬", t:"WhatsApp", s:tt("Hantar makluman kepada seseorang","Send an update to someone"), run:()=>hdSetView("wa")},
      {ic:"📘", t:tt("Panduan Pengguna","User guide"), s:tt("Cara guna sistem","How to use the system"), run:()=>openGuide()}
    ].map(c => ({...c, g: tt("Halaman","Pages")}));
    const buys = (typeof items !== "undefined" ? items : []).slice().sort((a,b)=>(Number(b.fileNo)||0)-(Number(a.fileNo)||0)).map(it => ({
      ic:"📄", g: tt("Pembelian","Purchases"),
      t: (it.title || "Untitled"),
      s: [(typeof supplierVal === "function" ? supplierVal(it) : ""), it.stages?.indent?.ref ? "PO " + it.stages.indent.ref : ""].filter(Boolean).join(" · "),
      run: ()=>openDlg(it.id)
    }));
    return pages.concat(buys);
  }

  function render(){
    const term = q.value.trim().toLowerCase();
    const all = commands();
    shown = term ? all.filter(c => (c.t + " " + c.s).toLowerCase().includes(term)) : all;
    if(cur >= shown.length) cur = 0;
    if(!shown.length){ list.innerHTML = `<p class="ux-cp-empty">${tt("Tiada padanan.","No match.")}</p>`; return; }
    let html = "", g = null, n = 0;
    shown.slice(0, 80).forEach((c, i) => {
      if(c.g !== g){ g = c.g; html += `<div class="ux-cp-g">${g}</div>`; }
      html += `<div class="ux-cp-it ${i === cur ? "on" : ""}" data-i="${i}"><span class="ux-cp-ic">${c.ic}</span><div style="min-width:0"><b>${esc(c.t)}</b><small>${esc(c.s)}</small></div></div>`;
      n++;
    });
    list.innerHTML = html;
    const on = list.querySelector(".ux-cp-it.on"); if(on) on.scrollIntoView({block: "nearest"});
  }

  function open(){ wrap.classList.add("open"); q.value = ""; cur = 0; render(); setTimeout(()=>q.focus(), 30); }
  function close(){ wrap.classList.remove("open"); }
  function act(i){ const c = shown[i]; if(!c) return; close(); setTimeout(()=>{ try{ c.run(); }catch(e){} }, 0); }

  btn.onclick = open;
  wrap.addEventListener("click", e => { if(e.target === wrap) close(); const r = e.target.closest("[data-i]"); if(r) act(+r.dataset.i); });
  q.addEventListener("input", () => { cur = 0; render(); });
  q.addEventListener("keydown", e => {
    if(e.key === "ArrowDown"){ e.preventDefault(); cur = Math.min(cur + 1, shown.length - 1); render(); }
    else if(e.key === "ArrowUp"){ e.preventDefault(); cur = Math.max(cur - 1, 0); render(); }
    else if(e.key === "Enter"){ e.preventDefault(); act(cur); }
    else if(e.key === "Escape"){ close(); }
  });
  document.addEventListener("keydown", e => {
    if((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k"){ e.preventDefault(); wrap.classList.contains("open") ? close() : open(); }
    else if(e.key === "Escape" && wrap.classList.contains("open")){ close(); }
  });
})();
