#!/usr/bin/env node
// Validates that all company website URLs in data/companies.json respond with HTTP 2xx.
// Uses Node.js built-in https/http modules — no external dependencies required.
// Exits with code 1 if any URLs are unreachable or return 4xx/5xx.
//
// Usage:
//   node scripts/validate-links.js
//   node scripts/validate-links.js --timeout 10000   # custom timeout in ms (default: 8000)
//   node scripts/validate-links.js --concurrency 5   # parallel requests (default: 10)

'use strict';

const https = require('https');
const http = require('http');
const path = require('path');
const fs = require('fs');

const args = process.argv.slice(2);
const getArg = (flag, def) => {
  const idx = args.indexOf(flag);
  return idx !== -1 && args[idx + 1] ? Number(args[idx + 1]) : def;
};
const TIMEOUT_MS = getArg('--timeout', 8000);
const CONCURRENCY = getArg('--concurrency', 10);

const dataFile = path.resolve(__dirname, '..', 'data', 'companies.json');
let companies;
try {
  companies = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
} catch (err) {
  console.error(`ERROR: Could not read ${dataFile}: ${err.message}`);
  process.exit(1);
}

const results = { ok: [], failed: [], skipped: [] };

function checkUrl(url) {
  return new Promise((resolve) => {
    const lib = url.startsWith('https') ? https : http;
    const req = lib.request(url, { method: 'HEAD', timeout: TIMEOUT_MS }, (res) => {
      const code = res.statusCode;
      // Follow one redirect level
      if (code >= 301 && code <= 308 && res.headers.location) {
        const redirectUrl = res.headers.location.startsWith('http')
          ? res.headers.location
          : new URL(res.headers.location, url).href;
        checkUrl(redirectUrl).then(resolve);
      } else {
        resolve({ url, code, ok: code >= 200 && code < 400 });
      }
    });
    req.on('timeout', () => { req.destroy(); resolve({ url, code: 'TIMEOUT', ok: false }); });
    req.on('error', (err) => resolve({ url, code: err.code || 'ERROR', ok: false, error: err.message }));
    req.end();
  });
}

async function runBatch(urls) {
  const pending = [...urls];
  const inFlight = new Set();

  return new Promise((resolve) => {
    const done = [];

    function fill() {
      while (inFlight.size < CONCURRENCY && pending.length > 0) {
        const url = pending.shift();
        const p = checkUrl(url).then((result) => {
          inFlight.delete(p);
          done.push(result);
          fill();
          if (inFlight.size === 0 && pending.length === 0) resolve(done);
        });
        inFlight.add(p);
      }
    }

    fill();
    if (pending.length === 0 && inFlight.size === 0) resolve(done);
  });
}

(async () => {
  const urls = companies
    .filter((c) => c.website)
    .map((c) => ({ slug: c.slug, name: c.name, url: c.website }));

  console.log(`Checking ${urls.length} URLs (concurrency=${CONCURRENCY}, timeout=${TIMEOUT_MS}ms)...\n`);

  const checks = await runBatch(urls.map((u) => u.url));

  const byUrl = new Map(checks.map((r) => [r.url, r]));

  for (const { slug, name, url } of urls) {
    const r = byUrl.get(url);
    if (!r) continue;
    if (r.ok) {
      results.ok.push({ slug, name, url, code: r.code });
    } else {
      results.failed.push({ slug, name, url, code: r.code, error: r.error });
    }
  }

  console.log(`OK (${results.ok.length}):`);
  for (const r of results.ok) {
    console.log(`  [${r.code}] ${r.name} — ${r.url}`);
  }

  if (results.failed.length > 0) {
    console.error(`\nFAILED (${results.failed.length}):`);
    for (const r of results.failed) {
      const detail = r.error ? ` (${r.error})` : '';
      console.error(`  [${r.code}] ${r.name} — ${r.url}${detail}`);
    }
    console.error('\nLink validation FAILED. Fix or remove the broken URLs above.');
    process.exit(1);
  } else {
    console.log(`\nLink validation PASSED: all ${results.ok.length} URLs are reachable.`);
    process.exit(0);
  }
})();
