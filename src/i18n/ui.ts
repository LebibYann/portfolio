import type { Localized } from './lang.ts';

/** Interface strings: navigation, buttons, headings. Content lives in src/data. */
export const ui = {
  meta: {
    title: { fr: 'Yann Lebib, développeur Full Stack TypeScript / React', en: 'Yann Lebib, Full Stack Developer, TypeScript / React' },
    description: {
      fr: 'Portfolio de Yann Lebib, développeur Full Stack TypeScript / React, disponible en CDI à Paris ou en télétravail : expérience, projets, contact.',
      en: 'Portfolio of Yann Lebib, Full Stack Developer (TypeScript / React), available for a permanent position in Paris or remote: experience, projects, contact.',
    },
  },
  nav: {
    label: { fr: 'Navigation principale', en: 'Main navigation' },
    experience: { fr: 'Expérience', en: 'Experience' },
    projects: { fr: 'Projets', en: 'Projects' },
    skills: { fr: 'Compétences', en: 'Skills' },
    about: { fr: 'À propos', en: 'About' },
    contact: { fr: 'Contact', en: 'Contact' },
    switchTo: { fr: 'English', en: 'Français' },
    skip: { fr: 'Aller au contenu', en: 'Skip to content' },
  },
  ids: {
    experience: { fr: 'experience', en: 'experience' },
    projects: { fr: 'projets', en: 'projects' },
    skills: { fr: 'competences', en: 'skills' },
    about: { fr: 'a-propos', en: 'about' },
    contact: { fr: 'contact', en: 'contact' },
  },
  hero: {
    label: { fr: 'Présentation', en: 'Introduction' },
    seeProjects: { fr: 'Voir les projets', en: 'See the projects' },
    cv: { fr: 'CV (PDF)', en: 'Résumé (PDF)' },
  },
  project: {
    frame: { fr: 'Cadre', en: 'Setting' },
    team: { fr: 'Équipe', en: 'Team' },
    period: { fr: 'Période', en: 'Period' },
    role: { fr: 'Mon rôle', en: 'My role' },
    sober: { fr: 'Choix sobre.', en: 'Resource-light choice.' },
    stack: { fr: 'Technologies', en: 'Technologies' },
    code: { fr: 'Voir le code', en: 'View the code' },
    demo: { fr: 'Démo', en: 'Demo' },
    video: { fr: 'Vidéo', en: 'Video' },
    apk: { fr: 'Télécharger l’APK', en: 'Download the APK' },
    screenshots: { fr: 'Captures du projet', en: 'Project screenshots' },
    fullSize: { fr: 'Voir en grand', en: 'View full size' },
    otherRepos: { fr: 'Autres dépôts', en: 'Other repositories' },
    simulation: { fr: 'Essayer la simulation', en: 'Try the simulation' },
    designNote: {
      fr: 'Diagramme de conception : le pool de supervision était prévu mais ne fait pas partie du code, et les plages d’adresses sont indicatives.',
      en: 'Design diagram: the monitoring pool was planned but is not part of the code, and the address ranges are indicative.',
    },
  },
  geneweb: {
    title: {
      fr: 'Le navigateur passe par le proxy de repli, qui fait servir les pages réécrites par le nouveau front SvelteKit et renvoie les autres vers le GeneWeb d’origine en OCaml.',
      en: 'The browser goes through the fallback proxy, which has rewritten pages served by the new SvelteKit front end and sends the others to the original GeneWeb in OCaml.',
    },
    follow: { fr: 'Suivre une requête :', en: 'Follow a request:' },
    newPage: { fr: 'Page déjà réécrite', en: 'Page already rewritten' },
    oldPage: { fr: 'Page pas encore réécrite', en: 'Page not rewritten yet' },
    idle: {
      fr: 'Le proxy de repli sert les pages réécrites et renvoie toutes les autres vers le GeneWeb d’origine.',
      en: 'The fallback proxy serves the rewritten pages and sends all the others to the original GeneWeb.',
    },
    newRoute: {
      fr: 'Page déjà réécrite : le proxy de repli la fait servir par le nouveau front SvelteKit.',
      en: 'Page already rewritten: the fallback proxy has it served by the new SvelteKit front end.',
    },
    oldRoute: {
      fr: 'Page pas encore réécrite : le proxy de repli la renvoie vers le GeneWeb d’origine, toujours en service.',
      en: 'Page not rewritten yet: the fallback proxy sends it to the original GeneWeb, still in service.',
    },
    key: {
      fr: 'Fond vert : ma part du travail. Le proxy est l’œuvre de coéquipiers.',
      en: 'Green background: my part of the work. The proxy was built by teammates.',
    },
    browser: { fr: 'Navigateur', en: 'Browser' },
    proxy: { fr: 'Proxy de repli', en: 'Fallback proxy' },
    teammates: { fr: 'coéquipiers', en: 'teammates' },
    front: { fr: 'Nouveau front', en: 'New front end' },
    back: { fr: 'Back end', en: 'Back end' },
    legacy: { fr: 'GeneWeb d’origine', en: 'Original GeneWeb' },
    tests: { fr: 'tests pytest', en: 'pytest tests' },
    simulation: { fr: 'Essayer la simulation complète', en: 'Try the full simulation' },
  },
  about: {
    sources: { fr: 'Sources', en: 'Sources' },
  },
  contact: {
    text: { fr: 'Un poste, une question sur un projet : écrivez-moi.', en: 'A position, a question about a project: write to me.' },
  },
  footer: {
    line: { fr: 'Site statique, sans traceur ni service tiers.', en: 'Static site, no trackers, no third-party services.' },
    measures: { fr: 'Mesures et écoconception', en: 'Measures and eco-design' },
  },
} satisfies Record<string, Record<string, Localized>>;
