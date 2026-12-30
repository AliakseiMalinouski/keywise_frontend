import { cleanup, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { DEFAULT_REVIEW_LANG, DEFAULT_SEARCH_REGION, STATUS, TEXT, type Status } from '&constants';
import type { SearchResponse } from '&network';

import { searchResponseFixture } from '../../../hooks/use-search/__fixtures__/search-response.ts';
import { useSearch } from '../../../hooks/use-search';
import { RootPage } from '../root.page.tsx';

vi.mock('../../../hooks/use-search', () => ({ useSearch: vi.fn() }));

const useSearchMock = vi.mocked(useSearch);

function renderPage(status: Status, data: SearchResponse | null) {
  useSearchMock.mockReturnValue({
    inputs: {
      setRegion: vi.fn(),
      setQuery: vi.fn(),
      handleSearch: vi.fn(),
      handleReviewLangChange: vi.fn(),
      handleReset: vi.fn(),
    },
    outputs: {
      data,
      error: status === STATUS.error ? 'Search failed' : null,
      status,
      region: DEFAULT_SEARCH_REGION,
      query: '',
      resetKey: 0,
      reviewLang: DEFAULT_REVIEW_LANG,
    },
  });

  render(
    <MemoryRouter>
      <RootPage />
    </MemoryRouter>,
  );
}

function querySidebar() {
  return screen.queryByRole('complementary', { name: TEXT.ratingTitle });
}

describe('RootPage rating sidebar', () => {
  afterEach(() => {
    cleanup();
  });

  it.each([STATUS.idle, STATUS.loading, STATUS.error])(
    'is hidden while there is no search response (%s)',
    (status) => {
      renderPage(status, null);

      expect(querySidebar()).toBeNull();
    },
  );

  it('appears once the search response arrives', () => {
    renderPage(STATUS.success, searchResponseFixture);

    expect(querySidebar()).not.toBeNull();
  });

  it('stays visible while reviews reload for the same response', () => {
    renderPage(STATUS.loading, searchResponseFixture);

    expect(querySidebar()).not.toBeNull();
  });
});
