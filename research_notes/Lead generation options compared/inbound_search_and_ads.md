# Inbound search (SEO, AEO/AI search, content) and paid ads as lead channels for a solo freelance web developer site (2025–2026)

Context: pankajbuilds.com is a home page plus one Webflow service page and no blog. It sells Webflow, WordPress and Framer builds, migrations, and AI-built MVPs to US/UK/AU buyers. Nothing below is measured data about this site. Every number comes from third-party studies or platform docs.

Source-type legend: [Independent] means academic, non-profit or neutral panel research. [Vendor] means an SEO, ad-tech or consent vendor with a commercial interest. [Platform] means Google, Microsoft or LinkedIn documentation. [Regulator] means the ICO.

## 1. How AI Overviews and AI Mode affected click-through, what drives AI citations, and whether llms.txt matters

### Takeaway
Every 2025–2026 study finds lower organic CTR when an AI Overview appears. The estimates range from about a 35% to a 61% relative drop, and nearly all of them measure informational queries, not commercial "hire a developer" queries. AI-citation visibility correlates most strongly with off-site brand mentions (web, YouTube), not backlinks or site-level tricks. The evidence says llms.txt has no measurable effect.

### Cited Findings
- [Vendor] Ahrefs, update published Feb 2026 using December 2025 data on 300k keywords: when an AI Overview is present, average CTR for the top-ranking page is 58% lower. The original 2025 study put the figure at 34.5%. Both compare informational keywords with and without an AIO. — [Ahrefs: AI Overviews Reduce Clicks by 58%](https://ahrefs.com/blog/ai-overviews-reduce-clicks-update/); [Business Wire/Morningstar release](https://www.morningstar.com/news/business-wire/20260518322756/new-research-googles-ai-overviews-now-cost-websites-58-of-their-clicks)
- [Vendor] Seer Interactive, Nov 2025, 3,119 informational queries: organic CTR on queries with an AIO fell 61% from mid-2024, from 1.76% to 0.61%. Brands cited inside the AIO got 35% more organic clicks and 91% more paid clicks than brands not cited. Seer says it cannot prove the citation causes the lift. — [MediaPost summary of Seer](https://www.mediapost.com/publications/article/410452/google-ai-overviews-drive-ctrs-down.html?edition=140561)
- [Independent] Pew Research Center, 2025, browsing data from about 900 US adults: users clicked a traditional result 8% of the time when an AIO appeared, versus 15% when none did. About 1% of visits involved clicking a link inside the AI summary. Google disputed the methodology. — [Yahoo/Tech coverage of Pew](https://tech.yahoo.com/ai/articles/people-click-links-less-frequently-224600776.html); [Search Engine Land](https://searchengineland.com/google-sge-ai-overviews-ctr-454428)
- [Vendor] Similarweb: zero-click Google searches rose from 56% to 69% between the May 2024 AIO launch and May 2025. Organic visits fell from more than 2.3B at the mid-2024 peak to under 1.7B. — [Search Engine Roundtable](https://www.seroundtable.com/similarweb-google-zero-click-search-growth-39706.html)
- [Vendor] Ahrefs, 75k brands, AI Overviews only: branded web mentions had the highest correlation with AIO visibility (0.664). Branded anchors scored 0.527, branded search volume 0.392, backlinks 0.218 and branded ad traffic about 0.216. Brands in the top quartile for mentions averaged 169 AIO mentions, versus 14 for the next quartile. About 26% of brands had zero mentions. Ahrefs notes these are correlations, not causes. — [Ahrefs AIO brand correlation](https://ahrefs.com/blog/ai-overview-brand-correlation/)
- [Vendor] Ahrefs, Dec 12 2025, ChatGPT plus AI Mode plus AI Overviews: YouTube mentions had the strongest correlation with AI visibility (about 0.737). Branded web mentions stayed strongly correlated, more so for AI Mode. The three assistants overlap heavily in the brands they name. — [Ahrefs AI brand visibility correlations](https://ahrefs.com/blog/ai-brand-visibility-correlations)
- [Vendor] SE Ranking, Nov 2025, about 300k domains: about 10% of domains had llms.txt. Neither the model nor simple correlation tests found a link to AI citation frequency, and removing the variable slightly improved model accuracy. — [Search Engine Journal](https://www.searchenginejournal.com/llms-txt-shows-no-clear-effect-on-ai-citations-based-on-300k-domains/561542/); [SE Ranking](https://seranking.com/blog/llms-txt/)
- [Vendor] Ahrefs, May 2026 data, 137k domains: 97% of the roughly 38k domains with a valid llms.txt got no requests for it that month. — [Ahrefs llms.txt study](https://ahrefs.com/blog/llmstxt-study/)
- [Vendor] Log-file tests in the Optimizely roundup: Otterly saw 84 of 62,100+ AI bot visits (about 0.1%) touch llms.txt over 90 days. Limy saw 408 direct requests out of 500M+ AI bot visits. The same roundup cites Google's Gary Illyes saying in July 2025 that Google does not support llms.txt. — [Optimizely: Does llms.txt work?](https://www.optimizely.com/field-notes/articles/does-llms-txt-work/)
- [Vendor] Search Atlas, 13,911 domains: the strongest link between llms.txt and AI visibility was weak (r = −0.132 for mentions). — [Search Atlas](https://searchatlas.com/blog/limits-of-llms-txt-for-ai-search-citation-study/)

### Inferences
- The CTR studies cover informational queries. A site like this one ranks or advertises mostly on commercial-intent queries ("hire webflow developer", "framer to webflow migration"), and the drop there is not well measured. Expect a smaller but real squeeze, plus more clicks going to ads and directories.
- The citation correlations point to off-site work: mentions on Webflow/Framer expert directories, Clutch-style listings, YouTube, podcasts and community posts. These look more likely to drive AI-answer visibility for a new small domain than on-site changes.
- Adding llms.txt is cheap and harmless, but the data does not support claiming it as a visibility lever.

### Gaps
- I found no study isolating AIO or AI Mode CTR for B2B service or hiring queries, and no Similarweb figure specific to AI Mode click rates. Unverified headlines mentioned a 0.9% CTR for AIO plus AI Mode, but I could not trace a methodology, so I left the number out.
- I found no independent, non-vendor study on what drives ChatGPT or Perplexity citations. All the correlation data comes from Ahrefs.
- Reviews and structured data (schema) as citation drivers: no rigorous 2025 study found in this pass.

## 2. Per-service landing pages vs one page, comparison and programmatic pages, and realistic time to rank for a new domain

### Takeaway
Google does not require one page per service. The case for service-specific pages ("Webflow development", "Framer to Webflow migration", "WordPress to Webflow migration") rests on practitioner consensus about keyword and intent targeting, not controlled studies. Ranking odds for any new page are low and slow: per Ahrefs, only 1.74% of new pages reached the top 10 within a year.

### Cited Findings
- [Vendor] Ahrefs, May 2025 update of its 2017 study: of 1M random URLs first seen in Sept 2023, only 1.74% reached the top 10 within a year, down from 5.7% in 2017. 72.9% of top-10 pages are more than 3 years old, versus 59% in 2017. Of pages that did reach the top 10, 40.82% got there within a month. Low-volume keywords rank faster than high-volume ones. — [Ahrefs: How long does it take to rank](https://ahrefs.com/blog/how-long-does-it-take-to-rank/)
- [Vendor/practitioner] Ahrefs argues that giving separate pages a dedicated keyword focus is often more effective, while noting one page can target several keywords. — [Ahrefs](https://ahrefs.com/blog/?p=159106)
- [Vendor] HubSpot says single-page sites can rank for branded, local or highly specific niche queries but are limited to one title tag and structure. — [HubSpot](https://blog.hubspot.com/website/single-page-vs-multiple-page-website)
- [Practitioner] Agency commentary notes that Google's documentation does not prescribe a page per service and stresses people-first content, descriptive titles and internal links. — [Programming Insider](https://programminginsider.com/why-service-pages-often-matter-more-than-another-blog-post/); [Rank Math](https://rankmath.com/blog/service-page-seo/)

### Inferences
- With only one service page, the site has one title tag and URL for each intent cluster. Separate pages for migrations (Framer→Webflow, WordPress→Webflow), WordPress builds, Framer builds and AI MVPs would give each long-tail, lower-volume query its own target. Per Ahrefs, those low-volume queries are the ones that rank fastest.
- Comparison pages ("Webflow vs WordPress", "Webflow vs Framer") compete with Webflow's and Framer's own pages and with large publishers. Given the age and authority skew in Ahrefs' data, a new small domain should expect 6–12+ months before meaningful rankings. Comparison pages are also informational and likely to get AI Overviews, so the CTR losses in section 1 apply.
- Programmatic page sets, such as many city or industry variants, carry thin-content risk under Google's helpful-content and scaled-content guidance. No evidence was found that they work for a solo freelancer.

### Gaps
- I found no controlled study comparing service-page versus single-page outcomes for freelancers or agencies. All the evidence is practitioner opinion.
- I found no data on ranking time specifically for comparison or migration pages on new domains.
- I found no keyword-volume data for "framer to webflow migration" and similar terms. This needs Keyword Planner, Ahrefs or Semrush.

## 3. Case studies as SEO and conversion assets

### Takeaway
B2B surveys consistently rank case studies among the most-valued content formats, but they measure preference, not proven conversion lift. I found no study quantifying the SEO value of case studies for freelancers.

### Cited Findings
- [Vendor/trade media] Demand Gen Report 2025 Benchmark Survey: 57% chose case studies as their top content format. The figure comes from the summary snippet and was not checked against the full report. — [Demand Gen Report 2025 benchmark](https://www.demandgenreport.com/blog/the-2025-demand-generation-benchmark-survey-scaling-personalization-optimizing-operations-tying-strategy-to-revenue-in-2025/49804/)
- [Trade media] Demand Gen Content Preferences Survey: 43% of decision-makers found research reports most valuable, followed by case studies (40%) and webinars (40%). The date is unclear and may predate 2025. — [MediaPost](https://www.mediapost.com/research/495/b2b-buyers-favor-marketing-content-backed-by-research)
- [Platform-commissioned] A Google B2B Buyer Journey report (Oct 2025) says 60% of B2B buyers use AI tools during purchasing. — [Google/NRG B2B Buyer Journey Oct 2025](https://www.nrgmr.com/resources/Google%20B2B%20Buyer%20Journey_October_2025.pdf)

### Inferences
- Case-study pages do two jobs. They are indexable pages for long-tail queries (for example "[industry] webflow site case study" or "framer to webflow migration example"), and they give AI assistants named, third-party-verifiable proof to cite. Given the AI-tool usage figure, the second job may matter more.

### Gaps
- I found no study quantifying conversion-rate lift from case studies on service sites, and no data on case studies as a ranking factor.

## 4. Google Ads for "webflow developer" / "hire webflow developer": CPCs, conversion rates, budgets, and tracking

### Takeaway
I could not find a published CPC for "webflow developer" in the US, UK or AU. It has to come from Keyword Planner. The closest benchmark is WordStream/LocaliQ's Business Services category: about $5.58 CPC and $103.54 CPL in 2025, which is US data. Smart Bidding needs steady conversion volume that a solo lead-gen account will struggle to supply. Ads to UK visitors also need consent mode v2 for remarketing, personalization and enhanced conversions.

### Cited Findings
- [Vendor] WordStream/LocaliQ 2025, 16,000+ US campaigns from Apr 2024 to Mar 2025, all industries: CTR 6.66%, CPC $5.26, conversion rate 7.52%, CPL $70.11. Search Engine Land also reports $5.42 CPC, an internal inconsistency. — [WordStream 2025 benchmarks](https://www.wordstream.com/blog/2025-google-ads-benchmarks); [Search Engine Land](https://searchengineland.com/google-ads-costs-rising-but-conversion-rates-improved-in-2025-477927)
- [Vendor, secondary] Business Services 2025: CPC $5.58 and CPL $103.54 per WhatConverts citing WordStream. CTR was 5.56%, among the lowest of any industry. I did not find the Business Services conversion rate. — [WhatConverts](https://www.whatconverts.com/?p=34419); [WordStream](https://www.wordstream.com/blog/google-ads-benchmarks-2025)
- [Vendor] WordStream 2026, 13,000+ campaigns from Apr 2025 to Mar 2026: overall conversion rate 8.18%. Business Services conversion rate fell 5.65% year over year. — [WordStream 2026 benchmarks](https://wordstream.com/blog/2026-google-ads-benchmarks)
- [Vendor] Semrush cross-industry average CPC: $2.69 on Search. It is not specific to developer terms. — [Semrush](https://www.semrush.com/blog/google-ads-cost)
- [Platform] Smart Bidding can optimize toward offline conversion imports. Google recommends daily uploads and warns that upload delays hurt performance. When you move to a lower-funnel goal, expect about 2 weeks or 3 conversion cycles of learning and a higher CPA target. — [Google Ads: Setting smarter search bids](https://support.google.com/google-ads/answer/10970825?hl=en); [Google Ads: change conversion goal](https://support.google.com/google-ads/answer/15815830)
- [Platform] Google recommends Maximize conversions over Target CPA where it is available. From June 2026, "Maximize conversions with a Target CPA" is renamed "Target CPA". — [Google Ads: About Maximize conversions](https://support.google.com/google-ads/answer/7381968?hl=en)
- [Trade media] The practitioner heuristic for Target CPA is about 30 conversions in 30 days. This is not a Google requirement. — [Search Engine Journal](https://searchenginejournal.com/the-lead-gen-smart-bidding-spectrum-how-to-balance-data-density-and-lead-quality/599337)
- [Platform] Google's guidance suggests Enhanced Conversions for Leads to connect CRM outcomes, importing all funnel steps, and marking only the deepest step as Primary. — [Google Business: offline and value bidding](https://business.google.com/uk/accelerate/bites/offline-and-value-bidding-unlock-high-value-business-growth/)
- [Platform] Sites with EEA users that use Google tags must collect consent and pass consent signals to keep measurement, ad personalization and remarketing. — [Google Ads Help: consent mode updates for EEA](https://support.google.com/google-ads/answer/13695607?hl=en)
- [Vendor] Google's EU user consent policy also covers the UK and Switzerland. Consent mode v2 added `ad_user_data` (which gates enhanced conversions and tag-based conversion data) and `ad_personalization` (which gates remarketing). It was enforced from March 2024. — [Search Engine Journal](https://www.searchenginejournal.com/consent-mode-v2-google-shares-shares-key-details-for-advertisers/508623/); [Cookie-Script](https://cookie-script.com/guides/enhanced-conversions-and-consent-mode)

### Inferences
- Illustrative arithmetic, not a forecast: at roughly the Business Services CPL of $100, a $1,000/month budget buys on the order of 10 leads. Generic averages likely understate CPCs for "hire X developer" terms, where agencies and marketplaces such as Upwork, Toptal and Webflow's Experts directory bid. A useful test budget probably sits in the low thousands of dollars per month per market for at least 2–3 months.
- A solo freelancer will rarely reach 30 lead conversions a month. Manual CPC or Maximize clicks, with GA4 key events (form submit, Calendly booking) imported as conversions, is the realistic starting setup. Offline import of "qualified call" or "won deal" outcomes only helps once volume exists.
- UK traffic needs a CMP wired to consent mode v2 before the conversion data is complete. US and AU traffic is not subject to Google's EU user consent policy.

### Gaps
- No Keyword Planner CPCs for "webflow developer", "hire webflow developer" or "webflow agency" by US, UK or AU. They are not published anywhere I could find, and someone needs to pull them from Keyword Planner, Semrush or Ahrefs.
- No UK or AU Google Ads benchmarks. WordStream covers US campaigns only.
- No published Google minimum budget. I found only practitioner heuristics.
- The WordStream 2026 page returned 403, so I could not fetch the full Business Services table.

## 5. LinkedIn Ads costs and viability for a solo dev; value and consent requirements for LinkedIn Insight Tag and Meta Pixel retargeting

### Takeaway
LinkedIn benchmarks vary widely by source, at roughly $5–$11 CPC, $35–$70 CPM and about 0.5% CTR. Retargeting audiences need at least 300 matched members, and in the EEA/UK they are shrunk by member opt-in and site consent. For a low-traffic two-page site, LinkedIn and Meta retargeting pools will likely be too small to be useful.

### Cited Findings
- [Vendor roundups, mixed methods] LinkedIn CTR is about 0.44%–0.65% for sponsored content, with a median around 0.52%. CPC is about $5–$8 globally, $8–$10 in the US, and one agency reported a blended $11.12. CPM is about $35–$70, with figures of $37.90, $51.25 median and $68.62. CPL is about $128. — [Closely](https://blog.closelyhq.com/linkedin-ad-benchmarks-cpc-cpm-and-ctr-by-industry); [WebFX](https://www.webfx.com/blog/social-media/linkedin-benchmarks/); [Improvado CPM](https://improvado.io/benchmarks/linkedin-ads/cpm); [Search Engine Land LinkedIn vs Google CPC](https://searchengineland.com/linkedin-ads-cpc-benchmarks-how-costs-compare-with-google-ads-481010); [ClickMinded 2026](https://www.clickminded.com/linkedin-ads-benchmarks/)
- [Platform] A LinkedIn Matched Audience segment needs at least 300 members before it can run. — [LinkedIn Help: Matched Audiences best practices](https://www.linkedin.com/help/lms/answer/106247)
- [Platform] LinkedIn matches only members who opted in through its consent interstitial or ad settings, so Matched Audience sizes may be limited in the EEA and Switzerland. — [LinkedIn Help: data collection for Matched Audiences](https://www.linkedin.com/help/lms/answer/81195)
- [Platform] LinkedIn's Insight Tag help page states that some tag data collection applies only to traffic from outside the EU/EEA, Quebec and UK. The exact scope was unclear in search results and should be checked on the page. — [LinkedIn Help: Insight Tag](https://www.linkedin.com/help/lms/answer/a489169)
- [Vendor] Consent vendors say LinkedIn conversion tracking must stay off by default in the EU until the visitor consents. — [Cookie-Script LinkedIn checklist](https://cookie-script.com/guides/linkedin-insight-tag-and-conversions-api-a-consent-checklist-for-b2b-teams); [UniConsent](https://www.uniconsent.com/advertisers/linkedin-ads-consent)
- [Regulator] The UK DUAA statistical-purposes exception does not cover online advertising or analytics used to track users. Advertising pixels such as Meta Pixel and LinkedIn Insight Tag therefore still need consent for UK visitors. — [ICO slides: "Mind your banners"](https://ico.org.uk/media2/mufgyf25/mind-your-banners-the-icos-approach-to-sats.pdf); [Osborne Clarke](https://marketinglaw.osborneclarke.com/advertising-regulation/new-exceptions-explained-in-ico-final-guidance-on-storage-and-access-technologies-could-online-advertising-be-next/)

### Inferences
- At $100+ CPLs, and with LinkedIn CPCs at or above Google's, a solo dev spending a few hundred dollars a month gets very few clicks on LinkedIn. Organic LinkedIn posting plus Google Search intent is the cheaper path.
- Retargeting needs 300+ matched visitors per platform, and UK visitors only count if they consent. Pixels are only worth installing once monthly traffic is in the thousands. Even then they mean a consent banner and a privacy policy update.

### Gaps
- No LinkedIn data specific to freelancer or web-dev-services advertisers, and no figures by country (US, UK, AU).
- No 2025 Meta retargeting benchmarks for B2B services were gathered in this pass. Meta Pixel consent rules come from the ICO and DUAA findings above, not from Meta's own docs.

## 6. Privacy compliance: GA4 + Microsoft Clarity consent for UK/EU visitors, privacy policy needs, and consent mode v2 effect on measurement

### Takeaway
Yes. Since Oct 31 2025, Clarity enforces consent signals for EEA, UK and Swiss visitors. Without a consent signal it sets no cookies and limits features. In its default setup, GA4 most likely still needs consent for UK visitors, because the ICO's new statistical exception excludes tools whose provider reuses the data. A CMP banner covering both tools, plus a privacy and cookie policy, is the safe baseline for UK/EU traffic.

### Cited Findings
- [Platform] Microsoft Clarity began enforcing consent signals on Oct 31 2025 for visits from the EEA, UK and Switzerland. — [Clarity blog: cookie consent update](https://clarity.microsoft.com/blog/clarity-cookie-consent-update/)
- [Platform] Clarity's docs say first- and third-party cookies are set only after a valid consent signal is received. Without consent, recordings and funnels may be limited. Consent Mode is on by default for EEA, UK and CH users. Consent can be passed through the Clarity Consent API, a supported CMP, or Google Consent Mode, and stays valid for up to 9 months. — [Microsoft Learn: Clarity consent management](https://learn.microsoft.com/en-us/clarity/setup-and-installation/consent-management); [Microsoft Learn: Clarity consent mode](https://learn.microsoft.com/en-gb/clarity/consent-mode)
- [Vendor] Usercentrics says companies using Clarity with EEA, UK or CH visitors must use a CMP that integrates with it. Microsoft lists a CMP as only one option. — [Usercentrics](https://usercentrics.com/knowledge-hub/microsoft-clarity-consent-signal-enforcement/)
- [Regulator/legal] The UK Data (Use and Access) Act 2025 added a statistical-purposes exception for analytics cookies, under ICO guidance. It requires aggregated data, clear information and an easy opt-out. It does not cover advertising or tracking, profiling or monitoring individuals. Third-party providers qualify only if they do not reuse or pool the data. — [ICO slides](https://ico.org.uk/media2/mufgyf25/mind-your-banners-the-icos-approach-to-sats.pdf); [Hunton](https://www.hunton.com/privacy-and-cybersecurity-law-blog/uk-ico-publishes-guidance-on-storage-and-access-technologies); [Brodies](https://brodies.com/insights/ip-technology-and-data/storage-and-access-technologies-ico-publishes-updated-guidance-on-the-use-of-cookies-and-other-tracking-technologies/)
- [Vendor] Default Google Analytics may not meet the exception because Google can use the data for its own purposes. — [Cookie-Script](https://cookie-script.com/guides/when-can-uk-websites-use-analytics-without-cookie-consent)
- [Platform] Google's EU user consent policy and consent mode v2 apply to measurement, personalization and remarketing for EEA users, and per vendor sources also for UK and CH users. Without signals, those features are lost for those users. — [Google Ads Help](https://support.google.com/google-ads/answer/13695607?hl=en); [Search Engine Journal](https://www.searchenginejournal.com/consent-mode-v2-google-shares-shares-key-details-for-advertisers/508623/)

### Inferences
- Clarity's session recordings are an individual-level behavioral tool, so they almost certainly fall outside the UK statistical exception. Clarity has to wait for consent for UK visitors.
- GA4 could run cookieless before consent if consent mode is in advanced mode (pings only, with Google's modelling filling gaps). The cleaner option is to load GA4 only after consent for UK/EU visitors. Either way, reported UK conversions will undercount.
- The privacy policy should name GA4, Clarity, any ad pixels, the form or booking tool, purposes, retention, and how to withdraw consent. ICO conditions also require clear information and an opt-out even for exempt analytics.

### Gaps
- The exact share of UK visitors who accept analytics cookies, and so the measurement loss, was not found for 2025–2026.
- AU (Privacy Act) and US state-law (e.g. CCPA/CPRA) requirements for these tools were not researched in this pass.
- I did not fetch the ICO's final storage-and-access guidance page directly. ICO-sourced points come from its slide deck and law-firm summaries.
