#!/usr/bin/env node
// Detects duplicate slug or website values in data/companies.json.
// Exits with code 1 if duplicates are found; exits 0 if clean.

'use strict';

const path = require('path');
const fs = require('fs');

const dataFile = path.resolve(__dirname, '..', 'data', 'companies.json');

let companies;
try {
  companies = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
} catch (err) {
  console.error(`ERROR: Could not read ${dataFile}: ${err.message}`);
  process.exit(1);
}

let hasError = false;

// Check duplicate slugs
const slugMap = new Map();
for (const company of companies) {
  if (!company.slug) continue;
  if (slugMap.has(company.slug)) {
    console.error(`DUPLICATE SLUG: "${company.slug}" appears in both "${slugMap.get(company.slug)}" and "${company.name}"`);
    hasError = true;
  } else {
    slugMap.set(company.slug, company.name);
  }
}

// Check duplicate websites (normalized: lowercase, strip trailing slash, strip www.)
const websiteMap = new Map();
for (const company of companies) {
  if (!company.website) continue;
  const normalized = company.website
    .toLowerCase()
    .replace(/^https?:\/\/(www\.)?/, '')
    .replace(/\/$/, '');
  if (websiteMap.has(normalized)) {
    console.error(`DUPLICATE WEBSITE: "${normalized}" appears in both "${websiteMap.get(normalized)}" and "${company.name}"`);
    hasError = true;
  } else {
    websiteMap.set(normalized, company.name);
  }
}

if (hasError) {
  console.error('\nDuplicate check FAILED. Fix the issues above before merging.');
  process.exit(1);
} else {
  console.log(`Duplicate check PASSED: ${companies.length} companies, no duplicate slugs or websites.`);
  process.exit(0);
}
