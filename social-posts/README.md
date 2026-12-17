# Social posts: first two weeks

These posts follow the research report [Social media client growth 2026](../reports/Social%20media%20client%20growth%202026.md). Every claim in them comes from facts already published on pankajbuilds.com:

- Top Rated Plus on Upwork, 100% Job Success
- 60+ projects, 8 years
- Clients in the US, UK and Australia
- A fixed quote in 4–8 working hours
- Two designs in 24 working hours
- Pay nothing until you approve a design
- Launch in 2–4 weeks
- $1,200 one-month plan, $500 Development Week, $99/month Webflow Care

No client is named and no results are invented.

**What's here**

| File | What it is |
|---|---|
| [posts.md](posts.md) | Copy for every post, ready to paste. Each post has its day, time (IST), format, visual and link. |
| `visuals/` | Images and PDF carousels, in the v2 colours (cream #F1ECE3, navy #14213D, amber #FFB020) and the site fonts |
| Figma | Page "Social posts — Jan 2027" in the My-Portfolio Figma file: one row per post with its caption and slides |
| [posts-fable.md](posts-fable.md) | Second set (13 posts) written from the 50-source review. Visuals in `visuals-fable/`, Figma page "Social media post -- fable". |
| `src/` | The HTML templates and the script that renders the visuals. Edit the text there and run it again. |

**To re-render the visuals:**

```bash
node social-posts/src/render.mjs
```

For the second set (`src/slides-fable.mjs` → `visuals-fable/`):

```bash
node social-posts/src/render.mjs fable
```

The script needs Google Chrome installed.

**Rules to keep**

- **Edit before posting.** Read each post aloud and change anything that doesn't sound like you. AI drafts are a starting point; your own voice is what builds trust.
- **No engagement bait on LinkedIn.** That means no "comment YES", no pods and no auto-comments. A comment keyword is fine on Instagram only.
- **Be there for the first hour.** Stay online for the first 60 minutes after each LinkedIn post and answer every comment.
- **Hashtags on Instagram:** at most five per post.
- **Label AI content.** Anything AI-generated that looks realistic must carry Instagram's AI label.
- **Case studies.** Add one only with a real, measured result and the client's permission. A template is at the end of posts.md.
