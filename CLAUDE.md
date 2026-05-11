# instateutaustin.com — Claude Instructions

Read this file before building or modifying any page.

This is an **independent educational guide** — NOT a realtor site. No visible Luke Allen branding except `/about` (editorial disclosure) and a recommended-realtor block at the bottom of `/condos-near-ut`. Contact form submissions are proxied through this server's `/api/contact` to `austintxhomes.co/api/contact` so leads flow to Luke@austinmdg.com.

---

## Per-Page SEO Checklist

### 1. HTML Meta (head)
- [ ] `<title>` under 60 chars, keyword-targeted. Format: `{Primary Keyword} | instateutaustin.com`
- [ ] `<meta name="description">` 140–160 chars, includes primary keyword naturally
- [ ] `<link rel="canonical" href="https://instateutaustin.com/{slug}">`
- [ ] Favicon block (3 sizes)
- [ ] All 5 OG tags (`og:type`, `og:title`, `og:description`, `og:url`, `og:image`)
- [ ] `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">`
- [ ] `<meta name="geo.region" content="US-TX">`, `<meta name="geo.placename" content="Austin, Texas">`
- [ ] `<meta name="twitter:card" content="summary_large_image">`

### 2. Schema (JSON-LD)
- Every page: `Organization` (NOT `RealEstateAgent`) + `BreadcrumbList`
- Content pages: `Article` with `datePublished`, `dateModified`, `author`
- FAQ-heavy pages: `FAQPage` matching visible Q&A
- Calculator: `SoftwareApplication`
- Step-by-step pages: `HowTo`

### Standard Organization schema (copy on every page):
```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "instateutaustin.com",
  "url": "https://instateutaustin.com",
  "description": "Independent educational guide to UT Austin in-state tuition and Texas residency rules.",
  "logo": "https://instateutaustin.com/images/og-card.jpg"
}
```

### 3. Sitemap
Add `<url>` entry to `public/sitemap.xml`. Priority 1.0 home, 0.9 authority/content, 0.7 about/contact, 0.5 legal pages.

### 4. Server route
Add `app.get('/{slug}', send('{slug}.html'));` in `server.js`.

### 5. Internal links
Every content page needs ≥4–6 contextual links to other pages on this site, in body copy.

### 6. Content
- Single `<h1>` with primary keyword
- Logical H2/H3 hierarchy
- FAQ section with 4–6 questions on every content page + matching FAQPage schema
- Last reviewed / Sources block at the bottom of authority pages

---

## Design System

### Palette (CSS variables in :root on every page, or in /css/core.css)
```
--navy:        #0e2748
--navy-dk:     #081729
--gold:        #c79a4d
--gold-lt:     #d8b27a
--gold-pale:   #f5ede0
--paper:       #fbf8f1
--cream:       #f3ecdc
--ink:         #11161e
--mid:         #4a5366
--light:       #8d96a5
--border:      #e3dccd
--bg:          #ffffff
--r:           4px
--w:           1180px
```

### Typography
- Headings: **Fraunces** (modern editorial serif) — Google Fonts
- Body: **Inter** — Google Fonts
- Numbers/mono in calculator: **JetBrains Mono**

### Components
- Nav: `<script src="/js/nav.js"></script>` as first element in `<body>`
- Footer: `<script src="/js/footer.js"></script>` at end of body
- Contact form handler: `<script src="/js/contact-form.js"></script>` on pages with forms
- First section after nav: `margin-top: 64px` to clear fixed nav
- Hero: dark navy background with subtle gold gradient — NOT a video
- Section alternation: `--bg` and `--cream` to break up long pages

---

## Trademark / Affiliation Rules

- Do NOT use UT's burnt orange (#BF5700) as a brand color
- Do NOT use Bevo or the UT tower silhouette as a logo
- Do NOT phrase anything as "official" or imply UT/THECB affiliation
- Every page footer must show: "Not affiliated with The University of Texas at Austin or the Texas Higher Education Coordinating Board."

---

## Voice & Tone

Third-person editorial. Authoritative but plain. Cite statutes by code. Lead with the regulatory framework, not the dollar savings. Avoid sales-y realtor language ("I've helped 200+ families", "let me handle the details") — that voice belongs on austintxhomes.co.

---

## Lead Capture

All `<form data-lead>` elements POST to `/api/contact` on this server. The server proxies to `https://austintxhomes.co/api/contact` adding `source: <page-specific tag>` and `referrer_site: 'instateutaustin.com'`. Every form's hidden `source` field must be page-specific (e.g. `instateutaustin-condos-near-ut`).

---

## Owner Info (for proxied contact form destination)
- Lead destination: Luke@austinmdg.com (via austintxhomes.co/api/contact)
- TREC #: 788149 (Luke Allen) — mentioned only on /about and /condos-near-ut recommendation block
