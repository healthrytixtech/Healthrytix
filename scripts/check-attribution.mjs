// Exercises the UTM attribution logic in src/lib/pulse-api.ts against simulated page
// loads, with a stubbed window, document and sessionStorage. This repo has no test
// runner, so this stands in for one:
//
//   node scripts/check-attribution.mjs
//
// Vite (a direct devDependency) compiles the module to plain ESM in a temp directory.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'vite';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'pulse-attr-'));

await build({
  root,
  logLevel: 'error',
  configFile: false,
  build: {
    ssr: true,
    outDir,
    emptyOutDir: true,
    minify: false,
    rollupOptions: {
      input: path.join(root, 'src', 'lib', 'pulse-api.ts'),
      output: { entryFileNames: 'pulse-api.mjs' },
    },
  },
});

const out = path.join(outDir, 'pulse-api.mjs');

const store = new Map();
let failed = 0;
const check = (name, ok) => {
  if (!ok) {
    failed++;
    console.error(`FAIL ${name}`);
  } else {
    console.log(`ok   ${name}`);
  }
};

/** Simulates a full page load: this site has no client router, so every link is one. */
function visit(url, referrer = '') {
  const u = new URL(url);
  globalThis.window = {
    location: { search: u.search, pathname: u.pathname, hostname: u.hostname },
    sessionStorage: {
      getItem: (k) => (store.has(k) ? store.get(k) : null),
      setItem: (k, v) => store.set(k, v),
    },
  };
  globalThis.document = { referrer };
}

visit('https://healthrytix.com/pulse/pilot/student/?utm_source=college&utm_campaign=pilot2027');
const api = await import(pathToFileURL(out).href);
api.captureAttribution();
let a = api.readAttribution();
check('lands directly on the form: utm captured', a.utmSource === 'college' && a.utmCampaign === 'pilot2027');
check('landing path recorded', a.landingPath === '/pulse/pilot/student/');

// Second page load, no UTM at all: first touch must survive.
visit('https://healthrytix.com/pulse/pilot/student/');
api.captureAttribution();
a = api.readAttribution();
check('survives a full page load with no UTM', a.utmSource === 'college' && a.utmCampaign === 'pilot2027');
check('landing path is not overwritten', a.landingPath === '/pulse/pilot/student/');

// A later load with a different campaign must not overwrite first touch.
visit('https://healthrytix.com/pulse/?utm_source=twitter');
api.captureAttribution();
check('first touch wins over a later campaign', api.readAttribution().utmSource === 'college');

// Fresh session, external referrer carrying a query string.
store.clear();
visit('https://healthrytix.com/pulse/?utm_medium=email', 'https://news.example.com/article?reader=someone%40example.com');
api.captureAttribution();
a = api.readAttribution();
// The backend contract takes a referrer HOST only: no scheme, no path, no query.
check('referrer stored as host only', a.referrerHost === 'news.example.com');
check('referrer path and query dropped', !JSON.stringify(a).includes('article') && !JSON.stringify(a).includes('reader'));
check('utm_medium captured', a.utmMedium === 'email');

// Same-site navigation is not a campaign referral.
store.clear();
visit('https://healthrytix.com/pulse/pilot/', 'https://healthrytix.com/pulse/');
api.captureAttribution();
check('same-site referrer ignored', api.readAttribution().referrerHost === undefined);

// A UTM value that looks like personal data is dropped, not sent
// (the backend rejects it with 422 attribution_contains_personal_data).
store.clear();
visit('https://healthrytix.com/pulse/?utm_source=someone%40example.com&utm_campaign=%2B919876543210');
api.captureAttribution();
a = api.readAttribution();
check('email-looking utm value dropped', a.utmSource === undefined);
check('phone-looking utm value dropped', a.utmCampaign === undefined);

// Only the six approved parameters are ever read.
store.clear();
visit('https://healthrytix.com/pulse/?utm_source=x&email=someone%40example.com&gclid=abc');
api.captureAttribution();
a = api.readAttribution();
check('no unapproved parameter is stored', !JSON.stringify(a).includes('someone') && !JSON.stringify(a).includes('gclid'));

// Blocked storage must degrade, never throw.
store.clear();
visit('https://healthrytix.com/pulse/?utm_source=x');
globalThis.window.sessionStorage = {
  getItem() {
    throw new Error('SecurityError');
  },
  setItem() {
    throw new Error('SecurityError');
  },
};
let threw = false;
try {
  api.captureAttribution();
  api.readAttribution();
} catch {
  threw = true;
}
check('blocked sessionStorage degrades instead of throwing', !threw);

// No browser at all: the pre-render case.
delete globalThis.window;
delete globalThis.document;
threw = false;
try {
  api.captureAttribution();
  check('readAttribution with no window returns {}', Object.keys(api.readAttribution()).length === 0);
} catch {
  threw = true;
}
check('captureAttribution is a no-op with no window', !threw);

fs.rmSync(outDir, { recursive: true, force: true });
console.log(`\n${failed} failed`);
process.exit(failed ? 1 : 0);
