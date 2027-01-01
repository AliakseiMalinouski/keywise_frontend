import { cleanup, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import { TEXT } from '&constants';
import type { Offer, SearchResponse } from '&types';

import { OffersTable } from '../offers-table.tsx';

const retail: Offer = {
  source: 'GOG',
  title: 'Hades',
  url: 'https://example.com/gog',
  price: { amount: 59.99, currency: 'PLN' },
  isKeyshop: false,
};

const keyshop: Offer = {
  source: 'Eneba',
  title: 'Hades',
  url: 'https://example.com/eneba',
  price: { amount: 39.99, currency: 'PLN' },
  isKeyshop: true,
};

const data: SearchResponse = {
  result: [{ source: 'nexarda', data: [retail, keyshop] }],
  best: null,
  rating: null,
  requirements: null,
};

function rowOf(store: string) {
  return screen.getByText(store).closest('[role="row"]') as HTMLElement;
}

describe('OffersTable seller badge', () => {
  afterEach(() => {
    cleanup();
  });

  it('marks keyshop offers as keyshops and retail offers as official stores', () => {
    render(<OffersTable data={data} />);

    expect(within(rowOf('Eneba')).getByTitle(TEXT.keyshopHint).textContent).toBe(
      TEXT.keyshopBadge,
    );
    expect(within(rowOf('GOG')).getByTitle(TEXT.officialHint).textContent).toBe(
      TEXT.officialBadge,
    );
  });
});
