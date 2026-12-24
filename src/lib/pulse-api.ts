/**
 * Client for the dedicated PriSEHAT Pulse backend (management register decision 22).
 *
 * PROVISIONAL CONTRACT. At the time of writing, ~/Projects/prisehat-pulse-backend/docs/
 * api-contract.md did not exist. The request and response shapes below are this client's
 * reading of register section 3 (registration workflow) and section 2 (backend modules).
 * Reconcile them with the backend's published contract before `recruitment.state` is
 * moved to 'live'.
 *
 * Every request is same-origin and relative. The website is served by nginx under a CSP
 * of `connect-src 'self'`, so an absolute URL to another origin would be blocked by the
 * browser. nginx proxies /api/pulse/ to the backend.
 *
 * No personal information is ever placed in a URL, a query string or an attribution
 * parameter (register section 5).
 */

import { consents as consentContent } from '../content/pulse';

const API_BASE = '/api/pulse';

/** sessionStorage key holding first-touch campaign attribution for this browsing session. */
const ATTRIBUTION_KEY = 'pulse.attribution';

/** The six approved attribution parameters (register decision 23). Nothing else is read. */
const UTM_PARAMS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'ref'] as const;

export type Attribution = {
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmContent?: string;
  utmTerm?: string;
  ref?: string;
  /** Referring page as origin + path. The query string is dropped: a third-party
   *  referrer's query can carry personal data, which must never be stored or sent. */
  referrer?: string;
  /** The path the visitor first landed on in this session. */
  landingPath?: string;
};

const PARAM_TO_FIELD: Record<(typeof UTM_PARAMS)[number], keyof Attribution> = {
  utm_source: 'utmSource',
  utm_medium: 'utmMedium',
  utm_campaign: 'utmCampaign',
  utm_content: 'utmContent',
  utm_term: 'utmTerm',
  ref: 'ref',
};

/** Attribution values are short campaign codes. Anything longer is truncated rather than stored. */
const MAX_VALUE_LENGTH = 120;

function clean(value: string | null): string | undefined {
  if (!value) return undefined;
  const trimmed = value.trim().slice(0, MAX_VALUE_LENGTH);
  return trimmed.length ? trimmed : undefined;
}

function readStored(): Attribution {
  try {
    const raw = window.sessionStorage.getItem(ATTRIBUTION_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as Attribution) : {};
  } catch {
    // sessionStorage can throw a SecurityError when storage is blocked, and JSON.parse
    // can throw on a corrupted value. Either way: no attribution, never a broken page.
    return {};
  }
}

/** Referring URL reduced to origin + pathname. Never includes a query string or fragment. */
function safeReferrer(): string | undefined {
  const raw = document.referrer;
  if (!raw) return undefined;
  try {
    const url = new URL(raw);
    // Same-site navigation within healthrytix.com is not a campaign referral.
    if (url.hostname === window.location.hostname) return undefined;
    return clean(`${url.origin}${url.pathname}`);
  } catch {
    return undefined;
  }
}

/**
 * Captures campaign attribution from the current URL into sessionStorage.
 *
 * First touch wins: a value already stored is never overwritten, and never replaced by
 * an empty one. This site has no client-side router, so every internal link is a full
 * page load; without this, a visitor who lands on /pulse/ with a campaign link and then
 * opens an application form would arrive with no attribution at all.
 *
 * Browser-only. Safe to call during SSR, where it does nothing.
 */
export function captureAttribution(): void {
  if (typeof window === 'undefined') return;
  try {
    const params = new URLSearchParams(window.location.search);
    const stored = readStored();
    const next: Attribution = { ...stored };
    let changed = false;

    for (const param of UTM_PARAMS) {
      const field = PARAM_TO_FIELD[param];
      const value = clean(params.get(param));
      if (value && !next[field]) {
        next[field] = value;
        changed = true;
      }
    }
    if (!next.landingPath) {
      next.landingPath = window.location.pathname;
      changed = true;
    }
    if (!next.referrer) {
      const referrer = safeReferrer();
      if (referrer) {
        next.referrer = referrer;
        changed = true;
      }
    }

    if (changed) window.sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(next));
  } catch {
    // Storage blocked or unavailable: carry on without attribution.
  }
}

/** The attribution captured for this session. Returns `{}` when there is no browser. */
export function readAttribution(): Attribution {
  if (typeof window === 'undefined') return {};
  return readStored();
}

/** Key the backend uses to collapse a resubmission of the same application (register section 4). */
export function newIdempotencyKey(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') return crypto.randomUUID();
  return `pulse-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

export type ConsentRecord = {
  id: string;
  version: string;
  purpose: string;
  text: string;
  granted: boolean;
};

export type StudentApplication = {
  fullName: string;
  email: string;
  city: string;
  confirmedAge: boolean;
  institution: string;
  fieldOfStudy: string;
  confirmedHours: boolean;
  motivation: string;
  climateHealthInterest: string;
  heardFrom: string;
};

export type HouseholdApplication = {
  coordinatorName: string;
  email: string;
  city: string;
  confirmedAge: boolean;
  adultsRange: string;
  interest: string;
  feedbackWilling: boolean;
  heardFrom: string;
};

export type ApplicationKind = 'student' | 'household';

export type SubmitResult =
  | { ok: true; reference: string }
  /** The backend rejected specific fields. Keys are field names as sent. */
  | { ok: false; kind: 'field'; errors: Record<string, string>; message: string }
  /** That city has no remaining places. */
  | { ok: false; kind: 'capacity'; message: string }
  /** Recruitment is not open yet, or has closed. */
  | { ok: false; kind: 'not-open'; message: string }
  | { ok: false; kind: 'network'; message: string }
  | { ok: false; kind: 'server'; message: string };

/** Builds the consent records the backend stores against the application (register section 5). */
export function buildConsentRecords(applicationGranted: boolean, marketingGranted: boolean): ConsentRecord[] {
  return [
    { ...consentContent.application, granted: applicationGranted },
    { ...consentContent.marketing, granted: marketingGranted },
  ];
}

type ErrorBody = { message?: string; error?: string; errors?: Record<string, string> };

async function parseBody(response: Response): Promise<ErrorBody & { reference?: string }> {
  try {
    const body: unknown = await response.json();
    return body && typeof body === 'object' ? (body as ErrorBody & { reference?: string }) : {};
  } catch {
    return {};
  }
}

/**
 * Submits an application to the dedicated Pulse backend.
 *
 * Resolves with a `SubmitResult`; it does not throw. A network failure comes back as
 * `kind: 'network'` so the caller can keep the form filled in and offer a retry.
 */
export async function submitApplication(
  kind: ApplicationKind,
  payload: StudentApplication | HouseholdApplication,
  consentRecords: ConsentRecord[],
  idempotencyKey: string,
): Promise<SubmitResult> {
  let response: Response;
  try {
    response = await fetch(`${API_BASE}/applications/${kind}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'Idempotency-Key': idempotencyKey,
      },
      body: JSON.stringify({
        idempotencyKey,
        ...payload,
        consents: consentRecords,
        attribution: readAttribution(),
      }),
    });
  } catch {
    return {
      ok: false,
      kind: 'network',
      message: 'We could not reach the application service. Check your connection and try again.',
    };
  }

  const body = await parseBody(response);

  if (response.ok) {
    if (typeof body.reference === 'string' && body.reference.trim()) {
      return { ok: true, reference: body.reference.trim() };
    }
    return {
      ok: false,
      kind: 'server',
      message:
        'Your application was received but no reference came back. Email how-network@healthrytix.com before you submit it again.',
    };
  }

  if (response.status === 422 && body.errors && typeof body.errors === 'object') {
    return {
      ok: false,
      kind: 'field',
      errors: body.errors,
      message: body.message ?? 'Please check the highlighted answers and submit again.',
    };
  }
  if (response.status === 409) {
    return {
      ok: false,
      kind: 'capacity',
      message: body.message ?? 'The places for that city are already taken. Choose another city, or email us to be waitlisted.',
    };
  }
  if (response.status === 425 || response.status === 503) {
    return {
      ok: false,
      kind: 'not-open',
      message: body.message ?? 'Applications are not open at the moment.',
    };
  }
  return {
    ok: false,
    kind: 'server',
    message: body.message ?? 'Something went wrong at our end and your application was not saved. Please try again shortly.',
  };
}
