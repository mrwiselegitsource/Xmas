/* ============================================================
   Christmas With Elinam ❤️ — truth-dare.js
   Truth or Dare: 3 challenges per session, no repeats until
   the deck runs out, different motion for Truth vs Dare,
   completion tracking + replay. All dares are optional/playful.
   ============================================================ */
(function () {
  "use strict";

  /* Mawuli: edit these lists freely — your words, your game.
     Each TRUTH has 4 answer options Elinam can pick from (or she
     can write her own). Her chosen answer is saved on her device
     and included in the coded WhatsApp report she can send you. */
  var TRUTHS = [
    { q: "What was the first thing you noticed about Mawuli?", options: ["His smile 😊", "His voice", "His confidence", "His kindness"] },
    { q: "When do you miss me the most?", options: ["When we're apart", "At night, before bed 🌙", "When something funny happens", "Honestly… all the time"] },
    { q: "What's one thing I do that makes you smile every single time?", options: ["Your silly jokes 😂", "Your random sweet messages", "Your laugh", "Just being you, honestly"] },
    { q: "What's your favourite memory of us so far?", options: ["Our long talks 💬", "That day we laughed non-stop", "Our first outing together", "Every ordinary day with you"] },
    { q: "If we could spend one perfect day together, what would we do?", options: ["Beach + sunset 🌅", "Movie + cuddles 🍿", "Food tour + laughter", "Doing absolutely nothing, together"] },
    { q: "Who is more stubborn between us?", options: ["Mawuli, obviously 😏", "Me, and I stand by it 🙋‍♀️", "Both of us, equally", "Depends who's hungry"] },
    { q: "What is one thing you wish we did more often?", options: ["Long calls 📞", "Dates out 🎬", "Random 'thinking of you' texts", "Photos together 📸"] },
    { q: "What's something about Mawuli that you secretly find cute?", options: ["His serious face", "The way he laughs", "His little habits", "Everything, honestly ❤️"] },
    { q: "Which of my habits do you find most endearing?", options: ["How you check on me", "Your voice notes 🎙️", "Your jokes", "Your kindness to everyone"] },
    { q: "If you could relive one day with me, which day would it be?", options: ["The day we first talked properly", "That unforgettable outing", "A random ordinary day", "Today — right now ✨"] },
    { q: "What's a compliment you've been meaning to give me?", options: ["You make ordinary days special", "Your smile is my favourite view", "You're my favourite person", "You always smell nice"] },
    { q: "What song reminds you of us, and why?", options: ["Our song 🎶 (you know the one)", "Any love song, suddenly", "That song from when we first met", "All of them — they're all yours now"] }
  ];

  var DARES = [
    "Call Mawuli and greet him with: “Hello, my baby!” 📞",
    { t: "Give Mawuli a romantic nickname he must answer to for the rest of the day.", options: ["My Love ❤️", "Baby", "Sweetheart", "King of Christmas 👑"] },
    "Send Mawuli a sweet 10-second voice message. 🎙️",
    "Call Mawuli “My Love” for the next seven days. (Yes, seven. We checked.)",
    { t: "Send Mawuli your most dramatic virtual kiss.", options: ["The most dramatic kiss 💋", "Sweet cheek kiss 😘", "Flying kiss 🫧", "Kiss on the forehead 💛"] },
    "Tell Mawuli three things you genuinely appreciate about him.",
    { t: "Choose a romantic activity you would like to experience together — and claim it.", options: ["Movie night 🍿", "Dinner date 🍽️", "Beach walk 🌅", "Picnic in the park 🧺"] },
    "Send Mawuli a surprise good-morning message tomorrow. 🌅",
    "Record yourself saying: “Merry Christmas, my love!” 🎄",
    { t: "Give Mawuli a special Christmas title.", options: ["Chief of Cuddles 🤗", "Official Smile Officer 😄", "Keeper of Elinam's Heart ❤️", "Mr. Merry Christmas 🎄"] },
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

  function renderTruthOptions() {
    els.options.innerHTML = "";
    state.currentOptions.forEach(function (label) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "td-option";
      b.textContent = label;
      b.addEventListener("click", function () {
        state.truthAnswer = label;
        if (els.customAnswer) els.customAnswer.value = label;
        els.options.querySelectorAll(".td-option").forEach(function (o) {
          o.classList.toggle("is-picked", o === b);
        });
        els.doneBtn.disabled = false;
        if (window.XmasFX) window.XmasFX.burstFromElement(b, 6);
      });
      els.options.appendChild(b);
    });
  }

  function revealChallenge(type) {
    state.currentType = type;
    var item = pick(type);
    state.currentText = type === "truth" ? item.q : (item.t || item);
    state.currentOptions = item.options || [];
    state.truthAnswer = "";

    els.chooser.style.display = "none";
    els.chooser.hidden = true;
    els.celebration.hidden = true;
    els.cardWrap.hidden = false;

    // Anything with options (all Truths + selection dares) needs a
    // picked/typed choice before "Done" works; plain action dares are
    // ready right away.
    var needsSelection = state.currentOptions.length > 0;
    els.doneBtn.disabled = needsSelection;
    if (els.customAnswer) {
      els.customAnswer.value = "";
      els.customAnswer.placeholder = type === "truth" ? "…or write your own answer" : "…or write your own choice";
    }
    els.optionsWrap.hidden = !needsSelection;
    var titleEl = document.getElementById("tdOptionsTitle");
    if (titleEl) titleEl.textContent = type === "truth" ? "Pick the one that feels true 💛" : "Pick your move 🔥";
    if (needsSelection) renderTruthOptions();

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
    // Truths must have a picked or written answer — and it gets saved.
    if (state.currentOptions.length > 0) {
      var answer = (els.customAnswer ? els.customAnswer.value : "").trim() || state.truthAnswer;
      if (!answer) {
        if (window.XmasFX) window.XmasFX.toast("💛 Pick an option — or write your own answer first.");
        return;
      }
      state.truthAnswer = answer;
      if (window.XmasLog) {
        window.XmasLog.log(state.currentType === "truth" ? "truth-answer" : "dare-done", state.currentText, answer);
        window.XmasLog.pulse();
      }
    } else if (window.XmasLog && state.currentType === "dare") {
      window.XmasLog.log("dare-done", state.currentText.slice(0, 120), "");
      window.XmasLog.pulse();
    }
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
    if (window.XmasFX) window.XmasFX.toast("❤️ Done! Challenge " + (state.completed + 1) + " of 3 — pick Truth or Dare. (💌 Want to tell Mawuli something? The button’s bottom-left.)");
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
      optionsWrap: document.getElementById("tdOptionsWrap"),
      options: document.getElementById("tdOptions"),
      customAnswer: document.getElementById("tdCustomAnswer"),
      doneBtn: document.getElementById("tdDoneBtn"),
      anotherBtn: document.getElementById("tdAnotherBtn"),
      backBtn: document.getElementById("tdBackBtn"),
      replayBtn: document.getElementById("tdReplayBtn"),
      continueBtn: document.getElementById("tdContinueBtn")
    };
    if (!els.card) return;

    els.truthBtn.addEventListener("click", function () { revealChallenge("truth"); });
    els.dareBtn.addEventListener("click", function () { revealChallenge("dare"); });
    if (els.customAnswer) {
      els.customAnswer.addEventListener("input", function () {
        state.truthAnswer = els.customAnswer.value.trim();
        if (state.truthAnswer) {
          els.doneBtn.disabled = false;
          els.options.querySelectorAll(".td-option").forEach(function (o) {
            o.classList.toggle("is-picked", o.textContent === state.truthAnswer);
          });
        }
      });
    }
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
