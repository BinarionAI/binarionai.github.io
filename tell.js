/* "Tell us": a problem or a suggestion, from any page of the website to our own server (homelab/chat/app.py site_report), kept 30 days (problembox.py).
   The privacy page promises this, so keep it true: nothing is sent before the visitor presses send; what goes with a problem (page, device, settings) is on
   the screen first and one tick leaves it all out; a suggestion never carries it; no name, no number. The words here and the lists in problembox.py go together.
   It stands in a shadow root, so the styles of the page and of this window never touch each other. */
(function () {
  var root = document.documentElement, local = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  var TO = window.TELL_TO || (local ? "http://localhost:8768" : "https://binarion.tail558b3c.ts.net") + "/api/site-report";      // on this laptop: preview.py, which keeps nothing
  var T = {
    ar: { name: "قولوا لنا", problem: "مشكلة", idea: "اقتراح", ask: { problem: "وش صار؟", idea: "وش تقترحون؟" }, like: { problem: "مثال: ضغطت «اسألوه» عند الحلاق وما فتح شي", idea: "مثال: أبغى أشوف مثال لمغسلة ملابس" },
      with: "أرسلوا معها هذي المعلومات", why: "عشان نعرف وين المشكلة ونصلّحها.", rows: { page: "الصفحة", last: "آخر ضغطة", version: "النسخة", device: "الجهاز", browser: "المتصفح", screen: "الشاشة", settings: "الإعدادات", error: "خطأ في الصفحة" },
      set: { night: "ليل", nomotion: "بدون حركة", bigtext: "خط كبير", slow: "نت بطيء", contrast: "تباين عالي" },
      note: "لا تكتبون اسمكم ولا رقمكم. توصل لـBinarion ونحذفها بعد 30 يوم.", privacy: "الخصوصية", reply: "تبون رد؟ راسلونا من ", send: "إرسال", wait: "جاري الإرسال…", cancel: "إلغاء", close: "إغلاق",
      empty: { problem: "اكتبوا وش صار، ولو بكلمتين.", idea: "اكتبوا اقتراحكم، ولو بكلمتين." }, fail: "ما وصلت، وكلامكم باقي هنا. جرّبوا مرة ثانية، أو راسلونا من ", limit: "أرسلتوا 5 اليوم، وهذا الحد. تقدرون تراسلونا من ", support: "صفحة الدعم",
      done: "وصلت، شكرًا لكم", number: function (n) { return "رقمها " + n + ". تبون نحذفها قبل 30 يوم؟ أرسلوا لنا الرقم من "; } },
    en: { name: "Tell us", problem: "Problem", idea: "Suggestion", ask: { problem: "What happened?", idea: "What do you suggest?" }, like: { problem: "Example: I pressed \"Ask\" at the barber and nothing opened", idea: "Example: I'd like to see an example for a laundry" },
      with: "Send this information with it", why: "So we know where the problem is and can fix it.", rows: { page: "Page", last: "Last pressed", version: "Version", device: "Device", browser: "Browser", screen: "Screen", settings: "Settings", error: "Error on the page" },
      set: { night: "night", nomotion: "motion off", bigtext: "big text", slow: "slow internet", contrast: "high contrast" },
      note: "Please don't write your name or number. It goes to Binarion, and we delete it after 30 days.", privacy: "Privacy", reply: "Want an answer? Write to us from the ", send: "Send", wait: "Sending…", cancel: "Cancel", close: "Close",
      empty: { problem: "Write what happened, even in two words.", idea: "Write your suggestion, even in two words." }, fail: "It didn't arrive, and your words are still here. Try again, or write to us from the ", limit: "You sent 5 today, which is the limit. You can write to us from the ", support: "Support page",
      done: "It arrived, thank you", number: function (n) { return "Its number is " + n + ". To have it deleted before 30 days, send us the number from the "; } }
  };
  var CSS = ":host{all:initial}*{box-sizing:border-box}dialog{--p:#fff;--i:#07130C;--s:#45564C;--l:#EEF8F1;--r:#C3D1C8;--b:#07130C;--c:#fff;--g:#0B7A3B;--e:#B42318;width:min(480px,calc(100vw - 24px));max-height:calc(100vh - 24px);max-height:calc(100dvh - 24px);padding:0;border:3px solid #07130C;border-radius:12px;overflow:auto;overscroll-behavior:contain;background:var(--p);color:var(--i);font:400 17px/1.6 \"IBM Plex Sans Arabic\",\"Segoe UI\",Tahoma,system-ui,sans-serif;color-scheme:only light;overflow-wrap:break-word}" +
    "dialog.night{--p:#121814;--i:#EAF3ED;--s:#A3B5A9;--l:#1A231D;--r:#2A372F;--b:#22C55E;--c:#0A0A0A;--g:#4ADE80;--e:#FF9B8F;border-color:#2F4037;color-scheme:dark}dialog::backdrop{background:rgba(4,10,6,.62)}h2,p,dl,dd{margin:0}h2{font:400 28px/1.3 Lalezar,\"Segoe UI\",Tahoma,sans-serif}" +
    ".in{padding:14px 18px 18px;display:grid;gap:12px}.tabs{display:grid;grid-template-columns:1fr 1fr;background:#07130C;position:relative}.night .tabs{background:#050705}.tabs label{position:relative;display:grid;place-items:center;min-height:52px;cursor:pointer;font-weight:700;color:#fff}.tabs input{position:absolute;opacity:0;inset:0;width:100%;height:100%;margin:0;cursor:pointer}.tabs label.on{background:var(--p);color:var(--i)}" +
    ".tabs label:focus-within{outline:3px solid #FFE14A;outline-offset:-5px}.say{display:grid;gap:6px;font-weight:700}textarea{font:inherit;font-weight:400;width:100%;min-height:104px;padding:10px 12px;border:2px solid var(--i);border-radius:8px;background:var(--p);color:var(--i);resize:vertical}.night textarea{border-color:#66786C}textarea::placeholder{color:var(--s);opacity:1}" +
    ".with{background:var(--l);border-radius:8px;padding:10px 12px;font-size:15px}.with label{display:flex;gap:10px;align-items:center;min-height:34px;font-weight:700;cursor:pointer}.with input{width:22px;height:22px;flex:none;margin:0;accent-color:#128242}.with p{color:var(--s)}dl{display:grid;grid-template-columns:auto minmax(0,1fr);gap:2px 14px;margin-top:6px}dt{color:var(--s)}.off dl{display:none}" +
    ".note{font-size:15px;color:var(--s)}a{color:var(--g);text-underline-offset:3px}.err{color:var(--e);font-weight:700;font-size:16px}.err:empty{display:none}.go{display:flex;gap:10px;flex-wrap:wrap}button{font:inherit;font-weight:700;min-height:50px;padding:0 24px;border-radius:8px;border:2px solid var(--b);background:var(--b);color:var(--c);cursor:pointer;touch-action:manipulation}button.no{background:none;color:var(--i);border-color:var(--r)}.go .yes{flex:1}button[disabled]{opacity:.6;cursor:default}" +
    ":focus-visible{outline:3px solid var(--i);outline-offset:2px}dialog:focus{outline:none}.pop{animation:p .26s cubic-bezier(.22,1,.36,1)}@keyframes p{from{opacity:0;transform:translateY(14px)}}.done{text-align:center;padding:26px 20px 20px;justify-items:center}.ok{width:58px;height:58px}@media(max-width:600px){dialog{margin-top:12px}}@media(max-width:330px){.in{padding:12px}button{padding:0 14px}}@media(forced-colors:active){.tabs label.on{outline:3px solid Highlight;outline-offset:-5px}}";
  var kept = { kind: "problem", words: "", with: true };      // half a message stays if the window is closed by accident

  function model() {      // Chrome on Android hides the phone's name and version unless it is asked
    var u = navigator.userAgentData; if (!u || !u.getHighEntropyValues) return Promise.resolve({});
    return Promise.race([u.getHighEntropyValues(["model", "platformVersion"]).catch(function () { return {}; }), new Promise(function (f) { setTimeout(f, 400, {}); })]);
  }
  function facts(more) {
    var u = navigator.userAgent, v = function (re) { var m = re.exec(u); return m && m[1] || ""; }, out = {}, set = [], net = navigator.connection || {}, c = v(/ Version\/([\d.]+)/), i;
    var iPad = /iPad/.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1), ios = /iPhone|iPod/.test(u) || iPad, droid = /Android/.test(u), pv = String(more.platformVersion || "").split(".")[0];
    out.page = root.dataset.kind === "lost" ? "/404.html" : location.pathname; if (!/^\/[a-z0-9-]{0,40}(\.html)?$/.test(out.page)) delete out.page; if (/^[a-z0-9-]{1,20}$/.test(window.LASTTAP || "")) out.last = LASTTAP;
    out.version = "2.4"; out.lang = root.lang === "en" ? "en" : "ar";
    out.device = (iPad ? "iPad" : ios ? "iPhone" : droid ? ("Android " + (pv || v(/Android (\d+)/)) + " " + (more.model || v(/Android [^;)]+; ([^;)]+)/))).replace(/ Build\/.*| (K|Mobile|Tablet)$/, "") : /Windows/.test(u) ? "Windows" : /Macintosh/.test(u) ? "Mac" : /CrOS/.test(u) ? "ChromeOS" : /Linux/.test(u) ? "Linux" : "").trim().slice(0, 60);
    if (ios && !c && v(/ OS (\d+_\d+)/)) out.device += " iOS " + v(/ OS (\d+_\d+)/).replace("_", "."); if (!out.device) delete out.device;
    var NAMES = [["Instagram app", /Instagram ([\d.]+)/], ["Snapchat app", /Snapchat\/([\d.]+)/], ["TikTok app", /(?:musical_ly|BytedanceWebview|TikTok)[_\/ ]?([\d.]*)/i], ["Facebook app", /FBAV\/([\d.]+)/], ["X app", /Twitter(?: for iPhone|Android)?\/?([\d.]*)/], ["Google app", /GSA\/([\d.]+)/],
      ["Samsung Internet", /SamsungBrowser\/([\d.]+)/], ["Edge", /Edg(?:A|iOS)?\/([\d.]+)/], ["Opera", /(?:OPR|OPT|OPiOS)\/([\d.]+)/], ["Huawei Browser", /HuaweiBrowser\/([\d.]+)/], ["DuckDuckGo", /(?:DuckDuckGo|Ddg)\/([\d.]+)/], ["Firefox", /(?:Firefox|FxiOS)\/([\d.]+)/], ["Chrome", /CriOS\/([\d.]+)/], ["Browser inside an app", /; wv\).*Chrome\/([\d.]+)/], ["Chrome", /Chrome\/([\d.]+)/], ["Safari", / Version\/([\d.]+).*Safari/]];
    for (i = 0; i < NAMES.length; i++) if (NAMES[i][1].test(u)) { out.browser = (NAMES[i][0] + " " + v(NAMES[i][1]).split(".").slice(0, 2).join(".")).replace(/\.0$/, "").trim(); break; }
    if (!out.browser && ios) out.browser = "Browser inside an app";
    out.screen = innerWidth + "×" + innerHeight; if (!/^\d{2,5}×\d{2,5}$/.test(out.screen)) delete out.screen;
    if (root.getAttribute("data-scene") === "night") set.push("night"); if (window.STILL && STILL.matches) set.push("nomotion"); if (parseFloat(getComputedStyle(root).fontSize) > 17) set.push("bigtext");
    if (/2g|3g/.test(net.effectiveType) || net.saveData) set.push("slow"); if (matchMedia("(forced-colors: active), (prefers-contrast: more)").matches) set.push("contrast"); if (set.length) out.settings = set;
    if (window.OOPS && OOPS.length) out.error = OOPS.join(" | ").replace(/\s+/g, " ").slice(0, 200);
    return out;
  }

  window.TELL = function (from) {
    if (window.TELLING) return; window.TELLING = true;      // the page never updates itself while this is open
    model().then(function (more) {
      var en = root.lang === "en", t = T[en ? "en" : "ar"], about = facts(more), host = document.body.appendChild(document.createElement("div")), box = host.attachShadow({ mode: "open" }), sending = false;
      var el = function (tag, cls, text, into) { var n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; if (tag === "button") n.type = "button"; if (into) into.appendChild(n); return n; };
      var link = function (page, text, into) { var a = el("a", "", text, into); a.href = "/" + page + ".html?lang=" + (en ? "en" : "ar"); a.target = "_blank"; a.rel = "noopener"; if (page === "support") into.appendChild(document.createTextNode(".")); };
      el("style", "", CSS, box); var d = el("dialog", root.getAttribute("data-scene") === "night" ? "night" : "", "", box); d.lang = en ? "en" : "ar"; d.dir = en ? "ltr" : "rtl"; d.tabIndex = -1; d.setAttribute("aria-label", t.name); if (!(window.STILL && STILL.matches)) d.classList.add("pop");
      var shown = [["page", about.page], ["last", about.last], ["version", about.version], ["device", about.device], ["browser", about.browser], ["screen", about.screen], ["settings", about.settings && about.settings.map(function (s) { return t.set[s]; }).join(en ? ", " : "، ")], ["error", about.error]].filter(function (r) { return r[1]; });

      var tabs = el("div", "tabs", "", d), form = el("div", "in", "", d), radios = {}; tabs.setAttribute("role", "radiogroup"); tabs.setAttribute("aria-label", t.name);
      ["problem", "idea"].forEach(function (k) { var l = el("label", "", "", tabs), r = el("input", "", "", l); r.type = "radio"; r.name = "kind"; r.checked = kept.kind === k; el("span", "", t[k], l); r.onchange = function () { kept.kind = k; draw(); }; radios[k] = l; });
      var say = el("label", "say", "", form), ask = el("span", "", "", say), words = el("textarea", "", "", say); words.maxLength = 600; words.dir = "auto"; words.value = kept.words; words.oninput = function () { kept.words = words.value; err.textContent = ""; };
      var w = el("div", "with", "", form), l = el("label", "", "", w), tick = el("input", "", "", l); tick.type = "checkbox"; tick.checked = kept.with; el("span", "", t.with, l); el("p", "", t.why, w); var list = el("dl", "", "", w); shown.forEach(function (r) { el("dt", "", t.rows[r[0]], list); el("bdi", "", r[1], el("dd", "", "", list)); });
      tick.onchange = function () { kept.with = tick.checked; draw(); };
      var err = el("p", "err", "", form); err.setAttribute("role", "alert");
      var row = el("div", "go", "", form), go = el("button", "yes", t.send, row), no = el("button", "no", t.cancel, row);
      link("privacy", t.privacy, el("p", "note", t.note + " ", form)); link("support", t.support, el("p", "note", t.reply, form));

      function draw() { Object.keys(radios).forEach(function (k) { radios[k].className = kept.kind === k ? "on" : ""; }); ask.textContent = t.ask[kept.kind]; words.placeholder = t.like[kept.kind]; w.style.display = kept.kind === "problem" ? "" : "none"; w.className = kept.with ? "with" : "with off"; err.textContent = ""; }
      function busy(on) { sending = on; go.disabled = no.disabled = words.disabled = tick.disabled = on; tabs.style.pointerEvents = on ? "none" : ""; go.textContent = on ? t.wait : t.send; }
      function failed(code) { busy(false); err.textContent = code === 429 ? t.limit : t.fail; link("support", t.support, err); go.focus(); }
      go.onclick = function () {
        if (sending) return; if (!words.value.trim()) { err.textContent = t.empty[kept.kind]; words.focus(); return; }
        var stop = window.AbortController ? new AbortController() : null, late = setTimeout(function () { if (stop) stop.abort(); }, 15000), m = { kind: kept.kind, words: words.value.trim() }; if (kept.kind === "problem" && kept.with) m.about = about;
        err.textContent = ""; busy(true);
        fetch(TO, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(m), signal: stop ? stop.signal : undefined, credentials: "omit", referrerPolicy: "no-referrer" })
          .then(function (r) { return r.ok ? r.json() : Promise.reject(r.status); }).then(function (r) { clearTimeout(late); busy(false); done(r.number); }, function (code) { clearTimeout(late); failed(code); });
      };
      function done(n) {
        kept.words = ""; tabs.remove(); form.className = "in done"; form.innerHTML = '<svg class="ok" viewBox="0 0 58 58" aria-hidden="true"><circle cx="29" cy="29" r="27" fill="#22C55E"/><path d="M17 30l8 8 16-17" fill="none" stroke="#07130C" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
        el("h2", "", t.done, form).setAttribute("role", "status"); link("support", t.support, el("p", "note", t.number(n), form)); el("button", "", t.close, form).onclick = shut; d.focus();
      }
      function shut() { d.close(); gone(); }      // not left to the "close" event: it waits for the next drawn frame, and a hidden page draws none
      function gone() { if (!host.isConnected) return; host.remove(); window.TELLING = false; from.focus({ preventScroll: true }); }
      no.onclick = shut; d.addEventListener("cancel", function (e) { if (sending) e.preventDefault(); });
      d.addEventListener("click", function (e) { var r = d.getBoundingClientRect(); if (e.target === d && !sending && !kept.words.trim() && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) shut(); });      // beside the window, when nothing would be lost
      d.addEventListener("close", gone);
      draw(); d.showModal(); if (matchMedia("(hover: hover)").matches) words.focus(); else d.focus();
    });
  };
})();
