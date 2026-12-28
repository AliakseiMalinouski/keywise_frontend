import { Suspense, type ReactNode } from 'react';

import { TEXT } from '&constants';
import { Spinner } from '&ui/spinner';

import * as styles from './suspense-boundary.module.css';

type SuspenseBoundaryProps = {
  children: ReactNode;
};

export function SuspenseBoundary({ children }: SuspenseBoundaryProps) {
  return (
    <Suspense
      fallback={
        <div
          className={styles.fallback}
          role="status"
          aria-busy="true"
          aria-label={TEXT.contentLoading}
        >
          <Spinner />
        </div>
      }
    >
      {children}
    </Suspense>
  );
}
