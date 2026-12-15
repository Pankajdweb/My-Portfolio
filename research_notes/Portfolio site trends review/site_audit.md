# Site audit: pankajbuilds.com portfolio (local source, read-only, 2026-12-15)

Scope: `/Users/pankajkumar/Code Work/My-Portfolio`. Static HTML/CSS/vanilla JS, no build step, no backend, no hosting config ([README.md:7-11, 30](README.md)). Three pages: `index.html` (homepage, indexable), `webflow.html` (paid-campaign Webflow landing page, `noindex, follow`), `thank-you.html` (`noindex, follow`). All citations are local file paths with line numbers. Nothing here was checked against the live domain.

## 1. Positioning, headline, offer, and target client on each page

### Takeaway
The homepage positions Pankaj as a solo, AI-accelerated, multi-platform builder ("Websites and apps, from idea to live.") offering six fairly different services (Webflow, WordPress, Framer, no-code-to-code migration, SaaS apps with AI, AI social posts) to "startups and SaaS teams, growing businesses, and agencies". The core offer on both pages is a risk-reversal: fixed quote in 4–8 working hours plus "Pay nothing until you love a design". The Webflow landing page is tighter (Webflow only) and is the only page with published prices.

### Cited Findings
**Homepage (`index.html`)**
- `<title>`: "Pankaj Kumar — Webflow, WordPress & Framer Developer | AI-Built Websites and Apps" — [index.html:9](index.html)
- H1: "Websites and apps, *from idea to live.*" — [index.html:284](index.html). Hero pill: "Top Rated Plus · Independent web developer · 100% Job Success" — [index.html:280-283](index.html)
- Hero lead: "8 years of web development experience, now moving faster with AI… Websites, apps, migrations, and content, directly with me." — [index.html:285-289](index.html)
- Hero CTAs: primary "Get my fixed quote" → `#inquiry`, secondary "See what I build" → `#services` — [index.html:290-295](index.html)
- Hero proof line: "5.0 on Upwork · 60+ projects · Quote in 4–8 working hours", avatar stack with "DK", "NJ", "+50" initials — [index.html:296-302](index.html)
- Hero visual is a decorative animated "idea → AI writes it, I check it → live on every screen" stage (aria-hidden), cycling three fictional briefs (yoga studio booking, coffee shop menu, SaaS launch) — [index.html:306-360](index.html); [home.js:12-22](home.js). The stage displays a "100 Accessibility · SEO" score chip — [index.html:357](index.html)
- Section order: promise bar, hero + client-name marquee, 01 Why work with me, 02 Why one developer, 03 Services, 04 How it works, 05 Selected work, 06 Client feedback, 07 About, 08 FAQ, 09 Start a project, footer — [README.md:78](README.md)
- 01 "Launch faster. Without cutting corners." + subline "AI does the heavy lifting. 8 years of experience checks every detail." + three principles (right platform, AI speed/expert checks, just me) — [index.html:377-388](index.html)
- 02 "One person. Full ownership." with a "Typical agency vs Working with me" 5-row comparison (who you talk to, who does the work, what you pay for, changes, after launch) and a "Worried about relying on one person?" reassurance — [index.html:391-417](index.html)
- Stated target client: "I work with **startups and SaaS teams**, **growing businesses**, and **agencies** that need an extra developer." — [index.html:401](index.html). README frames the audience as "SaaS and B2B companies and agencies" — [README.md:3](README.md)
- 03 Services ("What I build."): six numbered rows — Webflow development, WordPress development, Framer development, No-code to code migration ("New with AI"), SaaS apps built with AI, Social media posts with AI. Each row has 1-sentence description, 3 tags, and an arrow that preselects the form; only Webflow has an extra link ("Plans and pricing ↗" → `webflow.html`) — [index.html:420-488](index.html)
- 04 How it works ("Fast with AI. Checked by me."): four tabbed paths (New site or redesign; Move my site; SaaS app with AI; Social media posts), each with a summary card (outcome, four facts, "Get a fixed quote") and 3–4 steps with timing pill, You/AI/Me chips and a "You get" deliverable — [index.html:492-714](index.html). Path 1 facts: fixed quote 4–8 working hours, two designs in 24 working hours, 2–4 weeks approved design to launch, "Nothing until you love a design" — [index.html:521-526](index.html). Path 2: 4–6 weeks, old site stays live, pay nothing until free sample page approved — [index.html:570-575](index.html)
- Promise strip under How it works: "100%" Accessible and SEO-ready ("Websites built to score 100% on accessibility and SEO checks"), "Every screen", "4–8 hrs", "Each step" — [index.html:717-741](index.html)
- Footer tagline "© 2026 Pankaj Kumar · Websites and apps, from idea to live."; footer nav to Services, Work, Webflow services, email, LinkedIn, Twitter, Instagram, GitHub — [index.html:1021-1039](index.html)

**Webflow landing page (`webflow.html`)**
- `<title>`: "AI-Assisted Webflow Development · Pankaj Kumar"; meta description "Hire a Top Rated Plus Webflow developer. Figma to Webflow builds, redesigns, and SEO-safe migrations — human-led, AI-accelerated, with a fixed quote within 4–8 working hours." — [webflow.html:8-9](webflow.html)
- H1: "Your Webflow site, [rotator: built faster. / built to convert. / easy to edit. / SEO-safe.]" with an sr-only full phrase — [webflow.html:60-69](webflow.html)
- Lead: "8 years of hands-on Webflow work, now sped up with AI… Agency-quality work, directly with the developer." — [webflow.html:70-73](webflow.html)
- Hero assurances: "Fixed quote in 4–8 working hours / No sales call required / Review everything before launch" — [webflow.html:80-84](webflow.html)
- Problem→fix cards ("Your website shouldn't be the bottleneck."): agency hand-offs, marketing needs a dev for every edit, migration ranking risk — [webflow.html:159-186](webflow.html)
- Services bento: Figma to Webflow ("Most requested"), New pages and landing pages, Redesign or migrate, Care and continuous improvement — [webflow.html:189-230](webflow.html)
- How it works "Human-led. AI-accelerated." with four Webflow paths (Add new pages, Redesign, Figma to Webflow, Move to Webflow) — [webflow.html:233-372](webflow.html)
- Pricing "Pay for the work. Not the agency overhead." (USD): One-month Webflow development "Up to $1,200"; Webflow Development Week "$500 / week" (40 h); Webflow Care "$99 / month" (up to 15 h, one site); plan finder, comparison table, assurances (no payment to start; you own everything; quality built in) — [webflow.html:497-633](webflow.html). README calls the $500 price a "draft price" — [README.md:120](README.md)

**Thank-you page (`thank-you.html`)**
- `<title>` "Thank you — Pankaj Kumar, Webflow Developer"; H1 "Thank you — your project is in good hands."; three next steps: "I review your brief" (reply within 24 hours), "Free 30-minute call", "Fixed quote in 48h" — [thank-you.html:6, 88-123](thank-you.html)

### Inferences
- The homepage headline is platform/outcome-generic ("Websites and apps") and does not name a client type, niche, or business result; the target audience only appears in section 02, in one sentence.
- Six heterogeneous services (including AI social posts) on one homepage dilute a "SaaS/B2B web developer" positioning; only Webflow has proof, pricing, and a dedicated page.
- The differentiator is clearly articulated and repeated: solo developer + AI speed + human QA + risk-free start (free designs, 50/50 payment).

### Gaps
- No stated niche outcome (e.g., conversion lift, launch speed for a named segment) anywhere in source; no positioning statement beyond "directly with me".

## 2. Proof: reviews, numbers, case studies, logos, Upwork stats

### Takeaway
Proof is thin and recycled: two Upwork review quotes, four Upwork headline numbers (5.0, 100% JSS, 60+ projects, 50+ clients, Top Rated Plus), a text-only client-name marquee, and six portfolio cards that are a screenshot + one-line description + outbound link. There are no case studies, no metrics/results, no client logos, no video, no Upwork profile link, and no proof for five of the six homepage services.

### Cited Findings
- Upwork scorecard on homepage: 5.0/5, Top Rated Plus, 100% Job Success Score, 60+ projects delivered, 50+ clients worldwide, "As published on Upwork" — [index.html:841-854](index.html). Same numbers on landing page — [webflow.html:485-491](webflow.html)
- Exactly two reviews, both Upwork: Derrick Kityo (London, UK; "one of the best Webflow developers I've worked with") and Nick Jaber (Alameda, US; "consistently went beyond the brief"; blog page and site optimization) — [index.html:857-874](index.html); [webflow.html:475-484](webflow.html). Initials avatars only (no photos, company names, job titles, or links to verify) — [index.html:861, 870](index.html)
- No link to the Upwork profile anywhere (sameAs list contains Twitter, Instagram, LinkedIn, GitHub only) — [index.html:71-76](index.html); footer links [index.html:1025-1034](index.html)
- "Shipped for teams at" marquee is plain text names (Climatevine, Strike Tax, Raffles, Zuna, Lynit, OneSchool), not logos — [index.html:363-373](index.html). README: "Client names in the marquee are the six portfolio projects" — [README.md:118](README.md)
- Selected work ("Live sites you can open right now."): six slider cards, each = screenshot, platform tag, sector tag, one-line description, outbound link; no problem/solution/results, no metrics, no testimonial per project, no internal case-study page — [index.html:749-825](index.html). Platforms: five Webflow + one HubSpot CMS (Strike Tax) — [index.html:764-811](index.html); intro says "mostly Webflow plus HubSpot CMS" — [index.html:756](index.html)
- One "live site" is a Webflow staging subdomain: Raffles → `https://rafflesweb.webflow.io/menu` — [index.html:780](index.html); labelled "Live" on landing page — [webflow.html:432-437](webflow.html)
- README confirms no portfolio for WordPress, Framer, code migrations, SaaS apps, or social posts: "It names no portfolio projects for WordPress, Framer, code migrations, SaaS apps, or social posts, because none are in the checkout yet." — [README.md:85](README.md); known issue "Add case studies for the new platforms… when they exist" — [README.md:97](README.md)
- Landing page showcase has five projects (Strike Tax omitted), auto-advancing tabs — [webflow.html:386-463](webflow.html)
- About: started 2019 as web designer/Webflow developer, full-time freelance since 2022, 60+ projects for 50+ clients; timeline Jan 2022–present freelance, Sep 2019–Jan 2022 APPWRK IT Solutions, Mohali — [index.html:889-896](index.html)
- No certifications (e.g., Webflow partner/expert badges), awards, press, or client logos anywhere in markup (searched headings and sections of all three pages).

### Inferences
- Proof is concentrated on Webflow; the AI SaaS, migration-to-code, WordPress, Framer, and social-post offers have zero supporting evidence on site.
- Case study depth is "screenshot + link" only; no outcome metrics (traffic, conversion, speed scores, time-to-launch) exist to quote.

### Gaps
- Whether more Upwork reviews exist (only two are published in source; README says "two Upwork reviews" — [README.md:85](README.md)).

## 3. CTAs and lead capture paths, friction, booking, lead magnet, pricing transparency

### Takeaway
Every CTA points to one in-page form (`#inquiry`) that does not submit anywhere: with `data-endpoint=""` it opens a `mailto:` draft. Alternatives are copy-email and WhatsApp. There is no calendar booking, no lead magnet, no newsletter, and no pricing on the homepage (homepage FAQ points to the Webflow page for prices). The homepage adds three persistent promo surfaces (announcement bar, 8-second popup, promise toast) plus a mobile sticky CTA.

### Cited Findings
- Primary CTA label variants: "Get a fixed quote" (nav), "Get my fixed quote" (hero, promo), "Get a fixed quote" in each How-it-works path, service arrows, "Let's talk →" (footer), "Get a quote →" (mobile sticky) — [index.html:263, 291, 527, 1024, 1044, 1083](index.html)
- Form: required project type (8 pills: Webflow, WordPress, Framer, Move to code, Move platforms, SaaS app, Social posts, Not sure yet), required name and email, optional URL and details; "About 1 minute · only 3 questions are required"; button "Send my brief by email →"; note "This opens a ready-to-send email in your email app." — [index.html:943-970](index.html)
- Endpoint empty: `data-endpoint=""` with comment "Set data-endpoint to the production lead endpoint" — [index.html:948-949](index.html); landing page same, comment "before running ads" — [webflow.html:682-683](webflow.html)
- Submit logic: if no endpoint, builds a `mailto:hello@pankajbuilds.com` URL and sets `window.location.href`; status text "Send the draft from your email app…"; no data stored, no event fired — [webflow.js:483-491](webflow.js). Only validation is a trimmed-name check (form is handled in JS; README notes `novalidate` and no email-format validation) — [webflow.js:476-481](webflow.js); [README.md:98](README.md)
- If an endpoint is set, it POSTs JSON with UTM/gclid attribution and pushes `generate_lead` to `dataLayer` on confirmed success — [webflow.js:454, 494-512](webflow.js)
- Form is `hidden` until JS unhides it; `<noscript>` fallback mailto link — [index.html:949, 971](index.html); [webflow.js:520](webflow.js)
- Homepage form no longer redirects to `thank-you.html`, "so the thank-you page is not reached from the homepage until a lead endpoint or redirect is added" — [README.md:84](README.md)
- Fallbacks: copy-email button (Clipboard API) and WhatsApp link (`wa.me/918427850283` with prefilled text) — [index.html:972-979](index.html)
- Side column: person card, "What happens next" (Today / 4–8 working hours / 24 working hours), pay-later card (Free → 50% → 50%) — [index.html:982-1014](index.html)
- No calendar/booking link (no Calendly/Cal.com or similar in any HTML/JS); landing page explicitly says "No sales call required" — [webflow.html:82](webflow.html); thank-you page promises a "Free 30-minute call" with no booking mechanism — [thank-you.html:110-114](thank-you.html)
- No lead magnet, newsletter, downloadable, audit offer, or blog subscription in any page.
- Homepage pricing: none shown; FAQ answer "It depends… fixed price in writing within 4–8 working hours… For Webflow, you can also see my plans and pricing on the Webflow services page." (text only, not hyperlinked inside the FAQ) — [index.html:911](index.html). Only link to prices is "Plans and pricing ↗" on the Webflow service row — [index.html:438](index.html) — and footer "Webflow services" — [index.html:1028](index.html)
- Interruptive elements on homepage: promise bar above header — [index.html:245-251](index.html); promise toast after hero (desktop/tablet) — [index.html:1051-1060](index.html); promo `<dialog>` at 8 s visible time, once per 7 days, "Still paying too much for design and development?" — [index.html:1065-1088](index.html); [README.md:80-81](README.md); mobile sticky CTA "Quote in 4–8 working hours · no payment to start" — [index.html:1042-1045](index.html)

### Inferences
- Real lead capture currently depends on the visitor's email client; there is no way to know how many people tried to submit. This is the largest conversion and measurement gap.
- High-ticket B2B/SaaS buyers who prefer a call have no booking path; the site's messaging is internally split between "no sales call" and "free 30-minute call".
- Three overlapping promo surfaces repeat the same "pay nothing" message; impact is unmeasured (README: "The promo popup has no analytics events yet" — [README.md:101](README.md)).

### Gaps
- Whether a live host adds a form handler (e.g., Netlify forms) is unknown; repository contains no hosting config — [README.md:30](README.md).

## 4. SEO / AEO: titles, descriptions, canonical, schema, FAQ schema, sitemap/robots, llms.txt, internal pages, alt text, OG

### Takeaway
The homepage has solid on-page basics (title, description, canonical, robots meta, OG/Twitter, a rich JSON-LD @graph with Person, WebSite, Service+OfferCatalog, and an 11-question FAQPage matching visible FAQ). But the site is effectively a single indexable page: no robots.txt, no sitemap, no llms.txt, no favicon, a missing OG image, no service pages, no case-study pages, and no blog. The only other content page (Webflow) is `noindex`.

### Cited Findings
- Homepage title, description, canonical `https://pankajbuilds.com/`, `robots: index, follow, max-image-preview:large`, author — [index.html:9-13](index.html)
- OG: type, title, description, url, image `https://pankajbuilds.com/og-image.jpg` + TODO "export a 1200x630 OG image" — [index.html:15-20](index.html). File absent from checkout (README known issue) — [README.md:97](README.md). Twitter: `summary_large_image`, creator `@Pankaj_devweb`; no `twitter:title/description/image` — [index.html:21-22](index.html)
- JSON-LD @graph: `Person` (name, jobTitle "Web Developer", url, email, telephone +91-84278-50283, ContactPoint sales with WhatsApp url, PostalAddress Mohali IN, 11 `knowsAbout` items, 4 `sameAs`) — [index.html:35-77](index.html); `WebSite` — [index.html:78-86](index.html); `Service` with `OfferCatalog` of 6 Offers (names only; no descriptions, prices, or URLs) — [index.html:87-142](index.html); `FAQPage` with 11 Q&As — [index.html:143-235](index.html). Visible FAQ also has 11 items — [index.html:910-920](index.html)
- Schema not present: no `image` on Person, no `ProfessionalService`/`LocalBusiness`, no `Review`/`AggregateRating`, no `CreativeWork`/portfolio items, no `BreadcrumbList`, no Upwork in `sameAs`.
- `webflow.html`: `noindex, follow`, no canonical, no OG/Twitter tags, no JSON-LD — [webflow.html:1-16](webflow.html); README: "marked `noindex, follow`" — [README.md:106](README.md)
- `thank-you.html`: `noindex, follow`, canonical `https://pankajbuilds.com/thank-you` (extensionless; file is `thank-you.html`; README says verify route on host) — [thank-you.html:13-14](thank-you.html); [README.md:99](README.md)
- No `robots.txt`, `sitemap.xml`, `llms.txt`, favicon/`apple-touch-icon`, or web manifest in the repository (file search of the project root and `images/`; `<head>` of all three pages contains no favicon link).
- Internal pages: only `index.html`, `webflow.html`, `thank-you.html`. No per-service pages (WordPress, Framer, migration, SaaS, social), no case-study pages, no blog/articles — repository listing; [README.md:32-47](README.md)
- Heading structure (homepage): one H1 — [index.html:284](index.html); H2 per section (approach, solo, services, workflow, work, reviews, about, FAQ, inquiry) plus an H2 inside the promo dialog — [index.html:1075](index.html); H3 for principles/services/summary cards/promises/form head; H4 for process steps — [index.html:531+](index.html). Logical overall. Section 01 H2 is a slogan ("Launch faster. Without cutting corners.") rather than a descriptive keyword heading — [index.html:380](index.html)
- Thank-you page uses H2 for each step card under the H1 — [thank-you.html:102-118](thank-you.html)
- Alt text: portfolio images have short alts ("Climatevine website", etc.) — [index.html:763-808](index.html); landing page alts are more descriptive ("Climatevine website built in Webflow") — [webflow.html:411](webflow.html). Decorative headshot uses `alt=""` in 4 places; About photo `alt="Pankaj Kumar"` — [index.html:884](index.html)
- Keyword coverage in visible copy: no location targeting beyond "Mohali, India · working worldwide" — [index.html:885](index.html); no "freelance" in title/H1 (title says "Developer").

### Inferences
- With one indexable URL, the site can rank only for brand/homepage queries; there are no pages to target "Webflow developer", "Framer developer", "Webflow to Next.js migration", etc. The best Webflow content sits on a `noindex` page.
- FAQPage schema exists, which aids AEO/AI extraction even though Google limits FAQ rich results; no llms.txt or structured service/portfolio data for AI assistants.
- Social shares will show a broken image until `og-image.jpg` is added.

### Gaps
- Live-site behavior (redirects, served robots.txt/sitemap by host, Search Console status) cannot be checked from source.

## 5. Performance: images, fonts, render-blocking resources, JS/CSS weight

### Takeaway
The site is light by modern standards (no frameworks, no third-party scripts, WebP images, self-hosted subsetted WOFF2 with `font-display: swap`, deferred JS). Main issues: three render-blocking stylesheets totalling ~128 KB uncompressed on the homepage (webflow.css carries landing-page-only styles), a 105 KB / 1122×1402 headshot loaded eagerly at 40×40 in the hero, no responsive `srcset`, and ten unused legacy CSS files left in the repo.

### Cited Findings
- Images (all WebP, `images/` total ~400 KB on disk): `Professional Green-Toned Studio Headshot.webp` 105,194 B (1122×1402); `climatevine.webp` 97,028 B (1600×747); `strike-tax.webp` 48,200 B (1280×850); `lynit.webp` 43,500 B (1280×720); `oneschool.webp` 37,148 B (1280×720); `raffles.webp` 35,196 B (1280×720); `zuna.webp` 32,086 B (1280×719) — `ls -la images/`, `sips` output
- The headshot is used eagerly (no `loading="lazy"`) at `width="40" height="40"` in the hero avatar stack — [index.html:298](index.html); [webflow.html:88](webflow.html). Elsewhere it is lazy with `width="480" height="560"` (ratio 0.857 vs file 0.80) — [index.html:398, 405, 512, 884, 984](index.html)
- No `srcset`, `<picture>`, or `fetchpriority` anywhere in index.html or webflow.html (grep count 0). Portfolio images are `loading="lazy" decoding="async"` with width/height set — [index.html:763-808](index.html)
- Filenames with spaces/capitals (`Professional%20Green-Toned%20Studio%20Headshot.webp`), against the README kebab-case convention — [README.md:90](README.md)
- Fonts: 6 WOFF2 files (Inter, JetBrains Mono, Space Grotesk; Latin + Latin-ext), 220 KB total; Latin subsets 48 KB (Inter), 31 KB (JetBrains Mono), 22 KB (Space Grotesk); all `font-display: swap` with `unicode-range` — [css/global.css:13-18](css/global.css). Preloads: Space Grotesk and JetBrains Mono Latin (not Inter) — [index.html:23-24](index.html)
- Homepage render-blocking CSS: `global.css` 12,833 B + `webflow.css` 74,241 B + `home.css` 41,291 B = ~128 KB uncompressed — [index.html:25-27](index.html). `webflow.css` includes landing-only styles (bento, pricing, showcase, pipeline) per [README.md:72](README.md)
- JS: `webflow.js` 29,789 B + `home.js` 12,730 B, both `defer` — [index.html:29-30](index.html); tiny inline `js` class script — [index.html:28](index.html). No third-party scripts on any page
- HTML: `index.html` 76,327 B (includes ~200 lines of JSON-LD), `webflow.html` 58,236 B
- Unused legacy CSS kept in repo (hire-drawer, hero, hero-terminal, about, expertise, design-flow, projects, process, testimonials, faq) — [README.md:74](README.md); `script.js` (32 KB) now only serves thank-you page — [README.md:39](README.md)
- Heavy visual effects: animated hero stage loop, marquee, spotlight, tilt/magnetic, counters, 8 `backdrop-filter`/blur declarations in webflow.css and 2 in home.css (grep counts). Animations pause off-screen and respect reduced motion — [README.md:37, 110-111](README.md)

### Inferences
- Likely acceptable LCP on desktop (the LCP element is probably the H1 text), but the eager 105 KB headshot for a 40 px avatar is wasted bytes on mobile; generating 80–96 px and ~600 px variants would cut it substantially.
- Splitting landing-only rules out of `webflow.css` would roughly halve homepage CSS.

### Gaps
- No Lighthouse/CrUX/field data in the repo; actual Core Web Vitals unknown. Server compression/caching headers unknown (no hosting config).

## 6. Accessibility and analytics

### Takeaway
Accessibility is above average for a portfolio (skip link, landmarks, labelled sections, ARIA tabs with keyboard support, `:focus-visible`, reduced-motion support, sr-only text for icons and links, native `<dialog>`). There is no analytics or conversion tracking installed anywhere: only a `dataLayer.push` with no tag manager, and in mailto mode no event fires on the live pages at all.

### Cited Findings
- Skip link and `main#main` — [index.html:241, 267](index.html); `aria-labelledby` on sections; nav `aria-label` — [index.html:254](index.html)
- Tabs with `role="tablist"`, `aria-selected`, roving `tabindex`, arrow/Home/End keys — [index.html:501-505](index.html); [README.md:79](README.md)
- Work slider: `aria-roledescription="carousel"`, slides labelled "n of 6", labelled prev/next buttons, sr-only "(opens in a new tab)" — [index.html:759-822](index.html)
- Global `:focus-visible` outline — [css/global.css:47](css/global.css); reduced-motion handled in CSS ([css/home.css:448](css/home.css), [css/webflow.css:795](css/webflow.css)) and JS ([webflow.js:4](webflow.js), [home.js:9](home.js))
- Rating stars have `aria-label="5 out of 5 stars"` — [index.html:844](index.html); decorative visuals `aria-hidden` — [index.html:306](index.html)
- Promise-strip values (100%, Every screen, etc.) are `aria-hidden`, with text in the H3/paragraph — [index.html:721-738](index.html)
- Known a11y issue (old drawer): no focus trap/inert — [README.md:100](README.md) (drawer no longer on homepage per [README.md:84](README.md))
- Claim "Websites built to score 100% on accessibility and SEO checks" — [index.html:723](index.html); README flags "Confirm… the 100% accessibility and SEO claim… before launch" — [README.md:122](README.md)
- Analytics: no GA4, GTM, Plausible, Meta Pixel, LinkedIn Insight, Clarity, or any third-party script tag in any HTML file. `thank-you.html` has an inline `dataLayer.push({event:'generate_lead', lead_source:'website_inquiry'})` gated on `?sent=1`, with a comment telling the owner to paste tags — [thank-you.html:17-39](thank-you.html). README: "no tag manager or analytics destination is configured" — [README.md:99](README.md)
- In current mailto mode the homepage never reaches thank-you.html and `initCampaignInquiry` pushes no event — [README.md:84](README.md); [webflow.js:483-491](webflow.js); [README.md:122](README.md) ("emits no lead conversion event in that mode")
- UTM/gclid capture only happens when an endpoint is configured — [webflow.js:454, 494-496](webflow.js)
- No cookie/consent banner or privacy policy page exists (no such markup or file).

### Inferences
- The owner currently cannot measure traffic, sources, CTA clicks, popup impact, or form starts; any CRO decision would be blind.
- Adding any analytics will raise consent/privacy-policy needs (none exist today).

### Gaps
- Real contrast ratios and screen-reader behavior were not tested (source review only).

## 7. Gaps, inconsistencies, broken links, placeholder content

### Takeaway
Several factual and messaging inconsistencies exist, mostly between the rebuilt homepage/landing page and the older thank-you page, plus an experience-years mismatch and a few broken or placeholder references.

### Cited Findings
- Experience: "8 years" in homepage hero, section 01 and landing hero — [index.html:286, 381](index.html); [webflow.html:71](webflow.html) — vs About "started… in 2019" — [index.html:890](index.html) (2019→2026 ≈ 7 years). README: "8 years… confirmed by the owner on 2026-12-15" yet also lists it under "Confirm… before launch" — [README.md:85, 122](README.md)
- Reply/quote timing: homepage and landing say fixed quote in 4–8 working hours — [index.html:907, 938](index.html) — but thank-you page says "reply within 24 hours" and "Fixed quote in 48h" — [thank-you.html:89-123](thank-you.html)
- Sales call: landing "No sales call required" — [webflow.html:82](webflow.html) — vs thank-you "Free 30-minute call" — [thank-you.html:110-114](thank-you.html)
- Thank-you page is Webflow-only ("best path to a live Webflow site"; title "Webflow Developer") while homepage is multi-platform — [thank-you.html:6, 112-113](thank-you.html)
- Broken anchor: thank-you "See recent work →" links `index.html#projects`; homepage has no `id="projects"` (work section is `#work`) — [thank-you.html:127](thank-you.html); [index.html:749](index.html)
- Thank-you footer "Built in Webflow, obviously" while the site is hand-coded static HTML — [thank-you.html:167](thank-you.html); [README.md:7](README.md)
- Thank-you page uses the old design system (dark theme `#0A0C10`, custom cursor, `script.js`) unlike the other two pages — [thank-you.html:15, 45-51, 174](thank-you.html)
- Missing OG image `/og-image.jpg` (placeholder TODO) — [index.html:19-20](index.html)
- "Live sites you can open right now" includes a `webflow.io` staging URL (Raffles) — [index.html:754, 780](index.html)
- Landing FAQ has 12 questions — [webflow.html:644-655](webflow.html) — README says "ten questions" — [README.md:117](README.md)
- Landing page marquee lists Strike Tax but the showcase omits it — [webflow.html:149, 386-463](webflow.html)
- Homepage FAQ refers to "the Webflow services page" without a link — [index.html:911](index.html)
- Hero avatar stack shows "DK", "NJ", "+50" initials implying 50+ more reviewers, while only two reviews exist — [index.html:297-300](index.html)
- Stage "100 Accessibility · SEO" score chip and "100%" promise are unverified marketing claims per README — [index.html:357, 721-723](index.html); [README.md:122](README.md)
- Draft pricing: Development Week "$500" described as a draft price — [README.md:120](README.md); [webflow.html:554](webflow.html)
- Landing page footer is minimal (brand + "Full portfolio ↗") — [webflow.html:756](webflow.html)
- `jobTitle` "Web Developer" in schema vs "Independent web developer" hero pill; title tag omits "freelance" — [index.html:39, 282, 9](index.html)
- No privacy policy, terms, or imprint page; no 404 page — repository listing.

### Inferences
- A prospect who completes the flow (landing → thank-you via a future endpoint) would see contradictory promises (4–8 h vs 24 h vs 48 h; no call vs call), undermining the trust the risk-reversal offer builds.

### Gaps
- Whether external portfolio sites still feature Pankaj's work or credit him could not be checked (no live fetch performed, by design).
