import type { Localized } from '../i18n/lang.ts';

/** Choices that anyone can check in the browser's network tab. */
export const facts: Localized<readonly string[]> = {
  fr: [
    'Pages statiques : le HTML est produit une fois, au déploiement. Pas de serveur d’application ni de base de données à faire tourner.',
    'Aucun traceur, aucun cookie, aucun service tiers : tout est servi depuis ce domaine.',
    'Une seule police web, réduite aux caractères latins et à une graisse ; le texte courant utilise la police de l’appareil.',
    'Le JavaScript des démos ne se charge que lorsqu’on ouvre une simulation. Sans JavaScript, tout le contenu reste lisible.',
    'Images en AVIF ou WebP, à la taille d’affichage, chargées seulement à l’approche.',
  ],
  en: [
    'Static pages: the HTML is produced once, at deployment. No application server or database to keep running.',
    'No trackers, no cookies, no third-party services: everything is served from this domain.',
    'A single web font, cut down to Latin characters and one weight; body text uses the device’s own font.',
    'The demos’ JavaScript only loads when a simulation is opened. Without JavaScript, all the content stays readable.',
    'Images in AVIF or WebP, at their display size, loaded only as they come near.',
  ],
};

export type BudgetId = 'weight' | 'requests' | 'js' | 'lcp' | 'cls' | 'lighthouse';

export interface Threshold {
  readonly id: BudgetId;
  readonly label: Localized;
  readonly limit: Localized;
  readonly why: Localized;
}

/** Same values as the CI check (and CLAUDE.md). */
export const budget: readonly Threshold[] = [
  {
    id: 'weight',
    label: { fr: 'Poids transféré pour afficher l’accueil, compressé', en: 'Data transferred to display the home page, compressed' },
    limit: { fr: '60 Ko', en: '60 KB' },
    why: {
      fr: 'Rester rapide sur un réseau lent. Les images hors écran ne comptent pas : elles ne se chargent qu’à l’approche.',
      en: 'Stay fast on a slow network. Off-screen images do not count: they only load as they come near.',
    },
  },
  {
    id: 'requests',
    label: { fr: 'Requêtes au chargement', en: 'Requests on load' },
    limit: { fr: '4', en: '4' },
    why: { fr: 'Chaque requête ajoute un aller-retour réseau.', en: 'Each request adds a network round trip.' },
  },
  {
    id: 'js',
    label: { fr: 'JavaScript chargé au départ, compressé', en: 'JavaScript loaded up front, compressed' },
    limit: { fr: '5 Ko', en: '5 KB' },
    why: {
      fr: 'Le contenu n’en a pas besoin. Les démos ne chargent leur code que lorsqu’on les ouvre.',
      en: 'The content does not need it. The demos only load their code when opened.',
    },
  },
  {
    id: 'lcp',
    label: { fr: 'Largest Contentful Paint, profil mobile Lighthouse', en: 'Largest Contentful Paint, Lighthouse mobile profile' },
    limit: { fr: '2,5 s', en: '2.5 s' },
    why: { fr: 'Seuil « bon » des Core Web Vitals.', en: 'The Core Web Vitals “good” threshold.' },
  },
  {
    id: 'cls',
    label: { fr: 'Cumulative Layout Shift', en: 'Cumulative Layout Shift' },
    limit: { fr: '0,1', en: '0.1' },
    why: {
      fr: 'Seuil « bon » des Core Web Vitals : rien ne saute pendant la lecture.',
      en: 'The Core Web Vitals “good” threshold: nothing jumps while reading.',
    },
  },
  {
    id: 'lighthouse',
    label: { fr: 'Scores Lighthouse', en: 'Lighthouse scores' },
    limit: { fr: '90 / 95', en: '90 / 95' },
    why: {
      fr: '90 au minimum en performance, 95 en accessibilité, bonnes pratiques et SEO.',
      en: 'At least 90 for performance, 95 for accessibility, best practices and SEO.',
    },
  },
];

/** What the CI writes to src/data/measured.json after measuring the live site. */
export interface Measured {
  /** ISO date of the measurement. */
  readonly date: string;
  readonly url: string;
  readonly weightKB: number;
  readonly requests: number;
  readonly jsKB: number;
  readonly lcpSeconds: number;
  readonly cls: number;
  readonly lighthouse: { readonly performance: number; readonly accessibility: number; readonly bestPractices: number; readonly seo: number };
}

/** A measured value, written the way each language writes numbers. */
export function formatMeasure(m: Measured, id: BudgetId, lang: 'fr' | 'en'): string {
  const n = (value: number, digits: number) =>
    new Intl.NumberFormat(lang === 'fr' ? 'fr-FR' : 'en-GB', { maximumFractionDigits: digits, minimumFractionDigits: digits }).format(value);
  const kb = lang === 'fr' ? 'Ko' : 'KB';
  switch (id) {
    case 'weight':
      return `${n(m.weightKB, 0)} ${kb}`;
    case 'requests':
      return n(m.requests, 0);
    case 'js':
      return `${n(m.jsKB, 1)} ${kb}`;
    case 'lcp':
      return `${n(m.lcpSeconds, 2)} s`;
    case 'cls':
      return n(m.cls, 2);
    case 'lighthouse': {
      const { performance, accessibility, bestPractices, seo } = m.lighthouse;
      return [performance, accessibility, bestPractices, seo].join(' / ');
    }
  }
}

// The file only exists once the CI check runs: until then the budget is not shown at all.
const files = import.meta.glob<Measured>('./measured.json', { eager: true, import: 'default' });
export const measured: Measured | null = Object.values(files)[0] ?? null;

/** [À COMPLÉTER] The RGESN declaration: the section appears once this URL is filled in. */
export const rgesnDeclarationUrl: string | undefined = undefined;

export const sources = {
  rgesn: 'https://www.arcep.fr/demarches-et-services/professionnels/referentiel-general-ecoconception-services-numeriques.html',
  carbon: 'https://www.debugbear.com/blog/website-carbon-emissions',
} as const;
