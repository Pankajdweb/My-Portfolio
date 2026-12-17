// Slide content and templates for the social visuals. v2 palette + site fonts.
export const C = { cream: '#F1ECE3', cream2: '#E4DBCB', paper: '#FAF8F4', navy: '#14213D', navy2: '#1E2E52', muted: '#3A527F', amber: '#FFB020', amberDeep: '#C27700', amberSoft: '#FFEDCC' };
export const CREDS = 'Top Rated Plus on Upwork · 100% Job Success · 60+ projects';

const head = (w, h) => `<head><meta charset="utf-8">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@500;600&display=block" rel="stylesheet">
<style>
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:${w}px}
body{font-family:Inter,sans-serif;color:${C.navy};-webkit-font-smoothing:antialiased}
.slide{position:relative;width:${w}px;height:${h}px;overflow:hidden;background:${C.cream};display:flex;flex-direction:column}
.slide.dark{background:${C.navy};color:${C.paper}}
.grid{position:absolute;inset:0;background-image:linear-gradient(${C.navy}0d 1px,transparent 1px),linear-gradient(90deg,${C.navy}0d 1px,transparent 1px);background-size:72px 72px;mask-image:radial-gradient(ellipse at 30% 20%,#000 20%,transparent 75%)}
.dark .grid{background-image:linear-gradient(#ffffff0f 1px,transparent 1px),linear-gradient(90deg,#ffffff0f 1px,transparent 1px)}
.glow{position:absolute;width:900px;height:900px;border-radius:50%;background:radial-gradient(circle,${C.amber}40,transparent 65%);right:-380px;top:-380px}
.dark .glow{background:radial-gradient(circle,${C.amber}33,transparent 65%)}
.inner{position:relative;flex:1;display:flex;flex-direction:column;padding:var(--pad)}
.top{display:flex;justify-content:space-between;align-items:center;font-family:'JetBrains Mono',monospace;font-weight:600;font-size:var(--eyebrow);letter-spacing:.12em;text-transform:uppercase;color:${C.amberDeep}}
.dark .top{color:${C.amber}}
.count{color:${C.muted};letter-spacing:.08em}.dark .count{color:#ffffff99}
.body{flex:1;display:flex;flex-direction:column;justify-content:center}
h1,h2,h3{font-family:'Space Grotesk',sans-serif;font-weight:600;letter-spacing:-.035em;line-height:1.02;text-wrap:balance}
h1{font-size:var(--h1)}h2{font-size:var(--h2)}h3{font-size:var(--h3);letter-spacing:-.025em;line-height:1.1}
.hl{color:${C.amberDeep}}.dark .hl{color:${C.amber}}
p,li{font-size:var(--p);line-height:1.45;color:${C.muted};text-wrap:pretty}
.dark p,.dark li{color:#ffffffc7}
p strong,li strong{color:${C.navy};font-weight:600}.dark p strong,.dark li strong{color:${C.paper}}
.foot{display:flex;justify-content:space-between;align-items:center;font-size:var(--small);color:${C.muted}}
.dark .foot{color:#ffffffa6}
.brand{font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:calc(var(--small)*1.45);letter-spacing:-.03em;color:${C.navy}}
.dark .brand{color:${C.paper}}.brand i{font-style:normal;color:${C.amber}}
.swipe{font-family:'JetBrains Mono',monospace;font-weight:600;letter-spacing:.06em;text-transform:uppercase;font-size:calc(var(--small)*.85);color:${C.amberDeep}}
.dark .swipe{color:${C.amber}}
.pill{display:inline-flex;align-items:center;gap:14px;padding:8px 22px 8px 8px;border-radius:999px;border:1px solid ${C.cream2};background:${C.paper}cc;font-size:calc(var(--small)*1.05);color:${C.muted};align-self:flex-start}
.pill b{background:${C.navy};color:${C.paper};font-family:'JetBrains Mono',monospace;font-weight:500;letter-spacing:.04em;font-size:.85em;padding:6px 16px;border-radius:999px}
.dark .pill{background:#ffffff12;border-color:#ffffff26;color:#ffffffcc}.dark .pill b{background:${C.amber};color:${C.navy}}
.card{background:${C.paper};border:1px solid ${C.cream2};border-radius:28px;padding:44px 48px;box-shadow:0 1px 2px ${C.navy}0d,0 24px 48px -24px ${C.navy}33}
.dark .card{background:#ffffff0d;border-color:#ffffff1f;box-shadow:none}
.num{font-family:'JetBrains Mono',monospace;font-weight:600;color:${C.amberDeep};font-size:var(--small)}
.dark .num{color:${C.amber}}
.tag{display:inline-block;font-family:'JetBrains Mono',monospace;font-weight:600;font-size:calc(var(--small)*.8);letter-spacing:.08em;text-transform:uppercase;padding:8px 16px;border-radius:999px;background:${C.amber};color:${C.navy}}
.list{list-style:none;display:flex;flex-direction:column;gap:var(--gap)}
.list li{display:flex;gap:22px;align-items:flex-start}
.list li .k{flex:none;width:calc(var(--p)*1.9);height:calc(var(--p)*1.9);border-radius:50%;display:grid;place-items:center;background:${C.navy};color:${C.amber};font-family:'JetBrains Mono',monospace;font-weight:600;font-size:calc(var(--p)*.8);margin-top:-2px}
.dark .list li .k{background:${C.amber};color:${C.navy}}
.cta{display:inline-flex;align-items:center;gap:16px;background:${C.amber};color:${C.navy};font-weight:600;font-size:var(--p);padding:22px 36px;border-radius:999px;align-self:flex-start;box-shadow:0 18px 40px -18px ${C.amber}}
.strike{text-decoration:line-through;text-decoration-color:${C.amber};text-decoration-thickness:5px;opacity:.6}
</style></head>`;

export const SIZES = {
  portrait: { w: 1080, h: 1350, vars: '--pad:88px 88px 72px;--eyebrow:22px;--h1:104px;--h2:80px;--h3:52px;--p:32px;--small:24px;--gap:26px' },
  wide: { w: 1600, h: 900, vars: '--pad:80px 96px 64px;--eyebrow:22px;--h1:96px;--h2:76px;--h3:48px;--p:30px;--small:24px;--gap:22px' },
  story: { w: 1080, h: 1920, vars: '--pad:200px 96px 260px;--eyebrow:26px;--h1:120px;--h2:92px;--h3:56px;--p:38px;--small:28px;--gap:30px' },
};

export function page(size, { dark = false, eyebrow = '', count = '', body = '', foot = 'site', swipe = false }) {
  const s = SIZES[size];
  const footer = foot === 'none' ? '' : `<div class="foot"><span class="brand">Pankaj<i>.</i></span><span>${foot === 'site' ? 'pankajbuilds.com' : foot}</span>${swipe ? '<span class="swipe">Swipe →</span>' : ''}</div>`;
  const html = `<div class="slide${dark ? ' dark' : ''}" style="${s.vars}"><div class="grid"></div><div class="glow"></div><div class="inner">
<div class="top"><span>${eyebrow}</span><span class="count">${count}</span></div>
<div class="body">${body}</div>${footer}</div></div>`;
  return `<!doctype html><html>${head(s.w, s.h)}<body>${html}</body></html>`;
}

export const deck = (size, list) => list.map((p, i) => page(size, { ...p, count: `${String(i + 1).padStart(2, '0')} / ${String(list.length).padStart(2, '0')}`, swipe: i < list.length - 1 }));

// ---------- Platform guide (LinkedIn PDF, Instagram carousel) ----------
const platformCard = (tag, title, who, points) => ({
  eyebrow: 'Decision guide',
  body: `<div class="card"><span class="tag">${tag}</span>
<h3 style="margin:30px 0 14px">${title}</h3><p style="margin-bottom:34px">${who}</p>
<ul class="list">${points.map((x) => `<li><span class="k">✓</span><span>${x}</span></li>`).join('')}</ul></div>`,
});
const P = {
  cover: { dark: true, eyebrow: 'Decision guide', body: `<span class="pill"><b>8 years</b>60+ projects</span><h1 style="margin:48px 0 40px">Webflow, WordPress or Framer?</h1><h2 class="hl">Pick by who edits it.</h2>` },
  wrong: { eyebrow: 'The wrong question', body: `<p style="margin-bottom:28px">Most briefs start with:</p><h2 class="strike" style="margin-bottom:64px">“Which platform is best?”</h2><p style="margin-bottom:28px">The question that actually decides it:</p><h2>Who edits the site <span class="hl">after launch?</span></h2>` },
  webflow: platformCard('Webflow', 'Your marketing team edits it every week', 'Marketing sites, SaaS, agencies.', ['Visual editor: change text and publish without touching the design', 'Built-in CMS for blogs, case studies and landing pages', 'Hosting, SSL and speed handled for you']),
  wordpress: platformCard('WordPress', 'You need plugins, a shop or memberships', 'Content-heavy sites and stores.', ['The biggest plugin ecosystem there is', 'WooCommerce, memberships, bookings, multi-language', 'Needs updates and care. Plan for it']),
  framer: platformCard('Framer', 'You need a design-led landing page this month', 'Launches, campaigns, small sites.', ['Quickest path from design to live', 'Great motion and interactions out of the box', 'Best for a few pages and a simple CMS']),
  code: platformCard('Code', 'The website is really a product', 'Apps, dashboards, SaaS MVPs.', ['Custom logic, logins and data', 'Built faster with AI, checked by hand', 'Full ownership of the code']),
  questions: { eyebrow: 'Before I recommend anything', body: `<h2 style="margin-bottom:56px">3 questions I ask <span class="hl">first</span></h2><ul class="list">
<li><span class="k">1</span><span><strong>Who edits it, and how often?</strong><br>Daily marketing changes need a different tool than a yearly refresh.</span></li>
<li><span class="k">2</span><span><strong>What must it connect to?</strong><br>CRM, payments, bookings, email. This rules platforms in or out fast.</span></li>
<li><span class="k">3</span><span><strong>When does it need to launch?</strong><br>The deadline shapes the platform and the plan.</span></li></ul>` },
  cta: { dark: true, eyebrow: 'Not sure which fits?', body: `<h2 style="margin-bottom:40px">Send me your site. <span class="hl">I’ll tell you which one I’d use, and why.</span></h2><p style="margin-bottom:56px">Fixed quote in <strong>4–8 working hours</strong>. You pay nothing until you approve the design.</p><span class="cta">pankajbuilds.com →</span><p style="margin-top:56px;font-size:var(--small)">${CREDS}</p>` },
};

// ---------- Migration checklist (LinkedIn PDF) ----------
const mig = [
  ['Every old URL redirects', 'Export the old sitemap before you touch anything. Map each URL to its new page with a 301, then test your top pages by traffic.'],
  ['SEO fields carry over', 'Page titles, meta descriptions and social images don’t move by themselves. Copy them across. Don’t let the new platform auto-generate them.'],
  ['CMS content keeps its shape', 'Fields, authors, dates and slugs stay the same. Check rich text formatting, embeds and internal links on a sample of posts.'],
  ['Forms deliver. Integrations fire.', '“The form submits” isn’t enough. Send a real test and confirm the email, CRM, Slack and auto-reply all arrive.', true],
  ['Images keep alt text', 'Carry alt text across, then resize and compress. Migrations are the best moment to switch to WebP or AVIF.'],
  ['Tracking is reinstalled', 'Analytics, ad pixels and the consent banner. Test each one fires on the live domain, not just on staging.'],
  ['Search Console on launch day', 'Submit the new sitemap the day you go live, then watch the Pages report for two weeks for 404s and drops.'],
];
const migDeck = [
  { dark: true, eyebrow: 'Migration checklist', body: `<span class="pill"><b>WordPress · Webflow · Framer · Code</b></span><h1 style="margin:48px 0 40px">Moving your website?</h1><h2 class="hl">7 things that break.</h2>` },
  ...mig.map(([t, d, miss], i) => ({ eyebrow: 'Migration checklist', body: `<div style="font-family:'Space Grotesk';font-weight:700;font-size:220px;line-height:.8;letter-spacing:0;color:${C.amber};margin-bottom:48px">${i + 1}</div>${miss ? '<span class="tag" style="align-self:flex-start;margin-bottom:28px">Easy to miss</span>' : ''}<h2 style="margin-bottom:36px">${t}</h2><p>${d}</p>` })),
  { dark: true, eyebrow: 'Planning a move in 2027?', body: `<h2 style="margin-bottom:40px">I check all 7 on <span class="hl">every migration.</span></h2><p style="margin-bottom:56px">Moves between WordPress, Webflow, Framer and code. Fixed quote in <strong>4–8 working hours</strong>.</p><span class="cta">pankajbuilds.com →</span><p style="margin-top:56px;font-size:var(--small)">${CREDS}</p>` },
];

// ---------- Homepage checklist (Instagram carousel) ----------
const hp = [
  ['Who it’s for', 'Name your customer in the headline or right under it. “For dental clinics in Sydney” beats “Welcome to our website”.'],
  ['What they get', 'The outcome, not the features. What changes for them after they buy?'],
  ['One main action', 'One clear button. “Book a call” or “Get a quote”, not five links fighting for attention.'],
  ['Proof', 'Reviews, ratings, client logos or numbers you can back up, right where doubt starts.'],
  ['What it looks like', 'Show the product, the work or the people. A real visual beats a stock photo every time.'],
];
const hpDeck = [
  { dark: true, eyebrow: 'Homepage checklist', body: `<h1 style="margin-bottom:40px">Your homepage gets one glance.</h1><h2 class="hl">5 things it must show before anyone scrolls.</h2>` },
  ...hp.map(([t, d], i) => ({ eyebrow: `Above the fold · ${i + 1} of 5`, body: `<div class="card"><div style="font-family:'Space Grotesk';font-weight:700;font-size:150px;line-height:.85;letter-spacing:0;color:${C.amber};margin-bottom:36px">0${i + 1}</div><h2 style="margin-bottom:32px">${t}</h2><p>${d}</p></div>` })),
  { dark: true, eyebrow: 'Save this', body: `<h2 style="margin-bottom:40px">I check these 5 on <span class="hl">every site I build.</span></h2><p style="margin-bottom:56px">Planning a redesign? Fixed quote in <strong>4–8 working hours</strong>. Pay nothing until you approve the design.</p><span class="cta">Link in bio →</span><p style="margin-top:56px;font-size:var(--small)">@uidevux · ${CREDS}</p>` },
];

// ---------- Singles ----------
const quoteChecklist = page('portrait', { eyebrow: 'How I quote in 4–8 working hours', body: `<h2 style="margin-bottom:52px">My fixed-quote <span class="hl">checklist</span></h2><ul class="list">
${['<strong>The one main job</strong> of the site', '<strong>Who edits it</strong> after launch', '<strong>Pages vs templates</strong>: 10 pages from 3 templates cost less', '<strong>What already exists</strong>: brand, copy, Figma, old site', '<strong>The risky parts</strong>, priced openly', '<strong>The launch date</strong>, then work backwards'].map((x, i) => `<li><span class="k">${i + 1}</span><span>${x}</span></li>`).join('')}</ul>` });

const steps = (big) => `<ul class="list" style="gap:${big ? 30 : 22}px">
<li><span class="k">1</span><span><strong>Fixed quote</strong> in 4–8 working hours</span></li>
<li><span class="k">2</span><span><strong>Two designs</strong> in 24 working hours</span></li>
<li><span class="k">3</span><span><strong>Approve one</strong>, then we build</span></li></ul>`;
const payLater = page('portrait', { dark: true, eyebrow: 'How every project starts', body: `<h1 style="margin-bottom:56px">You pay nothing until you <span class="hl">approve the design.</span></h1>${steps(true)}<p style="margin-top:56px">Didn’t like either design? <strong>Walk away. No invoice.</strong></p>` });

const aiPoints = ['Responsive edge cases', 'Accessibility', 'Maintainable structure', 'SEO basics', 'Your brand, not a template look'];
const aiCheck = page('portrait', { eyebrow: 'AI in my workflow', body: `<h2 style="margin-bottom:24px">AI for speed.</h2><h2 style="margin-bottom:24px">Me for <span class="hl">judgement.</span></h2><h2 style="margin-bottom:60px">You for approval.</h2><div class="card"><p style="margin-bottom:26px"><strong>What I still check by hand, every build:</strong></p><ul class="list" style="--gap:16px">${aiPoints.map((x) => `<li><span class="k">✓</span><span>${x}</span></li>`).join('')}</ul></div>` });

const xFoot = '@PankajdevWeb · pankajbuilds.com';
const xWho = page('wide', { eyebrow: 'Webflow or WordPress?', foot: xFoot, body: `<div style="display:grid;grid-template-columns:1fr 1.15fr;gap:72px;align-items:center"><div><p style="margin-bottom:18px">Wrong question. Ask:</p><h2>Who edits the site <span class="hl">after launch?</span></h2></div>
<div class="card" style="padding:40px 44px"><ul class="list" style="--gap:22px">
${[['Marketing team, weekly', 'Webflow'], ['Plugins, shop, memberships', 'WordPress'], ['One fast landing page', 'Framer'], ['It’s really a product', 'Code']].map(([a, b]) => `<li style="justify-content:space-between;align-items:center"><span>${a}</span><span class="tag">${b}</span></li>`).join('')}</ul></div></div>` });
const xPay = page('wide', { dark: true, eyebrow: 'How every project starts', foot: xFoot, body: `<div style="display:grid;grid-template-columns:1.1fr 1fr;gap:72px;align-items:center"><h1 style="font-size:84px">You pay nothing until you <span class="hl">approve the design.</span></h1><div>${steps(false)}<p style="margin-top:36px">Didn’t like either? <strong>Walk away.</strong></p></div></div>` });
const xAi = page('wide', { eyebrow: 'From daily use', foot: xFoot, body: `<div style="display:grid;grid-template-columns:1fr 1fr;gap:72px;align-items:center"><div><h2 style="margin-bottom:20px">What AI still gets wrong in web builds</h2><p>I use it for speed, and check all five by hand.</p></div><div class="card" style="padding:40px 44px"><ul class="list" style="--gap:18px">${aiPoints.map((x) => `<li><span class="k">✓</span><span>${x}</span></li>`).join('')}</ul></div></div>` });

const reelCover = page('story', { dark: true, eyebrow: 'Hiring a developer?', foot: 'none', body: `<span class="pill"><b>Top Rated Plus</b>100% Job Success</span><h1 style="margin:64px 0 72px">You don’t pay me until you <span class="hl">love the design.</span></h1>${steps(true)}<div style="margin-top:96px;display:flex;justify-content:space-between;align-items:center"><span class="brand" style="font-size:44px">Pankaj<i>.</i></span><span class="cta">Link in bio →</span></div>` });

const platformSeq = [P.cover, P.wrong, P.webflow, P.wordpress, P.framer, P.code, P.questions, P.cta];
export const slides = [
  { name: 'li-platform-guide', ...SIZES.portrait, pdf: true, pages: deck('portrait', platformSeq) },
  { name: 'ig-platform-guide', ...SIZES.portrait, pages: deck('portrait', [{ ...P.cover }, P.webflow, P.wordpress, P.framer, P.code, { ...P.cta, body: P.cta.body.replace('pankajbuilds.com →', 'Link in bio →') }]) },
  { name: 'li-migration-checklist', ...SIZES.portrait, pdf: true, pages: deck('portrait', migDeck) },
  { name: 'ig-homepage-checklist', ...SIZES.portrait, pdf: true, pages: deck('portrait', hpDeck) },
  { name: 'li-quote-checklist', ...SIZES.portrait, pages: [quoteChecklist] },
  { name: 'li-pay-later', ...SIZES.portrait, pages: [payLater] },
  { name: 'li-ai-check', ...SIZES.portrait, pages: [aiCheck] },
  { name: 'x-who-edits', ...SIZES.wide, pages: [xWho] },
  { name: 'x-pay-later', ...SIZES.wide, pages: [xPay] },
  { name: 'x-ai-check', ...SIZES.wide, pages: [xAi] },
  { name: 'ig-pay-later-cover', ...SIZES.story, pages: [reelCover] },
];
