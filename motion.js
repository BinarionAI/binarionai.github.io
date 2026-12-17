/* Brand motion for the homepage (animations from business/brand/animations.html).
   - Hero: the BINARION wordmark intro plays once on load; the hero text rises in after it starts.
   - Our road: each brand animation lives in its own small page (anim/*.html, 800x300) so its layout maths
     stay exact; it is loaded only when the card comes near the screen, scaled to the card, and told to
     play when at least half of it is visible. Tap a card to replay.
   - Sections fade up as they scroll in.
   Everything shows normally without JavaScript, and with "reduce motion" nothing moves. */
(function () {
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Hero wordmark
  var word = document.getElementById("hm-word");
  if (word && window.binarionIntro) {
    document.fonts.ready.then(function () { binarionIntro(word, { speed: 1.9 }); });
  }
  if (!reduce) document.documentElement.classList.add("motion");

  // Our road
  var W = 800, H = 300;
  function fit(box) {
    var f = box.querySelector("iframe");
    if (f) f.style.transform = "scale(" + box.clientWidth / W + ")";
  }
  var played = new WeakSet();
  function play(box) {
    var f = box.querySelector("iframe");
    if (f && f._loaded) { played.add(box); f.contentWindow.postMessage("play", location.origin); }
  }
  var boxes = [].slice.call(document.querySelectorAll(".anim[data-src]"));
  var loader = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting || e.target.querySelector("iframe")) return;
      var f = document.createElement("iframe");
      f.src = e.target.getAttribute("data-src");
      f.title = ""; f.setAttribute("aria-hidden", "true"); f.tabIndex = -1;
      f.setAttribute("scrolling", "no");
      f.addEventListener("load", function () { f._loaded = true; fit(e.target); if (e.target._visible && !played.has(e.target)) play(e.target); });
      e.target.appendChild(f);
      fit(e.target);
    });
  }, { rootMargin: "400px 0px" });
  var viewer = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      e.target._visible = e.isIntersecting;
      if (e.isIntersecting && !played.has(e.target)) play(e.target);   // no-op until the frame has loaded
    });
  }, { threshold: 0.5 });
  boxes.forEach(function (b) {
    loader.observe(b); viewer.observe(b);
    b.addEventListener("click", function () { play(b); });
  });
  addEventListener("resize", function () { boxes.forEach(fit); });

  // Sections fade up
  if (!reduce) {
    var secs = [].slice.call(document.querySelectorAll("main > section.block"));
    var rev = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("shown"); rev.unobserve(e.target); } });
    }, { threshold: 0.12 });
    secs.forEach(function (s) { s.classList.add("rise"); rev.observe(s); });
  }
})();
