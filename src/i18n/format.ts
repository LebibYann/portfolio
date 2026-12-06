import type { Lang } from './lang.ts';

/** A month, written "YYYY-MM" in the data files. */
export type YearMonth = `${number}-${number}`;

const LOCALES: Record<Lang, string> = { fr: 'fr-FR', en: 'en-GB' };

function toDate(month: YearMonth): Date {
  const [year, index] = month.split('-').map(Number);
  return new Date(Date.UTC(year!, index! - 1, 1));
}

/** "mars – août 2026", or "septembre 2023 – janvier 2024" across two years. */
export function formatPeriod(start: YearMonth, end: YearMonth, lang: Lang): string {
  const locale = LOCALES[lang];
  const from = toDate(start);
  const to = toDate(end);
  const sameYear = from.getUTCFullYear() === to.getUTCFullYear();
  const month = new Intl.DateTimeFormat(locale, { month: 'long', timeZone: 'UTC' });
  const monthYear = new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric', timeZone: 'UTC' });
  const first = sameYear ? month.format(from) : monthYear.format(from);
  const text = `${first} – ${monthYear.format(to)}`;
  return lang === 'en' ? text.replace(/^\p{Ll}/u, (c) => c.toUpperCase()) : text;
}
