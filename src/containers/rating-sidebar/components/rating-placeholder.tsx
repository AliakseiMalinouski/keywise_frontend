import * as styles from './rating-placeholder.module.css';

type RatingPlaceholderLink = {
  href: string;
  label: string;
};

type RatingPlaceholderProps = {
  link?: RatingPlaceholderLink;
  message: string;
};

export function RatingPlaceholder({
  link,
  message,
}: RatingPlaceholderProps) {
  return (
    <div className={styles.frame}>
      <div className={styles.content}>
        <p className={styles.placeholder} role="status">
          {message}
        </p>
        {link && (
          <a
            className={styles.link}
            href={link.href}
            rel="noopener noreferrer"
            target="_blank"
          >
            {link.label}
          </a>
        )}
      </div>
    </div>
  );
}
