# X (Twitter): reach and client inquiries for a solo freelance web developer (as of 2026-12-16)

Reading notes:
- Quality ratings: A = large first-party dataset, open-source algorithm code, or official platform statement. B = credible practitioner or trade-press analysis. C = opinion or vendor marketing.
- "Fetched" means the page itself was read. "Snippet only" means the claim comes from a search result summary and the page was not opened (or returned HTTP 403); treat those as lower confidence.
- 22 sources were fetched and rated; 9 more are cited from snippets only.
- Engagement-rate figures are not comparable across vendors: Buffer divides by impressions (median about 2.5 to 2.8%), Metricool reports 1.58, Socialinsider divides likes plus reposts by followers (0.10 to 0.12%), Rival IQ divides by followers for sampled brands (0.03%).

## 1. How does the For You ranking work now (open-source code, Grok-based ranking, weights, negative signals)?

### Takeaway
The current ranker (xai-org/x-algorithm, first published 20 January 2026 and updated through 26 October 2026) is a transformer that predicts the probability of about 25 actions per post and sums them with weights, but the weight values are not published. The widely quoted "reply = 27x a like, author-replied reply = 150x a like" figures come from the April 2023 code and are dated; they are not confirmed for the 2026 system.

### Cited Findings
- The repo describes itself as the "Algorithm powering the For You feed on X"; it mixes in-network posts (Thunder) with out-of-network posts (Phoenix retrieval, SimClusters, popular posts), filters them, and ranks with a transformer model. Apache-2.0, 34.8k stars, 88 commits. — [xai-org/x-algorithm](https://github.com/xai-org/x-algorithm)
- Predicted actions listed in the README. Engagement: "favorite · reply · repost · quote · share · share via DM · share via copy link". Clicks: "post · profile · link · photo expand · video open · quoted post". Attention: "video quality view · dwell · dwell time · click dwell time · video continuation seconds · profile visit seconds". Author: "follow author". Negative: "not interested · mute author · block author · report · not dwelled". — [xai-org/x-algorithm](https://github.com/xai-org/x-algorithm)
- Final score = sum of (weight x predicted probability of each action); negative actions carry negative weights. The README warns against comparing a report's weight to a like's weight to conclude one report cancels many likes, because weights scale probabilities, not counts. — [xai-org/x-algorithm](https://github.com/xai-org/x-algorithm)
- Weight values are not listed in the README; it points to `home-mixer/params/param.rs` and `vm-ranker/params.rs` and says production defaults are set by cron scripts. — [xai-org/x-algorithm](https://github.com/xai-org/x-algorithm)
- Post-scoring adjustments: author diversity (each further post from the same author in a feed is multiplied by a decaying factor down to a floor); out-of-network discount (posts from non-followed accounts multiplied by a factor below 1); new-author boost (posts from authors with impressions below a threshold are lifted toward a target position). — [xai-org/x-algorithm](https://github.com/xai-org/x-algorithm)
- Filters include an AgeFilter that drops posts older than 48 hours, previously seen/served filters, muted keyword and blocked/muted author filters, an out-of-network reply/repost filter, and a NewUserMinEngagementFilter. — [xai-org/x-algorithm](https://github.com/xai-org/x-algorithm)
- Some files are withheld (Grox prompts, some botmaker rules) to reduce gaming; the README does not mention Premium or verified status anywhere. — [xai-org/x-algorithm](https://github.com/xai-org/x-algorithm)
- README update history lists entries on 13 Aug, 14 Aug, 18 Sep, 8 Oct, 13 Oct and 26 Oct 2026 (the last removing a Brazil election filter). — [xai-org/x-algorithm](https://github.com/xai-org/x-algorithm)
- The code was first released 20 January 2026 after Musk promised on 10 January to open-source it "in 7 days" with updates every 4 weeks. The transformer is adapted from xAI's Grok-1 release, and X "eliminated every single hand-engineered feature and most heuristics". Trained model weights and coefficient values are not disclosed. — [PPC Land, 21 Jan 2026](https://ppc.land/xs-algorithm-source-code-drops-what-it-reveals-about-the-platforms-feed-mechanics/)
- DATED (April 2023) heavy-ranker weights: favorite 0.5, repost 1.0, reply 13.5, good profile click 12.0, good click 11.0, good click v2 (stays 2+ minutes) 10.0, reply engaged by author 75.0, video playback 50%+ 0.005, negative feedback -74.0, report -369.0. — [twitter/the-algorithm-ml](https://github.com/twitter/the-algorithm-ml/blob/main/projects/home/recap/README.md)
- Buffer's 2026 guide repeats "a reply is worth 27x a like; a conversation is worth 150x a like" but cites opentweet.io, not X. — [Buffer algorithm guide, 24 Feb 2026](https://buffer.com/resources/twitter-timeline-algorithm/)
- A Hackernoon piece claiming to be based on the 2026 code cites no file, function or numeric weight; its author sells an X growth tool. — [Hackernoon, 10 Mar 2026](https://hackernoon.com/i-read-xs-open-source-algorithm-heres-what-actually-matters-in-2026)
- Snippet only: a "major update" commit on 15 May 2026 and heise's point that it remains unclear exactly how content is evaluated because model parameters are unpublished. — [heise](https://heise.de/-11147699)

### Inferences
- 27x and 150x are simply 13.5/0.5 and 75/0.5 from the 2023 table. Anyone quoting them for 2026 is reusing 2023 numbers.
- The 2026 action list still rewards the same behaviours in kind: replies, quotes, shares (three share types are now modelled), profile clicks, dwell, and follows. "Not dwelled" is a new explicit negative, so posts people scroll past cost reach.
- The out-of-network discount plus new-author boost means a small account is helped a little at the start but is structurally discounted when shown to non-followers. That supports replying on other people's posts as a way to earn profile clicks and follows.
- The 48-hour age filter means a post's working life is at most two days.
- Conflict: the README (as fetched) never names Grok, while PPC Land says the transformer derives from Grok-1. The "Grok-based" label rests on X/xAI statements and press coverage rather than the README text.
- Conflict: the README's update log labels 13 August 2026 "initial release of many systems", while press dates the first release to 20 January 2026. Likely the August entry is a large expansion; not confirmed.

### Gaps
- Actual 2026 weight values in `param.rs` were not read; no source fetched quotes them.
- No official X engineering blog post on the 2026 release was fetched.
- Whether production matches the published code cannot be verified.

## 2. Do external links still get suppressed in late 2026?

### Takeaway
X leadership says no: on 28 to 29 July 2026 Nikita Bier said links no longer need to go in replies and Musk said link posts have not been penalised "for over a year". The only large dataset (Buffer, data to August 2025) shows link posts were the worst format and got a median 0% engagement on free accounts; no large post-July-2026 dataset was found, so the official claim is unverified by independent data.

### Cited Findings
- Nikita Bier, 28 July 2026: "Hello Mark, you do not need to put the links in replies anymore." Paul Graham asked whether tweets with links are no longer penalised; Elon Musk replied 29 July 2026: "We haven't for over a year." — [PPC Land, 30 Jul 2026](https://ppc.land/x-drops-year-old-link-penalty-musk-tells-zuckerberg-on-platform/)
- No formal announcement accompanied the statement. PPC Land found no explicit URL rule in the open-source code and argues suppression is indirect, since link posts earn less on-platform engagement in training data. It cites its own figure that link posts got 94% fewer views than comparable posts. — [PPC Land, 30 Jul 2026](https://ppc.land/x-drops-year-old-link-penalty-musk-tells-zuckerberg-on-platform/)
- Buffer, 18.8M posts from 71,000 accounts, to August 2025: median engagement rate for link posts was 0% on regular accounts from March 2025 and about 0.28% on Premium accounts, against Premium text about 0.90%, video about 0.85%, image about 0.42%. — [Buffer links study, 14 Oct 2025](https://buffer.com/resources/links-on-x/)
- Buffer says putting links in replies "can sometimes avoid the distribution penalty" but is "not foolproof"; it presents no data on reply-link performance. — [Buffer links study](https://buffer.com/resources/links-on-x/)
- Across all accounts in Buffer's 2025 data, median engagement by format: text 3.56%, image 3.40%, video 2.96%, link 2.25%. — [Buffer State of Social Media Engagement 2026](https://buffer.com/resources/state-of-social-media-engagement-2026/)
- The 2026 ranker predicts "link" clicks as an action. — [xai-org/x-algorithm](https://github.com/xai-org/x-algorithm)
- Snippet only: in October 2025 Bier posted "Links are not deboosted" but said link posts get lower reach because people leave and forget to like or reply; X then tested a new in-app link experience. — [roboin.io](https://roboin.io/article/en/2025/10/20/x-product-chief-denies-rumor-that-link-posts-are-deboosted/); [Nieman Lab](https://www.niemanlab.org/2025/10/x-makes-overtures-to-journalists-with-new-feature-designed-to-improve-reach-for-links/)

### Inferences
- Conflict: Musk's "over a year" (i.e. since before July 2025) overlaps the period in which Buffer measured 0% median engagement on free-account link posts. Either the penalty was indirect all along, or the statement is loose. The two sources cannot both be read literally.
- Conflict within PPC Land: its January article lists "click" among predicted actions and the README lists link clicks, yet its July article says the model does not track external link clicks. Treat the "indirect suppression" mechanism as plausible but unproven.
- Practical reading for a freelancer: an explicit penalty is probably gone, but a portfolio link still competes badly against text for engagement. Lead with a native post (text, image or video), and put the link in the post only when the click is the goal.

### Gaps
- No dataset covering August to December 2026 on link versus no-link reach was found.
- No controlled link-in-post versus link-in-reply test with a real sample was found.
- The 94% figure is PPC Land's own and its method was not shown.

## 3. X Premium tiers: measured reach differences, reply prioritisation, long posts, Articles

### Takeaway
Premium is the single largest measured lever: Buffer found Premium accounts get about 10x the median impressions of free accounts (under 100 versus about 600, and over 1,550 for Premium+), and free accounts' median engagement fell to 0% by March 2025. The data is observational and ends August 2025.

### Cited Findings
- Sample: 18.8M+ posts, about 71,000 accounts, August 2024 to August 2025, about 27% on a paid tier. Median impressions per post: free typically under 100; Basic a "small lift"; Premium close to 600; Premium+ over 1,550. — [Buffer X Premium study, 2 Oct 2025](https://buffer.com/resources/x-premium-review/)
- Median engagement rate: Basic about 0.55%, Premium about 0.49%, Premium+ about 0.53%, free 0% (down from about 0.15%, reaching 0% by March 2025). — [Buffer X Premium study](https://buffer.com/resources/x-premium-review/)
- Platform-wide median reach fell from near 1,000 (August 2024) to under 750 (August 2025). — [Buffer X Premium study](https://buffer.com/resources/x-premium-review/)
- By format on Premium: text near 0.9%, video above 0.7%, image 0.4 to 0.5%, link 0.25 to 0.3%. Free: text about 0.25%, image about 0.2%, link 0%. — [Buffer X Premium study](https://buffer.com/resources/x-premium-review/)
- Buffer's caveats: follower count alone does not explain the gap, findings "suggest" rather than prove a Premium effect, and more reach is not automatically better outcomes. — [Buffer X Premium study](https://buffer.com/resources/x-premium-review/)
- Premium is priced at $8/month in Buffer's guide. — [Buffer algorithm guide](https://buffer.com/resources/twitter-timeline-algorithm/)
- Custom Timelines launched 22 April 2026 for Premium subscribers. — [TechCrunch, 23 Apr 2026](https://techcrunch.com/2026/04/23/x-is-shutting-down-communities-because-of-low-usage-and-lots-of-spam/)
- A single-account test of 3 threads versus 3 Premium long-form posts (under 400 followers): 10,783 versus 11,846 total impressions; the author called it "a close call". DATED (January 2024), n=6. — [Hootsuite experiment](https://blog.hootsuite.com/experiment-x-threads-vs-longform-posts)
- Long single posts (over 280 characters) got about the same median views as short single posts (1.03x; 44 accounts). — [OpenTweet, 11 Dec 2026](https://opentweet.io/blog/do-twitter-threads-get-more-views)

### Inferences
- For an account starting near zero, $8/month Premium looks like table stakes: the free-tier median of 0% engagement means most free posts get no interaction at all.
- Premium+ roughly doubles Premium's median reach in Buffer's data, but self-selection (heavier, more skilled posters buy the top tier) is uncontrolled, so the extra cost is harder to justify for a freelancer.
- Long posts carry no measurable view penalty versus short ones, so length should follow the content.

### Gaps
- X's help-centre Premium page returned HTTP 403, so the official per-tier wording on reply prioritisation, current prices and Article eligibility is unverified here.
- No dataset on X Articles reach was found; the only claims are two anecdotal dev.to posts by one author (snippet only, unverified).
- No measurement of reply ranking by tier was found.
- The open-source README does not mention Premium, so the mechanism behind the gap is not visible in public code.

## 4. Format comparison with numbers; are threads still worth it?

### Takeaway
Text is the best-performing format on X in Buffer's data (3.56% median engagement versus 3.40% image, 2.96% video, 2.25% link), and the one late-2026 dataset on threads found a thread's opening post gets a median 56% fewer views than a single post from the same account. Threads look like a poor default; single posts (short or long) are safer.

### Cited Findings
- Median engagement rate by format on X, 2025 data: text 3.56%, image 3.40%, video 2.96%, link 2.25%. Part of a 52M+ post, 10-platform study. — [Buffer State of Social Media Engagement 2026, 5 Mar 2026](https://buffer.com/resources/state-of-social-media-engagement-2026/)
- X median engagement rose about 44% year over year (about 2.0% in 2024 to about 2.8% in 2025); Buffer says this likely reflects user-base or metric-definition changes. — [Buffer State of Social Media Engagement 2026](https://buffer.com/resources/state-of-social-media-engagement-2026/)
- Threads versus single posts, 12 Oct to 3 Dec 2026, 33 accounts (1,883 threads, 5,743 single posts), same-account comparison: thread opener 0.44x the median views of a single post (26 accounts lower, 5 higher, 2 equal). Text-only 0.63x; with images 0.42x. Long single post versus thread opener: 2.3x higher (7 accounts only). — [OpenTweet, 11 Dec 2026](https://opentweet.io/blog/do-twitter-threads-get-more-views)
- OpenTweet caveats: only the first post of each thread was measured, likes/replies/bookmarks had a median of 0 for both formats, and the accounts are customers posting through scheduling software. — [OpenTweet](https://opentweet.io/blog/do-twitter-threads-get-more-views)
- Metricool, 1,123,528 posts from 15,116 accounts, 2024 to 2025: impressions per post 2,864.78 to 2,711.39 (-5%); interactions 37.83 to 42.71 (+12%); engagement 1.32 to 1.58 (+19%); reposts 4.93 to 6.67 (+35%); replies 2.10 to 2.56 (+21%); likes 30.25 to 32.89 (+8%); profile clicks 8.29 to 5.68 (-31%); weekly posts 15.97 to 17.34 (+8%). — [Metricool X statistics, 26 Feb 2026](https://metricool.com/x-twitter-statistics/)
- Socialinsider, 10.29M X posts from 112,996 brand accounts: engagement rate by followers 0.15% (2024) to 0.12% (2025), 0.10% in Q3 2026 (lowest of four platforms); average likes per post 40 to 15; views per post 1,430 to 2,979; posts per month 50 to 70. — [Socialinsider X benchmarks, updated 4 Nov 2026](https://www.socialinsider.io/blog/twitter-benchmarks/)
- Rival IQ (Quid), 150 companies per industry across 18 industries: X median engagement rate by followers 0.03% in 2025, up from 0.015% in 2024, called the platform's "first meaningful lift"; TikTok 2.01%, Instagram 0.30%, YouTube 0.21%. — [Quid/Rival IQ 2026 benchmark report, 5 Mar 2026](https://www.quid.com/knowledge-hub/resource-library/blog/2026-social-media-industry-benchmark-report)
- The 2026 ranker models "photo expand", "video open", "video quality view" and "video continuation seconds" as separate predicted actions. — [xai-org/x-algorithm](https://github.com/xai-org/x-algorithm)
- Snippet only: Ordinal reports posts of 100 to 200 characters have the highest engagement rate in its data. — [Ordinal](https://www.tryordinal.com/blog/twitter-x-engagement-data-study)

### Inferences
- Conflict on direction: Buffer (+44%), Metricool (+19%) and Rival IQ (doubling from a tiny base) show X engagement rising in 2025; Socialinsider shows it falling (0.15% to 0.12% to 0.10%). Socialinsider counts only likes plus reposts over followers and its likes-per-post fell 62% while views doubled, so the split is partly definitional.
- Profile clicks per post fell 31% in Metricool's data. For a freelancer, profile clicks are the step before a client inquiry, so rising engagement does not translate into more people checking who you are.
- Brand-account benchmarks (Socialinsider, Rival IQ) understate what an individual can get; Buffer and Metricool samples skew toward small businesses and creators and are closer to a solo freelancer.
- Threads: one small, vendor-run but well-designed dataset says thread openers get fewer views. Combined with the author-diversity decay in the code (later posts by the same author are down-weighted in a feed), the case for threads as a default is weak. A single long post is the better container for a case study.

### Gaps
- No large 2026 dataset on polls, Articles or native video views on X was found.
- No format data split by account size was found.
- Socialinsider's page has internal inconsistencies (70M versus 198M posts; "+50%" views versus figures implying about +108%), so its exact numbers should be used with care.

## 5. Replies as a growth tactic, Communities, lists, Spaces

### Takeaway
The reply strategy is consistent with the ranking code (replies, profile clicks and follows are modelled actions; out-of-network posts are discounted) but no dataset measuring follower growth or leads from replying was found; published advice is vendor opinion. Communities no longer exist: X shut them down in May 2026.

### Cited Findings
- Replying to comments on your own posts is associated with about +8% engagement on X, the smallest lift of the platforms studied (Threads +42%, LinkedIn +30%, Bluesky +5%); Buffer calls it its least certain result. Reply analysis covered nearly 2M posts from 220,000+ accounts. — [Buffer State of Social Media Engagement 2026](https://buffer.com/resources/state-of-social-media-engagement-2026/)
- DATED 2023 weights: reply 13.5, reply engaged by author 75.0, good profile click 12.0, against like 0.5. — [twitter/the-algorithm-ml](https://github.com/twitter/the-algorithm-ml/blob/main/projects/home/recap/README.md)
- The 2026 model predicts "reply", "profile" click, "profile visit seconds" and "follow author", and filters out-of-network replies from the For You feed (OONRetweetReplyFilter). — [xai-org/x-algorithm](https://github.com/xai-org/x-algorithm)
- Reply-tactic advice (target accounts of 5k to 100k followers, reply within 30 minutes, 10 to 20 replies a day for 90 days) is unsourced and comes from the maker of a reply tool; no growth figures are given. — [dev.to / XreplyAI](https://dev.to/johnbuilds/does-replying-boost-your-reach-on-x-the-reply-boost-mechanism-explained-4jcf)
- Communities: Bier said they were "used by less than 0.4% of users" and "contributed to 80% of spam reports, financial scams, and malware on X". Shutdown 6 May 2026, migration deadline extended to 30 May. Replacement: XChat group chats with public joinable links (up to 500 members, aiming for 1,000) and Custom Timelines for Premium. — [TechCrunch, 23 Apr 2026](https://techcrunch.com/2026/04/23/x-is-shutting-down-communities-because-of-low-usage-and-lots-of-spam/)
- Snippet only: Nikita Bier stepped down as head of product in August 2026 after 13 months, staying as an adviser. — [Engadget](https://engadget.com/2231302/x-head-of-product-nikita-bier-leaving-the-company-one-year-after-joining/)

### Inferences
- Replies on other people's posts mostly reach people already reading that conversation, since out-of-network replies are filtered from For You. Their value is profile clicks and follows from a relevant audience, which fits a freelancer better than chasing impressions.
- The 150x "author replied" figure is 2023 data, and Buffer's 2025 measurement of replying to your own comments is only +8%. Replying to commenters is worth doing but is not the large multiplier often claimed.
- Any 2026 plan that relies on X Communities (for example Webflow or build-in-public Communities) is obsolete. The equivalents are XChat group chats, Custom Timelines, and plain topic following.

### Gaps
- No data on lists or Spaces in 2026 was found.
- The claim that "84% of fast-growing accounts relied on replies" appeared in search results without a traceable primary source: unverified.
- No measurement of whether Premium replies rank higher was found.

## 6. Posting frequency and best times, especially US/UK/Australia from India (IST)

### Takeaway
Both large timing datasets agree on Tuesday to Thursday and on Saturday being worst, but disagree on the hour: Buffer says 9 to 11 a.m. local with evenings worst, Sprout says noon to 6 p.m. local (11 a.m. to 4 p.m. for software/tech). Both are in the audience's local time, so from India the US window falls in the evening and night IST.

### Cited Findings
- Buffer, 8.7M+ posts, times normalised to local time: top slots Tuesday 9 a.m., Wednesday 10 a.m., Wednesday 9 a.m.; best days Wednesday, Tuesday, Thursday; worst Saturday then Friday; evenings 6 to 11 p.m. lowest every day. — [Buffer best time to post on X, 13 Mar 2026](https://buffer.com/resources/best-time-to-post-on-twitter-x/)
- Sprout Social, nearly 2 billion engagements, about 307,000 profiles across six platforms, 27 Nov 2025 to 27 Feb 2026, audience-local time: Tuesday to Thursday 12 to 6 p.m. peak; Monday 2 to 3 p.m. and 5 p.m.; Saturday avoid. Software and technology: Monday 1 p.m., Tuesday to Thursday 11 a.m. to 4 p.m., Friday 11 a.m. to 1 p.m.; weekends worst. — [Sprout Social, updated Mar 2026](https://sproutsocial.com/insights/best-times-to-post-on-twitter/)
- Buffer recommends about 3 to 5 posts per day if sustainable; this is advice, not a measured finding. — [Buffer algorithm guide](https://buffer.com/resources/twitter-timeline-algorithm/)
- Top-performing accounts post more than the median account, with the gap widest on text-forward platforms including X; no X-specific number is given. — [Buffer State of Social Media Engagement 2026](https://buffer.com/resources/state-of-social-media-engagement-2026/)
- Average account in Metricool's sample posts 17.34 times a week (about 2.5 a day). — [Metricool X statistics](https://metricool.com/x-twitter-statistics/)
- Brand accounts in Socialinsider's sample post about 70 times a month. — [Socialinsider X benchmarks](https://www.socialinsider.io/blog/twitter-benchmarks/)
- Posts older than 48 hours are filtered out of For You, and repeated posts by one author in a feed are progressively down-weighted. — [xai-org/x-algorithm](https://github.com/xai-org/x-algorithm)

### Inferences
- IST conversions (arithmetic, December/standard time; shift US and UK one hour earlier in their summer):
  - US Eastern 9 to 11 a.m. = 7:30 to 9:30 p.m. IST. US Eastern 12 to 4 p.m. (Sprout tech) = 10:30 p.m. to 2:30 a.m. IST.
  - US Pacific 9 to 11 a.m. = 10:30 p.m. to 12:30 a.m. IST.
  - UK 9 to 11 a.m. = 2:30 to 4:30 p.m. IST. UK 11 a.m. to 4 p.m. = 4:30 to 9:30 p.m. IST.
  - Sydney 9 to 11 a.m. (AEDT) = 3:30 to 5:30 a.m. IST; Sydney 11 a.m. to 4 p.m. = 5:30 to 10:30 a.m. IST.
- A workable live schedule from India: one post around 3 to 4 p.m. IST (UK morning) and one around 7:30 to 9 p.m. IST (US East morning, UK afternoon). Australia needs a scheduled post around 5:30 to 8 a.m. IST.
- The hour conflict between Buffer and Sprout is unresolved; the overlap is late morning to noon local, Tuesday to Thursday.
- Given author-diversity decay and the 48-hour cut-off, 1 to 3 good posts a day plus replies is better supported than high volume; the "3 to 5 a day" figure is opinion.

### Gaps
- No frequency study for X showing reach per post versus posts per day was found for 2026.
- Neither timing study isolates small personal accounts or developer audiences beyond Sprout's "software and technology" industry cut.

## 7. Build-in-public and dev/indie/Webflow/no-code communities: evidence of paying clients

### Takeaway
No reliable evidence was found that X produces paying web-development clients at a measurable rate. Everything located is self-reported anecdote or vendor marketing, and the one Webflow-agency case study surfaced credits LinkedIn referrals, not X.

### Cited Findings
- A 2026 "how freelancers find work on X" guide contains no named freelancers, client counts, revenue or timelines; its examples are hypothetical and it carries affiliate links. — [SolidGigs, 29 Oct 2026](https://solidgigs.com/blog/how-freelancers-find-work-on-x-in-year-growing-a-following-from-zero/)
- Profile clicks per post on X fell 31% from 2024 to 2025 (8.29 to 5.68). — [Metricool X statistics](https://metricool.com/x-twitter-statistics/)
- Snippet only, self-reported, unverified: a dev.to author claims 12 inbound inquiries, 8 converted, at $1,500 to $5,000 per project, with no time frame or source. — [dev.to](https://dev.to/armorbreak/how-i-get-freelance-clients-without-upwork-or-fiverr-2l8d)
- Snippet only, self-reported: a personal-branding agency says it reached $1.7M revenue in 2025 selling X ghostwriting; this is an agency selling X services, not a developer winning clients. — [Indie Hackers](https://www.indiehackers.com/post/from-20-ghostwriting-gigs-to-a-6-figure-mrr-personal-branding-agency-2uOYZhXJmo2duGIkx3zc)
- Snippet only: a six-figure Webflow agency case study attributes its client base to LinkedIn referrals (page returned HTTP 403, details not verified). — [Indie Hackers](https://www.indiehackers.com/post/how-i-grew-a-client-base-for-my-6-figure-webflow-agency-through-linkedin-referrals-7a00001f9e)
- Snippet only: a freelancer on WIP reports one inbound client lead from niche posting. — [WIP](https://wip.co/posts/got-a-question-for-the-freelancers-yz6b79)

### Inferences
- The build-in-public audience on X is mostly other builders. That is useful for referrals, subcontracting and peer reputation, but the direct buyer (a marketing lead or founder who needs a site) is not shown to be reachable at scale by any source here.
- Absence of evidence is itself a finding: after targeted searches, no freelancer with verifiable numbers attributing web-development revenue to X in 2025 to 2026 was found.
- The most defensible use of X for a freelance developer is as a credibility and relationship channel (founders, agency owners, other developers who refer work), measured by DMs and profile clicks rather than followers.

### Gaps
- No survey of freelancers' client-acquisition channels that isolates X was found.
- Dickie Bush, Sahil Bloom, Tweet Hunter and Typefully material was not fetched; none surfaced with client-revenue data in searches.
- No Webflow-specific or no-code-specific X case study with numbers was found.

## 8. DMs on X: open DMs, XChat changes, conversion

### Takeaway
DMs have been rebuilt as XChat (encrypted, with group chats), and in September 2026 X launched "X Numbers", shareable codes that let anyone message or call you without following or a message request. No data on DM-to-client conversion was found.

### Cited Findings
- X Numbers officially launched in September 2026: numeric codes that let people message or start audio/video calls via XChat "without users needing to accept message requests or follow each other". Users can hide, disable or regenerate the code. The article suggests uses such as contacting prospects and business partners. — [Social Media Today, 22 Sep 2026](https://www.socialmediatoday.com/news/x-numbers-officially-launch/831091/)
- The standalone XChat app launched in April 2026 and was removed from the Apple and Google Play stores in mid-September 2026; X gave no explanation. — [Social Media Today, 22 Sep 2026](https://www.socialmediatoday.com/news/x-numbers-officially-launch/831091/)
- Bier in April 2026: "We're going to be investing heavily in XChat"; group chats support up to 500 members with joinable public links. — [TechCrunch, 23 Apr 2026](https://techcrunch.com/2026/04/23/x-is-shutting-down-communities-because-of-low-usage-and-lots-of-spam/)
- The 2026 ranker models "share via DM" as a positive predicted action. — [xai-org/x-algorithm](https://github.com/xai-org/x-algorithm)
- Snippet only: XChat replaced the DM inbox for users from late 2025, with older messages under an "unencrypted" tab. — [TechCrunch, 4 Sep 2025](https://techcrunch.com/2025/09/04/xs-encrypted-dm-feature-xchat-is-rolling-out-more-broadly); [PiunikaWeb, 10 Dec 2025](https://piunikaweb.com/2025/12/10/x-formerly-twitter-has-replaced-dms-with-x-chat-for-all-users/)

### Inferences
- A freelancer can lower inquiry friction by keeping messages open and, if comfortable, putting an X Number in the bio or on a portfolio contact page, since it bypasses the message-request step.
- Posts worth forwarding privately (share via DM) are rewarded by the ranker, which suits useful how-to or teardown posts.
- X's messaging strategy is unstable (app launched and pulled within five months), so client conversations should move to email or a call quickly.

### Gaps
- No conversion-rate data for X DMs was found; one dev.to claim of DMs rising from 5 to 42 a quarter is a single unverified author (snippet only).
- Current message-request defaults and whether open DMs require Premium were not confirmed (help centre returned 403).

## 9. Platform health in 2026 and alternatives: is X worth 25% of a freelancer's social effort?

### Takeaway
X is flat to slightly declining on mobile (123.7M mobile DAU in July 2026, down 7%) but still large and growing on web, while Threads has passed it on mobile (147M DAU) and Bluesky is shrinking fast (about 3M DAU). Third-party trackers disagree sharply, and no source shows B2B buyers concentrated on X; Forrester's 17,000-buyer survey does not mention X among top platforms. A 25% share looks high unless the freelancer's buyers are specifically tech founders.

### Cited Findings
- Similarweb via TechCrunch: X mobile DAU 123.7M in July 2026 (down 7% year over year); X mobile MAU down about 3% in June; X app MAU about 302M; X web visits 4.7B in July 2026 (up 5.3%). Threads DAU 147M (up 21.3%). Bluesky mobile MAU 10.4M in June 2026 (down 27.2%), mobile DAU about 3M (down 25.6%). — [TechCrunch, 11 Aug 2026](https://techcrunch.com/2026/08/11/blueskys-active-user-base-is-shrinking-as-its-focus-expands-beyond-the-app/)
- Median engagement rate 2025: LinkedIn about 6.1 to 6.2% (down about 5%), Threads about 3.6% (down about 18%), X about 2.5 to 2.8% (up about 44%); Bluesky median about 4 interactions per post. — [Buffer State of Social Media Engagement 2026](https://buffer.com/resources/state-of-social-media-engagement-2026/)
- Forrester's "2026 Buyer Insights: Social Media Preferences" survey of more than 17,000 global business buyers ranks Facebook most cited, then Instagram, YouTube, then LinkedIn; the article does not mention X. — [Forrester, 27 Jan 2026](http://www.forrester.com/blogs/social-media-takes-center-stage-in-b2b-buying-even-in-the-ai-era/)
- X's ad revenue fell from $2.43B (2021) to an estimated $1.25B (2025, eMarketer projection); Kantar marketer trust fell from 22% (2022) to 12% (2024). — [PPC Land, 30 Jul 2026](https://ppc.land/x-drops-year-old-link-penalty-musk-tells-zuckerberg-on-platform/)
- Snippet only, conflicting: Apptopia reported X DAU up 22% globally and Threads down 21% in Q1 2026. — [Apptopia](https://apptopia.com/en/insights/threads-is-bleeding-users/)
- Snippet only: Comscore via eMarketer has X's US unique visitors flat at 132.5M (June 2025) to 132.8M (March 2026) while Threads fell 43% and Bluesky 44% (page returned 403). — [eMarketer](https://www.emarketer.com/content/x-outlasting-its-would-be-replacements)
- Snippet only: Forrester says 59% of B2B marketers still keep a branded X handle. — [Forrester](https://www.forrester.com/blogs/no-clickbait-here-linkedin-is-clearly-king-of-b2b-social-media)

### Inferences
- Conflict: Similarweb (X down, Threads up) and Apptopia/Comscore (X up or flat, Threads down) point in opposite directions. The safe reading is that X is roughly stable at well over 100M mobile daily users plus a large web audience, and none of the "replacements" has displaced it for tech conversation.
- Bluesky is not worth a freelancer's time on these numbers. Threads has reach but no evidence here of a developer-buyer audience.
- LinkedIn has more than twice X's median engagement rate in Buffer's data and is where B2B evidence concentrates. Combined with section 7 (no client-revenue evidence for X), X fits better as a secondary channel, perhaps 10 to 15% of effort, rising toward 25% only if targeting startup founders and the indie/SaaS scene, who remain active on X. This is a judgment, not a measured result.

### Gaps
- No 2026 survey measuring B2B buyer or founder presence on X specifically was found.
- X does not publish audited user numbers; all figures are third-party estimates.
- No India-specific or developer-specific audience data was found.

## 10. Source register (name, URL, date, method, quality)

### Takeaway
Six A-rated first-party datasets and two code repositories carry almost all the weight; practitioner sources on tactics are mostly vendor opinion.

### Cited Findings
- 1. xai-org/x-algorithm README. Fetched. Updated through 26 Oct 2026. Open-source code and documentation; weights not listed. Quality A. — [GitHub](https://github.com/xai-org/x-algorithm)
- 2. twitter/the-algorithm-ml heavy-ranker README. Fetched. Weights dated 5 Apr 2023. Open-source code. Quality A, DATED. — [GitHub](https://github.com/twitter/the-algorithm-ml/blob/main/projects/home/recap/README.md)
- 3. Buffer, "Does X Premium Really Boost Your Reach?". Fetched. 2 Oct 2025. 18.8M posts, 71,000 accounts, Aug 2024 to Aug 2025, medians. Quality A. — [Buffer](https://buffer.com/resources/x-premium-review/)
- 4. Buffer, "Do Posts with Links Affect Content Performance on X?". Fetched. 14 Oct 2025. Same 18.8M-post dataset. Quality A. — [Buffer](https://buffer.com/resources/links-on-x/)
- 5. Buffer, State of Social Media Engagement 2026. Fetched. 5 Mar 2026. 52M+ posts, 10 platforms; reply analysis about 2M posts, 220,000+ accounts. Quality A. — [Buffer](https://buffer.com/resources/state-of-social-media-engagement-2026/)
- 6. Buffer, best time to post on X. Fetched. 13 Mar 2026. 8.7M+ posts, local time; date range not stated. Quality A. — [Buffer](https://buffer.com/resources/best-time-to-post-on-twitter-x/)
- 7. Sprout Social, best times to post on X. Fetched. Updated Mar 2026. Nearly 2B engagements, about 307,000 profiles, 27 Nov 2025 to 27 Feb 2026. Quality A. — [Sprout Social](https://sproutsocial.com/insights/best-times-to-post-on-twitter/)
- 8. Metricool X statistics (2026 Social Media Study). Fetched. 26 Feb 2026. 1,123,528 posts, 15,116 accounts, 2024 versus 2025. Quality A. — [Metricool](https://metricool.com/x-twitter-statistics/)
- 9. Socialinsider X benchmarks. Fetched. Published 16 Jan 2026, modified 4 Nov 2026. 10.29M X posts, 112,996 brand accounts. Quality A, with internal inconsistencies. — [Socialinsider](https://www.socialinsider.io/blog/twitter-benchmarks/)
- 10. Rival IQ / Quid 2026 Social Media Industry Benchmark Report. Fetched. 5 Mar 2026. 150 companies per industry, 18 industries. Quality A (brand accounts only). — [Quid](https://www.quid.com/knowledge-hub/resource-library/blog/2026-social-media-industry-benchmark-report)
- 11. Forrester, 2026 Buyer Insights: Social Media Preferences. Fetched. 27 Jan 2026. Survey of 17,000+ business buyers. Quality A (no X-specific numbers). — [Forrester](http://www.forrester.com/blogs/social-media-takes-center-stage-in-b2b-buying-even-in-the-ai-era/)
- 12. TechCrunch on Bluesky/X/Threads usage. Fetched. 11 Aug 2026. Similarweb third-party estimates. Quality B. — [TechCrunch](https://techcrunch.com/2026/08/11/blueskys-active-user-base-is-shrinking-as-its-focus-expands-beyond-the-app/)
- 13. TechCrunch on Communities shutdown. Fetched. 23 Apr 2026. Relays official statements by X's head of product. Quality A for the statements. — [TechCrunch](https://techcrunch.com/2026/04/23/x-is-shutting-down-communities-because-of-low-usage-and-lots-of-spam/)
- 14. PPC Land on the link penalty. Fetched. 30 Jul 2026. Relays dated quotes from Bier and Musk (A for the quotes); own analysis and 94% figure B. — [PPC Land](https://ppc.land/x-drops-year-old-link-penalty-musk-tells-zuckerberg-on-platform/)
- 15. PPC Land on the algorithm release. Fetched. 21 Jan 2026. Code walkthrough. Quality B. — [PPC Land](https://ppc.land/xs-algorithm-source-code-drops-what-it-reveals-about-the-platforms-feed-mechanics/)
- 16. Social Media Today on X Numbers. Fetched. 22 Sep 2026. Trade press relaying X product statements. Quality B. — [Social Media Today](https://www.socialmediatoday.com/news/x-numbers-officially-launch/831091/)
- 17. OpenTweet, threads versus single posts. Fetched. 11 Dec 2026. 33 accounts, 1,883 threads, 5,743 single posts, same-account medians; vendor. Quality B. — [OpenTweet](https://opentweet.io/blog/do-twitter-threads-get-more-views)
- 18. Buffer, how the X algorithm works in 2026. Fetched. 24 Feb 2026. Guide mixing Buffer data with third-party claims. Quality B. — [Buffer](https://buffer.com/resources/twitter-timeline-algorithm/)
- 19. Hootsuite, threads versus long-form experiment. Fetched. 31 Jan 2024. Six posts, one account. Quality C, DATED. — [Hootsuite](https://blog.hootsuite.com/experiment-x-threads-vs-longform-posts)
- 20. Hackernoon, "I read X's open source algorithm". Fetched. 10 Mar 2026. No code citations; author sells a growth tool. Quality C. — [Hackernoon](https://hackernoon.com/i-read-xs-open-source-algorithm-heres-what-actually-matters-in-2026)
- 21. dev.to / XreplyAI on the reply boost. Fetched. 2 June, year inferred as 2026. Unsourced vendor advice. Quality C. — [dev.to](https://dev.to/johnbuilds/does-replying-boost-your-reach-on-x-the-reply-boost-mechanism-explained-4jcf)
- 22. SolidGigs, how freelancers find work on X. Fetched. 29 Oct 2026. Hypothetical examples, affiliate links. Quality C. — [SolidGigs](https://solidgigs.com/blog/how-freelancers-find-work-on-x-in-year-growing-a-following-from-zero/)

### Inferences
- Buffer's four pieces draw on overlapping data (one 18.8M-post X dataset), so they should count as one or two independent datasets, not four, when weighing agreement.
- Brand-account benchmarks (9, 10) describe a different population from a solo freelancer; use them for trend direction only.

### Gaps
- Not fetched (403 or not attempted): X help centre Premium page, eMarketer, Apptopia, Indie Hackers Webflow agency post, Hootsuite and Sprout annual reports, Tweet Hunter/Typefully blogs.

## 11. Where sources agree and disagree, and trust ranking

### Takeaway
Sources agree on Premium's reach advantage, text as the strongest format, midweek posting, and Saturday being worst. They disagree on whether links are still suppressed, whether X engagement is rising or falling, the best hour, and whether X's audience is growing.

### Cited Findings

| Topic | Agreement | Disagreement or caveat | Sources |
|---|---|---|---|
| Ranking mechanism | Weighted sum of predicted action probabilities; negatives subtract | 2026 weights unpublished; 27x/150x figures are 2023 | [xai-org](https://github.com/xai-org/x-algorithm); [the-algorithm-ml](https://github.com/twitter/the-algorithm-ml/blob/main/projects/home/recap/README.md); [PPC Land](https://ppc.land/xs-algorithm-source-code-drops-what-it-reveals-about-the-platforms-feed-mechanics/) |
| Grok-based ranker | Transformer ranker, no hand-engineered features | README does not name Grok; PPC Land says Grok-1 derived | [xai-org](https://github.com/xai-org/x-algorithm); [PPC Land](https://ppc.land/xs-algorithm-source-code-drops-what-it-reveals-about-the-platforms-feed-mechanics/) |
| Link suppression | Link posts perform worst of all formats | Musk/Bier (Jul 2026): no penalty for over a year. Buffer (to Aug 2025): 0% median engagement on free link posts. No post-July-2026 data | [PPC Land](https://ppc.land/x-drops-year-old-link-penalty-musk-tells-zuckerberg-on-platform/); [Buffer links](https://buffer.com/resources/links-on-x/) |
| Premium reach | About 10x median impressions versus free | Observational; self-selection; data ends Aug 2025; not visible in open-source README | [Buffer Premium](https://buffer.com/resources/x-premium-review/); [xai-org](https://github.com/xai-org/x-algorithm) |
| Best format | Text first, then image, video, link | Brand benchmarks do not split X by format | [Buffer engagement 2026](https://buffer.com/resources/state-of-social-media-engagement-2026/); [Socialinsider](https://www.socialinsider.io/blog/twitter-benchmarks/) |
| Threads | Format matters less than content (Hootsuite); long posts equal short posts in views | OpenTweet: thread openers get 56% fewer views; Hootsuite (2024, n=6): near tie | [OpenTweet](https://opentweet.io/blog/do-twitter-threads-get-more-views); [Hootsuite](https://blog.hootsuite.com/experiment-x-threads-vs-longform-posts) |
| X engagement trend | Impressions per post down about 5% | Up: Buffer +44%, Metricool +19%, Rival IQ doubled. Down: Socialinsider 0.15% to 0.10% | [Buffer](https://buffer.com/resources/state-of-social-media-engagement-2026/); [Metricool](https://metricool.com/x-twitter-statistics/); [Quid](https://www.quid.com/knowledge-hub/resource-library/blog/2026-social-media-industry-benchmark-report); [Socialinsider](https://www.socialinsider.io/blog/twitter-benchmarks/) |
| Best days | Tuesday to Thursday best; Saturday worst | None | [Buffer times](https://buffer.com/resources/best-time-to-post-on-twitter-x/); [Sprout](https://sproutsocial.com/insights/best-times-to-post-on-twitter/) |
| Best hour | Late morning overlap | Buffer: 9 to 11 a.m., evenings worst. Sprout: 12 to 6 p.m. | [Buffer times](https://buffer.com/resources/best-time-to-post-on-twitter-x/); [Sprout](https://sproutsocial.com/insights/best-times-to-post-on-twitter/) |
| Replying | Replies are a modelled positive action | Only +8% measured lift on X for replying to comments; "reply guy" growth numbers unsourced | [Buffer](https://buffer.com/resources/state-of-social-media-engagement-2026/); [dev.to](https://dev.to/johnbuilds/does-replying-boost-your-reach-on-x-the-reply-boost-mechanism-explained-4jcf) |
| Communities | Shut down May 2026 | None | [TechCrunch](https://techcrunch.com/2026/04/23/x-is-shutting-down-communities-because-of-low-usage-and-lots-of-spam/) |
| User trend | Bluesky shrinking; X web traffic up | Similarweb: X mobile DAU -7%, Threads +21%. Apptopia (snippet): X +22%, Threads -21% | [TechCrunch](https://techcrunch.com/2026/08/11/blueskys-active-user-base-is-shrinking-as-its-focus-expands-beyond-the-app/); [Apptopia](https://apptopia.com/en/insights/threads-is-bleeding-users/) |
| Clients from X | No verified evidence in any source | Anecdotes only; Webflow agency case credits LinkedIn | [SolidGigs](https://solidgigs.com/blog/how-freelancers-find-work-on-x-in-year-growing-a-following-from-zero/); [Indie Hackers](https://www.indiehackers.com/post/how-i-grew-a-client-base-for-my-6-figure-webflow-agency-through-linkedin-referrals-7a00001f9e) |

Ranked list, most to least trustworthy for this question:
- 1. xai-org/x-algorithm README: primary source for the current ranker. — [GitHub](https://github.com/xai-org/x-algorithm)
- 2. Buffer X Premium study: largest X-specific dataset, medians, stated caveats. — [Buffer](https://buffer.com/resources/x-premium-review/)
- 3. Buffer State of Social Media Engagement 2026: format and cross-platform medians. — [Buffer](https://buffer.com/resources/state-of-social-media-engagement-2026/)
- 4. Sprout Social best times: largest timing dataset with a tech-industry cut. — [Sprout Social](https://sproutsocial.com/insights/best-times-to-post-on-twitter/)
- 5. Metricool X statistics: 1.1M posts, includes profile clicks. — [Metricool](https://metricool.com/x-twitter-statistics/)
- 6. Buffer links study: same dataset as 2, less method detail. — [Buffer](https://buffer.com/resources/links-on-x/)
- 7. Buffer best time to post: large sample, date range unstated. — [Buffer](https://buffer.com/resources/best-time-to-post-on-twitter-x/)
- 8. TechCrunch Communities and PPC Land link-penalty articles: reliable for dated official quotes. — [TechCrunch](https://techcrunch.com/2026/04/23/x-is-shutting-down-communities-because-of-low-usage-and-lots-of-spam/); [PPC Land](https://ppc.land/x-drops-year-old-link-penalty-musk-tells-zuckerberg-on-platform/)
- 9. twitter/the-algorithm-ml: authoritative but from April 2023. — [GitHub](https://github.com/twitter/the-algorithm-ml/blob/main/projects/home/recap/README.md)
- 10. Rival IQ / Quid and Socialinsider benchmarks: large but brand-only, and Socialinsider's page is internally inconsistent. — [Quid](https://www.quid.com/knowledge-hub/resource-library/blog/2026-social-media-industry-benchmark-report); [Socialinsider](https://www.socialinsider.io/blog/twitter-benchmarks/)
- 11. TechCrunch/Similarweb usage figures: third-party estimates contradicted by Apptopia. — [TechCrunch](https://techcrunch.com/2026/08/11/blueskys-active-user-base-is-shrinking-as-its-focus-expands-beyond-the-app/)
- 12. OpenTweet threads study: the only late-2026 thread data, but 33 accounts and a vendor. — [OpenTweet](https://opentweet.io/blog/do-twitter-threads-get-more-views)
- 13. Forrester buyer survey: strong survey, silent on X. — [Forrester](http://www.forrester.com/blogs/social-media-takes-center-stage-in-b2b-buying-even-in-the-ai-era/)
- 14. PPC Land algorithm walkthrough, Social Media Today, Buffer algorithm guide: useful secondary reading. — [PPC Land](https://ppc.land/xs-algorithm-source-code-drops-what-it-reveals-about-the-platforms-feed-mechanics/); [Social Media Today](https://www.socialmediatoday.com/news/x-numbers-officially-launch/831091/); [Buffer](https://buffer.com/resources/twitter-timeline-algorithm/)
- 15. Hootsuite experiment, Hackernoon, dev.to/XreplyAI, SolidGigs: opinion or tiny samples; do not rely on their numbers. — [Hootsuite](https://blog.hootsuite.com/experiment-x-threads-vs-longform-posts); [Hackernoon](https://hackernoon.com/i-read-xs-open-source-algorithm-heres-what-actually-matters-in-2026); [dev.to](https://dev.to/johnbuilds/does-replying-boost-your-reach-on-x-the-reply-boost-mechanism-explained-4jcf); [SolidGigs](https://solidgigs.com/blog/how-freelancers-find-work-on-x-in-year-growing-a-following-from-zero/)

### Inferences
- The best-supported tactical stack for a solo freelance developer on X: pay for Premium, post single text or image posts (not threads) Tuesday to Thursday in the target market's late morning, reply in relevant conversations for profile clicks, keep DMs open, and judge the channel by inquiries rather than impressions.
- The weakest-supported claims in circulation: specific 2026 engagement multipliers, reply-guy growth rates, Articles outperforming threads, and X as a proven client source.

### Gaps
- No independent large dataset covers the second half of 2026, after the link-penalty statement, the Communities shutdown and the August to October algorithm updates.
