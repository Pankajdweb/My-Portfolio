# Pankaj Kumar’s Webflow portfolio

This personal portfolio presents Pankaj Kumar’s multi-platform services to SaaS and B2B companies and agencies: Webflow, WordPress, and Framer development, no-code to code and platform migrations, SaaS apps built with AI, and AI social media posts. A separate Webflow landing page (`webflow.html`) serves paid campaigns. It showcases client work, explains how engagements run, and gives prospective clients several ways to start an inquiry. The canonical domain configured in the markup is `pankajbuilds.com`.

## Stack and dependencies

- Static HTML5, CSS, and vanilla JavaScript. The site uses CSS custom properties, Grid, Flexbox, keyframes, and inline SVG. Interactive effects use browser APIs including Canvas 2D, IntersectionObserver, requestAnimationFrame, and matchMedia.
- Self-hosted variable WOFF2 fonts (Inter, Space Grotesk, and JetBrains Mono) and local WebP imagery. The main and thank-you pages preload the Latin subsets of Space Grotesk and JetBrains Mono.
- Git for version control. For local preview, use a modern browser and any static HTTP server. Python 3 is one optional way to serve the files.
- The checkout has no package manifest, runtime framework, environment variables, build pipeline, or backend. Webflow is the service being advertised and a possible integration target documented in source comments. GSAP, HubSpot, and Lottie appear in portfolio content and require no installation for this site.
- The inquiry flow relies on a visitor’s configured email handler. WhatsApp, project websites, and social profiles are outbound links. The thank-you page exposes a data-layer event for analytics integrations.

## Local development and build

1. Clone the repository on the new machine, or pull the latest changes into an existing checkout. Run these commands from a terminal, substituting your repository’s actual clone URL.

   ```sh
   git clone <repository-url>
   cd My-Portfolio
   ```

2. Start a static server from the project root. On Windows with the Python launcher, use `py -m http.server 8000 --bind 127.0.0.1`. On macOS or Linux, use the command below. On Windows with Python on PATH, `python` also works in place of `python3`.

   ```sh
   python3 -m http.server 8000 --bind 127.0.0.1
   ```

3. Open [the homepage](http://127.0.0.1:8000/) and [the thank-you page](http://127.0.0.1:8000/thank-you.html). Stop the server with Ctrl+C. Preview over HTTP to exercise page navigation and browser features such as the Clipboard API.

The checked-in HTML, CSS, JavaScript, and assets are the publishable files. There is no install or build command. For static hosting, serve the HTML and JavaScript entry points with `css/`, `fonts/`, and `images/` at their current relative paths. Verify that the thank-you redirect and configured canonical route resolve on the chosen host. The repository contains no hosting configuration.

## Repository map

| Path | Responsibility |
| --- | --- |
| `index.html` | Multi-platform homepage with its own layout in the landing page colors (white and `--campaign-tint` bands, blue-violet accents, numbered editorial sections): promise bar, centered hero with the idea-to-live stage, 01 Why work with me, 02 Who I help, 03 Services index, 04 How it works, 05 Selected work case grid (six projects), 06 Client feedback with stats, 07 About, 08 FAQ, 09 Start a project with the pay-later card, and a dark footer with a large wordmark. Holds SEO/social metadata and JSON-LD (person, website, services, FAQPage mirroring the visible FAQ). Loads `css/global.css`, `css/webflow.css`, `css/home.css`, `webflow.js`, and `home.js`. |
| `home.js` | Homepage-only behavior: plays the hero stage (types a brief, lights up the code, builds the browser and phone preview, then cycles through three example projects with their own colors). Runs only while the stage is on screen and shows one finished example under reduced motion. |
| `thank-you.html` | Inquiry follow-up page with next steps and contact links, `noindex, follow`, and the inline lead event script. Loads a subset of shared styles plus its own stylesheet and the shared script. |
| `script.js` | Behavior for the thank-you page (the old homepage also used it). Feature initializers are registered in the ordered `SECTIONS` array at the bottom. |
| `webflow.html` | Standalone paid-campaign landing page: animated hero with a build-pipeline visual, client marquee, problem/fix cards, services bento, human-vs-AI workflow tabs, selected work, reviews and Upwork stats, pricing with a plan finder, FAQ, inquiry form, and a mobile sticky CTA. |
| `webflow.js` | Behavior for the campaign page and the homepage: scroll progress and header state, entrance reveals, headline rotator, hero pipeline sequence, pointer spotlight, tilt and magnetic CTA, workflow and work showcase tabs (shared `initAutoTabs`), stat count-up, sticky mobile CTA, plan finder, project-type preselection, and inquiry submission. |
| `fonts/` | Latin and Latin Extended WOFF2 subsets for each of Inter, JetBrains Mono, and Space Grotesk. Declared in `css/global.css`. |
| `images/` | About portrait (`Professional Green-Toned Studio Headshot.webp`) and project covers (`climatevine.webp`, `strike-tax.webp`, `raffles.webp`, `zuna.webp`, `lynit.webp`, and `oneschool.webp`). |
| `README.md` | Project context, development instructions, known issues, and chronological change history. |
| `AGENTS.md` | Root instructions for Codex and other coding agents. |
| `.claude/launch.json` | Local preview server definition for the Claude desktop browser pane (`py -m http.server 8010`). |
| `.git/` | Local Git metadata and history. |

### Stylesheets

| File under `css/` | Responsibility |
| --- | --- |
| `global.css` | Font faces, design tokens, reset, layout, typography, accessibility helpers, shared buttons and badges, reveal styles, and reduced-motion overrides. |
| `cursor.css` | Cursor dot, trailing ring, hover state, and coarse-pointer fallback. |
| `background.css` | Decorative outlines and code glyphs in the background parallax layer. |
| `hire-drawer.css` | Overlay, slide-in inquiry form, input pills, and handoff state. |
| `navbar.css` | Header, navigation, active section, scroll progress, and narrow-screen layout. |
| `hero.css` | Hero, dot-grid and glow layers, aurora, headline motion, and scrolling marquee. |
| `hero-terminal.css` | Floating terminal, visual effects, syntax tokens, caret, and width/height reservation for typed content. |
| `about.css` | Portrait and its tilt composition, biography, quote, and experience timeline. |
| `expertise.css` | Services grid and cards. |
| `design-flow.css` | Starting-point tabs, moving selection indicator, and step panels. |
| `projects.css` | Project grid, cards, image frames, and hover effects. |
| `process.css` | Delivery process rows and deliverables. |
| `testimonials.css` | Rotating quote spotlight, progress dots, and verification panel. |
| `faq.css` | Accordion layout, question and answer states, and animated opening. |
| `contact.css` | Contact card, availability, CTA variants, email copy chip, and decorative effects shared with the thank-you page. |
| `footer.css` | Footer layout and social links. |
| `thank-you.css` | Thank-you card, next steps, and page-specific layout and motion. |

Since the 2026-12-15 homepage rebuild, `cursor.css`, `background.css`, `navbar.css`, `contact.css`, `footer.css`, and `thank-you.css` are used only by the thank-you page, and `hire-drawer.css`, `hero.css`, `hero-terminal.css`, `about.css`, `expertise.css`, `design-flow.css`, `projects.css`, `process.css`, `testimonials.css`, and `faq.css` are no longer loaded by any page. They are kept until the owner decides to remove them.
| `home.css` | Homepage-only design: section tokens (`--home-paper`, `--home-paper-2`, `--home-line`, mapped to the campaign white, tint, and border colors), the `.h-section` / `.h-index` / `.h-head` section system, the hero stage, approach statement and principles, `.h-solo` intro and `.h-compare` comparison table, services index rows (`.h-service`), case grid (`.h-case`), review wall and stats (`.h-quote`, `.h-stats`), About, availability badge, and the dark footer. |
| `webflow.css` | Shared campaign and homepage theme tokens, hero and pipeline visual, bento, dark workflow band, work, reviews, pricing, FAQ, form pills, sticky CTA, keyframes, and responsive and reduced-motion rules. |

## Features and implementation decisions

- The homepage (`index.html`) was rebuilt on 2026-12-15 in the campaign theme for a multi-platform offer. On 2026-12-15 every section below the hero was redesigned so the homepage no longer looks like the Webflow landing page. It still reuses the header, promise bar, workflow component (rail and rocket), FAQ accordion, form, counters, and sticky CTA from `css/webflow.css` and `webflow.js`; all other homepage styling lives in `css/home.css`. Its hero is its own design, separate from the landing page: centered copy ("Websites and apps, from idea to live.") above a platform-neutral stage with three steps, Your idea → AI writes it, I check it → Live on every screen, played by `home.js`. Below 900px the stage stacks; below 650px the code step is hidden and the step labels renumber through CSS counters. Section order: promise bar, hero, client marquee, 01 Why work with me (short statement "Launch faster. Without cutting corners." with a one-line subline, plus three principles), 02 Why one developer (`#solo`: intro with a profile chip and who he works with, plus a typical agency vs. working with me comparison and a note answering the one-person risk), 03 Services as a numbered index with a sticky intro (Webflow, WordPress, Framer, no-code to code migration, SaaS apps with AI, AI social posts; each arrow preselects the form, Webflow also links to `webflow.html`), 04 How it works with four paths (the migration fork button opens path 1), 05 Selected work as a case grid of six live sites with platform and sector, 06 Client feedback (one large dark quote, one supporting quote, four counted stats), 07 About with timeline, 08 FAQ (11 questions), 09 Start a project with an availability badge and pay-later card, then a dark footer with a talk CTA, links, and a large faded wordmark. The tabbed showcase described below is used only on the landing page.
- The homepage form sets `data-subject="Project inquiry"` and `data-lead-source="website_inquiry"`; `initCampaignInquiry` reads both (defaults stay `Webflow inquiry` and `webflow_campaign` for the landing page). It opens an email draft and no longer redirects to `thank-you.html`, so the thank-you page is not reached from the homepage until a lead endpoint or redirect is added. The old hire drawer, cursor, terminal, and scrollspy are gone from the homepage.
- The homepage only uses published claims (8 years of experience in the hero, confirmed by the owner on 2026-12-15; since 2019 in About, 60+ projects, 50+ clients, Top Rated Plus, 100% Job Success, 5.0, two Upwork reviews). It names no portfolio projects for WordPress, Framer, code migrations, SaaS apps, or social posts, because none are in the checkout yet. The previous homepage is in Git history (`3969437`).

## Coding conventions

- Keep semantic page content and section anchors in HTML, shared design tokens and utilities in `global.css`, and section-specific rules in the matching stylesheet. Preserve stylesheet order where shared styles are overridden. Follow existing indentation and formatting in the file you edit.
- Use kebab-case for CSS selectors and new asset filenames. Existing variants use `--` (for example `.btn--primary`), and behavior toggles state classes such as `.is-open`, `.is-active`, and `.is-visible`. Keep existing asset paths case-exact for hosting on case-sensitive systems.
- Use camelCase for JavaScript functions and variables. Prefer `data-*` hooks such as `data-el`, `data-flow-tab`, and `data-hire` for behavior. Keep anchor IDs and ARIA relationships intact when changing markup.
- Keep one `initFeature` function per behavior and register it in `SECTIONS`. Let each initializer return early when its required markup is absent, since both pages load the script. Keep `initScrollReveal` ahead of `initScrubCards` so scrubbed cards can opt out of one-shot reveal styling.
- Follow the existing 900px layout breakpoint where appropriate. Preserve keyboard interaction, coarse-pointer fallbacks, and reduced-motion behavior when editing effects.

## Known issues and pending improvements

- The homepage references `/og-image.jpg`, which is absent from the checkout. Add case studies for the new platforms (WordPress, Framer, code migrations, SaaS apps, social posts) when they exist. An HTML TODO calls for exporting a 1200 × 630 hero image for social sharing.
- The inquiry uses `novalidate` and checks only that the trimmed name and email are present. Email format validation and real submission handling are pending. The redirect and lead event measure the email draft handoff. They can occur even if the visitor cancels the draft or has no email handler, and a direct visit with `?sent=1` can also trigger the event.
- The thank-you page queues the tracking event, but no tag manager or analytics destination is configured in the checked-in source. Verify tracking and the extensionless `/thank-you` canonical route when hosting is configured.
- The modal drawer has initial focus and focus restoration but does not trap keyboard focus or make background content inert. Test and improve focus containment during a future accessibility pass.
- No automated tests are checked in. For relevant changes, smoke-test both pages, desktop and narrow layouts, keyboard navigation, reduced motion, project and contact links, and the inquiry and thank-you flow. Use a test draft without sending an actual inquiry.

## Paid-campaign preview and launch

Open [the campaign landing page](http://127.0.0.1:8000/webflow.html) on the local server. The new page shares `css/global.css` and local imagery with the portfolio. Its styles and scripts are loaded only by the campaign page, which is marked `noindex, follow`.

The page follows a paid-traffic structure: one primary action (the fixed quote), proof near every CTA, a problem-to-fix section, a visible human-led and AI-accelerated process, and a short form. Key implementation notes:

- An inline `<head>` script adds `.js` to `<html>`. Entrance animations (`[data-anim]`) and the pipeline's hidden starting states are scoped to `.js`, so content stays visible without JavaScript. `prefers-reduced-motion` disables all campaign animations, the rotator, pipeline loop, workflow autoplay, and count-up.
- The hero headline rotates four phrases. A visually hidden span holds the full phrase for screen readers. The pipeline visual is decorative (`aria-hidden`) and loops only while on screen. The spotlight, glow, tilt, and magnetic effects run only on fine pointers.
- "How it works" (`#workflow`) has four path tabs chosen by the visitor (no autoplay): Add new pages (two AI page versions in the site's current style on a private review link), Redesign my site (two AI homepage designs on a private link within 24 working hours, then the AI Webflow build alongside the remaining page designs), Figma to Webflow (AI build from the Figma file, then a detailed check), and Move to Webflow (AI rebuild as-is, or follow the redesign path). Every build path ends with a staging review. Step numbers sit above the cards (card surfaces are `.path-step::after`) on one continuous line (`.path-rail` with `.path-fill`) that `initWorkflowTabs` inserts, running from the first number past the last one and ending in a small SVG rocket (`.path-rocket`). `measure()` reads the number positions and sets `--rail-x/y/w/h`, `--dx/--dy`, and `--rail-time` on the path, plus a `--delay` per step. When the section first enters view, and on every tab change, the panel gets `.is-playing`: the line draws, the rocket rides its tip with a flame trail, and each step appears as the tip reaches its number; the rocket then hovers gently at the end. The line is re-measured on resize. Below 900px it runs vertically and the rocket points down. Reduced motion shows everything immediately. Each path is a numbered step list with "Me", "AI-assisted", and "You choose/review/approve" tags. The migration fork's `[data-workflow-goto]` button opens the redesign tab. Tabs use `role="tablist"`, roving `tabindex`, and arrow/Home/End keys. Four promise tiles follow: 100% accessibility and SEO checks, testing on every device and breakpoint, a quote within 4–8 working hours, and client approval at each step.
- Pricing uses a dark featured card with a rotating gradient border (`@property --campaign-angle`), and each plan has a visual time meter (a typical month timeline, five 8-hour day bars, and a 15-hour ring). The meters fill when the card is revealed. A native `<details>` comparison table and three assurance tiles sit below the cards.
- On the landing page, Selected work is an interactive showcase (`[data-showcase]`). Five project tabs (Climatevine, Zuna, Raffles, Lynit, OneSchool) drive previews that cross-fade in one grid cell inside a browser frame with the live domain, a slow zoom, pointer tilt, and a stage glow tinted from each panel's `--tone` and `--tone-2`. Tabs auto-advance every five seconds, switch on hover for fine pointers, and support arrow, Home, and End keys. Below 900px the tabs become a horizontal chip row above the preview. Without JavaScript the tabs are hidden and every preview is listed. The workflow tabs and the showcase share `initAutoTabs` in `webflow.js`.
- The plan finder is three situation tiles. Choosing one marks a card `.is-recommended` with a "Recommended for you" ribbon, dims the others through `.has-pick` on `[data-pricing]`, and preselects that plan in the form. Any `[data-project-type]` link also preselects the form's project-type pill. The project type is now a required radio group rather than a select; field names are unchanged.
- The mobile sticky CTA appears below 650px after the hero leaves the viewport and hides while the inquiry section is visible.
- The FAQ has ten questions ordered by buyer intent, each with a category tag (`.faq-tag`): pricing, timeline, process, AI, SEO, after launch, and agencies. Answers reuse facts from the homepage FAQ (2–4 and 4–6 week timelines, one revision round, 30-day post-launch support, Editor handover, white-label work, 24-hour replies).
- The page uses only claims already published on the homepage (Top Rated Plus, 100% Job Success, 5.0 rating, 60+ projects, 50+ clients, and the two Upwork reviews). Quote timing is 4–8 working hours, set by the owner on 2026-12-15. Client names in the marquee are the six portfolio projects.

The pricing section offers one month of Webflow development for one project at up to $1,200 USD, Webflow Care at $99 USD per month for up to 15 hours on one existing site, and a Webflow Development Week at a draft price of $500 USD for one project (eight hours per day for five working days, 40 hours total).

The campaign currently opens an email draft and emits no lead conversion event in that mode. Before running ads, supply the campaign form's `data-endpoint` in `webflow.html` with a lead endpoint that validates and stores or delivers the inquiry, handles spam, and returns a 2xx JSON response of `{"accepted":true}` only after accepting it. Use a same-origin URL or configure CORS on the receiver. The page posts name, email, project type, optional brief/link, and supported UTM fields and GCLID if present. On confirmed success it pushes `generate_lead` with `lead_source: webflow_campaign` and no form fields into the data layer. Verify delivery and ad attribution through the production setup. Confirm the eight-year experience wording (the homepage says since 2019), Upwork claims, the 4–8 working-hour quote promise, the 24-working-hour homepage drafts, the 100% accessibility and SEO claim, and proposed USD pricing before launch.

## Development handoff

Read this README before starting any new task. Review the relevant code and follow established patterns. Preserve existing functionality and keep edits limited to the task. Update this README after every code change, including features, bug fixes, and structural changes. Append a dated entry to the end of the change history and retain previous entries.

## Change history

| Date | Change |
| --- | --- |
| 2026-12-14 | Initial Git commit (`3969437`). Added the portfolio homepage, inquiry and thank-you flow, shared JavaScript, section styles, local fonts, and WebP assets. |
| 2026-12-14 | Reviewed the baseline and added the root README and agent instructions for cross-machine and cross-session development. Documentation only. |
| 2026-12-14 | Added a standalone Webflow campaign landing page, service and pricing sections, an interactive workflow comparison, and an inquiry form with an optional lead endpoint. |
| 2026-12-14 | Updated campaign pricing to offer up to 15 hours of Webflow Care for $99 USD per month and added one-time support by quote with its own inquiry option. |
| 2026-12-14 | Replaced the starting-price project offer with one month of development for one Webflow project at up to $1,200 USD. Updated the project CTA, inquiry selection, and FAQ. |
| 2026-12-14 | Restyled the standalone campaign page with a light theme inspired by the Webflow Certified Partners page. Applied the new palette to navigation, project previews, pricing, workflow states, and the inquiry form. |
| 2026-12-14 | Centered the campaign hero and replaced its side preview with a CSS background of blue gradients, dotted grids, and curved lines. Project screenshots are available in Selected Work. |
| 2026-12-14 | Replaced the monthly project offer with a five-day, 40-hour Webflow Development Week for one project. Updated the pricing card, CTA, inquiry option, and FAQ. |
| 2026-12-14 | Restored the one-month project offer in the first pricing card and moved the Development Week to the former Custom Quote card. Both offers have their own inquiry option. |
| 2026-12-14 | Redesigned the campaign landing page for paid traffic. Added an animated hero with a headline rotator and build-pipeline visual, client marquee, problem/fix cards, services bento, dark human-vs-AI workflow tabs, larger work grid, reviews with Upwork stats, plan finder and feature lists in pricing, expanded FAQ, pill-based inquiry form, scroll progress, and mobile sticky CTA. Added `.claude/launch.json` for local preview. |
| 2026-12-14 | Rewrote the campaign FAQ into ten specific, buyer-intent questions with category tags covering pricing, extra costs, timelines, the Development Week, no-design starts, AI quality, migration SEO, editing, post-launch support, and agency white-label work. |
| 2026-12-14 | Redesigned campaign pricing: situation-tile plan finder with a recommended ribbon, dark featured plan card with an animated border, per-plan time meters, best-for and micro-copy lines, a plan comparison table, and assurance tiles. |
| 2026-12-14 | Replaced the campaign Selected work grid with an interactive project showcase: auto-advancing project list, cross-fading browser previews with live domains, tinted stage, pointer tilt, and mobile chip navigation. Added Lynit and OneSchool with homepage tags. Refactored workflow tabs into a shared `initAutoTabs` helper. |
| 2026-12-15 | Rewrote the campaign workflow section ("How it works") in plain language. Each of the five steps (Plan & price, Set up, Build, Test, Launch) now has a one-line summary and three cards: what I do, where AI saves time, and what you get. Added a closing note that AI never makes the decisions. |
| 2026-12-15 | Rebuilt "How it works" around three project paths (new pages, redesign, migration) with numbered steps, timing badges, role tags, a migration fork that links to the redesign path, and promise tiles for accessibility, SEO, and device testing. Changed every quote promise from 48 hours to 4–8 working hours, added an FAQ on adding pages to an existing site, and rewrote the no-design FAQ to match the redesign path. Added an `autoplay` option to `initAutoTabs`. |
| 2026-12-15 | Updated "How it works" to say pages are built with AI directly in Webflow from the chosen option or design, then checked by Pankaj and shared on a staging link. Replaced "Hand-built" tags with "AI-built" and "Checked by me", and aligned the AI FAQ and promise tile. |
| 2026-12-15 | Reworded step 1 of the "Add new pages" path: Pankaj reviews the client's current Webflow pages and theme and their page idea before sending a fixed price. |
| 2026-12-15 | Simplified the step 1 description in the "Add new pages" path for clarity. |
| 2026-12-15 | Expanded step 2 of the "Add new pages" path: two AI-made page versions in the site's current style, shared on a private link for review on any device, refined until the client approves. |
| 2026-12-15 | Rewrote the Redesign and Move to Webflow paths to match the private-review-link and AI-build process, and added a fourth "Figma to Webflow" path (review Figma, AI build in Webflow, detail check, staging review). How it works tabs now sit in a 4-column row, 2×2 on tablets, and stacked on phones. |
| 2026-12-15 | Reworded step 1 of the Redesign path: the client shares what they dislike about the current site, the style they want, and any inspiration sites, then gets a fixed price. Removed the site audit wording. |
| 2026-12-15 | Merged the staging review and launch steps into one final "Review, SEO check, and launch" step on all four How it works paths (staging review and changes, SEO settings check, publish). Redesign, Figma, and new-page paths now have four steps; migration has three. |
| 2026-12-15 | Moved the How it works connector onto its own rail above the step cards so it no longer runs behind them, and added playback: the rail draws in while each step and number appear in sequence on first view and on every tab change. Vertical rail on tablets and phones; static under reduced motion. |
| 2026-12-15 | Replaced the single How it works rail with short links between each pair of step numbers (no dark halo around the circles, no line under them). Each link fills just after its step appears, so the line grows step by step with the cards. |
| 2026-12-15 | Brought back one continuous How it works line (replacing the short links) and added a small rocket that rides the tip as the line draws, then rests just past the last step. Steps now appear exactly as the tip reaches their number, measured in JS so it stays in sync on every tab, screen size, and the double-width migration step. |
| 2026-12-15 | Enlarged the How it works rocket from 24px to 36px (flame trail and tip alignment scaled to match). |
| 2026-12-15 | Full content review of the campaign page against the current process (AI-assisted design and AI build in Webflow, two options on a private link, staging review, SEO check). Rewrote the hero lead and build log, the three problem/fix cards, service cards (now "New pages and landing pages"), the one-month timeline labels, quality assurance, five FAQ answers, and the inquiry intro. Replaced jargon (Client-First, canonicals, indexability) with plain language, aligned the FAQ reply time to 4–8 working hours, and added a "New pages" option to the form. No layout or style changes. |
| 2026-12-15 | Added the "No payment to start" promise: hero tick, "Free to review" tags and first-payment wording in How it works, a free sample page step on the Figma to Webflow and Move to Webflow (keep design) paths, the pricing assurance, a new Pricing FAQ, the one-month FAQ answer, inquiry step 3, and the mobile sticky CTA. Copy only. |
| 2026-12-15 | Capped the free design work: the two options on the Add new pages and Redesign paths now include one free round of changes (steps and FAQ answers updated), replacing "refine it until you approve". |
| 2026-12-15 | Set the first payment to 50%: the pricing assurance and the "Do I need to pay before you start?" FAQ now state 50% after approving a free design or sample page, and the remaining 50% at staging approval before launch. |
| 2026-12-15 | Moved the payment promise out of How it works (steps, tags, and the Figma/migration sample-page wording restored) into two dedicated pieces: a dark `.promise-bar` above the sticky header ("Pay nothing until you love a design", linking to `#pay-later`; short version on phones) and a `.pay-later` card beside the inquiry form showing two option thumbnails (Option B gets picked on reveal) and the Free / 50% / 50% split, with a note on the free sample page for Figma builds and migrations. Hero tick reverted to "Review everything before launch". |
| 2026-12-15 | Rebuilt the homepage (`index.html`) as a multi-platform site in the campaign theme: Webflow, WordPress, and Framer development, no-code to code and platform migrations, SaaS apps with AI, and AI social posts. Reuses `css/webflow.css` and `webflow.js`, adds `css/home.css`, new metadata and JSON-LD, a four-path How it works, a six-project showcase, About, an 11-question FAQ, and a platform-aware inquiry form. Made the form's email subject and lead source configurable through data attributes, and pointed the landing page's portfolio link to `index.html#work`. |
| 2026-12-15 | Gave the homepage its own hero, separate from the Webflow landing page: centered headline and proof, and a platform-neutral "idea to live" stage (brief types in, code is written and checked, the site builds in a browser and phone) cycling through three example projects. Added `home.js`, hero stage styles in `css/home.css`, and removed the rotator and pipeline from the homepage. |
| 2026-12-15 | Rewrote the homepage hero intro to lead with 8 years of web development experience and faster delivery with AI. |
| 2026-12-15 | Gave every homepage section its own design, separate from the Webflow landing page, based on portfolio UX research (clear services, who it is for, live proof with context, trust near the form). Added a warm paper palette and numbered section labels, an approach statement, a Who I help section, a services index, a case grid, a review wall with stats, an availability badge, and a dark footer with a wordmark. Removed the bento, showcase, and fix cards from the homepage and their homepage-only styles. |
| 2026-12-15 | Made the homepage clear that Pankaj works alone: new Who I help heading and intro, reworded the agency card and the third principle. Fixed the low-contrast audience card icons. |
| 2026-12-15 | Replaced the homepage Who I help cards with a Why one developer section based on freelancer-vs-agency research: direct contact, one person doing the work, no agency overhead, quick changes, and the same person after launch, shown as a comparison table, with a note answering the reliance-on-one-person concern. |
| 2026-12-15 | Switched the homepage from the warm paper palette to the landing page colors. Restyled the Why one developer comparison: the Working with me column is now one raised blue-violet gradient panel with Pankaj's photo, rows reveal one by one and highlight on hover, and the reassurance note is a separate tinted card. |
| 2026-12-15 | Shortened the homepage Why work with me statement to a five-word headline with a one-line subline, following value-proposition guidance on short, clear headlines. |
