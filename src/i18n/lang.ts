export const LANGS = ['fr', 'en'] as const;
export type Lang = (typeof LANGS)[number];

/** A text that exists in every language of the site. */
export type Localized<T = string> = Readonly<Record<Lang, T>>;

/** Home page of each language. */
export const HOME: Localized = { fr: '/', en: '/en/' };

/** The "Measures and eco-design" page, linked from the footer. */
export const MEASURES: Localized = { fr: '/mesures/', en: '/en/measures/' };
