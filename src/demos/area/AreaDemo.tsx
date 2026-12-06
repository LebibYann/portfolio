import { useEffect, useId, useRef, useState } from 'preact/hooks';
import { format } from '../shared/format.ts';
import frame from '../shared/frame.module.css';
import styles from './AreaDemo.module.css';
import {
  ACTIONS,
  paramsOf,
  REACTIONS,
  TIMER_KEY,
  TIMER_MAX,
  TIMER_MIN,
  type Entry,
  type ParamKey,
} from './definitions.ts';
import type { AreaLabels } from './labels.ts';

type Side = 'action' | 'reaction';
type Values = Readonly<Partial<Record<ParamKey, string>>>;
type Errors = Readonly<Partial<Record<ParamKey, string>>>;
interface LogLine {
  readonly id: number;
  readonly time: string;
  readonly text: string;
}

const LOG_SIZE = 5;
const byKey = (list: readonly Entry[], key: string): Entry => list.find((entry) => entry.key === key) ?? list[0];

interface SideProps {
  readonly side: Side;
  readonly list: readonly Entry[];
  readonly selected: Entry;
  readonly values: Values;
  readonly errors: Errors;
  readonly locked: boolean;
  readonly labels: AreaLabels;
  readonly onSelect: (key: string) => void;
  readonly onChange: (param: ParamKey, value: string) => void;
}

/** One side of the applet: the chosen event, and the fields generated from its definition. */
function SideForm({ side, list, selected, values, errors, locked, labels, onSelect, onChange }: SideProps) {
  const id = useId();
  const params = paramsOf(selected.definition);
  const texts = labels.entries[selected.key];
  return (
    <fieldset className={styles.side}>
      <legend className={styles.legend}>{side === 'action' ? labels.when : labels.then}</legend>
      <label className={styles.label} htmlFor={`${id}-select`}>
        {labels.choose}
      </label>
      <select
        id={`${id}-select`}
        className={styles.select}
        value={selected.key}
        disabled={locked}
        onChange={(event) => onSelect(event.currentTarget.value)}
      >
        {/* The service in each option: a closed list still says which service it is. */}
        {list.map((entry) => (
          <option key={entry.key} value={entry.key}>
            {`${labels.services[entry.service]} · ${labels.entries[entry.key].name}`}
          </option>
        ))}
      </select>

      {/* Keyed by entry: changing the event rebuilds the form, with a short fade. */}
      <div key={selected.key} className={`${styles.fields} ${frame.enter}`}>
        {params.length ? (
          params.map((param) => {
            const fieldId = `${id}-${param}`;
            const error = errors[param];
            return (
              <div key={param} className={styles.field}>
                <label className={styles.label} htmlFor={fieldId}>
                  {texts.params?.[param] ?? selected.definition[param]}
                </label>
                <input
                  id={fieldId}
                  className={styles.input}
                  type="text"
                  value={values[param] ?? ''}
                  readOnly={locked}
                  inputMode={selected.key === TIMER_KEY ? 'numeric' : undefined}
                  aria-invalid={error ? true : undefined}
                  aria-describedby={error ? `${fieldId}-error` : undefined}
                  onInput={(event) => onChange(param, event.currentTarget.value)}
                />
                {error && (
                  <span id={`${fieldId}-error`} className={styles.error}>
                    {error}
                  </span>
                )}
              </div>
            );
          })
        ) : (
          <p className={frame.empty}>{labels.noParams}</p>
        )}
        <div className={styles.definition}>
          <p className={styles.definitionTitle}>{labels.definition}</p>
          <pre className={styles.code}>{JSON.stringify(selected.definition, null, 2)}</pre>
        </div>
      </div>
    </fieldset>
  );
}

function validate(entry: Entry, values: Values, labels: AreaLabels): Errors {
  const errors: Partial<Record<ParamKey, string>> = {};
  for (const param of paramsOf(entry.definition)) {
    const value = (values[param] ?? '').trim();
    if (!value) errors[param] = labels.required;
    else if (entry.key === TIMER_KEY) {
      const seconds = Number(value);
      if (!Number.isInteger(seconds) || seconds < TIMER_MIN || seconds > TIMER_MAX) {
        errors[param] = format(labels.timerRange, { min: TIMER_MIN, max: TIMER_MAX });
      }
    }
  }
  return errors;
}

export default function AreaDemo({ labels }: { readonly labels: AreaLabels }) {
  const titleId = useId();
  const [actionKey, setActionKey] = useState(TIMER_KEY);
  const [reactionKey, setReactionKey] = useState('discord-r0');
  // Values typed per entry: going back to an event keeps what was typed.
  const [typed, setTyped] = useState<Readonly<Record<string, Values>>>({});
  const [errors, setErrors] = useState<Readonly<Record<Side, Errors>>>({ action: {}, reaction: {} });
  const [active, setActive] = useState(false);
  const [log, setLog] = useState<readonly LogLine[]>([]);
  const nextId = useRef(0);
  const rootRef = useRef<HTMLElement>(null);

  const action = byKey(ACTIONS, actionKey);
  const reaction = byKey(REACTIONS, reactionKey);
  const valuesOf = (entry: Entry): Values => ({ ...labels.entries[entry.key].defaults, ...typed[entry.key] });
  const actionValues = valuesOf(action);
  const reactionValues = valuesOf(reaction);

  const fire = (): void => {
    const time = new Date().toLocaleTimeString(labels.locale);
    const text = `${format(labels.entries[action.key].event, actionValues)} → ${format(labels.entries[reaction.key].event, reactionValues)}`;
    const id = nextId.current++;
    setLog((lines) => [...lines, { id, time, text }].slice(-LOG_SIZE));
  };

  // The timer really waits: it fires every N seconds while the applet is on.
  const seconds = action.key === TIMER_KEY ? Number(actionValues.param1) : 0;
  const fireRef = useRef(fire);
  fireRef.current = fire;
  useEffect(() => {
    if (!active || !seconds) return;
    const timer = setInterval(() => fireRef.current(), seconds * 1000);
    return () => clearInterval(timer);
  }, [active, seconds]);

  const toggle = (): void => {
    if (active) {
      setActive(false);
      return;
    }
    const next = { action: validate(action, actionValues, labels), reaction: validate(reaction, reactionValues, labels) };
    setErrors(next);
    if (Object.keys(next.action).length || Object.keys(next.reaction).length) {
      // Take the visitor to the first field to fix.
      requestAnimationFrame(() => rootRef.current?.querySelector<HTMLInputElement>('[aria-invalid="true"]')?.focus());
      return;
    }
    setActive(true);
  };

  const sideProps = (side: Side) => {
    const entry = side === 'action' ? action : reaction;
    return {
      side,
      labels,
      locked: active,
      selected: entry,
      values: side === 'action' ? actionValues : reactionValues,
      errors: errors[side],
      list: side === 'action' ? ACTIONS : REACTIONS,
      onSelect: (key: string) => {
        (side === 'action' ? setActionKey : setReactionKey)(key);
        setErrors((current) => ({ ...current, [side]: {} }));
      },
      onChange: (param: ParamKey, value: string) => {
        setTyped((current) => ({ ...current, [entry.key]: { ...current[entry.key], [param]: value } }));
        setErrors((current) => ({ ...current, [side]: { ...current[side], [param]: undefined } }));
      },
    };
  };

  return (
    <section ref={rootRef} className={frame.demo} aria-labelledby={titleId}>
      <header className={frame.header}>
        <h3 id={titleId} className={frame.title}>
          {labels.title}
        </h3>
        <span className={frame.simulation}>{labels.simulation}</span>
      </header>
      <p className={frame.context}>{labels.context}</p>

      <div className={styles.sides}>
        <SideForm {...sideProps('action')} />
        <span className={styles.arrow} aria-hidden="true" />
        <SideForm {...sideProps('reaction')} />
      </div>

      <div className={styles.bar}>
        <button type="button" className={active ? frame.secondary : frame.primary} onClick={toggle}>
          {active ? labels.deactivate : labels.activate}
        </button>
        {active && action.key !== TIMER_KEY && (
          <button type="button" className={frame.primary} onClick={fire}>
            {labels.fire}
          </button>
        )}
        <span className={styles.status} role="status">
          {active ? `${labels.active} ${seconds ? format(labels.timerActive, { seconds }) : labels.manualActive}` : ''}
        </span>
      </div>

      <div className={styles.log}>
        <p className={frame.panelTitle}>{labels.logTitle}</p>
        <div role="log">
          <ol className={styles.entries}>
            {log.map((line) => (
              <li key={line.id} className={frame.enter}>
                <time className={styles.time}>{line.time}</time> {line.text}
              </li>
            ))}
          </ol>
        </div>
        {!log.length && <p className={frame.empty}>{labels.logEmpty}</p>}
      </div>

      <p className={frame.note}>{labels.note}</p>
    </section>
  );
}
