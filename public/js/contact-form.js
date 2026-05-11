// instateutaustin.com — shared form handler
// Any <form data-lead data-source="instateutaustin-XYZ"> on the site gets bound.
// Submits to /api/contact on this server (which proxies to austintxhomes.co/api/contact).

(function () {
  function bind(form) {
    if (form.__bound) return;
    form.__bound = true;

    const msg = form.querySelector('.form-msg') || (() => {
      const el = document.createElement('div');
      el.className = 'form-msg';
      form.appendChild(el);
      return el;
    })();

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"], input[type="submit"]');
      const origBtnText = btn ? btn.textContent : '';
      if (btn) { btn.disabled = true; btn.textContent = 'Sending…'; }
      msg.className = 'form-msg';
      msg.textContent = '';

      const data = {};
      new FormData(form).forEach((v, k) => { data[k] = v; });
      data.source = form.dataset.source || 'instateutaustin-unknown';
      data.page = window.location.pathname;

      try {
        const r = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data)
        });
        if (r.ok) {
          msg.className = 'form-msg ok';
          msg.textContent = 'Thanks — your message is on its way. You will hear back within one business day.';
          form.reset();
          if (window.dataLayer) window.dataLayer.push({ event: 'lead_form_submit', source: data.source });
        } else {
          msg.className = 'form-msg err';
          msg.textContent = 'Something went wrong. Please email Luke@austinmdg.com directly.';
        }
      } catch (err) {
        msg.className = 'form-msg err';
        msg.textContent = 'Network error. Please email Luke@austinmdg.com directly.';
      } finally {
        if (btn) { btn.disabled = false; btn.textContent = origBtnText; }
      }
    });
  }

  function init() {
    document.querySelectorAll('form[data-lead]').forEach(bind);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
