/* ============================================================
   Christmas With Elinam ❤️ — navigation.js
   Screen manager: one active screen at a time, hash routing,
   progress dots, and [data-goto] buttons wired up in one place.
   ============================================================ */
(function () {
  "use strict";

  // Journey order — also drives the progress dots + step label.
  var JOURNEY = [
    { id: "welcome",   label: "Welcome" },
    { id: "intro",     label: "For Elinam" },
    { id: "love",      label: "The Question" },
    { id: "verify",    label: "Verifying…" },
    { id: "truthdare", label: "Truth or Dare" },
    { id: "games",     label: "More Games" },
    { id: "contract",  label: "Love Contract" },
    { id: "gift",      label: "Your Gift" },
    { id: "final",     label: "Merry Christmas" }
  ];

  var current = "welcome";
  var started = false;

  function screenEl(id) {
    return document.getElementById("screen-" + id);
  }

  function buildDots() {
    var wrap = document.getElementById("progressDots");
    if (!wrap) return;
    wrap.innerHTML = "";
    // Decorative only — deliberately NOT clickable, so nobody can skip
    // ahead and spoil the surprises waiting later in the journey.
    JOURNEY.forEach(function () {
      wrap.appendChild(document.createElement("span"));
    });
  }

  function paintDots() {
    var dots = document.querySelectorAll("#progressDots span");
    var idx = JOURNEY.findIndex(function (s) { return s.id === current; });
    dots.forEach(function (dot, i) {
      dot.classList.toggle("is-done", i < idx);
      dot.classList.toggle("is-current", i === idx);
    });
    // Step names stay hidden (see .step-label in CSS) — mystery preserved.
    var label = document.getElementById("stepLabel");
    if (label) label.textContent = "";
  }

  /**
   * showScreen(id, opts)
   * opts.replace — don't push a new history entry (used for hash sync)
   */
  function showScreen(id, opts) {
    opts = opts || {};
    var target = screenEl(id);
    if (!target) return false;

    JOURNEY.forEach(function (step) {
      var el = screenEl(step.id);
      if (!el) return;
      var active = step.id === id;
      el.hidden = !active;
      el.classList.toggle("is-active", active);
    });

    current = id;
    document.body.dataset.activeScreen = id;
    if (id !== "welcome") {
      started = true;
      document.body.classList.add("journey-started");
    }
    paintDots();
    window.scrollTo({ top: 0, behavior: "auto" });

    if (!opts.replace && window.history && history.pushState) {
      try { history.pushState({ screen: id }, "", "#" + id); } catch (e) { /* file:// safety */ }
    }

    // Move focus to the new screen heading for keyboard / screen-reader users.
    var heading = target.querySelector("h1, h2, .screen-title");
    if (heading) {
      heading.setAttribute("tabindex", "-1");
      // Delay slightly so the entrance animation paints first.
      setTimeout(function () { heading.focus({ preventScroll: true }); }, 60);
    }
    if (window.XmasMusic && window.XmasMusic.onScreenChange) {
      window.XmasMusic.onScreenChange(id);
    }
    return true;
  }

  function goNext() {
    var idx = JOURNEY.findIndex(function (s) { return s.id === current; });
    if (idx >= 0 && idx < JOURNEY.length - 1) showScreen(JOURNEY[idx + 1].id);
  }

  function init() {
    buildDots();

    // All [data-goto] buttons navigate (except progress dots handled same way).
    document.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-goto]");
      if (!btn) return;
      showScreen(btn.dataset.goto);
    });

    // Back / forward buttons
    window.addEventListener("popstate", function (e) {
      var id = (e.state && e.state.screen) || (location.hash || "#welcome").slice(1);
      if (screenEl(id)) showScreen(id, { replace: true });
    });

    // Deep-link support: #truthdare etc. (only mid-journey screens)
    var initial = (location.hash || "").slice(1);
    if (initial && initial !== "welcome" && screenEl(initial)) {
      // Start chrome visible when deep-linked into the journey.
      showScreen(initial, { replace: true });
    } else {
      paintDots();
    }
  }

  window.XmasNav = {
    show: showScreen,
    next: goNext,
    current: function () { return current; },
    journey: JOURNEY,
    _init: init
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
