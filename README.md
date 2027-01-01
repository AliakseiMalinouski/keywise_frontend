# Keywise frontend

**[Keywise](https://github.com/AliakseiMalinouski/keywise)** is a free, lightweight web app for comparing PC game key prices in one search. No account, no hopping between deal sites.

**Live:** [www.keywise.online](https://www.keywise.online/)

## Why Keywise

The same PC game can cost very different amounts depending on the store, the region and the week. Deal sites each cover part of the market, so finding the real lowest price usually means opening several tabs and comparing currencies by hand.

Keywise does that legwork in one search. It collects offers from several deal aggregators, asks them for your region's prices, and puts the cheapest deal at the top. Next to the price you see what matters before buying: Steam reviews, system requirements and whether the game is already on your wishlist.

## Who it is for

Keywise is built mainly for players in higher-priced regions: the US, the EU, Canada and other markets where full-price PC games are expensive and a good deal saves the most.

- **Players buying PC games** who want the lowest price without checking every store.
- **Wishlist hunters** waiting for the right discount on games they already follow on Steam.
- **Buyers in Europe, Canada, Australia and the UK** who need prices for their own storefront and currency, not a US-only list.
- **Careful buyers** who want to see whether a deal comes from an official store or a keyshop before they click.

## How it works

1. Enter a game name.
2. Pick the store region you buy from (Poland by default).
3. Optionally paste a Steam profile link or SteamID64.

The app queries the [Keywise API](https://github.com/AliakseiMalinouski/keywise) and lists offers from several sources. It highlights the cheapest deal in a best-offer card and shows the rest in a table. Each offer links straight to the store or deal page, where you complete the purchase. Keywise does not sell keys itself.

## What you get

- **Best offer.** The cheapest deal for your region, with the store, source and price in the region currency when available.
- **Official and Keyshop badges.** Every offer, in the best-offer card and in the table, is marked as **Official** or **Keyshop**, so you can see at a glance whether the key comes from an authorized store or a third-party seller.
- **All offers in one table.** Every offer from every source, so you can pick a store you trust even if it is not the cheapest.
- **Steam wishlist check.** Paste a Steam profile link or SteamID64 to see whether the game is on that wishlist. The wishlist must be public.
- **Steam reviews.** The review summary and recent player reviews appear beside the prices, so you can weigh price against community feedback. Reviews can be filtered by language.
- **System requirements.** The best offer shows the game's minimum and recommended requirements for PC, macOS and Linux when Steam provides them.
- **Shareable results.** Copy a link to a game's search and send it to a friend.

## Supported regions

Pick the region where you buy keys, so the comparison reflects the prices you will actually see at checkout.

| Code | Region | Currency |
| --- | --- | --- |
| `au` | Australia | AUD |
| `be` | Belgium | EUR |
| `br` | Brazil | BRL |
| `ca` | Canada | CAD |
| `ch` | Switzerland | CHF |
| `de` | Germany | EUR |
| `dk` | Denmark | DKK |
| `es` | Spain | EUR |
| `eu` | Europe (priced as Germany) | EUR |
| `fi` | Finland | EUR |
| `fr` | France | EUR |
| `gb` | United Kingdom | GBP |
| `ie` | Ireland | EUR |
| `it` | Italy | EUR |
| `nl` | Netherlands | EUR |
| `no` | Norway | NOK |
| `pl` | Poland (default) | PLN |
| `se` | Sweden | SEK |
| `us` | United States | USD |

Not every source supports every region. CheapShark lists US prices in USD only. NEXARDA prices come in EUR, USD or GBP, and other regions fall back to EUR. GG.deals and IsThereAnyDeal follow the selected region.

## Price sources

- [CheapShark](https://www.cheapshark.com/): deals from official digital stores.
- [GG.deals](https://gg.deals/): the lowest official-store price and the lowest keyshop price.
- [IsThereAnyDeal](https://isthereanydeal.com/): per-store prices for the selected region.
- [NEXARDA](https://www.nexarda.com/): per-store PC prices from official stores and keyshops.
- [Steam](https://store.steampowered.com/): reviews, system requirements, artwork and wishlists (no prices).

## Official stores and keyshops

Keywise shows two kinds of sellers:

- **Official stores** sell keys supplied by publishers: Steam, GOG, Humble, Fanatical, Green Man Gaming and other authorized retailers.
- **Keyshops** are marketplaces where third-party sellers resell keys, such as Eneba, Kinguin or Gamivo. They are often cheaper, but the key comes from an individual seller, so the risk of a revoked key, a wrong region or a poor refund policy is higher.

Keyshop prices come from GG.deals (its lowest keyshop price) and from NEXARDA (every store NEXARDA does not mark as official). CheapShark and IsThereAnyDeal list official stores only.

Keywise keeps keyshop offers in the results, because for many players they are part of the real market price. It does not hide the difference, though: every offer, in the best-offer card and in the table, carries a badge. **Official** marks an authorized store, **Keyshop** marks a third-party seller. Hover over a Keyshop badge to see a reminder to check the seller's reviews and activation region before you buy.

## Buying safely

Prices and availability come from third-party services and change often, so results are loaded live when you search. Keywise is not responsible for the sellers on the marketplaces. Before you buy:

- check the edition, platform, DRM and activation region on the store page;
- prefer sellers with many positive reviews, and check the seller outside the aggregator too;
- see whether a major Steam sale is running.

## Under the hood

The interface is a client-rendered SPA, but the homepage ships with a static layer so search engines and messengers get a clear English title, description, canonical URL, sitemap, and Open Graph preview (`public/og-image.webp`, 1200×630). A lightweight HTML shell in `templates/index.html` gives crawlers and the first paint something meaningful before JavaScript loads.

Page views go to Google Analytics through the Google tag. Enhanced measurement records page loads, client-side moves such as `/about/`, scrolls, and outbound clicks. A search that stays on `/` and does not change the address is not a separate hit.

Architecture, layers and import rules are described in [ARCHITECTURE.md](ARCHITECTURE.md).

## License

[MIT](LICENSE) © Aliaksei Malinouski
