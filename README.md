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
| Couple portraits (finale frames) | `assets/images/mawuli.jpg` + `assets/images/elinam.jpg` (monogram placeholders until added) |
| Her video (finale video box) | `assets/videos/her-video.mp4` — see `assets/videos/README.md` (upload via GitHub → commit to `main` → Vercel serves it; keep ≲20 MB) |
| Our song ("Our music" ♪ mode) | `assets/music/christmas.mp3` in `assets/music/` (same GitHub upload) |
| Voice notes | `assets/audio/` (ready for future voice-message features) |

### Music 🎵 — per-page tracks + "our song"

The site has a small music system (the **♪ button**, bottom-right, cycles three modes):

1. **Page music** — six of Mawuli's songs in `assets/music/` (`page-welcome.mp3` … `page-finale.mp3`, see that folder's README for the screen mapping — the *We Wish You a Merry Christmas* track belongs on the finale). It starts from the *Start* tap and **changes automatically as Elinam moves through the journey**. Until files are uploaded, gentle Bensound defaults stream in (credited on the finale) via the automatic fallback chain in `js/media.js` (`XMAS_CONFIG.pageMusic`).
2. **Our music ❤️** — Mawuli & Elinam's own song at `assets/music/christmas.mp3`. Tap ♪ once from page mode to switch to it; it then keeps playing across every page. **Easiest way to add it: attach the MP3 in the Arena chat and say "music for the website"** — it gets placed for you. Or drop the file in yourself with exactly that name — same for the six page songs: upload them on GitHub into `assets/music/` with the names in that folder's README table. Files in the repo are served by Vercel as static files, so yes, it works when hosted. (The full AI-generation prompt is also in `assets/music/README.md`.)
3. **Off** — tap ♪ again.

Every mode has an automatic fallback chain of URLs, so music keeps playing even if one link or file is missing. Replace any track URL in `js/media.js` with your own direct link or local file (e.g. `assets/music/page-welcome.mp3`) anytime. (Audio never autoplays before a tap — browsers require a gesture, and the *Start* button counts as that tap.)

### Photos
Save your favourite couple photos as `memory-1.jpg`, `memory-2.jpg`, `memory-3.jpg`, `memory-4.jpg` in `assets/images/`. They appear automatically in the Memory Challenge; until then, pretty illustrated placeholders show instead.

### 💌 "Write to Mawuli" — WhatsApp messages with a coded activity report

After the intro, Elinam always has a **💌 Write to Mawuli** button (bottom-left). She can write a message at any point — after a Truth answer, a game, signing the contract, opening the gift… When she presses **Send to Mawuli**, WhatsApp opens with her message **plus a coded report of everything she did** (love-question taps, Truth answers, dare completions, game results, contract signing, gift opening). The report is scrambled (ROT13 of Base64) so nobody else can easily read it.

**Put your WhatsApp number in `js/media.js`** (top, `XMAS_CONFIG.whatsappNumber`), in international format with digits only — e.g. Ghana: `"233241234567"`. Then her message goes straight to your chat. Leave it empty (`""`) and WhatsApp just asks her to pick your contact.

**How you (Mawuli) read a coded report (easiest):** open **`/decode.html`** on your deployed site (e.g. `https://xmas-for-babe.vercel.app/decode.html` — bookmark it; it's deliberately not linked in the app), paste the whole XMAX1 block, tap **Decode** — her message and every activity appear in order. Or open the site, press F12 (or "Inspect"), go to the **Console**, and run:

```js
XmasLog.decodeReport(`XMAX1:...paste the whole coded block you received...`)
```

It returns a tidy object with her message and every activity. (Or ask your AI assistant to decode it for you.)

Everything is saved on Elinam's device first (`localStorage`, key `elina-activity-log-v1`) — nothing is sent anywhere until *she* presses Send. The small **Copy coded message** button is a fallback for pasting the same payload anywhere else.

### 🔊 Sounds

Every button plays a short, professional UI **click** — Kenney's CC0 recorded mouse-click (`mouseclick1`, trimmed), bundled at `assets/audio/click.wav` (license in `assets/audio/KENNEY-CC0-LICENSE.txt`, original pack: https://kenney.nl/assets/ui-audio), with a synthesized WebAudio fallback if the file can't play. Want a different click? Send a sound file or a download link in chat and it can be swapped in. The love question keeps dedicated sounds: **NO** gets a classic error buzz and **YES** a happy chime (WebAudio — no extra files needed).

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
