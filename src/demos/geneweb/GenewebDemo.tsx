import { useEffect, useId, useLayoutEffect, useReducer, useRef, useState } from 'preact/hooks';
import { useReducedMotion } from '../shared/useReducedMotion.ts';
import styles from './GenewebDemo.module.css';
import { format, type GenewebLabels } from './labels.ts';
import { initialState, isFinished, PAGES, reducer, type Hop, type PageId, type ServerId } from './model.ts';

/** Time a packet takes between two servers. */
const STEP_MS = 720;
const SERVERS: readonly ServerId[] = ['browser', 'proxy', 'svelte', 'ocaml'];
const LINKS: readonly (readonly [ServerId, ServerId])[] = [
  ['browser', 'proxy'],
  ['proxy', 'svelte'],
  ['proxy', 'ocaml'],
];
const REAL_REWRITTEN = PAGES.filter((page) => page.rewrittenInProject).length;

type Point = { readonly x: number; readonly y: number };
/** Centre and half size of a server box. */
type Box = Point & { readonly halfWidth: number; readonly halfHeight: number };

/** Where the line from `box` towards `target` leaves the box, a little outside its border. */
function edgePoint(box: Box, target: Point): Point {
  const dx = target.x - box.x;
  const dy = target.y - box.y;
  const length = Math.hypot(dx, dy) || 1;
  const t = Math.min(dx ? box.halfWidth / Math.abs(dx) : Infinity, dy ? box.halfHeight / Math.abs(dy) : Infinity);
  const out = 6 / length;
  return { x: box.x + dx * (t + out), y: box.y + dy * (t + out) };
}

function hopText(hop: Hop, path: string, labels: GenewebLabels['hops']): string {
  if (hop.from === 'browser') return format(labels.request, { path });
  if (hop.to === 'svelte') return labels.tryNew;
  if (hop.from === 'svelte') return hop.status === 404 ? labels.newMissing : labels.newOk;
  if (hop.to === 'ocaml') return labels.fallback;
  if (hop.from === 'ocaml') return labels.legacyOk;
  return labels.respond;
}

const linkKey = (a: ServerId, b: ServerId): string => [a, b].sort().join('-');

export default function GenewebDemo({ labels }: { readonly labels: GenewebLabels }) {
  const [state, dispatch] = useReducer(reducer, undefined, initialState);
  const reduced = useReducedMotion();
  const titleId = useId();
  const legendId = useId();

  const { request, rewritten } = state;
  const finished = isFinished(request);
  const page = request ? PAGES.find((p) => p.id === request.page) : undefined;
  const current = request && request.step > 0 ? request.hops[request.step - 1] : undefined;
  const running = request !== null && !finished;
  const servedBy: ServerId | null = finished && request ? (request.hops.length > 4 ? 'ocaml' : 'svelte') : null;

  // Play the request one hop at a time; with reduced motion, show it whole at once.
  useEffect(() => {
    if (!request || isFinished(request)) return;
    if (reduced) {
      dispatch({ type: 'finish' });
      return;
    }
    const timer = setTimeout(() => dispatch({ type: 'advance' }), request.step === 0 ? 60 : STEP_MS);
    return () => clearTimeout(timer);
  }, [request, reduced]);

  // Centres of the server boxes, to draw the links and move the packet.
  const diagramRef = useRef<HTMLDivElement>(null);
  const pageRefs = useRef<Partial<Record<PageId, HTMLButtonElement | null>>>({});
  const nodeRefs = useRef<Partial<Record<ServerId, HTMLElement | null>>>({});
  const [centers, setCenters] = useState<Record<ServerId, Box> | null>(null);
  useLayoutEffect(() => {
    const diagram = diagramRef.current;
    if (!diagram) return;
    const measure = (): void => {
      const origin = diagram.getBoundingClientRect();
      const next = {} as Record<ServerId, Box>;
      for (const id of SERVERS) {
        const box = nodeRefs.current[id]?.getBoundingClientRect();
        if (!box) return;
        next[id] = {
          x: box.left - origin.left + box.width / 2,
          y: box.top - origin.top + box.height / 2,
          halfWidth: box.width / 2,
          halfHeight: box.height / 2,
        };
      }
      setCenters(next);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(diagram);
    return () => observer.disconnect();
  }, []);

  const packetRef = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const packet = packetRef.current;
    if (!packet || !current || !centers) return;
    const at = (p: Point): string => `translate(${p.x}px, ${p.y}px) translate(-50%, -50%)`;
    // The packet travels between the box borders, so it never covers their text.
    const from = centers[current.from];
    const to = centers[current.to];
    packet.style.transform = at(edgePoint(to, from));
    const animation = packet.animate(
      [{ transform: at(edgePoint(from, to)) }, { transform: at(edgePoint(to, from)) }],
      {
        duration: STEP_MS * 0.8,
        easing: 'cubic-bezier(.45,0,.3,1)',
      },
    );
    return () => animation.cancel();
  }, [current, centers]);

  const count = rewritten.size;
  const selectedIsLegacy = page !== undefined && !rewritten.has(page.id);

  return (
    <section className={styles.demo} aria-labelledby={titleId}>
      <header className={styles.header}>
        <h3 id={titleId} className={styles.title}>
          {labels.title}
        </h3>
        <span className={styles.simulation}>{labels.simulation}</span>
      </header>
      <div className={styles.context}>
        {labels.context.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <div className={styles.howTo}>
        <p className={styles.howToTitle}>{labels.howToTitle}</p>
        <ol className={styles.steps}>
          {labels.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <p className={styles.hint}>{labels.hint}</p>
      </div>

      <div className={styles.layout}>
        <div className={styles.controls}>
          <p id={legendId} className={styles.legend}>
            {labels.pagesLegend}
          </p>
          <ul className={styles.pages} aria-labelledby={legendId}>
            {PAGES.map((p) => {
              const isNew = rewritten.has(p.id);
              return (
                <li key={p.id}>
                  <button
                    type="button"
                    className={styles.page}
                    ref={(node) => {
                      pageRefs.current[p.id] = node;
                    }}
                    aria-pressed={request?.page === p.id}
                    onClick={() => dispatch({ type: 'open', page: p.id })}
                  >
                    <span className={styles.pageName}>{labels.pages[p.id]}</span>
                    <span className={styles.path}>{p.path}</span>
                    <span className={isNew ? styles.badgeNew : styles.badgeLegacy}>
                      {isNew ? labels.badgeRewritten : labels.badgeLegacy}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className={styles.stage}>
          <div ref={diagramRef} className={styles.diagram}>
            {centers && (
              <svg className={styles.links} aria-hidden="true">
                {LINKS.map(([a, b]) => {
                  const active = current && linkKey(current.from, current.to) === linkKey(a, b) && running;
                  const failed = active && current.status === 404;
                  return (
                    <line
                      key={linkKey(a, b)}
                      x1={centers[a].x}
                      y1={centers[a].y}
                      x2={centers[b].x}
                      y2={centers[b].y}
                      className={failed ? styles.linkFailed : active ? styles.linkActive : styles.link}
                    />
                  );
                })}
              </svg>
            )}
            {SERVERS.map((id) => (
              <div
                key={id}
                ref={(node) => {
                  nodeRefs.current[id] = node;
                }}
                className={[
                  styles.node,
                  styles[id],
                  running && current?.to === id ? styles.nodeActive : '',
                  servedBy === id ? styles.nodeServed : '',
                  id === 'ocaml' && count === PAGES.length ? styles.nodeRetired : '',
                ].join(' ')}
              >
                <span className={styles.nodeName}>{labels.servers[id]}</span>
                <span className={styles.nodeDetail}>{labels.serverDetails[id]}</span>
              </div>
            ))}
            {!reduced && current && running && (
              <div ref={packetRef} className={styles.packet} aria-hidden="true">
                {current.status ?? 'GET'}
              </div>
            )}
          </div>

          <div className={styles.trace}>
            <p className={styles.traceTitle}>{labels.traceTitle}</p>
            {request && page ? (
              <ol className={styles.hops}>
                {request.hops.slice(0, request.step).map((hop, i) => (
                  <li key={i} className={hop.status === 404 ? styles.hopFailed : undefined}>
                    {hop.status && <span className={styles.status}>{hop.status}</span>}
                    {hopText(hop, page.path, labels.hops)}
                  </li>
                ))}
              </ol>
            ) : (
              <p className={styles.empty}>{labels.traceEmpty}</p>
            )}
            <p className={styles.result} role="status">
              {finished && page
                ? format(servedBy === 'svelte' ? labels.resultNew : labels.resultLegacy, {
                    page: labels.pages[page.id],
                  })
                : ''}
            </p>
            <div className={styles.footer}>
              <p className={styles.progress}>{format(labels.progress, { count, total: PAGES.length })}</p>
              {count === PAGES.length && <p className={styles.done}>{labels.allMigrated}</p>}
              <div className={styles.actions}>
                {selectedIsLegacy && (
                  <button
                    type="button"
                    className={styles.migrate}
                    aria-label={format(labels.migrateLabel, { page: labels.pages[page.id] })}
                    disabled={running}
                    onClick={() => {
                      dispatch({ type: 'migrate', page: page.id });
                      // The button goes away: keep the focus on the page that was migrated.
                      pageRefs.current[page.id]?.focus();
                    }}
                  >
                    {labels.migrate}
                  </button>
                )}
                {count !== REAL_REWRITTEN && (
                  <button
                    type="button"
                    className={styles.reset}
                    onClick={() => {
                      dispatch({ type: 'reset' });
                      pageRefs.current[PAGES[0].id]?.focus();
                    }}
                  >
                    {labels.reset}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <p className={styles.note}>{labels.note}</p>
    </section>
  );
}
