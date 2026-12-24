# Christmas With Elinam ❤️

A personalised, interactive romantic Christmas experience created by **Mawuli** for **Avorlenu Nelly Elinam** — part romantic website, part couples' game, part digital Christmas gift, part love letter.

Welcome → introduction → *"Do you love me?"* (with a very opinionated NO button) → love verification → Truth or Dare → more couples' games → the Official Christmas Love Agreement → a gift box that opens into a personal letter → a cinematic finale.

Built with plain **HTML5, CSS3 and vanilla JavaScript**. No build step, no database, no accounts. Ready for Vercel now, and structured so it can be wrapped with **Capacitor** for an Android APK later (Phase 2/3 — not started, per the PRD).

## Run it locally

```bash
# any static server works, e.g.
python3 -m http.server 5173
# then open http://localhost:5173
```

Or just open `index.html` in a browser (music/photos behave the same).

## Deploy to Vercel

1. Push this repo to GitHub.
2. In [vercel.com](https://vercel.com) → **Add New → Project** → import the repo.
3. Framework preset: **Other**. Build command: *none*. Output directory: *root*.
4. Deploy — you get a shareable `https://…vercel.app` URL.

All asset paths are relative, so it also works under any sub-path or offline bundle.

## Personalise it (Mawuli's guide)

| What | Where |
|---|---|
| Truth questions + answer options | `js/truth-dare.js` — `TRUTHS` (each: `q` + 4 `options` she picks from) |
| Truth/Dare game lists | `js/truth-dare.js` — `DARES` array |
| Mawuli's WhatsApp number | `js/media.js` — `XMAS_CONFIG.whatsappNumber` (international format, digits only) |
| Quiz questions & answers | `js/love-games.js` — `WHO_KNOWS` |
| "Complete my sentence" prompts + replies | `js/love-games.js` — `SENTENCES` |
| This-or-That cards | `js/love-games.js` — `THIS_OR_THAT` |
| The Christmas letter | `index.html` — the `<article class="letter-paper">` in the gift section |
| Background music | drop a file at `assets/music/christmas.mp3` (see guide below) |
| Memory photos | drop photos at `assets/images/memory-1.jpg` … `memory-4.jpg` |
| Voice notes | `assets/audio/` (ready for future voice-message features) |

### Music
Place an mp3 named exactly **`christmas.mp3`** in `assets/music/`. The ♪ button (bottom-right) plays/pauses it. If no file exists, the app still works perfectly — the button just explains where to add one. (Audio never autoplays silently; browsers require a tap, and the *Start* button counts as that tap.)

### Photos
Save your favourite couple photos as `memory-1.jpg`, `memory-2.jpg`, `memory-3.jpg`, `memory-4.jpg` in `assets/images/`. They appear automatically in the Memory Challenge; until then, pretty illustrated placeholders show instead.

## Project structure

```
christmas-with-elinam/
├── index.html              # all 9 screens (welcome … finale)
├── assets/
│   ├── images/             # memory-1.jpg … memory-4.jpg (optional)
│   ├── music/              # christmas.mp3 (optional)
│   ├── audio/              # voice recordings (future)
│   └── videos/             # video memories (future)
├── css/
│   ├── style.css           # tokens, per-section themes, components
│   ├── animations.css      # keyframes + reduced-motion handling
│   └── responsive.css      # breakpoints (phones, tablets, desktop)
├── js/
│   ├── app.js              # welcome, love question, verification, contract, finale
│   ├── navigation.js       # screen manager, hash routing, progress dots
│   ├── truth-dare.js       # Truth or Dare game (3 challenges/session)
│   ├── love-games.js       # quiz · complete-my-sentence · this-or-that · memory flip cards
│   ├── gift.js             # gift-box opening sequence + letter reveal
│   └── media.js            # snowfall, heart bursts, toasts, music controller
└── README.md
```

## Design notes

Each screen has its own visual world: burgundy/gold welcome, emerald love question, deep-purple verification, royal-blue Truth or Dare, teal-and-plum games hub, warm cream/rose-gold contract, emerald-and-red gift, and a burgundy-gold finale — with snowfall, Christmas lights and floating hearts throughout.

- Fully responsive, touch-friendly (≥48px targets), works on small Android screens up to desktop.
- `prefers-reduced-motion` is respected (snow/animations calm down).
- Progress is kept only on-device (`localStorage`): Truth-or-Dare completions, sentence answers, contract signature. Nothing is uploaded anywhere.
- Missing music/photos degrade gracefully — no broken buttons, no dead ends.

## Roadmap

- **Phase 1 (this):** the web app above.
- **Phase 2:** Vercel deployment (above).
- **Phase 3 (later, after approval):** wrap with Capacitor → Android APK with custom icon/splash, offline bundled assets, back-button handling.

---

*Christmas With Elinam ❤️ — Created with love by Mawuli.*
