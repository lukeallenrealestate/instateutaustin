// instateutaustin.com — static site server
// Mirrors the austintxhomes.co pattern: one route per page, all HTML hand-written in /public/site,
// nav + footer injected via /public/js scripts, contact form proxied to austintxhomes.co.

const http = require('http');
const path = require('path');
const fs = require('fs');
const PORT = process.env.PORT || 3003;

// Open the port immediately so Replit doesn't time out during boot.
let _expressApp = null;
const _server = http.createServer((req, res) => {
  if (_expressApp) return _expressApp(req, res);
  res.writeHead(200, { 'Content-Type': 'text/html', 'Retry-After': '5' });
  res.end('<!DOCTYPE html><html><head><meta http-equiv="refresh" content="3"><style>body{font-family:Inter,sans-serif;text-align:center;padding:80px;color:#11161e}h2{color:#c79a4d}</style></head><body><h2>Loading instateutaustin.com…</h2><p>This page refreshes automatically.</p></body></html>');
});
_server.listen(PORT, () => {
  console.log(`[server] Port ${PORT} open — loading application...`);
});

const express = require('express');
const compression = require('compression');

process.on('uncaughtException', (err) => {
  console.error('[MAIN] Uncaught:', err.message);
  if (err.code === 'EADDRINUSE') process.exit(1);
});
process.on('unhandledRejection', (reason) => {
  console.error('[MAIN] Unhandled rejection:', reason);
});

const app = express();
app.use(compression());
app.use(express.json({ limit: '1mb' }));

// Cache headers for static assets
app.use((req, res, next) => {
  if (/\.(css|js|png|jpg|jpeg|svg|ico|webp|woff2?)$/.test(req.path)) {
    res.setHeader('Cache-Control', 'public, max-age=86400');
  }
  next();
});

app.use(express.static(path.join(__dirname, 'public')));

const send = (file) => (_req, res) => res.sendFile(path.join(__dirname, 'public/site', file));

// ── Page routes ────────────────────────────────────────────────────────────
app.get('/',                        send('home.html'));
app.get('/texas-residency-rules',   send('texas-residency-rules.html'));
app.get('/ut-austin-in-state-tuition', (_req, res) => res.redirect(301, '/texas-residency-rules'));
app.get('/parent-guide',            send('parent-guide.html'));
app.get('/tuition-calculator',      send('tuition-calculator.html'));
app.get('/residency-checklist',     send('residency-checklist.html'));
app.get('/condos-near-ut',          send('condos-near-ut.html'));
app.get('/rule-3-vs-rule-4',        send('rule-3-vs-rule-4.html'));
app.get('/12-month-timeline',       send('12-month-timeline.html'));
app.get('/faq',                     send('faq.html'));
app.get('/contact',                 send('contact.html'));
app.get('/about',                   send('about.html'));
app.get('/disclaimer',              send('disclaimer.html'));
app.get('/privacy',                 send('privacy.html'));

// ── Lead capture proxy → austintxhomes.co/api/contact ──────────────────────
// All form submissions on instateutaustin route here, get tagged with a source,
// and are forwarded to Luke's existing contact pipeline.
app.post('/api/contact', async (req, res) => {
  const fetch = (await import('node-fetch')).default || require('node-fetch');
  const payload = {
    ...req.body,
    source: req.body.source || 'instateutaustin-unknown',
    referrer_site: 'instateutaustin.com',
    submitted_at: new Date().toISOString()
  };
  try {
    const r = await fetch('https://austintxhomes.co/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (r.ok) return res.json({ ok: true });
    console.error('[contact] upstream non-2xx:', r.status);
    return res.status(502).json({ ok: false, error: 'upstream error' });
  } catch (e) {
    console.error('[contact] proxy failure:', e.message);
    return res.status(500).json({ ok: false, error: 'network error' });
  }
});

// Health check
app.get('/healthz', (_req, res) => res.json({ ok: true, ts: Date.now() }));

// 404
app.use((_req, res) => {
  res.status(404).sendFile(path.join(__dirname, 'public/site/home.html'));
});

_expressApp = app;
console.log('[server] Express ready — routes live');
