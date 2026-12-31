export const STEAM_REVIEW_LANGUAGE_CODES = [
  'arabic',
  'brazilian',
  'bulgarian',
  'czech',
  'danish',
  'dutch',
  'english',
  'finnish',
  'french',
  'german',
  'greek',
  'hungarian',
  'indonesian',
  'italian',
  'japanese',
  'koreana',
  'latam',
  'norwegian',
  'polish',
  'portuguese',
  'romanian',
  'russian',
  'schinese',
  'spanish',
  'swedish',
  'tchinese',
  'thai',
  'turkish',
  'ukrainian',
  'vietnamese',
] as const;

export type SteamReviewLanguageCode = (typeof STEAM_REVIEW_LANGUAGE_CODES)[number];

export type ReviewLang = 'all' | SteamReviewLanguageCode;

export const DEFAULT_REVIEW_LANG: ReviewLang = 'english';
