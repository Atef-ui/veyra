# Planned system architecture

> Round 1 note: this is a design document only. Under rule 5.3, no backend, database, API or AI code exists in this repository before **11 Dec 2026, 12:00 PM**.

## Pipeline

```
 Phone photo
     │
     ▼
 1. Pre-processing      deskew, crop, contrast, blur/light check → "retake" (OpenCV)
     │
     ▼
 2. Line detection      pretrained text detector finds each medicine line
     │
     ▼
 3. Handwriting model   TrOCR / CRNN, to be fine-tuned on Bangladeshi prescription
     │                  datasets → top-k candidate strings per line
     ▼
 4. Lexicon matching    candidates constrained to the brand database
     │                  (edit distance + phonetic + strength/form agreement)
     │                  → brand, generic, strength, calibrated confidence
     ▼
 5. Sig parser          "1+0+1", "খাবার পরে", "৫ দিন", "চলবে" → structured schedule
     │
     ▼
 6. Safety checks       missing dose / frequency / duration (flagged, never guessed),
     │                  duplicate generic (within the prescription and against
     │                  the patient's current medicines), max daily dose.
     │                  Rules come from drug reference data, not from an LLM
     ▼
 7. Human confirm       low-confidence lines go to patient or pharmacist;
     │                  every correction is stored as a new labelled sample
     ▼
 8. Reminders           schedule → push notification with Bangla audio / SMS;
                        voice calls to feature phones once a telecom gateway is contracted
```

## Why this is not a prompt wrapper (rule 7.2)

| Component | Ours |
|---|---|
| Brand → generic database | Built and cleaned by us; the core asset |
| Handwriting recognition | To be fine-tuned on Bangladeshi doctors' handwriting in the build round. We only call it "fine-tuned" once held-out results beat the off-the-shelf baseline. Public data is small (78 word classes, 4,680 word images, 600 full prescriptions), so the matching and safety layers carry most of the value |
| Lexicon-constrained matching + confidence | Our own algorithm. It turns noisy OCR into a safe, ranked answer and knows when it is unsure |
| Bangla sig parser | Rule-based plus learned. Handles 1+0+1, Bangla numerals and mixed Bangla/English |
| Missing-info and duplicate-generic checks | Deterministic checks against the prescription and the patient's own history |
| Data flywheel | Human corrections become new training data |

A general-purpose vision-language model may be used as one candidate generator in step 3 on public datasets and test images only, and it would be listed in the README. Real patient prescriptions are never sent to an outside AI API. It never makes the final decision: step 4 does.

## Planned stack

| Layer | Choice | Why |
|---|---|---|
| Patient app | Progressive web app (React + Vite) | Works on low-end Android; no Play Store wait |
| Pharmacy dashboard | Same codebase, desktop layout | |
| API | Python FastAPI | ML ecosystem |
| ML | PyTorch, Hugging Face Transformers, OpenCV, RapidFuzz | |
| Database | PostgreSQL (Supabase) | Brand DB, patients, schedules |
| Reminders | Web push + local SMS/voice gateway | Voice calls reach feature phones |
| Hosting | Vercel (frontend), Hugging Face Space or a small GPU VM (model) | |

## Evaluation we will report on Demo Day

- Medicine-name accuracy (top-1 and top-3) on a held-out set of real prescription lines
- Share of lines auto-confirmed at ≥ 90% confidence, and the error rate within that share
- **Confident-but-wrong rate**: how often a line auto-confirmed at ≥ 90% is actually wrong. This is the number that matters most for safety
- Accuracy reported separately for name, strength (mg), dose and duration
- Missing-info detection: share of lines with a missing dose or duration that get flagged
- Sig-parsing accuracy on a hand-labelled set of 100 dose instructions
- Pharmacist minutes saved per prescription (timed against manual typing)
- End-to-end time from photo to schedule

## Privacy, safety and positioning

- **Law:** Bangladesh's Personal Data Protection Ordinance 2025 (gazetted November 2025) treats health data as sensitive and restricts cross-border transfer. Check the current text and any amendments before launch; we are not lawyers.
- **Consent:** a clear consent screen before the first scan; a guardian consents for users under 18.
- **Minimal data:** photos are stored encrypted and deleted after the patient confirms (configurable). Patients can delete everything. No patient data is sold. Aggregate statistics are anonymised and opt-in.
- **No outside AI APIs on real prescriptions:** models run on our own hosting.
- **Positioning:** VeyRa is a reading and reminder assistant. It does not diagnose or give dose advice, and a pharmacist or patient confirms anything uncertain. Software for diagnosis or treatment may fall under DGDA medical-device rules, so we will check DGDA guidance before any commercial launch.
- **Demo data:** fictional prescriptions, or real ones only with written consent and personal details blurred.
