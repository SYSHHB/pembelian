(function(){
  var sp = document.getElementById("splash"), root = document.documentElement, t0 = Date.now(), done = false, lang = "ms", armT = null, hideT = null;
  root.classList.add("splash-on");
  try{ lang = localStorage.getItem("apt-lang") === "en" ? "en" : "ms"; }catch(e){}
  if(lang === "en"){
    sp.querySelector(".sp-title").textContent = "SYSHHB IT Purchase Tracker";
    document.getElementById("spLabel").textContent = "Loading\u2026";
    sp.querySelector(".sp-sub").textContent = "Thank you for your patience.";
  }
  var lg = document.getElementById("spLogo"), fill = document.getElementById("spFill"), pctEl = document.getElementById("spPct"), meter = document.getElementById("spMeter");
  var p = 0, finishing = false, tick = null;
  function paint(){ var v = Math.round(p); fill.style.width = p.toFixed(1) + "%"; pctEl.textContent = v + "%"; meter.setAttribute("aria-valuenow", v); }
  /* the meter climbs quickly, slows down towards 92% while the page loads, and jumps to 100% when the purchases are ready */
  function run(){ clearInterval(tick); tick = setInterval(function(){ if(finishing) p += (100 - p) * 0.3 + 0.4; else p += (92 - p) * 0.035 + 0.05; if(p >= 100){ p = 100; clearInterval(tick); } paint(); }, 70); }
  run();
  sp.addEventListener("pointermove", function(e){ var r = sp.getBoundingClientRect(); lg.style.setProperty("--px", ((e.clientX - r.left) / r.width - 0.5).toFixed(3)); lg.style.setProperty("--py", ((e.clientY - r.top) / r.height - 0.5).toFixed(3)); });
  sp.addEventListener("pointerdown", function(){ sp.classList.add("burst"); setTimeout(function(){ sp.classList.remove("burst"); }, 450); });
  function arm(){ clearTimeout(armT); armT = setTimeout(function(){ window.__splash.hide(); }, 20000); }
  window.__splash = {
    hide: function(){ if(done) return; done = true; finishing = true; run(); clearTimeout(armT); clearTimeout(hideT); hideT = setTimeout(function(){ if(!done) return; sp.classList.add("hide"); sp.setAttribute("aria-busy","false"); root.classList.remove("splash-on"); }, Math.max(450, 900 - (Date.now() - t0))); },
    show: function(){ clearTimeout(hideT); var wasShown = !sp.classList.contains("hide"); done = false; finishing = false; if(wasShown){ p = Math.min(p, 92); } else { p = 0; t0 = Date.now(); } paint(); run(); sp.classList.remove("hide"); sp.setAttribute("aria-busy","true"); root.classList.add("splash-on"); arm(); }
  };
  arm();
  addEventListener("beforeinstallprompt", function(e){ e.preventDefault(); window.__dip = e; window.dispatchEvent(new Event("dip-ready")); });
  if("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) addEventListener("load", function(){ navigator.serviceWorker.register("sw.js").catch(function(){}); });
})();
