import type { ReactNode } from 'react';

import { TEXT } from '&constants';

import { DataSources } from './components/data-sources';
import { GamingCommunities } from './components/gaming-communities';
import { Subheading } from './components/subheading';
import { ALTERNATIVE_TO, GITHUB, VIBED_MARKET } from './site-footer.const.ts';
import * as styles from './site-footer.module.css';

type SiteFooterProps = {
  nav?: ReactNode;
};

export function SiteFooter({ nav }: SiteFooterProps) {
  return (
    <footer className={styles.footer}>
      <h2 className={styles.sectionHeading}>{TEXT.footerSectionHeading}</h2>
      <Subheading title={TEXT.footerNavHeading}>
        {nav ? <div className={styles.nav}>{nav}</div> : null}
      </Subheading>
      <DataSources />
      <GamingCommunities />
      <p className={styles.bottom}>
        <a
          className={styles.link}
          href={VIBED_MARKET.href}
          rel="noopener noreferrer"
          target="_blank"
        >
          {TEXT.footerVibedMarket}
        </a>
        <span className={styles.sep} aria-hidden>
          ·
        </span>
        <a
          className={styles.link}
          href={ALTERNATIVE_TO.href}
          rel="noopener noreferrer"
          target="_blank"
        >
          {TEXT.footerAlternativeTo}
        </a>
        <span className={styles.sep} aria-hidden>
          ·
        </span>
        <a
          className={styles.link}
          href={GITHUB.href}
          rel="noopener noreferrer"
          target="_blank"
        >
          {TEXT.footerGithub}
        </a>
      </p>
    </footer>
  );
}
