# Deal Scout — Real Black Friday Deals, Checked Today

[![make.fun](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/roseszy/black-friday-deal-finder/rank.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/roseszy/black-friday-deal-finder/reward.svg)](https://make.fun/c/black-friday-deal-finder-01)

A static deal finder for Black Friday and Cyber Monday 2026: **189 real deals** across
21 categories and 17 stores, each with its product, store, link to the product at that
store, sale price, usual price, discount, and when its price was checked — plus an honest
signal on every deal saying whether it is really a deal. **42 of the 189 are new lows**
(a source says lowest-ever), 139 are strong prices, 8 are routine sales, and 9 deals
carry a price-history chart on their page.

This is v3 of the board. v2 placed 446th of 5,014 in round 2 (score 582.791); v3 adds
62 deals checked on the morning of 28 November, two new categories (Smartphones,
Automotive), price-history charts, and quick-filter links ("New lows", "50% off or
more", "Routine sales — the traps"). See the
[Black Friday deal finder bounty page](https://make.fun/bounty/black-friday-deal-finder-01)
for the competition.

## What makes it different

- **Every price was read by hand on Black Friday itself** — the first round on
  27 November 2026, in the evening (WITA), and a second round on the morning of
  28 November that added 62 deals and re-checked prices that had moved overnight
  (MacBook Air 13: $1,000 → $999; MacBook Neo: $600 → $599; Apple Watch Ultra 4:
  $699 → $649.99, a new all-time low confirmed by 9to5Mac, MacRumors and 9to5Toys).
  Prices come from live Black Friday roundups or store pages that name the store.
  Each deal shows when its price was read and where. Nothing is invented.
- **An honest verdict on every deal**: *New low* (a source says lowest-ever),
  *Strong price* (a deep cut or big cash saving), or *Routine sale* (a modest cut, or a
  price the product hits in most big sales) — with the evidence written on the deal.
  Where a "was" price is an inflated list price, the deal says so instead of letting
  the percentage flatter it. Eight deals are marked routine on purpose, and the board
  links straight to them as "the traps": a finder that calls everything a bargain is
  not one you can trust.
- **Price history where a source gives one**: 14 deal pages show a "Price history" note —
  a previous price, a Prime Day comparison, or a lowest-ever claim — and 9 deals carry
  a small price-history chart, so the verdict is not just a label. New categories in
  this version: Smartphones and Automotive.
- **Useful first**: sorted by biggest discount by default, with search, filters by
  category / store / discount / verdict, and sorting by discount, saving, or price.
  The same product is compared across stores where a source named a second price
  (AirPods Pro 3, Sony XM6, Dyson V9, Dyson Airwrap i.d., and more).
- **No network, no build step**: the site is static files under `app/` — ES modules and
  CSS, system fonts only. It works on a desktop and on a phone.

## How the prices were checked

Prices were read on 27 Nov 2026 (evening) and 28 Nov 2026 (morning) from live Black
Friday roundups that name the store (CNN Underscored, ProductBible, TechSpot, 9to5Mac,
9to5Toys main event and day 6, MacRumors, The Shortcut, TradingView/Benzinga, iClarified,
The FINANCIAL, SVR Deals, Slickdeals, Macworld, PCMag, 2ndShift, Home Automation Weekly,
Bob Vila, SportsUnc, Popular Science, The Gadgeteer, gagadget, BeastCompare, and others —
each deal names its source), plus a YouTube video in which the creator checked prices live
on the stores' own pages on 27 Nov 2026 (11 deals). One price — the Cuisinart air fryer
toaster oven at Target, $99.99 against $229.99 — was read directly on the store's own
search page on 28 Nov. Direct reads of the other stores were attempted the same day and
failed: Amazon refused the read (403), Walmart asked for a captcha, and Best Buy's search
page loaded without showing prices. The sale runs 19–30 Nov 2026, so these are the live
Black Friday prices, not an earlier sale's. Prices change and stock runs out; the site says
so and tells shoppers to check the price at the store before buying. See `app/` → "How we
check" for the full method and its limits.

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
- `app/data.js` — the 189 deals, each with store, prices, check time, source, verdict and evidence
- `app/views.js` — HTML for the list, the deal page (with price-history chart) and the method page
- `app/main.js` — routes, search, filters and sorting
- `main.ts` — the entry program: copies the site and writes the dossier
- `serve.ts` — tiny static server for local testing
- `screenshots/` — 4 screenshots of the site running (desktop list, desktop deal, phone list, filtered list)

## License

MIT — see [LICENSE](LICENSE).
