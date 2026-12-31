import { describe, expect, it } from 'vitest';

import { DEFAULT_SEARCH_REGION, MAX_QUERY_LENGTH } from '&constants';

import { isSameSearch, regionFromUrl, type SearchContext } from '../use-search.utils.ts';

describe('isSameSearch', () => {
  const context: SearchContext = { query: 'Hades', region: 'us', steam: 'gabe' };

  it('matches the same query, region and Steam profile', () => {
    expect(isSameSearch(context, 'Hades', 'us', 'gabe')).toBe(true);
  });

  it.each(['hades', 'HADES', '  Hades  ', 'Hades\u200B'])(
    'ignores case, surrounding spaces and invisible characters in %j',
    (query) => {
      expect(isSameSearch(context, query, 'us', 'gabe')).toBe(true);
    },
  );

  it('collapses inner whitespace on both sides', () => {
    expect(
      isSameSearch({ query: 'Elden Ring', region: 'us' }, 'elden \n  ring', 'us'),
    ).toBe(true);
  });

  it('compares only the first MAX_QUERY_LENGTH characters', () => {
    const base = 'a'.repeat(MAX_QUERY_LENGTH);

    expect(isSameSearch({ query: base, region: 'us' }, `${base}extra`, 'us')).toBe(true);
  });

  it('trims the Steam profile', () => {
    expect(isSameSearch(context, 'Hades', 'us', '  gabe ')).toBe(true);
  });

  it('treats a blank Steam profile as no profile', () => {
    expect(isSameSearch({ query: 'Hades', region: 'us' }, 'Hades', 'us', '   ')).toBe(true);
    expect(isSameSearch({ query: 'Hades', region: 'us' }, 'Hades', 'us', undefined)).toBe(true);
  });

  it.each([
    ['another query', 'Hades II', 'us', 'gabe'],
    ['another region', 'Hades', 'de', 'gabe'],
    ['another Steam profile', 'Hades', 'us', 'other'],
    ['a removed Steam profile', 'Hades', 'us', undefined],
  ] as const)('does not match %s', (_label, query, region, steam) => {
    expect(isSameSearch(context, query, region, steam)).toBe(false);
  });

  it('does not match an added Steam profile', () => {
    expect(isSameSearch({ query: 'Hades', region: 'us' }, 'Hades', 'us', 'gabe')).toBe(false);
  });

  it('keeps the Steam profile case-sensitive', () => {
    expect(isSameSearch(context, 'Hades', 'us', 'Gabe')).toBe(false);
  });
});

describe('regionFromUrl', () => {
  it('reads a known region', () => {
    expect(regionFromUrl(new URLSearchParams('region=de'))).toBe('de');
  });

  it('normalizes case and spaces', () => {
    expect(regionFromUrl(new URLSearchParams('region=%20DE%20'))).toBe('de');
  });

  it.each(['', 'region=', 'region=%20', 'region=xx', 'game=Hades'])(
    'falls back to the default region for %j',
    (search) => {
      expect(regionFromUrl(new URLSearchParams(search))).toBe(DEFAULT_SEARCH_REGION);
    },
  );
});
