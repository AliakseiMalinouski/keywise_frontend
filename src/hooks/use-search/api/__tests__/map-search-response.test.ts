import { describe, expect, it } from 'vitest';

import { searchResponseDtoFixture } from '../__fixtures__/search-response-dto.ts';
import { parseSearchResponse } from '../map-search-response.ts';
import type { SearchResponseDto } from '../search.dto.ts';

function build(patch: Partial<SearchResponseDto> = {}): SearchResponseDto {
  return structuredClone({ ...searchResponseDtoFixture, ...patch });
}

describe('parseSearchResponse', () => {
  it('throws on invalid payloads', () => {
    expect(() => parseSearchResponse(null)).toThrow('Invalid search response');
    expect(() => parseSearchResponse('x')).toThrow('Invalid search response');
    expect(() => parseSearchResponse({})).toThrow('Invalid search response');
    expect(() => parseSearchResponse({ result: 'x' })).toThrow(
      'Invalid search response',
    );
  });

  it('maps a full response', () => {
    const result = parseSearchResponse(build());

    expect(result.result[0].data[0]).toEqual({
      source: 'cheapshark',
      title: 'Hades',
      url: 'https://example.com/hades',
      region: 'eu',
      price: { amount: 12.5, currency: 'EUR' },
      isKeyshop: false,
    });
    expect(result.best).toMatchObject({
      marketplace: 'Steam',
      image: 'https://example.com/hades.jpg',
    });
    expect(result.image).toBe('https://example.com/cover.jpg');
    expect(result.wishlist).toEqual([
      { appid: 1145360, title: 'Hades', selected: true },
    ]);
    expect(result.rating?.totalReviews).toBe(100);
    expect(result.rating).not.toHaveProperty('totalNegative');
    expect(result.requirements).toEqual({
      appid: 1145360,
      pc: { minimum: 'Windows 7', recommended: 'Windows 10' },
    });
  });

  it('maps missing optional parts to null / undefined', () => {
    const result = parseSearchResponse(
      build({ best: null, rating: null, requirements: null, wishlist: undefined, image: undefined }),
    );

    expect(result.best).toBeNull();
    expect(result.rating).toBeNull();
    expect(result.requirements).toBeNull();
    expect(result.wishlist).toBeUndefined();
    expect(result).not.toHaveProperty('image');
  });

  it('maps the keyshop flag of the best offer', () => {
    const dto = build();
    dto.best!.isKeyshop = true;

    expect(parseSearchResponse(dto).best?.isKeyshop).toBe(true);
  });

  describe('images', () => {
    it('drops non-http(s) and malformed urls', () => {
      for (const image of ['javascript:alert(1)', 'not a url', '   ']) {
        const result = parseSearchResponse(build({ image }));
        expect(result).not.toHaveProperty('image');
      }
    });

    it('drops an invalid best-offer image', () => {
      const dto = build();
      dto.best!.image = 'ftp://example.com/a.jpg';

      expect(parseSearchResponse(dto).best).not.toHaveProperty('image');
    });
  });

  describe('requirements', () => {
    it('returns null without a numeric appid', () => {
      const dto = build();
      dto.requirements = { appid: 'x' as unknown as number, pc: { minimum: 'a' } };

      expect(parseSearchResponse(dto).requirements).toBeNull();
    });

    it('skips platforms without text and trims values', () => {
      const dto = build();
      dto.requirements = {
        appid: 1,
        pc: { minimum: '  Win  ' },
        mac: { minimum: '  ', recommended: '' },
        linux: {},
      };

      expect(parseSearchResponse(dto).requirements).toEqual({
        appid: 1,
        pc: { minimum: 'Win' },
      });
    });
  });

  describe('rating', () => {
    it('returns null when a required field is invalid', () => {
      const dto = build();
      dto.rating!.scoreDescription = '';

      expect(parseSearchResponse(dto).rating).toBeNull();
    });

    it('filters invalid reviews and defaults votesUp and language', () => {
      const dto = build();
      dto.rating!.reviews = [
        { recommendationId: '', language: 'en', text: 'x', votedUp: true, timestamp: 1, votesUp: 1 },
        { recommendationId: 'a', language: 'en', text: 'x', votedUp: 'yes' as unknown as boolean, timestamp: 1, votesUp: 1 },
        { recommendationId: 'b', language: undefined as unknown as string, text: ' ok ', votedUp: false, timestamp: 2, votesUp: undefined as unknown as number },
      ];

      expect(parseSearchResponse(dto).rating?.reviews).toEqual([
        { recommendationId: 'b', language: '', text: 'ok', votedUp: false, timestamp: 2, votesUp: 0 },
      ]);
    });

    it('treats missing reviews as empty', () => {
      const dto = build();
      dto.rating!.reviews = undefined as unknown as [];

      expect(parseSearchResponse(dto).rating?.reviews).toEqual([]);
    });
  });
});
