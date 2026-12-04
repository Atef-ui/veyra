# VeyRa: 3-minute video pitch script (rule 3.3 time plan)

**Team:** Methamorphosis
**Format:** screen recording of the deployed mockup (https://atef-ui.github.io/veyra/), with the speakers' faces in a corner for the intro and the close.
**Length:** 3:00 max, aim for 2:50. Upload to YouTube as **Unlisted**.
**Speakers:** **A** does the intro, SDG and close. **B** does the demo. With only one speaker, A reads everything.
**Pace:** about 140 words a minute. Each section's word count fits its time slot.
**Name:** agree on one way to say "VeyRa" before recording and use it every time.

Lines in quotes are spoken. **[Brackets]** say what to show or click.

> **Easiest way to record: the simulation.** Open https://atef-ui.github.io/veyra/#simulation=0&clean full screen, start recording and press `Space`. It plays the whole script below by itself, scene by scene, with the same timestamps, so nobody has to click during the take. Read the lines as the scenes change. Scene list, controls and recording tips: [`simulation.md`](simulation.md). The click-by-click instructions below are the manual fallback.

## How the script follows the rulebook

| Rule 3.3 slot | What the rulebook asks for | Where the script covers it |
|---|---|---|
| 0:00–0:30 Introduction | Team name, product name, main problem | Team Methamorphosis, VeyRa and its title, the 48-second visit and 46% illegible prescriptions |
| 0:30–2:25 How it works & tech | How the product works, system architecture, technology used | Demo of the patient flow and pharmacy dashboard (0:30–1:48), then the pipeline, the parts we build ourselves, and the stack (1:48–2:25) |
| 2:25–2:45 UN Goal (SDG) | How the product helps the chosen SDG target number | Target 3.8 and indicator 3.8.2, with three measurable numbers |
| 2:45–3:00 Future plan | How it launches in the market and grows | Dhaka pilot → e-pharmacy contracts and diaspora families → pharmacy chains nationwide |

---

## 0:00 – 0:30 · Introduction: team, product, problem (~72 words)

**[0:00–0:04 title card: "VeyRa: AI that reads Bangladesh's handwritten prescriptions and keeps patients safe" · Team Methamorphosis · Aethermind 2026.]**
**[Then Speaker A on camera. At 0:12, cut to a close-up of a real handwritten prescription with the patient's and doctor's details blurred.]**

**A:** "We're team Methamorphosis, and this is VeyRa: AI that reads Bangladesh's handwritten prescriptions and keeps patients safe.

The average doctor visit here lasts 48 seconds. The patient leaves with a handwritten slip, and in one study of 900 prescriptions, 46% were illegible. So the patient or the pharmacy guesses. A wrong guess means the wrong medicine, or the same medicine bought twice, paid for from the family's own pocket."

> **If you've done the interviews:** replace "So the patient or the pharmacy guesses." with a real line, for example: *"A pharmacist we spoke to in Mirpur said X of every 10 prescriptions need a guess."* That single sentence is worth more than any statistic.

---

## 0:30 – 2:25 · How it works, architecture & tech (~265 words + 4 s audio clip)

Before recording: open the mockup, stay on the **Patient app** tab and switch the language to **English**. On the review screen, scroll by putting the mouse over the phone.

### Part 1: how it works (0:30 – 1:48)

| Time | Click | Spoken |
|---|---|---|
| 0:30 | **[Click step 1, Home]**, then **step 2, Scan**: the lines light up one by one | **B:** "Meet Rahima, 62, in Rajshahi. Her grandson photographs her prescription on the family phone." |
| 0:37 | **[Click See results.]** Point the cursor at the percentages | **B:** "VeyRa reads each line and matches it only against medicines registered in Bangladesh. Every match gets a confidence score." |
| 0:45 | **[Hover the amber Mon?s 10 card, then click Monas 10.]** | **B:** "When it isn't sure, like this line at 61%, it doesn't guess. It asks." |
| 0:51 | **[Scroll down inside the phone to the Fexo 120 card, "Duration — not written".]** | **B:** "When the doctor didn't write how many days, VeyRa flags it and sends her to the pharmacist instead of inventing an answer." |
| 1:00 | **[Scroll back up to the red alert.]** | **B:** "Rahima already takes Ace 500. The new Napa 500 is the same drug, paracetamol. VeyRa catches the duplicate before she doubles her dose." |
| 1:10 | **[Scroll down, click Create schedule.]** | **B:** "It turns 1+0+1, *khabar pore*, into a morning and night plan, and reminds her in Bangla by app and SMS." |
| 1:19 | **[Click Hear the voice reminder]** and play the audio clip (see the note below) | 🔊 *"রহিমা আপা, এখন সার্জেল খাওয়ার সময়। নাস্তার আগে একটা।"* |
| 1:24 | **[Click step 5, Family.]** | **B:** "Her son Rafiq in Dubai pays 149 taka a month to see whether Amma took her medicine, and gets an alert when she misses a dose." |
| 1:35 | **[Switch to the Pharmacy dashboard tab.]** Point at the two amber lines on the right | **B:** "Our first paying customers are e-pharmacies. Today their staff type up every prescription. Our API pre-reads each one for three taka, so they only check the amber lines." |

### Part 2: architecture & technology (1:48 – 2:25)

| Time | Click | Spoken |
|---|---|---|
| 1:48 | **[Switch to the How it works tab.]** Move the cursor along the pipeline from Photo | **B:** "Now the architecture. The photo is cleaned up with OpenCV. A line detector finds each medicine, and a handwriting model, which we fine-tune in the build round on public Bangladeshi datasets, reads it." |
| 2:02 | **[Point at Brand-lexicon matching, Dose parser, Missing-info check, Duplicate-generic check.]** | **B:** "Then come the parts we build ourselves, and why this isn't a ChatGPT wrapper: a brand-to-generic database, a matcher with confidence scores, a Bangla dose parser, and the safety checks." |
| 2:13 | **[Point at the Safety & privacy card.]** | **B:** "It runs on React, FastAPI, PyTorch and Postgres, on our own servers, so real prescriptions never reach outside AI services. We'll publish our accuracy, including how often it's confidently wrong." |
| 2:25 | | |

**The audio clip:** the button in the mockup only animates and plays no sound. Have a teammate record the Bangla line and add it while editing, or save it as `assets/reminder-bn.mp3` and the simulation plays it at 1:19 by itself. If you use a text-to-speech voice instead, put a caption on screen, "AI-generated voice (TTS)", and list the tool in the README (rule 7.2).

---

## 2:25 – 2:45 · UN SDG (~40 words)

**[Show the SDG 3 icon with the text "Target 3.8 · Indicator 3.8.2". Or zoom into the SDG 3.8 card on the How it works tab.]**

**A:** "VeyRa supports SDG target 3.8: safe, affordable medicines. Medicines are three-quarters of families' out-of-pocket health spending, which indicator 3.8.2 tracks. We'll measure prescriptions read correctly, taka saved by catching duplicates, and doses taken on time."

---

## 2:45 – 3:00 · Future plan (~30 words)

**[Speaker A, or the whole team, on camera. End card: the full title, mockup URL, repo URL, "Team Methamorphosis", and the small line "Reads and reminds · not medical advice".]**

**A:** "We launch with one e-pharmacy and ten pharmacies in Dhaka, grow through e-pharmacy contracts and families abroad, then reach pharmacy chains nationwide. VeyRa: every prescription, understood. Thank you."

---

## YouTube upload

**Title:** VeyRa: AI that reads Bangladesh's handwritten prescriptions and keeps patients safe | Team Methamorphosis | Aethermind 2026

**Description:**
> VeyRa reads handwritten Bangladeshi prescriptions, matches each medicine to registered brands, flags missing doses or durations, catches duplicate medicines, and sends Bangla reminders. Category 2.2 Medical & Healthcare · SDG target 3.8.
> Mockup: https://atef-ui.github.io/veyra/
> Code: https://github.com/Atef-ui/veyra
> VeyRa reads and reminds; it is not medical advice. All prescriptions shown are fictional or used with consent.

**Visibility:** Unlisted.

---

## What the script deliberately does NOT say
- That the model is already fine-tuned. It says "we fine-tune in the build round".
- That voice calls work on feature phones. The reminders are app and SMS; voice calls are on the roadmap.
- Anything like "replaces the doctor" or dose advice.
- Any number that isn't in the deck or `market-research.md`.

## Recording checklist
- [x] Team name: Methamorphosis
- [ ] If you did the interviews, swap in the real quote
- [ ] Blur all patient and doctor details on the real prescription shot
- [ ] Record the Bangla audio line, or label the TTS clip as AI-generated and list the tool in the README
- [ ] Do one rehearsal against a timer. Each section must end on or before its timestamp
- [ ] Record at 1080p, zoomed to 125% so the phone mockup text is readable
- [ ] Check total length under 3:00. Upload as Unlisted, test the link in a private window, and paste it into the README's "Video pitch" line

## Sources for the spoken numbers
- 48 seconds: Irving et al., *BMJ Open* 2017
- 46% of 900 prescriptions illegible: Haque et al., *J. Applied Pharmaceutical Science*, 2016
- Medicines are ~¾ of out-of-pocket health spending: HIES 2016–17 analysis, *PLOS ONE* 2022
- ৳3 per prescription, ৳149 a month, and the pilot plan: pitch deck, slides 6–7 (prices still to be validated)

Full links are in [`market-research.md`](market-research.md).
