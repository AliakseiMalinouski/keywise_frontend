import { memo } from 'react';

import type { GameRating, SteamReview } from '&network';
import { STATUS, TEXT, type ReviewLang, type Status } from '&constants';
import { RatingContent } from './components/rating-content.tsx';
import { RatingCover } from './components/rating-cover.tsx';
import { RatingHeader } from './components/rating-header.tsx';
import { RatingPlaceholder } from './components/rating-placeholder.tsx';
import { RatingReviewLanguageSelect } from './components/rating-review-language-select.tsx';
import { RatingReviews } from './components/rating-reviews.tsx';
import * as styles from './rating-sidebar.module.css';

type RatingSidebarProps = {
  image?: string;
  onReviewLangChange: (reviewLang: ReviewLang) => void;
  rating: GameRating | null;
  reviewLang: ReviewLang;
  reviewsLoading?: boolean;
  status: Status;
};

export const RatingSidebar = memo(function RatingSidebar({
  image,
  onReviewLangChange,
  rating,
  reviewLang,
  reviewsLoading = false,
  status,
}: RatingSidebarProps) {
  const isSuccess = status === STATUS.success;
  const placeholder = isSuccess && !rating && !image ? TEXT.ratingEmpty : null;
  const languageSelectDisabled = status === STATUS.loading;
  const headerTitle = rating?.title;
  const showContent = isSuccess || reviewsLoading;
  const contentRating = showContent ? rating : null;
  const cover =
    isSuccess && image
      ? { src: image, alt: rating?.title ?? TEXT.ratingTitle }
      : null;
  const reviews: SteamReview[] = contentRating?.reviews ?? [];

  return (
    <aside className={styles.sidebar} aria-labelledby="rating-sidebar-heading">
      <section className={styles.panel}>
        {cover && <RatingCover alt={cover.alt} src={cover.src} />}

        <RatingHeader title={headerTitle} />

        <RatingReviewLanguageSelect
          disabled={languageSelectDisabled}
          value={reviewLang}
          onChange={onReviewLangChange}
        />

        {placeholder && <RatingPlaceholder message={placeholder} />}

        {contentRating && <RatingContent rating={contentRating} />}

        {showContent && (
          <RatingReviews reviews={reviews} reviewsLoading={reviewsLoading} />
        )}
      </section>
    </aside>
  );
});
