/* ============================================================
   YOU ARE AN IDIOT – harmloser Konsolen-Prank
   Einfach in die Browser-Konsole (F12) pasten und Enter drücken.
   Beenden: Esc, roter Button unten rechts oder Seite neu laden.
   Es sind nur Fenster-Attrappen auf der Seite, nichts wird installiert.
   ============================================================ */
(function () {
  if (window.__idiotPrank) { try { window.__idiotPrank.stop(); } catch (e) {} }

  var MAX = 20, wins = [], raf = null, running = false, ctx = null, bsodShown = false, lastTrail = 0;
  var oldTitle = document.title, timers = [];
  var rnd = function (a) { return a[Math.floor(Math.random() * a.length)]; };
  function h(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  var faces = ["😀", "🤪", "😜", "🤡", "😝", "🦆", "👾"];
  var idiotTexts = ["YOU ARE AN IDIOT!", "DU BIST EIN IDIOT!", "Glückwunsch! Du hast geklickt.", "Das war ein Fehler :)", "Dein IQ wurde gemessen: 🥔", "Dieses Fenster wurde dir präsentiert von deiner Neugier."];
  var quizzes = [
    ["Wie viel ist 1 + 1?", ["11", "Fenster", "Idiot"]],
    ["Welche Farbe hat der blaue Himmel?", ["Grün", "Ja", "Pizza"]],
    ["Bist du ein Idiot?", ["Ja", "Nein", "Vielleicht"]],
    ["Wie heißt die Hauptstadt von Hauptstadt?", ["Hauptstadt", "42", "Keine Ahnung"]]
  ];
  var closeJokes = ["Schließen? Süß.", "Nope.", "Für jedes geschlossene Fenster gibt's zwei neue!", "Hydra-Modus aktiv 🐍", "Netter Versuch."];

  /* ---------- Styles ---------- */
  var css =
    "#zz-root{position:fixed;inset:0;z-index:2147483000;pointer-events:none;font-family:system-ui,'Segoe UI',sans-serif}" +
    "#zz-root.shake{animation:zzshake .25s}" +
    "@keyframes zzshake{25%{transform:translate(-6px,4px)}50%{transform:translate(6px,-4px)}75%{transform:translate(-4px,-3px)}}" +
    "@keyframes zzhue{from{filter:hue-rotate(0)}to{filter:hue-rotate(360deg)}}" +
    "@keyframes zzjump{from{transform:translateY(-10px) rotate(-12deg)}to{transform:translateY(8px) rotate(12deg)}}" +
    "@keyframes zzfade{to{opacity:0;transform:translateY(-30px) scale(.4)}}" +
    "#zz-start{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);pointer-events:auto;padding:5px 12px;font:13px system-ui;border:2px outset #bbb;background:#d4d0c8;color:#000;cursor:pointer}" +
    ".zzw{position:fixed;left:0;top:0;width:240px;background:#ece9d8;border:2px solid #000;box-shadow:4px 4px 0 rgba(0,0,0,.35);color:#000;user-select:none;pointer-events:auto;box-sizing:border-box;animation:zzhue 4s linear infinite}" +
    ".zzw *{box-sizing:border-box;font-family:system-ui,'Segoe UI',sans-serif}" +
    ".zzbar{background:linear-gradient(90deg,#0a246a,#3a6ea5);color:#fff;font-size:13px;font-weight:bold;padding:3px 4px 3px 6px;display:flex;justify-content:space-between;align-items:center}" +
    ".zzx{background:#d4d0c8;color:#000;border:2px outset #fff;font:bold 12px monospace;width:22px;height:20px;line-height:14px;padding:0;cursor:pointer}" +
    ".zzbody{padding:10px;font-size:16px;font-weight:bold;text-align:center;color:#000}" +
    ".zzsmile{font-size:42px;display:inline-block;animation:zzjump .5s infinite alternate ease-in}" +
    ".zzbtns{margin-top:8px;display:flex;gap:6px;justify-content:center;flex-wrap:wrap}" +
    ".zzbtns button{border:2px outset #fff;background:#d4d0c8;color:#000;padding:3px 12px;font:13px system-ui;cursor:pointer}" +
    ".zzprog{height:16px;border:2px inset #888;background:#fff;margin-top:8px}" +
    ".zzprog i{display:block;height:100%;width:0;background:repeating-linear-gradient(90deg,#0a246a 0 10px,#fff 10px 12px)}" +
    ".zztrail{position:fixed;pointer-events:none;font-size:22px;animation:zzfade .7s forwards}" +
    "#zz-stop{position:fixed;right:12px;bottom:12px;pointer-events:auto;padding:10px 16px;background:#c00;color:#fff;border:2px solid #000;font:bold 14px system-ui;cursor:pointer;display:none}" +
    "#zz-count{position:fixed;left:12px;bottom:12px;font:bold 14px monospace;background:#000;color:#0f0;padding:6px 10px;display:none}" +
    "#zz-bsod{position:fixed;inset:0;background:#0000aa;color:#fff;font:18px monospace;display:none;padding:8vw;box-sizing:border-box;line-height:1.5;pointer-events:auto}" +
    "#zz-bsod b{background:#aaa;color:#0000aa;padding:2px 8px}";
  var style = h("style"); style.id = "zz-style"; style.textContent = css;
  document.head.appendChild(style);

  /* ---------- Grundgerüst ---------- */
  var root = h("div"); root.id = "zz-root";
  var startBtn = h("button", null, "IQ-Test"); startBtn.id = "zz-start";
  var stopBtn = h("button", null, "✖ Prank beenden (Esc)"); stopBtn.id = "zz-stop";
  var count = h("div"); count.id = "zz-count";
  var bsod = h("div"); bsod.id = "zz-bsod";
  var l1 = h("p"); l1.appendChild(h("b", null, "Windows"));
  bsod.appendChild(l1);
  ["Ein schwerwiegender Fehler ist aufgetreten: DEIN_IQ.EXE wurde nicht gefunden.",
   "*** STOP: 0xDEADIDIOT (zu viele Fenster, zu wenig Gehirn)",
   "Keine Sorge, das war nur ein Prank. Dein PC ist völlig okay. 😄",
   "Drücke Esc oder klick hier, um alles zu beenden."].forEach(function (t) { bsod.appendChild(h("p", null, t)); });
  root.appendChild(startBtn); root.appendChild(count); root.appendChild(stopBtn); root.appendChild(bsod);
  document.body.appendChild(root);

  /* ---------- Sound ---------- */
  function beep(freq, dur, type) {
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.type = type || "square"; o.frequency.value = freq; g.gain.value = 0.04;
      o.connect(g); g.connect(ctx.destination);
      o.start(); o.stop(ctx.currentTime + dur);
    } catch (e) {}
  }
  function shake() {
    root.classList.remove("shake"); void root.offsetWidth; root.classList.add("shake");
  }
  function updateCount() { count.textContent = "Idiot-Level: " + wins.length + "/" + MAX; }

  /* ---------- Fenster ---------- */
  function fillBody(body, kind, w) {
    if (kind === 0) {
      body.appendChild(h("div", "zzsmile", rnd(faces)));
      body.appendChild(h("div", null, rnd(idiotTexts)));
      var b = h("div", "zzbtns");
      b.appendChild(h("button", null, "OK")); b.appendChild(h("button", null, "Abbrechen"));
      body.appendChild(b);
    } else if (kind === 1) {
      body.appendChild(h("div", null, "🔍 Suche nach Intelligenz…"));
      var prog = h("div", "zzprog"), bar = h("i"); prog.appendChild(bar);
      var t = h("div", null, "0 %"); t.style.cssText = "font-weight:normal;font-size:13px;margin-top:4px";
      body.appendChild(prog); body.appendChild(t);
      var p = 0;
      w.timer = setInterval(function () {
        p = Math.min(99, p + Math.random() * 9);
        bar.style.width = p + "%";
        t.textContent = p >= 99 ? "99 % … hängt. Wie dein Gehirn." : Math.floor(p) + " %";
      }, 400);
    } else {
      var q = rnd(quizzes);
      body.appendChild(h("div", null, "🧠 " + q[0]));
      var bb = h("div", "zzbtns");
      q[1].forEach(function (a) { bb.appendChild(h("button", null, a)); });
      body.appendChild(bb);
    }
  }

  function spawn() {
    if (!running || wins.length >= MAX) return;
    var el = h("div", "zzw");
    var bar = h("div", "zzbar");
    bar.appendChild(h("span", null, "Warnung"));
    var x = h("button", "zzx", "✖"); bar.appendChild(x);
    var body = h("div", "zzbody");
    el.appendChild(bar); el.appendChild(body);
    root.appendChild(el);

    var w = {
      el: el,
      x: Math.random() * Math.max(10, innerWidth - 250),
      y: Math.random() * Math.max(10, innerHeight - 170),
      vx: (Math.random() < .5 ? -1 : 1) * (1.5 + Math.random() * 3),
      vy: (Math.random() < .5 ? -1 : 1) * (1.5 + Math.random() * 3),
      dodges: 0, timer: null
    };
    fillBody(body, Math.floor(Math.random() * 3), w);
    wins.push(w);
    beep(250 + wins.length * 40, 0.07);
    updateCount();

    x.addEventListener("mouseenter", function () {
      if (Math.random() < 0.35 && w.dodges < 3) {
        w.dodges++;
        x.style.transform = "translate(" + (Math.random() * 80 - 120) + "px," + (Math.random() * 60 + 10) + "px)";
      }
    });
    x.addEventListener("click", function (e) {
      e.stopPropagation();
      var gx = w.x, gy = w.y;
      closeWin(w);
      toast(gx, gy);
      spawn(); spawn();
      shake(); beep(120, 0.15, "sawtooth");
    });
    body.addEventListener("click", function (e) {
      if (e.target.tagName === "BUTTON") { spawn(); beep(600, 0.05); }
    });
    if (wins.length >= MAX && !bsodShown) timers.push(setTimeout(finale, 1200));
  }

  function closeWin(w) {
    clearInterval(w.timer);
    w.el.remove();
    wins = wins.filter(function (o) { return o !== w; });
    updateCount();
  }

  function toast(x, y) {
    var s = h("div", "zztrail", rnd(closeJokes));
    s.style.font = "bold 16px system-ui"; s.style.color = "#c00";
    s.style.left = Math.max(8, x) + "px"; s.style.top = y + "px";
    root.appendChild(s);
    setTimeout(function () { s.remove(); }, 800);
  }

  function finale() {
    if (!running || bsodShown) return;
    bsodShown = true;
    bsod.style.display = "block";
    document.title = "FATAL ERROR";
    [200, 160, 120, 80].forEach(function (f, i) { timers.push(setTimeout(function () { beep(f, 0.25, "sawtooth"); }, i * 250)); });
  }

  function loop() {
    wins.forEach(function (w) {
      var ww = w.el.offsetWidth, hh = w.el.offsetHeight;
      w.x += w.vx; w.y += w.vy;
      if (w.x < 0 || w.x > innerWidth - ww) { w.vx *= -1; w.x = Math.max(0, Math.min(w.x, innerWidth - ww)); }
      if (w.y < 0 || w.y > innerHeight - hh) { w.vy *= -1; w.y = Math.max(0, Math.min(w.y, innerHeight - hh)); }
      w.el.style.transform = "translate(" + w.x + "px," + w.y + "px)";
    });
    raf = requestAnimationFrame(loop);
  }

  function trail(e) {
    var now = Date.now();
    if (!running || now - lastTrail < 60) return;
    lastTrail = now;
    var s = h("div", "zztrail", rnd(["🤪", "💩", "🥔", "✨", "🦆"]));
    s.style.left = e.clientX + "px"; s.style.top = e.clientY + "px";
    root.appendChild(s);
    setTimeout(function () { s.remove(); }, 700);
  }

  /* ---------- Start / Stop ---------- */
  function start() {
    if (running) return;
    running = true; bsodShown = false;
    startBtn.style.display = "none";
    stopBtn.style.display = "block"; count.style.display = "block";
    document.title = "YOU ARE AN IDIOT!";
    spawn();
    var t = setInterval(function () {
      if (!running || wins.length >= 6) return clearInterval(t);
      spawn();
    }, 700);
    timers.push(t);
    loop();
  }

  function onKey(e) { if (e.key === "Escape") stop(); }

  function stop() {
    running = false;
    cancelAnimationFrame(raf);
    timers.forEach(function (t) { clearTimeout(t); clearInterval(t); });
    wins.forEach(function (w) { clearInterval(w.timer); });
    document.removeEventListener("keydown", onKey);
    document.removeEventListener("mousemove", trail);
    root.remove(); style.remove();
    document.title = oldTitle;
    delete window.__idiotPrank;
  }

  startBtn.addEventListener("click", start);
  stopBtn.addEventListener("click", stop);
  bsod.addEventListener("click", stop);
  document.addEventListener("keydown", onKey);
  document.addEventListener("mousemove", trail);
  window.__idiotPrank = { stop: stop };
})();
