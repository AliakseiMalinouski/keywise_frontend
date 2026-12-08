import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { useCopyGameLink } from '../use-copy-game-link.ts';

describe('useCopyGameLink', () => {
  const writeText = vi.fn();

  beforeEach(() => {
    vi.useFakeTimers();
    writeText.mockReset();
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('copies a share link and resets copied after timeout', async () => {
    writeText.mockResolvedValue(undefined);
    const { result } = renderHook(() => useCopyGameLink('de'));

    await act(() => result.current.copyGameLink('  Hades '));

    const url = new URL(writeText.mock.calls[0][0]);
    expect(url.searchParams.get('game')).toBe('Hades');
    expect(url.searchParams.get('region')).toBe('de');
    expect(result.current.copied).toBe(true);

    act(() => {
      vi.advanceTimersByTime(2000);
    });
    expect(result.current.copied).toBe(false);
  });

  it('ignores blank titles', async () => {
    const { result } = renderHook(() => useCopyGameLink('us'));

    await act(() => result.current.copyGameLink('   '));

    expect(writeText).not.toHaveBeenCalled();
    expect(result.current.copied).toBe(false);
  });

  it('does not mark copied when clipboard fails', async () => {
    writeText.mockRejectedValue(new Error('denied'));
    const { result } = renderHook(() => useCopyGameLink('us'));

    await act(() => result.current.copyGameLink('Hades'));

    expect(result.current.copied).toBe(false);
  });
});
