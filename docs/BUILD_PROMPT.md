# Build prompt — TruckLoad Pilot (paste into Claude Code / your AI coding tool)

---

You are building **truckloadpilot.com**, the website and future platform for TruckLoad Pilot, an AI-assisted truck dispatch company. We find, negotiate and book loads for owner-operators and small fleets and earn a flat commission per booked load. AI helps our dispatchers search loads faster and plan HOS-compliant weekly schedules.

**Phase 1 goal:** a fast, SEO- and GEO-optimised marketing site that generates leads (calls, texts, WhatsApp, forms). **Phase 2:** driver portal and dispatcher dashboards in the same codebase.

## Stack

- **Laravel 12** (PHP 8.3), MySQL or Postgres
- **Inertia.js v2 + React 19 + TypeScript**, **Inertia SSR enabled** (`php artisan inertia:start-ssr`, run under Supervisor/Forge). SSR is mandatory: every public page must return full HTML without JavaScript.
- **Tailwind CSS v4** — define the tokens from `DESIGN_GUIDELINES.md` in `@theme` (colors, fonts). No other UI kit.
- Fonts: Overpass + Overpass Mono, self-hosted (woff2) with `font-display: swap`.
- Auth (phase 2): Laravel Breeze/Fortify with roles `admin`, `dispatcher`, `driver`.
- Filament (optional) for the internal admin to manage pages, cities, lanes, FAQs and leads.

## Design source

The `/design` folder contains HTML reference designs. Recreate them **pixel-faithfully** as React components:
- `TruckLoad Pilot Home v4.dc.html` → `resources/js/Pages/Home.tsx`
- `Service Page - Reefer Dispatch.dc.html` → `Pages/Service/Show.tsx`
- `City Page - Dallas TX.dc.html` → `Pages/Market/Show.tsx`
- `Blog Article.dc.html` → `Pages/Blog/Show.tsx`
- `Contact Page.dc.html` → `Pages/Contact.tsx`
- `SiteHeader` / `SiteFooter` → `Layouts/PublicLayout.tsx` (top contact bar, sticky nav, footer, sticky Call/Text/WhatsApp bar)

Follow `DESIGN_GUIDELINES.md` for tokens, type scale, components and voice. Build reusable components: `SignPanel`, `Badge`, `Button` (primary/secondary/onGreen), `Chip`, `ComparisonTable`, `FaqList`, `StepRoad`, `WeekPlan`, `FeeCalculator`, `ContactCards`, `LeadForm`, `Breadcrumbs`.

## Content model (database-driven, editable in admin)

- `services` (slug, equipment, title, h1, answer_sentence, meta_title, meta_description, body blocks, faqs)
- `markets` (slug `dallas-tx`, city, state, highways, intro, freight_types, local_faqs, nearby_market_ids)
- `lanes` (from_market_id, to_market_id, miles, highways, intro)
- `posts` (slug, title, excerpt, body (MDX or blocks), author_id, published_at, updated_at, faqs, howto_steps)
- `faqs` (polymorphic, question, answer, sort)
- `leads` (name, phone, email, mc_number, home_base, empty_city, equipment, trucks, contact_pref, source_page, utm_*, status)
- `settings` (phone, whatsapp, email, commission_rate, hours)

Commission rate, phone, WhatsApp and email come from `settings` — never hard-coded.

## SEO / GEO requirements

1. SSR every public route; verify with `curl` that content and JSON-LD are in the raw HTML.
2. Per-page `<Head>`: title, meta description, canonical, Open Graph, Twitter card.
3. JSON-LD generated server-side (spatie/schema-org): `ProfessionalService` (site-wide, with telephone, email, openingHours, areaServed), `Service` + `BreadcrumbList` on service/market/lane pages, `FAQPage` wherever FAQs render, `Article` + `HowTo` on guides.
4. `sitemap.xml` auto-generated (spatie/laravel-sitemap) including all services, markets, lanes and posts with `lastmod`.
5. `robots.txt` allowing Googlebot, Bingbot, **GPTBot, ClaudeBot, PerplexityBot, Google-Extended, OAI-SearchBot**.
6. `/llms.txt` — plain-text summary: who we are, services, pricing model, coverage, contact, key page links.
7. Answer-first sentence after every H1; FAQs always visible (no accordions); comparison data in real `<table>`s.
8. Clean URLs per the URL map in the guidelines; trailing-slash consistency; 301s for changes.
9. Core Web Vitals: LCP < 2.0s, CLS < 0.05, minimal JS on public pages (lazy-load interactive widgets like the fee calculator and week plan), responsive WebP/AVIF images with width/height.
10. Breadcrumbs on all non-home pages; ≥3 internal links per page.
11. Google Search Console + Bing Webmaster verification meta via settings.

## Lead capture

- Hero "Send me loads" form (empty city, equipment, mobile), callback form (name, phone, MC, trucks), contact page form.
- Store in `leads`, record `source_page` + UTM params, send instant notification (email + Slack/SMS webhook) to dispatch.
- Rate-limit + honeypot (no CAPTCHA friction). Success state shows "Call now" button.
- Track `tel:`, `sms:`, WhatsApp and form submits as GA4/Plausible events.

## Phase 2 (structure now, build later)

- `/app` (authenticated, Inertia, no SSR needed): driver portal — profile, documents (MC, W-9, COI upload), preferences (lanes, min RPM, home time), booked loads, invoices/commission statements.
- `/dispatch` dashboard: lead pipeline, carriers, load board integrations (DAT/Truckstop API), AI load ranking, weekly schedule builder, rate-con generation, commission tracking.
- Keep `PublicLayout` and `AppLayout` separate; share design tokens.

## Deliverables for this first session

1. Fresh Laravel + Inertia React TS + SSR + Tailwind v4 project with tokens configured.
2. `PublicLayout` and all five page templates matching the designs.
3. Migrations, models, seeders (1 service: reefer, 1 market: Dallas, 1 post, settings).
4. Lead forms wired end-to-end with notifications.
5. Sitemap, robots.txt, llms.txt, JSON-LD.
6. README with local setup, SSR run command and deploy notes.

Ask before introducing any dependency not listed here.
