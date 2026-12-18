// Kept apart from posts.ts: the post layout needs it, and posts.ts imports every post.
export const formatDate = (date: string, lang: 'de' | 'en') =>
  new Date(date).toLocaleDateString(lang === 'de' ? 'de-DE' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
