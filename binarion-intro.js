/* Binarion wordmark intro (from business/brand/animations.html), reusable on any page.
 *
 *   <span class="bx-word">BINARION</span>          (plain text = what shows without JavaScript)
 *   binarionIntro(wordEl, { speed: 1, glow: iconBarEl })   -> Promise, resolves when the I has locked green
 *   binarionIntro(wordEl, { fold: iconEl })   -> ...then the word folds into the icon and only the B is left
 *
 * Brand rule: the B icon and the BINARION word never sit side by side at rest (it would read "B BINARION").
 * Use the word alone, the icon alone, or this fold, which tells the story "BINARION is the B".
 *
 * Scattered digits fly in as B1NAR10N, the 1s and 0 melt into letters, the A lights up, then the I glitches
 * red/cyan and locks green: "AI" wakes up inside the name. Sizes are in em, so it follows the element's
 * font-size. Respects prefers-reduced-motion (shows the final state at once). Calling it again replays.
 * No inline style attributes (works under a strict CSP); styles are injected once as a <style> element.
 * Copies: website/binarion-intro.js, homelab/dash/web/public/binarion-intro.js. Edit here, then copy.
 */
(function () {
  var CSS = [
    ".bx{display:inline-flex;white-space:nowrap}",
    ".bx-ch{display:inline-block;opacity:0;filter:blur(.13em);transition:opacity .9s cubic-bezier(.22,1,.36,1),transform 1.1s cubic-bezier(.22,1,.36,1),filter .9s cubic-bezier(.22,1,.36,1)}",
    ".bx-ch.in{opacity:1;transform:none!important;filter:none}",
    ".bx-slot{display:inline-grid}",
    ".bx-slot>i{grid-area:1/1;font-style:normal;text-align:center;transition:transform .85s cubic-bezier(.22,1,.36,1),opacity .85s cubic-bezier(.22,1,.36,1),filter .85s cubic-bezier(.22,1,.36,1),color 1s,text-shadow 1s}",
    ".bx i.bx-from{color:#22C55E}",
    ".bx i.bx-to{color:inherit}",   /* a page's own "i { color }" must not tint the melted letters */
    ".bx-to{opacity:0;transform:translateY(60%);filter:blur(.1em)}",
    ".bx-slot.done .bx-from{opacity:0;transform:translateY(-60%);filter:blur(.1em)}",
    ".bx-slot.done .bx-to{opacity:1;transform:none;filter:none}",
    ".bx-lit,.bx i.bx-lit{color:#22C55E!important;text-shadow:0 0 .33em rgba(34,197,94,.5);transition:color 1s,text-shadow 1s}",
    ".bx-glow{filter:drop-shadow(0 0 16px rgba(34,197,94,.6));transition:filter 1.2s}",
    ".bx-glitch{position:relative}",
    ".bx-glitch::before,.bx-glitch::after{content:attr(data-c);position:absolute;inset:0;opacity:0;pointer-events:none}",
    ".bx-glitch::before{color:#EF4444}.bx-glitch::after{color:#22D3EE}",
    ".bx-glitch.run{animation:bxMain 1.1s steps(1) forwards}",
    ".bx-glitch.run::before{animation:bxTop 1.1s steps(1) forwards}",
    ".bx-glitch.run::after{animation:bxBot 1.1s steps(1) forwards}",
    "@keyframes bxMain{0%{color:#22C55E;transform:none}8%{color:#EF4444;transform:translate(-.05em,.01em) skewX(-12deg);text-shadow:-.06em 0 #EF4444,.06em 0 #22D3EE}16%{color:#22C55E;transform:translate(.04em,-.03em)}24%{color:#EF4444;transform:translate(.08em,0) skewX(14deg);text-shadow:.05em 0 #EF4444,-.05em 0 #22D3EE}36%{color:#EF4444;transform:translate(-.03em,.03em) scaleY(1.08)}48%{color:#22C55E;transform:none;text-shadow:none}58%{color:#EF4444;transform:translate(.03em,-.01em) skewX(-6deg);text-shadow:-.04em 0 #EF4444,.04em 0 #22D3EE}70%,100%{color:#22C55E;transform:none;text-shadow:0 0 .33em rgba(34,197,94,.55)}}",
    "@keyframes bxTop{0%,100%{opacity:0}8%{opacity:1;clip-path:inset(0 0 62% 0);transform:translateX(-.13em)}24%{opacity:1;clip-path:inset(20% 0 45% 0);transform:translateX(.15em)}36%{opacity:1;clip-path:inset(55% 0 20% 0);transform:translateX(-.09em)}48%{opacity:0}58%{opacity:1;clip-path:inset(10% 0 70% 0);transform:translateX(.1em)}70%{opacity:0}}",
    "@keyframes bxBot{0%,100%{opacity:0}16%{opacity:1;clip-path:inset(60% 0 0 0);transform:translateX(.12em)}30%{opacity:1;clip-path:inset(35% 0 35% 0);transform:translateX(-.15em)}44%{opacity:0}62%{opacity:1;clip-path:inset(70% 0 5% 0);transform:translateX(-.08em)}70%{opacity:0}}"
  ].join("\n");

  function inject() {
    if (document.getElementById("bx-css")) return;
    var s = document.createElement("style");
    s.id = "bx-css";
    s.textContent = CSS;
    document.head.appendChild(s);
  }
  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function span(cls, text) { var e = document.createElement("span"); e.className = cls; if (text != null) e.textContent = text; return e; }
  function i(cls, text) { var e = document.createElement("i"); e.className = cls; e.textContent = text; return e; }

  window.binarionIntro = async function (el, opts) {
    opts = opts || {};
    var k = 1 / (opts.speed || 1);
    inject();
    var run = el._bxRun = (el._bxRun || 0) + 1;
    var FROM = "B1NAR10N", TO = "BINARION";
    el.classList.add("bx");
    el.textContent = "";
    if (opts.glow) opts.glow.classList.remove("bx-glow");

    if (opts.fold) { el.style.opacity = ""; el.style.transform = ""; el.style.filter = ""; el.style.clipPath = "";
                     el.getAnimations().forEach(function (a) { a.cancel(); }); opts.fold.getAnimations().forEach(function (a) { a.cancel(); }); }
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      for (var j = 0; j < TO.length; j++) {
        var c = span("bx-ch in" + (j === 3 || j === 5 ? " bx-lit" : ""), TO[j]);
        el.appendChild(c);
      }
      if (opts.glow) opts.glow.classList.add("bx-glow");
      if (opts.fold) el.style.display = "none";                // still: just the B
      return;
    }

    var chars = [];
    for (var n = 0; n < TO.length; n++) {
      var ch;
      if (FROM[n] !== TO[n]) {
        ch = span("bx-ch bx-slot");
        ch.appendChild(i("bx-from", FROM[n]));
        var to = i("bx-to" + (n === 5 ? " bx-glitch" : ""), TO[n]);
        to.setAttribute("data-c", TO[n]);
        ch.appendChild(to);
      } else {
        ch = span("bx-ch", TO[n]);
      }
      ch.style.transform = "translate(" + rnd(-1.1, 1.1) + "em," + rnd(-1.5, 1.5) + "em) rotate(" + rnd(-40, 40) + "deg)";
      el.appendChild(ch);
      chars.push(ch);
    }
    el.setAttribute("aria-label", "Binarion");

    await sleep(60);
    chars.forEach(function (s, idx) { setTimeout(function () { s.classList.add("in"); }, idx * 70 * k); });
    await sleep(1900 * k);
    var slots = el.querySelectorAll(".bx-slot");
    for (var m = 0; m < slots.length; m++) { if (run !== el._bxRun) return; slots[m].classList.add("done"); await sleep(170 * k); }
    await sleep(800 * k); if (run !== el._bxRun) return;
    chars[3].classList.add("bx-lit");                           // A
    if (opts.glow) opts.glow.classList.add("bx-glow");
    await sleep(650 * k); if (run !== el._bxRun) return;
    var I = chars[5].querySelector(".bx-to");                  // I glitches, then locks green
    I.classList.add("run");
    await sleep(1150); if (run !== el._bxRun) return;
    I.classList.remove("run"); I.classList.add("bx-lit");
    if (opts.fold) await fold(el, opts.fold, k, run);
  };

  // The word slides into the icon and is swallowed by it; the icon glides to the middle of where the pair
  // was and grows a little. Same motion as the scroll "fold" in business/brand/animations.html.
  async function fold(el, icon, k, run) {
    await sleep(700 * k); if (run !== el._bxRun) return;
    var gap = el.getBoundingClientRect().left - icon.getBoundingClientRect().right;
    var shift = (el.offsetWidth + gap) / 2;
    var fs = parseFloat(getComputedStyle(el).fontSize) || 16;
    var e = "cubic-bezier(.65,0,.35,1)", d = 1100;
    icon.animate([{ transform: "none" }, { transform: "translateX(" + shift + "px) scale(1.14)" }],
                 { duration: d, easing: e, fill: "forwards" });
    var a = el.animate([
      { transform: "none", opacity: 1, filter: "blur(0px)", clipPath: "inset(-1em 0% -1em -3em)" },
      { transform: "translateX(" + (shift - 0.9 * fs) + "px)", opacity: 0, filter: "blur(" + 0.13 * fs + "px)", clipPath: "inset(-1em 100% -1em -3em)" }
    ], { duration: d, easing: e, fill: "forwards" });
    try { await a.finished; } catch (err) { /* replayed */ }
  }
})();
