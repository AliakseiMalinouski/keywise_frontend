import { DEFAULT_SEARCH_REGION, type SearchRegion } from "&constants";
import { isSearchRegion, normalizeQuery } from "&utils";

export type SearchContext = {
    query: string;
    region: SearchRegion;
    steam?: string;
};

export function isSameSearch(
    context: SearchContext,
    query: string,
    region: SearchRegion,
    steam?: string,
): boolean {
    return (
        normalizeQuery(query).toLowerCase() === normalizeQuery(context.query).toLowerCase() &&
        region === context.region &&
        (steam?.trim() || undefined) === context.steam
    );
}

export function regionFromUrl(params: URLSearchParams): SearchRegion {
    const region = params.get("region")?.trim().toLowerCase();
    return region && isSearchRegion(region) ? region : DEFAULT_SEARCH_REGION;
}
