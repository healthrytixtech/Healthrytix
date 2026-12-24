// Asserts that the pre-rendered PriSEHAT Pulse pages state the approved facts, and that
// nothing the management register forbids has reached the public HTML.
//
// This repo has no test runner, so these checks stand in for one. Run after `npm run build`:
//   node scripts/check-pulse.mjs
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');

let failed = 0;
let passed = 0;

function check(name, ok) {
  if (ok) {
    passed++;
  } else {
    failed++;
    console.error(`FAIL ${name}`);
  }
}

async function read(route) {
  try {
    return await fs.readFile(path.join(dist, route, 'index.html'), 'utf8');
  } catch {
    console.error(`FAIL cannot read dist/${route}/index.html — run \`npm run build\` first`);
    failed++;
    return '';
  }
}

/**
 * The pre-rendered HTML escapes & and quotes, and React's server renderer separates
 * adjacent text nodes with an empty comment (`18<!-- --> or over`). Normalise both so a
 * check can match the sentence a reader actually sees.
 */
function text(html) {
  return html
    .replace(/<!-- -->/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

const routes = {
  overview: 'pulse',
  withdrawalConfirmed: 'pulse/withdrawal-confirmed',
  pilot: 'pulse/pilot',
  student: 'pulse/pilot/student',
  household: 'pulse/pilot/household',
  privacy: 'pulse/privacy',
  terms: 'pulse/terms',
};

const html = {};
for (const [key, route] of Object.entries(routes)) html[key] = text(await read(route));

const all = Object.entries(html);

const pulseSource = await fs.readFile(path.join(root, 'src', 'content', 'pulse.ts'), 'utf8');
const pulseSourceHasConsentVersion = /export const CONSENT_VERSION = '[^']+'/.test(pulseSource);

// ---------------------------------------------------------------- framing, everywhere

for (const [name, page] of all) {
  check(
    `${name}: states that Pulse does not diagnose, treat, prevent or predict`,
    /does not diagnose, treat, prevent or predict/.test(page),
  );
  check(`${name}: states it is not a substitute for official alerts or professional care`, /not a substitute for official/.test(page));
}

// ---------------------------------------------------------------- Task 1 + 3: the overview

const o = html.overview;
check('overview: coverage matrix is a real table with a caption', /<table/.test(o) && o.includes('</caption>'));
for (const city of ['Mumbai', 'Bengaluru', 'Pune', 'Delhi NCR']) {
  check(`overview: coverage matrix names ${city}`, o.includes(city));
}
check('overview: all sixteen city-feature cells read "Under verification"', (o.match(/Under verification/g) ?? []).length >= 16);
check('overview: legend explains every status value', ['Available', 'Limited', 'Under verification', 'Unavailable'].every((s) => o.includes(s)));
check('overview: civic caveat about municipal resolution', /not proof of municipal/.test(o));
check('overview: primary action leads to the pilot', o.includes('href="/pulse/pilot/"'));
check('overview: no JobPosting schema', !o.includes('JobPosting'));
check('overview: no Course schema', !o.includes('"Course"'));
check('overview: FAQ rendered as disclosure elements', (o.match(/<details/g) ?? []).length >= 7);
check('overview: FAQPage schema node present', o.includes('FAQPage') && o.includes('acceptedAnswer'));
check('overview: four environmental layers named', ['Heat and thermal stress', 'Air quality', 'Green spaces', 'Civic reporting'].every((l) => o.includes(l)));
check('overview: verification record is published', /Verifying owner and sign-off date/.test(o));

// ---------------------------------------------------------------- Task 6: the recruitment hub

const p = html.pilot;
check('pilot: student total', p.includes('40'));
check('pilot: household total', p.includes('8 family households') || p.includes('8 households'));
check('pilot: per-city student quota', /10 (students )?per city|10 student places/.test(p));
check('pilot: per-city household quota', /2 (households )?per city|2 household places/.test(p));
check('pilot: closing date', p.includes('25 January 2027'));
check('pilot: closing date carries its caveat', /subject to launch readiness/i.test(p));
check('pilot: pilot window start', p.includes('1 February'));
check('pilot: pilot window end', p.includes('28 March 2027'));
check('pilot: eight weeks', /eight weeks|8 weeks/i.test(p));
check('pilot: weekly commitment', p.includes('3–5 hours'));
check('pilot: unpaid and voluntary', /unpaid and voluntary/i.test(p));
check('pilot: certificate is not an employment or internship offer', /not an employment or internship offer/i.test(p));
check(
  'pilot: all five rubric criteria published',
  ['Eligibility', 'Motivation', 'Availability', 'Climate-health interest', 'Academic-background diversity'].every((c) => p.includes(c)),
);
check('pilot: rubric weightings are not published', !/\b\d{1,2}\s?%/.test(p));
check('pilot: submission is not selection', /does not guarantee|never automatically/i.test(p));
check('pilot: application lifecycle shown', p.includes('Under review') && /waitlisted/i.test(p) && p.includes('Archived'));
check('pilot: coordinator cannot consent for other adults', /cannot consent on behalf of/i.test(p));
check('pilot: links to both forms', p.includes('/pulse/pilot/student/') && p.includes('/pulse/pilot/household/'));
check('pilot: links to the pilot privacy notice', p.includes('href="/pulse/privacy/"'));

// ---------------------------------------------------------------- Task 5 + 6: the forms

for (const name of ['student', 'household']) {
  const f = html[name];
  check(`${name}: application consent is unticked by default`, !/name="applicationConsent"[^>]*\schecked/.test(f));
  check(`${name}: marketing consent is unticked by default`, !/name="marketingConsent"[^>]*\schecked/.test(f));
  check(`${name}: marketing consent is separate and marked optional`, f.includes('name="marketingConsent"') && /Optional/.test(f));
  check(`${name}: required application consent present`, f.includes('name="applicationConsent"'));
  check(`${name}: states the 18+ requirement`, /18 or over/.test(f));
  check(`${name}: offers all four pilot cities`, ['Mumbai', 'Bengaluru', 'Pune', 'Delhi NCR'].every((c) => f.includes(c)));
  check(`${name}: privacy notice reachable from the form`, f.includes('href="/pulse/privacy/"'));
  check(`${name}: pilot terms reachable from the form`, f.includes('href="/pulse/terms/"'));
  // The frozen backend contract requires a phone number (required for students, optional
  // for households), so the form collects one. What must stay true is that the page says
  // why, and that it is never a WhatsApp consent in disguise.
  check(`${name}: phone field explains why it is asked`, !/name="phone"/.test(f) || /only used if we cannot reach you by email|only if we cannot reach you by email/i.test(f));
  check(`${name}: phone is not a WhatsApp consent`, !/name="phone"/.test(f) || /no WhatsApp channel/i.test(f));
  check(`${name}: no date-of-birth field`, !/name="dob"|name="dateOfBirth"/.test(f));
  check(`${name}: quotes the exact application consent text`, f.includes('to assess my application for the PriSEHAT Pulse pilot'));
  // The "never ask" wording may name these; a *field* for them may not exist.
  for (const banned of ['aadhaar', 'pan number', 'whatsapp', 'biometric']) {
    check(`${name}: no input named after ${banned}`, !new RegExp(`name="[^"]*${banned}[^"]*"`, 'i').test(f));
  }
  check(`${name}: no UTM value written into a link`, !/href="[^"]*utm_/.test(f));
  // The backend accepts only the four fixed city ids for `city`, and rejects anything else.
  check(`${name}: city select submits the fixed city ids`, ['mumbai', 'bengaluru', 'pune', 'delhi-ncr'].every((id) => f.includes(`value="${id}"`)));
  // The contract names the honeypot input `website`, hidden from the tab order and from AT.
  check(`${name}: honeypot is named website and is out of the tab order`, /name="website"/.test(f) && /tabindex="-1"/i.test(f));
  check(`${name}: consent version echoed to the backend is present in content`, pulseSourceHasConsentVersion);
}

check('student: unpaid and voluntary stated on the form', /unpaid and voluntary/i.test(html.student));
check('student: not an employment or internship offer', /not an employment or internship offer/i.test(html.student));
check('household: coordinator cannot consent for other adults', /cannot consent on behalf of/i.test(html.household));
check('household: adults asked for as a range, not as people', !/name="adultNames"|name="adult1"/.test(html.household));

// Recruitment state, read out of the content module's source (Node cannot import TypeScript).
const stateMatch = pulseSource.match(/state:\s*'(live|opening-soon|closed)'/);
check('content: recruitment state is one of the three approved values', !!stateMatch);
const state = stateMatch?.[1];
console.log(`     (recruitment state is "${state}")`);
if (state && state !== 'live') {
  for (const name of ['student', 'household']) {
    check(`${name}: non-live state disables the form`, /<fieldset[^>]*disabled/.test(html[name]));
    check(`${name}: non-live state has no enabled submit button`, !/<button[^>]*type="submit"(?![^>]*disabled)/.test(html[name]));
    check(`${name}: non-live state explains when applications open`, /applications open|not yet open|opens/i.test(html[name]));
    check(`${name}: non-live state still shows the closing date`, html[name].includes('25 January 2027'));
  }
}

// ---------------------------------------------------------------- Task 7: the launch pack

const pr = html.privacy;
for (const required of ['What we collect', 'Why we collect', 'How long', 'Who sees', 'Your rights', 'Withdraw', 'Grievance']) {
  check(`privacy: notice covers "${required}"`, new RegExp(required, 'i').test(pr));
}
check('privacy: quotes the exact application consent text', pr.includes('to assess my application for the PriSEHAT Pulse pilot'));
check('privacy: quotes the exact marketing consent text', pr.includes('occasional email updates from Healthrytix'));
check('privacy: states what is never collected', /Aadhaar/.test(pr) && /biometric/i.test(pr));
check('privacy: names the withdrawal route', /how-network@healthrytix\.com/.test(pr));
check('privacy: states that there is no WhatsApp channel', /WhatsApp/.test(pr));
check('privacy: carries a version and effective date', /1\.0/.test(pr) && /25 December 2026/.test(pr));

const t = html.terms;
check('terms: participation is unpaid and voluntary', /unpaid and voluntary/i.test(t));
check('terms: certificate is not an employment or internship offer', /not an employment or internship offer/i.test(t));
check('terms: eligibility is 18 or over', /18 or over/.test(t));
check('terms: states the time commitment', t.includes('3–5 hours'));
check('terms: states that applying does not guarantee selection', /does not guarantee/i.test(t));
check('terms: each adult consents independently', /cannot consent on behalf of|own consent/i.test(t));

check('withdrawal-confirmed: page exists and confirms the withdrawal', /withdrawn/i.test(html.withdrawalConfirmed));
check('withdrawal-confirmed: shows no reference or email of its own', !/PLS-[SH]-/.test(html.withdrawalConfirmed));
check('withdrawal-confirmed: is noindex, not a landing page', (await read('pulse/withdrawal-confirmed')).includes('name="robots" content="noindex"'));

// ---------------------------------------------------------------- site-wide

const sitemap = await fs.readFile(path.join(dist, 'sitemap.xml'), 'utf8').catch(() => '');
check('sitemap: all six Pulse routes listed', (sitemap.match(/>https:\/\/healthrytix\.com\/pulse/g) ?? []).length === 6);

console.log(`\n${passed} ok, ${failed} failed`);
process.exit(failed ? 1 : 0);
