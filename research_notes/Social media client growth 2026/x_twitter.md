# X (Twitter) for a solo freelance web developer: winning clients in 2025–2026

Context: freelancer based in India (IST) selling Webflow, WordPress and Framer sites, no-code-to-code migrations, and AI-built SaaS MVPs to SaaS founders, indie hackers, SMBs and agencies in the US, UK and Australia. Research date: 2026-12-16. Sources found ran up to about October 2026. Few hard numbers dated after mid-2026 turned up.

## 1. How X ranks and distributes posts (algorithm, official statements, 2025–2026 changes)

### Takeaway
Since January 2026, X's For You feed has been ranked by a Grok-based transformer. It predicts about 25 user actions and adds them up as a weighted score, with negative weights for "not interested", mute, block and report. Following-graph posts and out-of-network posts are ranked together, but out-of-network posts are discounted. X officially denies that links are penalized. Independent data showed that through 2025, link posts from free accounts got close to zero engagement. Communities were shut down in May 2026.

### Cited Findings
**Open-sourced algorithm (January 2026, updated May 2026)**
- On 20 January 2026 X published its feed-generating code on GitHub, covering both organic and ad ranking. Musk promised updates "every four weeks". X says the system "relies entirely" on a "Grok-based transformer" to "learn relevance from user engagement sequences", with no manual feature engineering for content relevance. — [TechCrunch, 2026-01-20](https://techcrunch.com/2026/01/20/x-open-sources-its-algorithm-while-facing-a-transparency-fine-and-grok-controversies/)
- The repository is xai-org/x-algorithm under the Apache-2.0 license. The trained model weights were not published. — [AlternativeTo, Jan 2026](https://alternativeto.net/news/2026/1/x-open-sources-grok-based-for-you-recommendation-algorithm-under-apache-2-0-license); [GitHub xai-org/x-algorithm](https://github.com/xai-org/x-algorithm)
- A major update reportedly landed on 15 May 2026. It added stages for candidate generation, retrieval, ranking, filtering, blending, ads, brand safety, and a new content-understanding layer. — [ppc.land](https://ppc.land/xs-algorithm-source-code-drops-what-it-reveals-about-the-platforms-feed-mechanics/). This is a single secondary source, so the date is not independently confirmed.
- Researchers, including one at Cornell, called the release "redacted" and said it is not enough to reproduce the ranking. — [Engadget, Jan 2026](https://www.engadget.com/social-media/xs-open-source-algorithm-isnt-a-win-for-transparency-researchers-say-181836233.html)
- Architecture, from the repo as read on 2026-12-16:
  - Home Mixer assembles the feed.
  - Thunder supplies recent posts from accounts you follow (in-network).
  - Out-of-network candidates come from Phoenix (embedding retrieval), SimClusters, and a "popular posts" source.
  - All candidates are ranked by the same model.
  — [GitHub xai-org/x-algorithm](https://github.com/xai-org/x-algorithm)
- The ranking model predicts these actions:
  - Engagement: like, reply, repost, quote, share, share via DM, copy link
  - Clicks: post, profile, link, photo expand, video open, quoted post
  - Attention: dwell, dwell time, video quality view, video continuation seconds, profile visit seconds
  - Follow author
  - Negative: not interested, mute, block, report, "not dwelled"
  
  The score is "Final Score = Σ (weight_i × P(action_i))", where negative actions carry negative weights. — [GitHub xai-org/x-algorithm](https://github.com/xai-org/x-algorithm)
- Score adjustments in the repo:
  - An author-diversity decay applies to each additional post from the same author in a feed.
  - An out-of-network discount (multiplier below 1) also applies to replies and reposts surfaced via followed accounts.
  - A new-author boost lifts posts from low-impression authors toward a target position.
  - An age filter drops posts older than 48 hours.
  
  The repo text does not mention Premium or verified status. — [GitHub xai-org/x-algorithm](https://github.com/xai-org/x-algorithm)
- Older context (flagged as 2023): Twitter first partially open-sourced its algorithm in 2023 (github.com/twitter/the-algorithm). Critics called that release "transparency theater". — [TechCrunch, 2026-01-20](https://techcrunch.com/2026/01/20/x-open-sources-its-algorithm-while-facing-a-transparency-fine-and-grok-controversies/)
- In December 2025 the EU fined X under the Digital Services Act for transparency failures, including how the paid check mark misleads users about authenticity. — [TechCrunch, 2026-01-20](https://techcrunch.com/2026/01/20/x-open-sources-its-algorithm-while-facing-a-transparency-fine-and-grok-controversies/)

**Links**
- October 2025: Head of Product Nikita Bier posted "Links are not deboosted". He said link posts reach fewer people because the in-app browser covers the post and readers forget to engage. X began testing a link view that keeps the post's like and reply bar visible while the page is open. — [Nieman Lab, Oct 2025](https://www.niemanlab.org/2025/10/x-makes-overtures-to-journalists-with-new-feature-designed-to-improve-reach-for-links/); [Engadget](https://www.engadget.com/x-is-testing-a-new-way-of-opening-links-in-posts-to-improve-engagement-211210520.html)
- Musk backed Bier, saying X hasn't penalized links "for over a year". — [Free Press Journal](https://freepressjournal.in/tech/x-product-head-nikita-bier-confirms-link-penalty-removed-over-a-year-ago-tells-mark-zuckerberg-he-can-post-them-directly)
- 13 April 2026: Bier called the link-penalty claim "Fake news". He advised: "Just post the link in the body of the post and provide sufficient context about what the user will see before they click it." He reportedly also said link clicks are higher than ever, though that part is paraphrased by the source. The keep-post-visible link UI has rolled out, including to X Lite on Android. — [Roboin, 2026-04-13](https://roboin.io/article/en/2026/04/13/x-denies-link-deboost-recommends-in-post-links/)
- Independent data disagrees with X's position:
  - Buffer analyzed 18.8M posts from 71K accounts. Since March 2025, median engagement on link posts from non-Premium accounts was 0%.
  - Premium link posts got about 0.28%, still below Premium text (about 0.90%), video (about 0.85%) and image (about 0.42%) posts (August 2025 data).
  - Buffer advised putting links in replies, while noting this is "not foolproof".
  
  — [Buffer, 2025-10-14](https://buffer.com/resources/links-on-x/)
- Nieman Lab analyzed 200 tweets from 18 publishers and found that posts with link clicks get less reach. — via [Social Media Today](https://www.socialmediatoday.com/news/niemanlab-offers-advice-for-posting-news-on-x/817383/)

**Replies, Communities and custom feeds**
- 13 July 2026: Bier announced a "small tweak" that gives more visibility to posts and replies from mutuals (people you follow who follow you back). He said the reply section had felt "like a battleground with people you don't recognize". — [Engadget, 2026-07-14](https://engadget.com/2214455/x-will-prioritize-replies-from-people-you-follow)
- The Premium+ help page lists "largest reply prioritization". Since the 2023 launch, Premium tiers have pushed their replies higher in threads than unverified accounts, with Premium+ getting the biggest boost. X publishes no numbers for the size of the boost. — [X Help Center](https://help.x.com/da/using-x/x-premium); [Rappler](https://www.rappler.com/technology/social-media/x-premium-basic-plus-subscription-tiers-philippines/)
- Communities shut down on 6 May 2026, and admins had until 30 May to migrate members. Bier said Communities were used by under 0.4% of users but accounted for about 80% of spam reports, scams and malware. The replacements are:
  - XChat group chats: 350 members now, 1,000 planned, with joinable links.
  - Grok-labelled "Custom Timelines": 75+ topics that users can pin, launched 21 April 2026.
  
  — [TechCrunch, 2026-04-23](https://techcrunch.com/2026/04/23/x-is-shutting-down-communities-because-of-low-usage-and-lots-of-spam/); [Business Today, 2026-04-24](https://www.businesstoday.in/technology/story/x-to-shut-communities-on-may-30-amid-spam-concerns-rolls-out-grok-powered-custom-timelines-527253-2026-04-24)
- On 5 August 2026 Bier announced he was stepping down as head of product. Product direction after that date is less documented. — [Shacknews](https://www.shacknews.com/article/150270/nikita-bier-steps-down-as-x-head-of-product)

**Articles and long posts**
- In early January 2026, X opened Articles (long-form) to all Premium subscribers. Basic does not include Articles. X also ran a US$1M prize for the most popular Article published by 30 January 2026. — [X Business blog](https://business.x.com/en/blog/creator-updates-and-article-contest); [ppc.land](https://ppc.land/x-doubles-creator-revenue-pool-and-offers-1m-for-top-article-but-why/)
- Blog claims that Articles "beat threads" for reach cite no platform data. I found no official statement of an Articles ranking boost. — [unfollr guide](https://www.unfollr.com/blog/twitter-articles-long-form-guide)

### Inferences
- The ranker scores predicted reply, dwell, profile click, follow and DM-share. Posts that make a founder stop, read, open the profile or reply tend to beat pure-like bait. Examples: a teardown of their landing page, a before/after screen recording, a migration result.
- Negative actions (mute, "not interested", block) carry negative weight. Spammy or salesy cold replies can actively hurt distribution, not just fail to help.
- The author-diversity decay means 10 posts a day add less and less reach. A few strong posts plus many replies is a better fit.
- The mutuals reply tweak (July 2026) rewards building real two-way follow relationships with target founders. Replies from strangers are now pushed down.
- Links: follow Bier's 2026 advice (link in the body with clear context) only on Premium. Without Premium, keep links out of the main post (put them in the profile, a reply, or a DM) given Buffer's 0% median finding. The conflict between X's statements and Buffer's data is unresolved.
- With Communities gone, "Web dev / indie hacker community" tactics now map to XChat group chats and Custom Timelines topics instead.

### Gaps
- No official numeric weights were found. The repo shows the formula, but weight values may be config, not code, so I could not confirm them.
- No independent 2026 measurement shows whether link performance changed after X's link-UI rollout. Buffer's link data ends in August 2025.
- I could not confirm that Communities actually closed on schedule (announcement coverage only).
- I could not open the X Help Center Premium page directly (403), so tier feature lists rely on snippets and secondary sources.

## 2. Which formats and posting times perform (2025–2026 datasets)

### Takeaway
Across Buffer's 2025 datasets, text-only posts lead on X engagement, followed by images, then video, with links last. The order holds for both Premium and free accounts. The best posting windows are US/UK weekday mornings to midday. From India that means roughly late evening to night IST.

### Cited Findings
- Buffer State of Social Media Engagement 2026 (published 2026-03-05, data through 2025-12-03). Median X engagement rate by format in 2025:
  - Text 3.56%
  - Image 3.40%
  - Video 2.96%
  - Link 2.25%
  
  — [Buffer, 2026-03-05](https://buffer.com/resources/state-of-social-media-engagement/)
- The same report:
  - X's overall median rose to about 2.8% from about 1.96%. Buffer says this likely reflects changes in the user base or metric definitions, not real gains.
  - X sits at the bottom of platform rankings, against LinkedIn at about 6.1% and Threads at about 3.6%.
  - X text beats Threads text (3.56% vs 2.79%).
  - Replying to comments is associated with about an 8% engagement lift on X (Buffer flags this as its least certain result).
  
  — [Buffer, 2026-03-05](https://buffer.com/resources/state-of-social-media-engagement/)
- Note the conflicting scales: Buffer's October 2025 links study reported much lower rates (for example Premium text about 0.90%, free text about 0.40%). The two reports seem to use different denominators or samples, so compare rankings within a study, not absolute numbers across studies. — [Buffer links, 2025-10-14](https://buffer.com/resources/links-on-x/); [Buffer engagement, 2026-03-05](https://buffer.com/resources/state-of-social-media-engagement/)
- Posting times, Buffer: 8.7M+ posts analyzed. The best slot is Tuesday 9 a.m., with 10–11 a.m. close behind. Mid-mornings beat later times, even on weekends. The 2026 engagement report gives weekdays 6–11 a.m., peaking Tuesday 9 a.m. All times are local to the audience. — [Buffer best time, 2026](https://buffer.com/resources/best-time-to-post-on-twitter-x-x/); [Buffer, 2026-03-05](https://buffer.com/resources/state-of-social-media-engagement/)
- Posting times, Sprout Social: about 2B engagements across about 307K profiles, Nov 2025–Feb 2026. The best window is Tuesday–Thursday 12–6 p.m. local time, and Saturday is the weakest day. Sprout's pages are inconsistent on whether Sunday is also weak. — [Sprout Social, updated March 2026](https://sproutsocial.com/insights/best-times-to-post-on-twitter/)

### Inferences
- Time-zone conversion from IST (Buffer windows):
  - US Eastern 9 a.m. is 7:30 p.m. IST in winter (EST) or 6:30 p.m. IST in summer (EDT).
  - US Pacific 9 a.m. is 10:30 p.m. IST (PST) or 9:30 p.m. IST (PDT).
  - UK 9 a.m. is 2:30 p.m. IST (GMT) or 1:30 p.m. IST (BST).
  - Australia (Sydney) 9 a.m. is about 3:30 a.m. IST (AEST) or 2:30 a.m. IST (AEDT).
  
  A practical plan: post the main post around 6:30–8:30 p.m. IST, which reaches the UK afternoon and US East morning. Do a reply session around 9–11 p.m. IST for the US. Schedule AU posts for early morning IST.
- Sprout's 12–6 p.m. ET window maps to about 10:30 p.m.–4:30 a.m. IST. Scheduling tools are essential, and the two datasets disagree, so test both.
- For a web developer, "text" can carry a screenshot without losing much (image is close to text). Screen recordings of builds and before/after migrations fit the video and dwell signals. No dataset isolates screen recordings.

### Gaps
- I found no 2025–2026 Socialinsider, Hootsuite, Typefully, Hypefury or Tweet Hunter dataset isolating threads vs single posts vs long posts vs polls on X. Threads and polls are not broken out in the Buffer data above.
- No data on X Articles' engagement relative to other formats.

## 3. Is Premium worth it for a freelancer?

### Takeaway
On Buffer's 2025 data, yes. Premium accounts got about 10x the median reach of free accounts, and free accounts' median engagement dropped to 0%. In India the cost is small relative to one client project. The evidence is from a single vendor and has not been independently replicated.

### Cited Findings
- Buffer (18.8M posts, 71K accounts, Aug 2024–Aug 2025):
  - Premium accounts get about 10x more reach per post.
  - The median for free accounts is under 100 impressions, against more than 600 for Premium.
  - Premium+ sometimes doubled standard Premium's reach.
  - Premium Basic's median engagement rate was about 0.55%, while free users' fell to 0% by early 2025.
  - Overall median reach fell from about 1,000 to under 750 impressions over the period.
  
  — [Buffer X Premium review, Oct 2025](https://buffer.com/resources/x-premium-review/); [Social Media Today](https://www.socialmediatoday.com/news/report-shows-paying-for-x-twitter-premkum-has-significant-reach-benefits/801881)
- Buffer's 2026 report says Premium and regular engagement "split" after January 2025, and the regular-account median reached 0% in recent months. — [Buffer, 2026-03-05](https://buffer.com/resources/state-of-social-media-engagement/)
- Daily DM (Chat) request caps by tier: Free 7, Premium 35, Premium+ 75, Premium Business 500. Users can restrict incoming DMs to "verified" accounts only, so a free account cannot reach those users at all. — [X Help Center, Direct Messages](https://help.x.com/en/using-x/direct-messages); [X developer docs, XChat message requests](https://docs.x.com/xchat/message-requests); [X API chat settings](https://docs.x.com/x-api/chat/update-chat-settings)
- India pricing:
  - July 2025: X cut prices in India by up to 48%. — [Business Standard, 2025-07-11](https://www.business-standard.com/companies/news/x-slashes-premium-and-basic-subscription-prices-by-up-to-48-in-india-125071101375_1.html)
  - A third-party page citing X's table lists web prices of about ₹243.75/month for Basic, ₹650/month for Premium and ₹3,470/month for Premium+. — [Lilach Bullock](https://www.lilachbullock.com/x-premium-price-in-india/)
  
  These figures are unverified against x.com. Web is cheaper than app-store billing.
- Articles require Premium (not Basic). — [X Business blog](https://business.x.com/en/blog/creator-updates-and-article-contest)

### Inferences
- For a freelancer whose goal is client conversations, standard Premium (about ₹650/month) looks like the sensible tier:
  - reply prioritization
  - working link posts
  - 35 DM requests a day
  - access to "verified-only" inboxes
  - Articles
  
  Premium+ mainly adds the "largest" reply boost, at about 5x the price.
- The Buffer "10x" is a median across mixed accounts, and part of it is likely selection bias, since more active accounts buy Premium. Treat it as directional, not causal.

### Gaps
- No independent (non-vendor) replication of Premium's reach effect was found.
- No published size for the reply boost.
- Current India pricing could not be verified from X directly (help page blocked).

## 4. Reply-guy strategy, build in public, and how founders hire freelancers on X

### Takeaway
Replying early and with substance to mid-size, niche-relevant accounts is the most widely recommended path to visibility for small accounts. Verified case studies of freelancers winning clients this way are scarce. Most evidence is vendor blogs and anecdote.

### Cited Findings
- DistributionBase (2026-05-17, no author listed) recommends:
  - Volume: 10–15 replies a day, including 2–3 deep ones, for about 15 minutes a day over 6 months.
  - Targeting: a list of 30–50 accounts whose followers overlap your ideal customer, mid-tier B2B accounts with about 5K–100K followers rather than celebrities, and notifications on for the top 10.
  - Timing: reply within the first 15–30 minutes of a post.
  - Quality: write each reply as a mini-post (a specific example, a contrast, a framework).
  - Tracking: profile visits and DM conversations, not likes.
  - Its framing: a reply seen by 500 buyers beats one seen by 50,000 lookers.
  
  — [DistributionBase](https://www.distributionbase.com/blog/channels/x-twitter/x-reply-guy-strategy)
- DistributionBase also says 43 apps in its database built audiences mainly through organic X. Its examples are unnamed (for example "a bootstrapped X-led brand at $100K+ MRR" grown mostly via niche replies). — [DistributionBase](https://www.distributionbase.com/blog/channels/x-twitter/x-reply-guy-strategy)
- Indie-hacker growth guides claim 500–2,000 followers in 30 days from replying, without sourced data. They describe replies to large accounts that "turned into consulting clients", with no details. — [Teract, 2026](https://www.teract.ai/resources/twitter-strategy-indie-hackers-2026); [ReplyGenius](https://replygenius.io/blog/indie-hackers-grow-twitter-without-spending-hours). These are unverified marketing claims.
- An older caution (2019, flagged as dated): communities quickly notice generic reply-guy behaviour, so add substance to each reply. — [Contently, 2019](https://contently.net/2019/06/12/resources/how-to-use-twitter-writer-professional-freelance/)
- Marketplaces now sell "reply guy" services, which signals demand but not proof of results. — [Fiverr](https://www.fiverr.com/gigs/reply-guy)

### Inferences
- Algorithm fit: replies generate profile clicks and follows, both of which are predicted and weighted. The July 2026 mutuals change means replies get more visible after the founder follows you back. The goal is repeated, useful interaction with the same 30–50 founders, not one-off drive-by replies.
- Content that fits this audience:
  - build-in-public posts about client work (with permission)
  - "I migrated X from Webflow to Next.js, here's the Lighthouse/cost delta"
  - teardown replies on founders' landing pages
  - "shipped an MVP in N days with Cursor/Claude, here's the stack"
  
  These attract indie hackers who themselves build in public.
- Negative-signal risk: unsolicited pitches in replies invite mutes and "not interested", which are negatively weighted. Pitch only in DMs after the person has engaged with you.

### Gaps
- I found no verified, named case studies (2025–2026) of web developers or designers documenting client revenue won via X replies. The report writer should not cite specific names or figures for this.
- No survey data on how indie hackers or SaaS founders hire freelancers they meet on X.

## 5. DM etiquette, link-in-reply, and profile setup for conversion

### Takeaway
X's DM system now sorts and filters cold messages. Requests from strangers go to a requests inbox, Grok sorts them into Priority or Hidden, and free accounts are capped at 7 requests a day. Cold DMs therefore need to be few, warm and Premium-backed. The profile must convert the visitor that a reply sends.

### Cited Findings
- DMs from accounts the recipient doesn't follow land in a message requests inbox until accepted. — [X developer docs, XChat message requests](https://docs.x.com/xchat/message-requests); [X Help Center](https://help.x.com/en/using-x/direct-messages)
- Grok sorts requests into "Priority" or "Hidden" inboxes. — [X developer docs, XChat message requests](https://docs.x.com/xchat/message-requests); [X Help Center](https://help.x.com/en/using-x/direct-messages)
- An optional quality filter moves low-quality requests to a separate folder. — [X developer docs, XChat message requests](https://docs.x.com/xchat/message-requests); [X Help Center](https://help.x.com/en/using-x/direct-messages)
- Users can limit DMs to everyone, verified accounts, or people they follow. — [X API chat settings](https://docs.x.com/x-api/chat/update-chat-settings)
- Daily request caps by tier are listed in section 3. — [X Help Center](https://help.x.com/en/using-x/direct-messages)
- Link placement: X (Bier, April 2026) recommends links in the post body with context. Buffer (October 2025) recommends links in replies, especially for non-Premium accounts. — [Roboin, 2026-04-13](https://roboin.io/article/en/2026/04/13/x-denies-link-deboost-recommends-in-post-links/); [Buffer, 2025-10-14](https://buffer.com/resources/links-on-x/)
- Profile advice from the reply-strategy guide:
  - Audit the profile before scaling replies.
  - One-line bio saying who you are and what you build.
  - Pin your best work or offer.
  - Keep recent posts aligned with your reply themes.
  - Real face photo and a clean header.
  
  — [DistributionBase, 2026-05-17](https://www.distributionbase.com/blog/channels/x-twitter/x-reply-guy-strategy)

### Inferences
- Suggested profile for this freelancer:
  - Bio: "I build Webflow/Framer sites and turn AI-built MVPs into production code for SaaS founders. US/UK/AU clients."
  - Pinned post: a case study thread or Article with before/after visuals and a single call to action.
  - Header: the offer and proof, such as logos or a metric.
  - Profile link: the portfolio or a booking page.
- DM etiquette that fits the 2026 mechanics:
  - DM only after public interaction, so the recipient recognizes you and it is less likely to be filed as Hidden.
  - Open with a specific observation about their site or product.
  - Offer something concrete (a Loom audit), not a generic pitch.
  - Stay within the caps.
  - Turn on "allow DMs from everyone" on your own account so prospects can reach you.

### Gaps
- No datasets found on cold DM response rates on X, or on how Grok classifies request priority.
- No 2025–2026 study on how profile elements affect conversion on X.

## 6. Competitors: is X still where SaaS and indie founders are in 2026?

### Takeaway
By early 2026, Threads had overtaken X in global daily mobile users. X still led in the US and dominated on the web, and Bluesky usage declined sharply. I found no hard data on where SaaS and indie founders specifically spend time. The evidence is indirect: X still has the developer and indie-hacker discourse and an open-sourced feed. Its overall usage is shrinking.

### Cited Findings
- Similarweb estimates: on 7 January 2026, Threads had about 141.5M global daily mobile users and X about 125M. In the US, X still led on mobile with about 21.2M vs Threads' about 19.5M. On the web, X had 145.4M daily visits vs 8.5M for Threads (as of 13 January 2026). — [TechCrunch, 2026-01-18](https://www.techcrunch.com/2026/01/18/threads-edges-out-x-in-daily-mobile-users-new-data-shows/); [Engadget](https://www.engadget.com/social-media/threads-has-more-global-daily-users-than-x-on-mobile-for-the-first-time-144936831.html)
- X's mobile daily users were about 132M in June 2025, down 15.2% year on year (Similarweb). — [TechCrunch, 2026-01-18](https://www.techcrunch.com/2026/01/18/threads-edges-out-x-in-daily-mobile-users-new-data-shows/)
- Meta reported 150M daily users for Threads (October 2025). — [TechCrunch, 2026-01-18](https://www.techcrunch.com/2026/01/18/threads-edges-out-x-in-daily-mobile-users-new-data-shows/)
- Bluesky's global mobile daily users averaged about 3.6M in early January 2026, down 44.4% year on year. — [Forbes Japan](https://forbesjapan.com/articles/detail/89685)
- Apptopia claims a far steeper US drop (about 96%). Its method is unverified. Separately, Apptopia argues that Threads is losing users ("Threads is bleeding users"), which conflicts with the Similarweb growth story. — [Apptopia](https://apptopia.com/en/insights/threads-is-bleeding-users/)
- Buffer, 2025 engagement: Threads median about 3.6% (down about 18%), X about 2.8%. Text posts do better on X than on Threads (3.56% vs 2.79%). Bluesky's median is about 4 interactions per post. — [Buffer, 2026-03-05](https://buffer.com/resources/state-of-social-media-engagement/)
- Over 40 apps in one database built audiences mainly via organic X, which suggests X remains a working channel for bootstrapped SaaS. — [DistributionBase, 2026-05-17](https://www.distributionbase.com/blog/channels/x-twitter/x-reply-guy-strategy)

### Inferences
- For text-first founder discussion, X still appears to be the main venue, judging by web dominance, X's text-format edge over Threads, and continued indie-hacker distribution stories. Threads is now larger on mobile globally, though. A low-effort cross-post to Threads (and LinkedIn, which has far higher engagement rates) hedges the risk.
- X's US lead matters most for a US-focused freelancer. The global mobile lead of Threads matters less.

### Gaps
- All user-count data found is from January 2026 or earlier. No later 2026 Similarweb or Sensor Tower figures turned up.
- No survey identifies which platform SaaS or indie founders prefer in 2026.
- No UK- or Australia-specific usage splits were found.
