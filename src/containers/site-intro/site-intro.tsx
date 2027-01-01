import { TEXT } from '&constants';

import * as styles from './site-intro.module.css';

function IntroNote({ heading, text }: { heading: string; text: string }) {
  return (
    <div className={styles.noteBlock}>
      <h4 className={styles.noteHeading}>{heading}</h4>
      <p className={styles.paragraph}>{text}</p>
    </div>
  );
}

export function SiteIntroSections() {
  return (
    <div className={styles.body}>
      {TEXT.introSections.map((section) => (
        <section key={section.heading} className={styles.section}>
          <h3 className={styles.sectionHeading}>{section.heading}</h3>
          <p className={styles.paragraph}>{section.text}</p>
          {'notes' in section &&
            section.notes?.map((note) => (
              <IntroNote key={note.heading} heading={note.heading} text={note.text} />
            ))}
        </section>
      ))}
    </div>
  );
}
