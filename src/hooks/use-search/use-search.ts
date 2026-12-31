import { useCallback, useEffect, useRef, useState } from "react";

import type { SearchResponse } from "&types";
import { DEFAULT_REVIEW_LANG, DEFAULT_SEARCH_REGION, ReviewLang, SearchRegion, STATUS, Status, TEXT } from "&constants";
import { normalizeQuery } from "&utils";

import { searchGames } from "./api/index.ts";
import { isSameSearch, regionFromUrl, type SearchContext } from "./use-search.utils.ts";

export const useSearch = () => {
    const [resetKey, setResetKey] = useState<number>(0);
    const [error, setError] = useState<string | null>(null);
    const [status, setStatus] = useState<Status>(STATUS.idle);
    const [data, setData] = useState<SearchResponse | null>(null);
    const [region, setRegion] = useState<SearchRegion>(() =>
        regionFromUrl(new URLSearchParams(window.location.search)),
    );
    const [reviewLang, setReviewLang] = useState<ReviewLang>(DEFAULT_REVIEW_LANG);
    const [searchContext, setSearchContext] = useState<SearchContext | null>(null);
    const [query, setQuery] = useState(
        () => normalizeQuery(new URLSearchParams(window.location.search).get("game")),
    );
    const startedFromUrl = useRef(false);

    const executeSearch = useCallback(
        async (
          query: string,
          nextRegion: SearchRegion,
          steam?: string,
          nextReviewLang: ReviewLang = reviewLang,
          options: { preserveData?: boolean } = {},
        ) => {
          setStatus(STATUS.loading);
          setError(null);
          if (!options.preserveData) {
            setData(null);
          }
    
          try {
            const result = await searchGames(query, nextRegion, steam, nextReviewLang);
            setData(result);
            setSearchContext({ query, region: nextRegion, steam: steam?.trim() || undefined });
            setStatus(STATUS.success);
            if (!options.preserveData) {
              setResetKey((key) => key + 1);
            }
          } catch (cause) {
            if (options.preserveData) {
              setStatus(STATUS.success);
              return;
            }
    
            setStatus(STATUS.error);
            setError(cause instanceof Error ? cause.message : TEXT.searchFailed);
          }
        },
        [reviewLang],
    );

    useEffect(() => {
        if (startedFromUrl.current) {
          return;
        }

        const params = new URLSearchParams(window.location.search);
        const game = normalizeQuery(params.get("game"));
        const hasRegion = Boolean(params.get("region")?.trim());
        if (!game && !hasRegion) {
          return;
        }

        startedFromUrl.current = true;
        const regionFromQuery = regionFromUrl(params);
        setRegion(regionFromQuery);
        if (!game) {
          return;
        }

        setQuery(game);
        executeSearch(game, regionFromQuery, undefined, DEFAULT_REVIEW_LANG);
    }, [executeSearch]);

    async function handleSearch(query: string, nextRegion: string, steam?: string) {
        const region = nextRegion as SearchRegion;
        if (
            status === STATUS.success &&
            data &&
            searchContext &&
            isSameSearch(searchContext, query, region, steam)
        ) {
            return;
        }

        await executeSearch(query, region, steam, reviewLang);
      }
    
      function handleReviewLangChange(nextReviewLang: ReviewLang) {
        setReviewLang(nextReviewLang);
        if (!searchContext || status === STATUS.loading) {
          return;
        }
    
        void executeSearch(
          searchContext.query,
          region,
          searchContext.steam,
          nextReviewLang,
          { preserveData: true },
        );
    }

    function handleReset() {
        if (status === STATUS.loading) {
          return;
        }

        setStatus(STATUS.idle);
        setData(null);
        setError(null);
        setSearchContext(null);
        setRegion(DEFAULT_SEARCH_REGION);
        setReviewLang(DEFAULT_REVIEW_LANG);
        setQuery("");
        setResetKey((key) => key + 1);
    }

    return {
        inputs: {
            setRegion,
            setQuery,
            handleSearch,
            handleReviewLangChange,
            handleReset,
        },
        outputs: {
            data,
            error,
            status,
            region,
            query,
            resetKey,
            reviewLang,
        }
    }
};