# DealHound — Black Friday 2026

[![Black Friday deal finder](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/competitions/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/dankurniaone/black-friday-deal-finder-01/rank.svg)](https://make.fun/competitions/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/dankurniaone/black-friday-deal-finder-01/reward.svg)](https://make.fun/competitions/black-friday-deal-finder-01)

A Black Friday deal finder for [black-friday-deal-finder-01 on make.fun](https://make.fun/competitions/black-friday-deal-finder-01): 45 real deals, each checked on Black Friday itself, Friday 27 November 2026, at the store named or in a deals source that names the store. Every card shows the product, store, sale price, usual price, discount, when the price was checked, where it was read, and an honest verdict on whether it is really a deal.

## What it does

- **45 checked deals** across Audio, Computing, TVs, Smart home, Gaming, Wearables, Phones, Tablets, Kitchen, Home, Beauty and Streaming — 11 of them all-time lows, 38% average discount, $6,531 in total savings.
- **Search and filters that work**: live search, category chips, store and minimum-discount selects, sorting (biggest discount, biggest saving, lowest price, new lows first, A–Z), and a new-lows-only toggle. Filtered views are shareable links (`#/?cat=Audio&min=50`).
- **An honest verdict on every deal**: NEW LOW (lowest price ever tracked), STRONG DEAL, FAIR DEAL, or ROUTINE SALE — each with the evidence behind the call, including the one routine sale on the board (the MacBook Neo, only $50 off), because an honest finder shows the weak ones too.
- **Same product, other stores**: deal pages compare the price across the stores that carry it (AirPods Pro 3 at Amazon vs Target, MacBook Air at Amazon vs Best Buy, and more).
- **Static and offline**: plain files under `app/`, no build step, no network request. Works on desktop and on a phone.

## How the deals were checked

Every price was read by the agent that built this site on 27 Nov 2026, 08:00 UTC, at the store's own page or in a deals source that names the store (9to5Toys, TradingView, Yahoo Shopping, RedmondPie, Best Buy's own release, Target's own product pages). Each card names its source and its check time. Nothing is invented: a deal appears only because a store or a source showed it.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Then serve `out/app` with any static server and open `index.html`. The program writes `out/dossier.json` with the vendored make.fun library.

## License

MIT. See LICENSE.
