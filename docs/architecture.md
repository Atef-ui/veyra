# Planned system architecture

> Round 1 note: this is a design document only. Under rule 5.3, no backend, database, API or AI code exists in this repository before **11 Dec 2026, 12:00 PM**.

## Pipeline

```
 Phone photo
     │
     ▼
 1. Pre-processing      deskew, crop, contrast (OpenCV)
     │
     ▼
 2. Line detection      pretrained text detector finds each medicine line
     │
     ▼
 3. Handwriting model   TrOCR / CRNN fine-tuned on Bangladeshi prescription
     │                  datasets → top-k candidate strings per line
     ▼
 4. Lexicon matching    candidates constrained to the brand database
     │                  (edit distance + phonetic + strength/form agreement)
     │                  → brand, generic, strength, calibrated confidence
     ▼
 5. Sig parser          "1+0+1", "খাবার পরে", "৫ দিন", "চলবে" → structured schedule
     │
     ▼
 6. Safety checks       duplicate generic (within the prescription and against
     │                  the patient's current medicines), max daily dose
     ▼
 7. Human confirm       low-confidence lines go to patient or pharmacist;
     │                  every correction is stored as a new labelled sample
     ▼
 8. Reminders           schedule → push notification / Bangla TTS voice call / SMS
```

## Why this is not a prompt wrapper (rule 7.2)

| Component | Ours |
|---|---|
| Brand → generic database | Built and cleaned by us; the core asset |
| Handwriting recognition | Fine-tuned on Bangladeshi doctors' handwriting, evaluated on a held-out test set |
| Lexicon-constrained matching + confidence | Our own algorithm. It turns noisy OCR into a safe, ranked answer and knows when it is unsure |
| Bangla sig parser | Rule-based plus learned. Handles 1+0+1, Bangla numerals and mixed Bangla/English |
| Duplicate-generic check | Deterministic check against the patient's own history |
| Data flywheel | Human corrections become new training data |

A general-purpose vision-language model may be used as one candidate generator in step 3, and it would be listed in the README. It never makes the final decision: step 4 does.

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
- Sig-parsing accuracy on a hand-labelled set of 100 dose instructions
- End-to-end time from photo to schedule

## Privacy

Prescriptions are health data. Photos are stored encrypted and deleted after the patient confirms (configurable). No patient data is sold. Any aggregate statistics are anonymised and opt-in.
