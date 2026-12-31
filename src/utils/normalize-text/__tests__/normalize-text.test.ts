import { describe, expect, it } from 'vitest';

import { MAX_QUERY_LENGTH, MAX_STEAM_LENGTH } from '&constants';

import { normalizeQuery, normalizeSteam } from '../normalize-text.ts';

describe('normalizeQuery', () => {
  it.each([null, undefined, '', '   '])('returns empty string for %j', (input) => {
    expect(normalizeQuery(input)).toBe('');
  });

  it('trims and collapses whitespace', () => {
    expect(normalizeQuery('  Hades \n\t II  ')).toBe('Hades II');
  });

  it('keeps markup-like text untouched (escaping is React and URLSearchParams job)', () => {
    expect(normalizeQuery('<img src=x onerror=alert(1)>')).toBe('<img src=x onerror=alert(1)>');
  });

  it('limits length to MAX_QUERY_LENGTH', () => {
    const result = normalizeQuery('a'.repeat(10_000));

    expect(result).toHaveLength(MAX_QUERY_LENGTH);
  });

  it('does not split surrogate pairs when truncating', () => {
    const result = normalizeQuery('😀'.repeat(MAX_QUERY_LENGTH + 5));

    expect(Array.from(result)).toHaveLength(MAX_QUERY_LENGTH);
    expect(result).not.toMatch(/[\uD800-\uDBFF](?![\uDC00-\uDFFF])/);
  });

  it('trims the result again after truncation', () => {
    const result = normalizeQuery(`${'a'.repeat(MAX_QUERY_LENGTH - 1)} b`);

    expect(result).toBe('a'.repeat(MAX_QUERY_LENGTH - 1));
  });
});

describe('normalizeSteam', () => {
  it('trims and limits length to MAX_STEAM_LENGTH', () => {
    expect(normalizeSteam('  76561198000000000 ')).toBe('76561198000000000');
    expect(normalizeSteam('x'.repeat(10_000))).toHaveLength(MAX_STEAM_LENGTH);
  });

  it('keeps a Steam profile URL', () => {
    const url = 'https://steamcommunity.com/id/some_user';

    expect(normalizeSteam(url)).toBe(url);
  });
});
