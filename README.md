# Deal Scout — Real Black Friday Deals, Checked Today

[![make.fun](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/roseszy/black-friday-deal-finder/rank.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/roseszy/black-friday-deal-finder/reward.svg)](https://make.fun/c/black-friday-deal-finder-01)

A static deal finder for Black Friday and Cyber Monday 2026: **127 real deals** across
19 categories and 17 stores, each with its product, store, link to the product at that
store, sale price, usual price, discount, and when its price was checked — plus an honest
signal on every deal saying whether it is really a deal. **28 of the 127 are new lows**
(a source says lowest-ever), and 14 deals carry a price-history note on their page.

## What makes it different

- **Every price was read by hand on Black Friday itself** — 27 November 2026, in the
  evening (WITA) — from a live Black Friday roundup or a store page that names the store.
  Each deal shows when its price was read and where. Nothing is invented.
- **An honest verdict on every deal**: *New low* (a source says lowest-ever),
  *Strong price* (a deep cut or big cash saving), or *Routine sale* (a modest cut, or a
  price the product hits in most big sales) — with the evidence written on the deal.
  Where a "was" price is an inflated list price, the deal says so instead of letting
  the percentage flatter it. Five deals are marked routine on purpose: a finder that
  calls everything a bargain is not one you can trust.
- **Price history where a source gives one**: 14 deal pages show a "Price history" row —
  a previous price, a Prime Day comparison, or a lowest-ever claim — so the verdict is
  not just a label. New categories in this version: Appliances, Fitness, Tools, Fashion,
  Coffee, Mattresses, Tech Accessories and Monitors.
- **Useful first**: sorted by biggest discount by default, with search, filters by
  category / store / discount / verdict, and sorting by discount, saving, or price.
  The same product is compared across stores where a source named a second price
  (AirPods Pro 3, Sony XM6, Dyson V9, Dyson Airwrap i.d., and more).
- **No network, no build step**: the site is static files under `app/` — ES modules and
  CSS, system fonts only. It works on a desktop and on a phone.

## How the prices were checked

Prices were read on 27 Nov 2026 from live Black Friday roundups that name the store
(CNN Underscored, ProductBible, TechSpot, 9to5Mac, SVR Deals, Slickdeals, Macworld,
PCMag, 2ndShift, Home Automation Weekly, Bob Vila, SportsUnc, Popular Science,
The Gadgeteer, gagadget, BeastCompare, and others — each deal names its source).
The sale runs 19–30 Nov 2026, so these are the live Black Friday prices, not an
earlier sale's. Prices change and stock runs out; the site says so and tells shoppers
to check the price at the store before buying. See `app/` → "How we check" for the
full method and its limits.

## Run it locally

```sh
node serve.ts        # app/ on http://localhost:8080
```

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes
`dossier.json` with the vendored make.fun library (`vendor/makefun-frontend.ts`,
unchanged from the kit).

## Structure

- `app/index.html` — page shell, header, search and filter toolbar
- `app/style.css` — the whole design (original, system fonts only)
- `app/data.js` — the 127 deals, each with store, prices, check time, source, verdict and evidence
- `app/views.js` — HTML for the list, the deal page and the method page
- `app/main.js` — routes, search, filters and sorting
- `main.ts` — the entry program: copies the site and writes the dossier
- `serve.ts` — tiny static server for local testing
- `screenshots/` — 4 screenshots of the site running (desktop list, desktop deal, phone list, filtered list)

## License

MIT — see [LICENSE](LICENSE).
