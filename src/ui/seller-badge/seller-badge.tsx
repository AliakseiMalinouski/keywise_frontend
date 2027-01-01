import { TEXT } from '&constants';

import * as styles from './seller-badge.module.css';

type SellerBadgeProps = {
  isKeyshop: boolean;
  tone?: 'default' | 'inverse';
};

const VARIANTS = {
  keyshop: { label: TEXT.keyshopBadge, hint: TEXT.keyshopHint },
  official: { label: TEXT.officialBadge, hint: TEXT.officialHint },
} as const;

export function SellerBadge({ isKeyshop, tone = 'default' }: SellerBadgeProps) {
  const kind = isKeyshop ? 'keyshop' : 'official';
  const { label, hint } = VARIANTS[kind];
  const base = `${styles.badge} ${styles[kind]}`;

  return (
    <span className={tone === 'inverse' ? `${base} ${styles.inverse}` : base} title={hint}>
      {label}
    </span>
  );
}
