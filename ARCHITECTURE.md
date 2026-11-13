# SignalScope Architecture

**Version:** 1.0  
**Status:** Initial architecture proposal; backend choices require explicit approval

## 1. Product summary

SignalScope is a website intelligence application. A user submits a website, a crawler discovers and fetches eligible pages, analysis extracts technical information and findings, results are persisted, and the UI presents scan progress, results, page inspection, and historical comparisons.

## 2. Phase 1 capabilities

- Submit a website URL.
- Crawl eligible internal pages within configured limits.
- Discover internal links.
- Record HTTP response status and redirects.
- Extract page title, meta description, canonical URL, headings, and link information where available.
- Detect broken links and selected redirect/metadata issues.
- Persist scan, page, and finding records.
- Display scan progress and completed results.
- Inspect individual pages.
- Compare historical scans.

Lighthouse, Core Web Vitals, AI recommendations, scheduled monitoring, and broad multi-site monitoring are out of initial scope unless explicitly added.

## 3. Proposed logical architecture

```text
Browser
  |
  v
Next.js application
  |-- UI routes and components
  |-- server-side application layer / API boundary
  |
  v
Scan orchestration
  |-- validate and normalize target URL
  |-- create scan record
  |-- enqueue crawl work
  |
  v
Background crawl worker
  |-- fetch page
  |-- parse HTML
  |-- discover eligible internal links
  |-- analyze response and metadata
  |-- persist page and findings
  |-- emit progress events
  |
  v
PostgreSQL
  |-- websites
  |-- scans
  |-- crawled pages
  |-- findings
  |-- crawl activity/events
```

The frontend should not perform crawling in the browser. Crawling belongs in a trusted server-side worker.

## 4. Technology direction

| Area | Proposed technology | Status |
|---|---|---|
| Web application | Next.js App Router | Selected |
| UI | React | Selected |
| Language | TypeScript strict mode | Selected |
| Styling | Tailwind CSS v4 | Selected |
| Runtime | Node.js | Selected |
| Database | PostgreSQL | Proposed |
| ORM | Prisma or another typed data layer | Not yet selected |
| Background jobs | Queue/worker approach | Not yet selected |
| Live progress | SSE or polling initially | Not yet selected |
| Validation | Zod or equivalent | Proposed |
| Version control | Git | Selected |

Do not install backend dependencies until the relevant architecture decision and implementation milestone.

## 5. Core domain concepts

### Website
A normalized site origin/domain that scans belong to.

### Scan
A single crawl execution with status, configuration, timestamps, counters, and outcome.

### Crawled page
A URL discovered and processed as part of a scan, including response and extracted metadata.

### Finding
A technical issue or observation associated with a crawled page and scan.

### Crawl activity event
A timestamped event describing discovery, queueing, processing, completion, failure, or other meaningful progress.

These are domain concepts, not a finalized relational schema.

## 6. Scan lifecycle

Proposed lifecycle:

`queued -> running -> completed`

Failure and cancellation paths:
- `queued -> cancelled`
- `running -> failed`
- `running -> cancelled`

A live connection failure is not equivalent to scan failure. The scan's persisted status is authoritative.

Progress percentage is only meaningful when a denominator is available. Otherwise, show counts and an indeterminate progress state.

## 7. API boundary

The frontend and backend must agree on typed request/response contracts before integration. Candidate operations:

- Create a scan.
- List scans.
- Retrieve scan status and summary.
- Retrieve findings.
- List pages for a scan.
- Retrieve page inspection data.
- Retrieve activity/progress updates.
- Compare two scans.

Endpoint paths, authentication, pagination, filtering, and live-update transport remain to be designed. Do not fabricate endpoints in the frontend.

## 8. Crawler safety requirements

A public website crawler must be constrained and defensive.

- Allow only supported HTTP/HTTPS schemes.
- Reject localhost, private, loopback, link-local, reserved, and otherwise non-public IP destinations.
- Revalidate resolved DNS addresses at connection time and defend against DNS rebinding.
- Revalidate every redirect destination; do not follow redirects into prohibited networks.
- Restrict crawling to the submitted origin by default.
- Enforce maximum pages, depth, response size, request timeout, total scan duration, and concurrency.
- Use a clear user-agent and respect robots.txt policy.
- Avoid submitting forms, authenticating, or triggering state-changing actions.
- Handle malformed HTML, network failures, rate limits, and oversized responses safely.
- Apply per-host throttling and identify the crawler.
- Do not expose internal error details or secrets to the client.

These controls are mandatory before public deployment.

## 9. Data integrity and comparison

- Store scan-specific page observations as historical snapshots.
- Do not overwrite prior scan observations when a new scan runs.
- Give findings stable enough identifiers/rules to compare across scans.
- Distinguish missing data from zero, empty, or resolved values.
- Compare only compatible scans for the same website and explain unsupported comparisons.

## 10. Observability and testing

- Structured logs with scan identifiers.
- Explicit scan and page failure reasons.
- Tests for URL validation, redirect safety, crawl boundaries, parsing, and finding rules.
- Integration tests for scan creation and result persistence.
- UI tests for status rendering, filters, forms, and error/empty states.
- Production checks for lint, type checking, tests, and build.
- Never log credentials, tokens, or sensitive request data.

## 11. Deployment and operations

Deployment topology, hosting provider, database hosting, queue infrastructure, secrets management, backups, and retention policy must be decided before production launch. Keep local development straightforward but do not assume a single web process can safely perform long-running crawls in production.

## 12. Decision log

| Decision | Current position |
|---|---|
| Next.js App Router | Selected |
| React + TypeScript | Selected |
| Tailwind CSS v4 | Selected |
| PostgreSQL | Proposed |
| ORM | Open |
| Worker/queue technology | Open |
| Live progress transport | Open |
| Authentication | Scope decision pending |
| Hosting/deployment | Open |

Update this log when decisions are made. Do not treat proposed technologies as final approvals.
