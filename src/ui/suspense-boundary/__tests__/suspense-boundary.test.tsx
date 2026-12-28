import { lazy, type ReactElement } from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { TEXT } from '&constants';

import { SuspenseBoundary } from '../suspense-boundary.tsx';

describe('SuspenseBoundary', () => {
  it('shows the spinner while a lazy child loads, then the child', async () => {
    let resolve: (module: { default: () => ReactElement }) => void = () => {};
    const Lazy = lazy(
      () =>
        new Promise<{ default: () => ReactElement }>((done) => {
          resolve = done;
        }),
    );

    render(
      <SuspenseBoundary>
        <Lazy />
      </SuspenseBoundary>,
    );

    expect(screen.getByRole('status', { name: TEXT.contentLoading })).toBeTruthy();

    resolve({ default: () => <p>Loaded</p> });

    expect(await screen.findByText('Loaded')).toBeTruthy();
    expect(screen.queryByRole('status')).toBeNull();
  });

  it('renders ready children without a fallback', () => {
    render(
      <SuspenseBoundary>
        <p>Ready</p>
      </SuspenseBoundary>,
    );

    expect(screen.getByText('Ready')).toBeTruthy();
    expect(screen.queryByRole('status')).toBeNull();
  });
});
