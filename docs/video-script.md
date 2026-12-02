# 3-minute video pitch script (rule 3.3 time plan)

Record a screen capture of the deployed mockup, with faces in a corner for the intro and the close. Speak in Bangla or English, whichever you're more fluent in. Lines in *italics* are what's on screen.

Upload as **Unlisted** on YouTube. Max 3:00. Aim for 2:50.

---

## 0:00 – 0:30 · Introduction (team, product, problem)

*Team on camera, then a close-up of a real (blurred) handwritten prescription.*

> "We are [TEAM NAME], and this is RxBondhu, a prescription reader and dose companion for Bangladesh.
>
> In Bangladesh the average doctor visit lasts 48 seconds, the shortest of 67 countries studied. What the patient leaves with is a handwritten slip. In one study of 900 prescriptions, nearly half had illegible handwriting. The patient, the pharmacy salesperson, or the e-pharmacy has to guess. A wrong guess means the wrong medicine, or the same medicine bought twice under two brand names, and almost all of that money comes out of the patient's own pocket."

## 0:30 – 2:25 · How it works & tech (~1 min 55 s)

*Screen: mockup, Patient app tab. Click through steps 1 → 5.*

> "Here's Rahima, 62, in Rajshahi. She photographs her new prescription." *(step 2, lines light up)*
>
> "First, a line detector finds each medicine line. Then our handwriting model, fine-tuned on Bangladeshi doctors' handwriting from public datasets, reads each line and suggests a few possible names."
>
> "Next is the part that makes this more than a ChatGPT wrapper. We match those suggestions only against our database of medicine brands registered in Bangladesh: brand, generic, strength and form. Each answer gets a calibrated confidence score. When the app isn't sure, like this third line, it doesn't guess. It asks." *(step 3, amber card, pick Monas 10)*
>
> "Then the safety check. Rahima is already taking Ace 500 from a prescription three days ago. The new Napa 500 is the same molecule, paracetamol. RxBondhu catches the duplicate before she doubles her dose." *(red alert)*
>
> "Our dose parser understands how prescriptions are actually written here: 1+0+1, 'khabar pore', Bangla numerals. It turns them into a morning and night plan, and reminds her with a voice call in Bangla that works even on a feature phone." *(step 4, play voice)*
>
> "Her son Rafiq works in Dubai. On the family plan he sees whether Amma took her medicine, and gets alerted when she misses a dose." *(step 5)*
>
> *Switch to the Pharmacy dashboard tab.*
>
> "The same engine runs as an API for e-pharmacies. Today a pharmacist types up every uploaded prescription and calls to confirm. With RxBondhu, most lines arrive already read, and the pharmacist only checks the amber ones."
>
> *Switch to the How it works tab, show the pipeline.*
>
> "The stack: a React web app for low-end Android, a Python FastAPI backend, a PyTorch handwriting model, Postgres for the brand database, and an SMS and voice gateway. Every correction a pharmacist or patient makes becomes new training data, so the model gets better as it's used."

## 2:25 – 2:45 · UN SDG

*Slide: SDG 3 icon + "Target 3.8".*

> "RxBondhu supports SDG target 3.8: access to safe, effective medicines for all. We'll measure it with three numbers: the share of prescriptions read correctly, the number of duplicate medicines caught, and the share of doses taken on time."

## 2:45 – 3:00 · Future plan

*Team on camera.*

> "We start with pilots at e-pharmacies, which pay per prescription read, and with a family plan for the millions of Bangladeshis working abroad. Then we expand to pharmacy chains across the country. RxBondhu: every prescription, understood. Thank you."

---

### Recording checklist
- [ ] Replace [TEAM NAME]
- [ ] Blur any real patient's name or phone number on a real prescription
- [ ] Label the voice reminder sound as AI-generated if you use TTS (rule 7.2)
- [ ] Check the 48-second and 900-prescription figures against the papers in `market-research.md`
- [ ] Under 3:00. Set the video to Unlisted and test the link in a private window
