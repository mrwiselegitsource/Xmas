/* ============================================================
   Christmas With Elinam ❤️ — media.js
   Ambient snowfall canvas, heart bursts, toasts, and the
   background-music controller (graceful when no file is added).
   ============================================================ */
(function () {
  "use strict";

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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

  /* ---------------- Background music ----------------
     File expected at assets/music/christmas.mp3 (see its README).
     Mobile browsers require a user gesture — our buttons provide it.
     If the file is missing, we say so kindly instead of breaking. */
  var music = {
    audio: null,
    btn: null,
    label: null,
    failed: false,

    init: function () {
      this.audio = document.getElementById("bgMusic");
      this.btn = document.getElementById("musicBtn");
      this.label = document.getElementById("musicLabel");
      if (!this.audio || !this.btn) return;

      var self = this;
      this.audio.addEventListener("error", function () { self.failed = true; }, true);
      this.btn.addEventListener("click", function () { self.toggle(); });
      this.audio.addEventListener("play", function () { self.paint(true); });
      this.audio.addEventListener("pause", function () { self.paint(false); });
    },

    paint: function (playing) {
      if (!this.btn) return;
      this.btn.setAttribute("aria-pressed", playing ? "true" : "false");
      this.btn.setAttribute("aria-label", playing ? "Pause background music" : "Play background music");
      this.btn.classList.toggle("is-playing", playing);
      if (this.label) this.label.textContent = playing ? "Music playing ♪" : "Play our music";
    },

    play: function () {
      if (!this.audio) return Promise.resolve(false);
      var p = this.audio.play();
      if (p && p.catch) {
        return p.then(
          function () { return true; },
          function () { return false; }
        );
      }
      return Promise.resolve(true);
    },

    toggle: function () {
      var self = this;
      if (!this.audio) return;
      if (!this.audio.paused) {
        this.audio.pause();
        return;
      }
      this.play().then(function (ok) {
        if (!ok && self.audio && self.audio.networkState === 3) self.failed = true; // NETWORK_NO_SOURCE
        if (!ok) {
          toast(self.failed
            ? "🎵 Mawuli, add your song at assets/music/christmas.mp3 to hear music here."
            : "🎵 Tap again to start the music.", 3600);
        }
      });
    }
  };

  window.XmasFX = {
    toast: toast,
    burstHearts: burstHearts,
    burstFromElement: burstFromElement,
    reducedMotion: reducedMotion
  };
  window.XmasMusic = music;

  function init() {
    initSnow();
    music.init();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
