/**
 * InfraAsCode runners, simulated.
 *
 * Follows the sequence of the project's README: the controller sees a queued job and
 * creates an ephemeral runner pod; if the runner node pool has no node, the GKE autoscaler
 * adds one; the runner runs one job and ends; the idle node is then removed. In dev the
 * HorizontalRunnerAutoscaler allows 0 to 2 runners (terraform/charts/github-runners/values.yaml).
 *
 * A small discrete-event simulation: every change has a due time, and `advance(state, now)`
 * applies, in order, all those that are due. Time is accelerated.
 */

export const MAX_RUNNERS = 2;
/** Accelerated durations, in milliseconds. */
export const TIMING = {
  /** The controller notices the queue. */
  poll: 700,
  /** A new node joins the pool. */
  nodeUp: 1800,
  /** A runner registers with GitHub before taking its job. */
  register: 500,
  /** One job. */
  run: 3200,
  /** An idle node is removed. */
  idle: 2200,
} as const;

export type NodeState =
  | { readonly kind: 'none' }
  | { readonly kind: 'starting'; readonly since: number; readonly readyAt: number }
  | { readonly kind: 'ready' }
  | { readonly kind: 'idle'; readonly since: number; readonly removeAt: number };

export interface Runner {
  readonly job: number;
  /** Set once a node is ready: when the job starts, and when it ends. */
  readonly startAt: number | null;
  readonly endAt: number | null;
  readonly running: boolean;
}

export type LogEvent =
  | { readonly kind: 'queued'; readonly job: number }
  | { readonly kind: 'runner'; readonly job: number }
  | { readonly kind: 'full'; readonly job: number }
  | { readonly kind: 'addNode' }
  | { readonly kind: 'reuseNode' }
  | { readonly kind: 'nodeReady' }
  | { readonly kind: 'start'; readonly job: number }
  | { readonly kind: 'end'; readonly job: number }
  | { readonly kind: 'nodeIdle' }
  | { readonly kind: 'removeNode' };

export interface LogEntry {
  readonly id: number;
  readonly event: LogEvent;
}

export interface InfraState {
  readonly nextJob: number;
  readonly queue: readonly number[];
  readonly runners: readonly Runner[];
  readonly node: NodeState;
  /** When the controller next looks at the queue. */
  readonly pollAt: number | null;
  readonly done: number;
  readonly log: readonly LogEntry[];
  readonly nextLog: number;
}

export const initialState = (): InfraState => ({
  nextJob: 1,
  queue: [],
  runners: [],
  node: { kind: 'none' },
  pollAt: null,
  done: 0,
  log: [],
  nextLog: 0,
});

const LOG_SIZE = 8;

function log(state: InfraState, event: LogEvent): InfraState {
  const entry = { id: state.nextLog, event };
  return { ...state, log: [...state.log, entry].slice(-LOG_SIZE), nextLog: state.nextLog + 1 };
}

/** A visitor launches a job. */
export function launch(state: InfraState, now: number): InfraState {
  const job = state.nextJob;
  const next = { ...state, nextJob: job + 1, queue: [...state.queue, job], pollAt: state.pollAt ?? now + TIMING.poll };
  return log(next, { kind: 'queued', job });
}

const startRunner = (runner: Runner, now: number): Runner => ({
  ...runner,
  startAt: now + TIMING.register,
  endAt: now + TIMING.register + TIMING.run,
});

/** The next change that is due, or null when the simulation is at rest. */
export function nextDue(state: InfraState): number | null {
  const times: number[] = [];
  if (state.pollAt !== null) times.push(state.pollAt);
  if (state.node.kind === 'starting') times.push(state.node.readyAt);
  if (state.node.kind === 'idle') times.push(state.node.removeAt);
  for (const runner of state.runners) {
    if (runner.startAt !== null && !runner.running) times.push(runner.startAt);
    if (runner.endAt !== null) times.push(runner.endAt);
  }
  return times.length ? Math.min(...times) : null;
}

/** Apply the single change due at `t`. */
function applyAt(state: InfraState, t: number): InfraState {
  let s = state;

  // The controller creates one runner per queued job, up to the limit.
  if (s.pollAt !== null && s.pollAt <= t) {
    s = { ...s, pollAt: null };
    while (s.queue.length && s.runners.length < MAX_RUNNERS) {
      const [job, ...queue] = s.queue;
      const ready = s.node.kind === 'ready' || s.node.kind === 'idle';
      const runner: Runner = { job, startAt: null, endAt: null, running: false };
      s = log({ ...s, queue, runners: [...s.runners, ready ? startRunner(runner, t) : runner] }, { kind: 'runner', job });
      if (s.node.kind === 'none') {
        s = log({ ...s, node: { kind: 'starting', since: t, readyAt: t + TIMING.nodeUp } }, { kind: 'addNode' });
      } else if (s.node.kind === 'idle') {
        s = log({ ...s, node: { kind: 'ready' } }, { kind: 'reuseNode' });
      }
    }
    if (s.queue.length) s = log(s, { kind: 'full', job: s.queue[0] });
    return s;
  }

  if (s.node.kind === 'starting' && s.node.readyAt <= t) {
    s = log({ ...s, node: { kind: 'ready' } }, { kind: 'nodeReady' });
    return { ...s, runners: s.runners.map((runner) => (runner.startAt === null ? startRunner(runner, t) : runner)) };
  }

  if (s.node.kind === 'idle' && s.node.removeAt <= t) {
    return log({ ...s, node: { kind: 'none' } }, { kind: 'removeNode' });
  }

  const starting = s.runners.find((runner) => runner.startAt !== null && !runner.running && runner.startAt <= t);
  if (starting) {
    s = { ...s, runners: s.runners.map((runner) => (runner === starting ? { ...runner, running: true } : runner)) };
    return log(s, { kind: 'start', job: starting.job });
  }

  const ending = s.runners.find((runner) => runner.endAt !== null && runner.endAt <= t);
  if (ending) {
    s = log({ ...s, runners: s.runners.filter((runner) => runner !== ending), done: s.done + 1 }, { kind: 'end', job: ending.job });
    // A waiting job gets the free place at the controller's next look.
    if (s.queue.length) return { ...s, pollAt: s.pollAt ?? t + TIMING.poll };
    if (!s.runners.length && s.node.kind === 'ready') {
      s = log({ ...s, node: { kind: 'idle', since: t, removeAt: t + TIMING.idle } }, { kind: 'nodeIdle' });
    }
    return s;
  }

  return s;
}

/** Apply, in order, every change due up to `now`. */
export function advance(state: InfraState, now: number): InfraState {
  let s = state;
  for (let due = nextDue(s); due !== null && due <= now; due = nextDue(s)) {
    const next = applyAt(s, due);
    if (next === s) break;
    s = next;
  }
  return s;
}
