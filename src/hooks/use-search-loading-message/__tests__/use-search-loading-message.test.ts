import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { TEXT } from '&constants';

import { useSearchLoadingMessage } from '../use-search-loading-message.ts';

describe('useSearchLoadingMessage', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('returns the first message while inactive', () => {
    const { result } = renderHook(() => useSearchLoadingMessage(false));

    expect(result.current.message).toBe(TEXT.searchLoadingMessages[0]);
    expect(result.current.messageKey).toBe(0);
  });

  it('rotates messages while active', () => {
    const { result } = renderHook(() => useSearchLoadingMessage(true));

    act(() => {
      vi.advanceTimersByTime(2000);
    });

    expect(result.current.messageKey).toBe(1);
    expect(result.current.message).toBe(TEXT.searchLoadingMessages[1]);
  });

  it('resets when deactivated', () => {
    const { result, rerender } = renderHook(
      ({ active }) => useSearchLoadingMessage(active),
      { initialProps: { active: true } },
    );
    act(() => {
      vi.advanceTimersByTime(2000);
    });

    rerender({ active: false });

    expect(result.current.messageKey).toBe(0);
  });
});
