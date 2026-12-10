export const MAX_QUERY_LENGTH = 100;
export const MAX_STEAM_LENGTH = 100;

// Control (Cc) and format (Cf) characters: zero-width, bidi overrides, BOM.
const INVISIBLE_CHARS = /[\p{Cc}\p{Cf}]/gu;

function normalizeText(value: string | null | undefined, maxLength: number): string {
  if (!value) {
    return '';
  }

  const cleaned = value
    .replace(/\s+/g, ' ')
    .replace(INVISIBLE_CHARS, '')
    .trim();

  return Array.from(cleaned).slice(0, maxLength).join('').trim();
}

export function normalizeQuery(value: string | null | undefined): string {
  return normalizeText(value, MAX_QUERY_LENGTH);
}

export function normalizeSteam(value: string | null | undefined): string {
  return normalizeText(value, MAX_STEAM_LENGTH);
}
