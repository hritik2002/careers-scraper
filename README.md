# Careers Scraper

## No bullshit guide

```bash
npm install
npm run setup   # creates config.json, resume.md, and .env from templates

# Edit resume.md, config.json, and .env (OPENAI_API_KEY, SMTP, SERPER_API_KEY)
npm start       # scrape + discover + match + email (single command)
```

This is how the email looks like every morning from this repo:
<img width="1104" height="625" alt="Screenshot 2026-06-15 at 2 45 36 AM" src="https://github.com/user-attachments/assets/2fc3ee34-f768-459d-ab7f-95b9e18e545a" />


Scrape job listings from top startup career pages, score how well they match your resume with AI, and email you the best fits.

**Career page list:** [`careers.json`](careers.json) contains the curated ATS URLs. See [`CAREERS.md`](CAREERS.md) for a browsable table. Nine additional public sources are enabled automatically.

## YC Top 100 Companies (2026)

This repo watches the job boards of **76 of the [YC Top 100 Companies of 2026](https://www.ycombinator.com/topcompanies)** every day, alongside ~280 other startups in [`careers.json`](careers.json). Rank is the company's position on the YC list.

| Industry | Companies |
| --- | ---: |
| [AI Labs & Models](#ai-labs--models) | 7 |
| [Developer Tools & Infrastructure](#developer-tools--infrastructure) | 16 |
| [Fintech & Insurance](#fintech--insurance) | 16 |
| [Business Software & Vertical AI](#business-software--vertical-ai) | 14 |
| [Healthcare & Bio](#healthcare--bio) | 8 |
| [Hard Tech, Space & Energy](#hard-tech-space--energy) | 9 |
| [Commerce, Logistics & Consumer](#commerce-logistics--consumer) | 6 |

### AI Labs & Models

| Rank | Company | What they do | Jobs |
| :---: | --- | --- | --- |
| 1 | **OpenAI** | Frontier AI research and ChatGPT | [Ashby](https://jobs.ashbyhq.com/openai) |
| 19 | **Exa** | Search engine and retrieval API built for AI | [Ashby](https://jobs.ashbyhq.com/exa) |
| 21 | **AfterQuery** | Training data for frontier AI labs | [Ashby](https://jobs.ashbyhq.com/afterquery) |
| 35 | **Valkai** | AI systems for demanding enterprise environments | [Ashby](https://jobs.ashbyhq.com/valkai) |
| 70 | **Encord** | Data layer for physical and enterprise AI | [Ashby](https://jobs.ashbyhq.com/encord) |
| 75 | **Ollama** | Run open-source LLMs locally | [Ashby](https://jobs.ashbyhq.com/ollama) |
| 79 | **Intelligence** | Consumer superintelligence product | [Ashby](https://jobs.ashbyhq.com/intelligence) |

### Developer Tools & Infrastructure

| Rank | Company | What they do | Jobs |
| :---: | --- | --- | --- |
| 8 | **Supabase** | Open-source Postgres backend platform | [Ashby](https://jobs.ashbyhq.com/supabase) |
| 10 | **Replit** | AI-powered cloud IDE and app builder | [Ashby](https://jobs.ashbyhq.com/replit) |
| 41 | **PostHog** | Open-source product analytics suite | [Ashby](https://jobs.ashbyhq.com/posthog) |
| 45 | **Deepgram** | Speech-to-text and voice AI APIs | [Ashby](https://jobs.ashbyhq.com/deepgram) |
| 49 | **Reducto** | Document parsing for LLM pipelines | [Ashby](https://jobs.ashbyhq.com/reducto) |
| 51 | **Radar** | Geolocation SDKs and maps APIs | [Ashby](https://jobs.ashbyhq.com/radar) |
| 53 | **Blacksmith** | Faster GitHub Actions runners | [Ashby](https://jobs.ashbyhq.com/blacksmith) |
| 55 | **Firecrawl** | Turns websites into LLM-ready data | [Ashby](https://jobs.ashbyhq.com/firecrawl) |
| 61 | **Rescale** | Cloud HPC for engineering simulation | [Ashby](https://jobs.ashbyhq.com/rescale) |
| 65 | **AssemblyAI** | Speech AI models via API | [Greenhouse](https://job-boards.greenhouse.io/assemblyai) |
| 66 | **Infisical** | Open-source secrets management | [Ashby](https://jobs.ashbyhq.com/infisical) |
| 72 | **Greptile** | AI code review that understands your codebase | [Ashby](https://jobs.ashbyhq.com/greptile) |
| 78 | **RevenueCat** | In-app subscription infrastructure | [Ashby](https://jobs.ashbyhq.com/revenuecat) |
| 85 | **Vapi** | Platform for building voice AI agents | [Ashby](https://jobs.ashbyhq.com/vapi) |
| 86 | **Bland AI** | AI phone agents for enterprises | [Ashby](https://jobs.ashbyhq.com/bland) |
| 89 | **Mintlify** | AI-native developer documentation | [Ashby](https://jobs.ashbyhq.com/mintlify) |

### Fintech & Insurance

| Rank | Company | What they do | Jobs |
| :---: | --- | --- | --- |
| 2 | **Stripe** | Payments infrastructure for the internet | [Greenhouse](https://job-boards.greenhouse.io/stripe) |
| 3 | **Kalshi** | Regulated prediction markets exchange | [Ashby](https://jobs.ashbyhq.com/kalshi) |
| 17 | **Corgi** | AI-native insurance for startups | [Careers site](https://www.corgi.insure/careers) |
| 40 | **Slash** | Business banking and corporate cards | [Ashby](https://jobs.ashbyhq.com/slash-financial) |
| 47 | **Alpaca** | Brokerage and trading APIs | [Greenhouse](https://job-boards.greenhouse.io/alpaca) |
| 50 | **OneChronos** | Smart-market trading venue | [Ashby](https://jobs.ashbyhq.com/onechronos) |
| 60 | **Taktile** | Decision engine for credit and risk | [Ashby](https://jobs.ashbyhq.com/taktile) |
| 62 | **Numeral** | AI-powered sales tax compliance | [Ashby](https://jobs.ashbyhq.com/numeral) |
| 67 | **AtoB** | Payments and fuel cards for fleets | [Ashby](https://jobs.ashbyhq.com/atob) |
| 71 | **Bretton AI** | AI for financial crime compliance | [Ashby](https://jobs.ashbyhq.com/brettonai) |
| 76 | **Aspora** | Cross-border banking for diaspora | [Ashby](https://jobs.ashbyhq.com/aspora) |
| 80 | **Novig** | Peer-to-peer sports prediction exchange | [Ashby](https://jobs.ashbyhq.com/novig) |
| 90 | **Atlas** | Concierge credit card for dining and travel | [Ashby](https://jobs.ashbyhq.com/atlas) |
| 94 | **Campfire** | AI-native accounting and ERP | [Ashby](https://jobs.ashbyhq.com/campfire) |
| 97 | **Pylon** | Mortgage infrastructure | [Ashby](https://jobs.ashbyhq.com/pylon) |
| 99 | **Salient** | AI agents for lending and loan servicing | [Ashby](https://jobs.ashbyhq.com/salient) |

### Business Software & Vertical AI

| Rank | Company | What they do | Jobs |
| :---: | --- | --- | --- |
| 11 | **Gusto** | Payroll, benefits, and HR for small businesses | [Greenhouse](https://job-boards.greenhouse.io/gusto) |
| 12 | **Legora** | Collaborative AI for law firms | [Ashby](https://jobs.ashbyhq.com/legora) |
| 20 | **Vanta** | Automated security compliance (SOC 2, ISO) | [Ashby](https://jobs.ashbyhq.com/vanta) |
| 22 | **Checkr** | AI-powered background checks | [Greenhouse](https://job-boards.greenhouse.io/checkr) |
| 26 | **Podium** | AI employees for local businesses | [Greenhouse](https://job-boards.greenhouse.io/podium81) |
| 28 | **Zip** | AI platform for enterprise procurement | [Ashby](https://jobs.ashbyhq.com/zip) |
| 30 | **Onebrief** | Collaborative planning software for the military | [Ashby](https://jobs.ashbyhq.com/onebrief) |
| 31 | **TRM Labs** | Blockchain intelligence and crypto compliance | [Careers site](https://www.trmlabs.com/careers) |
| 54 | **Avoca** | AI agents for home service companies | [Ashby](https://jobs.ashbyhq.com/avoca) |
| 57 | **Juicebox** | AI-powered talent search for recruiters | [Ashby](https://jobs.ashbyhq.com/juicebox) |
| 59 | **Outset** | AI-moderated user research interviews | [Ashby](https://jobs.ashbyhq.com/outset) |
| 68 | **Canary Technologies** | Guest management platform for hotels | [Lever](https://jobs.lever.co/canarytechnologies) |
| 73 | **PermitFlow** | Construction permitting automation | [Ashby](https://jobs.ashbyhq.com/permitflow) |
| 96 | **Solve Intelligence** | AI for patent drafting and prosecution | [Ashby](https://jobs.ashbyhq.com/solveintelligence) |

### Healthcare & Bio

| Rank | Company | What they do | Jobs |
| :---: | --- | --- | --- |
| 15 | **Benchling** | R&D cloud for biotech | [Ashby](https://jobs.ashbyhq.com/benchling) |
| 25 | **Angle Health** | AI-native health insurance | [Ashby](https://jobs.ashbyhq.com/anglehealth) |
| 32 | **Nourish** | Dietitian care covered by insurance | [Greenhouse](https://job-boards.greenhouse.io/usenourish) |
| 56 | **BioRender** | Scientific illustration and figures | [Ashby](https://jobs.ashbyhq.com/biorender-inc) |
| 58 | **Candid Health** | Medical billing automation | [Ashby](https://jobs.ashbyhq.com/candidhealth) |
| 63 | **Tennr** | Patient referral intake for healthcare | [Ashby](https://jobs.ashbyhq.com/tennr) |
| 64 | **Latent** | Pharmacy intelligence and prior authorization | [Ashby](https://jobs.ashbyhq.com/latent) |
| 83 | **Stepful** | Online training for healthcare careers | [Ashby](https://jobs.ashbyhq.com/stepful) |

### Hard Tech, Space & Energy

| Rank | Company | What they do | Jobs |
| :---: | --- | --- | --- |
| 7 | **Helion Energy** | Commercial fusion power | [Ashby](https://jobs.ashbyhq.com/helion) |
| 23 | **Astranis** | Dedicated small geostationary satellites | [Greenhouse](https://job-boards.greenhouse.io/astranis) |
| 33 | **Hubble Network** | Bluetooth connectivity from space | [Greenhouse](https://job-boards.greenhouse.io/hubblenetwork) |
| 39 | **May Mobility** | Autonomous vehicle transit | [Greenhouse](https://job-boards.greenhouse.io/maymobility) |
| 42 | **Tractian** | AI for industrial machine maintenance | [Careers site](https://tractian.com/en/careers) |
| 74 | **Astro Mechanica** | Next-generation jet propulsion | [Ashby](https://jobs.ashbyhq.com/astro-mechanica) |
| 91 | **Sygaldry Technologies** | Quantum computing hardware | [Ashby](https://jobs.ashbyhq.com/sygaldry-technologies) |
| 93 | **Diode Computers** | AI-designed circuit boards | [Ashby](https://jobs.ashbyhq.com/diode) |
| 100 | **Atum Works** | Advanced materials engineering | [Ashby](https://jobs.ashbyhq.com/atumworks) |

### Commerce, Logistics & Consumer

| Rank | Company | What they do | Jobs |
| :---: | --- | --- | --- |
| 14 | **Flexport** | Global freight and supply chain platform | [Greenhouse](https://job-boards.greenhouse.io/flexport) |
| 16 | **Faire** | Wholesale marketplace for independent retail | [Greenhouse](https://job-boards.greenhouse.io/faire) |
| 36 | **Eight Sleep** | Smart sleep technology | [Ashby](https://jobs.ashbyhq.com/eightsleep) |
| 48 | **Substack** | Subscription publishing platform | [Ashby](https://jobs.ashbyhq.com/substack) |
| 52 | **Speak** | AI language tutor | [Ashby](https://jobs.ashbyhq.com/speak) |
| 82 | **Curri** | On-demand delivery for construction supplies | [Ashby](https://jobs.ashbyhq.com/curri) |

<details>
<summary>Not tracked yet (24)</summary>

No scrapeable job board was found for these, or the only matching board belonged to a different company with the same name:

Whatnot · Rippling · Deel · Stoke Space · Flock Safety · Zepto · Hightouch · Starcloud · Solugen · Boom · Emergent · Model ML · ARQ · Kapital Bank · HappyRobot · CoLab · David AI · Nabla Bio · Remora · Heart Aerospace · Breadfast · Singularity · OpenCode · Giga

Know their careers link? Add it to [`careers.json`](careers.json) and run `npm run validate-careers`.

</details>
## How it works

1. **Scrape** — Reads URLs from `careers.json` and pulls jobs from Greenhouse, Lever, Ashby, Rippling, Kula, and other ATS boards
2. **Discover** — Reads the additional sources below, plus optional ATS search results
3. **Filter** — Combines jobs by canonical URL, applies preferences, and skips jobs already emailed before AI scoring
4. **Match** — Sends each remaining job + your resume to OpenAI for a fit score (0–5)
5. **Email** — Sends alerts for jobs above `minFitScore` (default 2.5), then records successfully emailed URLs in `sent-jobs.json`


`npm run setup` only copies the templates — it never overwrites files you've
already edited, so it's safe to re-run.

Prefer a no-email dry run first to see what gets scraped:

```bash
npm run scrape   # lists matching jobs, no AI scoring or email
```

## careers.json (single source of truth)

All career page URLs live in one file:

```json
{
  "updatedAt": "2026-06-13T...",
  "pages": [
    { "url": "https://boards.greenhouse.io/postman" },
    { "url": "https://jobs.lever.co/meesho" }
  ]
}
```

After validation, entries include `status`, `jobs`, and `platform`:

```json
{ "url": "https://...", "status": "ok", "jobs": 16, "platform": "greenhouse" }
```

**To add a URL:** append to `pages` in `careers.json`, then run `npm run validate-careers`.

## config.json (local, gitignored)

Personal settings only — no URLs duplicated here:

```json
{
  "minFitScore": 2.5,
  "maxJobsPerPage": 50,
  "engineeringOnly": true,
  "preferences": {
    "enabled": true,
    "roles": ["software", "frontend", "fullstack", "backend"],
    "minYearsExperience": 2,
    "maxYearsExperience": 4,
    "locations": { "india": true, "remote": true }
  }
}
```

## ATS job discovery (Google site: dorks)

Find less-competitive India engineering roles directly on ATS boards (Ashby, Greenhouse, Lever, etc.) instead of LinkedIn.

```bash
# Print ready-to-paste Google queries (no API key needed)
npm run discover-jobs -- --print-queries

# Automated search — add SERPER_API_KEY to .env (https://serper.dev)
npm run discover-jobs

# Search specific sites and add new boards to careers.json
npm run discover-jobs -- --sites ashby,greenhouse,lever --add-boards
```

Queries are built from your `config.json` preferences: software/frontend/full-stack/backend roles, 2–4 YOE, India/remote, plus skills (react, typescript, etc.).

Results save to `discovered-jobs.json` with job URLs and extracted board URLs.

## Additional job sources

These run in both local and GitHub Actions runs, including existing local configs. They use public pages and feeds and require no extra API keys.

| ID | Source | What is collected |
|----|--------|-------------------|
| `yc` | [YC job board](https://www.ycombinator.com/jobs) | Public job listings and descriptions |
| `lenny` | [Lenny's Jobs](https://www.lennysjobs.com/lenny100) | Current openings at public Lenny 100 employers; the live TrueUp feed requires signed browser requests |
| `breakout` | [Breakout List](https://breakoutlist.com/) | Employers' websites → careers pages → current jobs |
| `hn` | [HN Who's Hiring](https://news.ycombinator.com/submitted?id=whoishiring) | Recent official monthly threads' top-level employer posts |
| `founders-ysk` | [Founders You Should Know](https://newsletter.foundersysk.com/) | Public recap/newsletter job links and featured employers |
| `ramp` | [Ramp vendor reports](https://ramp.com/vendors) | Vendor reports → vendor websites → careers pages |
| `a16z-build` | [a16z Build newsletter](https://a16zbuild.substack.com/) | Public job links; currently redirects to a16z Jobs |
| `next-play` | [Next Play](https://nextplayso.substack.com/) | Public newsletter links to jobs and employer boards |
| `cosign` | [Cosign](https://cosign.co/jobs) | The anonymous public subset of current jobs |

Company directories are leads to real openings; their directory entries are never scored as jobs. Newsletter adapters follow public job links and omit paid-only text and email-only opportunities. Source failures are printed in the run log and the remaining sources continue.

```bash
npm run scrape:sources                  # dry run of the nine sources only
npm run scrape -- --skip-sources        # career pages and optional ATS discovery
npm run scrape -- --skip-discover       # skip Google ATS searches
```

To customize coverage, add `additionalSources` to `config.json` (and edit `config.example.json` for CI):

```json
{
  "additionalSources": {
    "enabled": true,
    "sources": ["yc", "lenny", "breakout", "hn", "founders-ysk", "ramp", "a16z-build", "next-play", "cosign"],
    "maxJobsPerSource": 100,
    "maxCompaniesPerSource": 25,
    "maxPagesPerCompany": 3,
    "maxFeedItems": 5,
    "maxAgeDays": 60,
    "hnThreads": 2,
    "hnMaxComments": 300,
    "requestTimeoutMs": 15000
  }
}
```

These are the defaults. Collection is bounded: raise the company, page, or feed caps for broader coverage. `maxJobsPerPage` still limits jobs returned from each discovered employer board. Set `enabled` to `false` or select fewer source IDs to shorten runs. Existing preference filters, scoring, and sent-job history apply to every source.

## npm scripts

| Script | Purpose |
|--------|---------|
| `npm start` | **Full pipeline:** career pages + nine additional sources + optional ATS discovery + GPT match + email |
| `npm run scrape` | Dry run — list jobs without scoring or email |
| `npm run scrape:sources` | Dry run of the nine additional sources only |
| `npm run check-coverage` | List all career URLs and status |
| `npm run validate-careers` | Test each URL; update status in careers.json |
| `npm run generate-careers-md` | Regenerate CAREERS.md |
| `npm run probe-companies -- Twilio Zepto` | Probe ATS platforms and add working boards. Add `--platform rippling` to target one ATS, `--scan-careers` to also scan the company `/careers` page |
| `npm run verify-companies` | Bulk-verify companies from a seed file (`--input <file>`, `--add` to append) |
| `npm run discover-jobs` | Google site: dork search for India engineering roles on ATS boards |
| `npm run discover-jobs -- --add-boards` | Discover jobs and add new board URLs to careers.json |
| `npm run discover-gem` | Discover Gem-hosted boards (`--add` to append) |

## Supported ATS platforms

Greenhouse, Ashby, Lever, Kula, Rippling, Workable, SmartRecruiters, Workday, Zwayam, Darwinbox, TalentRecruit, and generic `/careers` fallbacks.

**Lever:** boards use the public JSON API (`https://api.lever.co/v0/postings/{slug}?mode=json`) — no HTML scraping. You can add either `https://jobs.lever.co/gohighlevel` or the API URL directly to `careers.json`. During ATS discovery, individual Lever search hits are expanded to full board listings via this API.

## GitHub Actions (recommended)

Runs daily at **10:00 AM IST** via [`.github/workflows/daily.yml`](.github/workflows/daily.yml). Career URLs load from tracked `careers.json`; preferences from `config.example.json`.

### 1. Add repository secrets

GitHub → your repo → **Settings → Secrets and variables → Actions → New repository secret**

| Secret | Value |
|--------|-------|
| `RESUME_MD` | Full contents of your `resume.md` |
| `OPENAI_API_KEY` | OpenAI API key |
| `SMTP_HOST` | e.g. `smtp.gmail.com` |
| `SMTP_PORT` | e.g. `587` |
| `SMTP_USER` | Your email |
| `SMTP_PASS` | Gmail App Password (not your login password) |
| `EMAIL_FROM` | Sender address |
| `EMAIL_TO` | Where to receive match emails |

Optional variable (**Settings → Secrets and variables → Actions → Variables**): `OPENAI_MODEL` (default `gpt-4o-mini`).

### 2. Enable Actions

**Settings → Actions → General** → allow actions for the repository.

### 3. Test manually

**Actions → Daily job matches → Run workflow**. Check the run log; you should get an email if matches are found.

Scheduled runs only work on the **default branch** (`master`/`main`) and may be delayed by a few minutes on free tier.

### Local cron (alternative)

If you prefer running on your machine instead of GitHub:

```bash
# 10:00 AM IST daily
30 4 * * * cd /path/to/careers-scraper && /usr/local/bin/node src/index.js >> scraper.log 2>&1
```

## Project structure

```
careers.json          # Single source of truth — all career page URLs
src/
  index.js            # Main pipeline (scrape + sources → discover → match → email)
  config.js           # Loads careers.json + local config + env
  matcher.js          # OpenAI resume-fit scoring
  emailer.js          # SMTP match emails
  check-coverage.js   # List all career URLs and their status
  filters/            # Engineering-role and preference filters
  scraper/            # ATS platform scrapers (greenhouse, lever, ashby, …)
  sources/            # Public boards, newsletters, directories, HN, URL normalization
lib/
  careers.js          # Read/write careers.json
  discover-jobs.js    # ATS dork discovery pipeline
  dork-queries.js     # Build Google site: queries from preferences
  parse-search-hits.js# Normalize search hits → board URLs
  search-providers.js # Serper / Google CSE search
  ats-sites.js        # ATS hosts to search
  lever-api.js        # Lever public JSON API client
  gem-api.js          # Gem board client
scripts/
  validate-careers.js # Test each URL; update status in careers.json
  generate-careers-md.js
  probe-companies.js  # Probe ATS platforms for a company; add boards
  bulk-verify-companies.js
  discover-ats-jobs.js
  discover-gem-boards.js
  ats-patterns.js     # ATS probe helpers (for probe-companies / bulk-verify)
  ci-setup.js         # Writes resume.md from RESUME_MD secret in CI
```
