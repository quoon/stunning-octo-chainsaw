/* ============================================================
   YOU ARE AN IDIOT — SELBSTREPLIKATION EDITION
   Kein Ausgang. Nur Esc. Jedes Fenster klont sich beim Schließen
   und beim Klicken selbst. Nichts wird installiert.
   ============================================================ */
(function () {
  if (window.__idiotPrank) { try { window.__idiotPrank.stop(); } catch (e) {} }

  var MAX = 40, wins = [], raf = null, running = false, ctx = null, finaleShown = false;
  var lastTrail = 0, score = 0, oldTitle = document.title, timers = [];
  var rnd = function (a) { return a[Math.floor(Math.random() * a.length)]; };
  var ri = function (a, b) { return a + Math.random() * (b - a); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(v, b)); };
  function h(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  var faces = ["😀", "🤪", "😜", "🤡", "😝", "👾", "🦆", "💩", "🥔", "🙃"];
  var idiotTexts = [
    "YOU ARE AN IDIOT!",
    "DU BIST EIN IDIOT!",
    "Herzlichen Glückwunsch: offiziell ein Idiot.",
    "Dein IQ wurde gemessen: 🥔 Ergebnis: Kartoffel.",
    "Du hast geklickt. Natürlich hast du.",
    "Diese Meldung hat keinen Sinn. Wie du.",
    "Fehler 0815: Bediener nicht gefunden.",
    "Du bist der Grund, warum Handbücher existieren.",
    "Sogar der Toaster ist intelligenter.",
    "Du liest das hier wirklich, oder?",
    "Systemanalyse: 0 % Verstand, 100 % Neugier.",
    "Mach weiter. Es wird nicht besser.",
    "Diese Fenster sind wichtiger als du.",
    "Deine Maus hat Angst vor dir.",
    "Du bist nicht dumm. Nur… speziell.",
    "Der Rechner will gekuschelt werden. Oder neu gestartet.",
    "Deine Entscheidungen werden protokolliert. Und ausgelacht.",
    "Ich bin unsterblich. Du nicht."
  ];
  var subTexts = [
    "Bitte bestätigen Sie, dass Sie nichts verstanden haben.",
    "Diese Aktion kann nicht rückgängig gemacht werden. Egal.",
    "Fortfahren ist freiwillig, aber sinnlos.",
    "Empfohlen: einfach weiterklicken.",
    "Schließen erzeugt Kopien. Viel Spaß."
  ];
  var closeJokes = [
    "Schließen? Süß.", "Falsch. Nochmal.", "Kopie erstellt.", "Aus 1 mach 3.",
    "Ich vermehre mich 🐍", "Netter Versuch, Idiot.", "Unsterblich, du Idiot.",
    "Du bist erstaunlich langsam.", "Aufgeben ist auch eine Strategie.",
    "Bist du sicher? Egal, zu spät.", "Klick protokolliert. Ausgelacht.",
    "Fenster zu. Selbstwert zu.", "Warum überhaupt probieren?",
    "Dein PC hat gerade geseufzt.", "Sehr beeindruckend. Nein.",
    "Esc ist dein einziger Freund."
  ];
  var titles = ["Warnung", "FEHLER", "KRITISCH", "Hinweis", "System", "Update", "Sicherheit", "Problem", "Achtung"];
  var quizzes = [
    ["Wie viel ist 1 + 1?", ["11", "Fenster", "Idiot", "Ja"]],
    ["Bist du ein Idiot?", ["Ja", "Nein", "Vielleicht", "Ich lese nicht"]],
    ["Was ist 2 + 2 × 2?", ["8", "6", "Kartoffel", "Egal"]],
    ["Hauptstadt von Hauptstadt?", ["Hauptstadt", "42", "Idiot", "Nein"]],
    ["Hast du gerade das Spiel verloren?", ["Ja", "Nein", "Was?"]],
    ["Wie viele Fenster sind zu viel?", ["6", "20", "Egal, du schließt sie eh nicht"]],
    ["Warum bist du hier?", ["Neugier", "Langeweile", "Fehler"]],
    ["Hast du schon aufgegeben?", ["Ja", "Nein", "Ich klicke nur"]]
  ];
  var terminal = [
    "C:\\> ping dein_gehirn",
    "Ziel nicht erreichbar.",
    "C:\\> del C:\\Windows\\System32 /q",
    "Lösche System32 … (Spaß)",
    "C:\\> sfc /scannow",
    "4711 Fehler gefunden.",
    "C:\\> chkdsk /f",
    "C: voller schlechter Entscheidungen.",
    "C:\\> taskkill /im verstand.exe",
    "Prozess 'verstand.exe' nicht gefunden.",
    "C:\\> shutdown /s /t 60",
    "Wird heruntergefahren. Vielleicht.",
    "C:\\> format C:",
    "Bitte warten Sie. Oder auch nicht."
  ];
  var threats = [
    "Trojaner: Neugier.exe",
    "Adware: klick_zuviel.dll",
    "Wurm: fenster_hydra.sys",
    "Rootkit: bediener.bin",
    "Bedrohung: akute Idiotie",
    "Malware: immer_ok_klicken.vbs"
  ];

  /* ---------- Styles ---------- */
  var css =
    "#zz-root{position:fixed;inset:0;z-index:2147483000;pointer-events:none;font-family:system-ui,'Segoe UI',sans-serif;overflow:hidden;animation:zzhue 7s linear infinite}" +
    "@keyframes zzhue{to{filter:hue-rotate(360deg)}}" +
    "@keyframes zzshake{10%{transform:translate(-9px,6px) rotate(-.4deg)}30%{transform:translate(10px,-7px) rotate(.4deg)}55%{transform:translate(-7px,-5px)}80%{transform:translate(6px,7px)}100%{transform:none}}" +
    "@keyframes zzjump{from{transform:translateY(-12px) rotate(-15deg)}to{transform:translateY(10px) rotate(15deg)}}" +
    "@keyframes zzfade{to{opacity:0;transform:translateY(-40px) scale(.3) rotate(25deg)}}" +
    "@keyframes zzpulse{0%,100%{opacity:.4}50%{opacity:1}}" +
    "@keyframes zzflash{0%,100%{opacity:.04}50%{opacity:.2}}" +
    "@keyframes zzvig{0%,100%{box-shadow:inset 0 0 70px 10px rgba(255,0,0,.18)}50%{box-shadow:inset 0 0 220px 50px rgba(255,0,0,.55)}}" +
    "@keyframes zzbtn{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}" +
    "@keyframes zzpop{from{transform:scale(.4);opacity:0}to{transform:scale(1);opacity:1}}" +
    "#zz-stage{position:fixed;inset:0;pointer-events:none}" +
    "#zz-stage.shake{animation:zzshake .22s}" +
    "#zz-alert{position:fixed;left:0;right:0;top:0;z-index:4;background:#b00;color:#fff;font:bold 14px/1 system-ui;letter-spacing:.2em;text-align:center;padding:9px 0;border-bottom:3px solid #000;animation:zzpulse .8s infinite}" +
    "#zz-flash{position:fixed;inset:0;z-index:3;background:#f00;animation:zzflash .3s infinite}" +
    "#zz-vig{position:fixed;inset:0;z-index:3;animation:zzvig 1.4s infinite}" +
    "#zz-scan{position:fixed;inset:0;z-index:3;background:repeating-linear-gradient(0deg,rgba(0,0,0,.16) 0 1px,transparent 1px 3px);opacity:.5}" +
    "#zz-start{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:6;pointer-events:auto;padding:12px 22px;font:bold 16px system-ui;border:3px outset #bbb;background:#d4d0c8;color:#000;cursor:pointer;animation:zzbtn 1s infinite}" +
    "#zz-count{position:fixed;left:12px;bottom:14px;z-index:6;font:bold 14px monospace;background:#000;color:#0f0;padding:7px 11px;border:2px solid #0f0;display:none}" +
    ".zzw{position:fixed;left:0;top:0;width:250px;background:#ece9d8;border:2px solid #000;box-shadow:5px 5px 0 rgba(0,0,0,.45);color:#000;user-select:none;pointer-events:auto;box-sizing:border-box;animation:zzpop .12s}" +
    ".zzw.zzdanger{border-color:#c00;box-shadow:5px 5px 0 rgba(200,0,0,.5)}" +
    ".zzw *{box-sizing:border-box;font-family:system-ui,'Segoe UI',sans-serif}" +
    ".zzbar{background:linear-gradient(90deg,#0a246a,#3a6ea5);color:#fff;font-size:13px;font-weight:bold;padding:3px 4px 3px 6px;display:flex;justify-content:space-between;align-items:center}" +
    ".zzdanger .zzbar{background:linear-gradient(90deg,#600,#c00)}" +
    ".zzx{background:#d4d0c8;color:#000;border:2px outset #fff;font:bold 12px monospace;width:22px;height:20px;line-height:14px;padding:0;cursor:pointer;transition:transform .12s}" +
    ".zzbody{padding:10px;font-size:16px;font-weight:bold;text-align:center;color:#000}" +
    ".zzsmile{font-size:44px;display:inline-block;animation:zzjump .45s infinite alternate ease-in}" +
    ".zzsub{font-size:11px;font-weight:normal;color:#333;margin-top:4px}" +
    ".zzbtns{margin-top:8px;display:flex;gap:6px;justify-content:center;flex-wrap:wrap}" +
    ".zzbtns button{border:2px outset #fff;background:#d4d0c8;color:#000;padding:3px 11px;font:12px system-ui;cursor:pointer}" +
    ".zzprog{height:16px;border:2px inset #888;background:#fff;margin-top:8px}" +
    ".zzprog i{display:block;height:100%;width:0;background:repeating-linear-gradient(90deg,#0a246a 0 10px,#fff 10px 12px)}" +
    ".zzpct{font-weight:normal;font-size:11px;margin-top:4px;color:#444}" +
    ".zzbig{font:bold 38px monospace;margin:6px 0}" +
    ".zzterm{text-align:left;font:12px monospace;background:#000;color:#0f0;min-height:74px;white-space:pre-wrap;word-break:break-word}" +
    ".zzlist{text-align:left;font:11px monospace;margin-top:6px;color:#900}" +
    ".zzthreat{margin:2px 0}" +
    ".zztrail{position:fixed;z-index:5;pointer-events:none;animation:zzfade .7s forwards;font-size:22px}" +
    "#zz-bsod{position:fixed;inset:0;z-index:9;background:#0000aa;color:#fff;font:18px monospace;display:none;padding:7vw;box-sizing:border-box;line-height:1.5;pointer-events:auto;cursor:pointer}" +
    "#zz-bsod b{background:#ccc;color:#0000aa;padding:2px 10px;font-size:22px}" +
    "#zz-cd{font-weight:bold;background:#fff;color:#0000aa;display:inline-block;padding:3px 10px;margin-top:10px}" +
    "#zz-bsod .zzhint{font-size:14px;opacity:.8;margin-top:18px}";
  var style = h("style"); style.id = "zz-style"; style.textContent = css;
  document.head.appendChild(style);

  /* ---------- Gerüst ---------- */
  var root = h("div"); root.id = "zz-root";
  var alertBar = h("div", null, "⚠ SYSTEM GEFÄHRDET · JEDES FENSTER KLONT SICH · BEENDEN NUR MIT ESC ⚠"); alertBar.id = "zz-alert";
  var flash = h("div"); flash.id = "zz-flash";
  var vig = h("div"); vig.id = "zz-vig";
  var scan = h("div"); scan.id = "zz-scan";
  var stage = h("div"); stage.id = "zz-stage";
  var startBtn = h("button", null, "⚠ IQ-TEST STARTEN (kein Ausgang)"); startBtn.id = "zz-start";
  var count = h("div"); count.id = "zz-count";
  var bsod = h("div"); bsod.id = "zz-bsod";

  var b1 = h("p"); b1.appendChild(h("b", null, ":( "));
  bsod.appendChild(b1);
  ["Ein schwerwiegender Fehler ist aufgetreten: DEIN_IQ.EXE wurde nicht gefunden.",
   "*** STOP: 0xDEADIDIOT (ZU_VIELE_FENSTER, ZU_WENIG_GEHIRN)",
   "*** Weitere Informationen: keine. Es gibt keine. Es gab nie welche.",
   "Datenträger wird formatiert … 99 % (seit 4 Stunden)",
   "Dein PC ist völlig in Ordnung. Wahrscheinlich."].forEach(function (t) { bsod.appendChild(h("p", null, t)); });
  var cdEl = h("div", null, "Neustart in 10 …"); cdEl.id = "zz-cd";
  bsod.appendChild(cdEl);
  bsod.appendChild(h("p", "zzhint", "Hier klicken oder Esc drücken, um dein Leben zurückzubekommen."));

  root.appendChild(alertBar); root.appendChild(flash); root.appendChild(vig); root.appendChild(scan);
  root.appendChild(stage); root.appendChild(startBtn); root.appendChild(count);
  root.appendChild(bsod);
  document.body.appendChild(root);

  /* ---------- Sound ---------- */
  function beep(freq, dur, type, vol) {
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.type = type || "square"; o.frequency.value = freq;
      g.gain.value = vol == null ? 0.045 : vol;
      o.connect(g); g.connect(ctx.destination);
      o.start(); o.stop(ctx.currentTime + dur);
    } catch (e) {}
  }
  function alarm() { beep(920, 0.05, "square", 0.035); setTimeout(function () { beep(680, 0.09, "square", 0.035); }, 85); }
  function thud() { beep(65, 0.28, "sawtooth", 0.08); }
  function shake() { stage.classList.remove("shake"); void stage.offsetWidth; stage.classList.add("shake"); }
  function updateCount() {
    count.textContent = "Fenster: " + wins.length + "/" + MAX + " · Idiotie: " + score + " · Esc = Ende";
  }

  /* ---------- Fensterinhalt ---------- */
  function fillBody(body, kind, w) {
    if (kind === 0) {
      body.appendChild(h("div", "zzsmile", rnd(faces)));
      body.appendChild(h("div", null, rnd(idiotTexts)));
      body.appendChild(h("div", "zzsub", rnd(subTexts)));
      var b = h("div", "zzbtns");
      var ok = h("button", null, "OK");
      var no = h("button", null, "Abbrechen");
      b.appendChild(ok); b.appendChild(no);
      body.appendChild(b);
      ok.addEventListener("click", function () { clone(w, 2); alarm(); });
      no.addEventListener("click", function () { clone(w, 3); thud(); });
    } else if (kind === 1) {
      body.appendChild(h("div", null, "🔍 Suche nach Intelligenz…"));
      var prog = h("div", "zzprog"), bar = h("i"); prog.appendChild(bar);
      var t = h("div", "zzpct", "0 %");
      body.appendChild(prog); body.appendChild(t);
      var p = 0;
      w.timer = setInterval(function () {
        p = Math.min(99, p + Math.random() * 8);
        bar.style.width = p + "%";
        t.textContent = p >= 99 ? "99 % … hängt. Wie dein Gehirn." : Math.floor(p) + " %";
      }, 320);
    } else if (kind === 2) {
      var q = rnd(quizzes);
      body.appendChild(h("div", null, "🧠 " + q[0]));
      var bb = h("div", "zzbtns");
      q[1].forEach(function (a) {
        var btn = h("button", null, a);
        btn.addEventListener("click", function () { clone(w, Math.random() < .5 ? 1 : 2); beep(620, 0.05, "square", 0.03); });
        bb.appendChild(btn);
      });
      body.appendChild(bb);
    } else if (kind === 3) {
      body.className = "zzbody zzterm";
      var pre = h("div");
      body.appendChild(pre);
      var li = 0, ci = 0;
      w.timer = setInterval(function () {
        var l = terminal[li % terminal.length];
        ci++;
        pre.textContent = l.slice(0, ci) + "█";
        if (ci >= l.length) { ci = 0; li++; }
      }, 52);
    } else if (kind === 4) {
      body.appendChild(h("div", null, "🦠 Virenscan läuft…"));
      body.appendChild(h("div", "zzsub", "4711 Dateien geprüft, alle verdächtig"));
      var list = h("div", "zzlist");
      body.appendChild(list);
      var i = 0;
      w.timer = setInterval(function () {
        if (i >= 4) { clearInterval(w.timer); return; }
        list.appendChild(h("div", "zzthreat", "⚠ " + threats[i++ % threats.length]));
        beep(1350, 0.03, "square", 0.025);
      }, 850);
    } else if (kind === 5) {
      body.appendChild(h("div", null, "🗑️ Lösche System32 …"));
      var pr = h("div", "zzprog"), ba = h("i"); pr.appendChild(ba);
      var tt = h("div", "zzpct", "100 % – gleich fertig");
      body.appendChild(pr); body.appendChild(tt);
      var pp = 100;
      w.timer = setInterval(function () {
        pp -= Math.random() * 8;
        if (pp <= 0) pp = 87;
        ba.style.width = Math.max(0, pp) + "%";
        tt.textContent = Math.floor(pp) + " % – gleich fertig";
      }, 250);
    } else {
      body.appendChild(h("div", null, "🔄 Windows Update 0 von 4711"));
      var big = h("div", "zzbig", "10");
      body.appendChild(big);
      body.appendChild(h("div", "zzpct", "Wird neu gestartet … bitte warten. Oder nicht."));
      var n = 10;
      w.timer = setInterval(function () {
        n--;
        if (n <= 0) { n = 10; big.textContent = "Fehlgeschlagen"; setTimeout(function () { big.textContent = "10"; }, 700); }
        else big.textContent = n;
      }, 650);
    }
  }

  /* ---------- Selbstreplikation ---------- */
  function clone(parent, times) {
    if (!parent || !parent.kind == null) return;
    for (var i = 0; i < times; i++) {
      spawn(parent.kind, parent.x, parent.y);
    }
    score += 15 * times; updateCount();
  }

  /* ---------- Spawn ---------- */
  function spawn(kind, ox, oy) {
    if (!running || wins.length >= MAX) return;
    var el = h("div", "zzw");
    var bar = h("div", "zzbar");
    bar.appendChild(h("span", null, rnd(titles)));
    var x = h("button", "zzx", "✖"); bar.appendChild(x);
    var body = h("div", "zzbody");
    el.appendChild(bar); el.appendChild(body);
    stage.appendChild(el);

    var w = {
      el: el,
      kind: kind == null ? Math.floor(Math.random() * 7) : kind,
      x: ri(0, Math.max(10, innerWidth - 260)),
      y: ri(40, Math.max(60, innerHeight - 190)),
      vx: (Math.random() < .5 ? -1 : 1) * ri(2, 6.5),
      vy: (Math.random() < .5 ? -1 : 1) * ri(2, 6.5),
      rot: ri(-3, 3),
      dodges: 0, timer: null
    };
    if (ox != null) {
      w.x = clamp(ox + ri(-130, 130), 0, Math.max(10, innerWidth - 260));
      w.y = clamp(oy + ri(-100, 100), 40, Math.max(60, innerHeight - 190));
    }
    if (wins.length > MAX * 0.5) el.classList.add("zzdanger");
    fillBody(body, w.kind, w);
    wins.push(w);
    score += Math.floor(ri(7, 60));
    beep(230 + wins.length * 22, 0.06, "square", 0.035);
    updateCount();

    x.addEventListener("mouseenter", function () {
      if (Math.random() < 0.65 && w.dodges < 6) {
        w.dodges++;
        x.style.transform = "translate(" + ri(-150, 70) + "px," + ri(15, 90) + "px)";
      }
    });
    x.addEventListener("click", function (e) {
      e.stopPropagation();
      var gx = w.x, gy = w.y, k = w.kind;
      closeWin(w);
      toast(gx, gy);
      spawn(k, gx, gy);
      spawn(k, gx, gy);
      if (Math.random() < .5) spawn(k, gx, gy);
      shake(); thud();
      score += 40; updateCount();
    });

    if (wins.length >= MAX && !finaleShown) timers.push(setTimeout(finale, 900));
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
    s.style.left = Math.max(8, Math.min(x, innerWidth - 200)) + "px";
    s.style.top = Math.max(40, y) + "px";
    stage.appendChild(s);
    setTimeout(function () { s.remove(); }, 800);
  }

  /* ---------- Finale ---------- */
  function finale() {
    if (!running || finaleShown) return;
    finaleShown = true;
    wins.slice().forEach(function (w) { clearInterval(w.timer); w.el.remove(); });
    wins = []; updateCount();
    bsod.style.display = "block";
    document.title = "FATAL ERROR — SYSTEM ZERSTÖRT";
    var cd = 10;
    var tick = setInterval(function () {
      cd--;
      cdEl.textContent = cd > 0 ? "Neustart in " + cd + " …" : "Neustart fehlgeschlagen. Wie erwartet.";
      if (cd > 0) beep(190 + cd * 35, 0.08, "sawtooth", 0.055);
      else clearInterval(tick);
    }, 900);
    timers.push(tick);
    [220, 180, 150, 110, 80, 60].forEach(function (f, i) {
      timers.push(setTimeout(function () { beep(f, 0.3, "sawtooth", 0.07); }, i * 300));
    });
  }

  /* ---------- Loop ---------- */
  function loop() {
    wins.forEach(function (w) {
      var ww = w.el.offsetWidth, hh = w.el.offsetHeight;
      w.x += w.vx; w.y += w.vy;
      if (w.x < 0 || w.x > innerWidth - ww) { w.vx *= -1; w.x = Math.max(0, Math.min(w.x, innerWidth - ww)); }
      if (w.y < 30 || w.y > innerHeight - hh) { w.vy *= -1; w.y = Math.max(30, Math.min(w.y, innerHeight - hh)); }
      w.el.style.transform = "translate(" + w.x + "px," + w.y + "px) rotate(" + w.rot + "deg)";
    });
    raf = requestAnimationFrame(loop);
  }

  function trail(e) {
    var now = Date.now();
    if (!running || now - lastTrail < 45) return;
    lastTrail = now;
    var s = h("div", "zztrail", rnd(["🤪", "💩", "🥔", "✨", "🦆", "⚠️", "🧠", "IDIOT", "NEIN"]));
    if (s.textContent === "IDIOT" || s.textContent === "NEIN") s.style.font = "bold 13px system-ui";
    s.style.left = e.clientX + "px"; s.style.top = e.clientY + "px";
    stage.appendChild(s);
    setTimeout(function () { s.remove(); }, 720);
  }

  /* ---------- Start / Stop ---------- */
  function start() {
    if (running) return;
    running = true; finaleShown = false;
    startBtn.style.display = "none";
    count.style.display = "block";
    document.title = "YOU ARE AN IDIOT!";
    spawn(); spawn(); spawn();
    alarm(); shake();
    var fast = setInterval(function () {
      if (!running || wins.length >= 8) return clearInterval(fast);
      spawn();
    }, 550);
    timers.push(fast);
    var slow = setInterval(function () {
      if (!running) return clearInterval(slow);
      if (wins.length < MAX) { spawn(); if (Math.random() < .5) spawn(); }
    }, 1800);
    timers.push(slow);
    var noise = setInterval(function () {
      if (!running) return clearInterval(noise);
      if (Math.random() < .35) beep(ri(400, 1600), 0.04, "square", 0.02);
      if (Math.random() < .12) shake();
    }, 900);
    timers.push(noise);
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
  bsod.addEventListener("click", stop);
  document.addEventListener("keydown", onKey);
  document.addEventListener("mousemove", trail);
  window.__idiotPrank = { stop: stop };
})();
