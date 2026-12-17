# What a new, small freelance web developer site needs to get indexed and rank on Google (2025–2026)

Research date: 2026-12-17. Verification key used below: **[fetched]** = I opened the page and read it; **[snippet]** = taken from a search-result summary only, page not opened (treat as less certain). Older sources are flagged with their year.

## 1. Indexing: how to get new/changed pages indexed, how long it takes, and why a small new site gets "Crawled – currently not indexed"

### Takeaway
Submit the sitemap, request indexing once per URL in Search Console's URL Inspection tool, then wait: Google says crawling takes "a few days to a few weeks" and gives no guarantee. On a new site, non-indexing is most often Google's quality systems not yet being convinced by the site as a whole, not a technical fault, and Google's stated remedy is quality over quantity.

### Cited Findings
- Two official ways to request (re)crawl: URL Inspection tool for a few URLs (owner/full user needed, subject to a quota) and sitemap submission for many URLs. [fetched] — [Google: Ask Google to recrawl your URLs](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl)
- "Crawling can take anywhere from a few days to a few weeks." [fetched] — [Google: Ask Google to recrawl](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl)
- "Requesting a recrawl multiple times for the same URL won't get it crawled any faster." [fetched] — [Google: Ask Google to recrawl](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl)
- "Requesting a crawl does not guarantee that inclusion in search results will happen instantly or even at all." [fetched] — [Google: Ask Google to recrawl](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl)
- SEO changes in general: "Some changes might take effect in a few hours, others could take several months"; Google suggests waiting "a few weeks" before judging a change. [fetched] — [Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- Links drive discovery: "the vast majority of the new pages Google finds every day are through links." [fetched] — [Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- John Mueller (Bluesky, ~10 Nov 2026), replying to an owner of a new site whose Request Indexing attempts were failing: "it can take time for the systems to understand the unique value of it all" and it is "good to make sure it's really top notch (quality over quantity)". He advised relying on normal crawling/indexing rather than the Request Indexing feature. [fetched] — [Search Engine Roundtable, 10 Nov 2026](https://www.seroundtable.com/google-new-sites-time-value-42489.html)
- Mueller (Bluesky, ~10 Nov 2026) on Crawled/Discovered – currently not indexed: "Usually this is a sign that Google's quality systems are unconvinced about your site." Also: "Just making the site smaller doesn't significantly raise the overall quality of the site." A very small share of indexed pages can mean "a severe technical issue" or that Google "just isn't convinced about your site overall." [fetched] — [Search Engine Roundtable, 11 Nov 2026](https://www.seroundtable.com/google-crawled-discovered-currently-not-indexed-42507.html)
- Google's own definition of the status: the page was crawled but not indexed; "It may or may not be indexed in the future; no need to resubmit this URL for crawling." [snippet] — quoted in [Ahrefs: Crawled – currently not indexed](https://ahrefs.com/blog/crawled-currently-not-indexed)
- In a July 2026 Google podcast exchange, Martin Splitt asked whether the status is often or only sometimes a quality sign; Mueller answered "Sometimes." Other reported causes: server capacity and technical issues. [snippet] — [Search Engine Journal](https://searchenginejournal.com/google-explains-seo-connection-of-site-quality-to-non-indexed-pages/582683); [Search Engine Roundtable](https://www.seroundtable.com/google-crawled-not-indexed-quality-ai-content-41701.html)
- Webflow: a static page is removed from the auto-generated sitemap by turning off "Sitemap indexing" in Page settings > SEO settings and republishing; blocking via robots.txt alone leaves the page in the sitemap. [snippet] — [Webflow Help: Disable search engine indexing](https://help.webflow.com/hc/en-us/articles/33961368603539)

### Inferences
- For this site (3 indexable URLs, content days old): submit `sitemap.xml` in Search Console, inspect `/` and `/webflow` and request indexing once each, then check again after 1–2 weeks. Repeating the request does nothing.
- With only two content pages, "Crawled – currently not indexed" is unlikely to be a crawl-budget issue; if it appears, the stated Google cause is site-level quality/trust, which for this site maps to thinness and no external references (audit item 9 and 11).
- The audit's `/search` URL in the sitemap (audit item 2) is a noindex page being submitted; it will surface as "Submitted URL marked 'noindex'" in Search Console. Fix with the Webflow "Sitemap indexing" toggle.
- Every new page added later (service pages, case studies) should be linked from the home page or nav, since links are Google's main discovery route.

### Gaps
- No Google-published figure for how long a brand-new domain's first pages take to be indexed; only the "days to weeks" crawl range.
- The actual index status of the site is not knowable from outside; it must be read in Search Console (Pages report and URL Inspection).
- I did not open Google's Page Indexing report help page; the status definition is quoted second-hand.

## 2. What Google's current guidance and 2024–2026 updates say matters

### Takeaway
Google's guidance rewards content made for people that shows first-hand experience and can be trusted, and its 2024–2026 spam policies target mass-produced pages, doorway pages (for example many near-identical city pages) and manipulative links. For a freelancer, real project proof and original detail are the asset; bulk AI-written pages are the risk. FAQ rich results were retired in 2026, so the site's FAQPage markup no longer earns a search feature.

### Cited Findings
**Update history (Google Search Status Dashboard, [fetched])** — [Google Search Status Dashboard: Ranking](https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history)
- 2024: March core update (from 5 Mar, 45 days) and March spam update (14 days); June spam update; August core update (19 days); November core update (23 days); December core update (6 days); December spam update (7 days).
- 2025: March core update (13 Mar, ~14 days); June core update (30 Jun, ~17 days); August spam update (26 Aug, ~27 days); December core update (11 Dec, ~18 days).
- 2026: February Discover update (5 Feb); March spam update (24 Mar, under a day); March core update (27 Mar, ~12 days); May core update (21 May, ~12 days); June spam update (24 Jun, ~2 days); August spam update (18 Aug); September spam update (24 Sep, ~14 days); November core update (10 Nov, ~14 days); December spam update (8 Dec, ~1 day).
- The dashboard also shows two entries with "Information" instead of a duration: "December 2026 core update" dated 24 Nov 2026 and "January 2027 core update" dated 16 Dec 2026. These look like advance notices rather than completed rollouts; I could not confirm their status.

**People-first content and E-E-A-T ([fetched])** — [Google: Creating helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- Content should be created "primarily for people, and not to manipulate search engine rankings."
- Self-check: does the content show "first-hand expertise and a depth of knowledge"? Warning sign: "Are you mainly summarizing what others have to say without adding much value?"
- "While E-E-A-T itself isn't a specific ranking factor", it describes what Google's systems try to identify; "Of these aspects, trust is most important."
- Who/How/Why: make authorship clear, explain how content was produced, and "Why" is "perhaps the most important question."
- Fabricated creator profiles (AI headshots, false credentials) count as deception: "Any form of deception makes a page untrustworthy to both users and our automated quality systems."
- The SEO Starter Guide answers whether E-E-A-T is a ranking factor with "No, it's not." [fetched] — [Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)

**Spam policies ([fetched])** — [Google spam policies](https://developers.google.com/search/docs/essentials/spam-policies)
- Scaled content abuse: "when many pages are generated for the primary purpose of manipulating search rankings."
- Doorway abuse: "when sites or pages are created to rank for specific, similar search queries"; example given: "Having multiple domain names or pages targeted at specific regions or cities that funnel users to one page."
- Link spam: "creating links to or from a site primarily for the purpose of manipulating search rankings", including buying links and "Excessive link exchanges."
- Site reputation abuse: third-party content published on a host "mainly because of that host's already-established ranking signals." Expired domain abuse: buying an expired domain "primarily to manipulate search rankings."
- 2026 policy changes logged by Google: back-button hijacking added to spam policies (13 Apr); spam policies stated to apply to generative AI responses in Search (15 May); site reputation abuse enforcement adjusted in the EEA (28 Aug). [fetched] — [Google Search Central: documentation updates](https://developers.google.com/search/updates)

**AI-written content ([fetched])** — [Google: Using generative AI content](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content)
- AI "can be particularly useful when researching a topic, and to add structure to original content."
- Generating many pages "without adding value for users may violate" the scaled content abuse policy.
- It is "critical to manually factcheck and review all AI-generated content for accuracy"; this applies to titles, meta descriptions, structured data and alt text too.
- Quality raters assess scaled content abuse and main content made with "little to no effort, little to no originality, and little to no added value"; rater ratings "don't directly influence ranking."

**Structured data and AI search changes in 2026 ([fetched])** — [Google Search Central: documentation updates](https://developers.google.com/search/updates)
- 8 May 2026: deprecation notice on FAQ rich results: "This feature will no longer appear in Google Search starting May 7, 2026." 15 Jun 2026: FAQ rich result documentation removed.
- 15 May 2026: new Google guide on optimizing for generative AI features. 15 Jun 2026: llms.txt files "aren't needed for Google Search."
- 1 Dec 2026: Search Console gained generative AI reporting (Google published tips for analyzing it).

**Links ([snippet], 2023–2024, statements not data)**
- Gary Illyes said at PubCon Austin 2023 that links are not a top-three ranking signal and that a page can rank without any; he also said links still matter. — [Search Engine Land](https://searchengineland.com/links-google-search-ranking-factor-gary-illyes-432422); [Search Engine Roundtable](https://www.seroundtable.com/google-links-no-longer-a-top-three-ranking-factor-36094.html)
- Illyes' 2024 "very few links" remark was later walked back by him. — [Search Engine Journal](https://www.searchenginejournal.com/google-needs-very-few-links/514494/)
- Ahrefs (2023): 96.55% of pages in its index get no Google traffic; pages with more referring domains tend to get more. This describes Ahrefs' index, not a random web sample, and is correlation. — [Ahrefs search traffic study](https://ahrefs.com/blog/search-traffic-study/)

### Inferences
- The site's strongest E-E-A-T material already exists (Upwork Top Rated Plus, 60+ projects, real review quotes, live client links). Turning those into case-study pages with specifics (problem, what was built, result, client quote, live URL) is the most direct way to show "first-hand expertise."
- Audit item 4 (FAQPage schema not matching the visible FAQ) no longer risks or earns a rich result, because the feature is gone. The mismatch is still worth fixing for accuracy, and Google's AI-content guide says structured data should be reviewed for accuracy, but it is low priority.
- Location pages ("Webflow developer in London / Sydney / New York") written as near-copies fit Google's own doorway example. A solo freelancer in India should avoid them.
- Publishing a batch of AI-drafted blog posts quickly on a days-old domain matches the pattern scaled-content policies describe. A few reviewed, experience-based pages are the safer route.
- A fabricated team, fake testimonials or AI headshots would be classed as deception; the solo-freelancer identity should stay explicit.

### Gaps
- Google does not publish what each core update changed; I found no primary statement tying any 2025–2026 core update specifically to small service-business sites.
- I did not verify the status of the "December 2026" and "January 2027" core update dashboard entries.
- I did not open the 2026 generative-AI optimization guide itself, only its changelog entry.

## 3. How long a new domain realistically takes to rank for commercial queries

### Takeaway
The best available data (Ahrefs, May 2025) says most new pages never reach the top 10 within a year, and top-10 results are mostly years old. A days-old domain with almost no links should expect months for long-tail phrases and should not plan on head terms within the first year.

### Cited Findings
All from [Ahrefs: How long does it take to rank in Google? (Patrick Stox, 15 May 2025)](https://ahrefs.com/blog/how-long-does-it-take-to-rank/) [fetched]:
- 1.74% of newly published pages reached the top 10 within a year (1M random URLs first seen September 2023); it was 5.7% in the 2017 study.
- In a second sample the author calls "more fair" (2M URLs created October 2023, non-empty English content), 6.11% reached the top 10 within a year.
- Of pages that did reach the top 10, 40.82% did so within 1 month.
- 72.9% of top-10 pages are more than 3 years old (59% in 2017); 13.7% are under 1 year old (22% in 2017); the average #1 result is about 5 years old (2 years in 2017). Sample: 1.3M random US keywords.
- Ranking takes longer for high-volume keywords; 94% of pages never ranked for high-volume keywords.
- Author's suggestion: if a page is still outside the top 10 after about 6 months, update it, since the odds drop after that.
- Stated limits: age is "first seen by Ahrefs' crawler", not publish date; the drop in young pages may partly be sampling; no breakdown by domain strength; content quality and competition are not controlled for.
- Google's own position on new sites: "it can take time for the systems to understand the unique value of it all." [fetched] — [Search Engine Roundtable, 10 Nov 2026](https://www.seroundtable.com/google-new-sites-time-value-42489.html)

### Inferences
- The Ahrefs figures are for all page types across all sites, not for commercial queries or new domains specifically; a new domain with no links is likely at the low end of those odds. This is my reading, not a measured figure.
- Practical expectation: brand-name queries within days to weeks of indexing; specific long-tail service phrases within roughly 3–6 months if pages and some links exist; head terms such as "webflow developer" are a multi-year goal. These ranges are inference from the data above, not a cited statistic.
- Because organic search will be slow, paid search and Upwork/directory profiles are the realistic sources of inquiries in the first months, with SEO as a compounding channel.

### Gaps
- No study found that isolates new domains or commercial/service queries.
- No reliable evidence found for or against a Google "sandbox" for new domains; I did not find a current Google statement on it.

## 4. Keyword strategy: head terms vs long-tail, volumes, and who ranks

### Takeaway
I could not find trustworthy published search volume or difficulty figures for any of the Webflow hiring keywords; these must be pulled from Google Keyword Planner or Ahrefs/Semrush before choosing targets. What evidence exists points to Webflow-qualified phrases being low-volume and far easier than generic ones, and to head hiring terms being held by marketplaces and agencies.

### Cited Findings
- One Webflow agency's SEO guide gives an illustrative pair: "SEO agency" KD 74 / 27,000 US searches versus "Webflow SEO agency" KD 6 / 30 searches. Undated, single source, tool not verified. [snippet] — [Flow Ninja: SEO content strategy in Webflow](https://www.flow.ninja/blog/how-to-develop-seo-content-strategy-in-webflow)
- A keyword list site reports "freelance web developer" at 9,900 and "website developer near me" at 8,100 monthly searches; country and date not stated. [snippet] — [KeySearch: web development keywords](https://www.keysearch.co/top-keywords/web-development-keywords)
- Semrush's Webflow SEO article suggests targeting keywords with at least 100 monthly searches and difficulty under 50% (rule of thumb, opinion). [snippet] — [Semrush: Webflow SEO](https://www.semrush.com/blog/webflow-seo/)
- Pages returned by a web search for "hire webflow developer" (my search tool's results on 2026-12-17, not a verified Google SERP): Toptal, Arc.dev, match.dev, agency "hire Webflow developer" landing pages (KrishaWeb, CodesClue), and Webflow job boards (webflow.jobs, flowremote.io, flowroles.com). No solo freelancer site appeared. — [Toptal](https://www.toptal.com/designers/webflow); [Arc](https://arc.dev/hire-developers/webflow); [webflow.jobs guide](https://www.webflow.jobs/resources/how-to-hire-a-webflow-developer-2026)
- Third-party hiring guides describe the channels buyers use: niche Webflow job boards, vetted marketplaces (Toptal, Arc), open marketplaces (Upwork, Fiverr) and Webflow's own experts directory. Vendor blog, opinion. [snippet] — [Flowroles: Webflow developer for hire](https://www.flowroles.com/blog/webflow-developer-for-hire)
- Higher-volume keywords are harder: 94% of pages never ranked for high-volume keywords. [fetched] — [Ahrefs, May 2025](https://ahrefs.com/blog/how-long-does-it-take-to-rank/)

### Inferences
- Head terms ("webflow developer", "hire webflow developer", "freelance webflow developer") are served by marketplaces, staffing platforms and agencies with aged, heavily linked pages. A two-page new domain should treat them as long-term targets and as paid-search keywords rather than near-term organic ones.
- Long-tail service phrases named in the brief ("figma to webflow developer", "wordpress to webflow migration", "webflow maintenance retainer", "white label webflow developer") each describe a distinct buyer need the freelancer already sells, so each can justify its own page. Whether any has meaningful volume is unverified.
- Being listed where head-term searchers already land (Upwork, which the freelancer already has; the Webflow partner/experts directory; Clutch-type directories) captures that demand without having to outrank those sites.
- The site's own titles and h1s currently omit the buyer phrases (audit items 6 and the h1 note); adding "freelance Webflow developer" wording is a prerequisite for any of these terms.

### Gaps
- No verified volume, difficulty or CPC for: webflow developer, hire webflow developer, freelance webflow developer, figma to webflow developer, wordpress to webflow migration, webflow maintenance retainer, white label webflow developer. Needs Keyword Planner or a paid tool, checked per country (US, UK, AU).
- No verified Google SERP composition for these queries; my evidence is a search-tool result list, US-only, which may differ from Google's results. A manual check from US/UK/AU locations is needed.
- I found no data on whether Clutch or the Webflow partner directory rank for these terms, and did not check directory eligibility rules.

## 5. Site structure: service pages, case studies, comparison/cost pages, blog, how many pages, internal linking

### Takeaway
Google sets no minimum page count or word count; what it asks for is distinct, useful pages reachable by links. For this site the structural gap is that one home page and one service page cannot match the range of queries its services cover, so a small set of genuinely different pages is justified, while templated or location-swapped pages are not.

### Cited Findings
- "The length of the content alone doesn't matter for ranking purposes." [fetched] — [Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- Directory organisation mainly matters for large sites: "If you have more than a few thousand URLs on your site, how you organize your content may have effects on how Google crawls and indexes your site." [fetched] — [Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- Anchor text: "This text tells users and Google something about the page you're linking to." [fetched] — [Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- Each piece of content should be reachable at one URL; duplicate content is "inefficient, but it's not something that will cause a manual action." [fetched] — [Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- Pages built to rank for "specific, similar search queries" that funnel to one destination are doorway abuse. [fetched] — [Google spam policies](https://developers.google.com/search/docs/essentials/spam-policies)
- Mueller on new sites: "quality over quantity"; shrinking a site does not by itself raise quality. [fetched] — [Search Engine Roundtable, 10 Nov 2026](https://www.seroundtable.com/google-new-sites-time-value-42489.html); [Search Engine Roundtable, 11 Nov 2026](https://www.seroundtable.com/google-crawled-discovered-currently-not-indexed-42507.html)
- People-first test: does content show "first-hand expertise and a depth of knowledge"? [fetched] — [Google: helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)

### Inferences
- A defensible first build-out, in order: (1) case-study pages for the 6 live client sites already linked, each with specifics; (2) one page per sold service that has its own buyer intent and its own substance: WordPress, Framer, migration (WordPress to Webflow), Figma to Webflow, Webflow maintenance/care, white-label for agencies, AI-built SaaS; (3) one or two comparison/cost pages where the freelancer has real numbers, such as "Webflow developer cost" (prices are already published on /webflow) and "Webflow vs WordPress"; (4) occasional articles from real project problems. This is my recommendation from the guidance above, not a Google-prescribed structure.
- "How many pages are enough" has no sourced answer. The working rule from Google's statements: add a page only when it would be useful on its own and differs materially from existing pages.
- Service pages that reuse the same body with the platform name swapped would be near-duplicates and drift toward the doorway pattern.
- Internal linking: every new page linked from the home page or main nav with descriptive anchor text ("WordPress to Webflow migration"), case studies linked from the relevant service page and back.
- Flat URLs (`/wordpress`, `/webflow-migration`, `/work/client-name`) are sufficient at this size; directory structure has no ranking weight here.

### Gaps
- No Google or study source says how many pages a small service site needs; claims of specific numbers in SEO blogs are opinion and I did not include them.
- I did not find controlled data on the ranking effect of topical clusters or of case-study pages; the case for them rests on Google's qualitative guidance.

## 6. On-page: titles, h1, meta descriptions, headings, alt text, URLs, `lang`, sitemap hygiene

### Takeaway
Titles should be unique, descriptive, concise and consistent with the visible h1, because Google builds its displayed title from several sources and rewrites it when they disagree; third-party studies put rewrites at well over half of results. The missing `lang` attribute is an accessibility fix that Google Search does not use, and noindex pages should be kept out of the sitemap.

### Cited Findings
- Title best practices: a title on every page; "descriptive and concise"; avoid keyword stuffing ("Repeating the same words or phrases doesn't help the user"); avoid boilerplate; brand concisely at the start or end with a delimiter. [fetched] — [Google: Influencing title links](https://developers.google.com/search/docs/appearance/title-link)
- Sources Google uses for the displayed title: the `<title>`, the main visual title, heading elements such as `<h1>`, `og:title`, other prominent text, anchor text of links pointing to the page, and `WebSite` structured data. [fetched] — [Google: title links](https://developers.google.com/search/docs/appearance/title-link)
- Rewrite triggers Google lists: half-empty, obsolete, inaccurate titles, micro-boilerplate, no clear main title, language mismatch, duplicated site name. [fetched] — [Google: title links](https://developers.google.com/search/docs/appearance/title-link)
- Title rewrite rates (third-party): a Q1 2025 study reported Google changed about 76% of title tags, up from 61% in Zyppy's earlier study. I could not open the article (HTTP 403), so sample and method are unverified. [snippet] — [Search Engine Land](https://searchengineland.com/google-changed-76-of-title-tags-in-q1-2025-heres-what-that-means-454847); [Zyppy: 61% study](https://zyppy.com/seo/google-title-rewrites/)
- Meta description rewrite rates (older, third-party): Ahrefs 62.78%; Portent about 71% mobile / 68% desktop. No 2025–2026 figure found. [snippet] — [Ahrefs meta description study](https://ahrefs.com/blog/meta-description-study/); [Search Engine Journal on Portent](https://www.searchenginejournal.com/google-rewrites-meta-descriptions-over-70-of-the-time/382140)
- Google on meta descriptions: "short, unique to one particular page, and includes the most relevant points"; the snippet usually comes from page content and only sometimes from the meta description. [fetched] — [Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- Headings: for Search "it doesn't matter if you're using them out of order"; they matter for screen readers. [fetched] — [Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- Alt text: "a short, but descriptive piece of text that explains the relationship between the image and your content." [fetched] — [Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- URLs: "Try to include words in the URL that may be useful for users"; keywords in the domain/URL have minimal ranking effect. [fetched] — [Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- "Google Search doesn't use the keywords meta tag." [fetched] — [Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- `lang`: Google's documentation says it does not use hreflang or the HTML lang attribute to detect page language and uses algorithms instead; Mueller repeated in 2016, 2022 and 2023 that Google Search ignores the attribute, while screen readers and possibly Bing use it. [snippet] — [Google: localized versions](https://developers.google.com/search/docs/advanced/crawling/localized-versions); [Search Engine Roundtable, 2022](https://seroundtable.com/google-still-does-not-use-html-lang-attribute-34207.html)
- Sitemap hygiene: a noindex URL listed in a sitemap is reported in Search Console as "Submitted URL marked 'noindex'"; the fix is to remove it from the sitemap. [snippet] — [Conductor](https://www.conductor.com/academy/index-coverage/faq/submitted-noindex); [Yoast](https://yoast.com/help/crawl-error-submitted-url-marked-noindex/)
- FAQ rich results no longer appear in Google Search (from 7 May 2026). [fetched] — [Google Search Central updates](https://developers.google.com/search/updates)

### Inferences
- /webflow title "AI-Assisted Webflow Development · Pankaj Kumar" versus h1 "Your Webflow site, built faster." gives Google two different, non-keyword main titles (audit items 5 and 6). A title such as "Freelance Webflow Developer | Fixed-Price Builds | Pankaj Kumar" with an h1 that also contains "Webflow developer" would align the sources Google reads and the phrase buyers search. Wording is my suggestion.
- The home h1 "Websites and apps, from idea to live." carries no service term; Google lists the h1 as a title source, so it is worth including the role there too.
- Set the Webflow language code to `en`: this clears the remaining accessibility failure (audit item 1) and may help Bing, but should not be expected to change Google rankings.
- Remove `/search` from the sitemap (audit item 2). Low ranking impact, but it keeps Search Console reports clean.
- The duplicated Strike Tax image and alt text (audit item 7) is an accuracy problem first; alt text should describe each actual client site.
- Missing `og:url` is not a Google ranking input per any source found; cosmetic.

### Gaps
- Could not read the 76% title-rewrite study directly; treat the number as reported, not verified.
- No current (2025–2026) meta description rewrite study found.
- No Google source found stating an ideal title length in characters.

## 7. Do Core Web Vitals / page speed matter for ranking, and how much

### Takeaway
Core Web Vitals are used in ranking but are a minor signal that matters mainly between pages of similar relevance; they guarantee nothing. The site already passes comfortably, so speed is done and further gains will come from content and reputation.

### Cited Findings
- "Core Web Vitals are used by our ranking systems." There is no single page experience signal. [fetched] — [Google: Understanding page experience](https://developers.google.com/search/docs/appearance/page-experience)
- Google "always seeks to show the most relevant content, even if the page experience is sub-par"; where many helpful pages compete, good page experience "can contribute to success in Search." [fetched] — [Google: page experience](https://developers.google.com/search/docs/appearance/page-experience)
- Good CWV results do not "guarantee that your pages will rank at the top of Google Search results." [fetched] — [Google: page experience](https://developers.google.com/search/docs/appearance/page-experience)
- Mueller (Reddit, August 2021, older): "it is a ranking factor, and it's more than a tie-breaker, but it also doesn't replace relevance." He also noted the value for conversion rate. [snippet] — [Search Engine Roundtable](https://www.seroundtable.com/google-page-experience-update-tiebreaker-31880.html)

### Inferences
- With mobile PageSpeed 98 and LCP 1.8–2.0 s (audit), there is no ranking upside left in speed work. Removing the unused Ecommerce/User Accounts scripts (audit item 10, ~248 KB) is worthwhile for users and conversion, not for rankings.
- PageSpeed lab scores are not the same as field Core Web Vitals; a new site has too little traffic for field data, so Google has little or no CWV data on it yet. This is general knowledge of how CrUX works and I did not source it in this session.

### Gaps
- No 2025–2026 Google statement quantifying CWV weight; none exists as far as I could find.
- No independent recent study on CWV and rankings was reviewed.

## 8. International targeting: based in India, selling to US/UK/AU

### Takeaway
A single English `.com` site needs no hreflang and cannot be geotargeted in Search Console any more; `.com` is treated as generic. Country relevance comes from softer signals Google lists: currency, addresses/phone numbers, language, links from local sites, and Business Profile.

### Cited Findings
- Signals Google uses for country targeting: ccTLDs (strong signal), hreflang statements, server location (not definitive, CDNs break it), and other signals: "local addresses and phone numbers, local language and currency, links from local sites, and Business Profile". [fetched] — [Google: Managing multi-regional and multilingual sites](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites)
- gTLDs such as `.com` are not tied to a location. Google ignores locational meta tags such as `geo.position`. [fetched] — [Google: multi-regional sites](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites)
- hreflang is for choosing between multiple language/regional versions of the same content at different URLs. [fetched] — [Google: multi-regional sites](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites)
- The Search Console International Targeting report (country targeting) is deprecated; Google says country targeting there had little value and it continues to support hreflang on pages. It stopped working around 22 Sep 2022. [snippet] — [Google Search Console Help](https://support.google.com/webmasters/answer/12474899?hl=en); [Search Engine Roundtable](https://www.seroundtable.com/google-search-console-international-targeting-too-gone-34133.html)
- Mueller: hreflang is a hint, not a guarantee, and does not guarantee indexing. [snippet] — [Search Engine Journal](https://www.searchenginejournal.com/google-reminds-that-hreflang-tags-are-hints-not-directives/546428/)
- "A top-level domain only matters if you're targeting a specific country's users." [fetched] — [Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)

### Inferences
- Keep one English site on `.com`; do not add hreflang or `/us`, `/uk`, `/au` copies. Region-duplicate pages add no value and would resemble the doorway pattern.
- Signals within reach: prices in USD (already on /webflow), stating time-zone overlap and that clients are in the US, UK and Australia, naming client locations in case studies, and earning links/mentions from sites in those countries (client sites' footers or credits, directories, the Webflow partner directory).
- An India address or phone number shown prominently is a local signal pointing at India; it should stay truthful, but the page copy can make the served markets explicit.
- Search Console's Performance report filtered by country is the way to see which markets Google is actually showing the site in.

### Gaps
- Google's doc as fetched makes no explicit statement that a single-language site should omit hreflang; that conclusion is inferred from hreflang's stated purpose.
- No data found on how strongly Google localises results for "hire X developer" queries, or whether an India-based site is disadvantaged in US/UK/AU results.
- UK/AU spelling differences: no Google source found saying they matter.

## 9. What is realistic and in what order (synthesis for the report writer)

### Takeaway
The site's technical base is finished; what it lacks is indexed breadth, proof pages and any outside reputation, and the data says organic results for a new domain take months. The order below puts the cheap, certain fixes first and the slow, compounding work after.

### Cited Findings
- Indexing takes days to weeks and repeat requests do not help. — [Google: recrawl](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl)
- Only 1.74%–6.11% of new pages reach the top 10 within a year; 72.9% of top-10 pages are over 3 years old. — [Ahrefs, May 2025](https://ahrefs.com/blog/how-long-does-it-take-to-rank/)
- New-site non-indexing is usually Google's quality systems being "unconvinced about your site". — [Search Engine Roundtable, 11 Nov 2026](https://www.seroundtable.com/google-crawled-discovered-currently-not-indexed-42507.html)
- AI Overviews reduce clicks on informational queries: Ahrefs reported position-one CTR about 58% lower where an AI Overview appears (December 2025 data, informational keywords); Seer Interactive's 2026 update reported organic CTR on AI-Overview queries rising from 1.3% (Dec 2025) to 2.4% (Feb 2026) across 5.47M queries. [snippet] — [Ahrefs](https://ahrefs.com/blog/ai-overviews-reduce-clicks-update/); [Seer Interactive](https://seerinteractive.com/insights/aio-impact-on-google-ctr-2026-update)

### Inferences
Suggested order (my synthesis, not a sourced sequence):
1. This week: submit sitemap; request indexing for `/` and `/webflow` once; set language code; remove `/search` from sitemap; rewrite /webflow title, h1 and Service schema to say "freelance Webflow developer" and match the current page; fix the duplicate work card; align or trim FAQ schema.
2. Weeks 1–4: publish case-study pages for existing client sites; link them from Home and /webflow.
3. Weeks 2–8: add service pages that each have distinct substance (migration, Figma to Webflow, care/retainer, white label, WordPress, Framer, AI SaaS); add a cost page.
4. Ongoing: earn real mentions and links (client site credits, Webflow partner directory, relevant directories, guest contributions); no bought or exchanged links.
5. Month 2 onward: occasional experience-based articles; given AI Overview click losses on informational queries, prioritise commercial and comparison topics over general explainers.
6. Review at about 6 months in Search Console and update pages still outside the top 10, per the Ahrefs suggestion.
- Inquiries in the first months will have to come from paid search, Upwork and outreach, since organic ranking for commercial terms is unlikely in that window.

### Gaps
- No source ranks these actions by measured impact for a small service site; the order reflects cost, certainty and the cited constraints.
- AI Overview studies cover informational queries mainly; I found no 2026 study isolating commercial "hire a developer" queries.
