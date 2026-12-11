/* Guide v2 enhancements: numbered pages, hero header, reading meta, progress bar. Non-destructive: wraps existing render output. */
(function(){
  const side = document.getElementById("gbSide"), art = document.getElementById("gbArticle"), main = document.getElementById("gbMain");
  const top = document.querySelector("#manualDlg .gb-top");
  if(!side || !art || !main || !top) return;

  const bar = document.createElement("div"); bar.className = "gb-prog"; top.appendChild(bar);
  main.addEventListener("scroll", ()=>{
    const h = main.scrollHeight - main.clientHeight;
    bar.style.width = (h > 0 ? Math.min(100, main.scrollTop / h * 100) : 0) + "%";
  }, {passive: true});

  const numberSide = ()=>{
    const pgs = gbPages();
    side.querySelectorAll("a[data-pg]:not(.gb-hit)").forEach(a=>{
      if(a.querySelector(".gb-n")) return;
      const idx = pgs.findIndex(p=>p.id === a.dataset.pg) + 1;
      const s = document.createElement("span"); s.className = "gb-n"; s.textContent = idx || "•";
      a.prepend(s);
    });
  };
  new MutationObserver(numberSide).observe(side, {childList: true});

  const decorate = ()=>{
    if(art.querySelector(".gb-hero")) return;
    const crumb = art.querySelector(".gb-crumb"), h1 = art.querySelector("h1"), body = art.querySelector(".gb-content");
    if(!crumb || !h1 || !body) return;
    const L = gbLang(), pgs = gbPages(), i = pgs.findIndex(p=>p.id === gbCur);
    const words = gbPlain(body.innerHTML).split(" ").filter(Boolean).length;
    const mins = Math.max(1, Math.round(words / 200));
    const sections = body.querySelectorAll("h2").length;
    const hero = document.createElement("div"); hero.className = "gb-hero";
    const meta = document.createElement("div"); meta.className = "gb-meta";
    meta.innerHTML =
      `<span class="gb-chip">📄 ${i + 1} / ${pgs.length}</span>` +
      `<span class="gb-chip">⏱ ${mins} ${gbT("min bacaan", "min read")}</span>` +
      (sections ? `<span class="gb-chip">🧭 ${sections} ${gbT("bahagian", sections === 1 ? "section" : "sections")}</span>` : "");
    hero.append(crumb, h1, meta);
    art.prepend(hero);
    main.scrollTop = 0;
  };
  new MutationObserver(decorate).observe(art, {childList: true});
})();
