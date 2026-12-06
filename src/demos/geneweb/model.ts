/**
 * GeneWeb fallback proxy, simulated.
 *
 * Mirrors the real middleware (new_geneweb/backend/app/middlewares/fallback_proxy.py):
 * every request goes to the new front end first; when it answers with an
 * error such as 404, the proxy sends the request to the original OCaml engine.
 * No network here: this only replays the sequence of hops.
 */

export type PageId = 'home' | 'list' | 'merge' | 'save' | 'rename';
export type ServerId = 'browser' | 'proxy' | 'svelte' | 'ocaml';

export interface DemoPage {
  readonly id: PageId;
  readonly path: string;
  /** Rewritten in SvelteKit in the real project. */
  readonly rewrittenInProject: boolean;
}

/** Real routes of the project: the backoffice pages, and gwsetup pages still served by OCaml. */
export const PAGES: readonly DemoPage[] = [
  { id: 'home', path: '/', rewrittenInProject: true },
  { id: 'list', path: '/list', rewrittenInProject: true },
  { id: 'merge', path: '/gwsetup?v=merge.htm', rewrittenInProject: false },
  { id: 'save', path: '/gwsetup?v=save.htm', rewrittenInProject: false },
  { id: 'rename', path: '/gwsetup?v=rename.htm', rewrittenInProject: false },
];

export interface Hop {
  readonly from: ServerId;
  readonly to: ServerId;
  /** Status carried by a response hop. */
  readonly status?: 200 | 404;
}

/** The hops of one request, depending on whether the page has been rewritten. */
export function route(rewritten: boolean): readonly Hop[] {
  const toNewFrontEnd: Hop[] = [
    { from: 'browser', to: 'proxy' },
    { from: 'proxy', to: 'svelte' },
  ];
  if (rewritten) {
    return [...toNewFrontEnd, { from: 'svelte', to: 'proxy', status: 200 }, { from: 'proxy', to: 'browser', status: 200 }];
  }
  return [
    ...toNewFrontEnd,
    { from: 'svelte', to: 'proxy', status: 404 },
    { from: 'proxy', to: 'ocaml' },
    { from: 'ocaml', to: 'proxy', status: 200 },
    { from: 'proxy', to: 'browser', status: 200 },
  ];
}

export interface Request {
  readonly page: PageId;
  readonly hops: readonly Hop[];
  /** Number of hops already shown (hops.length = finished). */
  readonly step: number;
}

export interface DemoState {
  readonly rewritten: ReadonlySet<PageId>;
  readonly request: Request | null;
}

export type DemoAction =
  | { readonly type: 'open'; readonly page: PageId }
  | { readonly type: 'advance' }
  | { readonly type: 'finish' }
  | { readonly type: 'migrate'; readonly page: PageId }
  | { readonly type: 'reset' };

/** The simulation starts in the real state of the project. */
export function initialState(): DemoState {
  return {
    rewritten: new Set(PAGES.filter((page) => page.rewrittenInProject).map((page) => page.id)),
    request: null,
  };
}

export function reducer(state: DemoState, action: DemoAction): DemoState {
  switch (action.type) {
    case 'open':
      return { ...state, request: { page: action.page, hops: route(state.rewritten.has(action.page)), step: 0 } };
    case 'advance':
      if (!state.request || state.request.step >= state.request.hops.length) return state;
      return { ...state, request: { ...state.request, step: state.request.step + 1 } };
    case 'finish':
      if (!state.request) return state;
      return { ...state, request: { ...state.request, step: state.request.hops.length } };
    case 'migrate': {
      if (state.rewritten.has(action.page)) return state;
      const rewritten = new Set(state.rewritten).add(action.page);
      // Replay the request: it now ends on the new front end.
      return { rewritten, request: { page: action.page, hops: route(true), step: 0 } };
    }
    case 'reset':
      return initialState();
  }
}

export const isFinished = (request: Request | null): boolean =>
  request !== null && request.step >= request.hops.length;
