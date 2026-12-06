/**
 * The services' definitions, as the AREA server publishes them (server/src/modules/about/about.const.ts),
 * restricted to the actions and reactions it declares. The web client builds one text field
 * per paramN of the chosen entry: the simulation does the same.
 */

export type ServiceId = 'google' | 'discord' | 'spotify' | 'twitter' | 'github' | 'meteo' | 'timer';
export type ParamKey = 'param1' | 'param2' | 'param3' | 'param4';

export interface Definition {
  readonly name: string;
  readonly description: string;
  readonly param1?: string;
  readonly param2?: string;
  readonly param3?: string;
  readonly param4?: string;
}

export interface Entry {
  /** Unique in the demo: service and index. */
  readonly key: string;
  readonly service: ServiceId;
  readonly definition: Definition;
}

export const PARAM_KEYS: readonly ParamKey[] = ['param1', 'param2', 'param3', 'param4'];

const entries = (service: ServiceId, kind: 'a' | 'r', list: readonly Definition[]): Entry[] =>
  list.map((definition, i) => ({ key: `${service}-${kind}${i}`, service, definition }));

/** Verbatim from about.const.ts. */
export const ACTIONS: readonly Entry[] = [
  ...entries('timer', 'a', [{ name: 'Start a timer', description: 'Trigger starting a timer', param1: 'Time in seconds' }]),
  ...entries('github', 'a', [
    { name: 'Is new issue', description: 'Trigger when a new issue is created in a repo', param1: 'Owner', param2: 'Repository' },
    { name: 'New follower Github', description: 'Trigger when you get a new follower' },
  ]),
  ...entries('meteo', 'a', [
    { name: 'Is Equal', description: 'Trigger when the temperature is equal', param1: 'Location (ex:Paris)', param2: 'Temperature in celcius (ex: 2)' },
    { name: 'Is windy', description: 'Trigger when the wind force is above', param1: 'Location (ex:Paris)', param2: 'wind in kph (ex: 2)' },
  ]),
  ...entries('spotify', 'a', [
    { name: 'New follower Spotify', description: 'Trigger when you get a new follower' },
    { name: 'Is playing song', description: 'Check if a song is played' },
    { name: 'Cap follower', description: 'Trigger when you get a cap of follower', param1: 'followers (Ex 10)' },
  ]),
  ...entries('twitter', 'a', [
    { name: 'Is my word in tendancy', description: 'Trigger when my words are in tendancies', param1: 'word1', param2: 'word2', param3: 'word3', param4: 'word4' },
    { name: 'New follower Twitter', description: 'Trigger when you get a new follower' },
  ]),
  ...entries('google', 'a', [{ name: 'Received new e-mail', description: 'Trigger when you receive a new email' }]),
];

export const REACTIONS: readonly Entry[] = [
  ...entries('discord', 'r', [{ name: 'Send a message in channel', description: 'Send a message in general channel', param1: 'message' }]),
  ...entries('github', 'r', [
    { name: 'Create an issue', description: 'Create an issue in a repository', param1: 'Owner', param2: 'Repository', param3: 'Title', param4: 'Body' },
    { name: 'Create an repository', description: 'Create a repository', param1: 'Name', param2: 'Description' },
  ]),
  ...entries('google', 'r', [
    { name: 'Send an e-mail', description: 'Send an email to someone', param1: 'fromEmailAddress', param2: 'toEmailAddress', param3: 'subject', param4: 'bodyText' },
  ]),
];

export const paramsOf = (definition: Definition): ParamKey[] => PARAM_KEYS.filter((key) => definition[key] !== undefined);

/** The timer is the one action the simulation can really wait for. */
export const TIMER_KEY = 'timer-a0';
export const TIMER_MIN = 2;
export const TIMER_MAX = 60;
