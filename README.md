# instateutaustin.com

Independent educational guide to UT Austin in-state tuition and Texas residency rules.

## What this is

A 13-page authority site covering the Texas residency pathway for out-of-state UT Austin families: §54.052, THECB rules, the 12-month domicile clock, Rule #3 vs. Rule #4 property pathways, document checklist, tuition calculator, and 32-question FAQ. Roughly 38,000 words of original content.

This site is intentionally separate from austintxhomes.co — neutral editorial voice, independent brand, no visible realtor framing. Lead capture forms proxy through this server's `/api/contact` to `https://austintxhomes.co/api/contact` so qualified inquiries flow to Luke Allen (TREC #788149).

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

Designed for Replit (mirrors the austintxhomes.co Replit setup). The server opens its port immediately, then loads the Express app — Replit kills processes that don't bind a port within 60 seconds.

Run on Replit with `node server.js`. Set `PORT` if needed; defaults to 3003.

## Editing pages

All HTML lives in `public/site/`. Each page is hand-written with inline `<style>` blocks for component-level styling and shared base styles in `public/css/core.css`. Nav and footer are injected client-side via `public/js/nav.js` and `public/js/footer.js`.

See `CLAUDE.md` for the per-page SEO checklist and design system.

## Lead capture

Any `<form data-lead data-source="instateutaustin-XYZ">` on the site gets bound by `public/js/contact-form.js`. The form POSTs to `/api/contact`, which proxies to `https://austintxhomes.co/api/contact` with the source tag and `referrer_site: 'instateutaustin.com'`.

## Not affiliated with UT Austin

This site is independent. It is not affiliated with The University of Texas at Austin or the Texas Higher Education Coordinating Board.
