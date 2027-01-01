type OfferPrice = {
  amount: number;
  currency: string;
};

export type Offer = {
  source: string;
  title: string;
  url: string;
  region?: string;
  price: OfferPrice;
  isKeyshop: boolean;
};

type SourceResult = {
  source: string;
  data: Offer[];
};

export type BestOffer = Offer & {
  marketplace: string;
  image?: string;
};

export type WishlistGame = {
  appid: number;
  title: string | null;
  selected: boolean;
};

export type SteamReview = {
  recommendationId: string;
  language: string;
  text: string;
  votedUp: boolean;
  timestamp: number;
  votesUp: number;
};

export type GameRating = {
  appid: number;
  title: string;
  score: number;
  scoreDescription: string;
  totalPositive: number;
  totalReviews: number;
  reviews: SteamReview[];
};

export type PlatformRequirements = {
  minimum?: string;
  recommended?: string;
};

export type GameRequirements = {
  appid: number;
  pc?: PlatformRequirements;
  mac?: PlatformRequirements;
  linux?: PlatformRequirements;
};

export type SearchResponse = {
  result: SourceResult[];
  best: BestOffer | null;
  rating: GameRating | null;
  requirements: GameRequirements | null;
  image?: string;
  wishlist?: WishlistGame[];
};
