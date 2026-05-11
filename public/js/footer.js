// instateutaustin.com — footer
// Injected at end of body on every page.

(function () {
  const css = `
  .iua-foot {
    background: #081729; color: #d8b27a; padding: 56px 0 28px;
    font-family: 'Inter', system-ui, sans-serif; font-size: 0.92rem; line-height: 1.55;
    margin-top: 80px;
  }
  .iua-foot .wrap { max-width: 1180px; margin: 0 auto; padding: 0 24px; }
  .iua-foot .cols { display: grid; grid-template-columns: 1.5fr 1fr 1fr 1fr; gap: 36px; margin-bottom: 36px; }
  .iua-foot h4 { font-family: 'Inter', sans-serif; font-size: 0.78rem; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: #fbf8f1; margin-bottom: 14px; }
  .iua-foot a { color: #d8b27a; text-decoration: none; display: block; padding: 4px 0; }
  .iua-foot a:hover { color: #fbf8f1; }
  .iua-foot .brand { font-family: 'Fraunces', Georgia, serif; font-size: 1.4rem; color: #fbf8f1; margin-bottom: 10px; }
  .iua-foot .brand span { color: #c79a4d; }
  .iua-foot .desc { color: #8d96a5; margin-bottom: 18px; max-width: 320px; }
  .iua-foot .legal {
    border-top: 1px solid rgba(216,178,122,0.12); padding-top: 22px;
    display: flex; flex-wrap: wrap; gap: 14px; justify-content: space-between;
    font-size: 0.8rem; color: #6a7585;
  }
  .iua-foot .legal a { display: inline; }
  .iua-foot .disclaimer { background: rgba(199,154,77,0.06); border-left: 2px solid #c79a4d; padding: 14px 18px; margin-bottom: 28px; font-size: 0.84rem; color: #8d96a5; line-height: 1.55; }
  @media (max-width: 780px) {
    .iua-foot .cols { grid-template-columns: 1fr 1fr; gap: 28px; }
  }
  @media (max-width: 460px) {
    .iua-foot .cols { grid-template-columns: 1fr; }
  }
  `;

  const style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  const year = new Date().getFullYear();
  const foot = document.createElement('footer');
  foot.className = 'iua-foot';
  foot.innerHTML = `
    <div class="wrap">
      <div class="disclaimer">
        <strong style="color:#fbf8f1">Not affiliated with the University of Texas at Austin or the Texas Higher Education Coordinating Board.</strong>
        Information presented here is educational. It is not legal or tax advice. Rules and tuition figures change — verify with the relevant authorities and consult a Texas-licensed attorney or CPA for personal cases.
      </div>
      <div class="cols">
        <div>
          <div class="brand">instate<span>UT</span>austin</div>
          <p class="desc">An independent guide for out-of-state families navigating Texas residency rules and UT Austin tuition strategy.</p>
        </div>
        <div>
          <h4>The Rules</h4>
          <a href="/texas-residency-rules">Texas Residency Rules</a>
          <a href="/rule-3-vs-rule-4">Rule #3 vs Rule #4</a>
          <a href="/residency-checklist">Residency Checklist</a>
          <a href="/12-month-timeline">12-Month Timeline</a>
        </div>
        <div>
          <h4>Plan &amp; Save</h4>
          <a href="/tuition-calculator">Tuition Calculator</a>
          <a href="/parent-guide">Parent Guide</a>
          <a href="/condos-near-ut">Condos Near UT</a>
          <a href="/faq">FAQ</a>
        </div>
        <div>
          <h4>Site</h4>
          <a href="/about">About</a>
          <a href="/contact">Contact</a>
          <a href="/disclaimer">Disclaimer</a>
          <a href="/privacy">Privacy</a>
        </div>
      </div>
      <div class="legal">
        <span>© ${year} instateutaustin.com — Educational use only.</span>
        <span>Reviewed: 2026-05-11</span>
      </div>
    </div>
  `;
  document.body.appendChild(foot);
})();
