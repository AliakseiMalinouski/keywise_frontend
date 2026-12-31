import { SEARCH_REGIONS, type SearchRegion } from '&constants';

const SEARCH_REGION_SET: ReadonlySet<string> = new Set(SEARCH_REGIONS);

export function isSearchRegion(value: string): value is SearchRegion {
  return SEARCH_REGION_SET.has(value);
}
