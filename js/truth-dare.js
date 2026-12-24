/* ============================================================
   Christmas With Elinam ❤️ — truth-dare.js
   Truth or Dare: 3 challenges per session, no repeats until
   the deck runs out, different motion for Truth vs Dare,
   completion tracking + replay. All dares are optional/playful.
   ============================================================ */
(function () {
  "use strict";

  /* Mawuli: edit these lists freely — your words, your game. */
  var TRUTHS = [
    "What was the first thing you noticed about Mawuli?",
    "When do you miss me the most?",
    "What's one thing I do that makes you smile every single time?",
    "What's your favourite memory of us so far?",
    "If we could spend one perfect day together, what would we do?",
    "Who is more stubborn between us? Defend your answer 😏",
    "What is one thing you wish we did more often?",
    "What's something about Mawuli that you secretly find cute?",
    "Which of my habits do you find most endearing?",
    "If you could relive one day with me, which day would it be?",
    "What's a compliment you've been meaning to give me?",
    "What song reminds you of us, and why?"
  ];

  var DARES = [
    "Call Mawuli and greet him with: “Hello, my baby!” 📞",
    "Give Mawuli a romantic nickname he must answer to for the rest of the day.",
    "Send Mawuli a sweet 10-second voice message. 🎙️",
    "Call Mawuli “My Love” for the next seven days. (Yes, seven. We checked.)",
    "Send Mawuli your most dramatic virtual kiss. 💋",
    "Tell Mawuli three things you genuinely appreciate about him.",
    "Choose a romantic activity you would like to experience together — and claim it.",
    "Send Mawuli a surprise good-morning message tomorrow. 🌅",
    "Record yourself saying: “Merry Christmas, my love!” 🎄",
    "Give Mawuli a special Christmas title, e.g. “Official Chief of Cuddles”. 👑",
    "Text Mawuli the cheesiest love line you can find. Bonus points for drama.",
    "Send a selfie with your best holiday smile. 📸"
  ];

  var SESSION_LENGTH = 3;

  var state = {
    round: 1,          // current challenge number (1..3)
    completed: 0,
    currentType: null, // "truth" | "dare"
    currentText: null,
    usedTruth: [],
    usedDare: []
  };

  var els = {};

  function shuffledBag(deck, used) {
    if (used.length >= deck.length) used.length = 0; // fresh deck when exhausted
    var remaining = deck.filter(function (item) { return used.indexOf(item) === -1; });
    return remaining[Math.floor(Math.random() * remaining.length)];
  }

  function pick(type) {
    var deck = type === "truth" ? TRUTHS : DARES;
    var used = type === "truth" ? state.usedTruth : state.usedDare;
    var text = shuffledBag(deck, used);
    used.push(text);
    return text;
  }

  function paintProgress() {
    if (els.roundLabel) {
      els.roundLabel.textContent = state.completed >= SESSION_LENGTH
        ? "All 3 complete! 🏆"
        : "Challenge " + Math.min(state.round, SESSION_LENGTH) + " of " + SESSION_LENGTH;
    }
    if (els.hearts) {
      var filled = "";
      for (var i = 0; i < SESSION_LENGTH; i++) {
        filled += i < state.completed ? "❤️" : "🤍";
        if (i < SESSION_LENGTH - 1) filled += " ";
      }
      els.hearts.textContent = filled;
    }
  }

  function showChooser() {
    els.chooser.hidden = false;
    els.cardWrap.hidden = true;
    els.celebration.hidden = true;
    els.chooser.style.display = "";
  }

  function revealChallenge(type) {
    state.currentType = type;
    state.currentText = pick(type);

    els.chooser.style.display = "none";
    els.chooser.hidden = true;
    els.celebration.hidden = true;
    els.cardWrap.hidden = false;

    els.card.className = "td-card is-" + type + " is-shuffling";
    els.kicker.textContent = type === "truth" ? "🤫 YOUR TRUTH" : "🔥 YOUR DARE";
    els.text.textContent = "…thinking of a good one…";

    // Brief shuffle pause makes the reveal feel like a real game draw.
    var delay = window.XmasFX && window.XmasFX.reducedMotion ? 60 : 620;
    setTimeout(function () {
      els.text.textContent = state.currentText;
      els.card.classList.remove("is-shuffling");
      if (window.XmasFX) window.XmasFX.burstFromElement(els.card, type === "dare" ? 14 : 8);
    }, delay);
  }

  function completeChallenge() {
    state.completed += 1;
    paintProgress();
    if (window.XmasFX) window.XmasFX.burstFromElement(els.doneBtn, 16);

    if (state.completed >= SESSION_LENGTH) {
      els.cardWrap.hidden = true;
      els.celebration.hidden = false;
      paintProgress();
      if (window.XmasFX) {
        window.XmasFX.burstHearts(window.innerWidth / 2, window.innerHeight / 3, 30);
        window.XmasFX.toast("🏆 Three challenges complete — you’re amazing, Elinam!");
      }
      saveProgress();
      return;
    }
    state.round = state.completed + 1;
    paintProgress();
    saveProgress();
    if (window.XmasFX) window.XmasFX.toast("❤️ Done! Challenge " + (state.completed + 1) + " of 3 — pick Truth or Dare.");
    showChooser();
  }

  function reset() {
    state.round = 1;
    state.completed = 0;
    state.currentType = null;
    state.currentText = null;
    state.usedTruth = [];
    state.usedDare = [];
    paintProgress();
    showChooser();
    saveProgress();
  }

  function saveProgress() {
    try {
      localStorage.setItem("elina-td-progress", JSON.stringify({
        completed: state.completed,
        at: new Date().toISOString()
      }));
    } catch (e) { /* private mode — game still works */ }
  }

  function init() {
    els = {
      chooser: document.getElementById("tdChooser"),
      cardWrap: document.getElementById("tdCardWrap"),
      card: document.getElementById("tdCard"),
      kicker: document.getElementById("tdKicker"),
      text: document.getElementById("tdText"),
      roundLabel: document.getElementById("tdRoundLabel"),
      hearts: document.getElementById("tdHearts"),
      celebration: document.getElementById("tdCelebration"),
      truthBtn: document.getElementById("truthBtn"),
      dareBtn: document.getElementById("dareBtn"),
      doneBtn: document.getElementById("tdDoneBtn"),
      anotherBtn: document.getElementById("tdAnotherBtn"),
      backBtn: document.getElementById("tdBackBtn"),
      replayBtn: document.getElementById("tdReplayBtn"),
      continueBtn: document.getElementById("tdContinueBtn")
    };
    if (!els.card) return;

    els.truthBtn.addEventListener("click", function () { revealChallenge("truth"); });
    els.dareBtn.addEventListener("click", function () { revealChallenge("dare"); });
    els.doneBtn.addEventListener("click", completeChallenge);
    els.anotherBtn.addEventListener("click", function () {
      if (state.currentType) revealChallenge(state.currentType);
    });
    els.backBtn.addEventListener("click", function () {
      // Skipping is always allowed — no penalty, no guilt trips.
      showChooser();
    });
    els.replayBtn.addEventListener("click", reset);
    els.continueBtn.addEventListener("click", function () {
      if (window.XmasNav) window.XmasNav.show("games");
    });

    paintProgress();
    showChooser();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
