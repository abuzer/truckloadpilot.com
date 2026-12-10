# TruckLoad Pilot — Design Guidelines

Visual system: **"Interstate"** — inspired by U.S. highway signage. Bold, legible, trustworthy, built for drivers reading on a phone in a truck cab.

Reference designs (open in a browser):
- `TruckLoad Pilot Home v4.dc.html` — homepage (source of truth)
- `Service Page - Reefer Dispatch.dc.html` — service template (dry van, flatbed, etc.)
- `City Page - Dallas TX.dc.html` — market/city template
- `Blog Article.dc.html` — guide/article template
- `Contact Page.dc.html` — contact & lead capture
- `SiteHeader.dc.html`, `SiteFooter.dc.html` — shared layout

---

## 1. Color tokens

| Token | Hex | Use |
|---|---|---|
| `--ink` | `#10201A` | Primary text, dark sections, borders on cards/buttons |
| `--sign-green` | `#0B6B3A` | Brand, hero panels, links, "our" column in tables |
| `--sign-green-dark` | `#084D2A` | Link hover |
| `--sign-yellow` | `#F2C200` | Primary CTA, highlights, badges |
| `--sign-yellow-hover` | `#FFD633` | CTA hover |
| `--paper` | `#F6F5F0` | Page background |
| `--paper-2` | `#EDEBE3` | Alternate section background |
| `--white` | `#FFFFFF` | Cards, forms |
| `--green-tint` | `#EEF6F1` | Highlighted table cells, load chips |
| `--muted` | `#4A5650` | Body copy secondary |
| `--muted-2` | `#5A665F` | Captions, meta |
| `--on-dark-muted` | `#B9C4BE` | Secondary text on ink |
| `--on-green-muted` | `#E2EFE7` | Secondary text on green |
| `--line` | `#DAD8CE` | Hairlines |
| `--line-2` | `#C8C6BB` | List dividers |
| `--input-dark` | `#1B2C25` / border `#3A4B44` | Inputs on dark backgrounds |

Rules:
- Yellow is for **actions only** (CTAs, step markers, key highlights). Never for body text on paper.
- Max one green hero panel and one yellow CTA panel per page.
- Text on green/ink is full-opacity white or the muted tokens above — never transparent.

## 2. Typography

- **Overpass** (Google Fonts, 400/600/700/800/900) — everything. Derived from Highway Gothic.
- **Overpass Mono** (400/600) — numbers: rates, miles, fees, step numbers.

| Role | Size | Weight | Notes |
|---|---|---|---|
| H1 | clamp(40px, 5.6vw, 76px) | 900 | line-height .98, letter-spacing -.02em, `text-wrap: balance` |
| H2 | clamp(30px, 3.6vw, 48px) | 900 | letter-spacing -.02em |
| H3 | 19–22px | 800 | |
| Lead | 19px | 400 | line-height 1.55 |
| Body | 16–18px | 400 | line-height 1.55–1.7, `text-wrap: pretty` |
| Eyebrow/badge | 13px | 800 | uppercase, letter-spacing .06–.08em |
| Meta | 13–14px | 400–600 | `--muted-2` |

## 3. Layout

- Container: `max-width: 1240px; padding: 0 24px`.
- Section rhythm: `96px` vertical (72–88px on secondary pages).
- Two-column sections: `grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr)); gap: 48px` — collapses to one column on mobile automatically.
- Card grids: `minmax(min(100%, 280px), 1fr)`, gap 16px.
- Alternate backgrounds: paper → ink → paper → paper-2. Never two ink sections in a row.

## 4. Signature elements

- **Sign panel** (hero): green bg, `border: 4px solid #fff; outline: 4px solid #0B6B3A; border-radius: 18px`. The double border mimics a highway sign.
- **Badge**: yellow bg, ink text, 4px radius, uppercase 13px/800. E.g. "Truck dispatch service · AI-assisted".
- **Logo mark**: "TLP" in a mini sign (green, white 2px border + green outline, 6px radius).
- **Step markers**: small green sign tiles ("STEP 1") on a dashed yellow road line.
- **Hard-edged cards**: white bg, `2px solid #10201A`, radius 12px. No soft drop shadows except on floating forms.

## 5. Components

- **Primary button**: yellow bg, 2px ink border, pill radius (999px), 800–900 weight, 14–16px padding.
- **Secondary button**: ink bg + paper text, or white bg + 2px ink border; pill.
- **On-green outline button**: 2px white border, white text; hover inverts.
- **Chips** (trailer type, contact preference): 1.5px ink border, pill; selected = ink bg / white text. Use `aria-pressed`.
- **Inputs**: 2px ink border, 8px radius, 12–14px padding, 16px text (prevents iOS zoom). Labels above, 14px/700.
- **Tables**: wrapped in scroll container with 2px ink border, 12px radius; our column highlighted green.
- **FAQ**: always visible (no accordions) — H3 question + paragraph answer.
- **Sticky contact bar** (mobile + desktop): ink bar, 3px yellow top border, Call / Text / WhatsApp.

## 6. Voice & copy

- Talk like a dispatcher, not a startup. Short sentences. "We find the load. You drive."
- Lead with the driver's problem (empty truck, deadhead, low rates), then the fix.
- AI is the **assistant**, people are the **dispatchers**: "AI searches faster; a real dispatcher books every load."
- Always state: flat % commission, no contract, no forced dispatch, you approve every load, 24/7.
- Never invent stats, testimonials or rates. Sample data is labeled "Example".

## 7. SEO / GEO page rules (every page)

1. One H1 containing the primary keyword (e.g. "Reefer dispatch service for owner-operators").
2. **Answer-first paragraph** right after the H1: a one-sentence definition that starts with "TruckLoad Pilot is…" or "[Term] is…". This is what AI assistants quote.
3. Unique `<title>` (≤ 60 chars) and meta description (≤ 155 chars), canonical URL.
4. JSON-LD: Organization/ProfessionalService site-wide; Service + BreadcrumbList on service/city pages; FAQPage where FAQs appear; Article + HowTo on guides.
5. Visible FAQ block (4–6 Qs) phrased the way drivers search.
6. Breadcrumbs on every page except home.
7. Internal links: each page links to ≥3 sibling pages (other services, nearby markets, related guides).
8. Phone number, hours and contact methods in visible text on every page (NAP consistency).
9. Tables for comparisons and numbers — they are easily extracted by AI.
10. Author name, role and "Updated" date on all guides (E-E-A-T).

## 8. Page templates & URL map

| Template | URL pattern | Example |
|---|---|---|
| Home | `/` | — |
| Service | `/{equipment}-dispatch` | `/reefer-dispatch`, `/flatbed-dispatch` |
| Market (city) | `/loads/{city}-{state}` | `/loads/dallas-tx` |
| Lane | `/lanes/{from}-to-{to}` | `/lanes/dallas-tx-to-atlanta-ga` |
| Guide | `/blog/{slug}` | `/blog/minimum-rate-per-mile` |
| Pricing | `/pricing` | — |
| About | `/about` | — |
| Contact | `/contact` | — |

City and lane pages must contain unique, specific content (local freight types, highways, nearby markets, local FAQ) — not just a swapped city name.

## 9. Accessibility

- Text contrast ≥ 4.5:1 (all token pairs above pass).
- Tap targets ≥ 44px.
- Every input has a visible label; forms show a clear success state.
- Respect `prefers-reduced-motion` for any animation.
