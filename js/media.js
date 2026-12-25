/* ============================================================
   Christmas With Elinam ❤️ — media.js
   Ambient snowfall canvas, heart bursts, toasts, and the
   background-music controller (graceful when no file is added).
   ============================================================ */
(function () {
  "use strict";

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ==========================================================
     MAWULI — YOUR WHATSAPP NUMBER GOES HERE 📱
     Put your number in international format: country code +
     number, digits only (no +, no spaces).
     Example Ghana: "233241234567"
     Leave it empty ("") and WhatsApp simply asks Elinam to
     pick your contact — still works, one extra tap for her.
     ========================================================== */
  window.XMAS_CONFIG = {
    whatsappNumber: "",
    // "Our music" — Elinam & Mawuli's song. Mawuli uploads it in chat;
    // it lands here as assets/music/christmas.mp3.
    ourMusic: "assets/music/christmas.mp3",
    // Per-page gentle tracks (direct URLs — play automatically per screen
    // once music is on; replace any URL with Mawuli's own link/file).
    // Free music via Bensound.com (credit in the finale). Fallback chain
    // in the music controller keeps music playing if a link ever dies.
    pageMusic: {
      welcome:   "https://www.bensound.com/bensound-music/bensound-tenderness.mp3",
      intro:     "https://www.bensound.com/bensound-music/bensound-tenderness.mp3",
      love:      "https://www.bensound.com/bensound-music/bensound-cute.mp3",
      verify:    "https://www.bensound.com/bensound-music/bensound-pianomoment.mp3",
      truthdare: "https://www.bensound.com/bensound-music/bensound-ukulele.mp3",
      games:     "https://www.bensound.com/bensound-music/bensound-cute.mp3",
      contract:  "https://www.bensound.com/bensound-music/bensound-tenderness.mp3",
      gift:      "https://www.bensound.com/bensound-music/bensound-tenderness.mp3",
      final:     "https://www.bensound.com/bensound-music/bensound-romantic.mp3"
    },
    fallbackMusic: "https://www.bensound.com/bensound-music/bensound-tenderness.mp3",
    lastResortMusic: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3"
  };

  /* ==========================================================
     ACTIVITY LOG — everything Elinam does is saved on this
     device (localStorage), then exported as a CODED report
     inside her WhatsApp message to Mawuli. The code is a
     simple reversible scramble (ROT13 of Base64 JSON) so a
     casual reader can't understand it — only Mawuli, who
     has the decoder (window.XmasLog.decodeReport), can.
     ========================================================== */
  var LOG_KEY = "elina-activity-log-v1";

  function readLog() {
    try {
      var raw = localStorage.getItem(LOG_KEY);
      var parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) { return []; }
  }

  function rot13(str) {
    return String(str).replace(/[A-Za-z]/g, function (c) {
      var base = c <= "Z" ? 65 : 97;
      return String.fromCharCode(((c.charCodeAt(0) - base + 13) % 26) + base);
    });
  }

  var ActivityLog = {
    log: function (kind, label, detail) {
      var events = readLog();
      events.push({
        kind: kind,
        label: label,
        detail: detail ? String(detail).slice(0, 400) : "",
        at: new Date().toISOString()
      });
      try { localStorage.setItem(LOG_KEY, JSON.stringify(events)); } catch (e) { /* private mode */ }
      return events;
    },
    all: function () { return readLog(); },
    clear: function () {
      try { localStorage.removeItem(LOG_KEY); } catch (e) { /* ignore */ }
    },
    encodeReport: function (payload) {
      var json = JSON.stringify(payload);
      var b64 = btoa(unescape(encodeURIComponent(json)));
      var coded = rot13(b64);
      var chunks = coded.match(/.{1,48}/g) || [coded];
      return "XMAX1:" + chunks.join("\n");
    },
    decodeReport: function (code) {
      try {
        var clean = String(code).replace(/^XMAX1:/, "").replace(/\s+/g, "");
        var json = decodeURIComponent(escape(atob(rot13(clean))));
        return JSON.parse(json);
      } catch (e) { return null; }
    },
    buildWhatsAppText: function (message) {
      var payload = {
        app: "Christmas With Elinam",
        from: "Elinam",
        sentAt: new Date().toISOString(),
        message: message,
        activities: readLog()
      };
      return "💌 A Christmas message for Mawuli ❤️\n\n" +
        message + "\n\n" +
        "🔐 Coded activity report (for Mawuli's eyes only):\n" +
        ActivityLog.encodeReport(payload) + "\n\n" +
        "Sent with love from Christmas With Elinam 🎄";
    },
    pulse: function () {
      var btn = document.getElementById("msgOpenBtn");
      if (!btn || reducedMotion) return;
      btn.classList.remove("is-pulsing");
      void btn.offsetWidth;
      btn.classList.add("is-pulsing");
      setTimeout(function () { btn.classList.remove("is-pulsing"); }, 3200);
    }
  };
  window.XmasLog = ActivityLog;

  /* ---------------- Playful UI sounds (WebAudio, no files) ---------------- */
  var audioCtx = null;
  function getAudioCtx() {
    try {
      if (!audioCtx) {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        audioCtx = new AC();
      }
      if (audioCtx.state === "suspended") audioCtx.resume();
      return audioCtx;
    } catch (e) { return null; }
  }
  function tone(freq, dur, type, vol, delay, slideTo) {
    var ctx = getAudioCtx();
    if (!ctx) return;
    var t = ctx.currentTime + (delay || 0);
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.type = type || "sine";
    osc.frequency.setValueAtTime(freq, t);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t + dur);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(vol || 0.15, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + dur + 0.05);
  }
  function playErrorSound() {
    // Classic "wrong answer" buzz for the NO button.
    tone(165, 0.18, "square", 0.12, 0, 95);
    tone(165, 0.24, "square", 0.12, 0.2, 80);
  }
  function playSuccessSound() {
    tone(659, 0.16, "sine", 0.16, 0);
    tone(880, 0.2, "sine", 0.16, 0.13);
    tone(1318, 0.32, "sine", 0.11, 0.29);
  }

  /* ---------------- UI click sound for every button ----------------
     Primary: bundled assets/audio/click.wav — Kenney's CC0 "click2"
     (see assets/audio/KENNEY-CC0-LICENSE.txt), reliable & instant.
     Fallback: a synthesized WebAudio tick if the file can't play.
     The love question keeps its dedicated sounds (buzz / chime),
     so the generic click is skipped for YES/NO. */
  var clickAudio = null;
  var clickFileFailed = false;
  function playClickWebAudio() {
    var ctx = getAudioCtx();
    if (!ctx) return;
    try {
      var t = ctx.currentTime;
      var osc = ctx.createOscillator();
      var g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(1950, t);
      g.gain.setValueAtTime(0.12, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
      osc.connect(g); g.connect(ctx.destination);
      osc.start(t); osc.stop(t + 0.09);
      var len = Math.max(1, Math.floor(ctx.sampleRate * 0.03));
      var buffer = ctx.createBuffer(1, len, ctx.sampleRate);
      var data = buffer.getChannelData(0);
      for (var i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
      var src = ctx.createBufferSource();
      src.buffer = buffer;
      var bp = ctx.createBiquadFilter();
      bp.type = "bandpass"; bp.frequency.value = 3200; bp.Q.value = 0.8;
      var ng = ctx.createGain();
      ng.gain.setValueAtTime(0.1, t);
      ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.04);
      src.connect(bp); bp.connect(ng); ng.connect(ctx.destination);
      src.start(t);
    } catch (e) { /* silent fallback failure is fine */ }
  }
  function playClickSound() {
    if (!clickFileFailed) {
      try {
        if (!clickAudio) {
          clickAudio = new Audio("assets/audio/click.wav");
          clickAudio.preload = "auto";
          clickAudio.volume = 0.9;
          clickAudio.addEventListener("error", function () { clickFileFailed = true; }, true);
        }
        clickAudio.currentTime = 0;
        var p = clickAudio.play();
        if (p && p.catch) {
          p.catch(function () { clickFileFailed = true; playClickWebAudio(); });
          return;
        }
        return;
      } catch (e) { clickFileFailed = true; }
    }
    playClickWebAudio();
  }
  function initClickSounds() {
    document.addEventListener("click", function (e) {
      var t = e.target.closest ? e.target.closest("button, .gift-box, a[href]") : null;
      if (!t) return;
      if (t.closest("#noBtn, #yesBtn")) return; // these have dedicated sounds
      playClickSound();
    });
  }

  /* ---------------- Toast ---------------- */
  var toastTimer = null;
  function toast(message, ms) {
    var el = document.getElementById("toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, ms || 3200);
  }

  /* ---------------- Snowfall ---------------- */
  function initSnow() {
    var canvas = document.getElementById("snowCanvas");
    if (!canvas || reducedMotion) return; // calm experience when requested
    var ctx = canvas.getContext("2d");
    var flakes = [];
    var W, H;

    function resize() {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    }
    function makeFlake(anywhere) {
      return {
        x: Math.random() * W,
        y: anywhere ? Math.random() * H : -10,
        r: 1 + Math.random() * 2.6,
        speed: 0.35 + Math.random() * 1.1,
        drift: Math.random() * Math.PI * 2,
        driftSpeed: 0.008 + Math.random() * 0.02,
        alpha: 0.35 + Math.random() * 0.6
      };
    }
    function seed() {
      flakes = [];
      var count = Math.min(150, Math.floor((W * H) / 14000));
      for (var i = 0; i < count; i++) flakes.push(makeFlake(true));
    }

    var running = true;
    function tick() {
      if (running) {
        ctx.clearRect(0, 0, W, H);
        flakes.forEach(function (f, i) {
          f.drift += f.driftSpeed;
          f.y += f.speed;
          f.x += Math.sin(f.drift) * 0.6;
          if (f.y > H + 10) flakes[i] = makeFlake(false);
          if (f.x > W + 10) f.x = -10;
          if (f.x < -10) f.x = W + 10;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(255,255,255," + f.alpha + ")";
          ctx.fill();
        });
      }
      requestAnimationFrame(tick);
    }

    // Pause when the tab is hidden — saves battery on phones.
    document.addEventListener("visibilitychange", function () {
      running = !document.hidden;
      if (running) ctx.clearRect(0, 0, W, H);
    });

    resize();
    seed();
    tick();
    window.addEventListener("resize", function () { resize(); seed(); });
  }

  /* ---------------- Heart bursts ---------------- */
  function burstHearts(x, y, count) {
    if (reducedMotion) return;
    var layer = document.getElementById("fxLayer");
    if (!layer) return;
    var glyphs = ["❤️", "💖", "💛", "✨", "💕"];
    for (var i = 0; i < (count || 18); i++) {
      var s = document.createElement("span");
      s.className = "burst-heart";
      s.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
      s.style.left = x + "px";
      s.style.top = y + "px";
      s.style.fontSize = 16 + Math.random() * 22 + "px";
      layer.appendChild(s);
      var angle = Math.random() * Math.PI * 2;
      var dist = 70 + Math.random() * 150;
      var dx = Math.cos(angle) * dist;
      var dy = Math.sin(angle) * dist - 60;
      var rot = -140 + Math.random() * 280;
      var anim = s.animate(
        [
          { transform: "translate(-50%,-50%) scale(.6) rotate(0deg)", opacity: 1 },
          { transform: "translate(calc(-50% + " + dx + "px), calc(-50% + " + dy + "px)) scale(1.15) rotate(" + rot + "deg)", opacity: 0 }
        ],
        { duration: 1100 + Math.random() * 700, easing: "cubic-bezier(.22,.8,.36,1)" }
      );
      anim.onfinish = (function (node) { return function () { node.remove(); }; })(s);
    }
  }

  function burstFromElement(el, count) {
    if (!el) return;
    var r = el.getBoundingClientRect();
    burstHearts(r.left + r.width / 2, r.top + r.height / 2, count);
  }

  /* ---------------- Music system ----------------
     Modes (the ♪ button cycles them):
       off  — silent
       page — a gentle track per screen, switches as Elinam moves
              through the journey (starts from the Start-button tap,
              which counts as the browser-required user gesture)
       ours — Mawuli & Elinam's own song (assets/music/christmas.mp3),
              kept playing across every page
     Every mode has a fallback chain of URLs, so if one link/file
     is missing the next candidate is tried automatically. */
  function unique(list) {
    var out = [];
    list.forEach(function (u) { if (u && out.indexOf(u) === -1) out.push(u); });
    return out;
  }

  var music = {
    audio: null,
    btn: null,
    label: null,
    mode: "off",
    screen: "welcome",
    candidates: [],
    candIndex: 0,
    trying: false,
    lastErrorAt: 0,
    warned: false,

    config: function () { return window.XMAS_CONFIG || {}; },

    init: function () {
      this.audio = document.getElementById("bgMusic");
      this.btn = document.getElementById("musicBtn");
      this.label = document.getElementById("musicLabel");
      this.screen = document.body.dataset.activeScreen || "welcome";
      if (!this.audio || !this.btn) return;
      var self = this;
      this.audio.addEventListener("error", function () { self.handleError(); }, true);
      this.btn.addEventListener("click", function () { self.toggle(); });
      this.paint();
    },

    candidatesFor: function (screenId) {
      var cfg = this.config();
      if (this.mode === "ours") {
        return unique([cfg.ourMusic, cfg.fallbackMusic, cfg.lastResortMusic]);
      }
      var primary = (cfg.pageMusic && cfg.pageMusic[screenId]) || cfg.fallbackMusic;
      return unique([primary, cfg.fallbackMusic, cfg.ourMusic, cfg.lastResortMusic]);
    },

    paint: function () {
      if (!this.btn) return;
      var playing = this.mode !== "off";
      this.btn.setAttribute("aria-pressed", playing ? "true" : "false");
      this.btn.setAttribute("aria-label",
        this.mode === "ours" ? "Our song is playing — tap for page music or silence" :
        this.mode === "page" ? "Page music is playing — tap for our song" :
        "Play music");
      this.btn.classList.toggle("is-playing", playing);
      this.btn.classList.toggle("is-ours", this.mode === "ours");
      if (this.label) {
        this.label.textContent =
          this.mode === "ours" ? "Our music ❤️" :
          this.mode === "page" ? "Page music ♪" : "Play our music";
      }
    },

    warnOnce: function (message) {
      if (this.warned) return;
      this.warned = true;
      if (window.XmasFX) window.XmasFX.toast(message, 4200);
    },

    playCandidate: function (idx) {
      var self = this;
      if (idx >= this.candidates.length) {
        this.mode = "off";
        this.trying = false;
        this.paint();
        this.warnOnce("🎵 Music couldn't load right now — check your connection, or add our song at assets/music/christmas.mp3.");
        return Promise.resolve(false);
      }
      this.candIndex = idx;
      this.trying = true;
      this.audio.src = this.candidates[idx];
      this.audio.loop = true;
      this.audio.volume = this.mode === "ours" ? 0.85 : 0.42;
      var p;
      try { p = this.audio.play(); } catch (e) { p = Promise.reject(e); }
      return Promise.resolve(p).then(
        function () { return true; },
        function () {
          if (self.mode === "off") return false;
          return self.playCandidate(idx + 1);
        }
      );
    },

    handleError: function () {
      if (this.mode === "off" || !this.trying) return;
      var now = Date.now();
      if (now - this.lastErrorAt < 800) return; // debounce double-fires
      this.lastErrorAt = now;
      this.playCandidate(this.candIndex + 1);
    },

    startPageMode: function (screenId) {
      this.screen = screenId || this.screen || "welcome";
      this.mode = "page";
      this.candidates = this.candidatesFor(this.screen);
      this.paint();
      if (!this.audio) { this.mode = "off"; this.paint(); return Promise.resolve(false); }
      return this.playCandidate(0);
    },

    // Backwards-compatible name used by the Start button.
    play: function () { return this.startPageMode(); },

    toggle: function () {
      var self = this;
      if (!this.audio) return;
      if (this.mode === "off") {
        this.startPageMode().then(function (ok) {
          if (!ok) self.warnOnce("🎵 Tap again to start the music.");
        });
      } else if (this.mode === "page") {
        this.mode = "ours";
        this.candidates = this.candidatesFor(this.screen);
        this.paint();
        this.playCandidate(0).then(function (ok) {
          if (ok && window.XmasFX) window.XmasFX.toast("❤️ Now playing our song — it stays with you on every page.");
        });
      } else {
        this.mode = "off";
        this.trying = false;
        this.audio.pause();
        this.paint();
      }
    },

    onScreenChange: function (id) {
      this.screen = id;
      if (this.mode !== "page" || !this.audio) return;
      var next = this.candidatesFor(id);
      if (next[0] === this.candidates[0]) { this.candidates = next; return; }
      this.candidates = next;
      this.playCandidate(0);
    }
  };
  window.XmasMusic = music;

  window.XmasFX = {
    toast: toast,
    burstHearts: burstHearts,
    burstFromElement: burstFromElement,
    playErrorSound: playErrorSound,
    playSuccessSound: playSuccessSound,
    playClickSound: playClickSound,
    reducedMotion: reducedMotion
  };
  window.XmasMusic = music;

  function init() {
    initSnow();
    music.init();
    initClickSounds();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
