/* Hide the quick search button (and block its shortcut) while the sign-in page is showing */
(function(){
  const btn = document.getElementById("uxCpBtn"), pal = document.getElementById("uxCp");
  const onLogin = () => {
    const l = document.getElementById("msLogin"), g = document.getElementById("msGate"), k = document.getElementById("gate");
    return !!l || (!!g && !g.hidden) || (!!k && !k.hidden);
  };
  const sync = () => {
    const off = onLogin();
    window.__uxSignIn = off;
    if(btn) btn.style.display = off ? "none" : "";
    if(off && pal) pal.classList.remove("open");
  };
  document.addEventListener("keydown", e => { if(window.__uxSignIn && (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k"){ e.stopImmediatePropagation(); e.preventDefault(); } }, true);
  new MutationObserver(sync).observe(document.body, {childList: true, subtree: false, attributes: true, attributeFilter: ["hidden"]});
  new MutationObserver(sync).observe(document.getElementById("gate") || document.body, {attributes: true, attributeFilter: ["hidden"]});
  sync();
  setInterval(sync, 700);
})();;
/* Put the Cari button in the bottom menu and in the side menu */
(function(){
  const open = () => { const b = document.getElementById("uxCpBtn"); if(b) b.click(); };
  const ic = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>';

  const bnav = document.getElementById("bnav");
  if(bnav && !document.getElementById("uxCpNav")){
    const b = document.createElement("button");
    b.type = "button"; b.id = "uxCpNav"; b.setAttribute("aria-label", "Cari");
    b.innerHTML = ic + "<span>Cari</span>";
    b.addEventListener("click", open);
    bnav.appendChild(b);
  }

  const side = document.querySelector("#sideNav .actions");
  if(side && !document.getElementById("uxCpSide")){
    const b = document.createElement("button");
    b.type = "button"; b.id = "uxCpSide"; b.className = "btn nav-go"; b.setAttribute("aria-label", "Cari");
    b.innerHTML = ic + "<span>Cari</span><kbd>Ctrl K</kbd>";
    b.addEventListener("click", open);
    side.appendChild(b);
  }
})();;
/* Put the Cari search right under the title in the side menu */
(function(){
  const host = document.querySelector("#sideNav .hero-txt");
  if(!host || document.getElementById("uxCpTop")) return;
  const b = document.createElement("button");
  b.type = "button"; b.id = "uxCpTop"; b.setAttribute("aria-label", "Cari");
  b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><span>Cari halaman atau pembelian…</span><kbd>Ctrl K</kbd>';
  b.addEventListener("click", () => { const o = document.getElementById("uxCpBtn"); if(o) o.click(); });
  host.after(b);
})();;
/* Keep one WhatsApp item in the side menu (the one near the top). Remove the copy under Anggaran. */
(function(){
  const dup = document.getElementById("navWaTab");
  if(dup) dup.remove();
  const h = hdSetView;
  hdSetView = function(v){
    h(v);
    const n = document.getElementById("navWa");
    if(n) n.classList.toggle("active", v === "wa");
  };
})();;
/* Side menu: exactly one WhatsApp item, in the "Menu Utama" group right after Papan Pemuka. Recreated if the menu is redrawn. */
(function(){
  const WA = '<svg class="wa-ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#25D366"/><path d="M12 5.4a6.6 6.6 0 0 0-5.7 9.9l-.9 3.2 3.3-.9A6.6 6.6 0 1 0 12 5.4z" fill="none" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/><path d="M9.4 9.3c.2-.4.4-.4.6-.4h.4c.1 0 .3 0 .4.3l.6 1.4c.1.2 0 .4-.1.5l-.4.5c.5 1 1.3 1.8 2.3 2.3l.5-.5c.1-.1.3-.2.5-.1l1.4.7c.2.1.3.2.3.4v.4c0 .2-.2.6-.5.8-.4.3-1 .4-1.6.2-1.7-.5-3.2-1.8-4.1-3.5-.4-.8-.5-1.6-.3-2.2z" fill="#fff"/></svg>';
  function ensureWa(){
    const side = document.getElementById("sideNav"), dash = document.getElementById("navDash");
    if(!side || !dash) return;
    const all = [...side.querySelectorAll("button")].filter(b => /WhatsApp/.test(b.textContent));
    let wa = all.find(b => b.previousElementSibling === dash) || all[0] || null;
    all.forEach(b => { if(b !== wa) b.remove(); });
    if(!wa){
      wa = document.createElement("button");
      wa.type = "button"; wa.className = "btn nav-go";
      wa.innerHTML = WA + "<span>WhatsApp</span>";
      wa.onclick = () => hdSetView("wa");
    }
    wa.id = "navWaTab";
    if(wa.previousElementSibling !== dash) dash.after(wa);
    wa.classList.toggle("active", typeof hdView !== "undefined" && hdView === "wa");
  }
  ensureWa();
  setInterval(ensureWa, 800);
})();;
/* The top search bar (Cari pembelian…, with the / key) opens the quick search for pages and purchases */
(function(){
  function openSearch(){
    const o = document.getElementById("uxCpBtn");
    document.body.classList.remove("nav-open");
    if(o) o.click();
  }
  const sb = document.getElementById("sbSearch");
  if(sb){ sb.onclick = openSearch; }
  document.addEventListener("keydown", e => {
    if(e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey) return;
    const t = e.target;
    if(t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    if(window.__uxSignIn) return;
    e.preventDefault();
    openSearch();
  });
})();
