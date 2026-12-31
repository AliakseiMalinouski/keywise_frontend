import { TEXT } from '&constants';

import { GAMING_COMMUNITIES } from '../../site-footer.const.ts';
import * as styles from '../../site-footer.module.css';
import { Subheading } from '../subheading';

export function GamingCommunities() {
  return (
    <Subheading title={TEXT.footerCommunitiesHeading}>
      <p className={styles.sources}>
        {GAMING_COMMUNITIES.map((community, index) => (
          <span key={community.href}>
            {index > 0 ? (
              <span className={styles.sep} aria-hidden>
                ·
              </span>
            ) : null}
            <a
              className={styles.link}
              href={community.href}
              rel="noopener noreferrer nofollow"
              target="_blank"
            >
              {community.name}
            </a>
          </span>
        ))}
      </p>
    </Subheading>
  );
}
