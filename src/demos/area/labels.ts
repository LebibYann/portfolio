import type { ParamKey, ServiceId } from './definitions.ts';

export interface EntryText {
  /** Shown in the list, under the service name. */
  readonly name: string;
  /** Labels of the generated fields, translated from the definition. */
  readonly params?: Readonly<Partial<Record<ParamKey, string>>>;
  /** Example values, so the demo works without typing. */
  readonly defaults?: Readonly<Partial<Record<ParamKey, string>>>;
  /** What happened, with {paramN}: the event for an action, the result for a reaction. */
  readonly event: string;
}

/** Texts of the demo. Plain strings with {placeholders}: island props are serialized. */
export interface AreaLabels {
  readonly locale: string;
  readonly title: string;
  readonly simulation: string;
  readonly context: string;
  readonly when: string;
  readonly then: string;
  readonly choose: string;
  readonly services: Readonly<Record<ServiceId, string>>;
  readonly entries: Readonly<Record<string, EntryText>>;
  readonly noParams: string;
  readonly definition: string;
  readonly required: string;
  readonly timerRange: string;
  readonly activate: string;
  readonly deactivate: string;
  readonly fire: string;
  readonly active: string;
  readonly timerActive: string;
  readonly manualActive: string;
  readonly logTitle: string;
  readonly logEmpty: string;
  readonly note: string;
}

export const AREA_LABELS_FR: AreaLabels = {
  locale: 'fr-FR',
  title: 'Un applet en direct',
  simulation: 'Simulation',
  context:
    'Chaque service décrit ses actions et ses réactions dans une définition envoyée par le serveur. Le client web en déduit les champs à remplir : un champ par paramètre. Choisissez une action et une réaction, les formulaires se construisent à partir de leur définition.',
  when: 'Quand…',
  then: 'Alors…',
  choose: 'Service et événement',
  services: {
    timer: 'Minuteur',
    github: 'GitHub',
    meteo: 'Météo',
    spotify: 'Spotify',
    twitter: 'Twitter',
    google: 'Google (Gmail)',
    discord: 'Discord',
  },
  entries: {
    'timer-a0': {
      name: 'Lancer un minuteur',
      params: { param1: 'Durée en secondes' },
      defaults: { param1: '5' },
      event: 'Minuteur : {param1} s écoulées',
    },
    'github-a0': {
      name: 'Nouvelle issue dans un dépôt',
      params: { param1: 'Propriétaire', param2: 'Dépôt' },
      defaults: { param1: 'LebibYann', param2: 'Area' },
      event: 'GitHub : nouvelle issue dans {param1}/{param2}',
    },
    'github-a1': { name: 'Nouvel abonné', event: 'GitHub : nouvel abonné' },
    'meteo-a0': {
      name: 'Température égale à',
      params: { param1: 'Ville', param2: 'Température (°C)' },
      defaults: { param1: 'Paris', param2: '12' },
      event: 'Météo : {param2} °C à {param1}',
    },
    'meteo-a1': {
      name: 'Vent plus fort que',
      params: { param1: 'Ville', param2: 'Vent (km/h)' },
      defaults: { param1: 'Paris', param2: '40' },
      event: 'Météo : vent au-dessus de {param2} km/h à {param1}',
    },
    'spotify-a0': { name: 'Nouvel abonné', event: 'Spotify : nouvel abonné' },
    'spotify-a1': { name: 'Un morceau est en lecture', event: 'Spotify : un morceau est en lecture' },
    'spotify-a2': {
      name: 'Palier d’abonnés atteint',
      params: { param1: 'Nombre d’abonnés' },
      defaults: { param1: '10' },
      event: 'Spotify : {param1} abonnés atteints',
    },
    'twitter-a0': {
      name: 'Mes mots en tendance',
      params: { param1: 'Mot 1', param2: 'Mot 2', param3: 'Mot 3', param4: 'Mot 4' },
      defaults: { param1: 'Epitech', param2: 'NestJS', param3: 'React', param4: 'Flutter' },
      event: 'Twitter : « {param1} » est en tendance',
    },
    'twitter-a1': { name: 'Nouvel abonné', event: 'Twitter : nouvel abonné' },
    'google-a0': { name: 'Nouvel e-mail reçu', event: 'Gmail : nouvel e-mail reçu' },
    'discord-r0': {
      name: 'Envoyer un message',
      params: { param1: 'Message' },
      defaults: { param1: 'Le minuteur a sonné' },
      event: 'Discord : « {param1} » publié dans le salon général',
    },
    'github-r0': {
      name: 'Créer une issue',
      params: { param1: 'Propriétaire', param2: 'Dépôt', param3: 'Titre', param4: 'Description' },
      defaults: { param1: 'LebibYann', param2: 'Area', param3: 'Rappel', param4: 'Créée par un applet' },
      event: 'GitHub : issue « {param3} » créée dans {param1}/{param2}',
    },
    'github-r1': {
      name: 'Créer un dépôt',
      params: { param1: 'Nom', param2: 'Description' },
      defaults: { param1: 'nouveau-depot', param2: 'Créé par un applet' },
      event: 'GitHub : dépôt « {param1} » créé',
    },
    'google-r0': {
      name: 'Envoyer un e-mail',
      params: { param1: 'Expéditeur', param2: 'Destinataire', param3: 'Objet', param4: 'Message' },
      defaults: { param1: 'moi@example.com', param2: 'equipe@example.com', param3: 'Rappel', param4: 'Envoyé par un applet' },
      event: 'Gmail : e-mail « {param3} » envoyé à {param2}',
    },
  },
  noParams: 'Pas de paramètre pour cet événement.',
  definition: 'Définition reçue du serveur',
  required: 'Champ à remplir.',
  timerRange: 'Entre {min} et {max} secondes pour la démo.',
  activate: 'Activer l’applet',
  deactivate: 'Désactiver',
  fire: 'Simuler l’événement',
  active: 'Applet actif.',
  timerActive: 'Il se déclenche toutes les {seconds} s.',
  manualActive: 'Simulez l’événement pour le déclencher.',
  logTitle: 'Journal',
  logEmpty: 'Activez l’applet : chaque déclenchement s’affiche ici.',
  note: 'Aucun appel réseau : les services sont simulés. Les définitions sont celles du serveur du projet.',
};

export const AREA_LABELS_EN: AreaLabels = {
  locale: 'en-GB',
  title: 'A live applet',
  simulation: 'Simulation',
  context:
    'Each service describes its actions and reactions in a definition sent by the server. The web client derives the fields to fill in from it: one field per parameter. Pick an action and a reaction, and the forms are built from their definitions.',
  when: 'When…',
  then: 'Then…',
  choose: 'Service and event',
  services: {
    timer: 'Timer',
    github: 'GitHub',
    meteo: 'Weather',
    spotify: 'Spotify',
    twitter: 'Twitter',
    google: 'Google (Gmail)',
    discord: 'Discord',
  },
  entries: {
    'timer-a0': {
      name: 'Start a timer',
      params: { param1: 'Time in seconds' },
      defaults: { param1: '5' },
      event: 'Timer: {param1} s elapsed',
    },
    'github-a0': {
      name: 'New issue in a repository',
      params: { param1: 'Owner', param2: 'Repository' },
      defaults: { param1: 'LebibYann', param2: 'Area' },
      event: 'GitHub: new issue in {param1}/{param2}',
    },
    'github-a1': { name: 'New follower', event: 'GitHub: new follower' },
    'meteo-a0': {
      name: 'Temperature equals',
      params: { param1: 'City', param2: 'Temperature (°C)' },
      defaults: { param1: 'Paris', param2: '12' },
      event: 'Weather: {param2} °C in {param1}',
    },
    'meteo-a1': {
      name: 'Wind stronger than',
      params: { param1: 'City', param2: 'Wind (km/h)' },
      defaults: { param1: 'Paris', param2: '40' },
      event: 'Weather: wind above {param2} km/h in {param1}',
    },
    'spotify-a0': { name: 'New follower', event: 'Spotify: new follower' },
    'spotify-a1': { name: 'A song is playing', event: 'Spotify: a song is playing' },
    'spotify-a2': {
      name: 'Follower milestone reached',
      params: { param1: 'Number of followers' },
      defaults: { param1: '10' },
      event: 'Spotify: {param1} followers reached',
    },
    'twitter-a0': {
      name: 'My words are trending',
      params: { param1: 'Word 1', param2: 'Word 2', param3: 'Word 3', param4: 'Word 4' },
      defaults: { param1: 'Epitech', param2: 'NestJS', param3: 'React', param4: 'Flutter' },
      event: 'Twitter: “{param1}” is trending',
    },
    'twitter-a1': { name: 'New follower', event: 'Twitter: new follower' },
    'google-a0': { name: 'New e-mail received', event: 'Gmail: new e-mail received' },
    'discord-r0': {
      name: 'Send a message',
      params: { param1: 'Message' },
      defaults: { param1: 'The timer went off' },
      event: 'Discord: “{param1}” posted in the general channel',
    },
    'github-r0': {
      name: 'Create an issue',
      params: { param1: 'Owner', param2: 'Repository', param3: 'Title', param4: 'Body' },
      defaults: { param1: 'LebibYann', param2: 'Area', param3: 'Reminder', param4: 'Created by an applet' },
      event: 'GitHub: issue “{param3}” created in {param1}/{param2}',
    },
    'github-r1': {
      name: 'Create a repository',
      params: { param1: 'Name', param2: 'Description' },
      defaults: { param1: 'new-repo', param2: 'Created by an applet' },
      event: 'GitHub: repository “{param1}” created',
    },
    'google-r0': {
      name: 'Send an e-mail',
      params: { param1: 'From', param2: 'To', param3: 'Subject', param4: 'Body' },
      defaults: { param1: 'me@example.com', param2: 'team@example.com', param3: 'Reminder', param4: 'Sent by an applet' },
      event: 'Gmail: e-mail “{param3}” sent to {param2}',
    },
  },
  noParams: 'No parameter for this event.',
  definition: 'Definition sent by the server',
  required: 'Required field.',
  timerRange: 'Between {min} and {max} seconds for the demo.',
  activate: 'Turn the applet on',
  deactivate: 'Turn off',
  fire: 'Simulate the event',
  active: 'Applet on.',
  timerActive: 'It fires every {seconds} s.',
  manualActive: 'Simulate the event to trigger it.',
  logTitle: 'Log',
  logEmpty: 'Turn the applet on: each trigger shows up here.',
  note: 'No network calls: the services are simulated. The definitions are those of the project’s server.',
};
