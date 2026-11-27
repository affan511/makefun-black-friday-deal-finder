# DealSieve — real Black Friday deals, checked

[![make.fun](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/affan511/makefun-black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/affan511/makefun-black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

Entry for the make.fun bounty [Build the best real Black Friday deal finder](https://make.fun/bounty/black-friday-deal-finder-01) ($250, 20 places paid).

DealSieve is a static deal finder: **42 real Black Friday / Cyber Monday deals**, each with its product, store, store link, sale price, usual price, discount and check time — plus an honest verdict on whether it is really a deal (record low, great deal, good deal, rare cut). Search and filters by category, store and discount all work; sorting puts the best deals first; one product is compared across two stores. Every price was read from the deals source named on the deal on 28 Nov 2026 and the discount on each card is computed from the two prices shown.

## Run it

```sh
node serve.ts        # serves app/ at http://localhost:8080
```

Open it in a desktop browser and at a phone's size. No build step, no network request: the site is plain files under `app/`.

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to `/output` and writes `/output/dossier.json` with the vendored `vendor/makefun-frontend.ts`, copied from the kit unchanged.

## Files

- `app/index.html` — the page shell, search and filters
- `app/style.css` — the whole look (system fonts, no images)
- `app/data.js` — the 42 checked deals
- `app/filters.js` — search, filter and sort (pure functions)
- `app/views.js` — the deal list and the deal page
- `app/main.js` — hash routing and wiring
- `screenshots/` — 3–4 real renders of the site (see `shots.json`)
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged

## License

MIT — see `LICENSE`.
