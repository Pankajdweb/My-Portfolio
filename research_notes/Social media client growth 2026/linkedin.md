# LinkedIn for a solo freelance web developer: how to win clients in 2025–2026

Scope: how the feed distributes content, which formats work, profile setup, outreach, and examples. The developer works in Webflow, WordPress and Framer, does migrations and builds AI-built SaaS MVPs. Buyers are SMB owners, SaaS founders and agencies in the US, UK and AU. The developer posts from India (IST). Research date: 2026-12-16. Most third-party "algorithm" content is from tool vendors with no public methodology, and the notes flag this where it applies.

## 1. What LinkedIn has said about the feed algorithm (2025–2026), and what large datasets show about reach by format

### Takeaway
On 12 March 2026 LinkedIn officially said its feed now uses LLM-augmented "Generative Recommender" ranking and LLM-embedding retrieval. It said it rewards "genuine insight, actionable ideas" and current, topical expertise, and that it is filtering out engagement bait, pods, comment automation and recycled thought-leadership posts. Independent data from company pages, full-year 2025, puts native documents (PDF carousels) and multi-image posts at the top for engagement and external-link posts at the bottom. Overall reach per post fell sharply in 2025.

### Cited Findings
**Official LinkedIn statements**
- On 12 Mar 2026 LinkedIn said it is upgrading feed ranking with "larger sequence models, known as Generative Recommenders, augmented with large language models (LLMs)", and that the changes "are already rolling out". The models use industry, skills, experience, geography and engagement over time. — [LinkedIn News, "Improving the Feed" (12 Mar 2026)](https://news.linkedin.com/2026/ImprovingTheFeed)
- Favoured: posts with "genuine insight, actionable ideas, and thoughtful perspectives", content matched to members' interests (including out-of-network), and real conversations. Curbed: engagement bait ("comment to agree" prompts, videos that don't match their text), repetitive or recycled click-driven posts, comment automation, engagement pods and unauthorized third-party tools. The post does not mention links, dwell time, saves or AI-generated content, and gives no metrics. — [LinkedIn News (12 Mar 2026)](https://news.linkedin.com/2026/ImprovingTheFeed)
- Social Media Today's coverage of the same update:
  - Recent activity now carries more weight, and the feed refreshes at each login.
  - Topics are matched semantically, without needing shared keywords. Its example: interest in "electrical engineering" can surface posts about "small modular reactors".
  - Expert commentary on breaking news can be surfaced "within minutes".
  - Recycled thought leadership that adds little will be downranked.
  - The author notes that reach per post could fall even as topical relevance rises.
  — [Social Media Today, Andrew Hutchinson (12 Mar 2026)](https://www.socialmediatoday.com/news/linkedin-updates-its-feed-algorithm/814638/)
- Engineering detail, via secondary coverage of the March 2026 engineering post:
  - Five feed retrieval systems were replaced by one dual-encoder LLM embedding model.
  - The ranker processes more than a thousand of a member's historical interactions as a sequence.
  - The system serves more than 1.3B members.
  — [VentureBeat](https://venturebeat.com/orchestration/how-linkedin-replaced-five-feed-retrieval-systems-with-one-llm-model-at-1-3); [ByteByteGo](https://blog.bytebytego.com/p/how-linkedin-feed-uses-llms-to-serve). The related research paper dates from Oct 2025. — [arXiv 2510.14223](https://arxiv.org/html/2510.14223v1)
- "360Brew" is described in creator blogs as a 150B-parameter LinkedIn ranking model. I could not confirm that name or size in LinkedIn's March 2026 announcement. — [DEV Community (unverified)](https://dev.to/nicolasai/reverse-engineering-linkedins-360brew-from-their-engineering-blog-4jm6)

**Independent datasets: reach and engagement**
- **Richard van der Blom, Algorithm Insights Report 2025** (1.8M posts, 58K profiles, 31K company pages), via secondary coverage:
  - Views were down about 50% year over year, engagement down 25%, and follower growth down 59%.
  - Company page posts reach about 1.6% of followers.
  - Personal profiles get 561% more reach than company pages.
  — [WrittenlyHub (2025)](https://www.writtenlyhub.com/news/linkedin-engagement-down-50-algorithm-insights-report-2025). I could not access the primary report, and these figures are not independently replicated.
- **Van der Blom 2026 edition:** about 1.3M posts from about 50K creators. — [Creator Science podcast ep. 307, "The state of LinkedIn in 2026"](https://podcast.creatorscience.com/richard-van-der-blom-2/). I found no primary format breakdown.
- **Socialinsider 2026 LinkedIn Benchmarks** (full-year 2025 data; 2.45M organic posts from about 26K company pages; published 16 Mar 2026, updated 6 Nov 2026):
  - Engagement rate by impressions, 2025 vs 2024:

    | Format | 2025 | 2024 |
    |---|---|---|
    | Native document (carousel) | 7.00% | 6.10% (about +14%) |
    | Multi-image | 6.45% | 6.60% |
    | Video | 6.00% | 5.60% |
    | Image | 5.30% | 4.85% |
    | Text | 4.50% | 4.00% |
    | Poll | 4.20% | 4.40% |
    | Link | 3.25% | 3.30% |
    | Overall average | 5.20% | — |

  — [Socialinsider (2026)](https://www.socialinsider.io/blog/linkedin-engagement-report/)
  - Quarterly 2026 figures: links fell to 2.50% and video to 5.25% in Q3 2026. — [Socialinsider](https://www.socialinsider.io/blog/linkedin-engagement-report/)
  - Average impressions per post for 1–5K-follower pages: documents 525, multi-image 490, video 355, poll 340, image 315, text 300, link 235. — [Socialinsider](https://www.socialinsider.io/blog/linkedin-engagement-report/)
  - Average video views fell 36% year over year; 1–5K-follower pages averaged 155 views in 2026, down from 190. — [Socialinsider](https://www.socialinsider.io/blog/linkedin-engagement-report/)
  - Caveat: the sample is company pages only, not personal profiles. Social Media Today notes that this conflicts with what LinkedIn itself has said about video. — [Social Media Today](https://www.socialmediatoday.com/news/report-shows-document-posts-on-linkedin-see-more-engagement/816551/)
- **AuthoredUp** (994,894 posts from 63,407 personal profiles, plus company-page posts; page dated Sep 2025). Personal-profile reach multipliers versus a baseline:

  | Format | Multiplier | Median reach change, year over year |
  |---|---|---|
  | Polls | 1.64x | −6.7% |
  | Documents | 1.45x | −25% |
  | Images | 1.18x | −27.4% |
  | Video | 1.10x | −27.6% |
  | Text | 0.88x | −28.4% |

  — [AuthoredUp, LinkedIn algorithm guide (Sep 2025)](https://authoredup.com/blog/linkedin-algorithm)
- **AuthoredUp on saves:**
  - Fewer than 3% of posts reach the "save" level.
  - One save is worth about 5x the reach of a like, and about 2x a meaningful comment.
  - Saved posts are linked to a 130% higher chance of a follow.
  - LinkedIn now shows save counts (but not who saved).

  These are vendor claims with no full methodology. — [AuthoredUp](https://authoredup.com/blog/linkedin-algorithm)
- **AuthoredUp on comments:** posts with comment-reply threads ("indirect comments") reportedly get up to 2.4x reach. — [AuthoredUp](https://authoredup.com/blog/linkedin-algorithm)
- **External links:**
  - AuthoredUp says link posts "get less initial distribution". In its data, single-link posts had the lowest reach, while 4+ links showed 3–5x higher median reach. — [AuthoredUp](https://authoredup.com/blog/linkedin-algorithm)
  - Secondary sources attribute a 60% or 68% link reach penalty to van der Blom, and say LinkedIn may hide comments that contain links. These figures conflict and are unverified. — [Metricool LinkedIn algorithm 2026](https://metricool.com/linkedin-algorithm/); [WrittenlyHub](https://www.writtenlyhub.com/news/linkedin-algorithm-llm-update)

### Inferences
- For a dev selling web builds, the official signal favours specific, expert, topical posts. Examples: Webflow or Framer platform changes, migration pitfalls, AI-built MVP lessons.
- With semantic topic matching, staying consistently on 2–3 niche topics should help the system match posts to founder and agency audiences beyond the dev's own network.
- PDF carousels (teardowns, migration checklists) and multi-image case studies are the best-evidenced formats.
- Text-only posts and posts with external links underperform. Put portfolio and Calendly links on the profile, not in posts.
- Polls show high reach multipliers on personal profiles. They are more likely to draw peers than buyers, so treat them as a reach tool.
- Saves are a high-value signal, which suits reference content such as checklists and "how much does X cost" breakdowns.

### Gaps
- I could not access van der Blom's primary 2025 or 2026 reports, so I have no verified format, link, dwell-time or comment multipliers from them.
- LinkedIn has made no 2025–2026 official statement quantifying dwell time, sends or link penalties. Its dwell-time explanation dates from 2020 (older).
- Buffer, Hootsuite and Metricool format-reach studies for personal profiles were not retrieved.

## 2. Status of Creator Mode, Top Voice, video tab, Thought Leader Ads, newsletters and link-in-comments

### Takeaway
- Creator Mode was retired as a toggle in March 2024 (older), and its features (Follow button, newsletters, Live, analytics) were opened to everyone.
- Since May 2025 the profile custom link button can no longer be added except by Premium Business, Sales Navigator or Recruiter subscribers.
- LinkedIn is pushing video hard on the advertising side (vertical video feed, BrandLink, Thought Leader Ads). Independent data shows organic video views falling.
- Link-in-first-comment is still common, but its benefit is disputed.

### Cited Findings
- **Creator Mode:**
  - The toggle was removed in March 2024, after profile hashtags went in February 2024.
  - The Follow-primary button, analytics, Live and newsletters are now open to all members.
  - The Follow button setting is under Settings > Visibility > Followers ("Make follow primary").
  — [Taplio](https://taplio.com/blog/linkedin-creator-mode); [Social Media Today](https://www.socialmediatoday.com/news/linkedins-removing-its-creator-mode-option/706585/); [Salesrobot](https://www.salesrobot.co/blogs/linkedin-creator-mode) (older, 2024)
- **Custom profile link button:**
  - On 27–28 May 2025 LinkedIn said it "no longer support[s] adding new links to your profile".
  - Existing links stay but can't be edited.
  - Premium Business, Sales Navigator and Recruiter members keep custom website buttons, which appear on profile, posts, messages and search.
  - Premium Company Pages keep custom CTA buttons, which reportedly get 10x more clicks.
  — [Social Media Today (27 May 2025)](https://www.socialmediatoday.com/news/linkedin-removes-custom-cta-button-for-profiles/749089/)
- **Video, BrandLink and Thought Leader Ads:**
  - LinkedIn renamed its Wire Program to BrandLink in May 2025 and added creators. Pre-roll ads run on creator or publisher videos.
  - LinkedIn reports 130% higher completion and 23% higher view rates than standard video ads.
  — [LinkedIn News (2025)](https://news.linkedin.com/2025/helping-brands-expand-their-reach-in-new-ways-with-video-from-to)
  - A 2026 LinkedIn post describes a Creator Marketplace and Thought Leader Ads that let brands boost creator or employee posts. — [LinkedIn News (2026)](https://news.linkedin.com/2026/how-linkedin-is-helping-b2b-marketers-reach-audiences-at-scale-w); [LinkedIn News, Creator Marketplace/BrandWorks (2026)](https://news.linkedin.com/2026/how-b2b-brands-can-drive-impact-with-creators-and-stronger-creat)
  - LinkedIn has an immersive vertical video feed. — [Sprout Social](https://sproutsocial.com/insights/linkedin-video/)
  - Organic video views per post fell 36% year over year on company pages. — [Socialinsider (2026)](https://www.socialinsider.io/blog/linkedin-engagement-report/)
- **Link-in-comments:**
  - AuthoredUp presents it as lower-penalty than an in-post link, and advises removing the preview card if a link stays in the post. — [AuthoredUp (Sep 2025)](https://authoredup.com/blog/linkedin-algorithm)
  - A webinar recap attributes to van der Blom the claim that LinkedIn hides comments containing links. — [Metricool](https://metricool.com/linkedin-algorithm/) (secondary, unverified)

### Inferences
- A free-account freelancer can't add a profile website button after May 2025. Use the Featured section, the About section, the Contact info website field, and the Services page.
- Premium Business restores the button, so weigh its cost against that.
- Thought Leader Ads, which let a page or member promote someone's post, could be a cheap way to put one strong case-study post in front of US/UK/AU founders. I found no small-budget performance data.

### Gaps
- I found no 2025–2026 source on changes to the Top Voice badge programme (the blue badge versus the earlier "community top voice" gold badge) or whether it is still awarded.
- I found no 2025–2026 data on newsletter reach or subscriber notifications for personal profiles.
- I found no verified status for the vertical video tab in all markets, including India.

## 3. Commenting strategy, posting frequency and best times for US/UK/AU buyers

### Takeaway
Comment and reply threads are favoured, and LinkedIn is clamping down on automated comments and pods. The data on how much comments drive reach is vendor-sourced and weak. Benchmarks agree on Tuesday–Thursday business-morning windows in the buyer's time zone. For an IST poster that means roughly 12:30–14:30 IST for the UK and evening or late-night IST for the US.

### Cited Findings
- LinkedIn is explicitly curbing comment automation and engagement pods, and promoting "real conversations with real people". — [LinkedIn News (12 Mar 2026)](https://news.linkedin.com/2026/ImprovingTheFeed)
- Comment-reply threads reportedly give up to 2.4x reach. AuthoredUp also says a high share of self-comments may be penalised, but gives no data. — [AuthoredUp (Sep 2025)](https://authoredup.com/blog/linkedin-algorithm)
- LinkedIn guidance, as reported by Adobe Express: commenting once a week can 3x your profile views. — [Adobe Express](https://www.adobe.com/express/learn/blog/linkedin-saves-shares) (date and primary LinkedIn source not verified)
- Other claims I could not trace to a primary study:
  - Longer comments (10–15+ words) give 2–2.5x reach.
  - Commenting on 10–20 posts gives +50% profile views.
  - AI-generated comments get 5x less author response.
  — These are unsourced creator posts, surfaced via [Stan](https://stan.store/blog/linkedin-engagement/). Treat them as unverified.
- Metricool's 2026 study of 673,658 posts: posts ending with a question get +77% comments. — via [Metricool LinkedIn algorithm 2026](https://metricool.com/linkedin-algorithm/)
- Frequency: AuthoredUp recommends 3–5 posts a week and no more than one per 24h. This is a recommendation, not measured data. — [AuthoredUp](https://authoredup.com/blog/linkedin-algorithm)
- Best times:
  - **Hootsuite** (with Critical Truth, more than 1M posts, Nov 2025): 8–9 AM Tuesday and Wednesday, with time-zone breakdowns. — [Hootsuite](https://blog.hootsuite.com/best-time-to-post-on-linkedin/)
  - **Sprout Social** (updated Mar 2026): Tuesday 11 AM–5 PM is best, plus Wednesday 11 AM–4 PM and Thursday 1–5 PM. Weekends are worst. — [Sprout Social](https://sproutsocial.com/insights/best-times-to-post-on-linkedin/)
  - **Buffer**, as cited secondhand: 4 PM Monday, Tuesday and Thursday; 2 PM Wednesday; 1 PM Friday. — via [Shopify roundup](https://www.shopify.com/blog/best-time-to-post-on-linkedin) (not verified against Buffer)
- LinkedIn says the new system favours recent activity and can surface topical posts within minutes. — [Social Media Today (Mar 2026)](https://www.socialmediatoday.com/news/linkedin-updates-its-feed-algorithm/814638/)

### Inferences
Time-zone conversion is my arithmetic, not sourced.

**Converting the windows to IST**

| Buyer region | Local window | IST equivalent |
|---|---|---|
| UK | 8–9 AM GMT (Hootsuite) | 13:30–14:30 IST (12:30–13:30 IST during BST) |
| US East | 8–11 AM ET | about 18:30–21:30 IST (standard time) |
| US West | morning | about 21:30–00:30 IST |
| Australia East | 8–9 AM AEDT | about 02:30–03:30 IST |

- Sydney mornings in IST are impractical. Schedule AU-targeted posts with a scheduler, or post at about 05:30–07:00 IST, which is AU midday or early afternoon.
- A practical split: post UK/EU-targeted content at about 13:30 IST and US-targeted content at about 19:00–20:00 IST. Spend 20–30 minutes replying to comments right after posting.
- Daily routine: leave 5–10 substantive comments on posts by target buyers (SaaS founders, agency owners), in their morning windows. This puts the dev's name and headline in front of buyers without relying on reach.

### Gaps
- I found no reliable primary data quantifying profile views or inbound leads produced per comment.
- I found no best-times data specific to Australia.
- I found no LinkedIn-official posting frequency guidance for 2025–2026.

## 4. Profile conversion (headline, featured, banner, buttons, services, SSI) and DM/outreach etiquette and limits in 2026

### Takeaway
- Profile links are now restricted on free accounts, so conversion depends on the headline, the Featured section, the Services page, About and the banner.
- Connection invitations are capped at about 100 per rolling week. This is vendor-reported, and LinkedIn does not publish the number.
- LinkedIn's March 2026 update explicitly targets unauthorized automation tools, so automated outreach is riskier.

### Cited Findings
- The custom profile button is restricted to Premium Business, Sales Navigator and Recruiter subscribers from May 2025. — [Social Media Today (May 2025)](https://www.socialmediatoday.com/news/linkedin-removes-custom-cta-button-for-profiles/749089/)
- The Follow-primary button is available to all members. — [Salesrobot](https://www.salesrobot.co/blogs/linkedin-creator-mode)
- LinkedIn curbs "unauthorized third-party tools" and comment automation. — [LinkedIn News (Mar 2026)](https://news.linkedin.com/2026/ImprovingTheFeed)
- Invitation limits:
  - About 100 per rolling 7-day window is commonly reported; some vendors say 100–200 for established accounts and less for new ones.
  - The limit resets 7 days after each invite.
  - Invite notes are 300 characters on desktop and about 200 on some mobile versions.
  - InMail doesn't count toward the invite limit.

  These are vendor blogs, not LinkedIn. — [Evaboot (2026)](https://evaboot.com/blog/how-many-connection-requests-send-on-linkedin); [Taplio](https://taplio.com/blog/linkedin-connection-request-limit); [Phantombuster](https://phantombuster.com/blog/social-selling/linkedin-connection-request-limit/)
- Free accounts reportedly get fewer personalized-note invites per month. No exact number is verified. — [Snov.io (2026)](https://snov.io/blog/linkedin-invitation-limit/)
- The LinkedIn semantic ranking model uses profile skills, experience, industry and geography to understand members. — [LinkedIn News (Mar 2026)](https://news.linkedin.com/2026/ImprovingTheFeed)

### Inferences
- **Headline:** state the buyer and the outcome rather than only "Web Developer". For example: "Webflow & Framer sites for B2B SaaS | WordPress→Webflow migrations | AI MVPs in weeks". The LLM-based system reads skills and experience to match topics.
- **Featured:** 2–3 case studies (PDF documents work well), a booking link, and the portfolio site.
- **Services page:** list Webflow, WordPress, Framer, Migration and MVP development.
- **Banner:** a one-line offer, social proof and a CTA.
- **Outreach:** connect with a personalized note that references their post or site, and comment on their content before you DM. Avoid automation tools.

### Gaps
- I found no 2025–2026 data on how much the Social Selling Index (SSI) matters or whether it affects reach. No reliable source was found.
- I found no official LinkedIn documentation of 2026 invitation or message limits.
- I found no data on Services page conversion (Request for Proposal leads).

## 5. Hooks and post structures that perform now, and what feels outdated

### Takeaway
- AuthoredUp's large 2025–2026 datasets favour short story-style hooks over question openers.
- Longer substantive posts (about 1,300–1,900 characters) outperform very short ones.
- LinkedIn is officially downranking engagement bait and recycled, low-substance thought leadership. That covers "comment YES", pods, mismatched videos and generic broetry-style recycled posts.

### Cited Findings
- Hooks (AuthoredUp, 309,614 posts, Dec 2025–May 2026):
  - Story hooks rank first at 2.60% median engagement; question openers rank last at 2.16%.
  - Hooks of 40 characters or fewer get 2.61%, versus 2.08% for hooks over 200 characters.
  - The data is correlational.
  — via [Promptslove summary](https://promptslove.com/blog/linkedin-hooks-for-founders-creators-b2b-brands/) and [AuthoredUp thought leadership](https://authoredup.com/blog/linkedin-thought-leadership). Secondary; verify.
- Length: posts of 1,300–1,900 characters get about +35% engagement and about 4x the reach of posts under 400 characters (AuthoredUp dataset of 372,126 posts, reported by a third party). — [Draper](https://draper.chat/blog/linkedin-post-length-b2b-founders-2026)
- AuthoredUp analysed 376,423 personal-profile posts (Sep 2025–Feb 2026) for medians by post style. — [AuthoredUp](https://authoredup.com/blog/linkedin-thought-leadership)
- Outdated or penalised content:
  - "Comment 'Yes' if you agree" prompts.
  - Videos unrelated to their text.
  - Repetitive, recycled, click-driven posts.
  - Pods and automation.
  — [LinkedIn News (Mar 2026)](https://news.linkedin.com/2026/ImprovingTheFeed); [Social Media Today (Mar 2026)](https://www.socialmediatoday.com/news/linkedin-updates-its-feed-algorithm/814638/)
- Overusing polls "can appear spammy". — [AuthoredUp](https://authoredup.com/blog/linkedin-algorithm)
- One critic notes that AuthoredUp, MagicPost and Metricool all sell LinkedIn tools and have not published full methodologies. — surfaced in search results; see [Stan blog](https://stan.store/blog/linkedin-engagement/)

### Inferences
- Structures that fit both the evidence and a web-dev offer:
  - A short story hook, such as "A SaaS founder lost 40% of signups after migrating to Webflow. Here's what broke."
  - A 1,300–1,900-character body with concrete numbers and screenshots.
  - A soft CTA such as "DM me 'audit'". Note that this phrasing could be read as comment bait if it asks people to comment.
- Before/after site teardowns as PDF carousels map onto the best-evidenced format and on LinkedIn's "actionable ideas" language.
- The broetry style of one-line paragraphs plus a generic lesson matches LinkedIn's "recycled thought leadership" target. No source measures broetry specifically.

### Gaps
- I found no rigorous 2025–2026 study isolating the broetry format.
- AuthoredUp's hook data was seen only through secondary summaries.

## 6. Examples of freelancers, devs and designers getting clients from LinkedIn

### Takeaway
I found no rigorous, sourced 2025–2026 case studies quantifying LinkedIn-sourced clients for Webflow/WordPress/Framer freelancers. The available material is anecdotal LinkedIn posts and freelancer profiles.

### Cited Findings
- Search surfaced only Webflow freelancer profiles (LinkedIn, Twine, Fiverr) and self-promotional advice posts, for example "end case studies with a client quote" and "ask clients to tag you". These show no measured inbound volume. — [Contra community case-study post](https://contra.com/community/nSoopdO9-case-study-turning-a-clients-webflow); [Webflow freelancers page](https://webflow.com/solutions/freelancers)
- A Contra article claims case studies with subtle interactions kept users engaged 40% longer, with no sample or method given. It is unreliable. — [Contra](https://contra.com/p/EBmM7lmq-case-studies-that-matter-digging-deeper-into-webflow-expert-portfolios)

### Inferences
- The formats most consistent with the data and the official guidance:
  - Client case studies (problem, build, measurable result).
  - Build-in-public posts on AI-built MVPs.
  - Teardowns of SaaS or agency homepages as carousels.
  - Timely commentary on Webflow, Framer or WordPress platform news, which the new system can surface "within minutes".

### Gaps
- I found no first-party freelancer data tracking LinkedIn inquiries by source. A follow-up could look at named creators' published revenue or lead breakdowns, or at freelancer surveys of lead channels (for example Contra, Upwork or Malt freelancer reports).
