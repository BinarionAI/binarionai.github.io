/* The side pages. Both languages are in the page; the first lines in <head> already chose one. This makes the language button work, keeps the
   links in the chosen language, shows where you are in a long document, copies a link to one part, and plays the drawings on About.
   The language stays on this device and is never sent anywhere. Without this file the pages still read well in Arabic. */
(function () {
  var root = document.documentElement, b = document.querySelector("button.lang"), all = function (q, n) { return [].slice.call((n || document).querySelectorAll(q)); }, en = function () { return root.lang === "en"; };
  /* the day and night switch: the choice holds for this tab, here and on the home page */
  var door = document.querySelector(".door"), still = STILL;
  function light(night) { root.setAttribute("data-scene", night ? "night" : "day"); if (door) door.setAttribute("aria-checked", night); document.querySelector("meta[name=theme-color]").content = night ? "#0A0A0A" : "#4ADE80"; }
  light(root.getAttribute("data-scene") === "night");
  if (door) door.onclick = function () {
    var night = root.getAttribute("data-scene") !== "night"; try { sessionStorage.setItem("scene", night ? "night" : "day"); } catch (e) {}
    if (document.startViewTransition && !still.matches) document.startViewTransition(function () { light(night); }).finished.catch(function () {}); else light(night);
  };
  function links() {
    all("a[data-p]").forEach(function (a) { var p = a.getAttribute("data-p").split("#"), home = p[0] === "index.html", about = p[0] === "about.html";
      a.href = "/" + (home ? (en() ? "en.html" : "") : about ? (en() ? "about-en.html" : "about.html") : p[0] + (en() ? "?lang=en" : "?lang=ar")) + (p[1] ? "#" + p[1] : ""); });
    all("[data-en]").forEach(function (e) { if (!e.dataset.ar) e.dataset.ar = e.textContent; e.textContent = en() ? e.dataset.en : e.dataset.ar; });
    all("[data-en-name]").forEach(function (e) { if (!e.dataset.arName) e.dataset.arName = e.getAttribute("aria-label"); e.setAttribute("aria-label", en() ? e.dataset.enName : e.dataset.arName); });
    var h = document.querySelector((en() ? ".l-en" : ".l-ar") + " h1"); if (h) document.title = h.textContent + " | Binarion";
    if (b) { b.textContent = en() ? "عربي" : "English"; b.lang = en() ? "ar" : "en"; }
  }

  /* ---- where you are ---- */
  var parts = [], rows = [], now = -1, held = false, place, said, tick = 0, toc;
  function twin(id) { return id.replace(/-en$/, "") + (en() ? "-en" : ""); }      // the same part in the language on the screen
  function build() {
    var side = document.querySelector((en() ? ".l-en" : ".l-ar") + ".sheet"); if (!side) return;
    toc = side.querySelector(".toc"); parts = toc ? all(".part", side) : []; now = -1; if (place) place.remove(); place = null; if (!toc) return;
    var list = toc.querySelector("ol"), peg = list.querySelector(".peg"); if (!peg) { peg = document.createElement("i"); peg.className = "peg"; list.style.position = ""; list.insertBefore(peg, list.firstChild); }
    place = document.createElement("div"); place.className = "place"; place.lang = root.lang;
    var bar = place.appendChild(document.createElement("button")); bar.type = "button"; bar.setAttribute("aria-expanded", "false"); bar.innerHTML = '<span class="no"></span><span></span>';
    var copy = place.appendChild(list.cloneNode(true)), extra = copy.querySelector(".peg"); if (extra) extra.remove();
    bar.onclick = function () { open(!place.classList.contains("open")); }; copy.onclick = function (e) { if (e.target.closest("a")) open(false); };
    document.body.appendChild(place); rows = parts.map(function (p) { return all('a[href="#' + p.id + '"]', side).filter(function (a) { return a.closest(".toc"); }).concat(all('a[href="#' + p.id + '"]', place)); }); look();
  }
  function open(yes) { if (!place) return; place.classList.toggle("open", yes); place.firstChild.setAttribute("aria-expanded", yes); if (yes && rows[now]) rows[now][1].scrollIntoView({ block: "nearest" }); }
  function look() {
    tick = 0; if (!parts.length) return;
    var line = Math.min(180, innerHeight / 4), at = -1; parts.forEach(function (p, i) { if (p.getBoundingClientRect().top <= line) at = i; });
    if (at >= 0 && !held && scrollY + innerHeight >= root.scrollHeight - 4) at = parts.length - 1;
    if (held) { var h = parts.map(function (p) { return "#" + p.id; }).indexOf(location.hash); if (h >= 0) at = h; }
    var past = toc.getBoundingClientRect().bottom < 0 || (at >= 0 && innerWidth <= 960); place.classList.toggle("on", past && at >= 0 && document.querySelector(".kerb").getBoundingClientRect().top > 58); if (!place.classList.contains("on")) open(false);
    if (at === now) return; if (rows[now]) rows[now].forEach(function (a) { a.classList.remove("here"); a.removeAttribute("aria-current"); }); now = at;
    var peg = toc.querySelector(".peg"); peg.classList.toggle("on", at >= 0); if (at < 0) return;
    rows[at].forEach(function (a) { a.classList.add("here"); a.setAttribute("aria-current", "location"); }); var r = rows[at][0], list = peg.parentNode;
    peg.style.transform = "translateY(" + (r.parentNode.offsetTop + (r.offsetHeight - 32) / 2) + "px)";
    if (list.scrollHeight > list.clientHeight + 2) { var y = r.parentNode.offsetTop; if (y < list.scrollTop + 40 || y > list.scrollTop + list.clientHeight - 90) list.scrollTop = y - list.clientHeight / 2; }
    place.querySelector(".no").textContent = r.querySelector("b").textContent; place.querySelector(".no").style.display = r.querySelector("b").textContent ? "" : "none"; place.firstChild.lastChild.textContent = r.querySelector("span").textContent;
  }
  function soon() { if (!tick) tick = requestAnimationFrame(look); }
  function unfold(t) { var d = t && t.querySelector("details"); if (d) d.open = true; }      // News: a link to a version opens it
  function arrive() { var t = location.hash.length > 1 && document.getElementById(twin(location.hash.slice(1))); if (!t || !t.classList.contains("part")) return; unfold(t); if ("#" + t.id !== location.hash) location.replace("#" + t.id); held = true; t.scrollIntoView(); soon(); }
  function tell(words) { if (!said) { said = document.createElement("div"); said.className = "said"; said.setAttribute("role", "status"); document.body.appendChild(said); } said.textContent = words; void said.offsetWidth; said.classList.add("on"); clearTimeout(said.t); said.t = setTimeout(function () { said.classList.remove("on"); }, 1600); }
  if (document.querySelector(".sheet")) {
    addEventListener("scroll", soon, { passive: true }); addEventListener("resize", soon); addEventListener("hashchange", arrive);
    ["wheel", "touchmove", "keydown"].forEach(function (n) { addEventListener(n, function () { held = false; }, { passive: true }); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && place && place.classList.contains("open")) { open(false); place.firstChild.focus(); } });
    document.addEventListener("click", function (e) {
      if (place && !place.contains(e.target)) open(false); var a = e.target.closest('a[href^="#s"]'); if (!a) return; held = true; unfold(document.getElementById(a.getAttribute("href").slice(1))); soon();
      if (a.classList.contains("no") && navigator.clipboard) navigator.clipboard.writeText(location.origin + location.pathname + "?lang=" + root.lang + a.getAttribute("href")).then(function () { tell(en() ? "Link copied" : "انتسخ الرابط"); }, function () {});
    });
  }
  /* the question travels its road once, when it is on the screen; today is marked on the week (Riyadh time) */
  function small() {
    all(".path").forEach(function (p) { if (!window.IntersectionObserver || p.querySelector("i")) return; var dot = p.appendChild(document.createElement("i")); dot.setAttribute("aria-hidden", "true");
      new IntersectionObserver(function (es, o) { if (!es[0].isIntersecting) return; o.disconnect(); dot.style.setProperty("--far", p.lastElementChild.previousElementSibling.offsetTop + "px"); dot.classList.add("go"); }, { threshold: .35 }).observe(p); });
    all(".week").forEach(function (w) { w.children[new Date(Date.now() + 108e5).getUTCDay()].classList.add("now"); });
  }

  function folds(to) { return parts.map(function (p, i) { var d = p.querySelector("details"); if (d && to) d.open = to[i]; return !!d && d.open; }); }      // which versions are open
  if (b) b.onclick = function () {
    var was = folds(), i = now, y = i >= 0 && parts[i].getBoundingClientRect().top; root.lang = en() ? "ar" : "en"; root.dir = en() ? "ltr" : "rtl"; try { localStorage.setItem("lang", root.lang); } catch (e) {}
    if (/[?&]lang=/.test(location.search) || location.hash) history.replaceState(null, "", location.pathname + (location.hash ? "#" + twin(location.hash.slice(1)) : "")); links(); build(); folds(was);
    if (i >= 0 && parts[i]) scrollBy(0, parts[i].getBoundingClientRect().top - y); slide(false);
  };
  if (document.querySelector(".l-ar") || root.hasAttribute("data-both")) links();
  build(); small();

  /* ---- one page for all the documents: a tab slides over and the document under it changes. Every document keeps its own address,
     so a link, the back button, a search engine and a page without JavaScript work as before. ---- */
  var docs = document.querySelector(".docs"), thumb, kept = {}, turn = 0, here = place_of(location.pathname);
  function place_of(p) { return p.replace(/\/$/, "").split("/").pop().replace(/\.html$/, "") + ".html"; }
  function tab(f) { return docs && docs.querySelector('a[data-p="' + f + '"]'); }
  var row = 0;
  function slide(go) { if (!thumb) return; var a = docs.querySelector("[aria-current]"), other = go && a.offsetTop !== row; row = a.offsetTop; thumb.classList.remove("up");
    if (other) { var old = docs.insertBefore(thumb.cloneNode(), thumb); old.classList.remove("go"); old.classList.add("down"); setTimeout(function () { old.remove(); }, 200); go = false; }
    if (!go) thumb.classList.remove("go"); else { void thumb.offsetWidth; thumb.classList.add("go"); } if (other) { void thumb.offsetWidth; thumb.classList.add("up"); }
    thumb.style.width = a.offsetWidth + "px"; thumb.style.height = a.offsetHeight + "px"; thumb.style.transform = "translate(" + a.offsetLeft + "px," + a.offsetTop + "px)"; }
  function get(f) { return kept[f] || (kept[f] = fetch("/" + f).then(function (r) { if (!r.ok) throw 0; return r.text(); }).catch(function (e) { delete kept[f]; throw e; })); }
  function ring(back) { var h = document.querySelector(".hang"); if (!h) return; h.classList.remove("again"); h.style.animation = "none"; void h.offsetWidth; h.style.animation = ""; if (back) h.classList.add("again"); }
  function change(f, y, hash) {               // y: where to stand afterwards; undefined = stay where you are
    var mine = ++turn, was = docs.querySelector("[aria-current]"), a = tab(f), list = all("a", docs), way = list.indexOf(a) > list.indexOf(was) ? 1 : -1; if (!en()) way = -way;
    was.removeAttribute("aria-current"); a.setAttribute("aria-current", "page"); slide(true);
    return get(f).then(function (t) {
      if (mine !== turn) return; var d = new DOMParser().parseFromString(t, "text/html"), top = document.querySelector(".top .wrap"), paper = document.querySelector(".paper");
      all(".l-ar, .l-en", top).forEach(function (n) { n.remove(); }); all(".top .l-ar, .top .l-en", d).reverse().forEach(function (n) { top.insertBefore(document.importNode(n, true), top.firstChild); });
      all(".sheet", paper).forEach(function (n) { n.remove(); }); all(".sheet", d).forEach(function (n) { paper.appendChild(document.importNode(n, true)); });
      top.querySelector(".blade svg").replaceWith(document.importNode(d.querySelector(".blade svg"), true)); root.setAttribute("data-kind", d.documentElement.getAttribute("data-kind")); here = f;
      links(); build(); small(); ring(way > 0);
      all(en() ? ".sheet.l-en" : ".sheet.l-ar").concat(all(en() ? ".top .l-en" : ".top .l-ar")).forEach(function (n) { n.style.setProperty("--from", way * 26 + "px"); n.classList.add("come"); n.onanimationend = function (e) { if (e.target === n) n.classList.remove("come"); }; });
      if (hash) arrive(); else if (y !== undefined) scrollTo(0, y); say(document.title.replace(" | Binarion", "")); soon();
    });
  }
  function say(w) { var s = document.querySelector("#say"); if (!s) { s = document.createElement("p"); s.id = "say"; s.className = "sr"; s.setAttribute("role", "status"); document.body.appendChild(s); } setTimeout(function () { s.textContent = w; }, 60); }
  if (docs && window.fetch && window.DOMParser && tab(here)) {
    thumb = document.createElement("i"); thumb.className = "thumb"; thumb.setAttribute("aria-hidden", "true"); docs.insertBefore(thumb, docs.firstChild); docs.classList.add("live"); slide(false);
    addEventListener("resize", function () { slide(false); }); document.fonts && document.fonts.ready.then(function () { slide(false); });
    document.addEventListener("click", function (e) {
      var a = e.target.closest("a[data-p]"), f = a && a.getAttribute("data-p").split("#")[0]; if (!a || !tab(f) || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault(); if (f === here) { if (!docs.contains(a)) scrollTo(0, 0); return; }
      history.replaceState({ y: scrollY }, ""); history.pushState({}, "", a.href); change(f, docs.contains(a) ? undefined : 0).catch(function () { location.reload(); });      // no connection: the ordinary way
    });
    addEventListener("popstate", function (e) { var f = place_of(location.pathname); if (f === here && turn === 0 || !tab(f)) return; if (f !== here) change(f, e.state && e.state.y || 0, location.hash).catch(function () { location.reload(); }); });
    var ahead = function () { var c = navigator.connection; if (c && (c.saveData || /2g/.test(c.effectiveType))) return; all("a", docs).forEach(function (a) { var f = a.getAttribute("data-p"); if (f !== here) get(f).catch(function () {}); }); };      // the other five are small: ready before anyone presses
    addEventListener("load", function () { setTimeout(ahead, 700); });
  }
  /* a refresh, or back from another page: the same line at the same height, also when our letters came late. Kept in this page's own entry in the
     browser's history, like the number of pixels the browser keeps itself. */
  var spots = function () { return all(".part, .stops > div").filter(function (p) { return p.offsetHeight; }); };
  var later; function save() {
    clearTimeout(later); if (window.PLACE) return; var list = spots(), i = list.length - 1; while (i > 0 && list[i].getBoundingClientRect().top > 1) i--; if (!list[i]) return;
    try { history.replaceState(Object.assign({}, history.state, { y: scrollY, open: folds(), part: i, name: list[i].id, far: list[i].getBoundingClientRect().top }), ""); } catch (e) {}
  }      // leaving, and also a moment after every stop: Chrome does not always keep what is saved while a page is being refreshed
  addEventListener("pagehide", save); addEventListener("scroll", function () { clearTimeout(later); later = setTimeout(save, 250); }, { passive: true }); document.addEventListener("toggle", function () { clearTimeout(later); later = setTimeout(save, 60); }, true);
  window.PLACE = function () { window.PLACE = null; var s = history.state; if (s && s.open) folds(s.open); var list = spots(), p = s && s.part >= 0 && s.y > 4 && (s.name ? list.filter(function (n) { return n.id === s.name; })[0] : list[s.part]); if (p) scrollBy({ top: p.getBoundingClientRect().top - s.far, behavior: "instant" }); };
  var hang = document.querySelector(".hang"); if (hang) hang.addEventListener("pointerenter", function () { if (hang.getAnimations && !hang.getAnimations().length) ring(); });      // touch the sign and it swings
  walls(); arrive();

  /* ---- News: the old look on a wall, and our cat with a roller. Push the cat (or tap: it walks by itself) and the new look is painted over the old one.
     --p is how much is painted, 0 to 100: from the right in Arabic, from the left in English. pages.css does the rest with it. ---- */
  function walls() {
    var PUSS = '<i class="roll"></i><svg viewBox="0 -14 120 96" aria-hidden="true"><path d="M60 -14V-4" stroke="#5D6B62" stroke-width="5"/><path d="M60 -6V22" stroke="#07130C" stroke-width="10" stroke-linecap="round"/><path d="M60 -6V22" stroke="#D29A5B" stroke-width="5.500" stroke-linecap="round"/><g class="puss">'
      + '<path class="wag" d="M56 66q-11 1-12-7t-6-8" fill="none" stroke="var(--cat)" stroke-width="4.500" stroke-linecap="round"/><g transform="translate(77.300 -63) scale(.27)"><path fill="var(--cat)" d="M-96 500q-8-72 8-122h48q16 50 8 122z"/><path fill="var(--cat2)" d="M-72 408h16v9h-16zM-76 428h24v9h-24zM-78 448h28v9h-28z"/>'
      + '<path fill="var(--cat)" d="M-98 352V306l20 13h28l20-13v46q0 36-34 36t-34-36z"/><path fill="var(--cat2)" d="M-74 321h5v18h-5zM-66.500 321h5v22h-5zM-59 321h5v18h-5z"/><g class="look"><path fill="var(--cat)" d="M-80 404h34v56h-34z"/><path fill="#fff" d="M-80 370q0-14 16-14t16 14q0 17-16 17t-16-17zM-86 398q22 12 44 0l-6 48q-16 12-32 0z"/><path fill="#07130C" d="M-85 342h9v12h-9zM-52 342h9v12h-9zM-70 360h12l-6 7z"/><path d="M-64 366v5q-1 6-8 5M-64 371q1 6 8 5" fill="none" stroke="#07130C" stroke-width="3" stroke-linecap="round"/></g></g>'
      + '<path d="M52.500 46C39 39 42 9 56.500 1M67.500 46C81 39 78 9 63.500 1" fill="none" stroke="var(--cat)" stroke-width="5" stroke-linecap="round"/><circle cx="56.500" cy="1" r="3.400" fill="#fff" stroke="var(--cat)" stroke-width="1.200"/><circle cx="63.500" cy="1" r="3.400" fill="#fff" stroke="var(--cat)" stroke-width="1.200"/></g><g class="paws" fill="#fff" stroke="var(--cat)" stroke-width="1.200"><rect class="up" x="51" y="68" width="8" height="5" rx="2"/><rect x="61" y="68" width="8" height="5" rx="2"/></g></svg>';
    all(".wall").forEach(function (w) {
      var view = w.firstChild, side = w.closest("[dir]").dir === "rtl" ? 1 : -1, p = 50, run = 0, from = null, moved = false, seen = still.matches, walk = document.createElement("div"), rail = document.createElement("div"), key = document.createElement("input");
      walk.className = "walk"; rail.className = "rail"; rail.innerHTML = PUSS; key.type = "range"; key.min = 0; key.max = 100; key.step = 10; key.setAttribute("aria-label", w.dataset.name); walk.appendChild(key); w.appendChild(walk); w.appendChild(rail); w.classList.add("live");
      function put(x) {
        var wide = view.clientWidth || 300, was = p; p = Math.round(Math.max(0, Math.min(100, x)) * wide / 100) / wide * 100; w.style.setProperty("--p", p.toFixed(3));      // whole pixels: the photo never trembles
        if (p !== was) w.style.setProperty("--lean", p > was ? -side : side); w.classList.toggle("step", Math.floor(p * wide / 1400) % 2 === 1); w.classList.toggle("done", p > 99.5);
        key.value = p; key.setAttribute("aria-valuetext", p < 5 ? w.dataset.old : p > 95 ? w.dataset.new : w.dataset.old + " / " + w.dataset.new);
      }
      function go(to, ms) {
        cancelAnimationFrame(run); if (still.matches) return put(to); var a = p, t0 = 0; ms = ms || Math.max(380, Math.abs(to - p) * 11); w.classList.add("going");
        run = requestAnimationFrame(function f(t) { t0 = t0 || t; var k = Math.min(1, (t - t0) / ms); put(a + (to - a) * (k < .5 ? 2 * k * k : 1 - Math.pow(2 - 2 * k, 2) / 2)); if (k < 1) run = requestAnimationFrame(f); else w.classList.remove("going"); });
      }
      function stop() { seen = true; cancelAnimationFrame(run); w.classList.remove("going"); }
      w.addEventListener("pointerdown", function (e) { if (e.button || !e.isPrimary) return; stop(); from = { x: e.clientX, p: p }; moved = false; });
      w.addEventListener("pointermove", function (e) {
        if (!from || !e.isPrimary) return; var d = e.clientX - from.x; if (!moved) { if (Math.abs(d) < 6) return; moved = true; from.x = e.clientX; d = 0; w.classList.add("held"); try { w.setPointerCapture(e.pointerId); } catch (x) {} }
        put(from.p - side * d / view.clientWidth * 100);
      });
      function drop() { if (from && moved && (p < 8 || p > 92)) go(p < 8 ? 0 : 100, 160); from = null; w.classList.remove("held"); }
      w.addEventListener("pointerup", drop); w.addEventListener("pointercancel", drop); w.addEventListener("dragstart", function (e) { e.preventDefault(); });
      w.addEventListener("click", function () { if (moved) { moved = false; return; } go(p < 99 ? 100 : 0); });
      key.addEventListener("input", function () { stop(); put(+key.value); }); key.addEventListener("click", function (e) { e.stopPropagation(); });
      put(seen || !window.IntersectionObserver ? 50 : 0); if (seen || !window.IntersectionObserver) return;
      new IntersectionObserver(function (es, o) {      // the first time it is on the screen, with both photos there: the cat paints half and waits for you
        if (!es[0].isIntersecting) return; o.disconnect();
        Promise.race([Promise.all(all("img", w).map(function (i) { return i.decode ? i.decode().catch(function () {}) : 0; })), new Promise(function (r) { setTimeout(r, 3000); })]).then(function () { setTimeout(function () { if (!seen) go(50, 1300); }, 350); });
      }, { threshold: .35 }).observe(view);
    });
  }

  var boxes = all(".anim"); if (!boxes.length || !window.IntersectionObserver) return;
  function fit(x) { var f = x.querySelector("iframe"); if (f) f.style.transform = "scale(" + x.clientWidth / 800 + ")"; }
  function play(x) { var f = x.querySelector("iframe"); if (f && x.ready) { x.done = true; f.contentWindow.postMessage("play", location.origin); } }
  var near = new IntersectionObserver(function (es) { es.forEach(function (e) { var x = e.target; if (!e.isIntersecting || x.firstChild) return; var f = document.createElement("iframe"); f.src = x.dataset.src; f.title = ""; f.tabIndex = -1; f.setAttribute("aria-hidden", "true"); f.setAttribute("scrolling", "no"); f.onload = function () { x.ready = true; if (x.seen && !x.done) play(x); }; x.appendChild(f); fit(x); }); }, { rootMargin: "400px 0px" });
  var seen = new IntersectionObserver(function (es) { es.forEach(function (e) { e.target.seen = e.isIntersecting; if (e.isIntersecting && !e.target.done) play(e.target); }); }, { threshold: .5 });
  boxes.forEach(function (x) { near.observe(x); seen.observe(x); x.onclick = function () { play(x); }; }); addEventListener("resize", function () { boxes.forEach(fit); });
})();
