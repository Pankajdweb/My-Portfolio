// Second post set ("fable"), written from the 50-source review. Same templates as slides.mjs.
// Render with: node social-posts/src/render.mjs fable   (output: social-posts/visuals-fable/)
import { C, CREDS, SIZES, page, deck } from './slides.mjs';

const src = (t) => `<p style="font-family:'JetBrains Mono',monospace;font-size:calc(var(--small)*.8);letter-spacing:.02em;margin-top:36px;opacity:.85">Source: ${t}</p>`;
const big = (t, size = 240) => `<div style="font-family:'Space Grotesk';font-weight:700;font-size:${size}px;line-height:.85;letter-spacing:-.02em;color:${C.amber};margin-bottom:40px">${t}</div>`;
const list = (items, key = (i) => i + 1, gap) => `<ul class="list"${gap ? ` style="--gap:${gap}px"` : ''}>${items.map((x, i) => `<li><span class="k">${key(i)}</span><span>${x}</span></li>`).join('')}</ul>`;
const tick = () => '✓';
const cta = (label) => `<span class="cta">${label}</span>`;
const WF_SRC = 'Webflow, “Simplified plans and updated pricing”, 13 May 2026';

// ---------- 1. Webflow pricing at renewal (LinkedIn PDF, Instagram carousel) ----------
const wf = (link) => [
  { dark: true, eyebrow: 'Webflow pricing', body: `<span class="pill"><b>2026 plans</b>What site owners should check</span><h1 style="margin:48px 0 40px">Your Webflow bill may change at renewal.</h1><h2 class="hl">Check these first.</h2>` },
  { eyebrow: 'What changed', body: `<h2 style="margin-bottom:40px">CMS and Business are now one plan: <span class="hl">Premium.</span></h2><div class="card"><p><strong>$25 a month</strong> billed yearly<br><strong>$39 a month</strong> billed monthly</p></div>${src(WF_SRC)}` },
  { eyebrow: 'When it reaches you', body: `<h2 style="margin-bottom:48px">Three dates</h2>${list(['<strong>13 May 2026</strong><br>New site plans', '<strong>From 29 June 2026</strong><br>Most existing sites, at their next renewal', '<strong>From 16 November 2026</strong><br>Sites in Freelancer or Agency workspaces, and sites on legacy pricing'])}` },
  { eyebrow: 'If you were on the CMS plan', body: `<span class="tag" style="align-self:flex-start;margin-bottom:28px">More room</span><h2 style="margin-bottom:40px">Your CMS limits go up.</h2><div class="card">${list(['<strong>20,000</strong> CMS items included', '<strong>40</strong> collections included', 'No CMS-item add-ons needed'], tick)}</div>` },
  { eyebrow: 'If you were on the Business plan', body: `<span class="tag" style="align-self:flex-start;margin-bottom:28px">Check this one</span><h2 style="margin-bottom:40px">Included bandwidth goes from 100 GB to <span class="hl">50 GB.</span></h2><p>Look at your last three months of usage. If you sit above 50 GB, plan for it before the renewal date.</p>` },
  { eyebrow: 'If you are on Basic', body: `<h2 style="margin-bottom:40px">Basic costs more and holds more.</h2><div class="card">${list(['<strong>$15 a month</strong> billed yearly, <strong>$25</strong> billed monthly', 'Static pages: <strong>150 → 300</strong>'], tick)}</div>` },
  { eyebrow: 'AI features', body: `<h2 style="margin-bottom:40px">AI credits are now <span class="hl">metered.</span></h2><p>Since 29 June 2026, each Workspace plan includes a set of AI credits. More are a paid add-on. Worth knowing if your team uses Webflow’s AI tools every day.</p>` },
  { eyebrow: 'So will you pay more?', body: `<h2 style="margin-bottom:40px">It depends on your site.</h2><p style="margin-bottom:28px">Webflow says some customers will pay more, some less and some the same.</p><p><strong>Your own numbers are the only useful answer.</strong></p>` },
  { eyebrow: 'Before your renewal date', body: `<h2 style="margin-bottom:48px">4 things to <span class="hl">check</span></h2>${list(['<strong>When the site renews</strong>', '<strong>Bandwidth</strong> for the last 3 months', '<strong>Yearly vs monthly</strong> billing. The gap is wide', '<strong>Webflow’s pricing calculator</strong> for your plan'])}` },
  { dark: true, eyebrow: 'Want a second pair of eyes?', body: `<h2 style="margin-bottom:40px">Send me your site and current plan. <span class="hl">I’ll tell you what I’d do.</span></h2><p style="margin-bottom:56px">Webflow builds and migrations. Fixed quote in <strong>4–8 working hours</strong>.</p>${cta(link)}<p style="margin-top:56px;font-size:var(--small)">${CREDS}</p>` },
];

// ---------- 2. AI-built app: 8 checks before launch (LinkedIn PDF, Instagram carousel) ----------
const checks = [
  ['Database rules are switched on', 'Row-level security on every table. Without it, one signed-in user may be able to read another user’s data.'],
  ['No secret keys in the browser', 'Service keys and API secrets belong on the server. Open your live site’s source and search for them.'],
  ['Every request checks who is asking', 'Being logged in isn’t enough. Each request should confirm that this user owns this record.'],
  ['User input is escaped', 'Cross-site scripting was the weakest area in Veracode’s tests: a 15% pass rate. Test every field that shows text typed by users.', 'Most often failed'],
  ['Sign-up and forms have limits', 'Rate limits on sign-up, login, password reset and contact forms, so a bot can’t flood them.'],
  ['Payments are confirmed on the server', 'Trust the payment provider’s webhook. Never a “paid” flag sent from the browser.'],
  ['You have backups and a way back', 'Automatic database backups, one restore you have tested, and a way to roll back a bad release.'],
  ['You own the code and the accounts', 'Code in your own GitHub. Domain, hosting and database in accounts you control.'],
];
const ai = (link, credit) => [
  { dark: true, eyebrow: 'AI-built apps', body: `<span class="pill"><b>Lovable · Bolt · v0 · Cursor</b></span><h1 style="margin:48px 0 40px">Built your app with AI?</h1><h2 class="hl">8 checks before real users sign up.</h2>` },
  { eyebrow: 'Why check', body: `${big('44%')}<h2 style="margin-bottom:32px">of AI coding tasks introduced a known security flaw.</h2><p>The code runs. Security is the part that still needs a person.</p>${src('Veracode, 2026 GenAI Code Security Report, July 2026')}` },
  ...checks.map(([t, d, tag], i) => ({ eyebrow: `Check ${i + 1} of 8`, body: `${big(i + 1, 200)}${tag ? `<span class="tag" style="align-self:flex-start;margin-bottom:28px">${tag}</span>` : ''}<h2 style="margin-bottom:36px">${t}</h2><p>${d}</p>` })),
  { dark: true, eyebrow: 'Launching soon?', body: `<h2 style="margin-bottom:40px">I build MVPs with AI, and <span class="hl">check all 8 by hand.</span></h2><p style="margin-bottom:56px">Need a build, or a review before launch? Fixed quote in <strong>4–8 working hours</strong>.</p>${cta(link)}<p style="margin-top:56px;font-size:var(--small)">${credit}</p>` },
];

// ---------- Singles (LinkedIn, portrait) ----------
const chosen = page('portrait', { eyebrow: 'How buyers choose now', body: `${big('91.7%')}<h2 style="margin-bottom:32px">of B2B deals went to a vendor already on the buyer’s <span class="hl">day-one shortlist.</span></h2><p>Buyers decide before they call. Your website does the selling first.</p>${src('6sense, 2026 B2B Buyer Experience Report')}` });

const aiSearch = page('portrait', { eyebrow: 'Google AI Overviews', body: `<h2 style="margin-bottom:28px">Cited in the AI answer: about <span class="hl">120% more clicks</span> than pages left out.</h2>${src('Seer Interactive, 5.47M queries, 2026 update').replace('margin-top:36px', 'margin:0 0 40px')}<div class="card"><p style="margin-bottom:26px"><strong>What I build into every page:</strong></p>${list(['A plain answer right under each heading', 'Real text, not text inside images', 'Questions and answers in the page itself', 'Who you are and where you work, stated clearly'], tick, 16)}</div>` });

const steps = (gap = 30) => list(['<strong>Fixed quote</strong> in 4–8 working hours', '<strong>Two designs</strong> in 24 working hours', '<strong>Approve one</strong>, then we build'], undefined, gap);
const offer = page('portrait', { dark: true, eyebrow: 'How every project starts', body: `<h1 style="margin-bottom:56px">See two designs <span class="hl">before you pay anything.</span></h1>${steps()}<p style="margin-top:56px">Don’t like either one? <strong>Walk away. No invoice.</strong></p>` });

const wpSpeed = page('portrait', { eyebrow: 'WordPress speed', body: `${big('45%')}<h2 style="margin-bottom:28px">of WordPress sites pass Google’s Core Web Vitals <span class="hl">on mobile.</span></h2>${src('HTTP Archive, Web Almanac 2025, CMS chapter').replace('margin-top:36px', 'margin:0 0 36px')}<div class="card" style="padding:36px 44px"><p style="margin-bottom:22px"><strong>Where I look first:</strong></p>${list(['Page-builder weight', 'Plugins that load on every page', 'Oversized images', 'Caching and hosting'], tick, 14)}</div>` });

// ---------- X (wide) ----------
const xFoot = '@PankajdevWeb · pankajbuilds.com';
const two = (l, r, cols = '1fr 1.1fr') => `<div style="display:grid;grid-template-columns:${cols};gap:72px;align-items:center"><div>${l}</div><div>${r}</div></div>`;
const xWebflow = page('wide', { eyebrow: 'Webflow pricing · 2026 plans', foot: xFoot, body: two(`<h2>Your Webflow bill may change <span class="hl">at renewal.</span></h2>`, `<div class="card" style="padding:40px 44px">${list(['CMS + Business are now <strong>Premium</strong>: $25/mo yearly, $39 monthly', 'Old Business sites: bandwidth <strong>100 GB → 50 GB</strong>', 'Agency and freelancer workspaces: renewals <strong>from 16 Nov 2026</strong>'], tick, 22)}</div>`) });
const xAi = page('wide', { eyebrow: 'AI-built apps', foot: xFoot, body: two(`${big('44%', 200)}<h3>of AI coding tasks introduced a known security flaw.</h3>${src('Veracode, July 2026').replace('margin-top:36px', 'margin-top:20px')}`, `<div class="card" style="padding:40px 44px"><p style="margin-bottom:22px"><strong>Check before launch:</strong></p>${list(['Database rules on', 'No secret keys in the browser', 'Every request checks the user', 'User input escaped'], tick, 16)}</div>`, '1fr 1fr') });
const xOffer = page('wide', { dark: true, eyebrow: 'How every project starts', foot: xFoot, body: two(`<h1 style="font-size:84px">See two designs <span class="hl">before you pay anything.</span></h1>`, `${steps(22)}<p style="margin-top:36px">Don’t like either? <strong>Walk away.</strong></p>`, '1.1fr 1fr') });

// ---------- Instagram Reel cover (story) ----------
const reelCover = page('story', { dark: true, eyebrow: 'Built it with AI?', foot: 'none', body: `<span class="pill"><b>Lovable · Bolt · v0</b></span><h1 style="margin:64px 0 72px">3 checks before <span class="hl">real users sign up.</span></h1>${list(['Database rules <strong>on</strong>', '<strong>No secret keys</strong> in the browser', 'Every request <strong>checks the user</strong>'], undefined, 30)}<div style="margin-top:96px;display:flex;justify-content:space-between;align-items:center"><span class="brand" style="font-size:44px">Pankaj<i>.</i></span>${cta('Full list in my last post →')}</div>` });

const P = SIZES.portrait;
export const slides = [
  { name: 'li-webflow-renewal', ...P, pdf: true, pages: deck('portrait', wf('pankajbuilds.com →')) },
  { name: 'li-ai-app-checks', ...P, pdf: true, pages: deck('portrait', ai('pankajbuilds.com →', CREDS)) },
  { name: 'ig-ai-app-checks', ...P, pages: deck('portrait', ai('Link in bio →', `@uidevux · ${CREDS}`)) },
  { name: 'ig-webflow-renewal', ...P, pages: deck('portrait', wf('Link in bio →')) },
  { name: 'li-chosen-before-the-call', ...P, pages: [chosen] },
  { name: 'li-ai-search', ...P, pages: [aiSearch] },
  { name: 'li-wordpress-speed', ...P, pages: [wpSpeed] },
  { name: 'li-two-designs', ...P, pages: [offer] },
  { name: 'x-webflow-renewal', ...SIZES.wide, pages: [xWebflow] },
  { name: 'x-ai-app-checks', ...SIZES.wide, pages: [xAi] },
  { name: 'x-two-designs', ...SIZES.wide, pages: [xOffer] },
  { name: 'ig-ai-checks-reel-cover', ...SIZES.story, pages: [reelCover] },
];
