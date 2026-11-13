# SignalScope Design System

**Version:** 1.1  
**Status:** Draft specification; visual direction accepted, individual screen references pending  
**Product:** SignalScope — website intelligence and technical analysis

## 1. Purpose and authority

This document is the visual source of truth for SignalScope Phase 1. Frontend implementation must follow these tokens and component rules. If a screen mockup conflicts with a value here, this document wins until a deliberate design decision updates it.

The accepted visual direction is a dark analytical workspace: deep navy surfaces, restrained cyan and blue accents, high information density, clear typography, and semantic status colors. Avoid generic gradient-heavy SaaS styling, decorative charts, excessive rounded containers, and unnecessary animation.

## 2. Design principles

- Prioritize readability and useful information density.
- Use hierarchy, alignment, spacing, and surface contrast before decoration.
- Reserve semantic colors for meaningful status and severity.
- Keep interactions predictable and keyboard accessible.
- Desktop and mobile are intentionally composed layouts, not scaled copies.
- Never imply crawl progress or findings that are not backed by real data. Mock data is permitted only in clearly identified frontend development fixtures.

## 3. Color tokens

| Token | HEX | Use |
|---|---|---|
| `background` | `#0B1220` | Application background |
| `surface` | `#111B2E` | Standard cards and panels |
| `elevated` | `#16243A` | Elevated surfaces, selected navigation |
| `border` | `#26364F` | Borders and dividers |
| `primary` | `#22D3EE` | Primary interaction accent |
| `secondary` | `#60A5FA` | Secondary data accent |
| `success` | `#34D399` | Completed / improvement |
| `warning` | `#FBBF24` | Warning / medium severity |
| `danger` | `#F87171` | Error / regression |
| `info` | `#A78BFA` | Informational state |
| `text-primary` | `#F1F5F9` | Primary text |
| `text-secondary` | `#A3B2C7` | Supporting text |
| `text-muted` | `#718198` | Muted labels and metadata |

Use sufficient contrast. Do not use semantic colors as decoration.

## 4. Typography

**Preferred family:** Inter. Use a reliable local/system fallback. Do not make runtime font loading dependent on a third-party network request in production without an explicit decision.

| Role | Size / line-height | Weight |
|---|---:|---:|
| Page title | 28 / 36px | 700 |
| Section heading | 20 / 28px | 600 |
| Card heading | 16 / 24px | 600 |
| Body | 14 / 22px | 400 |
| Supporting text | 13 / 20px | 400 |
| Table text | 13 / 20px | 400 |
| Caption | 12 / 16px | 500 |
| Large metric | 32 / 40px | 700 |

Use tabular numerals for metrics, counts, percentages, and timestamps. Use monospace for URLs, technical identifiers, HTTP status codes, and code-like values.

## 5. Spacing scale

Base unit: 4px.

| Token | Value |
|---|---:|
| `space-1` | 4px |
| `space-2` | 8px |
| `space-3` | 12px |
| `space-4` | 16px |
| `space-5` | 20px |
| `space-6` | 24px |
| `space-8` | 32px |
| `space-12` | 48px |
| `space-16` | 64px |

## 6. Radius and elevation

| Element | Radius |
|---|---:|
| Small badge | 6px |
| Input / button | 8px |
| Standard card | 12px |
| Large panel / modal | 16px |
| Pill | 9999px |

Shadows:
- Small: `0 1px 2px rgba(0,0,0,.20)`
- Medium: `0 4px 12px rgba(0,0,0,.24)`
- Large: `0 12px 32px rgba(0,0,0,.32)`

Prefer borders and surface contrast over prominent shadows.

## 7. Responsive breakpoints

| Name | Width | Layout |
|---|---:|---|
| Mobile | 0–639px | Single-column, mobile navigation |
| Large mobile | 640–767px | Single-column, wider controls |
| Tablet | 768–1023px | Collapsible navigation, reduced columns |
| Desktop | 1024–1439px | Standard workspace |
| Wide desktop | 1440px+ | Expanded workspace, max content width 1600px |

## 8. Global layout measurements

| Element | Specification |
|---|---:|
| Desktop sidebar | 240px |
| Collapsed sidebar | 72px |
| Desktop top bar | 64px |
| Mobile top bar | 56px |
| Desktop page padding | 32px |
| Tablet page padding | 24px |
| Mobile page padding | 16px |
| Main content max width | 1600px |
| Standard content gap | 24px |
| Section vertical gap | 32px desktop; 20px mobile |
| Card gap | 16px desktop; 12px mobile |

At a 1440px viewport with a 240px sidebar and 32px content padding, the main content's usable width is 1136px.

## 9. Component specifications

### Buttons
- Heights: small 32px, default 40px, large 48px.
- Horizontal padding: 12px / 16px / 20px respectively.
- Default font size: 14px.
- Radius: 8px.
- Icon sizes: 14px / 16px / 18px.
- Gap between adjacent buttons: 8px.
- Variants: primary cyan with dark text; secondary bordered; ghost; destructive red.
- Include hover, focus-visible, active, disabled, and loading states.

### Inputs
- Standard height: 44px; primary website URL input: 48px.
- Full width within parent; 12px horizontal padding.
- Font size: 14px; border: 1px; radius: 8px.
- Label-to-input gap: 8px; error-message gap: 6px.
- States: default, hover, focus-visible, invalid, disabled, and valid where meaningful.

### Cards
- Standard padding: 20px; compact: 16px; large panel: 24px.
- Border: 1px solid `border`; radius: 12px.
- Internal element gap: 12px.
- Card-to-card gap: 16px.

### Metric cards
- Minimum height: 112px; padding: 20px.
- Label: 12px; metric: 32px; supporting text: 12px.
- Internal spacing: 8px.
- Desktop grid: four columns; tablet/mobile: two columns where content permits.

### Tables
- Header height: 40px; data row height: 52px.
- Cell horizontal padding: 16px; text: 13px; header: 12px.
- Border: 1px; outer radius: 12px.
- Sort state must be visible. Row hover must be subtle.
- On narrow mobile screens, use purpose-built expandable cards rather than squeezing all columns.

### Badges
- Height: 24px; horizontal padding: 8px; font: 11px/600; radius: 6px.
- Status and severity must be communicated with text/icon as well as color.

### Progress
- Linear bar height: 8px.
- Circular indicator: 144px diameter with 10px stroke when used as a primary focal element.
- Activity row: 40–44px.
- Only show a percentage when a meaningful total/denominator exists. Otherwise show indeterminate progress.

### Modal
- Surface: `elevated`; radius: 16px; large shadow.
- Clear title, description, and explicit actions.
- Escape closes non-destructive dialogs. Destructive confirmation requires an explicit action.
- On mobile, use a bottom sheet or full-screen dialog according to content.

## 10. Screen layout rules

### Overview
- Four metric cards on desktop.
- Lower content uses a 2:1 primary-to-secondary column ratio.
- Recent scans table spans its panel width.
- Mobile: metrics in two columns; recent scans become cards; activity can collapse.

### New Scan
- Form max width: 720px.
- URL input: 48px.
- Configuration card padding: 24px.
- Option rows: minimum 52px.
- Mobile: stacked form and full-width primary action.

### Live Progress
- Progress panel minimum height: 280px.
- Four metrics across desktop; two columns on mobile.
- Activity list spans full width.
- Connection state is separate from crawl state. A disconnected live connection does not mean the crawl failed.

### Completed Results
- Four metrics across desktop.
- Findings/category panels may use a 60:40 split when content supports it.
- Pages table spans full width.
- Mobile: summary first, horizontally scrollable filters, expandable page cards.

### Page Inspection
- Desktop detail layout: approximately 60:40 main/secondary columns.
- Metadata rows: minimum 40px.
- Mobile: stacked label/value pairs and scrollable tabs.

### Scan Comparison
- Two equal-width scan selectors.
- Four metric cards on desktop.
- Changes grouped into added, resolved, unchanged, and other supported differences.
- Mobile: stacked selectors and expandable change groups.

## 11. Accessibility and interaction

- Minimum interactive target: 44×44px on touch layouts.
- Visible keyboard focus ring using the primary accent.
- Never rely on color alone for status or severity.
- Provide labels for inputs and accessible names for icon-only buttons.
- Respect reduced-motion preferences.
- Loading, empty, success, error, disabled, active, hover, and focus states must be designed.
- Preserve filters during live updates where practical.

## 12. Change control

Any intentional change to a token, shared component, or screen layout must be documented with:
1. What changed.
2. Why it changed.
3. Which screens/components are affected.
4. Whether the frontend specification and architecture documents need updating.
