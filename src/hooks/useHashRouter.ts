import { useEffect, useRef } from 'react';
import { getBlindCaseSlug } from '../engine/deterministicOrder';
import { InterviewMode, InterviewSessionState } from '../types/clinical';

export type HashRoute =
  | { view: 'library' }
  | {
      view: 'case';
      caseToken: string;
      phase?: InterviewSessionState['phase'];
      mode?: InterviewMode;
    }
  | {
      view: 'circuit';
      caseTokens: string[];
      mode?: InterviewMode;
    };

const VALID_PHASES = new Set<InterviewSessionState['phase']>([
  'interview',
  'formulation',
  'closing',
  'debrief',
]);

export function parseHashRoute(hash: string): HashRoute {
  const raw = hash.replace(/^#/, '').trim();
  if (!raw || raw === '/') {
    return { view: 'library' };
  }

  const [pathPart, queryPart = ''] = raw.split('?');
  const segments = pathPart.split('/').filter(Boolean);

  if (segments.length === 0 || segments[0] === 'library') {
    return { view: 'library' };
  }

  if (segments[0] === 'case' && segments[1]) {
    let caseToken = segments[1];
    try {
      caseToken = decodeURIComponent(segments[1]);
    } catch {
      return { view: 'library' };
    }
    const rawPhase = segments[2] as InterviewSessionState['phase'] | undefined;
    const phase =
      rawPhase && VALID_PHASES.has(rawPhase) ? rawPhase : undefined;

    const params = new URLSearchParams(queryPart);
    const rawMode = params.get('mode');
    const mode: InterviewMode | undefined =
      rawMode === 'coach' || rawMode === 'osce' ? rawMode : undefined;

    return {
      view: 'case',
      caseToken,
      phase,
      mode,
    };
  }

  if (segments[0] === 'circuit' && segments[1]) {
    const caseTokens = segments[1]
      .split('-')
      .map((s) => s.trim())
      .filter(Boolean);
    if (caseTokens.length === 0) return { view: 'library' };
    const params = new URLSearchParams(queryPart);
    const rawMode = params.get('mode');
    const mode: InterviewMode | undefined =
      rawMode === 'coach' || rawMode === 'osce' ? rawMode : undefined;
    return {
      view: 'circuit',
      caseTokens,
      mode,
    };
  }

  return { view: 'library' };
}

export function buildCircuitShareHash(
  caseIds: readonly string[],
  mode: InterviewMode = 'osce',
): string {
  const slugs = caseIds.map((id) => getBlindCaseSlug(id)).join('-');
  return `#/circuit/${slugs}?mode=${mode}`;
}

/**
 * Resolves a URL token (opaque 8-hex slug or legacy raw caseId) back to the
 * internal caseId present in `validCaseIds`.
 */
export function resolveCaseIdFromToken(
  token: string,
  validCaseIds: Iterable<string>,
): string | null {
  const normalized = token.trim().toLowerCase();
  let exactLegacyMatch: string | null = null;
  for (const id of validCaseIds) {
    if (getBlindCaseSlug(id) === normalized) {
      return id;
    }
    if (id === token) {
      exactLegacyMatch = id;
    }
  }
  return exactLegacyMatch;
}

export function buildHashRoute(
  activeView: 'library' | 'workspace',
  session: InterviewSessionState | null,
): string {
  if (activeView !== 'workspace' || !session) {
    return '#/library';
  }
  return `#/case/${getBlindCaseSlug(session.caseId)}/${session.phase}`;
}

interface UseHashRouterParams {
  activeView: 'library' | 'workspace';
  activeSession: InterviewSessionState | null;
  preferredMode: InterviewMode;
  validCaseIds: ReadonlySet<string>;
  onStartCase: (caseId: string, mode?: InterviewMode) => Promise<void>;
  onStartCircuit?: (caseIds: string[], mode?: InterviewMode) => Promise<void>;
  onResumeSession: () => Promise<void>;
  onExitToLibrary: () => void;
  onReturnToInterview: () => void;
}

export function useHashRouter(params: UseHashRouterParams): void {
  const latestRef = useRef(params);
  latestRef.current = params;

  const suppressTargetHashRef = useRef<string | null>(null);
  const pendingCaseIdRef = useRef<string | null>(null);
  const mountedRef = useRef(false);

  const replaceHashSilently = (targetHash: string) => {
    if (window.location.hash !== targetHash) {
      window.history.replaceState(null, '', targetHash);
    }
  };

  const applyIncomingHash = (rawHash: string, isInitial: boolean) => {
    const {
      activeView,
      activeSession,
      preferredMode,
      validCaseIds,
      onStartCase,
      onStartCircuit,
      onResumeSession,
      onExitToLibrary,
      onReturnToInterview,
    } = latestRef.current;

    const trimmed = rawHash.replace(/^#/, '').trim();
    if (isInitial && (!trimmed || trimmed === '/')) {
      const target = buildHashRoute(activeView, activeSession);
      replaceHashSilently(target);
      return;
    }

    const route = parseHashRoute(rawHash);
    if (route.view === 'library') {
      pendingCaseIdRef.current = null;
      if (activeView === 'workspace') {
        onExitToLibrary();
      } else {
        replaceHashSilently('#/library');
      }
      return;
    }

    if (route.view === 'circuit') {
      const resolvedIds = route.caseTokens
        .map((tok) => resolveCaseIdFromToken(tok, validCaseIds))
        .filter((id): id is string => Boolean(id));
      if (resolvedIds.length === 0 || !onStartCircuit) {
        replaceHashSilently('#/library');
        return;
      }
      pendingCaseIdRef.current = resolvedIds[0];
      void onStartCircuit(resolvedIds, route.mode ?? 'osce');
      return;
    }

    const resolvedCaseId = resolveCaseIdFromToken(route.caseToken, validCaseIds);
    if (!resolvedCaseId) {
      pendingCaseIdRef.current = null;
      if (activeView === 'workspace') {
        onExitToLibrary();
      }
      replaceHashSilently('#/library');
      return;
    }

    const blindSlug = getBlindCaseSlug(resolvedCaseId);
    if (activeSession?.caseId === resolvedCaseId) {
      pendingCaseIdRef.current = null;
      if (activeView !== 'workspace') {
        void onResumeSession();
      }
      const canReturnToInterview =
        route.phase === 'interview' &&
        activeSession.phase === 'formulation' &&
        !(
          activeSession.mode === 'osce' &&
          activeSession.timeElapsed >= activeSession.timeBudget
        );
      if (canReturnToInterview) {
        onReturnToInterview();
        return;
      }
      const nextTarget = buildHashRoute('workspace', activeSession);
      if (
        route.caseToken !== blindSlug ||
        (route.phase &&
          nextTarget !== `#/case/${blindSlug}/${route.phase}`)
      ) {
        replaceHashSilently(nextTarget);
      }
      return;
    }

    if (route.caseToken !== blindSlug) {
      replaceHashSilently(
        `#/case/${blindSlug}${route.phase ? `/${route.phase}` : ''}`,
      );
    }
    pendingCaseIdRef.current = resolvedCaseId;
    void onStartCase(resolvedCaseId, route.mode ?? preferredMode);
  };

  useEffect(() => {
    mountedRef.current = true;
    applyIncomingHash(window.location.hash, true);

    const handleHashChange = () => {
      if (suppressTargetHashRef.current === window.location.hash) {
        suppressTargetHashRef.current = null;
        return;
      }
      suppressTargetHashRef.current = null;
      applyIncomingHash(window.location.hash, false);
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  useEffect(() => {
    if (!mountedRef.current) return;

    if (pendingCaseIdRef.current) {
      if (
        params.activeView === 'workspace' &&
        params.activeSession?.caseId === pendingCaseIdRef.current
      ) {
        pendingCaseIdRef.current = null;
      } else {
        return;
      }
    }

    const targetHash = buildHashRoute(params.activeView, params.activeSession);
    if (window.location.hash !== targetHash) {
      suppressTargetHashRef.current = targetHash;
      window.location.hash = targetHash;
    }
  }, [
    params.activeView,
    params.activeSession?.caseId,
    params.activeSession?.phase,
  ]);
}
