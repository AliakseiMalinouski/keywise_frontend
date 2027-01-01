import type { SearchResponseDto } from '../search.dto.ts';

export const searchResponseDtoFixture: SearchResponseDto = {
  result: [
    {
      source: 'cheapshark',
      data: [
        {
          source: 'cheapshark',
          title: 'Hades',
          url: 'https://example.com/hades',
          region: 'eu',
          price: { amount: 12.5, currency: 'EUR' },
        },
      ],
    },
  ],
  best: {
    source: 'cheapshark',
    title: 'Hades',
    url: 'https://example.com/hades',
    region: 'eu',
    price: { amount: 12.5, currency: 'EUR' },
    isKeyshop: false,
    marketplace: 'Steam',
    image: 'https://example.com/hades.jpg',
  },
  rating: {
    appid: 1145360,
    title: 'Hades',
    score: 9,
    scoreDescription: 'Overwhelmingly Positive',
    totalPositive: 90,
    totalNegative: 10,
    totalReviews: 100,
    reviews: [
      {
        recommendationId: 'r1',
        language: 'english',
        text: 'Great game',
        votedUp: true,
        timestamp: 1700000000,
        votesUp: 5,
      },
    ],
  },
  requirements: {
    appid: 1145360,
    pc: { minimum: 'Windows 7', recommended: 'Windows 10' },
  },
  image: 'https://example.com/cover.jpg',
  wishlist: [{ appid: 1145360, title: 'Hades', selected: true }],
};
