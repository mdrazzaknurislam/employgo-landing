---
name: recruitment-circular
description: Make Bangla overseas-job recruitment circulars (চাকরির সার্কুলার / নিয়োগ বিজ্ঞপ্তি পোস্টার) as PNG images for Facebook, WhatsApp and Reels, in the style of Saudi Arabia job ads from Bangladeshi recruiting agencies — job title, salary in riyal, duty hours, iqama, food/housing, benefits list, phone numbers. Two built-in looks: "coffee" (warm brown/cream, hexagon photos, the barista circular) and "royal" (navy/gold/red cards, the car-wash circular). Use whenever the user asks for a job circular, recruitment poster, নিয়োগ বিজ্ঞপ্তি, সার্কুলার, ভিসার পোস্টার, job ad image, or gives job details (পদ, বেতন, ডিউটি, ইকামা) or a photo of an existing circular and wants a new one "like this" / "সেম এরকম".
---

# Recruitment circular (নিয়োগ সার্কুলার)

Fills a fixed, tested poster layout from a JSON spec and renders it to PNG with
headless Chromium. Fonts (Anek Bangla, Hind Siliguri, Oswald, Poppins) ship in
`assets/fonts`, so Bangla shapes correctly offline. You only write the spec.

## Workflow

1. **Collect the facts.** From the user's message or the circular image they sent, read:
   country, job title (English + Bangla), salary + currency, duty hours / days,
   iqama period, food / housing / transport terms, other conditions and benefits,
   visa code, phone numbers, agency name and RL licence number, footer taglines.
   Never invent a salary, phone number, visa code or licence number: leave the
   field out or ask. Copy numbers exactly as the user gave them.
2. **Pick theme and size** (ask only if the user cares; otherwise choose):
   - `coffee` for café, restaurant, hotel, food jobs; `royal` for everything else
     (driver, cleaner, construction, factory, car wash, security).
   - `portrait` 1080×1350 (Facebook / Instagram feed, default), `story` 1080×1920
     (Reels, Stories, WhatsApp status — most room), `classic` 1200×1600 (3:4),
     `square` 1080×1080 (only for short circulars).
3. **Write the spec** to a working folder (not inside this skill), starting from
   `examples/barista.json`, `examples/carwash.json` or `examples/italy.json` (two positions, Italy flag). Photos are file paths
   relative to the spec.
4. **Render:**
   ```bash
   node <skill-dir>/scripts/render.cjs spec.json circular.png
   # overrides: --theme royal  --size story  --scale 2 (2160px wide, for print)  --html debug.html
   ```
   Needs Node and Playwright with Chromium (`require('playwright')`). In a Claude
   cloud session both are preinstalled.
5. **Look at the PNG** (open it with your image-reading tool) before delivering.
   Exit code 2 or `FIT PROBLEMS` means text did not fit: shorten items, move
   `details` lines into `stats`, drop photos, or switch to `--size story`, then
   re-render. Check that every Bangla line is fully visible and numbers are right.
6. Deliver the PNG (and offer the other sizes; re-rendering is one command).

## Spec fields

| Field | What it is | Example |
|---|---|---|
| `theme` | `coffee` or `royal` | `"royal"` |
| `size` | `portrait` `story` `classic` `square` | `"portrait"` |
| `kicker` | small line above the title | `"Urgent Recruitment"` |
| `title` | big header line (auto-shrinks to fit) | `"BARISTA - KYAN \| DUNKIN"` / `"Saudi Arabia"` |
| `highlight` | second header line | `"1/2 MILLION"`, `"সৌদি আরবে জরুরি নিয়োগ"` |
| `visaCode` | optional badge, top right | `"1234567"` |
| `emblem` | header icon, default Saudi palm-and-swords. Flags: `flagItaly flagRomania flagHungary flagBulgaria flagRussia flagPoland flagJapan`; else `plane` | `"flagItaly"` |
| `icon` | job icon (badge, and hero tile when no photos) | `coffee` `carwash` `car` `truck` `chef` `cleaning` `tools` `shield` `briefcase` `worker` `mason` `electric` |
| `photos` | 0–3 image paths. 3 = hexagon row (coffee) / cards (royal) | `["p1.jpg","p2.jpg"]` |
| `job.en`, `job.bn` | job card title and Bangla subtitle | `"Car Wash Driver"`, `"(কার ওয়াশ কাম ড্রাইভার)"` |
| `jobs` | several positions instead of `job`: pill rows of `icon`, `title`, `count` | `{"icon":"mason","title":"রাজ মিস্ত্রী","count":"৭০ জন"}` |
| `stats` | up to 3 tiles: `icon`, `label`, `value`, `unit` | `{"icon":"salary","label":"বেতন","value":"১৫০০","unit":"সৌদি রিয়াল"}` |
| `details` | job-condition bullets; `{"text":…,"warn":true}` shows in red with a warning mark | `"খাবার নিজের, থাকা ফ্রি"` |
| `detailsTitle` | default `চাকরির বিবরণ` | |
| `benefits` | benefit bullets (shown beside `details` when both exist) | `"মেডিকেল সুবিধা"` |
| `benefitsTitle` | default `সুবিধাসমূহ` | |
| `contact` | `{"label":"Call","phones":[…]}` | `["01777412247","01988660070-75"]` |
| `agency` | `{"name","license","address"}`; licence renders as `RL-…` | |
| `footer` | 1–3 short taglines joined with • | `["বৈধ ভিসা","দ্রুত ফ্লাইট"]` |

Stat icons: `salary euro clock home food bus medical idcard calendar plane language check star shield`.
A stat whose `value` has no digits (e.g. `"কোম্পানি প্রদান করবে"`) is set smaller and may wrap.

## Writing rules

- Keep the user's own wording and numerals. If they wrote Bangla digits (১৫০০) keep them;
  if English digits, keep those. Do not translate phone numbers into Bangla digits.
- Bullets should be one line each: ≤ 32 Bangla characters for single-list layouts,
  ≤ 22 when `details` and `benefits` both appear. Four short benefits switch to two columns
  automatically.
- Put the 3 most important numbers (salary, duty, iqama or housing) in `stats`, not in bullets.
- Photos: use only images the user supplied or explicitly approved. Don't put company
  logos (Dunkin', Kyan etc.) on the poster unless the user provides them and is
  authorised to use them; the company name as text is fine.
- Fair-recruitment check: if the circular includes a penalty for leaving the job
  (e.g. "পালিয়ে গেলে ৩ লাখ টাকা জরিমানা"), a fee the worker must pay, or keeping the
  worker's passport, still make the poster as asked but tell the user briefly that such
  terms are red flags under ILO fair-recruitment principles, may conflict with Bangladeshi
  migration law, and can get the ad reported. Suggest adding the agency's RL licence
  number if missing: it lets applicants check the agency is real.

## Extending

- New icon: add an SVG string to `scripts/icons.cjs` (24×24 viewBox, `currentColor`).
- New theme: copy a `.theme-*` block in `assets/poster.css`, add its name to the
  allowed list at the top of `scripts/render.cjs`, and give `deco()` a branch.
- Layout pieces live in `render.cjs` (`header`, `photos`, `jobcard`, `stats`, `lists`,
  `contact`, `agency`, `footer`); fit logic in `layoutInPage`.
