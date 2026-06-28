#!/usr/bin/env node
// Reads data/companies.json and prints a summary of the directory:
//   - Total companies
//   - Companies by category
//   - Companies by type
//   - Nepal office presence
//   - Nepali founder count
//   - Verified vs unverified
//
// Usage:
//   node scripts/generate-stats.js
//   node scripts/generate-stats.js --json     # output machine-readable JSON
//   node scripts/generate-stats.js --markdown # output Markdown table

'use strict';

const path = require('path');
const fs = require('fs');

const args = process.argv.slice(2);
const outputJson = args.includes('--json');
const outputMarkdown = args.includes('--markdown');

const dataFile = path.resolve(__dirname, '..', 'data', 'companies.json');
let companies;
try {
  companies = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
} catch (err) {
  console.error(`ERROR: Could not read ${dataFile}: ${err.message}`);
  process.exit(1);
}

// Category counts
const categoryCount = {};
for (const company of companies) {
  if (!Array.isArray(company.categories)) continue;
  for (const cat of company.categories) {
    categoryCount[cat] = (categoryCount[cat] || 0) + 1;
  }
}
const categoriesSorted = Object.entries(categoryCount)
  .sort((a, b) => b[1] - a[1]);

// Type counts
const typeCount = {};
for (const company of companies) {
  const t = company.company_type || 'unknown';
  typeCount[t] = (typeCount[t] || 0) + 1;
}

// HQ distribution
const hqCount = {};
for (const company of companies) {
  const hq = company.headquarters || 'Unknown';
  hqCount[hq] = (hqCount[hq] || 0) + 1;
}
const hqSorted = Object.entries(hqCount).sort((a, b) => b[1] - a[1]);

const stats = {
  total: companies.length,
  nepali_founded: companies.filter((c) => c.nepali_founder === true).length,
  nepal_office: companies.filter((c) => c.nepal_office === true).length,
  verified: companies.filter((c) => c.verified === true).length,
  unverified: companies.filter((c) => c.verified !== true).length,
  by_type: typeCount,
  by_category: Object.fromEntries(categoriesSorted),
  by_headquarters: Object.fromEntries(hqSorted),
};

if (outputJson) {
  console.log(JSON.stringify(stats, null, 2));
  process.exit(0);
}

if (outputMarkdown) {
  console.log('## Nepal IT Directory — Stats\n');
  console.log(`| Metric | Count |`);
  console.log(`|--------|-------|`);
  console.log(`| Total companies | ${stats.total} |`);
  console.log(`| Nepali-founded | ${stats.nepali_founded} |`);
  console.log(`| Nepal office | ${stats.nepal_office} |`);
  console.log(`| Verified | ${stats.verified} |`);
  console.log(`| Unverified | ${stats.unverified} |`);
  console.log('');
  console.log('### By Category\n');
  console.log('| Category | Companies |');
  console.log('|----------|-----------|');
  for (const [cat, count] of categoriesSorted) {
    console.log(`| ${cat} | ${count} |`);
  }
  console.log('');
  console.log('### By Company Type\n');
  console.log('| Type | Count |');
  console.log('|------|-------|');
  for (const [type, count] of Object.entries(typeCount).sort((a, b) => b[1] - a[1])) {
    console.log(`| ${type} | ${count} |`);
  }
  process.exit(0);
}

// Default: human-readable terminal output
console.log('=== Nepal IT Companies — Directory Stats ===\n');
console.log(`Total companies    : ${stats.total}`);
console.log(`Nepali-founded     : ${stats.nepali_founded}`);
console.log(`Nepal office       : ${stats.nepal_office}`);
console.log(`Verified           : ${stats.verified}`);
console.log(`Unverified         : ${stats.unverified}`);

console.log('\n--- By Category ---');
for (const [cat, count] of categoriesSorted) {
  console.log(`  ${cat.padEnd(32)} ${count}`);
}

console.log('\n--- By Company Type ---');
for (const [type, count] of Object.entries(typeCount).sort((a, b) => b[1] - a[1])) {
  console.log(`  ${type.padEnd(20)} ${count}`);
}

console.log('\n--- By Headquarters ---');
for (const [hq, count] of hqSorted) {
  console.log(`  ${hq.padEnd(30)} ${count}`);
}

process.exit(0);
