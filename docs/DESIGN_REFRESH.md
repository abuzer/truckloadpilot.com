# Design refresh — December 10, 2026

The user requested a more conventional trucking-business presentation after reviewing IBN Trucking, a different color scheme and real truck images. This revision supersedes the original green/yellow sign-panel treatment in sections 1–5 of DESIGN_GUIDELINES.md. The original references remain historical layout inputs; content, accessibility, dynamic settings and SSR requirements continue to apply.

- Palette: navy brand `#174C74`, dark navy `#102C44`, ink `#172B3A`, white `#FFFFFF`, pale gray `#F3F6F8`, amber accent `#E8A24A`. Legacy Tailwind token names remain aliases for compatibility.
- Typography: self-hosted Overpass and Overpass Mono. Reduce display weight and size, with clear section hierarchy and readable body copy.
- Layout: conventional white navigation, photo-led home hero, clear enquiry form, understated equipment lists and editorial sections. Avoid oversized decorative sign borders, repeated pill-shaped cards and fabricated performance counters.
- Imagery: two licensed, real U.S. highway truck photographs with responsive WebP variants. Photo subjects, sources and licensing are documented in PHOTO_CREDITS.md. Equipment-specific imagery is used only where it matches the subject.
- Content: lead with the dispatch service, equipment fit, fee basis and carrier approval. AI remains a supporting tool, rather than the dominant headline. Do not invent office locations, testimonials, earnings, fleet size or operating history.
- Accessibility: retain visible labels, touch targets, focus states, reduced-motion handling, visible FAQs and actual tables. Keep useful copy in server-rendered HTML. Amber buttons use dark text; navy buttons use white text.

IBN was reviewed for general layout and navigation cues. Its wording, identity, photos and claimed business results are not our content or assets.
