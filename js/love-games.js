/* ============================================================
   Christmas With Elinam ❤️ — love-games.js
   The expandable couples' games hub. Each game is a small,
   self-contained module so new ones can be added later:
     1) Who Knows Who Better?   (quiz)
     2) Complete My Sentence    (write + reveal)
     3) This or That            (quick picks)
     4) Memory Challenge        (photo flip cards)
   ============================================================ */
(function () {
  "use strict";

  /* ---------- Mawuli: make these personal! ----------
     WHO_KNOWS: Elinam guesses what Mawuli would pick.
     SENTENCES: prompts + Mawuli's sweet completion for each. */
  var WHO_KNOWS = [
    {
      q: "It's a free evening. What would Mawuli pick?",
      options: ["A long call with Elinam", "Silence and zero contact", "A debate about football"],
      answer: 0,
      why: "Correct — you are the plan. Every plan. 💛"
    },
    {
      q: "What would make Mawuli immediately smile?",
      options: ["A surprise message from Elinam", "Traffic on the motorway", "His phone at 1%"],
      answer: 0,
      why: "Obviously. Your name on his screen = instant smile. 📱❤️"
    },
    {
      q: "Perfect date, according to Mawuli?",
      options: ["Anywhere Elinam is laughing", "Standing in a queue alone", "Filing paperwork"],
      answer: 0,
      why: "Location: irrelevant. Company: everything. ✨"
    },
    {
      q: "Mawuli's ideal Christmas morning?",
      options: ["Elinam happy and healthy beside him", "A louder alarm clock", "Doing the dishes solo"],
      answer: 0,
      why: "That's the whole list. That's the whole dream. 🎄"
    },
    {
      q: "What does Mawuli value most in “us”?",
      options: ["Your laugh, honestly", "Winning every argument", "Never talking again"],
      answer: 0,
      why: "And the honesty, communication and laughter that come with you. ❤️"
    }
  ];

  var SENTENCES = [
    { prompt: "My favourite thing about you is…", reply: "…the way your laugh fixes days you don’t even know were broken. ❤️" },
    { prompt: "One day I want us to…", reply: "…see the world together — and somehow every place becomes home because you’re there. 🌍" },
    { prompt: "You always make me…", reply: "…smile at my phone like a fool in public. Zero regrets. 😌" },
    { prompt: "I smile whenever you…", reply: "…just be yourself. That’s honestly the whole trick. ✨" },
    { prompt: "With you, Christmas feels…", reply: "…like every light in the world got permission to shine brighter. 🎄" }
  ];

  var THIS_OR_THAT = [
    { q: "Movie night or dinner date?", a: "Movie night 🍿", b: "Dinner date 🍽️" },
    { q: "Long calls or surprise visits?", a: "Long calls 📞", b: "Surprise visits 🎁" },
    { q: "Beach date or indoor date?", a: "Beach date 🏖️", b: "Indoor date 🛋️" },
    { q: "Hugs or kisses?", a: "Hugs 🤗", b: "Kisses 💋" },
    { q: "Morning texts or midnight talks?", a: "Morning texts 🌅", b: "Midnight talks 🌙" },
    { q: "Photos together or photos of food?", a: "Photos together 📸", b: "Photos of food 🍕" }
  ];

  var VERDICTS = [
    "Bold. Mawuli respects it. 😌",
    "100% compatible energy ⚡",
    "Noted. This is going in the agreement. 📜",
    "Mawuli would pick exactly that too. ❤️",
    "Write that down, Christmas committee! 🎄"
  ];

  /* ---------------- Tabs ---------------- */
  function initTabs() {
    var buttons = document.querySelectorAll(".tab-btn[data-tab]");
    var panels = document.querySelectorAll(".tab-panel[data-panel]");
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var tab = btn.dataset.tab;
        buttons.forEach(function (b) {
          var on = b === btn;
          b.classList.toggle("is-active", on);
          b.setAttribute("aria-selected", on ? "true" : "false");
        });
        panels.forEach(function (p) {
          var on = p.dataset.panel === tab;
          p.hidden = !on;
          p.classList.toggle("is-active", on);
        });
      });
    });
  }

  /* ---------------- 1 · Who Knows Who Better ---------------- */
  var quiz = { i: 0, score: 0, locked: false };

  function renderQuizQuestion() {
    var item = WHO_KNOWS[quiz.i];
    quiz.locked = false;
    document.getElementById("quizProgress").textContent =
      "Question " + (quiz.i + 1) + " of " + WHO_KNOWS.length + " · Score: " + quiz.score;
    document.getElementById("quizQ").textContent = item.q;
    document.getElementById("quizFeedback").textContent = "";
    document.getElementById("quizNextBtn").hidden = true;
    document.getElementById("quizRestartBtn").hidden = true;
    document.getElementById("quizScore").textContent = "";

    var wrap = document.getElementById("quizOptions");
    wrap.innerHTML = "";
    item.options.forEach(function (opt, idx) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "quiz-option";
      b.textContent = opt;
      b.addEventListener("click", function () { answerQuiz(idx, b); });
      wrap.appendChild(b);
    });
  }

  function answerQuiz(idx, btn) {
    if (quiz.locked) return;
    quiz.locked = true;
    var item = WHO_KNOWS[quiz.i];
    var buttons = document.querySelectorAll(".quiz-option");
    buttons.forEach(function (b) { b.disabled = true; });

    if (idx === item.answer) {
      quiz.score += 1;
      btn.classList.add("is-correct");
      document.getElementById("quizFeedback").textContent = "❤️ " + item.why;
      if (window.XmasFX) window.XmasFX.burstFromElement(btn, 10);
    } else {
      btn.classList.add("is-wrong");
      buttons[item.answer].classList.add("is-correct");
      document.getElementById("quizFeedback").textContent = "😏 " + item.why;
    }

    document.getElementById("quizProgress").textContent =
      "Question " + (quiz.i + 1) + " of " + WHO_KNOWS.length + " · Score: " + quiz.score;

    var last = quiz.i === WHO_KNOWS.length - 1;
    document.getElementById("quizNextBtn").hidden = last;
    document.getElementById("quizRestartBtn").hidden = !last;
    if (last) {
      if (window.XmasLog) {
        window.XmasLog.log("game-quiz", "Who Knows Who Better? finished", "Score: " + quiz.score + "/" + WHO_KNOWS.length);
        window.XmasLog.pulse();
      }
      document.getElementById("quizScore").textContent =
        "You knew Mawuli " + quiz.score + " / " + WHO_KNOWS.length +
        " — honestly? He knew it would be a perfect score. ❤️";
      if (window.XmasFX) window.XmasFX.toast("🧠 Quiz complete! Score: " + quiz.score + "/" + WHO_KNOWS.length);
    }
  }

  function initQuiz() {
    if (!document.getElementById("quizQ")) return;
    document.getElementById("quizNextBtn").addEventListener("click", function () {
      quiz.i += 1;
      if (quiz.i < WHO_KNOWS.length) renderQuizQuestion();
    });
    document.getElementById("quizRestartBtn").addEventListener("click", function () {
      quiz.i = 0; quiz.score = 0;
      renderQuizQuestion();
    });
    renderQuizQuestion();
  }

  /* ---------------- 2 · Complete My Sentence ---------------- */
  var sentence = { i: 0 };

  function renderSentence() {
    document.getElementById("sentencePrompt").textContent = SENTENCES[sentence.i].prompt;
    var chips = document.querySelectorAll(".sentence-chip");
    chips.forEach(function (chip, idx) { chip.classList.toggle("is-active", idx === sentence.i); });
  }

  function initSentences() {
    var wrap = document.getElementById("sentenceChips");
    if (!wrap) return;
    SENTENCES.forEach(function (s, idx) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "sentence-chip";
      b.textContent = "Sentence " + (idx + 1);
      b.setAttribute("aria-label", s.prompt);
      b.addEventListener("click", function () {
        sentence.i = idx;
        document.getElementById("sentenceReply").hidden = true;
        renderSentence();
      });
      wrap.appendChild(b);
    });

    document.getElementById("sentenceSaveBtn").addEventListener("click", function () {
      var mine = document.getElementById("sentenceInput").value.trim();
      document.getElementById("sentenceReplyText").textContent = SENTENCES[sentence.i].reply;
      document.getElementById("sentenceReply").hidden = false;
      try {
        localStorage.setItem("elina-sentence-" + sentence.i, mine);
      } catch (e) { /* private mode */ }
      if (window.XmasLog) {
        window.XmasLog.log("game-sentence", SENTENCES[sentence.i].prompt, mine || "(just peeked at Mawuli's)");
      }
      if (mine && window.XmasFX) {
        window.XmasFX.toast("💌 Beautiful. Screenshot that and send it to Mawuli!");
      } else if (window.XmasFX) {
        window.XmasFX.toast("💌 Type yours first — then peek at Mawuli’s.");
      }
    });

    renderSentence();
  }

  /* ---------------- 3 · This or That ---------------- */
  function initThisOrThat() {
    var grid = document.getElementById("totGrid");
    if (!grid) return;
    var answered = 0;
    var picks = [];
    var loggedAll = false;

    THIS_OR_THAT.forEach(function (item, qi) {
      var card = document.createElement("div");
      card.className = "tot-card";

      var q = document.createElement("p");
      q.className = "tot-q";
      q.textContent = item.q;

      var opts = document.createElement("div");
      opts.className = "tot-options";

      var verdict = document.createElement("p");
      verdict.className = "tot-verdict";

      [item.a, item.b].forEach(function (label) {
        // (label captured per-button below)
        var b = document.createElement("button");
        b.type = "button";
        b.className = "tot-opt";
        b.textContent = label;
        b.addEventListener("click", function () {
          var wasPicked = b.classList.contains("is-picked");
          opts.querySelectorAll(".tot-opt").forEach(function (o) { o.classList.remove("is-picked"); });
          b.classList.add("is-picked");
          picks[qi] = item.q + " → " + label;
          verdict.textContent = VERDICTS[Math.floor(Math.random() * VERDICTS.length)];
          if (!wasPicked && !card.dataset.done) {
            card.dataset.done = "1";
            answered += 1;
          }
          if (answered >= THIS_OR_THAT.length && !loggedAll) {
            loggedAll = true;
            if (window.XmasLog) {
              window.XmasLog.log("game-this-or-that", "This or That — all answered", picks.join(" | "));
              window.XmasLog.pulse();
            }
          }
          document.getElementById("totSummary").textContent =
            answered >= THIS_OR_THAT.length
              ? "🎉 All answered! Mawuli agrees with all of it. (He peeked.)"
              : "Answered: " + answered + " of " + THIS_OR_THAT.length;
          if (window.XmasFX) window.XmasFX.burstFromElement(b, 6);
        });
        opts.appendChild(b);
      });

      card.appendChild(q);
      card.appendChild(opts);
      card.appendChild(verdict);
      grid.appendChild(card);
    });
  }

  /* ---------------- 4 · Memory Challenge ---------------- */
  function initMemory() {
    document.querySelectorAll(".memory-card").forEach(function (card) {
      card.addEventListener("click", function () {
        card.classList.toggle("is-flipped");
        if (card.classList.contains("is-flipped")) {
          if (!card.dataset.logged) {
            card.dataset.logged = "1";
            if (window.XmasLog) window.XmasLog.log("game-memory", "Memory Challenge — flipped card #" + (card.dataset.memory || "?"), "");
          }
          if (window.XmasFX) window.XmasFX.burstFromElement(card, 8);
        }
      });
    });
  }

  function init() {
    initTabs();
    initQuiz();
    initSentences();
    initThisOrThat();
    initMemory();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
