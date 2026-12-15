const LOCALE = 'en-US';

// Dates are stored as UTC midnight, so always format in UTC
// to avoid the day shifting by timezone.

/** e.g. "Dec 14, 2026" (post list) */
export const formatShortDate = (date: Date) =>
  date.toLocaleDateString(LOCALE, {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });

/** e.g. "December 14, 2026" (post page) */
export const formatLongDate = (date: Date) =>
  date.toLocaleDateString(LOCALE, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
