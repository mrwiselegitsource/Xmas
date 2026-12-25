/* ============================================================
   Christmas With Elinam ❤️ — gift.js
   The 3D-style gift box: glow → ribbon pops → lid flies open →
   light beam + particle burst → the letter unfolds.
   Re-openable on replay; keyboard accessible (Enter/Space).
   ============================================================ */
(function () {
  "use strict";

  var opened = false;
  var opening = false;

  function burstParticles(container) {
    if (!container) return;
    var reduced = window.XmasFX && window.XmasFX.reducedMotion;
    var colors = ["#f3c96b", "#ffe9b0", "#ff7d9c", "#ffffff", "#ffd166"];
    var count = reduced ? 0 : 42;
    for (var i = 0; i < count; i++) {
      var s = document.createElement("span");
      var size = 5 + Math.random() * 8;
      s.style.width = size + "px";
      s.style.height = size + "px";
      s.style.background = colors[Math.floor(Math.random() * colors.length)];
      s.style.boxShadow = "0 0 12px " + colors[Math.floor(Math.random() * colors.length)];
      s.style.setProperty("--dx", (Math.random() * 340 - 170) + "px");
      s.style.setProperty("--dy", (-Math.random() * 260 - 30) + "px");
      container.appendChild(s);
      // rAF so the animation class applies after insertion.
      (function (node) {
        requestAnimationFrame(function () { node.classList.add("is-burst"); });
      })(s);
      (function (node) {
        setTimeout(function () { node.remove(); }, 1600);
      })(s);
    }
  }

  function openGift() {
    if (opened || opening) return;
    opening = true;

    var box = document.getElementById("giftBox");
    var hint = document.getElementById("giftHint");
    var letterWrap = document.getElementById("letterWrap");
    var reduced = window.XmasFX && window.XmasFX.reducedMotion;
    var stepDelay = reduced ? 60 : 650;

    // 1) Glow + wiggle builds anticipation.
    box.classList.add("is-glowing");

    setTimeout(function () {
      // 2) Lid opens, beam of light, particles everywhere.
      box.classList.remove("is-glowing");
      box.classList.add("is-open");
      box.setAttribute("aria-label", "Gift opened — your letter is below");
      burstParticles(document.getElementById("giftParticles"));
      if (hint) hint.textContent = "It’s open! Scroll down… 💌";
      if (window.XmasFX) {
        window.XmasFX.burstHearts(window.innerWidth / 2, window.innerHeight / 2, 24);
        window.XmasFX.toast("🎁 Merry Christmas, my Elinam ❤️");
      }
      if (window.XmasLog) {
        window.XmasLog.log("gift", "Opened the Christmas gift 🎁", "");
        window.XmasLog.pulse();
      }
    }, stepDelay);

    setTimeout(function () {
      // 3) The letter unfolds.
      letterWrap.hidden = false;
      letterWrap.classList.add("is-open");
      opened = true;
      opening = false;
      letterWrap.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    }, stepDelay * 2);
  }

  function resetGift() {
    var box = document.getElementById("giftBox");
    var hint = document.getElementById("giftHint");
    var letterWrap = document.getElementById("letterWrap");
    if (box) {
      box.classList.remove("is-open", "is-glowing");
      box.setAttribute("aria-label", "Tap to open your Christmas gift");
    }
    if (hint) hint.textContent = "Tap the gift to open it 🎁";
    if (letterWrap) {
      letterWrap.hidden = true;
      letterWrap.classList.remove("is-open");
    }
    opened = false;
    opening = false;
  }

  function init() {
    var box = document.getElementById("giftBox");
    if (!box) return;
    box.addEventListener("click", openGift);
    box.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        if (window.XmasFX) window.XmasFX.playClickSound();
        openGift();
      }
    });
  }

  window.XmasGift = { open: openGift, reset: resetGift };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
