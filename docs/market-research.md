# Market research and evidence

Everything below is either sourced (link given) or marked **Assumption**. Open each source and check the figure before it goes into the deck or video. Several of these come from news reports of other people's data.

## 1. The problem is real and specific to Bangladesh

| Evidence | Figure | Source |
|---|---|---|
| Illegible handwriting in outpatient prescriptions | 46% of 900 prescriptions from three cities had illegible handwriting in the subscription section; 42% had errors in directions for use | Haque et al., *J. Applied Pharmaceutical Science* 6(06), 2016 — https://www.japsonline.com/admin/php/uploads/1892_pdf.pdf |
| Time a doctor spends per patient | Average primary-care consultation in Bangladesh: **48 seconds**, the shortest of 67 countries | Irving et al., *BMJ Open* 2017 — https://pmc.ncbi.nlm.nih.gov/articles/5695512 |
| Courts have already tried to fix it | 2017 High Court order directing doctors to write prescriptions legibly in block letters or type them; reporting says illegible prescriptions persist | Dhaka Tribune, 2018 — https://www.dhakatribune.com/bangladesh/health/139477/epidemic-of-illegible-prescriptions-persists |
| Who reads the prescription | Pharmacy salespeople who cannot read prescriptions properly may hand out the wrong medicine (pharmacist quoted) | Same Dhaka Tribune report |
| Medicines are paid out of pocket | Medicines are nearly three-quarters of household out-of-pocket health spending; the poorest households spend ~10% of total household expenditure on medicines | Analysis of HIES 2016–17, *PLOS ONE* 2022 — https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9480983/ |

**Why it matters:** when a prescription is misread, or the same molecule is bought twice under two brand names, patients get hurt and pay twice, and they are the ones paying out of pocket.

## 2. Market size

| Item | Figure | Source |
|---|---|---|
| Registered retail pharmacies | ~151,000–155,000 (DGDA figures as reported) | Financial Express — https://today.thefinancialexpress.com.bd/print/growing-drug-stores-indicate-growing-health-problem-1673613657 ; Bangladesh Post — https://www.bangladeshpost.net/posts/over-1-5-lakh-illegal-chemists-in-country-47665 |
| Unlicensed drug sellers | Estimates range from ~12,600 (official, 2021) to roughly as many as the licensed shops | TBS — https://www.tbsnews.net/bangladesh/health/12592-unlicensed-pharmacies-country-health-minister-331381 ; peer-reviewed estimate — https://link.springer.com/article/10.1186/s40545-017-0108-8 |
| Domestic pharma market | ~US$3.0–3.3 bn (IQVIA-based, 2025–26). Some investment sources cite ~$6 bn, but that appears to be a forecast | Search summary; verify the IQVIA figure from the original article before quoting |
| Smartphone access | 75.1% of households own a smartphone (BBS, Apr–Jun 2026); rural lower than urban (69% vs 81%, Jul–Sep 2025) | Financial Express / BBS — https://thefinancialexpress.com.bd/trade/ict-use-rises-as-smartphone-tv-ownership-expands |

**Assumption, to be sized properly:** number of prescriptions written per year. Get it from DGHS outpatient visit statistics, or estimate it from pharmacy count × prescriptions per pharmacy per day (ask 5 pharmacists this week).

## 3. Existing alternatives (what people do today)

| Alternative | What it does | Gap RxBondhu fills |
|---|---|---|
| Ask the pharmacy salesperson | Reads the prescription and explains | Not always trained; no record; no reminders |
| E-pharmacies (Arogga, Osudpotro, MedEasy, Chaldal Pharmacy) | Patient uploads a prescription photo; pharmacist reads it and calls to confirm | Manual transcription is slow and costly. **This is our B2B customer, not our competitor.** Arogga: https://www.dhakatribune.com/business/328996/bangladeshi-medicine-delivery-startup-arogga · Osudpotro: https://futurestartup.com/2022/12/27/osudpotro/ |
| Generic reminder apps (e.g. Medisafe) | Manual entry, English | Nobody types five drug names in English; no BD brand database; no Bangla voice |
| Google Lens / phone OCR | Reads printed text | Fails on doctor handwriting; no idea that Napa and Ace are the same molecule |
| Doctor e-prescription software | Fixes the problem at the source | Adoption is slow, especially in private chambers outside Dhaka. RxBondhu covers the gap until e-prescriptions are universal |

## 4. Data we can build on (makes a 10-day build realistic)

| Dataset | What it is | Source |
|---|---|---|
| Doctor's Handwritten Prescription BD | 4,680 word images, 78 medicine classes, Bangladeshi doctors | https://data.mendeley.com/datasets/zjjtptvn6f |
| RxHandBD | Handwritten prescription word-image dataset for OCR/HTR (v3, 2026) | https://data.mendeley.com/datasets/dsb5r6vskg |
| Image-to-Text Bilingual Dataset from Medical Prescriptions | 600 full prescription images, Bangla + English annotations | https://data.mendeley.com/datasets/tg2hm7n2bs |
| MedEx brand/generic listings | Brand → generic → strength → form → price for Bangladeshi medicines | https://medex.com.bd/brands |

⚠ **Licences:** check each dataset's licence before commercial use. Some are research or education only. Also check MedEx's terms before scraping. If needed, build the brand list from DGDA's published registrations instead.

## 5. User validation to do before Dec 5 (counts towards the 25% research score)

Talk to at least **5 pharmacists or pharmacy salespeople** and **5 patients or caregivers**. Record answers in a table and put a summary on deck slide 2.

Pharmacist questions:
1. How many prescriptions do you get a day? How many are hard to read?
2. When you can't read one, what do you do? How long does it take?
3. Have you seen a patient buy the same medicine twice under different brands?
4. Would you pay for a tool that reads prescriptions for you? How much per month?

Patient / caregiver questions:
1. Last time you got a prescription, could you read it? Who explained it?
2. Have you ever taken a dose wrong (time, before/after food)?
3. Does anyone in your family live abroad and worry about a parent's medicines?
4. Would they pay ৳149/month to get missed-dose alerts?

Also email or call one e-pharmacy (operations team) and ask how many prescriptions they transcribe per day and how many minutes each one takes.
