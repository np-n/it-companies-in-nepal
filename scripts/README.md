# Scripts

Utility scripts for maintaining and validating the Nepal IT Companies directory. All scripts use only Node.js built-in modules — no `npm install` required.

---

## check-duplicates.js

Detects duplicate `slug` or `website` values in `data/companies.json`. Run this before any merge to catch accidental duplicates.

```bash
node scripts/check-duplicates.js
```

**Exit codes:**
- `0` — No duplicates found
- `1` — One or more duplicates detected (details printed to stderr)

**Example output (clean):**
```
Duplicate check PASSED: 92 companies, no duplicate slugs or websites.
```

**Example output (error):**
```
DUPLICATE SLUG: "khalti" appears in both "Khalti" and "Khalti Digital"
DUPLICATE WEBSITE: "khalti.com" appears in both "Khalti" and "Khalti Digital"

Duplicate check FAILED. Fix the issues above before merging.
```

---

## validate-links.js

Sends HTTP HEAD requests to every `website` URL in `data/companies.json` and reports which ones are unreachable or return error status codes. Uses Node.js built-in `https`/`http` modules with configurable concurrency and timeout.

```bash
node scripts/validate-links.js
```

**Options:**

| Flag | Default | Description |
|------|---------|-------------|
| `--timeout <ms>` | 8000 | Per-request timeout in milliseconds |
| `--concurrency <n>` | 10 | Max parallel requests |

**Examples:**

```bash
# Default run
node scripts/validate-links.js

# Stricter timeout, higher concurrency
node scripts/validate-links.js --timeout 5000 --concurrency 20
```

**Exit codes:**
- `0` — All URLs returned 2xx or 3xx
- `1` — One or more URLs failed or timed out

---

## generate-stats.js

Reads `data/companies.json` and prints statistics about the directory: total companies, counts by category, company type, headquarters city, Nepal office presence, and Nepali founder status.

```bash
node scripts/generate-stats.js
```

**Output formats:**

| Flag | Format |
|------|--------|
| *(none)* | Human-readable terminal output |
| `--json` | Machine-readable JSON (pipe to files or other tools) |
| `--markdown` | Markdown tables (paste into README or docs) |

**Examples:**

```bash
# Human-readable summary
node scripts/generate-stats.js

# Save JSON stats for badges or external tools
node scripts/generate-stats.js --json > stats.json

# Generate Markdown stats table
node scripts/generate-stats.js --markdown
```

---

## Running in CI

These scripts are wired into GitHub Actions workflows:

| Script | Workflow | Trigger |
|--------|----------|---------|
| `check-duplicates.js` | `.github/workflows/validate.yml` | PR touching `data/**` |
| `generate-stats.js` | `.github/workflows/validate.yml` | PR touching `data/**` |
| `validate-links.js` | Manual / scheduled | On demand |

Link validation is intentionally not run on every PR because external websites may have transient downtime. Run it locally before submitting a large batch of company additions.

---

## Adding New Scripts

Place new scripts in this directory and document them in this README. Scripts should:

- Use only Node.js built-in modules (no `package.json` dependency required)
- Exit with code `0` on success, `1` on failure
- Print clear, actionable error messages to stderr
- Print progress/results to stdout
