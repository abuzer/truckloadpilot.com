# TruckLoad Pilot: SEO research and publishing plan

Research date: December 10, 2026. This is a qualitative search-intent, competitor and technical review. No Search Console, GA4, paid keyword database or conversion history was available. Priorities below are hypotheses to validate with qualified leads and search impressions, not measured search volumes or ranking promises.

## Recommendation

Use a small, reviewed set of database-driven pages. Start with distinct equipment services, pricing, carrier needs and freight markets. Do not create every combination of city, trailer, state and lane. A template helps maintain the site; original, useful page data earns the right to publish another URL.

Google describes doorway abuse and scaled content abuse in terms of low-value pages created to manipulate search visibility. It does not make a page useful merely because the city name or wording changes. Keep a browseable hierarchy and make each page answer a distinct operational question. [Google spam policies](https://developers.google.com/search/docs/essentials/spam-policies).

Google's current AI-search guidance says there is no special AI markup requirement and that Google Search does not use llms.txt for visibility or ranking. We maintain the file for systems that may use it; it is not a substitute for useful HTML, crawlable links and indexing. [Google AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide).

## Search-intent groups and decisions

| Intent | Driver's actual question | Pages | Priority / reason |
|---|---|---|---|
| Equipment service | Does this dispatcher understand my trailer and loading requirements? | Dry van, reefer, flatbed, power only, box truck, hotshot | First: specific commercial intent and already offered on the site |
| Price and comparison | How is the fee calculated, and what does it cover? | `/pricing` | First: removes ambiguity before a call; shows sample fee arithmetic |
| Independent carrier | Can I retain control of bookings and home time? | `/owner-operator-dispatch` | First: core customer, clear responsibilities and setup inputs |
| Several trucks | How do approvals and availability work across my fleet? | `/small-fleet-dispatch` | First: a different coordination problem, not a synonym page |
| New carrier | Will brokers accept my new authority? | `/new-authority-dispatch` | First: answer qualification questions without promising acceptance |
| Location and reload | What should I check before taking a pickup here? | Dallas plus Houston, Atlanta, Chicago, Los Angeles | Selective: publish specific facility/area considerations, sources and local FAQs |
| Navigation | Where do I compare services, markets or guides? | `/dispatch-services`, `/loads`, `/blog` | First: a crawlable hierarchy replaces misleading contact-page destinations |
| Lane-specific | Is this lane viable at my actual costs and available hours? | Existing lane model, deferred new records | Later: needs useful route, schedule, equipment and first-party operating evidence |
| Educational | How do I set a rate floor? | Existing minimum-rate-per-mile guide | Maintain and improve from real carrier questions |

This release adds 16 URLs to the original five: five equipment services, four commercial landing pages, four market pages and three indexes. Reefer, Dallas, the original guide, contact and home remain available at their established URLs.

## Competitor observations

Searches reviewed included truck dispatch services, owner-operator dispatch, equipment dispatch, pricing, power only, box truck, hotshot and new-authority queries. The result sample is not a comprehensive market study and varies with location and time.

- [Freightology](https://freightology.org/truck-dispatch/) makes the carrier relationship and fee basis prominent. Takeaway: explain who approves the load and who receives payment before adding broad claims about results.
- [Pro Freight Dispatch](https://profreightdispatch.com/) separates equipment and fee options. Takeaway: service pages should expose actual eligibility and operating differences, while our own fee must remain settings-driven.
- [O Trucking pricing](https://otrucking.com/pricing/) presents a different billing model. Takeaway: fee comparisons should define percentage, fee basis, weekly charges and scope. Do not present a competitor's price as our offer or claim universal market pricing.
- [Milepost Dispatch](https://www.milepostdispatch.com/) distinguishes its supported equipment. Takeaway: specificity is more useful than a generic promise to book every kind of freight.

No competitor claims about earnings, customer counts, experience, ratings or performance have been adopted as TruckLoad Pilot facts. No competitor wording, photos, logos or testimonials have been copied into the product.

## IBN Trucking review and structured page scrape

Requested reference: [IBN Trucking](https://ibntrucking.com/). Reviewed the rendered home, services, dry van, reefer and about pages in a browser. The public home HTML was fetched for link discovery. Direct automated requests to several child pages returned HTTP 406; their rendered browser DOM was used for the structural review instead.

| Page | Observed structure | Useful lesson |
|---|---|---|
| [Home](https://ibntrucking.com/) | Photo-led hero, dispatch enquiry form, equipment navigation, supporting sections | A real operational image and a clear action make the business recognizable immediately |
| [Services](https://ibntrucking.com/services/) | One H1, four H2s, eight main-content images | Give equipment pages a real index, not a long list of isolated SEO destinations |
| [Dry van](https://ibntrucking.com/dry-van-dispatch/) | One H1, seven H2s, four main-content images | Equipment pages should explain the actual booking considerations |
| [Reefer](https://ibntrucking.com/reefer-dispatch/) | One H1, seven H2s, four main-content images | Similar structure is fine when the temperature/appointment content differs |
| [About](https://ibntrucking.com/about/) | One H1, three H2s, two main-content images | Company identity and contact details matter; add only verifiable business facts |

Their visual system uses white backgrounds, blue emphasis, conventional navigation and large truck imagery. Our update adopts those general usability cues with an original navy/white/amber palette, self-hosted Overpass, simpler typography and fewer decorative panels. It does not reproduce their site. Some images loaded blank during inspection, and some lower content was initially hidden by animation; our useful text remains in SSR HTML and visible without animation. Their published business statistics and testimonials were not independently verified in this review.

## Evidence behind the new market pages

The sources support local planning facts, not claims that TruckLoad Pilot currently has freight available, a local office, a dedicated contract or a particular rate.

| Market | Original planning emphasis | Primary sources |
|---|---|---|
| Houston | Distinguish warehouse, container-terminal and breakbulk assignments; verify access and actual pickup location | [Port Houston access](https://porthouston.com/infrastructure/safety-security/access/), [breakbulk/project cargo](https://porthouston.com/infrastructure/facilities-capabilities/multi-purpose-breakbulk-project-cargo/) |
| Atlanta | Treat the airport/Conley/South Fulton and other freight clusters as distinct pickup areas; confirm facility type | [ARC freight transportation](https://atlantaregional.org/what-we-do/transportation-planning/freight-transportation/), [2024 freight mobility plan](https://atlantaregional.org/what-we-do/transportation-planning/freight-transportation/2024-atlanta-regional-freight-mobility-plan/) |
| Chicago | Discuss the actual freight cluster and last-mile approach; distinguish warehouse freight from ramp work | [CMAP freight and rail](https://cmap.illinois.gov/focus-areas/transportation/freight-and-rail/), [local freight clusters](https://cmap.illinois.gov/regional-plan/resources/maps/local-freight-clusters-and-truck-bottlenecks/) |
| Los Angeles | Separate port-terminal access from ordinary warehouse pickups; confirm the specific assignment | [Port of Los Angeles Clean Truck Program](https://portoflosangeles.org/environment/air-quality/clean-truck-program) |

The new-authority page links to the [FMCSA New Entrant Safety Assurance Program](https://www.fmcsa.dot.gov/safety/new-entrant-safety-assurance-program). It explains that dispatch, carrier responsibilities and individual broker acceptance are separate; it does not provide a legal interpretation or guarantee eligibility. FMCSA has also issued [guidance on broker and bona fide agent definitions](https://www.fmcsa.dot.gov/newsroom/fmcsa-issues-final-guidance-clarifying-broker-and-bona-fide-agents-definitions); do not add brokerage claims or services simply to target a keyword.

## Programmatic SEO: publishing rules

1. One canonical page per real topic. No city × equipment × lane cross-product and no arbitrary wildcard landing pages.
2. Service, market and landing records are unpublished by default. A reviewed content release explicitly publishes complete records.
3. The release validates minimum content structure, distinct FAQ questions, metadata limits and source URLs for new markets. This catches incomplete imports; editorial judgement is still needed to assess usefulness and factual quality.
4. New market pages need an actual local planning distinction, source references, local questions and useful related links. Do not turn ordinary coverage into a claim of a local branch.
5. Every new page must have raw-HTML H1/body copy, a self-canonical, matching visible FAQs and schema, a relevant conversion action and working internal links.
6. Sitemap, llms.txt, navigation and indexes use the same published catalogue. Drafts are not listed and return 404. Avoid fake-date refreshes; change lastmod when the underlying content changes.
7. Expand lanes only when there is additional evidence: real pickup/delivery considerations, verified route information, carrier cost examples labelled as examples, and preferably first-party operating observations.
8. Review after meaningful data accumulates. Inspect index coverage, impressions, query relevance, qualified calls/forms and engagement. Consolidate overlapping pages before adding another batch.

## Technical fixes included

- Real service and market indexes, dynamic equipment templates and proper internal destinations.
- Database-backed landing pages and explicit publication flags. Idempotent imports preserve edited records and publication decisions.
- Server-generated page, service, breadcrumb, FAQ and collection schema as applicable. FAQ content stays visible; rich-result or AI citation eligibility is not promised.
- Discovery endpoints expand with the published catalogue.
- Dashboard robots rules distinguish `/dispatch` and its children from the public `/dispatch-services` index.
- Lead forms inherit the equipment of the service page and retain source/UTM attribution.
- Photos have responsive WebP variants, dimensions, descriptive alt text and documented licenses.

## What to measure and what still needs first-party input

Configure Search Console and Bing verification through settings and submit the sitemap. Check GTM preview and analytics conversion events with the actual published container. Track qualified lead outcomes by landing page, not only pageviews. There is no ranking guarantee from adding pages, FAQ schema or llms.txt.

Replace placeholder contact details with the real dispatch phone and WhatsApp. Build an approved company/about page from actual identity, team, experience and service terms. Use genuine carrier feedback only with approval. Customer results, actual lanes and original team/equipment photos would provide stronger evidence than another large batch of generic pages.
