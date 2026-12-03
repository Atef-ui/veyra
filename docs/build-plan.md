# 10-day build plan (11 Dec 12:00 PM → 20 Dec 11:59 PM)

Rules this plan respects:
- Commits on at least **8 of 10** days; every coding member pushes from their own GitHub account (rule 5.2). Target: commits every day.
- No backend, database, API or AI code before 11 Dec 12:00 PM (rule 5.3).
- Code freeze on Demo Day at 2:00 PM; the morning of 21 Dec is for setup and polish only.

**Allowed before 11 Dec, and worth doing now:** download the datasets, read papers, collect and photograph real prescriptions (with consent and personal details blurred), hand-label lines, and interview pharmacists. None of this is code.

| Day | Date | ML | Backend / data | Frontend | Demo-ready check |
|---|---|---|---|---|---|
| 1 | Fri 11 Dec (from 12 PM) | Dataset loaders, baseline OCR | Repo structure, FastAPI skeleton, Postgres schema | Convert mockup to React PWA | API returns hello |
| 2 | Sat 12 | Fine-tune handwriting model run 1 | Brand → generic DB import + cleaning | Camera capture + upload | Brand search works |
| 3 | Sun 13 | Evaluate, error analysis | Lexicon matcher + confidence | Review screen wired to API | Photo → candidate names |
| 4 | Mon 14 | Fine-tune run 2 (augmentation) | Sig parser (1+0+1, Bangla numerals) | Schedule screen | Photo → schedule end to end |
| 5 | Tue 15 | Line detection on full prescriptions | Missing-info detector, duplicate-generic + max-dose checks | Missing-info and duplicate alert UI | **Mid-point demo to a mentor** |
| 6 | Wed 16 | Confidence calibration | Patient history, auth, consent records | Consent screen, pharmacy dashboard queue | |
| 7 | Thu 17 | — | Reminder scheduler, push + SMS (voice calls only if a gateway contract is ready) | Family view, shared-phone mode | Reminder fires on a real phone |
| 8 | Fri 18 | Final eval numbers incl. confident-but-wrong rate | Corrections stored as training data | Bangla/English polish | Metrics table ready |
| 9 | Sat 19 | — | Load test, error handling | Photo guide frame, blur warning + retake, offline/slow-network states | Full demo rehearsal ×2 |
| 10 | Sun 20 (to 11:59 PM) | — | Deploy, seed demo data | Deploy | Backup demo video recorded |
| — | Mon 21 | Setup & polish only, 10:00–12:30 | | | Code freeze 2:00 PM |

## Demo Day script (8-minute live demo)

1. Rahima's real-looking handwritten prescription. Photograph it live (1 min)
2. Lines light up; one is uncertain and the app asks. Pick the right one. A missing duration is flagged, not guessed (1.5 min)
3. Duplicate-paracetamol warning against her existing medicine (1 min)
4. Bangla schedule; play the Bangla audio reminder out loud (1 min)
5. The son's family view and a missed-dose alert (1 min)
6. Pharmacy dashboard: the same prescription arrives pre-read (1.5 min)
7. Evaluation numbers: accuracy, confident-but-wrong rate, auto-confirm rate, pharmacist minutes saved (1 min)

**Have a recorded backup video on a laptop in case the venue Wi-Fi fails.**
