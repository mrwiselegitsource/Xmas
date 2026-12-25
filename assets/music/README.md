# Music folder 🎵

The site keeps playing even with **no files here yet** (gentle Bensound
defaults stream in as fallback). Add your own songs and they take over
automatically — no code changes needed.

## The six page songs (upload these names exactly)

Screens are grouped so music flows without restarting mid-journey:

| File name (exact) | Plays on | Pick a song that feels like… |
|---|---|---|
| `page-welcome.mp3` | Welcome + Intro | a warm Christmas morning opening |
| `page-love.mp3` | "Do you love me?" + Verification | sweet & playful |
| `page-truthdare.mp3` | Truth or Dare | upbeat, a little cheeky 🔥 |
| `page-games.mp3` | Games hub | light & bouncy 🎮 |
| `page-contract.mp3` | Love Contract | gentle, tender piano 💍 |
| `page-finale.mp3` | Gift reveal + **Finale** | **"We Wish You a Merry Christmas"** goes here 🎄 |

Plus the couple's own song:

| `christmas.mp3` | **Our music ❤️** mode (♪ button) — plays through every page |

## How to upload from GitHub (works on Vercel ✔️)

Files committed in this folder are deployed and served by Vercel like any
other static file — yes, it works when hosted.

1. Open the repo on **github.com** → click the **`assets/music`** folder.
2. Click **Add file → Upload files**.
3. Drag your MP3s in — rename each one to the exact names in the table
   above *before* uploading (e.g. your "We Wish You a Merry Christmas"
   download becomes `page-finale.mp3`).
4. Commit directly to `main`. Vercel redeploys, and the new songs play.

Tips: keep each file under ~10 MB (GitHub's web uploader allows 25 MB per
file); 128 kbps MP3 is plenty and loads fast on phones. Can't decide which
song fits a slot? Play the first 15 seconds of each — opening = calm,
Truth or Dare = energetic, finale = the big merry one.

## 🎼 Full AI music prompt — copy, paste & generate

Give this to Suno, Udio, or any AI music generator. It is written to make a
short, warm, romantic Christmas loop for this website:

> Create a short romantic Christmas love song (60–90 seconds, instrumental
> or with very soft vocals) titled "Christmas With Elinam". Mood: warm,
> cozy, joyful and intimate — like a quiet evening by Christmas lights with
> the person you love most. Instrumentation: soft piano melody first, then
> gentle acoustic guitar, a warm strings pad, very light sleigh bells and a
> soft shaker. No heavy drums, no trap beat, no sad or dark mood. Tempo
> about 72 BPM, major key, clean modern production. If vocals are included:
> one clear, tender male voice singing simple, original lines thanking his
> girlfriend for being in his life this Christmas, her smile making ordinary
> days bright, and hoping for many more Christmases together — sweet and
> personal, not cheesy, no copied lyrics. Structure: 5-second piano intro,
> verse, chorus, then a gentle outro that loops smoothly back to the intro.
> Phone-friendly mix, gentle volume, something a couple would love to hear
> softly in the background while opening a surprise.

**Negative prompt (if the tool has one):**
> sad, depressing, minor-key darkness, heavy drums, beat drops, loud choir,
> rock guitars, robotic autotune voices, copyrighted melodies, licensed songs

**Settings tips**
- Turn **Instrumental ON** if you don't want singing (best for a website loop).
- Generate 2–3 versions and pick the warmest one — trust your ears.
- A looping 60–90 second file is perfect (the site loops it automatically).
- Download as **MP3** if you can; keep it under ~4 MB.

## 📤 Sending the finished song to be installed for you

You don't need to upload it to the website yourself. Just **attach the
downloaded MP3 file in the Arena chat** and say *"music for the website"* —
it will be renamed to `christmas.mp3`, placed in this folder
(`assets/music/`), committed, and ready to deploy. (Or place it here
yourself with exactly that filename.)
