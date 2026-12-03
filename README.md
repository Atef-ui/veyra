# VeyRa: AI that reads Bangladesh's handwritten prescriptions and keeps patients safe

**Every prescription, understood.** Photograph a handwritten prescription. VeyRa reads it, matches each medicine against Bangladesh's registered brands, flags a dose or duration the doctor left out instead of guessing, warns when the same generic is prescribed twice, and turns "1+0+1, খাবার পরে" into Bangla reminders.

VeyRa is a reading and reminder assistant. It does not diagnose or give dose advice.

Team **Methamorphosis** · submission for **Aethermind 2026 — National Innovation Challenge** (BRAC University Computer Club).
Category: **2.2 Medical & Healthcare** · SDG target: **3.8** (access to safe, effective medicines)

- 🔗 Live mockup: https://atef-ui.github.io/veyra/
- 📄 Pitch deck: https://drive.google.com/file/d/1ZqY7Aq1JGEhjJ2Fsabi05C6GzSeaRKpk/view
- 🎬 Video pitch: _add YouTube link_

---

## Round 1 status: static mockup only

Under rule 5.3, this repository contains **only a static frontend mockup and documentation** until **11 December 2026, 12:00 PM**. There is no backend, database, API or AI/ML code. All data shown in the mockup is illustrative. The JavaScript in `index.html` only switches screens and language.

## What's here

| Path | What |
|---|---|
| `index.html` | Static, bilingual (Bangla/English) clickable mockup: patient app, pharmacy dashboard, pipeline overview |
| `docs/market-research.md` | Problem evidence, market size, alternatives, datasets, user interview guide, all with sources |
| `docs/architecture.md` | Planned AI pipeline and stack, and why it isn't a prompt wrapper |
| `docs/build-plan.md` | Day-by-day plan for the 11–20 December build round |
| `docs/video-script.md` | 3-minute video script following the rule 3.3 time plan |
| `deck/` | Pitch deck source (HTML) and exported PDF |

Run locally: open `index.html` in a browser. No build step.

## The problem
- The average primary-care consultation in Bangladesh is about **48 seconds** (Irving et al., BMJ Open 2017).
- In a survey of 900 outpatient prescriptions, **46%** had illegible handwriting (Haque et al., 2016).
- Medicines are about **three-quarters** of household out-of-pocket health spending (PLOS ONE 2022).

Full sources: [`docs/market-research.md`](docs/market-research.md).

## Safety and privacy

- **Human in the loop.** Low-confidence lines are confirmed by the patient or a pharmacist. A missing dose or duration is flagged, never guessed. The patient is always told to check against the medicine box.
- **Not medical advice.** VeyRa reads and reminds. It does not diagnose, prescribe or change doses.
- **Data.** Health data is sensitive under Bangladesh's Personal Data Protection Ordinance 2025. VeyRa asks for consent before the first scan (a guardian for under-18s), keeps the minimum data, deletes photos after confirmation on request, and never sells patient data.
- **No outside AI APIs on real prescriptions.** Models run on our own hosting. Demos use fictional prescriptions, or real ones only with consent and personal details blurred.
- **Honest claims.** The handwriting model is fine-tuned during the build round. We will call it fine-tuned only once held-out accuracy, including the confident-but-wrong rate, is published in this repo.

Details: [`docs/architecture.md`](docs/architecture.md#privacy-safety-and-positioning).

## Team
| Name | University | Role |
|---|---|---|
| _Name_ | _University_ | Team lead |
| _Name_ | _University_ | ML |
| _Name_ | _University_ | Backend |
| _Name_ | _University_ | Frontend / design |

## AI tools and third-party resources used (rule 7.2)

| Tool / resource | Used for |
|---|---|
| Claude (Anthropic) | Drafting the static mockup, documentation, pitch deck layout and video script; desk research |
| Google Fonts (Hind Siliguri, Inter, Caveat) | Typography in the mockup and deck |

_Planned for the build round, and to be listed here as they are used:_ PyTorch, Hugging Face Transformers, OpenCV, RapidFuzz, FastAPI, PostgreSQL. Datasets: Doctor's Handwritten Prescription BD, RxHandBD, Image-to-Text Bilingual Dataset from Medical Prescriptions (licences to be checked before use).

Any AI-generated image, audio or video in our submissions will be labelled as such.

## License

[MIT](LICENSE)
