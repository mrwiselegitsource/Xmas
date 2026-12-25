/* ============================================================
   Christmas With Elinam ❤️ — app.js
   Entry point + screen-specific behaviour:
   welcome → intro · the great YES/NO question · verification ·
   the love contract (signature pad + wax seal) · the finale.
   ============================================================ */
(function () {
  "use strict";

  var CONFIG = {
    girlfriendShortName: "Elinam",
    boyfriendName: "Mawuli"
  };

  /* ==========================================================
     WELCOME
     ========================================================== */
  function initWelcome() {
    var btn = document.getElementById("startBtn");
    if (!btn) return;
    btn.addEventListener("click", function () {
      // The tap is a perfect user gesture to start music on mobile.
      // Gentle per-page music begins; the ♪ button can switch to "our song".
      if (window.XmasMusic && window.XmasMusic.startPageMode) {
        window.XmasMusic.startPageMode().then(function (ok) {
          if (!ok && window.XmasFX) {
            window.XmasFX.toast("🎵 Music on/off anytime with the ♪ button (bottom-right).");
          }
        });
      }
      if (window.XmasFX) window.XmasFX.burstFromElement(btn, 14);
      if (window.XmasNav) window.XmasNav.show("intro");
    });
  }

  /* ==========================================================
     DO YOU LOVE ME? — the famous rigged-but-playful question
     NO clicks: fake system errors, YES grows, NO shrinks,
     NO eventually leaves the chat. Always gentle, always funny.
     ========================================================== */
  var ERRORS = [
    "LOVE VERIFICATION ERROR 404 — affection not found. Please retry with your heart.",
    "SYSTEM WARNING: The “NO” button appears to be malfunctioning… suspicious. 👀",
    "MAWULI PROTOCOL ACTIVATED: Your only available answer is loading…",
    "ERROR 777: “No” is currently unavailable due to extreme love levels.",
    "FINAL NOTICE: The NO button has filed for vacation. It will not be returning. 🎄"
  ];

  var loveState = { noClicks: 0, saidYes: false };

  function paintLoveQuestion() {
    var yes = document.getElementById("yesBtn");
    var no = document.getElementById("noBtn");
    var n = loveState.noClicks;
    // YES grows ~12% per NO tap; NO shrinks and fades.
    var yesScale = 1 + n * 0.13;
    yes.style.transform = "scale(" + yesScale + ")";
    if (n >= ERRORS.length) {
      no.classList.add("is-gone");
      no.disabled = true;
    } else {
      var noScale = Math.max(0.35, 1 - n * 0.16);
      no.style.transform = "scale(" + noScale + ") rotate(" + (n * 4 - 6) + "deg)";
      no.style.opacity = String(Math.max(0.35, 1 - n * 0.15));
    }
  }

  function initLoveQuestion() {
    var yes = document.getElementById("yesBtn");
    var no = document.getElementById("noBtn");
    var card = document.getElementById("loveCard");
    var errBox = document.getElementById("loveError");
    var errText = document.getElementById("loveErrorText");
    var attempts = document.getElementById("loveAttempts");
    if (!yes || !no) return;

    no.addEventListener("click", function () {
      if (loveState.saidYes) return;
      var n = loveState.noClicks;
      loveState.noClicks += 1;
      // Error buzz — every NO tap sounds like a system failure 😏
      if (window.XmasFX) window.XmasFX.playErrorSound();
      if (window.XmasLog) window.XmasLog.log("love-question", "Tapped NO (attempt " + loveState.noClicks + ")", "");

      errBox.hidden = false;
      errText.textContent = ERRORS[Math.min(n, ERRORS.length - 1)];
      errBox.classList.remove("shake");
      void errBox.offsetWidth; // restart animation
      errBox.classList.add("shake");
      card.classList.remove("shake");
      void card.offsetWidth;
      card.classList.add("shake");

      attempts.textContent = n === 0
        ? "😱 You tried to say no?! Mawuli felt that."
        : n < ERRORS.length - 1
          ? "The YES button believes in you. It’s growing. So is Mawuli’s confidence. 😏"
          : "See? Even the website knows. 💚";

      paintLoveQuestion();

      // Playful dodge on desktop hover after a couple of attempts.
      if (n >= 2 && window.matchMedia("(hover:hover)").matches) {
        var x = (Math.random() * 90 - 45);
        var y = (Math.random() * 40 - 20);
        no.style.translate = x + "px " + y + "px";
      }
    });

    yes.addEventListener("click", function () {
      loveState.saidYes = true;
      if (window.XmasFX) window.XmasFX.playSuccessSound();
      if (window.XmasLog) window.XmasLog.log("love-question", "Said YES ❤️", "");
      if (window.XmasFX) {
        window.XmasFX.burstFromElement(yes, 30);
        window.XmasFX.toast("❤️ EXCELLENT CHOICE. Verification commencing…");
      }
      errBox.hidden = true;
      setTimeout(runVerification, 650);
    });
  }

  function resetLoveQuestion() {
    loveState.noClicks = 0;
    loveState.saidYes = false;
    var yes = document.getElementById("yesBtn");
    var no = document.getElementById("noBtn");
    var errBox = document.getElementById("loveError");
    var attempts = document.getElementById("loveAttempts");
    if (yes) yes.style.transform = "";
    if (no) {
      no.classList.remove("is-gone");
      no.disabled = false;
      no.style.transform = "";
      no.style.opacity = "";
      no.style.translate = "";
    }
    if (errBox) errBox.hidden = true;
    if (attempts) attempts.textContent = "";
  }

  /* ==========================================================
     VERIFICATION — a short, theatrical loading sequence
     ========================================================== */
  var verifyTimer = null;

  function runVerification() {
    if (!window.XmasNav) return;
    window.XmasNav.show("verify");

    var linesEl = document.getElementById("verifyLines");
    var bar = document.getElementById("verifyBar");
    var pct = document.getElementById("verifyPct");
    var reduced = window.XmasFX && window.XmasFX.reducedMotion;

    var LINES = [
      { text: "Scanning for Elinam… found the most beautiful smile ✓", pct: 28 },
      { text: "Checking love level…", pct: 57 },
      { text: "WARNING: Love level exceeds measurable limits ∞", pct: 82 },
      { text: "Result: 100% in love with Mawuli. Forever. ✓", pct: 100, ok: true }
    ];

    linesEl.innerHTML = "";
    bar.style.width = "0%";
    pct.textContent = "0";

    var i = 0;
    var stepMs = reduced ? 180 : 780;

    function finish() {
      clearTimeout(verifyTimer);
      pct.textContent = "100";
      bar.style.width = "100%";
      setTimeout(function () { window.XmasNav.show("truthdare"); }, reduced ? 80 : 650);
    }

    function nextLine() {
      if (i >= LINES.length) { finish(); return; }
      var li = document.createElement("li");
      li.textContent = LINES[i].text;
      if (LINES[i].ok) li.classList.add("ok");
      linesEl.appendChild(li);
      var target = LINES[i].pct;
      var currentPct = parseInt(pct.textContent, 10) || 0;
      var ticker = setInterval(function () {
        currentPct += 2;
        if (currentPct >= target) { currentPct = target; clearInterval(ticker); }
        pct.textContent = String(currentPct);
        bar.style.width = currentPct + "%";
      }, 28);
      i += 1;
      verifyTimer = setTimeout(nextLine, stepMs);
    }
    nextLine();

    var skip = document.getElementById("skipVerifyBtn");
    if (skip) {
      skip.onclick = function () {
        clearTimeout(verifyTimer);
        window.XmasNav.show("truthdare");
      };
    }
  }

  /* ==========================================================
     THE LOVE CONTRACT — clauses, typed/drawn signature, wax seal
     ========================================================== */
  function initContract() {
    var paper = document.getElementById("contractPaper");
    if (!paper) return;

    // Toggleable clauses
    paper.querySelectorAll(".clause").forEach(function (clause) {
      clause.addEventListener("click", function () {
        var on = clause.getAttribute("aria-pressed") === "true";
        clause.setAttribute("aria-pressed", on ? "false" : "true");
      });
    });

    // --- Signature draw pad (mouse + touch) ---
    var canvas = document.getElementById("sigCanvas");
    var sigInput = document.getElementById("sigInput");
    var drawing = false;
    var last = null;
    var hasDrawing = false;

    if (canvas) {
      var ctx = canvas.getContext("2d");
      ctx.lineWidth = 3.2;
      ctx.lineCap = "round";
      ctx.strokeStyle = "#7a2b3f";

      function pos(e) {
        var r = canvas.getBoundingClientRect();
        return {
          x: (e.clientX - r.left) * (canvas.width / r.width),
          y: (e.clientY - r.top) * (canvas.height / r.height)
        };
      }
      canvas.addEventListener("pointerdown", function (e) {
        drawing = true;
        hasDrawing = true;
        canvas.setPointerCapture(e.pointerId);
        last = pos(e);
      });
      canvas.addEventListener("pointermove", function (e) {
        if (!drawing || !last) return;
        var p = pos(e);
        ctx.beginPath();
        ctx.moveTo(last.x, last.y);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
        last = p;
      });
      ["pointerup", "pointercancel", "pointerleave"].forEach(function (ev) {
        canvas.addEventListener(ev, function () { drawing = false; last = null; });
      });
    }

    var clearBtn = document.getElementById("sigClearBtn");
    if (clearBtn && canvas) {
      clearBtn.addEventListener("click", function () {
        canvas.getContext("2d").clearRect(0, 0, canvas.width, canvas.height);
        hasDrawing = false;
        if (window.XmasFX) window.XmasFX.toast("✍️ Fresh page. Sign beautifully.");
      });
    }

    var heartBtn = document.getElementById("heartSignBtn");
    if (heartBtn && sigInput) {
      heartBtn.addEventListener("click", function () {
        sigInput.value = CONFIG.girlfriendShortName + " ❤️";
        sigInput.focus();
        if (window.XmasFX) window.XmasFX.burstFromElement(heartBtn, 12);
      });
    }

    var sealBtn = document.getElementById("sealBtn");
    if (sealBtn) {
      sealBtn.addEventListener("click", function () {
        var typed = sigInput ? sigInput.value.trim() : "";
        var stamp = document.getElementById("sealStamp");
        var confirm = document.getElementById("contractConfirm");
        var nameEcho = document.getElementById("contractNameEcho");
        var dateEl = document.getElementById("contractDate");

        if (!typed && !hasDrawing) {
          if (window.XmasFX) window.XmasFX.toast("✍️ Type your name or tap “Sign with a heart” first — then we seal it!");
          if (sigInput) sigInput.focus();
          return;
        }

        if (nameEcho) nameEcho.textContent = typed || (CONFIG.girlfriendShortName + " ❤️");
        if (dateEl) {
          dateEl.textContent = new Date().toLocaleDateString(undefined, {
            year: "numeric", month: "long", day: "numeric"
          });
        }
        if (stamp) {
          stamp.classList.remove("stamped");
          void stamp.offsetWidth;
          stamp.classList.add("stamped");
        }
        confirm.hidden = false;
        confirm.scrollIntoView({ behavior: "smooth", block: "nearest" });
        sealBtn.textContent = "Sealed with love 🔏";
        try {
          localStorage.setItem("elina-contract-signature", typed || "drawn-with-love");
        } catch (e) { /* private mode */ }
        if (window.XmasLog) {
          window.XmasLog.log("contract", "Signed & sealed the Love Agreement 🔏", typed || "drawn signature");
          window.XmasLog.pulse();
        }
        if (window.XmasFX) {
          window.XmasFX.burstFromElement(stamp, 22);
          window.XmasFX.toast("🔏 Agreement sealed. Legally binding in the court of Christmas. 🎄");
        }
      });
    }
  }

  /* ==========================================================
     FINALE — rising hearts + full replay
     ========================================================== */
  function initFinal() {
    var wrap = document.getElementById("finalHearts");
    if (wrap && !(window.XmasFX && window.XmasFX.reducedMotion)) {
      var glyphs = ["❤️", "💖", "💛", "💕", "✨"];
      for (var i = 0; i < 16; i++) {
        var s = document.createElement("span");
        s.textContent = glyphs[i % glyphs.length];
        s.style.left = (4 + Math.random() * 92) + "%";
        s.style.fontSize = 18 + Math.random() * 26 + "px";
        s.style.animationDuration = 7 + Math.random() * 8 + "s";
        s.style.animationDelay = (Math.random() * -12) + "s";
        wrap.appendChild(s);
      }
    }

    var video = document.getElementById("herVideo");
    var videoBox = document.getElementById("videoBox");
    var videoPlayBtn = document.getElementById("videoPlayBtn");
    if (video && videoBox) {
      var revealVideo = function () { videoBox.classList.add("has-video"); };
      video.addEventListener("loadedmetadata", revealVideo);
      video.addEventListener("canplay", revealVideo);
      if (videoPlayBtn) {
        videoPlayBtn.addEventListener("click", function () {
          var played = function () {
            revealVideo();
            if (!video.dataset.logged) {
              video.dataset.logged = "1";
              if (window.XmasLog) window.XmasLog.log("video", "Played her video 🎬", "");
            }
          };
          var p = null;
          try { p = video.play(); } catch (e) { /* handled below */ }
          if (p && p.then) {
            p.then(played, function () {
              if (window.XmasFX) window.XmasFX.toast("🎬 The video will appear right here — Mawuli is adding it soon.");
            });
          } else {
            played();
          }
        });
      }
    }

    var replay = document.getElementById("replayBtn");
    if (replay) {
      replay.addEventListener("click", function () {
        resetLoveQuestion();
        if (window.XmasGift) window.XmasGift.reset();
        var hv = document.getElementById("herVideo");
        var vb = document.getElementById("videoBox");
        if (hv) { try { hv.pause(); hv.currentTime = 0; } catch (e) {} }
        if (vb) vb.classList.remove("has-video");
        document.body.classList.remove("journey-started");
        if (window.XmasNav) window.XmasNav.show("welcome");
        if (window.XmasFX) window.XmasFX.toast("↻ Merry Christmas again, Elinam! 🎄");
      });
    }
  }

  /* ==========================================================
     WRITE TO MAWULI — her message + coded activity report,
     sent to his WhatsApp. Number lives in XMAS_CONFIG
     (js/media.js). Empty number → WhatsApp contact picker.
     ========================================================== */
  function initMessageComposer() {
    var openBtn = document.getElementById("msgOpenBtn");
    var sheet = document.getElementById("msgSheet");
    var textEl = document.getElementById("msgText");
    var sendBtn = document.getElementById("msgSendBtn");
    var copyBtn = document.getElementById("msgCopyBtn");
    var closeBtn = document.getElementById("msgCloseBtn");
    if (!openBtn || !sheet || !textEl) return;

    function open() {
      sheet.hidden = false;
      openBtn.classList.remove("is-pulsing");
      setTimeout(function () { textEl.focus(); }, 80);
    }
    function close() { sheet.hidden = true; }

    openBtn.addEventListener("click", open);
    if (closeBtn) closeBtn.addEventListener("click", close);
    sheet.addEventListener("click", function (e) {
      if (e.target === sheet) close(); // tap outside the sheet
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !sheet.hidden) close();
    });

    if (sendBtn) {
      sendBtn.addEventListener("click", function () {
        var message = textEl.value.trim();
        if (!message) {
          if (window.XmasFX) window.XmasFX.toast("💌 Write a little message first — Mawuli is waiting!");
          textEl.focus();
          return;
        }
        if (!window.XmasLog) return;
        // Build report BEFORE logging this send, so it isn't duplicated.
        var waText = window.XmasLog.buildWhatsAppText(message);
        var number = ((window.XMAS_CONFIG || {}).whatsappNumber || "").replace(/\D/g, "");
        var url = number
          ? "https://wa.me/" + number + "?text=" + encodeURIComponent(waText)
          : "https://api.whatsapp.com/send?text=" + encodeURIComponent(waText);
        window.XmasLog.log("message", "Sent Mawuli a WhatsApp message 💌", message.slice(0, 160));
        window.open(url, "_blank", "noopener");
        if (window.XmasFX) {
          window.XmasFX.burstFromElement(sendBtn, 14);
          window.XmasFX.toast("💌 Opening WhatsApp — your message + coded report are on their way!");
        }
        close();
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        var message = textEl.value.trim() || "Merry Christmas, my love ❤️";
        if (!window.XmasLog) return;
        var waText = window.XmasLog.buildWhatsAppText(message);
        function done() {
          if (window.XmasFX) window.XmasFX.toast("📋 Coded message copied — paste it into Mawuli's WhatsApp.");
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(waText).then(done, done);
        } else { done(); }
      });
    }
  }

  function init() {
    initWelcome();
    initLoveQuestion();
    initContract();
    initFinal();
    initMessageComposer();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
