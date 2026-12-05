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
| `M` | Narration on/off |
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

Total length **2:57.5**, the length of the team's recorded narration, so the video stays under the 3:00 limit. The narration (`assets/narration.m4a`) plays with the simulation; press `M` or the 🔊 button to turn it off.

| Time | Chapter | On screen | Spoken (opening words; full lines in [`video-script.md`](video-script.md)) |
|---|---|---|---|
| 0:00 | 01 Introduction | Title card: VeyRa, team, category, SDG 3.8 | "Hi, we're team Methamorphosis, and this is VeyRa…" |
| 0:10 | | Handwritten prescription writes itself; **48 sec** counts up | "In Bangladesh, a doctor's visit lasts 48 seconds. On average." |
| 0:14 | | **46%** dot grid fills (46 of 100 red) | "…almost half were illegible." |
| 0:20 | | "Which medicine is Mon~s? For how many days is Fexo?" | "So what is 'Mon-something 10'? Nobody's sure…" |
| 0:25 | | **~¾** of out-of-pocket spending is medicines | "A wrong guess means the wrong medicine…" |
| 0:30 | 02 How it works | Rahima's home screen; cursor taps *Photograph a prescription*; lines light up one by one | "This is Rahima. She's 62…" |
| 0:38 | | *See results*; cursor points at the confidence scores | "…checks it against medicines registered in Bangladesh…" |
| 0:45 | | Amber card pulses at 61%; cursor picks **Monas 10** | "This one? Only 61% sure…" |
| 0:52 | | Phone scrolls to Fexo 120: *Duration — not written* | "Here, the doctor never wrote how many days…" |
| 1:00 | | Red duplicate alert: Ace 500 = Napa 500 = paracetamol | "Rahima already takes Ace 500…" |
| 1:10 | | *Create schedule* → morning/night plan | "Then '1+0+1, khabar pore' becomes a simple plan…" |
| 1:18 | | Voice reminder plays; Bangla line shown large | 🔊 "রহিমা আপা, এখন সার্জেল খাওয়ার সময়। নাস্তার আগে একটা।" |
| 1:25 | | Family view: 86% on time, missed night dose highlighted | "Her son Rafiq works in Dubai…" |
| 1:33 | 03 For pharmacies | E-pharmacy dashboard; order #A-20418 arrives, "Reading…", then 61% Review | "Who pays first? E-pharmacies…" |
| 1:39 | | Pre-read lines: 2 green, 2 amber; "API · ৳3 per prescription"; "2 of 4 lines need a pharmacist" | "With VeyRa, each upload arrives already read, for three taka…" |
| 1:47 | 04 Architecture & tech | Pipeline step 1 lights up: blurry, tilted crop → cleaned line | "Quick look under the hood. OpenCV cleans up the photo," |
| 1:51 | | Step 2: four line boxes drawn on the prescription | "a line detector finds each medicine," |
| 1:54 | | Step 3: top-k guesses with probability bars | "and a handwriting model reads it. We'll fine-tune…" |
| 2:01 | | Step 4 (ours): only registered brands survive; 61% sits below the 90% auto-confirm line | "The rest is our own work, not a ChatGPT wrapper…" |
| 2:07 | | Step 5 (ours): "0+0+1 — ১ মাস" → structured schedule | "A Bangla dose parser reads '1+0+1'." |
| 2:10 | | Step 6 (ours): safety check results for the whole prescription | "Safety rules catch missing doses and duplicates." |
| 2:13 | | Step 7 (ours): correction → training sample flywheel; stack row and "own servers" | "Every correction becomes new training data…" |
| 2:19 | | Step 8: reminders | "On Demo Day we'll show our accuracy…" |
| 2:24 | 05 SDG target 3.8 | SDG 3 tile, indicator 3.8.2, ~¾ ring, three measures | "Our goal is SDG target 3.8…" |
| 2:42 | 06 Future plan | Roadmap columns appear one by one, then who pays (৳3 · ৳499 · ৳149 · free for patients) | "We start in Dhaka with one e-pharmacy and ten pharmacies…" |
| 2:51 | | End card: VeyRa, links, team, "not medical advice" | "VeyRa. Every prescription, understood. Thank you!" |

## Recording the video from it

1. Open `https://atef-ui.github.io/veyra/#simulation=0&clean` in Chrome, full screen (`Ctrl/Cmd + Shift + F` or F11). The stage scales to any 16:9 screen.
2. Start the screen recorder (OBS, or the built-in recorder) at 1080p.
3. Press `Space`. Speakers read the script along with the scene changes; the timings match `video-script.md`.
4. Want captions in the video? Leave out `&clean`, then press `H` to hide only the controls.
5. The narration is already in the simulation, so a plain screen recording with system audio gives the finished video. The chapters start at 0:00, 0:30, 1:33.5, 1:47, 2:24 and 2:42.
6. Optional: put the camera in a corner for the intro (0:00–0:30) and close (2:42–2:57).

**The narration.** `assets/narration.m4a` is the team's own recording, in six parts (one per chapter), trimmed and joined into one 2:57.5 track. While it plays, the simulation takes its clock from the audio, so picture and voice stay in step after a pause or a jump. The Bangla reminder at 1:18 is spoken in that recording; there is no AI-generated voice. To re-record a chapter, replace its stretch of the track at the same chapter start, or move the beat times in the `B` array in `sim/sim.js`.

## Editing the simulation

- Timeline, captions and actions: the `B` array in [`../sim/sim.js`](../sim/sim.js). Each entry has a time in seconds, a caption and a `run()` that reveals things.
- Scene markup: the `SIMULATION` block near the end of [`../index.html`](../index.html). Elements with `data-k="…"` start hidden and are revealed by `k(scene, key)`.
- Styles: [`../sim/sim.css`](../sim/sim.css). The stage is designed at 1600×900 and scaled to fit.
