# VeyRa: 3-minute video pitch script

**3-minute video pitch script** · Team Methamorphosis · Aethermind 2026, Round 1 · Category 2.2 Medical & Healthcare · SDG target 3.8

**Record from:** the simulation at [atef-ui.github.io/veyra/#simulation=0&clean](https://atef-ui.github.io/veyra/#simulation=0&clean). It plays the whole video by itself, so nobody clicks during the take. You just talk.
**Length:** 2:58, so it stays under the 3:00 limit. Upload to YouTube as Unlisted.
**Speakers:** A does the intro, the SDG part and the close. B does Rahima's story, the pharmacy and the tech. With one speaker, A reads everything.
**How to read it:** explain VeyRa the way you'd explain it to a friend, not like a presentation. Short sentences, a pause at every full stop, and say "VeyRa" the same way every time (agree on it first).
**Timing:** the times below are when the simulation changes the screen. Start each line when you see the change. If you finish early, stay quiet until the next change.

The same script is in the team's Google Doc. Scene list, controls and recording tips: [`simulation.md`](simulation.md).

## How to record

1. Open [atef-ui.github.io/veyra/#simulation=0&clean](https://atef-ui.github.io/veyra/#simulation=0&clean) in Chrome and go full screen.
2. Start the screen recorder at 1080p, then press Space.
3. Talk along while it plays, or record the voice afterwards and line it up in editing. The chapters start at 0:00, 0:30, 1:35, 1:48, 2:25 and 2:45.
4. For a camera corner, film Speaker A during the intro (0:00–0:30) and the close (2:45–2:58).
5. Lost your place? Press H to bring the controls back, or Space to pause.

## How the script follows the rulebook (section 3.3)

| Time | The rulebook asks for | What's on screen |
|---|---|---|
| 0:00–0:30 Introduction | Team name, product name, main problem | Title card, then the 48-second visit, 46% illegible prescriptions and the cost to families |
| 0:30–2:25 How it works & tech | How the product works, system architecture, technology used | Rahima's app (0:30), the e-pharmacy dashboard (1:35), then one handwritten line traced through the whole pipeline, with the stack (1:48) |
| 2:25–2:45 UN Goal (SDG) | How the product helps the chosen SDG target number | SDG 3 tile, target 3.8, indicator 3.8.2 and the three things we'll measure |
| 2:45–3:00 Future plan | How it launches in the market and grows | Roadmap, who pays, end card. The video ends at 2:58 |

## 0:00–0:30 · Introduction (Speaker A)

| Time | On screen | Say |
|---|---|---|
| 0:00 | Title card: VeyRa, Team Methamorphosis, SDG 3.8 | Hi, we're team Methamorphosis, and this is VeyRa. You take a photo of a handwritten prescription, and VeyRa tells you, in Bangla, what the doctor wrote. |
| 0:09 | A prescription writes itself on screen. "48 sec" counts up. | In Bangladesh, a doctor's visit lasts 48 seconds. On average. |
| 0:14 | 46% of the dots turn red | You walk out with a slip like this. In one study of 900 prescriptions, almost half were illegible. |
| 0:21 | "Which medicine is Mon~s?" | So what is "Mon-something 10"? Nobody's sure. The pharmacy guesses. |
| 0:24 | ~¾ of out-of-pocket health spending is medicines | A wrong guess means the wrong medicine, or the same one bought twice. And the family pays for it. |

*Did the pharmacist interviews? Swap the 0:21 line for what you heard, for example: "A pharmacist in Mirpur told us X out of every 10 prescriptions need a guess." One real quote beats any statistic.*

## 0:30–1:35 · Rahima's prescription (Speaker B)

| Time | On screen | Say |
|---|---|---|
| 0:30 | Rahima's home screen. The cursor taps Photograph a prescription and the lines light up. | This is Rahima. She's 62, she lives in Rajshahi, and her grandson snaps her prescription on the family phone. |
| 0:37 | Results screen. The cursor points at the percentages. | VeyRa reads each line and checks it against medicines registered in Bangladesh. Every match gets a confidence score. |
| 0:45 | The amber card at 61% pulses. The cursor picks Monas 10. | This one? Only 61% sure. So VeyRa doesn't guess. It asks Rahima to check the box. |
| 0:51 | Fexo 120: "Duration — not written" | Here, the doctor never wrote how many days. VeyRa won't invent a number. It tells her to ask the pharmacist. |
| 1:00 | Red alert: same medicine twice | Rahima already takes Ace 500. Napa 500 is a different brand of the same paracetamol. VeyRa flags it before she doubles her dose. |
| 1:10 | Create schedule, then the morning and night plan | Then "1+0+1, khabar pore" becomes a simple plan: one in the morning, one at night, after food. Reminders come by app and SMS. |
| 1:19 | The voice reminder plays | (Stay quiet. The audio clip plays.) রহিমা আপা, এখন সার্জেল খাওয়ার সময়। নাস্তার আগে একটা। |
| 1:24 | Family view: 86% on time, a missed night dose | Her son Rafiq works in Dubai. For 149 taka a month, he sees whether Amma took her medicine, and gets an alert if she misses one. |

**The Bangla audio at 1:19:** the simulation plays the clip by itself (`assets/reminder-bn.m4a`, 4.7 seconds). It's an AI-generated voice made with Narakeet, so the label "AI-generated voice (TTS · Narakeet)" shows on screen while it plays, and the tool is listed in the README (rule 7.2). Stay quiet while it plays.

## 1:35–1:48 · Who pays first: e-pharmacies (Speaker B)

| Time | On screen | Say |
|---|---|---|
| 1:35 | E-pharmacy dashboard. Order #A-20418 arrives: "Reading…" | Who pays first? E-pharmacies. Right now their staff type up every prescription by hand. |
| 1:40 | Two green lines, two amber lines, "৳3 per prescription", "2 of 4 lines need a pharmacist" | With VeyRa, each upload arrives already read, for three taka. The pharmacist checks the two amber lines instead of typing all four. |

## 1:48–2:25 · Under the hood (Speaker B)

| Time | On screen | Say |
|---|---|---|
| 1:48 | Step 1: a blurry, tilted crop becomes a clean line | Quick look under the hood. OpenCV cleans up the photo, |
| 1:52 | Step 2: boxes drawn around each line | a line detector finds each medicine, |
| 1:56 | Step 3: the model's top guesses, with probability bars | and a handwriting model reads it. We'll fine-tune that model on Bangladeshi prescription data during the build round. |
| 2:02 | Step 4 (OURS): only registered brands survive; 61% sits under the 90% line | The rest is our own work, not a ChatGPT wrapper. The matcher only accepts registered brands. |
| 2:07 | Step 5 (OURS): "0+0+1 — ১ মাস" becomes a schedule | A Bangla dose parser reads "1+0+1". |
| 2:10 | Step 6 (OURS): safety check results | Safety rules catch missing doses and duplicates. |
| 2:14 | Step 7 (OURS): corrections become training data. The stack row appears. | Every correction becomes new training data. It runs on React, FastAPI, PyTorch and Postgres, on our own servers. |
| 2:20 | Step 8: reminders | On Demo Day we'll show our accuracy, including how often it's confidently wrong. |

## 2:25–2:45 · SDG target 3.8 (Speaker A)

| Time | On screen | Say |
|---|---|---|
| 2:25 | SDG 3 tile, target 3.8 | Our goal is SDG target 3.8: medicines people can afford and trust. |
| 2:29 | The ~¾ ring and indicator 3.8.2 | About three-quarters of what families here pay out of pocket for health goes on medicines. Indicator 3.8.2 tracks that. |
| 2:35 | First measure appears | So we'll measure prescriptions read correctly, |
| 2:38 | Second measure | taka saved by catching duplicates, |
| 2:41 | Third measure | and doses taken on time. |

## 2:45–2:58 · Future plan (Speaker A)

| Time | On screen | Say |
|---|---|---|
| 2:45 | Roadmap: 0–3 months, pilot | We start in Dhaka with one e-pharmacy and ten pharmacies, |
| 2:48 | 3–12 months, grow | then sign more e-pharmacies and reach families abroad, |
| 2:50 | 12–36 months, scale, then who pays | then pharmacy chains across the country. |
| 2:53 | End card: VeyRa, links, team | VeyRa. Every prescription, understood. Thank you! |

## YouTube upload

**Title:** VeyRa: AI that reads Bangladesh's handwritten prescriptions and keeps patients safe | Team Methamorphosis | Aethermind 2026

**Description:** VeyRa reads handwritten Bangladeshi prescriptions, matches each medicine to registered brands, flags missing doses or durations, catches duplicate medicines, and sends Bangla reminders. Category 2.2 Medical & Healthcare, SDG target 3.8. Mockup and simulation: https://atef-ui.github.io/veyra/ · Code: https://github.com/Atef-ui/veyra · The mockup and simulation were built with AI assistance (Claude); all numbers shown in them are illustrative. VeyRa reads and reminds; it is not medical advice. All prescriptions shown are fictional.

**Visibility:** Unlisted.

## Lines to avoid

- That the model is already fine-tuned. Say "we'll fine-tune".
- That the numbers on screen (61%, 312 prescriptions, 71% auto-confirmed) are real results. They're illustrative until the build round.
- That voice calls work on feature phones. Reminders are app and SMS; voice calls are planned.
- Anything like "replaces the doctor", or dose advice.
- Any number that isn't in the pitch deck or the market research notes.

## Recording checklist

- If you did the interviews, swap in the real quote at 0:21.
- The Bangla voice clip is already in the simulation, labelled as AI-generated and listed in the README. Nothing to record.
- Rehearse once with the simulation playing, out loud, against the scene changes.
- Record at 1080p, full screen, with the mouse away from the bottom edge so the controls stay hidden.
- Check the final video is under 3:00 if you add anything in editing. Upload as Unlisted, test the link in a private window, and paste it into the README's "Video pitch" line.

## Sources for the spoken numbers

- 48-second doctor visit: Irving et al., BMJ Open, 2017.
- 46% of 900 prescriptions illegible: Haque et al., Journal of Applied Pharmaceutical Science, 2016.
- Medicines are about three-quarters of out-of-pocket health spending: analysis of HIES 2016–17, PLOS ONE, 2022.
- ৳3 per prescription, ৳149 a month and the pilot plan: pitch deck, slides 6 and 7 (prices still to be validated).

Full links: [`market-research.md`](market-research.md).
