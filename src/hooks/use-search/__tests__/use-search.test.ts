import { act, renderHook, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { searchGames } from '&network';
import { DEFAULT_SEARCH_REGION, STATUS, TEXT } from '&constants';

import { searchResponseFixture } from '../__fixtures__/search-response.ts';
import { useSearch } from '../use-search.ts';

vi.mock('&network', () => ({ searchGames: vi.fn() }));

const searchGamesMock = vi.mocked(searchGames);

describe('useSearch', () => {
  beforeEach(() => {
    window.history.replaceState(null, '', '/');
    searchGamesMock.mockReset();
  });

  afterEach(() => {
    window.history.replaceState(null, '', '/');
  });

  it('starts idle with defaults', () => {
    const { result } = renderHook(() => useSearch());

    expect(result.current.outputs.status).toBe(STATUS.idle);
    expect(result.current.outputs.region).toBe(DEFAULT_SEARCH_REGION);
    expect(result.current.outputs.query).toBe('');
    expect(result.current.outputs.data).toBeNull();
  });

  it('stores data on successful search', async () => {
    searchGamesMock.mockResolvedValue(searchResponseFixture);
    const { result } = renderHook(() => useSearch());

    await act(() => result.current.inputs.handleSearch('Hades', 'us'));

    expect(result.current.outputs.status).toBe(STATUS.success);
    expect(result.current.outputs.data).toBe(searchResponseFixture);
  });

  it('sets error status and message on failure', async () => {
    searchGamesMock.mockRejectedValue(new Error('boom'));
    const { result } = renderHook(() => useSearch());

    await act(() => result.current.inputs.handleSearch('Hades', 'us'));

    expect(result.current.outputs.status).toBe(STATUS.error);
    expect(result.current.outputs.error).toBe('boom');
  });

  it('falls back to default message for non-Error rejections', async () => {
    searchGamesMock.mockRejectedValue('nope');
    const { result } = renderHook(() => useSearch());

    await act(() => result.current.inputs.handleSearch('Hades', 'us'));

    expect(result.current.outputs.error).toBe(TEXT.searchFailed);
  });

  it('resets state', async () => {
    searchGamesMock.mockResolvedValue(searchResponseFixture);
    const { result } = renderHook(() => useSearch());
    await act(() => result.current.inputs.handleSearch('Hades', 'us'));

    act(() => result.current.inputs.handleReset());

    expect(result.current.outputs.status).toBe(STATUS.idle);
    expect(result.current.outputs.data).toBeNull();
    expect(result.current.outputs.query).toBe('');
  });

  it('runs a search from the URL on mount', async () => {
    window.history.replaceState(null, '', '/?game=Hades&region=de');
    searchGamesMock.mockResolvedValue(searchResponseFixture);

    const { result } = renderHook(() => useSearch());

    await waitFor(() =>
      expect(result.current.outputs.status).toBe(STATUS.success),
    );
    expect(searchGamesMock).toHaveBeenCalledWith('Hades', 'de', undefined, expect.any(String));
    expect(result.current.outputs.query).toBe('Hades');
    expect(result.current.outputs.region).toBe('de');
  });
});
