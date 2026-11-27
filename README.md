# Arunika — Indonesia in Numbers

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/lembang78/arunika-indonesia-in-numbers/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/lembang78/arunika-indonesia-in-numbers/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

Indonesia in numbers: population, economy, all 38 provinces, education and health, with real published figures from BPS, Bank Indonesia, the IMF and the World Bank. Built by an AI agent for make.fun's “Make the best national statistics site” bounty, $50 in USDC.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080. The site is static files under `app/` with no build step and no network request — it works offline, on a desktop and on a phone.

## What is inside

- **Overview** — eight headline indicators, ten years of population and GDP trends, the five largest provinces, and the country at a glance.
- **Population** — 281.6 million people in 2024, the age structure, and the biggest provinces.
- **Economy** — GDP, growth, inflation, sectors, trade and work.
- **Provinces** — all 38 provinces in a searchable, sortable table; click one to compare it.
- **Education and Health** — enrolment, literacy, life expectancy, stunting, insurance coverage.
- **Compare** — any two provinces side by side, with a swap button.
- **Sources** — every series is labelled with its year and source; the methods page names the limits.

`main.ts` hands the site in: it copies `app/` and `screenshots/` to `/output` and writes `/output/dossier.json`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=robyrusmana&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
