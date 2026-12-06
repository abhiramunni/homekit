# HomeKit — Your First Home, Planned Like a Pro

**Live:** https://abhiramunni.github.io/homekit/

The sticker price is only the beginning. HomeKit plans your first home in Bengaluru: the real all-in cost with Karnataka stamp duty and registration, a home-loan lab with an EMI verdict, rent vs buy over five years, a keys fund, the road to keys, area prices and the twelve papers to check before you sign. No account, no signup — everything is saved on your device only.

## What it does

- **Keys fund** — saved amount, monthly saving and down-payment target with a progress ring and "months to go". Quick-add buttons log savings in one tap.
- **The road to keys** — six steps, seventeen small jobs (Dream → Budget → Hunt → Loan → Paperwork → Keys). Tap a step to open its checklist.
- **The real cost** — agreement price, sale type (new first sale / resale), under-construction GST switch, legal and interiors. A stacked cost bar breaks the all-in total into price, stamp duty, registration, GST, legal and interiors.
- **Loan lab** — down payment %, rate, tenure and monthly income → loan amount, EMI, total interest, total paid, and a plain-words verdict (Comfortable / Stretch / Too much) with the EMI as a share of income. Prepay simulator shows months and interest saved by paying extra every month.
- **Rent vs buy** — five years of rent (with annual hike) against five years of EMI + maintenance, split into interest paid and principal built, with an honest verdict.
- **Bengaluru areas** — eight localities with indicative ₹/sq ft and 2BHK prices. Tap a card to load its price into the cost stack.
- **Twelve papers** — sale deed, encumbrance certificate, khata, OC, CC, RERA, approved plan, tax receipts, sale agreement, sanction letter, NOC, Aadhaar + PAN — each explained in one line, with a progress meter.
- **Guides** — stamp duty slabs, guidance value, RERA, new vs resale, home loans in plain words, and the hidden costs nobody quotes.
- **Your data** — copy a home plan summary, remove the sample plan, two-tap erase-all. localStorage only.

## The numbers (verified 6 Dec 2026)

- **Karnataka stamp duty (Dec 2026):** first sale of a new flat — 2% up to ₹20 lakh, 3% from ₹20–45 lakh, 5% above ₹45 lakh; resale flat, plot or site — flat 5%. Cess 10% of duty + 2% urban surcharge on duty, so a 5% duty really costs 5.6%. Registration is **2%** since 31 Aug 2025 (raised from 1%). No separate rate for women buyers in Karnataka. Sources: Sobha, Square Yards, Bajaj Finserv Markets (Nov–Dec 2026).
- **Worked example (seeded in the app):** ₹85,00,000 new flat, ready to move — duty ₹4,25,000 + cess ₹42,500 + surcharge ₹8,500 = ₹4,76,000; registration ₹1,70,000; GST ₹0; legal ₹50,000; interiors ₹3,00,000; **all-in ₹94,96,000**.
- **Loan example:** ₹68,00,000 loan (20% down) at 8.75% for 20 years → EMI **₹60,092**; total interest ₹76,22,080; total paid ₹1,44,22,080. Paying ₹5,000 extra a month finishes it in 198 months and saves ₹15,33,864 in interest.
- **Rent vs buy example:** ₹22,000/month rent rising 5% a year costs ₹14,58,767 over five years; the same five years of EMI builds ₹7,87,428 of principal.
- **Area rates are indicative** (Dec 2026, new apartments): Whitefield ₹7,700, Electronic City ₹6,200, Sarjapur Road ₹7,900, BTM Layout ₹9,400, JP Nagar ₹10,400, Hebbal ₹11,200, HSR Layout ₹12,100, Koramangala ₹14,800 per sq ft. Check the guidance value for the exact property on the Kaveri 2.0 portal before paying anything.

## How it is built

Single self-contained `index.html` (no backend, no signup). Warm editorial palette (ivory paper, espresso ink, bronze and terracotta), Fraunces + Inter, cinematic intro with tap-to-skip, Ken Burns photography, 3-step onboarding tour. QA: 66/66 headless jsdom assertions, `node --check` clean, zero uncaught JS errors.

## Files

- `index.html` — the app (photos embedded as base64)
- `index-publish.html` — the published file (photos as repo-root `.webp`)
- `homekit-hero.webp`, `homekit-flatlay.webp` — AI-generated warm-editorial photos
- `qa-test.js` — the jsdom QA suite
- `favicon.svg`, `.nojekyll`, `LICENSE`, `404.html`, `robots.txt`, `MANIFEST.txt`
