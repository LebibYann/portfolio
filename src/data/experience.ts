import type { YearMonth } from '../i18n/format.ts';
import type { Localized } from '../i18n/lang.ts';

export interface Job {
  readonly role: Localized;
  readonly company: Localized;
  readonly place: Localized;
  readonly start: YearMonth;
  readonly end: YearMonth;
  /** Context of the mission, when there is one. */
  readonly mission?: Localized;
  readonly highlights: Localized<readonly string[]>;
}

/** Most recent first. Wording from the brief; the English says exactly the same. */
export const jobs: readonly Job[] = [
  {
    role: { fr: 'Développeur Full Stack', en: 'Full Stack Developer' },
    company: { fr: 'Polycea (ex-Polyconseil)', en: 'Polycea (formerly Polyconseil)' },
    place: { fr: 'Paris, stage hybride', en: 'Paris, hybrid internship' },
    start: '2026-03',
    end: '2026-08',
    mission: {
      fr: 'Mission pour Indigo Group : Nora, plateforme de pilotage à distance de parkings (vidéo, interphonie, alarmes, commandes), équipe de 6.',
      en: 'Assignment for Indigo Group: Nora, a platform for operating car parks remotely (video, intercom, alarms, commands), team of 6.',
    },
    highlights: {
      fr: [
        'Observabilité, chantier mené seul de l’analyse à la production : logs JSON structurés (Pino), identifiant de corrélation pour suivre une requête à travers les ~15 processus de l’application, masquage des données sensibles, Fluent Bit reconfiguré dans le cluster Kubernetes pour Grafana.',
        'Vérification après paiement, de l’étude à la production : comparaison des fournisseurs, test de Twilio Lookup sur de vrais numéros, recommandation présentée aux développeurs et chefs de projet, puis développement des parcours e-mail et téléphone.',
        'Cache partagé Azure Cache for Redis entre les pods, à la place du cache mémoire local.',
        'Migration de l’intégration Orbility vers sa nouvelle API REST, parmi une dizaine d’intégrations externes (TCP binaire, SOAP, REST, IoT).',
        'Optimisation PostgreSQL : régression repérée dans mon propre index, remplacé par un index trigramme.',
      ],
      en: [
        'Observability, a project I led alone from analysis to production: structured JSON logs (Pino), a correlation ID to follow a request across the application’s ~15 processes, masking of sensitive data, Fluent Bit reconfigured in the Kubernetes cluster for Grafana.',
        'Post-payment verification, from study to production: comparison of providers, testing Twilio Lookup on real numbers, recommendation presented to developers and project managers, then development of the email and phone flows.',
        'Shared cache on Azure Cache for Redis across pods, replacing the local in-memory cache.',
        'Migration of the Orbility integration to its new REST API, one of about ten external integrations (binary TCP, SOAP, REST, IoT).',
        'PostgreSQL optimisation: spotted a regression caused by my own index and replaced it with a trigram index.',
      ],
    },
  },
  {
    role: { fr: 'Développeur Full Stack', en: 'Full Stack Developer' },
    company: { fr: 'C-Clerc CRM Notarial', en: 'C-Clerc CRM Notarial' },
    place: { fr: 'Paris, stage hybride', en: 'Paris, hybrid internship' },
    start: '2024-02',
    end: '2024-06',
    highlights: {
      fr: [
        'Constructeur de formulaires pour les études notariales : affichage structuré des réponses, pièces jointes, génération automatique à la création d’une étude.',
        'Évolution du CRM : filtres sur les contacts et campagnes, refonte de la gestion des tâches avec édition en ligne.',
      ],
      en: [
        'Form builder for notary offices: structured display of answers, attachments, automatic generation when an office is created.',
        'CRM improvements: filters on contacts and campaigns, redesigned task management with inline editing.',
      ],
    },
  },
  {
    role: { fr: 'Développeur Full Stack', en: 'Full Stack Developer' },
    company: { fr: 'Polyconseil', en: 'Polyconseil' },
    place: { fr: 'Paris, stage hybride', en: 'Paris, hybrid internship' },
    start: '2023-09',
    end: '2024-01',
    highlights: {
      fr: ['Correction de bugs et évolutions, principalement frontend.'],
      en: ['Bug fixes and improvements, mostly frontend.'],
    },
  },
];

export const education: Localized = {
  fr: 'Formation : Epitech, Master Expert en informatique et systèmes d’information (bac+5), octobre 2022 – juin 2026. TH Köln, année d’échange en Master 1, octobre 2024 – juillet 2025.',
  en: 'Education: Epitech, Master’s degree “Expert en informatique et systèmes d’information” (5 years of higher education), October 2022 – June 2026. TH Köln, exchange year in the first year of the Master’s, October 2024 – July 2025.',
};
