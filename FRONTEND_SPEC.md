# SignalScope Frontend Specification

**Version:** 1.0  
**Status:** Implementation brief pending individual screen-reference approval  
**Framework:** Next.js App Router, React, TypeScript, Tailwind CSS v4

## 1. Purpose

This document defines the Phase 1 frontend scope, screen behavior, reusable component boundaries, UI data contracts, and integration expectations. It is paired with `DESIGN_SYSTEM.md`, which owns visual tokens and measurements.

## 2. Frontend scope

Build a responsive, interactive frontend for:
1. Main workspace / overview.
2. New website scan submission.
3. Live crawl progress.
4. Completed scan results.
5. Individual page inspection.
6. Scan comparison.

The frontend may use clearly isolated mock fixtures during development. It must not present mock data as live scan results, invent backend endpoints, or implement crawler/database behavior.

## 3. Proposed routes

| Route | Screen |
|---|---|
| `/` | Overview |
| `/scans/new` | New scan |
| `/scans/[scanId]` | Scan detail; renders progress or results based on status |
| `/scans/[scanId]/pages/[pageId]` | Individual page inspection |
| `/compare` | Scan comparison |

Route decisions can be adjusted before implementation if the product requirements warrant it. Avoid duplicate screens/routes for the same concept.

## 4. Shared application shell

The application shell contains:
- Desktop sidebar navigation.
- Mobile navigation.
- Top bar.
- Main content container.
- Page header and breadcrumbs where relevant.

The shell must be responsive and shared across routes. Screen-specific business logic must not be placed in the shell.

## 5. Screen requirements

### Overview
Show summary metrics, recent scans, and recent activity. Selecting a completed scan navigates to its results; selecting a running scan navigates to its progress view. Provide a meaningful first-use empty state with a Start Scan action.

### New Scan
Collect a required website URL and only configuration options supported by the Phase 1 product requirements. Validate URL format client-side for usability, but treat backend validation as authoritative. Show submitting, validation-error, and submission-error states. On successful creation, navigate to the created scan's progress route.

### Live Progress
Display scan identity, discovered/processed/failed counts, meaningful progress if a denominator exists, activity events, and connection status. Do not simulate progress. Define a replaceable data adapter so real polling or server-sent events can be integrated later. Connection loss must be visually distinct from crawl failure.

### Completed Results
Show scan metadata, summary metrics, severity/category breakdowns, findings, and crawled pages. Support filtering and sorting. Empty findings must be distinguishable from results that have not loaded.

### Page Inspection
Show URL, response status, metadata, findings, and captured links/content details where available. Missing fields must be labeled as unavailable/not captured, not silently represented as zero or empty success values.

### Scan Comparison
Allow selection of two eligible scans for the same website. Display only differences supported by stored scan snapshots. Distinguish newly introduced findings, resolved findings, unchanged findings, and page/metadata changes when available. Handle incompatible scans and missing historical data explicitly.

## 6. UI data contracts (provisional)

These are frontend-facing TypeScript contracts, not database schemas. Keep them in a dedicated types area and revise them deliberately when the backend API contract is designed.

```ts
export type ScanStatus =
  | "queued"
  | "running"
  | "completed"
  | "failed"
  | "cancelled";

export type Severity =
  | "critical"
  | "high"
  | "medium"
  | "low"
  | "info";

export interface ScanSummary {
  id: string;
  websiteUrl: string;
  status: ScanStatus;
  pagesDiscovered: number;
  pagesProcessed: number;
  pagesFailed: number;
  issuesFound: number;
  createdAt: string;
  completedAt?: string | null;
}

export interface Finding {
  id: string;
  pageId: string;
  title: string;
  description: string;
  category: string;
  severity: Severity;
  affectedUrl: string;
}

export interface CrawledPage {
  id: string;
  scanId: string;
  url: string;
  statusCode: number | null;
  title: string | null;
  issueCount: number;
  scannedAt: string | null;
}

export interface CrawlActivityEvent {
  id: string;
  scanId: string;
  pageUrl?: string;
  eventType: string;
  message: string;
  occurredAt: string;
}

export interface PageInspectionData {
  page: CrawledPage;
  metaDescription: string | null;
  canonicalUrl: string | null;
  headings: string[];
  findings: Finding[];
  outgoingInternalLinks: string[];
  incomingInternalLinks?: string[];
}

export interface ScanComparison {
  olderScanId: string;
  newerScanId: string;
  addedFindings: Finding[];
  resolvedFindings: Finding[];
  unchangedFindings: Finding[];
  addedPages: CrawledPage[];
  removedPages: CrawledPage[];
}
```

These contracts are intentionally modest. Do not add fields just because a UI mockup has room for them. Every field must be supported by a requirement and eventually by the API.

## 7. Reusable component boundaries

### Layout
- `AppShell`
- `Sidebar`
- `MobileNavigation`
- `TopBar`
- `PageHeader`
- `Breadcrumbs`

### UI primitives
- `Button`
- `Input`
- `Select`
- `Badge`
- `Card`
- `Modal`
- `Tabs`
- `Skeleton`
- `EmptyState`
- `ErrorState`
- `Tooltip` (only if needed)

### Scan and findings
- `MetricCard`
- `ScanStatusBadge`
- `SeverityBadge`
- `ScanTable`
- `ScanCard`
- `ScanForm`
- `ScanOptions`
- `CrawlProgress`
- `CrawlActivity`
- `FindingsList`
- `FindingsFilters`
- `PagesTable`
- `PageCard`
- `PageMetadata`
- `ScanSelector`
- `ComparisonSummary`

Components should have typed props, predictable state behavior, and no hidden coupling to mock data. Avoid premature abstraction: extract shared components when there is a real reuse case.

## 8. Mock data policy

- Keep fixtures separate from production UI components.
- Label mock/demo data clearly in development.
- Use deterministic fixtures for repeatable visual testing.
- Never use timers to pretend a real crawler is running.
- Provide adapters/interfaces so mock data can later be replaced by API data without rewriting presentation components.
- Do not hardcode mock arrays inside page components.

## 9. Frontend quality requirements

- Responsive behavior at the breakpoints in `DESIGN_SYSTEM.md`.
- Keyboard accessibility and visible focus states.
- Explicit loading, empty, success, error, disabled, active, hover, and focus states as applicable.
- TypeScript strict mode remains enabled.
- Avoid `any`; justify exceptional use.
- No secrets in client-side code.
- No direct database access from client components.
- Keep server/client component boundaries intentional.
- Use semantic HTML and accessible labels.
- Add component and route tests for important behavior.
- Run lint, type checking, and production build before declaring frontend complete.

## 10. Backend integration boundary

Frontend must depend on typed service functions or a small data-access layer, not call `fetch` ad hoc from many unrelated components. The API base URL and runtime configuration must be handled centrally. Do not invent endpoint paths; document proposed operations and agree on API contracts before integration.

Expected operations to design with the backend owner:
- Create scan.
- List scans.
- Get scan detail/status.
- Get scan findings.
- List crawled pages.
- Get page inspection.
- Get crawl activity / progress stream.
- Compare scans.

The transport mechanism (polling, SSE, or another approach) is an architecture decision, not a visual component decision.

## 11. Definition of frontend done

- All six screens implemented against approved references.
- Desktop and mobile layouts reviewed.
- All relevant interaction states implemented.
- Shared components used consistently.
- Mock fixtures isolated and replaceable.
- No fake live progress.
- Accessibility and responsive checks completed.
- Lint, typecheck, tests, and production build pass.
- Integration assumptions documented.
