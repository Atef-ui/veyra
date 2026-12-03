# VeyRa: 3-minute video pitch script (rule 3.3 time plan)

**Format:** screen recording of the deployed mockup (https://atef-ui.github.io/veyra/), with the speakers' faces in a corner for the intro and the close.
**Length:** 3:00 max, aim for 2:50. Upload to YouTube as **Unlisted**.
**Speakers:** **A** does the intro, SDG and close. **B** does the demo. With only one speaker, A reads everything.
**Pace:** about 140 words a minute. Each section's word count fits its time slot.
**Name:** agree on one way to say "VeyRa" before recording and use it every time.

Lines in quotes are spoken. **[Brackets]** say what to show or click.

---

## 0:00 – 0:30 · Introduction: team, product, problem (~70 words)

**[Speaker A on camera. At 0:08, cut to a close-up of a real handwritten prescription with the patient's and doctor's details blurred.]**

**A:** "We're [TEAM NAME], and this is VeyRa. It reads handwritten prescriptions for Bangladesh.

The average doctor visit here lasts 48 seconds. The patient leaves with a handwritten slip, and in one study of 900 prescriptions, 46% were illegible. So the patient or the pharmacy guesses. A wrong guess means the wrong medicine, or the same medicine bought twice, paid for from the family's own pocket."

> **If you've done the interviews:** replace "So the patient or the pharmacy guesses." with a real line, for example: *"A pharmacist we spoke to in Mirpur said X of every 10 prescriptions need a guess."* That single sentence is worth more than any statistic.

---

## 0:30 – 2:25 · How it works & tech (~255 words + 4 s audio clip)

Before recording: open the mockup, stay on the **Patient app** tab and switch the language to **English**. On the review screen, scroll by putting the mouse over the phone.

| Time | Click | Spoken |
|---|---|---|
| 0:30 | **[Click step 1, Home]**, then **step 2, Scan**: the lines light up one by one | **B:** "Meet Rahima, 62, in Rajshahi. Her grandson photographs her prescription on the family phone. A handwriting model reads each line and suggests possible names." |
| 0:42 | **[Click See results.]** Point the cursor at the percentages | **B:** "This is what makes VeyRa more than a ChatGPT wrapper: we match those guesses only against our own database of medicines registered in Bangladesh, and every match gets a confidence score." |
| 0:55 | **[Hover the amber Mon?s 10 card, then click Monas 10.]** | **B:** "When it isn't sure, like this line at 61%, it doesn't guess. It asks." |
| 1:01 | **[Scroll down inside the phone to the Fexo 120 card, "Duration — not written".]** | **B:** "And when the doctor didn't write how many days to take something, VeyRa flags it and sends her to the pharmacist instead of inventing an answer." |
| 1:12 | **[Scroll back up to the red alert.]** | **B:** "Then the safety check. Rahima already takes Ace 500. The new Napa 500 is the same drug, paracetamol. VeyRa catches the duplicate before she doubles her dose." |
| 1:24 | **[Scroll down, click Create schedule.]** | **B:** "Our dose parser reads prescriptions the way they're written here: 1+0+1, *khabar pore*, Bangla numerals. It builds a morning and night plan and reminds her in Bangla, by app and by SMS." |
| 1:37 | **[Click Hear the voice reminder]** and play the audio clip (see the note below) | 🔊 *"রহিমা আপা, এখন সার্জেল খাওয়ার সময়। নাস্তার আগে একটা।"* |
| 1:42 | **[Click step 5, Family.]** | **B:** "Her son Rafiq works in Dubai. On the family plan, 149 taka a month, he sees whether Amma took her medicine and gets an alert when she misses a dose." |
| 1:54 | **[Switch to the Pharmacy dashboard tab.]** Point at the two amber lines on the right | **B:** "Our first paying customers are e-pharmacies, which today pay staff to type up every prescription. Our API pre-reads each one for three taka, so pharmacists only check the amber lines." |
| 2:07 | **[Switch to the How it works tab.]** Move along the pipeline, then point at the Safety & privacy card | **B:** "Under the hood: React, FastAPI, PyTorch and Postgres. In the build round we fine-tune the handwriting model and publish its accuracy, including how often it's confidently wrong. Real prescriptions never go to outside AI services." |
| 2:25 | | |

**The audio clip:** the button in the mockup only animates and plays no sound. Have a teammate record the Bangla line and add it while editing. If you use a text-to-speech voice instead, put a caption on screen, "AI-generated voice (TTS)", and list the tool in the README (rule 7.2).

---

## 2:25 – 2:45 · UN SDG (~40 words)

**[Show the SDG 3 icon with the text "Target 3.8 · Indicator 3.8.2". Or zoom into the SDG 3.8 card on the How it works tab.]**

**A:** "VeyRa supports SDG target 3.8: safe, affordable medicines. Medicines are three-quarters of families' out-of-pocket health spending, which indicator 3.8.2 tracks. We'll measure prescriptions read correctly, taka saved by catching duplicates, and doses taken on time."

---

## 2:45 – 3:00 · Future plan (~27 words)

**[Speaker A, or the whole team, on camera. End card: VeyRa logo, mockup URL, repo URL, and the small line "Reads and reminds · not medical advice".]**

**A:** "We'll pilot with one e-pharmacy and ten pharmacies in Dhaka, then Chattogram, Rajshahi and Khulna, then pharmacy chains nationwide. VeyRa: every prescription, understood. Thank you."

---

## What the script deliberately does NOT say
- That the model is already fine-tuned. It says "in the build round we fine-tune".
- That voice calls work on feature phones. The reminders are app and SMS; voice calls are on the roadmap.
- Anything like "replaces the doctor" or dose advice.
- Any number that isn't in the deck or `market-research.md`.

## Recording checklist
- [ ] Replace [TEAM NAME]. If you did the interviews, swap in the real quote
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
