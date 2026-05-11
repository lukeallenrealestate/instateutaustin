// instateutaustin.com — top navigation
// Injected as the first element in <body> on every page.

(function () {
  const css = `
  .iua-nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
    background: rgba(8, 23, 41, 0.96);
    backdrop-filter: saturate(140%) blur(10px);
    -webkit-backdrop-filter: saturate(140%) blur(10px);
    border-bottom: 1px solid rgba(199,154,77,0.18);
    height: 64px;
    display: flex; align-items: center;
    font-family: 'Inter', system-ui, sans-serif;
  }
  .iua-nav .wrap { max-width: 1180px; width: 100%; margin: 0 auto; padding: 0 24px; display: flex; align-items: center; justify-content: space-between; }
  .iua-nav a.brand {
    color: #fbf8f1; text-decoration: none; font-family: 'Fraunces', Georgia, serif; font-weight: 600; font-size: 1.15rem; letter-spacing: -0.01em;
  }
  .iua-nav a.brand span { color: #c79a4d; }
  .iua-nav ul { list-style: none; display: flex; gap: 22px; margin: 0; padding: 0; align-items: center; }
  .iua-nav ul a { color: #d8b27a; text-decoration: none; font-size: 0.88rem; font-weight: 500; transition: color .15s ease; padding: 6px 2px; }
  .iua-nav ul a:hover { color: #fbf8f1; }
  .iua-nav .cta {
    background: #c79a4d; color: #081729 !important; padding: 9px 18px; border-radius: 4px; font-weight: 600; font-size: 0.86rem;
  }
  .iua-nav .cta:hover { background: #d8b27a; }
  .iua-burger { display: none; background: transparent; border: 0; color: #d8b27a; padding: 8px; cursor: pointer; }
  .iua-burger svg { width: 22px; height: 22px; display: block; }
  @media (max-width: 880px) {
    .iua-nav ul { position: absolute; top: 64px; left: 0; right: 0; background: rgba(8,23,41,0.99); flex-direction: column; padding: 16px 24px; gap: 14px; border-bottom: 1px solid rgba(199,154,77,0.18); display: none; align-items: flex-start; }
    .iua-nav ul.open { display: flex; }
    .iua-burger { display: inline-flex; }
  }
  body { padding-top: 64px; }
  `;

  const style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  const here = window.location.pathname.replace(/\/$/, '') || '/';
  const nav = document.createElement('nav');
  nav.className = 'iua-nav';
  nav.setAttribute('aria-label', 'Primary navigation');
  nav.innerHTML = `
    <div class="wrap">
      <a class="brand" href="/">instate<span>UT</span>austin</a>
      <button class="iua-burger" aria-label="Open menu" aria-expanded="false">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
      </button>
      <ul role="menu">
        <li><a href="/texas-residency-rules">Residency Rules</a></li>
        <li><a href="/parent-guide">Parent Guide</a></li>
        <li><a href="/tuition-calculator">Calculator</a></li>
        <li><a href="/residency-checklist">Checklist</a></li>
        <li><a href="/condos-near-ut">Condos</a></li>
        <li><a href="/faq">FAQ</a></li>
        <li><a class="cta" href="/contact">Ask a Question</a></li>
      </ul>
    </div>
  `;
  document.body.insertBefore(nav, document.body.firstChild);

  // Highlight active link
  nav.querySelectorAll('ul a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === here || (href !== '/' && here.startsWith(href))) {
      a.style.color = '#fbf8f1';
      a.setAttribute('aria-current', 'page');
    }
  });

  // Mobile menu
  const burger = nav.querySelector('.iua-burger');
  const menu = nav.querySelector('ul');
  burger.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
})();
