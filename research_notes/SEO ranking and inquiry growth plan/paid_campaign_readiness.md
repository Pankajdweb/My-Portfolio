# Paid campaign readiness: small-budget paid search for a freelance Webflow developer (researched 2026-12-17)

Reading notes for the report writer:
- "Fetched" = I read the page itself. "Snippet" = the claim comes from a search-result summary of that page; the page itself was not opened (or returned HTTP 403). Snippet claims are less reliable and should be worded cautiously.
- searchengineland.com and wordstream.com blocked direct fetches (403), so every Search Engine Land and WordStream claim below is snippet-level.
- Most Google Help pages are undated; they were read on 2026-12-17 and reflect what Google showed that day.
- No benchmark exists in any source I found for "webflow developer" keywords specifically, nor any CPC split for US vs UK vs Australia. Everything in the benchmark section is a cross-industry or "Business Services" proxy, mostly US local-business data.

## 1. Conversion tracking in 2025–2026 (Google tag vs GA4 import, enhanced conversions for leads, consent mode v2, offline/qualified-lead import, Smart Bidding volume)

### Takeaway
The site has the hard parts (thank-you page, `generate_lead`, click-ID capture, Consent Mode v2) but nothing is connected to Google Ads yet; "campaign ready" means a Google Ads conversion action exists for the lead, enhanced conversions for leads is switched on, the consent banner passes `ad_user_data` and `ad_personalization`, and there is a routine for feeding back which leads were real. Google's stated volume guidance (evaluate over 30+ conversions) is far above what a small freelancer budget will produce, which is the central constraint on every bidding decision.

### Cited Findings
- GA4 route: Google's documented path is to mark `generate_lead` as a key event in GA4 and then create a Google Ads conversion from that key event (snippet, undated help page) — [Google Ads Help: Create conversions from Google Analytics events](https://support.google.com/google-ads/answer/2375435?hl=en); [Analytics Help: Events and key events](https://support.google.com/analytics/answer/13965727)
- Google's own example says a lead-generation business should count every lead submission rather than one per user, so the counting setting on the key event matters (snippet) — [Analytics Help: Events and key events](https://support.google.com/analytics/answer/13965727)
- Google Ads conversions based on GA4 key events can be set to "secondary" by default to avoid double counting for bidding; a secondary action is not used for bidding, so this must be checked after import (snippet; the exact conditions were not visible) — [Analytics Help](https://support.google.com/analytics/answer/13965727)
- Enhanced conversions for leads, Google tag route: in the Google tag settings enable automatic collection for "Form interactions", tick "Turn on enhanced conversions for leads", and accept the customer data terms. Before starting you pick a form field that uniquely identifies a lead (e.g. email). Auto-tagging must be on (snippet, undated) — [Google Ads Help: Configure the Google tag for enhanced conversions for leads](https://support.google.com/google-ads/answer/11021502); [About enhanced conversions for leads](https://support.google.com/google-ads/answer/15713840?hl=en)
- Google Tag Manager route requires a conversion linker tag and a specified data source for lead conversions (snippet) — [Google Ads Help: Configure GTM for enhanced conversions for leads](https://support.google.com/google-ads/answer/11347292?hl=en)
- Google says enhanced conversions for web and for leads are now a single on/off setting (snippet) — [Google Ads Help](https://support.google.com/google-ads/answer/15713840?hl=en)
- Google recommends enhanced conversions for leads over classic GCLID-only offline import for new setups, and says to keep importing existing GCLIDs so offline conversions stay attributed (snippet) — [Google Ads Help: About offline conversion imports](https://support.google.com/google-ads/answer/2998031?hl=en-001); [Upgrade offline conversion import to enhanced conversions for leads](https://support.google.com/google-ads/answer/14274408?hl=en)
- From 15 June 2026, offline conversion import and enhanced-conversions-for-leads uploads via the Google Ads API were to be migrated to the Data Manager API (snippet; affects scripted uploads, not manual uploads in the UI as far as I could tell) — [Google Ads Help: enhanced conversions for leads](https://support.google.com/google-ads/answer/11021502)
- Verification: use the enhanced conversions diagnostics report and Google Tag Assistant on the conversion page (snippet) — [Google Ads Help: diagnostics report](https://support.google.com/google-ads/answer/15249267?hl=en)
- Consent for UK/EEA: to keep using Google tags for measurement, ad personalization and remarketing, advertisers must collect consent from EEA end users and share the consent signals with Google; consent mode v2 added `ad_user_data` and `ad_personalization` (Nov 2023). The UK and Switzerland fall under Google's EU User Consent Policy alongside the EEA (snippet; UK point comes from a vendor summary) — [Google Ads Help: Updates to consent mode for EEA traffic](https://support.google.com/google-ads/answer/13695607?hl=en); [Cookiebot (vendor)](https://www.cookiebot.com/us/google-consent-mode-v2/)
- Basic vs advanced consent mode (fetched): in basic mode tags are blocked until the visitor interacts with the banner and, if consent is refused, "no data is transferred to Google at all, not even the consent status", with only a general conversion model applied; in advanced mode tags load, send cookieless pings while consent is denied, and support a more detailed advertiser-specific model. Modeling requires tags "to meet a certain data collection threshold" (the page does not state the number) — [Google Ads Help: About consent mode](https://support.google.com/google-ads/answer/10000067?hl=en)
- Smart Bidding evaluation volume (fetched): Google recommends evaluating Smart Bidding over "at least 30 conversions, such as a month or longer" (50 for Target ROAS). Smart Bidding strategies are Maximize conversions, Target CPA, Maximize conversion value and Target ROAS; conversion tracking is required. Since June 2026 "Maximize conversions with a Target CPA" is simply called "Target CPA" — [Google Ads Help: About Smart Bidding](https://support.google.com/google-ads/answer/7065882?hl=en)
- Google's Smart Bidding best-practice one-sheet lists a minimum of 0–1 conversions for Maximize conversions / Maximize conversion value and 15 for Target ROAS (snippet, PDF undated and probably older) — [Google: Smart Bidding best practices PDF](https://services.google.com/fh/files/misc/smartbiddingbestpractices1s.pdf)
- Google guidance surfaced in search says you "typically need at least 15 conversions in a 30 day period" and suggests 30 conversions a month for more consistent target hitting (snippet; I could not confirm which of the two pages carries the wording) — [Google Ads Help: Finding success with Smart Bidding](https://support.google.com/google-ads/answer/6167148?hl=en); [Setting Smarter Search Bids](https://support.google.com/google-ads/answer/10970825)
- Feeding back lead quality: practitioner and vendor consensus is to import CRM-qualified stages (qualified lead, closed customer) rather than optimise to raw form fills; vendors also warn that spam can still get through after offline/enhanced conversions are enabled (vendor blogs, opinion) — [ClickCease](https://www.clickcease.com/blog/?p=10856); [CustomerLabs](https://www.customerlabs.com/blog/five-reasons-google-ads-optimizing-for-junk-leads/)
- A vendor cites a 90-day GCLID window for offline uploads and 63 days for enhanced conversions for leads (unverified against Google's documentation) — [CustomerLabs](https://www.customerlabs.com/blog/five-reasons-google-ads-optimizing-for-junk-leads/)

### Inferences
- Two workable setups for the lead conversion: (a) import the existing GA4 `generate_lead` key event into Google Ads (fastest, nothing new on the page, but check it is Primary and counted "every"); or (b) add the Google Ads tag (AW- id) and fire a native conversion on `/thankyou?sent=1`, which is what enhanced conversions for leads is built around. I found no independent 2025–2026 test showing one produces better results than the other; do not run both as Primary or leads are double counted.
- The thank-you page view is the safer trigger than a form-submit listener: it only loads after a successful Turnstile-validated submit and already has a once-per-session guard. A page that can be opened directly would inflate counts, which the existing `?sent=1` guard partly addresses.
- Enhanced conversions for leads needs the visitor's email at submit time. Because the form redirects to a separate thank-you page, the email has to be captured on the form page (automatic "Form interactions" collection) or passed to the thank-you page without putting it in the URL.
- The site's Consent Mode v2 defaults were built for GA4. Before UK traffic is bought, confirm the banner also sets `ad_storage`, `ad_user_data` and `ad_personalization`, otherwise UK conversions will be under-reported and remarketing lists will not fill.
- With the hidden click-ID field already stored on each inquiry, a manual weekly upload of "qualified lead" and "won project" conversions is feasible at freelancer volume, and is the only way bidding will ever learn quality rather than form volume.
- WhatsApp and email clicks can be tracked as GA4 click events and imported as secondary (observation-only) conversions, so they are visible but do not steer bidding toward cheap taps.

### Gaps
- No source found comparing Google-tag conversions vs imported GA4 key events on lead volume or cost in 2025–2026.
- The numeric threshold for consent-mode conversion modeling was not on the page I fetched; the commonly quoted "700 ad clicks over 7 days per country and domain" figure is unconfirmed here.
- No Google documentation found on tracking WhatsApp (`wa.me`) or `mailto:` clicks specifically; the approach above is an inference from how GA4 events work.
- Whether the UK is explicitly named on Google's own consent-mode help page was not confirmed (vendor source only).
- Whether manual CSV uploads of offline conversions were affected by the June 2026 Data Manager API migration was not confirmed.

## 2. Campaign type for a tiny budget (Search vs Performance Max vs Demand Gen vs AI Max; match types and bidding at the start)

### Takeaway
Google's position is to start on a "Max" Smart Bidding strategy straight away, even without data; independent practitioners say new, low-spend accounts should first stabilise a plain Search campaign and stay off AI Max until they hold roughly 30 conversions a month. For this account the defensible start is one standard Search campaign, not Performance Max, Demand Gen or AI Max.

### Cited Findings
- Google (fetched, SMB best-practice page): if you do not know your baseline CPA or ROAS, "starting with a Max* strategy is recommended"; avoid overly restrictive targets early; evaluate over "2 conversion cycles or 2 weeks whichever is longer"; a "Learning" status can show "for up to 7 days"; adjust budgets or targets instead of pausing; avoid heavy negative targeting — [Google Ads Help: best practices for small and medium-sized businesses](https://support.google.com/google-ads/answer/18864413)
- Google product managers argue on the Ads Decoded podcast that large amounts of conversion data are no longer needed to launch with Smart Bidding, while acknowledging that "some argue" for starting on Maximize clicks or manual CPC until there is enough data, and that limited-budget businesses are especially sensitive to learning periods (snippet) — [Google: Ads Decoded S1E4](https://business.google.com/us/accelerate/podcasts/ads-decoded-s1e4)
- Google notes Smart Bidding performs best when not limited by budget and suggests Maximize conversions if you are budget constrained (snippet; page not confirmed) — [Google Ads Help: Finding success with Smart Bidding](https://support.google.com/google-ads/answer/6167148?hl=en)
- Maximize clicks is not a Smart Bidding strategy and has no conversion threshold; you set a daily budget and it aims for as many clicks as possible (snippet) — [Google Ads Help: Choose your bid and budget](https://support.google.com/google-ads/answer/2375454)
- AI Max for Search: Google claims advertisers who turn it on "typically see 14% more conversions or conversion value at a similar CPA/ROAS", rising to 27% for campaigns still mostly on exact and phrase keywords. These are Google's aggregate figures, not broken out for small accounts — [Google blog: AI Max for Search campaigns](https://blog.google/products/ads-commerce/google-ai-max-for-search-campaigns/)
- Practitioner view (Search Engine Land 30-day test, opinion, snippet): new accounts without conversion history should avoid AI Max until they have met a 30-conversions-a-month threshold for a few months, and accounts spending up to a few thousand dollars a month should stabilise manual demand capture before turning on algorithmic features — [Search Engine Land](https://searchengineland.com/googles-ai-max-for-search-30-days-testing-462568)
- Early AI Max case studies were described as limited and not statistically significant, with the advice to test on one campaign and compare (snippet) — [Search Engine Land](https://searchengineland.com/ai-max-early-case-studies-analysis-script-462706)
- AI Max can be tested with a built-in experiment that splits traffic inside the existing campaign rather than duplicating it — [Google Ads Help: About AI Max experiments](https://support.google.com/google-ads/answer/16450159)
- Search Engine Journal lists niche B2B and small-budget accounts as cases where advertisers want control over what they pay and protection from aggressive automated bid spikes, and flags a change from 17 August 2026 in how budget-limited campaigns pursue targets (snippet; details not read) — [Search Engine Journal](https://www.searchenginejournal.com/google-ads-bidding-strategies/364054/)
- In Performance Max a full opt-out from partner and display inventory was described as unavailable, so lead quality has to be controlled through the conversion signal (vendor blog, opinion) — [CustomerLabs](https://www.customerlabs.com/blog/five-reasons-google-ads-optimizing-for-junk-leads/)

### Inferences
- A sensible sequence that reconciles both camps: start with one Search campaign on phrase and exact match, Search Network only, with Maximize clicks and a bid cap (or manual CPC) for the first weeks to learn real CPCs and search terms; switch to Maximize conversions once the lead conversion is recording reliably and there are some real conversions; consider Target CPA and broad match only after sustained volume. This is my synthesis, not a quoted recommendation.
- Performance Max and Demand Gen are poor first choices here: both spread budget into non-search inventory, both need conversion volume to steer, and this account will produce only a handful of leads a month.
- Google's "start with Smart Bidding immediately" advice comes from the vendor that profits from broader matching; the practitioner caution is opinion from limited tests. Neither side has published a rigorous small-account study.

### Gaps
- No rigorous 2025–2026 study of bidding strategies for accounts with fewer than 30 conversions a month was found (Optmyzr, Store Growers and PPC Hero were not reached within the search budget).
- No source read directly on Demand Gen for small B2B lead generation.
- The 17 August 2026 budget-limited bidding change was seen only in a snippet; its effect on a small account is unknown.

## 3. Keyword themes, intent and negative keywords

### Takeaway
I found no published keyword data for Webflow-developer searches, so the keyword plan has to be built from intent logic and then corrected with the account's own search terms report in the first weeks. Hiring-intent phrases should carry the budget; a negative list must be in place before launch because the word "Webflow" attracts job seekers, learners and people looking for the Webflow product itself.

### Cited Findings
- Quality Score rewards matching ad copy to search terms and keeping the message consistent from ad to landing page, which supports grouping keywords by a single intent theme — [Google Ads Help: About Quality Score](https://support.google.com/google-ads/answer/6167118?hl=en)
- Google cautions small businesses against "heavy negative targeting" because it can limit performance; negatives should be specific rather than sweeping — [Google Ads Help: SMB best practices](https://support.google.com/google-ads/answer/18864413)
- Google's small-business guidance for low-volume campaigns is to add relevant keywords to expand targeting — [Google Ads Help: About Smart Bidding](https://support.google.com/google-ads/answer/7065882?hl=en)

### Inferences
- Suggested ad groups by intent (estimate, to be validated in Keyword Planner per country):
  - Hire/freelance (highest intent): "hire webflow developer", "freelance webflow developer", "webflow developer for hire", "webflow freelancer".
  - Expert/agency (high intent, pricier, agency-shoppers may expect a team): "webflow expert", "webflow agency", "webflow development services", "webflow development company".
  - Figma to Webflow (clear project in hand): "figma to webflow", "figma to webflow developer", "convert figma to webflow".
  - Migration: "wordpress to webflow migration", "migrate to webflow", "webflow migration service".
  - Maintenance (matches the $99/month plan; low ticket, so cap bids): "webflow maintenance", "webflow support", "webflow retainer".
- "webflow developer" on its own is mixed intent (job seekers, salary research, people learning). Use it only as exact match with the negative list, or leave it out at the start.
- Starting negative list (inference): jobs, job, career, careers, hiring (as in "webflow hiring"), salary, internship, remote job, resume, course, courses, tutorial, learn, how to, certification, university, template, templates, free, cloneable, login, sign in, pricing, plans, cost of webflow, discount, coupon, vs (wix, squarespace, framer, wordpress comparisons), review, reviews, what is, examples, showcase, upwork, fiverr.
- Bare "webflow pricing" is a query about Webflow's own plans, not about hiring; block "pricing" and "plans" but keep "webflow developer cost/rates" style queries, which are buyer research that the published prices answer well.

### Gaps
- No search-volume or CPC data found for any of the listed Webflow keywords in the US, UK or Australia. Google Keyword Planner inside the new account is the only reliable source.
- No published negative-keyword list for Webflow or web-development services found; the list above is reasoned, not sourced.
- Unknown whether Google restricts "Webflow" as a trademark in ad text for this advertiser; see section 6.

## 4. Benchmarks and a cost-per-lead range

### Takeaway
The nearest available proxy is LocaliQ/WordStream's "Business Services" category for 2026: about $5.87 per click, 4.85% conversion rate and $93.69 per lead, based on mostly US small-business accounts. Niche numbers for "webflow developer" do not exist in any source found, so any forecast is an estimate that the first month of real data should replace.

### Cited Findings
- LocaliQ 2026 Search Advertising Benchmarks (fetched; page updated 1 June 2026; Google Ads and Microsoft Ads data from "thousands" of customer campaigns), all industries: CTR 6.64%, CPC $5.42, CVR 8.18%, CPL $66.69 — [LocaliQ](https://localiq.com/blog/search-advertising-benchmarks/)
- Same report, Business Services: CTR 6.10%, CPC $5.87, CVR 4.85%, CPL $93.69 — [LocaliQ](https://localiq.com/blog/search-advertising-benchmarks/)
- Same report, range across industries: CPC from $1.63 (Arts & Entertainment) to $9.87 (Attorneys & Legal); CPL from $26.84 to $131.63; CVR from 2.64% (Finance & Insurance) to 16.22% (Animals & Pets) — [LocaliQ](https://localiq.com/blog/search-advertising-benchmarks/)
- The 2026 edition covers over 13,000 campaigns across 23 industries from April 2025 to March 2026 and reports that overall cost per lead fell for the first time in five years (snippet) — [WordStream 2026 benchmarks](https://www.wordstream.com/blog/2026-google-ads-benchmarks)
- The prior (2025) edition: average CPC $5.26, conversion rate 7.52%, cost per lead $70.11 (snippet). Search Engine Land's write-up gives $5.42 for CPC, which conflicts and appears to mix editions — [WordStream 2025 benchmarks](https://www.wordstream.com/blog/google-ads-benchmarks-2025); [Search Engine Land](https://searchengineland.com/google-ads-costs-rising-but-conversion-rates-improved-in-2025-477927)
- Search Engine Land data (undated in the snippet) put non-branded Google search CPC at $12.48 against a blended Google average of $5.45, i.e. averages are pulled down by cheap brand and display clicks — [Search Engine Land](https://searchengineland.com/linkedin-ads-cpc-benchmarks-how-costs-compare-with-google-ads-481010)
- Landing pages: Unbounce's Conversion Benchmark Report gives a 6.6% median conversion rate across industries (2024 edition, older; 41,000 landing pages, 464 million visits) — [Unbounce](https://unbounce.com/conversion-benchmark-report/)
- Secondhand citations of the same Unbounce report: Professional Services 6.1%, SaaS 3.8%, financial services 8.4% (not verified against the original) — [Colorlib](https://colorlib.com/wp/landing-page-statistics/); [MarketingProfs](https://marketingprofs.com/charts/2024/52374/landing-page-conversion-benchmarks)

### Inferences
- Estimate only: using the Business Services proxy (about $5.87 CPC, 4.85% CVR), $300 of spend buys roughly 50 clicks and about 2–3 form leads, i.e. on the order of $90–$125 per raw lead. If real non-brand CPCs are closer to the $12 figure, the same money buys about 25 clicks and about 1 lead. A cautious planning range is therefore roughly $80–$250 per raw inquiry, and more per qualified inquiry. These are arithmetic on proxies, not a forecast.
- Unit economics: at a $1,200 maximum build price, a lead cost of $100–$250 only works if a good share of leads close or if clients continue into weekly work ($500/week) or the $99/month care plan. The decision metric should be cost per won project and first-year client value, not cost per form fill.
- The benchmarks are dominated by US local-service advertisers who also count phone calls; a remote B2B freelancer with a form-only conversion may see a lower conversion rate than 4.85%. Conversely, the specific offer (fixed quote in hours, two free design options) is unusually low-risk and could lift it.
- UK and Australian CPCs are often assumed to be lower than US, but I found no source to support a number.

### Gaps
- No CPC, CTR or conversion data for "webflow developer", "web design" or "web development" keywords specifically.
- No country split (US vs UK vs Australia) in any benchmark found.
- Unbounce's most recent report was not read directly; the 6.6% figure is from the 2024 edition.
- LocaliQ does not publish methodology detail on the page (date range and sample size came from the WordStream snippet).

## 5. Budget, learning period, geo-targeting, schedule, devices and spam

### Takeaway
There is no official minimum budget, but at these click prices a few dollars a day cannot produce enough clicks to judge anything; the practical floor is whatever buys a meaningful number of clicks per week in one country. The cheapest wins are settings: target by presence only, keep Search Partners and Display off, and judge over weeks rather than days.

### Cited Findings
- Location options (snippet of Google Help): the default is "Presence or interest" (people in, regularly in, or who have shown interest in the targeted locations); "Presence" limits ads to people in or regularly in the location. Google itself gives the example that someone reading news about Melbourne is not necessarily a customer for a Melbourne florist — [Google Ads Help: About advanced location options](https://support.google.com/google-ads/answer/1722038?hl=en)
- Google says advertisers in Travel, Real Estate and Education who moved from Presence to Presence or Interest saw 5% more conversions (Google's own figure, not those of a B2B service) — [Google Ads Help](https://support.google.com/google-ads/answer/1722038?hl=en)
- Judging period: Google advises evaluating over "2 conversion cycles or 2 weeks whichever is longer", avoiding multiple changes inside one conversion cycle, and expects a learning status of up to 7 days after a bid-strategy change (fetched) — [Google Ads Help: SMB best practices](https://support.google.com/google-ads/answer/18864413)
- Google's longer yardstick for Smart Bidding is "at least 30 conversions, such as a month or longer" (fetched) — [Google Ads Help: About Smart Bidding](https://support.google.com/google-ads/answer/7065882?hl=en)
- "Adjusting daily budgets is always safe" and takes effect immediately; Google prefers budget or target changes to pausing, since unpausing can delay recovery (fetched) — [Google Ads Help: SMB best practices](https://support.google.com/google-ads/answer/18864413)
- Spam and fake leads: one practitioner reports spam falling after disabling Search Partners (single anecdote); another source says no rigorous data proves partners cause spam and advises comparing qualified-lead rates before cutting them (both opinion) — [Web Eminence](https://webeminence.com/how-to-fix-spam-conversions-and-fake-leads-in-google-ads/); [Clixtell](https://www.clixtell.com/?p=8223)
- A trade report argues Google's filters miss fake leads and that advertisers must add their own form-level checks (snippet, title only) — [PPC Land](https://ppc.land/google-ads-filters-miss-fake-leads-so-advertisers-must-add-3-form-checks/)

### Inferences
- Budget (estimate): at roughly $6–$12 per click, $10 a day yields about 1–2 clicks a day, which will take months to show a pattern. Around $20–$30 a day for one country (about $600–$900 a month) gives roughly 50–150 clicks a month, enough to read search terms and see a handful of leads. With less than that, concentrate on one country and one or two ad groups rather than spreading across three countries.
- Duration (estimate): plan a fixed test of about 6–8 weeks or roughly 200–300 clicks before deciding; with a conversion rate near 5% that is only 10–15 leads, so judgement will rest on lead quality and search-term relevance rather than statistics.
- Geo: target the US, UK and Australia with "Presence" only, and exclude India and other non-target countries, otherwise interest-based matching can show ads to people outside the buying markets. Run each country as its own campaign (or at least check the location report) so budget and time zones can be managed separately.
- Schedule: buyers search during their own business hours; US, UK and Australian working days together cover almost the whole clock in Indian time. Rather than limiting hours at launch, run all hours for the first weeks and use the hour-of-day report; the "quote within 4–8 working hours" promise should be honoured against the buyer's expectation, so an auto-reply stating reply time by time zone helps.
- Devices: B2B service buyers often research on mobile and submit on desktop; do not exclude mobile at the start (the page scores 98 on mobile), but check conversion rate by device after the first few hundred clicks.
- Spam control already in place (Turnstile, required details field) is a good base; adding a work-email preference, a honeypot field, and marking junk leads so they are never uploaded as qualified conversions are the low-cost additions.

### Gaps
- No Google-published minimum daily budget and no authoritative practitioner minimum was found; the budget figures above are my arithmetic from benchmark CPCs.
- No source found on ad scheduling across time zones for remote service sellers, or on device conversion splits for B2B lead generation.
- The Search Partners and Display Network default settings were not confirmed on a Google page in this pass.

## 6. Ad copy, assets and policy (including India-based advertiser billing)

### Takeaway
Write one or two strong responsive search ads per ad group with many distinct headlines, pin only what must always show, and back every claim in the ad with the same claim on the landing page. For an India-based account, expect 18% GST on top of ad spend and a business-type payments profile with advertiser verification.

### Cited Findings
- Responsive search ads: Google recommends at least two RSAs rated "Good" or "Excellent" per ad group, varied headline lengths, and as many unique headlines and descriptions as possible because more assets allow closer matching to queries (snippet) — [Google Ads Help: best practices for responsive search ads](https://support.google.com/google-ads/answer/6167122?hl=en); [About responsive search ads](https://support.google.com/google-ads/answer/7684791?hl=en)
- Pinning "reduces the overall number of headlines or descriptions that can be matched", "isn't recommended for most advertisers" and can lower Ad Strength; it is intended for text that must always appear (snippet) — [Google Ads Help](https://support.google.com/google-ads/answer/6167122?hl=en)
- Google's SMB page says to supply a wide range of high-quality assets, aim for a higher Ad Strength, and allow 1–2 days for new or edited ads to be reviewed (fetched) — [Google Ads Help: SMB best practices](https://support.google.com/google-ads/answer/18864413)
- Claims policy: Google's misrepresentation rules cover false, misleading or unrealistic claims (its example: guaranteeing top placement in Google organic results); testimonials or endorsements implying typical results should link to third-party verification or carry clear disclaimers (snippet) — [Google Ads policy: Unreliable claims](https://support.google.com/adspolicy/answer/15936857?hl=en); [False, misleading, or unrealistic claims](https://support.google.com/adspolicy/answer/6086777?hl=en); [Misrepresentation](https://support.google.com/adspolicy/answer/6020955?hl=en)
- When referencing another brand in ads, Google's guidance is to follow its trademark policy (snippet) — [Google Ads policy](https://support.google.com/adspolicy/answer/6020955?hl=en)
- India GST (Google Payments Center, snippet): CGST 9% + SGST 9% when the bill-to state matches Google's bill-from state, otherwise IGST 18% — [Google Payments Center: GST on purchases](https://support.google.com/paymentscenter/answer/7398224?hl=en-IN)
- India verification (Google Ads policy, snippet): the payments profile account type must be "Business"; the end advertiser is the one verified; Google emails the verification status within 5 business days of review — [Google Ads policy: Google Ads India](https://support.google.com/adspolicy/answer/10055043?hl=en)
- Third-party tax guides say 2% TDS may apply to advertising payments for businesses whose books are tax-audited, and discuss reverse charge where a foreign Google entity bills (not official Google guidance; confirm with an accountant) — [ClearTax](https://cleartax.in/s/gst-tds-google-ads); [SAG Infotech](https://blog.saginfotech.com/gst-tds-rate-promotion-google-ads)
- A third-party site says verification typically takes 2–4 weeks (unconfirmed) — [ProductGrowth](https://productgrowth.in/tools/marketing/google-ads/)

### Inferences
- Headlines that fit this offer and its proof (for the writer to adapt): "Freelance Webflow Developer", "Hire a Webflow Developer", "Fixed Quote in 4–8 Working Hours", "2 Free Design Options First", "Builds From $500 a Week", "Figma to Webflow, Done Right", "Top Rated Plus on Upwork", "60+ Projects Delivered". Each must fit Google's 30-character headline limit when finalised.
- "Top Rated Plus" and "100% Job Success" are third-party status claims. They are true per the audit and shown on the landing page, which is what the unreliable-claims policy asks for; keeping a visible link to the Upwork profile on the landing page is the safest support. Avoid superlatives such as "best" or "#1" that cannot be verified.
- Prices in ads must match the landing page exactly ($1,200, $500/week, $99/month are published there). "Free design options" must be described on the page as it is in the ad.
- "Webflow" and "Upwork" are other companies' trademarks; descriptive use by a service provider is common but can trigger a limited or disapproved status, so have alternative headlines ready.
- Assets worth adding at launch (inference from general practice): 4–6 sitelinks to real sections or pages (work, pricing, process, FAQ, contact), 6–8 callouts (fixed quote, pay 50% after design approval, replies within working hours), structured snippets for services (Figma to Webflow, migration, redesign, care plan), a price asset mirroring the three published prices, and the business name and logo once verification is complete. The thin site (two content pages) limits distinct sitelink destinations; anchor links to page sections are the practical workaround.
- Budget in rupees should include the 18% GST on top of the intended ad spend.

### Gaps
- No Google Help page on sitelinks, callouts, structured snippets, price assets or image assets was read in this pass; asset counts and limits above are general practice and should be checked in the account.
- No policy text found that directly addresses third-party marketplace badges such as Upwork's "Top Rated Plus" or how "Webflow" as a trademark is treated for resellers and service providers.
- Payment method options and automatic vs manual payments for Indian Google Ads accounts in 2026 were not found on an official page; nor was the current treatment of international card mandates.
- Whether GST is charged by Google India on the invoice or self-assessed under reverse charge depends on the billing entity and was not confirmed.

## 7. Landing page requirements for ads

### Takeaway
The page is technically ready (fast, single form, clear offer, proof), but its headline and title do not echo what people will type, and the conversion is not yet wired to Google Ads. Message match is the main on-page gap; a separate page per ad group is desirable but not required for a first test.

### Cited Findings
- Quality Score has three components, each rated above average, average or below average: expected click-through rate, ad relevance, and landing page experience. It is a 1–10 keyword-level diagnostic and, per Google, not itself an input to the auction; bids do not affect it — [Google Ads Help: About Quality Score](https://support.google.com/google-ads/answer/6167118?hl=en)
- Google's suggested fixes: match ad copy to search terms, keep messaging consistent from ad to landing page, and improve page load speed (snippet) — [Google Ads Help: Using Quality Score to improve performance](https://support.google.com/google-ads/answer/6167130)
- First-party audit (not web research): /webflow scores 98 mobile performance with a 2.0 s LCP; its h1 is "Your Webflow site, built faster." and its title is "AI-Assisted Webflow Development · Pankaj Kumar", neither containing "Webflow developer", "freelance" or "hire"; the form has 4 fields plus project-type pills and Turnstile; the site has only two content pages and no dedicated page per ad group; no AW- tag exists — local file `/Users/pankajkumar/Code Work/My-Portfolio/research_notes/SEO ranking and inquiry growth plan/live_site_audit.md`
- Landing page conversion medians for context: 6.6% across industries in Unbounce's 2024 report — [Unbounce](https://unbounce.com/conversion-benchmark-report/)

### Inferences
- "Campaign ready" checklist for the page: (1) headline or sub-headline that repeats the searched phrase ("Freelance Webflow developer" / "Hire a Webflow developer"); (2) the offer from the ad visible without scrolling (fixed quote in 4–8 working hours, two free design options); (3) one primary action (the form), with WhatsApp and email as secondary; (4) prices and proof matching the ad word for word; (5) Google Ads conversion firing on the thank-you page and tested with a real submission; (6) consent banner passing ad consent signals for UK visitors; (7) privacy page mentioning advertising cookies.
- One page can serve the hire/freelance/expert ad groups if the headline is adjusted. "Figma to Webflow", "migration" and "maintenance" are different promises; sending those clicks to a generic page weakens ad relevance and landing page experience. A light variant per theme (same layout, different headline, intro and first proof item) is the low-effort answer once the first ad group proves the economics.
- Dedicated ad landing pages that duplicate /webflow should be noindexed or canonicalised to avoid thin duplicate content competing in organic search.
- Page speed is already well above what Quality Score needs; no further speed work is required for ads. Removing the unused Ecommerce and User Accounts scripts noted in the audit is optional tidying.

### Gaps
- No source read in this pass that quantifies the conversion gain from dedicated landing pages or from message match.
- No Google statement found on whether one page per ad group is required; it is not, as far as the Quality Score documentation shows.

## 8. Alternatives: Microsoft Ads, LinkedIn, Meta, Reddit, retargeting

### Takeaway
Microsoft Ads is the only alternative that shares search intent and can be cloned from the Google campaign at little effort, though the popular "much cheaper clicks" claim is not reliably sourced. LinkedIn, Meta and Reddit reach people who are not looking for a developer and need larger budgets or looser lead definitions; retargeting is technically possible from 100 users but will be too small to matter early on.

### Cited Findings
- Microsoft CPC: a 2026 statistics review states no current independent benchmark compares Microsoft and Google click prices like for like, and removed the widely repeated "33% lower CPC" claim because it could not be traced to an original report. Other roundups quote about $1.54 for Microsoft versus $2.69–$4.22 for Google, from different datasets and years (snippet) — [Searchlab](https://searchlab.nl/en/statistics/microsoft-ads-statistics-2026); [Improvado](https://improvado.io/blog/bing-ads-vs-google-ads)
- LocaliQ's 2026 benchmark figures pool Google Ads and Microsoft Ads data, so they do not show a difference between the two — [LocaliQ](https://localiq.com/blog/search-advertising-benchmarks/)
- Microsoft import: Microsoft Advertising can import Google Ads campaigns, with an advanced import to choose items and associate UET tags; conversion goals are imported by default, while custom and remarketing lists need manual transfer (snippets; the Search Engine Land piece is from 2024) — [Microsoft Learn: Google Ads import](https://learn.microsoft.com/en-us/advertising/guides/google-ads-import); [Search Engine Land](https://searchengineland.com/microsoft-ads-google-conversion-goal-imports-443000)
- Microsoft tracking: a UET tag is the prerequisite for conversion tracking and remarketing, and one tag serves both (snippet) — [Microsoft Learn: Universal Event Tracking](https://learn.microsoft.com/advertising/guides/universal-event-tracking)
- Microsoft remarketing lists were reported to need a minimum of 300 users before ads serve (from a truncated snippet; an older 2017 answer says 1,000) — [Microsoft Advertising Help](https://help.ads.microsoft.com/apex/index/3/en/56935)
- LinkedIn minimums: $10 daily minimum, $100 lifetime minimum for new campaigns, $2 minimum bid (snippet; LinkedIn's own page plus third-party guides) — [LinkedIn Marketing Solutions](https://business.linkedin.com/advertise/ads/best-practices/maximize-your-budget); [Stackmatix](https://www.stackmatix.com/blog/linkedin-ads-cost)
- LinkedIn CPC: third-party 2026 estimates range from $2–$6 to $4.50–$12; Search Engine Land data put LinkedIn's blended CPC at $11.12 versus Google's blended $5.45 and non-branded Google search at $12.48. Guides commonly suggest $3,000–$5,000 a month for a meaningful test (snippets, opinion) — [Search Engine Land](https://searchengineland.com/linkedin-ads-cpc-benchmarks-how-costs-compare-with-google-ads-481010); [Postiv](https://postiv.ai/blog/linkedin-advertising-costs); [Stackmatix](https://stackmatix.com/blog/linkedin-ads-cost-guide-2026)
- Meta lead ads: Meta claims instant forms gave 20% lower cost per qualified lead than website forms in its own test; an independent test by Jon Loomer found instant forms cheaper with about the same quality rate (29.1% vs 29.0% "quality"; $7.03 vs $13.01 per quality lead), but for an email-list offer rather than B2B services. A B2B practitioner says instant-form leads tend to be lower quality unless friction is added (opinion) — [Meta](https://projecter.workplace.com/business/news/create-more-valuable-leads-than-ever-with-metas-instant-forms); [Jon Loomer](https://www.jonloomer.com/testing-quality-leads/); [Flighted](https://www.flighted.co/blog/meta-lead-ads-instant-forms-guide)
- Reddit: $5 daily minimum for self-serve campaigns; third-party B2B CPC estimates of roughly $0.50–$4.00; agencies say $5 a day is too small to learn from and suggest $1,500–$3,000 for a B2B test (third-party, not Reddit's documentation) — [Stackmatix](https://www.stackmatix.com/blog/reddit-ads-minimum-spend); [Directive](https://directiveconsulting.com/blog/reddit-ads-cost-b2b-2026/)
- Google retargeting sizes (fetched): a data segment needs at least 100 active visitors or users within the last 30 days to serve on Display, Search and YouTube; the same applies to customer lists uploaded or refreshed after 1 February 2024 — [Google Ads Help: About your data segments](https://support.google.com/google-ads/answer/2472738?hl=en)

### Inferences
- Order of consideration: Google Search first; then import the same campaign into Microsoft Ads once the Google version shows which keywords produce leads (desktop, business-hours audience fits B2B, and setup cost is small). Do not expect a known percentage saving.
- LinkedIn is the only platform that can target by job title and company size, but its minimum practical test budget is several times this offer's top price, so it makes sense only for retargeting or for a higher-value offer.
- Meta and Reddit generate interest rather than capture it; for a custom service with a quote-based sale they are better suited to retargeting site visitors or promoting case-study content than to cold lead forms.
- Retargeting: with ads buying perhaps 50–150 visits a month plus low organic traffic, a 100-user list will fill slowly and, for UK visitors, only from those who grant ad consent. Create the audiences at launch so they accumulate, but do not budget for retargeting until the lists reach a few hundred users.

### Gaps
- No reliable, dated, like-for-like Microsoft vs Google CPC comparison exists in the sources found.
- Microsoft Advertising minimum budget, and its remarketing minimum list size, were not confirmed on a fully read official page.
- LinkedIn and Reddit cost figures are third-party estimates; neither platform's official pricing documentation was read directly.
- No source found on Meta or Reddit performance for freelance web-development services specifically.
