/**
 * Client for the dedicated PriSEHAT Pulse backend (management register decision 22).
 *
 * Written against "PriSEHAT Pulse backend — public API contract v1", which is frozen for
 * this site's forms. Two rules from that contract shape everything here:
 *
 *   1. Unknown request fields are rejected with 422. The request builders below send
 *      exactly the documented fields and nothing else — do not spread extra keys in.
 *   2. Every call is same-origin and relative. The site is served by nginx under a CSP of
 *      `connect-src 'self'`, so an absolute URL to another host would be blocked by the
 *      browser. nginx proxies /api/pulse/ to the backend.
 *
 * No personal information is ever placed in a URL, a query string or an attribution value
 * (register section 5). Attribution carries a referrer HOST only and a landing PATH only.
 */

const API_BASE = '/api/pulse/v1';

/** sessionStorage key holding first-touch campaign attribution for this browsing session. */
const ATTRIBUTION_KEY = 'pulse.attribution';

/** The approved attribution parameters (register decision 23). Nothing else is read. */
const UTM_PARAMS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'ref'] as const;

/** Fixed city ids. The only values the backend accepts for `city`. */
export type CityId = 'mumbai' | 'bengaluru' | 'pune' | 'delhi-ncr';

export type Attribution = {
  utmSource?: string | null;
  utmMedium?: string | null;
  utmCampaign?: string | null;
  utmContent?: string | null;
  utmTerm?: string | null;
  referral?: string | null;
  /** Host only. Scheme, path and query are stripped before storage. */
  referrerHost?: string | null;
  /** Path only. The query string is stripped before storage. */
  landingPath?: string | null;
};

const PARAM_TO_FIELD: Record<(typeof UTM_PARAMS)[number], keyof Attribution> = {
  utm_source: 'utmSource',
  utm_medium: 'utmMedium',
  utm_campaign: 'utmCampaign',
  utm_content: 'utmContent',
  utm_term: 'utmTerm',
  ref: 'referral',
};

/** Attribution values are short campaign codes. Anything longer is truncated, not stored whole. */
const MAX_VALUE_LENGTH = 120;

/** Looks like an email address or a phone number, so it must never be sent as attribution. */
const PERSONAL_LOOKING = /@|\+?\d[\d\s().-]{8,}/;

function clean(value: string | null): string | undefined {
  if (!value) return undefined;
  const trimmed = value.trim().slice(0, MAX_VALUE_LENGTH);
  if (!trimmed.length) return undefined;
  // The backend rejects attribution that looks like personal data
  // (422 attribution_contains_personal_data). Drop it here rather than send it.
  if (PERSONAL_LOOKING.test(trimmed)) return undefined;
  return trimmed;
}

function readStored(): Attribution {
  try {
    const raw = window.sessionStorage.getItem(ATTRIBUTION_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as Attribution) : {};
  } catch {
    // sessionStorage throws a SecurityError when storage is blocked, and JSON.parse throws
    // on a corrupted value. Either way: no attribution, never a broken page.
    return {};
  }
}

/** Referring host only. Same-site navigation is not a campaign referral. */
function safeReferrerHost(): string | undefined {
  const raw = document.referrer;
  if (!raw) return undefined;
  try {
    const url = new URL(raw);
    if (url.hostname === window.location.hostname) return undefined;
    return clean(url.hostname);
  } catch {
    return undefined;
  }
}

/**
 * Captures campaign attribution from the current URL into sessionStorage.
 *
 * First touch wins: a stored value is never overwritten, and never replaced by an empty
 * one. This site has no client-side router, so every internal link is a full page load;
 * without this, someone who lands on /pulse/ from a campaign link and then opens an
 * application form would arrive with no attribution at all, and register section 9 makes
 * preserving campaign attribution a release gate.
 *
 * Browser-only. Safe to call during the pre-render, where it does nothing.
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
    if (!next.referrerHost) {
      const host = safeReferrerHost();
      if (host) {
        next.referrerHost = host;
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

/** Attribution for a submission, or undefined when there is nothing to send. */
function attributionForSubmission(): Attribution | undefined {
  const attribution = readAttribution();
  return Object.keys(attribution).length ? attribution : undefined;
}

/** Key the backend uses to collapse a replayed submission. One per form session. */
export function newIdempotencyKey(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') return crypto.randomUUID();
  return `pulse-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

// ---------------------------------------------------------------- consent documents

export type ConsentDocumentKey = 'privacy-notice' | 'pilot-terms' | 'application-consent' | 'marketing-consent';

export type ConsentDocument = {
  key: ConsentDocumentKey;
  version: string;
  title: string;
  purpose: string;
  required: boolean;
  /** Always false. The contract says to treat `true` as a bug and ignore it. */
  defaultChecked: boolean;
  summary: string;
  body: string;
  url: string | null;
  approved: boolean;
};

export type ConsentSubmission = { key: ConsentDocumentKey; version: string; granted: boolean };

/**
 * Fetches the consent documents the server will store.
 *
 * The form must display the exact text the server stores and echo back the version it
 * displayed. Returns null on any failure, so the caller can fall back to the versions
 * baked into src/content/pulse.ts for the pre-rendered page.
 */
export async function fetchConsentDocuments(): Promise<ConsentDocument[] | null> {
  try {
    const response = await fetch(`${API_BASE}/consent-documents`, { headers: { Accept: 'application/json' } });
    if (!response.ok) return null;
    const body: unknown = await response.json();
    const documents = (body as { documents?: unknown })?.documents;
    return Array.isArray(documents) ? (documents as ConsentDocument[]) : null;
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------- pilot configuration

export type WindowState = 'not_yet_open' | 'open' | 'closed';

export type PilotConfig = {
  window: { state: WindowState; collectionOpen: boolean; reasons: string[] };
  cities: { id: CityId; name: string; acceptingStudents: boolean; acceptingHouseholds: boolean }[];
};

/**
 * Fetches the live application-window state.
 *
 * The pre-rendered pages use `recruitment.state` from src/content/pulse.ts as their
 * build-time default; this refines it at runtime so the window can close without a site
 * release. Returns null on any failure, leaving the build-time default in place.
 */
export async function fetchPilotConfig(): Promise<PilotConfig | null> {
  try {
    const response = await fetch(`${API_BASE}/pilot-config`, { headers: { Accept: 'application/json' } });
    if (!response.ok) return null;
    const body: unknown = await response.json();
    const config = body as Partial<PilotConfig>;
    return config?.window ? (config as PilotConfig) : null;
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------- applications

/**
 * Exactly the fields POST /applications/student accepts. Anything else is a 422.
 *
 * `phone` is deliberately absent. API contract v1 marks it required, but the
 * register approves authenticated transactional email only for the pilot
 * (decision 20), tells us to collect only necessary contact information
 * (section 3) and not to collect data for a channel that is not in use
 * (section 5). The backend must drop the field; until it does, student
 * submissions will fail validation.
 */
export type StudentApplication = {
  city: CityId;
  fullName: string;
  email: string;
  ageEligible18Plus: true;
  institution: string;
  programme: string;
  yearOfStudy: string;
  academicDiscipline: string;
  weeklyAvailabilityHours: string;
  motivation: string;
  climateHealthInterest: string;
  priorExperience?: string;
  howHeard?: string;
};

/** Exactly the fields POST /applications/household accepts. Anything else is a 422. */
export type HouseholdApplication = {
  city: CityId;
  coordinatorName: string;
  email: string;
  coordinatorIsAdult: true;
  locality: string;
  /** A count, never names. The backend accepts 1–12. */
  adultsInHouseholdEstimate: number;
  interest: string;
  availability: string;
  /** Register decision 12. The backend requires exactly true. */
  willingToGiveFeedback: true;
};

export type ApplicationKind = 'student' | 'household';

/** Every failure the form has its own copy for. `code` is the contract's stable string. */
export type SubmitFailure =
  | { ok: false; kind: 'field'; errors: Record<string, string>; message: string }
  | { ok: false; kind: 'capacity' | 'duplicate' | 'consent-stale' | 'closed' | 'not-open' | 'rate-limited' | 'network' | 'server'; message: string; retryAfter?: number };

export type SubmitResult = { ok: true; reference: string; nextSteps: string; maskedEmail?: string } | SubmitFailure;

type ApiError = {
  error?: {
    code?: string;
    message?: string;
    fields?: { field?: string; code?: string; message?: string }[];
  };
};

type ApiSuccess = {
  application?: { reference?: string };
  acknowledgement?: { maskedEmail?: string };
  nextSteps?: string;
};

async function parseBody<T>(response: Response): Promise<T> {
  try {
    const body: unknown = await response.json();
    return (body && typeof body === 'object' ? body : {}) as T;
  } catch {
    return {} as T;
  }
}

/** Maps the contract's error codes onto a result the form can render. */
function mapError(response: Response, body: ApiError): SubmitFailure {
  const code = body.error?.code;
  // error.message is documented as always safe to render and never containing personal data.
  const served = body.error?.message;

  if (code === 'validation_error') {
    const errors: Record<string, string> = {};
    for (const entry of body.error?.fields ?? []) {
      if (entry.field && entry.message) errors[entry.field] = entry.message;
    }
    return {
      ok: false,
      kind: 'field',
      errors,
      message: served ?? 'Please check the highlighted answers and submit again.',
    };
  }
  if (code === 'city_capacity_closed') {
    return {
      ok: false,
      kind: 'capacity',
      message: served ?? 'Applications for that city are closed. Choose another pilot city, or email us to be waitlisted.',
    };
  }
  if (code === 'duplicate_application') {
    return {
      ok: false,
      kind: 'duplicate',
      message:
        served ??
        'We already have an application of this type for that email address. Check your inbox, including spam, for the acknowledgement and your reference.',
    };
  }
  if (code === 'consent_version_stale') {
    return {
      ok: false,
      kind: 'consent-stale',
      message: served ?? 'The consent wording has been updated. Please read it again and confirm before submitting.',
    };
  }
  if (code === 'applications_closed') {
    return { ok: false, kind: 'closed', message: served ?? 'Applications have closed.' };
  }
  if (code === 'collection_not_open') {
    return { ok: false, kind: 'not-open', message: served ?? 'Applications are not open yet.' };
  }
  if (code === 'rate_limited') {
    const header = Number(response.headers.get('Retry-After'));
    return {
      ok: false,
      kind: 'rate-limited',
      retryAfter: Number.isFinite(header) && header > 0 ? header : undefined,
      message: served ?? 'Too many attempts from this connection. Please wait a little and try again.',
    };
  }
  if (code === 'attribution_contains_personal_data') {
    // The caller retries once without the attribution block.
    return { ok: false, kind: 'server', message: served ?? 'Please try submitting again.' };
  }
  return {
    ok: false,
    kind: 'server',
    message: served ?? 'Something went wrong at our end and your application was not saved. Please try again shortly.',
  };
}

async function post(
  kind: ApplicationKind,
  body: Record<string, unknown>,
  idempotencyKey: string,
): Promise<Response | null> {
  try {
    return await fetch(`${API_BASE}/applications/${kind}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'Idempotency-Key': idempotencyKey,
      },
      body: JSON.stringify(body),
    });
  } catch {
    return null;
  }
}

/**
 * Submits an application. Resolves with a `SubmitResult`; it never throws.
 *
 * On `attribution_contains_personal_data` it retries once with the attribution block
 * dropped, as the contract directs: the application matters more than the campaign code.
 */
export async function submitApplication(
  kind: ApplicationKind,
  application: StudentApplication | HouseholdApplication,
  consents: ConsentSubmission[],
  idempotencyKey: string,
  formToken: string | null = null,
): Promise<SubmitResult> {
  const attribution = attributionForSubmission();
  const base: Record<string, unknown> = {
    ...application,
    consents,
    website: '', // honeypot: always submitted empty by a real person
    formToken,
  };

  let response = await post(kind, attribution ? { ...base, attribution } : base, idempotencyKey);
  if (!response) {
    return {
      ok: false,
      kind: 'network',
      message: 'We could not reach the application service. Check your connection and try again.',
    };
  }

  if (!response.ok) {
    const errorBody = await parseBody<ApiError>(response);
    if (errorBody.error?.code === 'attribution_contains_personal_data' && attribution) {
      const retry = await post(kind, base, idempotencyKey);
      if (retry) response = retry;
    } else {
      return mapError(response, errorBody);
    }
  }

  if (!response.ok) return mapError(response, await parseBody<ApiError>(response));

  const body = await parseBody<ApiSuccess>(response);
  const reference = body.application?.reference?.trim();
  if (reference) {
    return {
      ok: true,
      reference: reference.toUpperCase(),
      nextSteps: body.nextSteps ?? '',
      maskedEmail: body.acknowledgement?.maskedEmail,
    };
  }
  return {
    ok: false,
    kind: 'server',
    message:
      'Your application was received but no reference came back. Email how-network@healthrytix.com before you submit it again.',
  };
}

/** Starts a withdrawal. The backend always accepts, so a reference cannot be probed. */
export async function requestWithdrawal(reference: string, email: string): Promise<{ ok: boolean; message: string }> {
  try {
    const response = await fetch(`${API_BASE}/withdrawals`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ reference: reference.trim().toUpperCase(), email: email.trim() }),
    });
    const body = await parseBody<{ message?: string } & ApiError>(response);
    if (response.ok) {
      return {
        ok: true,
        message:
          body.message ??
          'If that reference and email match an application, we have emailed a confirmation link to that address. Follow the link to confirm the withdrawal.',
      };
    }
    return { ok: false, message: body.error?.message ?? 'We could not start the withdrawal. Please email us instead.' };
  } catch {
    return { ok: false, message: 'We could not reach the application service. Please email us instead.' };
  }
}

/** Application reference format from the contract: PLS-S-XXXXXXXX or PLS-H-XXXXXXXX. */
export const REFERENCE_RE = /^PLS-[SH]-[0-9A-HJKMNP-TV-Z]{8}$/;
