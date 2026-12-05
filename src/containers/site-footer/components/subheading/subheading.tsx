import type { ReactNode } from 'react';

import * as styles from './subheading.module.css';

type SubheadingProps = {
  title: string;
  children?: ReactNode;
};

export function Subheading({ title, children }: SubheadingProps) {
  return (
    <>
      <h3 className={styles.subheading}>{title}</h3>
      {children}
    </>
  );
}
