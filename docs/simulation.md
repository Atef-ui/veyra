# The 3-minute simulation

**Open it:** https://atef-ui.github.io/veyra/#simulation (or the **▶ 3-min simulation** button on the mockup).

A full-screen, auto-playing walkthrough of the whole idea: problem → patient app → pharmacy dashboard → the AI pipeline step by step → SDG → roadmap and business model. It runs on top of the real mockup screens and follows the rule 3.3 time plan in [`video-script.md`](video-script.md), so the Round 1 video can be recorded straight from it.

> **Round 1 honesty note (rule 5.3).** The simulation is presentation code. `sim/sim.js` plays a hard-coded timeline: it shows and hides elements, moves a fake cursor and switches phone screens. Nothing is read, matched or computed. Every value is illustrative, and a badge on screen says so. The real pipeline is built from 11 December.

## Controls

| Key | Action |
|---|---|
| `Space` | Play / pause |
| `←` `→` | Previous / next step |
| `1`–`6` | Jump to a chapter |
| `C` | Captions on/off |
| `H` | Hide or show the control bar (for recording). While hidden, the bar also comes back when you pause and move the mouse, or when you move the mouse to the bottom edge |
| `R` | Restart from 0:00 and play |
| `Esc` | Back to the mockup |

The control bar fades while playing; move the mouse to bring it back. Click the timeline to jump anywhere.

## Links that open in a given state

| Link | Opens |
|---|---|
| `#simulation` | Start screen, press ▶ |
| `#simulation=75` | Paused at 1:15 |
| `#simulation=0&clean` | Paused at 0:00, no controls, no captions: ready to record |
| `#simulation=0&clean&play` | Same, and starts playing immediately |
| `#simulation=0&play` | Plays from 0:00 with controls and captions |

## Scene by scene

Total length **2:58**, so the video stays under the 3:00 limit.

| Time | Chapter | On screen | Spoken (from the video script) |
|---|---|---|---|
| 0:00 | 01 Introduction | Title card: VeyRa, team, category, SDG 3.8 | "We're team Methamorphosis, and this is VeyRa…" |
| 0:09 | | Handwritten prescription writes itself; **48 sec** counts up | "The average doctor visit here lasts 48 seconds." |
| 0:14 | | **46%** dot grid fills (46 of 100 red) | "…46% were illegible." |
| 0:21 | | "Which medicine is Mon~s? For how many days is Fexo?" | "So the patient or the pharmacy guesses." |
| 0:24 | | **~¾** of out-of-pocket spending is medicines | "A wrong guess means the wrong medicine…" |
| 0:30 | 02 How it works | Rahima's home screen; cursor taps *Photograph a prescription*; lines light up one by one | "Meet Rahima, 62, in Rajshahi…" |
| 0:37 | | *See results*; cursor points at the confidence scores | "…matches it only against medicines registered in Bangladesh…" |
| 0:45 | | Amber card pulses at 61%; cursor picks **Monas 10** | "When it isn't sure… It asks." |
| 0:51 | | Phone scrolls to Fexo 120: *Duration — not written* | "…flags it and sends her to the pharmacist…" |
| 1:00 | | Red duplicate alert: Ace 500 = Napa 500 = paracetamol | "Rahima already takes Ace 500…" |
| 1:10 | | *Create schedule* → morning/night plan | "It turns 1+0+1, khabar pore, into…" |
| 1:19 | | Voice reminder plays; Bangla line shown large | 🔊 "রহিমা আপা, এখন সার্জেল খাওয়ার সময়। নাস্তার আগে একটা।" |
| 1:24 | | Family view: 86% on time, missed night dose highlighted | "Her son Rafiq in Dubai pays 149 taka a month…" |
| 1:35 | 03 For pharmacies | E-pharmacy dashboard; order #A-20418 arrives, "Reading…", then 61% Review | "Our first paying customers are e-pharmacies…" |
| 1:40 | | Pre-read lines: 2 green, 2 amber; "API · ৳3 per prescription"; "2 of 4 lines need a pharmacist" | "Our API pre-reads each one for three taka…" |
| 1:48 | 04 Architecture & tech | Pipeline step 1 lights up: blurry, tilted crop → cleaned line | "Now the architecture… OpenCV." |
| 1:52 | | Step 2: four line boxes drawn on the prescription | "A line detector finds each medicine," |
| 1:56 | | Step 3: top-k guesses with probability bars | "…a handwriting model, which we fine-tune in the build round…" |
| 2:02 | | Step 4 (ours): only registered brands survive; 61% sits below the 90% auto-confirm line | "Then come the parts we build ourselves… not a ChatGPT wrapper…" |
| 2:07 | | Step 5 (ours): "0+0+1 — ১ মাস" → structured schedule | "a Bangla dose parser," |
| 2:10 | | Step 6 (ours): safety check results for the whole prescription | "and the safety checks." |
| 2:14 | | Step 7 (ours): correction → training sample flywheel; stack row and "own servers" | "It runs on React, FastAPI, PyTorch and Postgres…" |
| 2:20 | | Step 8: reminders | "We'll publish our accuracy, including how often it's confidently wrong." |
| 2:25 | 05 SDG target 3.8 | SDG 3 tile, indicator 3.8.2, ~¾ ring, three measures | "VeyRa supports SDG target 3.8…" |
| 2:45 | 06 Future plan | Roadmap columns appear one by one, then who pays (৳3 · ৳499 · ৳149 · free for patients) | "We launch with one e-pharmacy and ten pharmacies in Dhaka…" |
| 2:53 | | End card: VeyRa, links, team, "not medical advice" | "VeyRa: every prescription, understood. Thank you." |

## Recording the video from it

1. Open `https://atef-ui.github.io/veyra/#simulation=0&clean` in Chrome, full screen (`Ctrl/Cmd + Shift + F` or F11). The stage scales to any 16:9 screen.
2. Start the screen recorder (OBS, or the built-in recorder) at 1080p.
3. Press `Space`. Speakers read the script along with the scene changes; the timings match `video-script.md`.
4. Want captions in the video? Leave out `&clean`, then press `H` to hide only the controls.
5. Record the voice separately if that's easier. The chapter starts (0:00, 0:30, 1:35, 1:48, 2:25, 2:45) are fixed, so the narration lines up in the edit.
6. Optional: put the camera in a corner for the intro (0:00–0:30) and close (2:45–2:58).

**The Bangla audio clip.** The voice-reminder button only animates. Save a recording of the line as `assets/reminder-bn.mp3` and the simulation plays it at 1:19 automatically. If it's a text-to-speech voice, label it "AI-generated voice (TTS)" on screen and list the tool in the README (rule 7.2).

## Editing the simulation

- Timeline, captions and actions: the `B` array in [`../sim/sim.js`](../sim/sim.js). Each entry has a time in seconds, a caption and a `run()` that reveals things.
- Scene markup: the `SIMULATION` block near the end of [`../index.html`](../index.html). Elements with `data-k="…"` start hidden and are revealed by `k(scene, key)`.
- Styles: [`../sim/sim.css`](../sim/sim.css). The stage is designed at 1600×900 and scaled to fit.
