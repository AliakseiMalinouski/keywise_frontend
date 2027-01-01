import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { TEXT } from '&constants';
import type { BestOffer as BestOfferData } from '&types';

import { BestOffer } from '../best-offer.tsx';

const offer: BestOfferData = {
  source: 'GG.deals keyshops',
  title: 'Hades',
  url: 'https://example.com/hades',
  region: 'pl',
  price: { amount: 49.99, currency: 'PLN' },
  isKeyshop: false,
  marketplace: 'gg.deals',
};

function renderOffer(isKeyshop: boolean) {
  render(
    <BestOffer
      offer={{ ...offer, isKeyshop }}
      requirements={null}
      copied={false}
      onShare={vi.fn()}
    />,
  );
}

describe('BestOffer seller badge', () => {
  afterEach(() => {
    cleanup();
  });

  it('shows the badge when the best offer comes from a keyshop', () => {
    renderOffer(true);

    expect(screen.getByTitle(TEXT.keyshopHint).textContent).toBe(TEXT.keyshopBadge);
  });

  it('shows the official badge for a retail offer', () => {
    renderOffer(false);

    expect(screen.getByTitle(TEXT.officialHint).textContent).toBe(TEXT.officialBadge);
  });
});
