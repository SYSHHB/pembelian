/* Frame guard: do not run inside a page from another origin (clickjacking). A same-origin frame (Microsoft sign-in renewal) is fine. */
if(location.protocol === "http:" && !/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname)){ location.replace("https:" + location.href.slice(5)); }
try{ if(window.top !== window.self){ void window.top.location.href; } }
catch(e){ try{ window.stop(); }catch(x){} document.documentElement.innerHTML = ""; }
