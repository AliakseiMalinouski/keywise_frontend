# Keywise frontend

**[Keywise](https://github.com/AliakseiMalinouski/keywise)** is a free lightweight web app for comparing PC game key prices in one search—no account, no hopping between deal sites.

**Live:** [www.keywise.online](https://www.keywise.online/)

Enter a game name and a store region (EU, US, PL, and others). The app queries the [Keywise API](https://github.com/AliakseiMalinouski/keywise) and lists offers from several sources, highlights the cheapest deal, and shows the rest in a table. Paste a Steam profile link or SteamID to see whether the game is on that wishlist, plus Steam review summary and recent reviews beside the prices.

The best offer also shows the game's system requirements (minimum and recommended) for PC, macOS, and Linux when Steam provides them.

The interface is a client-rendered SPA, but the homepage ships with a static layer so search engines and messengers get a clear English title, description, canonical URL, sitemap, and Open Graph preview (`public/og-image.webp`, 1200×630). A lightweight HTML shell in `index.html` gives crawlers and the first paint something meaningful before JavaScript loads.

Page views go to Google Analytics through the Google tag. Enhanced measurement records page loads, client-side moves such as `/about/`, scrolls, and outbound clicks. A search that stays on `/` and does not change the address is not a separate hit. The container id is public and is not a secret.

## License

[MIT](LICENSE) © Aliaksei Malinouski
