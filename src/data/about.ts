import type { Localized } from '../i18n/lang.ts';

/** Yann's own statement, validated with him (December 2026). */
export const about: Localized<readonly string[]> = {
  fr: [
    'Aujourd’hui, l’empreinte environnementale du numérique vient surtout de la fabrication des appareils. À mon échelle, je veux faire la différence : des services légers qui tournent bien sur un vieux téléphone, une infrastructure dimensionnée au besoin réel, et le bon outil pour chaque tâche.',
    'L’IA fait désormais partie de notre métier, et j’ai conscience qu’elle a un coût : elle repose sur des data centers dont l’empreinte ne cesse d’augmenter. Il est donc de notre responsabilité de l’utiliser en connaissance de cause, pour coder comme dans les produits que l’on livre : un modèle à la mesure de la tâche, du code classique là où il suffit, et le temps gagné réinvesti dans des solutions plus sobres plutôt que dans toujours plus de fonctionnalités.',
  ],
  en: [
    'Today, the environmental footprint of digital technology comes mostly from manufacturing devices. At my level, I want to make a difference: lightweight services that run well on an old phone, infrastructure sized to real needs, and the right tool for each task.',
    'AI is now part of our job, and I am aware that it has a cost: it relies on data centres whose footprint keeps growing. So it is our responsibility to use it knowingly, both when writing code and in the products we ship: a model that fits the task, plain code where it is enough, and the time saved reinvested in leaner solutions rather than in ever more features.',
  ],
};

/** Sources for the facts in the statement. */
export const aboutSources: readonly { href: string; label: Localized }[] = [
  {
    href: 'https://www.arcep.fr/la-regulation/grands-dossiers-thematiques-transverses/lempreinte-environnementale-du-numerique/etude-ademe-arcep-empreinte-environnemental-numerique-2020-2030-2050.html',
    label: { fr: 'étude ADEME-Arcep sur l’empreinte du numérique', en: 'ADEME-Arcep study on the footprint of digital technology' },
  },
  {
    href: 'https://www.arcep.fr/cartes-et-donnees/nos-publications-chiffrees/impact-environnemental/derniers-chiffres.html',
    label: { fr: 'enquête annuelle de l’Arcep', en: 'Arcep annual survey' },
  },
  {
    href: 'https://www.arcep.fr/actualites/actualites-et-communiques/detail/n/rapport-ia-et-environnement-210526.html',
    label: { fr: 'rapport de l’Arcep sur l’IA et l’environnement (mai 2026)', en: 'Arcep report on AI and the environment (May 2026, in French)' },
  },
];
