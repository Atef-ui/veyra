# VeyRa: AI that reads Bangladesh's handwritten prescriptions and keeps patients safe

**Every prescription, understood.** Photograph a handwritten prescription. VeyRa reads it, matches each medicine against Bangladesh's registered brands, flags a dose or duration the doctor left out instead of guessing, warns when the same generic is prescribed twice, and turns "1+0+1, খাবার পরে" into Bangla reminders.

VeyRa is a reading and reminder assistant. It does not diagnose or give dose advice.

Team **Methamorphosis** · submission for **Aethermind 2026 — National Innovation Challenge** (BRAC University Computer Club).
Category: **2.2 Medical & Healthcare** · SDG target: **3.8** (access to safe, effective medicines)

| | |
|---|---|
| ▶ **3-minute simulation** | https://atef-ui.github.io/veyra/#simulation |
| 🔗 Clickable mockup | https://atef-ui.github.io/veyra/ |
| 📄 Pitch deck | https://drive.google.com/file/d/1ZqY7Aq1JGEhjJ2Fsabi05C6GzSeaRKpk/view |
| 🎬 Video pitch | _add YouTube link_ |

[![The VeyRa simulation: one handwritten line traced through the pipeline](assets/screenshots/08-lexicon.png)](https://atef-ui.github.io/veyra/#simulation)

---

## Round 1 status: static mockup and scripted simulation only

Under rule 5.3, this repository contains **only a static frontend and documentation** until **11 December 2026, 12:00 PM**. There is no backend, database, API or AI/ML code.

- `index.html` is a clickable mockup. Its JavaScript only switches screens and language.
- `sim/sim.js` plays a **pre-written** 3-minute timeline on top of the mockup. It moves a fake cursor, shows and hides elements and switches phone screens. It reads no image, matches no medicine and computes nothing. Every name, percentage and schedule is hard-coded and illustrative, and the screen says so.

---

## The idea in 3 minutes

The simulation tells the whole story with one patient, one prescription and one handwritten line. It follows the rule 3.3 time plan, so the video can be recorded straight from it. Click any picture to open it.

| | |
|---|---|
| **0:00 · The problem.** A 48-second visit ends with a slip nobody can read. 46% of 900 prescriptions were illegible.<br>[![Problem](assets/screenshots/01-problem.png)](https://atef-ui.github.io/veyra/#simulation=27) | **0:30 · Snap.** Rahima, 62, in Rajshahi. Her grandson photographs the prescription and every line is located.<br>[![Scan](assets/screenshots/02-scan.png)](https://atef-ui.github.io/veyra/#simulation=36) |
| **0:45 · Not sure? It asks.** "Mon~s 10" is matched at only 61%, so VeyRa asks instead of guessing.<br>[![Unsure line](assets/screenshots/03-unsure.png)](https://atef-ui.github.io/veyra/#simulation=50) | **1:00 · Duplicate caught.** Napa 500 and her current Ace 500 are both paracetamol.<br>[![Duplicate](assets/screenshots/04-duplicate.png)](https://atef-ui.github.io/veyra/#simulation=68) |
| **1:19 · Bangla reminder.** "1+0+1, খাবার পরে" becomes a morning and night plan, by app and SMS.<br>[![Voice reminder](assets/screenshots/05-voice.png)](https://atef-ui.github.io/veyra/#simulation=83) | **1:24 · Family plan.** Her son in Dubai sees missed doses for ৳149 a month.<br>[![Family](assets/screenshots/06-family.png)](https://atef-ui.github.io/veyra/#simulation=93) |
| **1:35 · E-pharmacies pay.** Uploads arrive pre-read; the pharmacist checks only the amber lines.<br>[![Pharmacy](assets/screenshots/07-pharmacy.png)](https://atef-ui.github.io/veyra/#simulation=106) | **1:48 · Under the hood.** One line traced through all eight pipeline steps.<br>[![Safety checks](assets/screenshots/09-safety.png)](https://atef-ui.github.io/veyra/#simulation=133) |
| **2:25 · SDG 3.8.** Medicines are about ¾ of out-of-pocket health spending. Three things we'll measure.<br>[![SDG](assets/screenshots/10-sdg.png)](https://atef-ui.github.io/veyra/#simulation=164) | **2:45 · Roadmap and who pays.** Dhaka pilot → e-pharmacy contracts → chains nationwide.<br>[![Roadmap](assets/screenshots/11-roadmap.png)](https://atef-ui.github.io/veyra/#simulation=172.9) |

How to play, pause, jump and record it: [`docs/simulation.md`](docs/simulation.md).

---

## The problem

- The average primary-care consultation in Bangladesh is about **48 seconds** (Irving et al., BMJ Open 2017).
- In a survey of 900 outpatient prescriptions, **46%** had illegible handwriting (Haque et al., 2016).
- Medicines are about **three-quarters** of household out-of-pocket health spending (PLOS ONE 2022).
- The same generic is sold under many brand names, so a patient can be prescribed the same medicine twice without anyone noticing.

Full sources: [`docs/market-research.md`](docs/market-research.md).

## Who uses it, and who pays

```mermaid
flowchart LR
    P["👵 Patient<br/>(free app)"] -- photo of prescription --> V(("VeyRa"))
    F["👪 Family member<br/>abroad"] -- "৳149 / month" --> V
    V -- "Bangla reminders<br/>app · SMS" --> P
    V -- "missed-dose alerts" --> F
    E["🏥 E-pharmacy /<br/>pharmacy chain"] -- "৳3 per prescription (API)" --> V
    V -- "pre-read prescriptions<br/>only uncertain lines to review" --> E
    C["💊 Pharmacy counter"] -- "৳499 / month" --> V
```

Prices are assumptions to validate in the pilot (pitch deck, slide 6). The core app is free for patients, and patient data is never sold.

## A patient's journey

```mermaid
sequenceDiagram
    autonumber
    actor R as Rahima (patient)
    participant A as VeyRa app
    participant S as VeyRa server (own hosting)
    actor Ph as Pharmacist
    actor Son as Son (family plan)
    R->>A: Photograph handwritten prescription
    A->>S: Upload (after consent)
    S->>S: Read lines, match registered brands, parse 1+0+1
    S->>S: Safety checks: missing dose/duration, duplicate generic
    S-->>A: 3 lines confident, 1 line at 61%, 1 duration missing, 1 duplicate
    A->>R: "Which one is it?" (Monas 10 / Montene 10)
    R->>A: Taps Monas 10 (saved as a new labelled sample)
    A->>R: ⚠ Napa 500 = Ace 500 (paracetamol). Ask your pharmacist
    R->>Ph: Asks about the duplicate and the missing duration
    A->>R: Bangla reminders, morning and night
    A-->>Son: Weekly on-time rate, alert if a dose is missed
```

## How it will work (built in the 11–20 December build round)

```mermaid
flowchart LR
    A["📷 Photo"] --> B["1 · Pre-process<br/>OpenCV"]
    B --> C["2 · Line detection<br/>pretrained detector"]
    C --> D["3 · Handwriting model<br/>to be fine-tuned on BD data"]
    D --> E["4 · Lexicon matching<br/>brand DB + confidence"]
    E --> F["5 · Sig parser<br/>1+0+1, Bangla numerals"]
    F --> G["6 · Safety checks<br/>missing info · duplicates"]
    G --> H{"confidence ≥ 90%?"}
    H -- yes --> J["8 · Reminders<br/>app · SMS · voice later"]
    H -- no --> I["7 · Human confirm<br/>patient or pharmacist"]
    I --> J
    I -. "correction = new training sample" .-> D
    classDef ours fill:#E2F1EE,stroke:#0E7469,color:#0B5C54
    class E,F,G,I ours
```

Steps in green are ours, and they are why VeyRa is not a prompt wrapper:

| Component | What we build |
|---|---|
| Brand → generic database | Built and cleaned by us from the registered-medicine list. The core asset |
| Lexicon-constrained matching | Turns noisy handwriting guesses into a ranked list of **registered** medicines only, with a calibrated confidence that knows when to ask |
| Bangla sig parser | 1+0+1, Bangla numerals, "চলবে", mixed Bangla/English shorthand |
| Missing-info and duplicate checks | Deterministic rules from drug reference data, not an LLM's memory |
| Data flywheel | Every patient or pharmacist correction becomes a labelled training sample |

Planned stack: React PWA · FastAPI · PyTorch · OpenCV · RapidFuzz · PostgreSQL, on our own hosting. Details and the evaluation plan: [`docs/architecture.md`](docs/architecture.md).

**What we'll report on Demo Day:** top-1 and top-3 medicine-name accuracy on held-out prescriptions, the share auto-confirmed, the **confident-but-wrong rate**, missing-info detection, sig-parsing accuracy and pharmacist minutes saved.

## Impact: SDG target 3.8

Indicator 3.8.2 tracks households with large out-of-pocket health spending, and about three-quarters of that is medicines. VeyRa measures:

1. **Prescriptions read correctly**: top-1 accuracy and the confident-but-wrong rate
2. **Duplicates caught**: count, and taka saved per patient
3. **Doses taken on time**: on-time rate with reminders vs the first two weeks

## Roadmap

| 0–3 months | 3–12 months | 12–36 months |
|---|---|---|
| Demo Day MVP · pilot with 1 e-pharmacy + 10 pharmacies in Dhaka · publish accuracy | 2–3 e-pharmacy API contracts · family plan via diaspora channels · Chattogram, Rajshahi, Khulna | Pharmacy chains nationwide · plug into doctors' e-prescription tools · NGO health-worker programmes |

Build-round plan, day by day: [`docs/build-plan.md`](docs/build-plan.md).

## What's here

| Path | What |
|---|---|
| `index.html` | Bilingual (Bangla/English) clickable mockup: patient app, pharmacy dashboard, pipeline overview |
| `sim/` | The scripted 3-minute simulation (theatre mode) that plays on top of the mockup |
| `assets/screenshots/` | Stills from the simulation, used in this README |
| `docs/simulation.md` | Scene-by-scene timeline, controls and how to record the video from it |
| `docs/market-research.md` | Problem evidence, market size, alternatives, datasets, user interview guide, all with sources |
| `docs/architecture.md` | Planned AI pipeline and stack, evaluation plan, and why it isn't a prompt wrapper |
| `docs/build-plan.md` | Day-by-day plan for the 11–20 December build round |
| `docs/video-script.md` | 3-minute video script following the rule 3.3 time plan |
| `deck/` | Pitch deck source (HTML) and exported PDF |

Run locally: open `index.html` in a browser, or `index.html#simulation` for the simulation. No build step.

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
| Claude (Anthropic) | Drafting the static mockup, the scripted simulation, documentation, pitch deck layout and video script; desk research |
| Google Fonts (Hind Siliguri, Inter, Caveat) | Typography in the mockup, simulation and deck |
| Mermaid (rendered by GitHub) | Diagrams in this README |
| Narakeet (text-to-speech) | The Bangla voice reminder in the simulation (`assets/reminder-bn.m4a`). It is AI-generated and labelled on screen |

_Planned for the build round, and to be listed here as they are used:_ PyTorch, Hugging Face Transformers, OpenCV, RapidFuzz, FastAPI, PostgreSQL. Datasets: Doctor's Handwritten Prescription BD, RxHandBD, Image-to-Text Bilingual Dataset from Medical Prescriptions (licences to be checked before use).

Any AI-generated image, audio or video in our submissions will be labelled as such.

## License

[MIT](LICENSE)
