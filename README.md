# instateutaustin.com

Independent educational guide to UT Austin in-state tuition and Texas residency rules.

## What this is

A 13-page authority site covering the Texas residency pathway for out-of-state UT Austin families: §54.052, THECB rules, the 12-month domicile clock, Rule #3 vs. Rule #4 property pathways, document checklist, tuition calculator, and 32-question FAQ. Roughly 38,000 words of original content.

This site is intentionally separate from austintxhomes.co, neutral editorial voice, independent brand, no visible realtor framing. Lead capture forms proxy through this server's `/api/contact` to `https://austintxhomes.co/api/contact` so qualified inquiries flow to Luke Allen (TREC #788149).

## Local development

```bash
npm install
PORT=3003 node server.js
# visit http://localhost:3003/
```

## Routes

| URL | File |
|---|---|
| `/` | `public/site/home.html` |
| `/texas-residency-rules` | the authority page (~8,000 words) |
| `/parent-guide` | out-of-state parent orientation |
| `/tuition-calculator` | interactive savings calculator |
| `/residency-checklist` | Rule #3 / Rule #4 document checklist |
| `/condos-near-ut` | property buyer's guide + lead form |
| `/rule-3-vs-rule-4` | side-by-side comparison |
| `/12-month-timeline` | month-by-month operating plan |
| `/faq` | 32-question FAQ |
| `/about`, `/contact`, `/disclaimer`, `/privacy` | foundation pages |

`/ut-austin-in-state-tuition` 301-redirects to `/texas-residency-rules`.

## Deployment

Designed for Replit (mirrors the austintxhomes.co Replit setup). The server opens its port immediately, then loads the Express app, Replit kills processes that don't bind a port within 60 seconds.

Run on Replit with `node server.js`. Set `PORT` if needed; defaults to 3003.

## Editing pages

All HTML lives in `public/site/`. Each page is hand-written with inline `<style>` blocks for component-level styling and shared base styles in `public/css/core.css`. Nav and footer are injected client-side via `public/js/nav.js` and `public/js/footer.js`.

See `CLAUDE.md` for the per-page SEO checklist and design system.

## Lead capture

Any `<form data-lead data-source="instateutaustin-XYZ">` on the site gets bound by `public/js/contact-form.js`. The form POSTs to `/api/contact`, which proxies to `https://austintxhomes.co/api/contact` with the source tag and `referrer_site: 'instateutaustin.com'`.

## Tuition figures (YMYL)

All tuition numbers across the site (HTML pages, calculator JS, JSON-LD) read from `data/tuition.js`. That file is the single source of truth. Verified base figures, 2025-26 academic year:

| Field | Value | Status |
|---|---|---|
| In-state tuition + required fees, base undergrad, 15 hrs | $11,688 / year | Frozen by Texas Legislature through 2026-27 |
| Out-of-state tuition + required fees, base undergrad, 15 hrs | $44,908 / year | Projected $47,144 for 2026-27 |
| Annual delta (savings) | $33,220 / year | |
| Three-year savings (typical pathway) | $99,660 | Out-of-state year 1, in-state years 2-4 |
| Four-year savings (residency from year 1) | $132,880 | |

Source: [UT Austin One Stop, Cost of Attendance](https://onestop.utexas.edu/managing-costs/cost-of-attendance/). Re-verify annually before tuition updates publish in late spring.

To update, edit `data/tuition.js` first, then sweep the static HTML pages and JSON-LD (search for the prior dollar values). College-specific differentials (Engineering, McCombs, CS, etc.) carry a TODO flag in `tuition.js` for per-college verification.

## 301 redirect map (austintxhomes.co → instateutaustin.com)

Deliverable per the build spec. **Not yet applied** to the austintxhomes.co server config. Apply these only after instateutaustin.com is fully built and live, so existing search authority transfers to the new canonical pages without breaking en route.

| From (austintxhomes.co) | To (instateutaustin.com) | Type |
|---|---|---|
| `/texas-residency-ut-austin-in-state-tuition` | `/texas-residency-rules` | 301 |
| `/ut-austin-out-of-state-parent-guide` | `/parent-guide` | 301 |
| `/ut-austin-tuition-savings-calculator` | `/tuition-calculator` | 301 |
| `/ut-austin-residency-checklist` | `/residency-checklist` | 301 |
| `/condos-near-ut-austin` | `/condos-near-ut` | 301 |
| `/living-near-ut-austin` | `/parent-guide` (closest equivalent; expanded coverage on the new site) | 301 |

Additional aliases on instateutaustin.com (already configured in `server.js`):

| From | To | Type |
|---|---|---|
| `/ut-austin-in-state-tuition` | `/texas-residency-rules` | 301 (already live) |

When the time comes to apply the austintxhomes.co side, the cleanest approach is to add the six routes to that repo's `server.js` as 301 responders, e.g.:

```js
const RES_REDIRECTS = {
  '/texas-residency-ut-austin-in-state-tuition': '/texas-residency-rules',
  '/ut-austin-out-of-state-parent-guide':        '/parent-guide',
  '/ut-austin-tuition-savings-calculator':       '/tuition-calculator',
  '/ut-austin-residency-checklist':              '/residency-checklist',
  '/condos-near-ut-austin':                      '/condos-near-ut',
  '/living-near-ut-austin':                      '/parent-guide'
};
Object.entries(RES_REDIRECTS).forEach(([from, to]) => {
  app.get(from, (_req, res) => res.redirect(301, `https://instateutaustin.com${to}`));
});
```

This is a separate change to austintxhomes.co and **must not be applied from this repo**.

## Not affiliated with UT Austin

This site is independent. It is not affiliated with The University of Texas at Austin or the Texas Higher Education Coordinating Board.
