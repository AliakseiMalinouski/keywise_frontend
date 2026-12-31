import { act, renderHook, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { DEFAULT_SEARCH_REGION, MAX_QUERY_LENGTH, STATUS, TEXT } from '&constants';

import { searchGames } from '../api/index.ts';
import { searchResponseFixture } from '../__fixtures__/search-response.ts';
import { useSearch } from '../use-search.ts';

vi.mock('../api/index.ts', () => ({ searchGames: vi.fn() }));

const searchGamesMock = vi.mocked(searchGames);

describe('useSearch', () => {
  beforeEach(() => {
    window.history.replaceState(null, '', '/');
    searchGamesMock.mockReset();
  });

  afterEach(() => {
    window.history.replaceState(null, '', '/');
  });

  it('normalizes and truncates the game from the URL', async () => {
    searchGamesMock.mockResolvedValue(searchResponseFixture);
    const long = 'a'.repeat(5000);
    window.history.replaceState(null, '', `/?game=%20${long}%0A&region=us`);

    const { result } = renderHook(() => useSearch());

    await waitFor(() => expect(searchGamesMock).toHaveBeenCalledTimes(1));
    expect(result.current.outputs.query).toBe('a'.repeat(MAX_QUERY_LENGTH));
    expect(searchGamesMock.mock.calls[0][0]).toBe('a'.repeat(MAX_QUERY_LENGTH));
  });

  it('does not search when the game from the URL is only control characters', () => {
    window.history.replaceState(null, '', '/?game=%00%07%20');

    renderHook(() => useSearch());

    expect(searchGamesMock).not.toHaveBeenCalled();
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

  it.each([
    ['the same query', 'Hades'],
    ['a query differing only in case and spaces', '  hADES '],
  ])('does not search again for %s, region and Steam profile', async (_label, query) => {
    searchGamesMock.mockResolvedValue(searchResponseFixture);
    const { result } = renderHook(() => useSearch());
    await act(() => result.current.inputs.handleSearch('Hades', 'us', 'gabe'));

    await act(() => result.current.inputs.handleSearch(query, 'us', ' gabe '));

    expect(searchGamesMock).toHaveBeenCalledTimes(1);
    expect(result.current.outputs.data).toBe(searchResponseFixture);
  });

  it.each([
    ['the query', 'Hades II', 'us', 'gabe'],
    ['the region', 'Hades', 'de', 'gabe'],
    ['the Steam profile', 'Hades', 'us', 'other'],
    ['the Steam profile is removed', 'Hades', 'us', undefined],
  ])('searches again when %s changes', async (_label, query, region, steam) => {
    searchGamesMock.mockResolvedValue(searchResponseFixture);
    const { result } = renderHook(() => useSearch());
    await act(() => result.current.inputs.handleSearch('Hades', 'us', 'gabe'));

    await act(() => result.current.inputs.handleSearch(query, region, steam));

    expect(searchGamesMock).toHaveBeenCalledTimes(2);
  });

  it('searches again after a failed search', async () => {
    searchGamesMock.mockRejectedValueOnce(new Error('boom')).mockResolvedValue(searchResponseFixture);
    const { result } = renderHook(() => useSearch());
    await act(() => result.current.inputs.handleSearch('Hades', 'us'));

    await act(() => result.current.inputs.handleSearch('Hades', 'us'));

    expect(searchGamesMock).toHaveBeenCalledTimes(2);
    expect(result.current.outputs.status).toBe(STATUS.success);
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
