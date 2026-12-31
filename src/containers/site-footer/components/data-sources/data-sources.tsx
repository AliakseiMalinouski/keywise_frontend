import { TEXT } from '&constants';

import { DATA_SOURCES } from '../../site-footer.const.ts';
import * as styles from '../../site-footer.module.css';
import { Subheading } from '../subheading';

export function DataSources() {
  return (
    <Subheading title={TEXT.footerSourcesHeading}>
      <p className={styles.sources}>
        {TEXT.footerSources}{' '}
        {DATA_SOURCES.map((source, index) => (
          <span key={source.href}>
            {index > 0 ? ', ' : null}
            <a
              className={styles.link}
              href={source.href}
              rel="noopener noreferrer"
              target="_blank"
            >
              {source.name}
            </a>
          </span>
        ))}
        .
      </p>
      <p className={styles.disclaimer}>{TEXT.footerDisclaimer}</p>
    </Subheading>
  );
}
