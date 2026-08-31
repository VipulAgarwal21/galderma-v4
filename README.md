# Galderma Sun-care — Distribution & Attach Compiler

A **data-compiler** mockup for the GRAD 3.0 Galderma Sunscreen Challenge. Built
with Next.js + Tailwind + Recharts. It compiles and visualises the sun-care
numbers across four lenses: sales, channels, regions and customer base.
Financial KPIs track the uploaded FY27–FY31 business-case model; channel,
regional and customer splits are illustrative and labelled as such.

## Pages
- **Overview** — scoreboard KPIs, the attach-driven revenue build, contribution &
  payback, FY31 scenario range, unit mix, price ladder vs benchmarks, channel
  distribution and unit economics.
- **Channels (GT, MT, QC, Derm, E-com, D2C)** — each has two tabs:
  - **Performance** — headline metric, KPI tiles, growth, sub-channel split, sell-out trend, friction signals.
  - **Regional & market context** — a per-region market-context profile (climate, income,
    digital reach, beauty consciousness, regulatory scrutiny, retail density), regional
    sales, and the format and media emphasis that read to what and how to promote there.
- **Customer Base** — distributions of the base by channel: age, income, city tier,
  gender, attitude mix and discovery source, plus repeat, basket and frequency.
- **Attach Analytics** — co-purchase bubble chart, Trial→Attach→Repeat conversion ladder,
  attach-rate build over the plan, and an anchor × channel attach heatmap.

## Run locally
```bash
npm install
npm run dev     # http://localhost:3000
```

## Deploy
**GitHub:** `git init && git add . && git commit -m "init"`, then push to a new repo.
**Vercel:** Add New → Project → import the repo. Next.js is auto-detected — no config. Deploy.

## Editing the data
Everything renders from `lib/data.js` — the model figures, channels, regions,
customer distributions and attach data. Change the numbers there and the whole app updates.
