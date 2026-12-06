import { useEffect, useId, useMemo, useReducer } from 'preact/hooks';
import { format } from '../shared/format.ts';
import frame from '../shared/frame.module.css';
import styles from './InfraDemo.module.css';
import type { InfraLabels } from './labels.ts';
import { advance, initialState, launch, MAX_RUNNERS, nextDue, type InfraState, type Runner } from './model.ts';

/** Enough to see the two-runner limit; beyond that the queue would only grow. */
const MAX_QUEUE = 4;

type Action = { readonly type: 'launch' | 'tick'; readonly now: number };

function reducer(state: InfraState, action: Action): InfraState {
  const current = advance(state, action.now);
  return action.type === 'launch' ? launch(current, action.now) : current;
}

/** A bar that fills from `from` to `to` (performance.now() times): how long a step has left. */
function Countdown({ from, to }: { readonly from: number; readonly to: number }) {
  // Computed once per step: later renders must not restart or re-time the animation.
  const style = useMemo(() => {
    const now = performance.now();
    const done = Math.min(1, Math.max(0, (now - from) / (to - from)));
    return { '--from': String(done), animationDuration: `${Math.max(0, to - now)}ms` };
  }, [from, to]);
  return (
    <span className={styles.track} aria-hidden="true">
      <span className={styles.fill} style={style} />
    </span>
  );
}

function runnerStatus(runner: Runner, labels: InfraLabels): string {
  if (runner.running) return labels.runnerRunning;
  return runner.startAt === null ? labels.runnerPending : labels.runnerRegistering;
}

export default function InfraDemo({ labels }: { readonly labels: InfraLabels }) {
  const [state, dispatch] = useReducer(reducer, undefined, initialState);
  const titleId = useId();

  // Wake up when the next change is due.
  useEffect(() => {
    const due = nextDue(state);
    if (due === null) return;
    // A timer may fire a fraction of a millisecond early: never tick before the due time,
    // or nothing would change and the simulation would stop.
    const timer = setTimeout(
      () => dispatch({ type: 'tick', now: Math.max(performance.now(), due) }),
      Math.max(0, due - performance.now()),
    );
    return () => clearTimeout(timer);
  }, [state]);

  const { queue, runners, node, log } = state;
  const slots: (Runner | null)[] = Array.from({ length: MAX_RUNNERS }, (_, i) => runners[i] ?? null);
  const queueFull = queue.length >= MAX_QUEUE;

  return (
    <section className={frame.demo} aria-labelledby={titleId}>
      <header className={frame.header}>
        <h3 id={titleId} className={frame.title}>
          {labels.title}
        </h3>
        <span className={frame.simulation}>{labels.simulation}</span>
      </header>
      <p className={frame.context}>{labels.context}</p>

      <div className={styles.bar}>
        <button
          type="button"
          className={frame.primary}
          // aria-disabled rather than disabled: the button keeps the keyboard focus.
          aria-disabled={queueFull}
          onClick={() => {
            if (!queueFull) dispatch({ type: 'launch', now: performance.now() });
          }}
        >
          {labels.launch}
        </button>
        <span className={styles.count} role="status">
          {queueFull ? labels.queueFull : format(labels.done, { count: state.done })}
        </span>
      </div>

      <div className={styles.board}>
        <div className={styles.lane}>
          <p className={frame.panelTitle}>{labels.queue}</p>
          {queue.length ? (
            <ul className={styles.jobs}>
              {queue.map((job) => (
                <li key={job} className={`${styles.job} ${frame.enter}`}>
                  {format(labels.job, { job })}
                </li>
              ))}
            </ul>
          ) : (
            <p className={frame.empty}>{labels.queueEmpty}</p>
          )}
        </div>

        <span className={styles.arrow} aria-hidden="true" />

        <div className={styles.lane}>
          <p className={frame.panelTitle}>{format(labels.runners, { count: runners.length, max: MAX_RUNNERS })}</p>
          <ul className={styles.slots}>
            {slots.map((runner, i) =>
              runner ? (
                <li key={`job-${runner.job}`} className={`${styles.runner} ${frame.enter}`}>
                  <span className={styles.runnerJob}>{format(labels.job, { job: runner.job })}</span>
                  <span className={styles.runnerStatus}>{runnerStatus(runner, labels)}</span>
                  {runner.running && runner.startAt !== null && runner.endAt !== null && (
                    <Countdown from={runner.startAt} to={runner.endAt} />
                  )}
                </li>
              ) : (
                <li key={`free-${i}`} className={styles.free}>
                  {labels.freeSlot}
                </li>
              ),
            )}
          </ul>
        </div>

        <span className={styles.arrow} aria-hidden="true" />

        <div className={styles.lane}>
          <p className={frame.panelTitle}>{labels.pool}</p>
          {node.kind === 'none' ? (
            <p className={styles.free}>{labels.nodeNone}</p>
          ) : (
            <div className={[styles.node, frame.enter, node.kind === 'idle' ? styles.nodeIdle : ''].join(' ')}>
              <span className={styles.nodeName}>e2-standard-2</span>
              <span className={styles.runnerStatus}>
                {node.kind === 'starting' ? labels.nodeStarting : node.kind === 'idle' ? labels.nodeIdle : labels.nodeReady}
              </span>
              {node.kind === 'starting' && <Countdown from={node.since} to={node.readyAt} />}
              {node.kind === 'idle' && <Countdown from={node.since} to={node.removeAt} />}
            </div>
          )}
        </div>
      </div>

      <div className={styles.log}>
        <p className={frame.panelTitle}>{labels.logTitle}</p>
        {/* Always rendered: a live region must exist before its content changes. */}
        <div role="log">
        <ol className={styles.entries}>
          {log.map(({ id, event }) => (
            <li key={id} className={frame.enter}>{format(labels.events[event.kind], 'job' in event ? { job: event.job } : {})}</li>
          ))}
        </ol>
        </div>
        {!log.length && <p className={frame.empty}>{labels.logEmpty}</p>}
      </div>

      <p className={frame.note}>{labels.note}</p>
    </section>
  );
}
