const STEAM_STORE_URL = 'https://store.steampowered.com/';

export const VIBED_MARKET = {
  href: 'https://www.vibedmarket.com/app/keywise?ref=open-button',
} as const;

export const GITHUB = {
  href: 'https://github.com/AliakseiMalinouski/keywise_frontend',
} as const;

export const ALTERNATIVE_TO = {
  href: 'https://alternativeto.net/software/keywise/about/',
} as const;

export const GAMING_COMMUNITIES = [
  {
    name: 'r/pcgaming',
    href: 'https://www.reddit.com/r/pcgaming/',
  },
  {
    name: 'r/Steam',
    href: 'https://www.reddit.com/r/Steam/',
  },
  {
    name: 'r/pcmasterrace',
    href: 'https://www.reddit.com/r/pcmasterrace/',
  },
  {
    name: 'r/GameDeals',
    href: 'https://www.reddit.com/r/GameDeals/',
  },
  {
    name: 'Steam Community',
    href: 'https://steamcommunity.com/',
  },
] as const;

export const DATA_SOURCES = [
  {
    name: 'CheapShark',
    href: 'https://www.cheapshark.com/',
  },
  {
    name: 'GG.deals',
    href: 'https://gg.deals/',
  },
  {
    name: 'IsThereAnyDeal',
    href: 'https://isthereanydeal.com/',
  },
  {
    name: 'NEXARDA',
    href: 'https://www.nexarda.com/',
  },
  {
    name: 'Steam',
    href: STEAM_STORE_URL,
  },
] as const;
