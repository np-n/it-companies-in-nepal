# Contributing to Nepal IT Companies Directory

Thank you for helping build the most comprehensive directory of IT companies connected to Nepal. Every contribution — adding companies, correcting information, improving documentation — makes this resource more valuable for the entire community.

## Table of Contents

- [Getting Started](#getting-started)
- [How to Add a Company](#how-to-add-a-company)
- [How to Update a Company](#how-to-update-a-company)
- [Verification Standards](#verification-standards)
- [Alphabetical Ordering](#alphabetical-ordering)
- [Pull Request Checklist](#pull-request-checklist)
- [Issue Templates](#issue-templates)
- [Review Process](#review-process)
- [Style Guide](#style-guide)

---

## Getting Started

1. **Fork** this repository
2. **Clone** your fork: `git clone https://github.com/YOUR_USERNAME/it-companies-in-nepal.git`
3. **Create a branch**: `git checkout -b add/company-name` or `git checkout -b fix/company-name`
4. **Make your changes** (see sections below)
5. **Commit**: `git commit -m "Add: Company Name"`
6. **Push**: `git push origin your-branch-name`
7. **Open a Pull Request** against `main`

---

## How to Add a Company

### Eligibility

A company must satisfy **at least one** of the following criteria:

- Headquartered in Nepal
- Has a software or engineering office in Nepal
- Has a development center in Nepal
- Employs software engineers in Nepal
- Founded or co-founded by a Nepali founder
- Is an international company with engineering operations in Nepal
- Is a product company with an engineering team in Nepal
- Is an outsourcing company operating from Nepal
- Is an AI startup operating from Nepal
- Is a remote-first company with significant Nepal engineering presence

### Steps

1. **Verify the company** using at least two independent, reliable public sources (official website, LinkedIn, news articles, CAN Federation registry, etc.)

2. **Copy the template**: `cp company-template.md companies/your-company-slug.md`

3. **Fill in the template** with verified information only. Leave fields blank or mark as `Not publicly available` if you cannot verify them.

4. **Add to `data/companies.json`**: Add a new entry following the existing format. See `data/schema.json` for field definitions.

5. **Add a row to the README.md master table**: Insert alphabetically.

6. **Add to the relevant category page(s)** in `categories/`: Insert alphabetically.

7. **Update `companies/README.md`**: Add the company to the alphabetical index.

### Company Slug Rules

- Use lowercase letters, numbers, and hyphens only
- No spaces or special characters
- Examples: `leapfrog-technology`, `f1soft-international`, `esewa`

---

## How to Update a Company

1. Open the company's Markdown file in `companies/`
2. Update the relevant fields with verified information
3. Update `data/companies.json` with the same changes
4. Add a source reference at the bottom of the company page
5. Open a PR describing what changed and why

---

## Verification Standards

**Required:** All factual claims must be verifiable from at least one publicly accessible source.

**Preferred sources** (in order of reliability):
1. Official company website
2. Official LinkedIn company page
3. Official GitHub organization
4. Reputable news articles (Kathmandu Post, The Himalayan Times, TechSansar, OnlineKhabar)
5. CAN Federation Nepal registry
6. Crunchbase or AngelList/Wellfound profiles
7. Government company registration databases

**Not acceptable as sole sources:**
- Anonymous blog posts
- Unverified social media posts
- Aggregator sites that themselves lack sources

**What to do when information conflicts:**
- Note the conflict in the `## References` section of the company page
- Use the most recent reliable source
- When in doubt, leave the field blank

---

## Alphabetical Ordering

All lists in this repository are maintained in **strict alphabetical order** (A–Z, case-insensitive):

- The master table in `README.md`
- Each category page's company table
- `companies/README.md`
- The `data/companies.json` array (sorted by `name`)

When inserting a new company:
- Ignore "The", "A", "An" at the start of a name for sorting purposes
- Sort by the first significant word
- Examples: "The Startup Network" sorts under "S", "A1 Tech" sorts under "A"

---

## Pull Request Checklist

Before submitting your PR, confirm all of the following:

- [ ] Company meets at least one eligibility criterion
- [ ] Company verified through at least one reliable public source
- [ ] Company Markdown file created/updated in `companies/`
- [ ] Entry added/updated in `data/companies.json`
- [ ] Row added/updated in `README.md` master table (alphabetical order)
- [ ] Row added/updated in relevant `categories/` page(s)
- [ ] Entry added/updated in `companies/README.md`
- [ ] No placeholder text or "Lorem ipsum"
- [ ] No fabricated information
- [ ] Source URL(s) included in the `## References` section
- [ ] Markdown passes linting (no broken syntax)
- [ ] Company slug is unique (check `data/companies.json`)

---

## Issue Templates

Use the appropriate issue template when you cannot submit a PR yourself:

- **[Add a Company](https://github.com/your-org/it-companies-in-nepal/issues/new?template=add-company.yml)** — Request that a company be added
- **[Update a Company](https://github.com/your-org/it-companies-in-nepal/issues/new?template=update-company.yml)** — Request an update to existing information
- **[Report Incorrect Info](https://github.com/your-org/it-companies-in-nepal/issues/new?template=report-incorrect-info.yml)** — Flag incorrect or outdated information

---

## Review Process

- All PRs are reviewed by maintainers within **7 business days**
- Reviewers will check: eligibility, accuracy, formatting, and ordering
- You may be asked to provide additional sources or make corrections
- Once approved, the PR will be merged into `main`

We aim to be responsive and constructive. Please be patient — this is a volunteer-maintained project.

---

## Style Guide

- Write company descriptions in **third-person present tense**: "Leapfrog Technology provides..." not "They provide..."
- Keep descriptions factual and neutral — no marketing language
- Maximum description length in `data/companies.json`: 280 characters
- Company pages may have longer descriptions (2–3 paragraphs)
- Use sentence case for headings: "Key services" not "Key Services"
- Spell out acronyms on first use: "Nepal Rastra Bank (NRB)"
- Use the Oxford comma in lists

---

## Questions?

Open a [GitHub Discussion](https://github.com/your-org/it-companies-in-nepal/discussions) or file an issue. We are happy to help.
