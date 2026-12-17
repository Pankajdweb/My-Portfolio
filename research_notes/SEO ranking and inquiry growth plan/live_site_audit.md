# Live site audit of www.pankajbuilds.com (fetched 2026-12-17, first-party check, not web research)

Source: direct HTTP fetches of the live pages and Google PageSpeed Insights runs on the same build (staging) on 2026-12-17.

## Site facts
- Indexable pages: only 2 with real content: Home `/` (~1,850 words) and `/webflow` (~2,000 words). Plus `/privacy`. `/thankyou` is noindex. No blog, no case-study pages, no separate service pages (WordPress, Framer, migration, SaaS), no location pages.
- apex and http both 301 to https://www.pankajbuilds.com/. Canonicals present and correct on all pages.
- Home title: "Webflow, WordPress & Framer Developer | Pankaj Kumar" (52 chars). Description 148 chars.
- /webflow title: "AI-Assisted Webflow Development · Pankaj Kumar". Description 139 chars: "Hire a Top Rated Plus Webflow developer. Figma to Webflow builds, redesigns, and SEO-safe migrations. Fixed quote within 4–8 working hours."
- One h1 per page. Home h1 "Websites and apps, from idea to live."; /webflow h1 "Your Webflow site, built faster." (neither h1 contains "Webflow developer" / "freelance").
- JSON-LD: Home has Person, WebSite, Service (OfferCatalog), FAQPage. /webflow has Service with Offers ($1,200, $500/week, $99/month), FAQPage, BreadcrumbList.
- Open Graph title/description/image and twitter card present. og:url missing (minor).
- Analytics: GA4 (G-XJ547XPP70) with Consent Mode v2 defaults, Microsoft Clarity, cookie banner for UK/EU. Thank-you page fires `generate_lead` once per session on `?sent=1`. Search Console and Bing verified earlier (2026-12-15).
- Inquiry form: 4 fields (name, email, optional site/design link, details) + 8 project-type pills, Cloudflare Turnstile, redirect to /thankyou?sent=1, hidden lead-context fields (source, UTM, ad click ID). WhatsApp and email alternatives.
- Offer on page: fixed quote in 4–8 working hours, two free design options before any payment, 50% after approving design, published prices on /webflow.
- Proof on page: Top Rated Plus on Upwork, 100% Job Success, 60+ projects, 50+ clients, 5 real Upwork review quotes, 6 live client site links.
- PageSpeed (mobile): Home 98 performance / 97 accessibility / 100 best practices / 100 SEO, LCP 1.8 s. /webflow 98 / 97 / 100 / 100, LCP 2.0 s. Desktop 99–100.

## Problems found
1. `<html>` has no `lang` attribute (Webflow Site settings > General > Language code is empty). Only accessibility failure left.
2. `sitemap.xml` lists `/search` (a noindex utility page). Should be excluded.
3. `robots.txt` contains only the Sitemap line (fine, but no explicit rules).
4. FAQPage JSON-LD does not match the visible FAQ: Home schema has 11 questions, page shows 6; /webflow schema has 12 questions, page shows 7 (and one visible question, "Do you work with custom code and Webflow Cloud?", is not in the schema). Google requires FAQ markup to match visible content.
5. /webflow Service schema description and the page <title> still describe the old page ("AI-assisted", "Figma to Webflow") and miss the new services (custom code, GSAP, Webflow Cloud, care).
6. /webflow title does not contain the buyer phrase "Webflow developer" / "freelance Webflow developer" / "hire".
7. The sixth work card repeats the Strike Tax image and alt text (duplicate; the OneSchool card shows the wrong image).
8. No Google Ads tag or conversion action exists yet (no AW- id on any page). Campaign conversion tracking not started.
9. Thin site: 2 content pages, no content targeting informational or comparison queries, no dedicated landing page per ad group, no case studies with results.
10. Ecommerce and User Accounts are still enabled in Webflow, loading ~248 KB of unused script on every page.
11. Not verifiable from outside: whether Google has indexed the new pages (needs Search Console), number of backlinks/referring domains (assume very few; domain content is days old).
