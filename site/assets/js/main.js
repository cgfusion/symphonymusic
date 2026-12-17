(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // year
  const yr = $('#yr'); if (yr) yr.textContent = new Date().getFullYear();

  // mobile nav
  const tg = $('.nav-toggle'), nav = $('#primary-nav');
  if (tg) {
    tg.addEventListener('click', () => { const o = nav.classList.toggle('open'); tg.setAttribute('aria-expanded', o); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { nav.classList.remove('open'); tg.setAttribute('aria-expanded', 'false'); } });
  }

  // subtle reveal on scroll
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
    $$('.card, .stats li, .steps li, .frame, .g-item').forEach((el) => { el.classList.add('reveal'); io.observe(el); });
  }

  // gallery filter + lightbox
  const grid = $('#gallery-grid');
  if (grid && window.GALLERY) {
    $$('.filters button').forEach((b) => b.addEventListener('click', () => {
      $$('.filters button').forEach((x) => x.classList.toggle('on', x === b));
      $$('.g-item', grid).forEach((f) => { f.hidden = b.dataset.filter !== 'all' && f.dataset.cat !== b.dataset.filter; });
    }));
    const lb = $('#lightbox'), img = $('img', lb), cap = $('figcaption', lb);
    let cur = 0, opener = null;
    const visible = () => $$('.g-item:not([hidden]) .g-open', grid).map((b) => +b.dataset.index);
    const show = (i) => { cur = i; const g = window.GALLERY[i]; img.src = g.src; img.alt = g.alt; cap.textContent = g.cap; };
    const step = (d) => { const v = visible(); if (!v.length) return; show(v[(v.indexOf(cur) + d + v.length) % v.length]); };
    $$('.g-open', grid).forEach((b) => b.addEventListener('click', () => { opener = b; show(+b.dataset.index); lb.showModal(); }));
    $('.lb-close', lb).addEventListener('click', () => lb.close());
    $('.lb-prev', lb).addEventListener('click', () => step(-1));
    $('.lb-next', lb).addEventListener('click', () => step(1));
    lb.addEventListener('click', (e) => { if (e.target === lb) lb.close(); });
    lb.addEventListener('close', () => opener && opener.focus());
    lb.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1); });
  }

  // enquiry form
  const form = $('#enquire');
  if (form) {
    const q = new URLSearchParams(location.search).get('programme');
    if (q) form.programme.value = q;
    const status = $('#form-status');
    const rules = {
      name: [(v) => v.trim().length >= 2, 'Please enter the parent or student name.', 'e-name'],
      phone: [(v) => /^\+?[\d\s\-()]{7,20}$/.test(v.trim()) && v.replace(/\D/g, '').length >= 7, 'Please enter a valid contact number.', 'e-phone'],
      programme: [(v) => !!v, 'Please choose a programme.', 'e-prog'],
      age: [(v) => !!v, 'Please choose an age group.', 'e-age'],
    };
    const check = (k) => { const [ok, msg, id] = rules[k]; const good = ok(form[k].value); $('#' + id).textContent = good ? '' : msg; form[k].closest('.field').classList.toggle('bad', !good); form[k].setAttribute('aria-invalid', !good); return good; };
    Object.keys(rules).forEach((k) => form[k].addEventListener('blur', () => check(k)));
    form.addEventListener('submit', (e) => {
      e.preventDefault(); status.className = 'form-status'; status.textContent = '';
      if (form.website.value) return; // honeypot
      const bad = Object.keys(rules).filter((k) => !check(k));
      if (bad.length) { form[bad[0]].focus(); status.classList.add('no'); status.textContent = 'Please correct the highlighted fields.'; return; }
      const progLabel = form.programme.selectedOptions[0].textContent;
      const text = `Enquiry – Symphony Music Centre\nName: ${form.name.value.trim()}\nContact: ${form.phone.value.trim()}\nProgramme: ${progLabel}\nAge group: ${form.age.value}\nMessage: ${form.message.value.trim() || '-'}`;
      const wa = form.dataset.wa, mail = form.dataset.email;
      if (wa) { window.open(`https://wa.me/${wa}?text=${encodeURIComponent(text)}`, '_blank', 'noopener'); status.classList.add('ok'); status.textContent = 'Thank you! WhatsApp has opened with your enquiry. Please press send to complete it.'; }
      else if (mail) { location.href = `mailto:${mail}?subject=${encodeURIComponent('Enquiry – ' + progLabel)}&body=${encodeURIComponent(text)}`; status.classList.add('ok'); status.textContent = 'Thank you! Your email app has opened with your enquiry. Please press send to complete it.'; }
      else { status.classList.add('no'); status.textContent = 'Online enquiries are not yet switched on because the centre’s contact details are still being confirmed. Please check back soon.'; }
    });
  }
})();
