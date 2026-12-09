import type { Localized } from '../i18n/lang.ts';

/** Who the site is about, and how to reach him. Everything here comes from the brief. */
export const person = {
  name: 'Yann Lebib',
  role: {
    fr: 'Développeur Full Stack TypeScript / React',
    en: 'Full Stack Developer, TypeScript / React',
  } satisfies Localized,
  status: {
    fr: 'Disponible immédiatement · CDI · Paris / télétravail',
    en: 'Available now · Permanent contract · Paris / remote',
  } satisfies Localized,
  pitch: {
    fr: 'Je mène une fonctionnalité de la conception à la production, j’explique clairement mes choix techniques et je soigne les détails.',
    en: 'I take a feature from design to production, explain my technical choices clearly and take care of the details.',
  } satisfies Localized,
  email: 'lebib.yann@gmail.com',
  github: 'https://github.com/LebibYann',
  linkedin: 'https://www.linkedin.com/in/yannlebib/',
  /** Served from public/. The button only appears once the file is there. */
  cvPath: '/cv-yann-lebib.pdf',
} as const;

