(() => {
  const C = window.CONFIG, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;

  // Text from config.js
  $$('[data-c]').forEach(el => { const v = C[el.dataset.c]; if (v) el.textContent = v; });
  $$('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
  $$('[data-experience]').forEach(el => el.textContent = Math.max(0, new Date().getFullYear() - C.careerStart));

  // Contact links. Unconfigured ones stay visibly disabled.
  const links = {
    phone: C.phone && 'tel:' + C.phone,
    whatsapp: C.whatsapp && 'https://wa.me/' + C.whatsapp,
    facebook: C.facebook,
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(C.email) && 'mailto:' + C.email,
    youtube: /^https:\/\//.test(C.youtube) && C.youtube
  };
  $$('[data-link]').forEach(a => {
    const href = links[a.dataset.link];
    if (href) {
      a.href = href; a.removeAttribute('aria-disabled'); a.removeAttribute('title');
      if (href.startsWith('https')) { a.target = '_blank'; a.rel = 'noopener'; }
    } else { a.removeAttribute('href'); a.setAttribute('aria-disabled', 'true'); a.title = 'Not yet available'; }
  });
  if (links.email) $$('[data-email-text]').forEach(e => e.textContent = C.email);

  // Portrait with fallback
  $$('img[data-profile]').forEach(img => {
    img.onerror = () => { img.onerror = null; img.src = 'assets/images/profile-placeholder.svg'; };
    img.src = C.profileImage.replace(/\\/g, '/');
  });
  $$('[data-cv]').forEach(a => { if (C.cv) { a.href = C.cv; a.hidden = false; } });

  // Theme (saved when the browser allows it)
  const themeBtn = $('#theme');
  const setTheme = t => { root.dataset.theme = t; themeBtn.setAttribute('aria-pressed', t === 'dark'); };
  let saved; try { saved = localStorage.getItem('theme'); } catch (e) {}
  setTheme(saved || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
  themeBtn.onclick = () => { const t = root.dataset.theme === 'dark' ? 'light' : 'dark'; setTheme(t); try { localStorage.setItem('theme', t); } catch (e) {} };

  // Mobile menu
  const menu = $('#menu'), nav = $('#nav');
  const toggle = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); };
  menu.onclick = () => toggle(!nav.classList.contains('open'));
  nav.addEventListener('click', e => { if (e.target.closest('a')) toggle(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { toggle(false); menu.focus(); } });

  // Back to top
  const top = $('#top');
  addEventListener('scroll', () => top.hidden = scrollY < 500, { passive: true });
  top.onclick = () => scrollTo({ top: 0 });

  // Gentle one-time reveal for below-the-fold headings
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.remove('pre'); io.unobserve(e.target); } }));
    $$('main h2').forEach(h => { if (h.getBoundingClientRect().top > innerHeight) { h.classList.add('pre'); io.observe(h); } });
  }

  // Optional certificates and preview window
  const dlg = $('#modal');
  $$('[data-cert]').forEach(card => {
    const c = (C.certificates || {})[card.dataset.cert] || {}, box = $('.cert', card);
    if (!c.image && !c.link) return;
    box.hidden = false;
    if (c.image) {
      const b = document.createElement('button'); b.className = 'btn line'; b.textContent = 'View certificate';
      b.onclick = () => { $('img', dlg).src = c.image; $('img', dlg).alt = $('h3', card).textContent + ' certificate'; $('p', dlg).hidden = true; dlg.showModal(); };
      box.append(b);
    }
    if (c.link) { const a = document.createElement('a'); a.href = c.link; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'Open certificate link'; box.append(a); }
  });
  if (dlg) { $('button', dlg).onclick = () => dlg.close(); dlg.onclick = e => { if (e.target === dlg) dlg.close(); }; $('img', dlg).onerror = () => $('p', dlg).hidden = false; }

// Contact form - Email and WhatsApp

const form = $('#contact-form');

if (form) {

    form.addEventListener('input', e => {

        if (typeof e.target.setCustomValidity === 'function') {
            e.target.setCustomValidity('');
        }

    });

    form.addEventListener('submit', e => {

        e.preventDefault();

        const out = $('#status');

        $$('input, textarea', form).forEach(field => {

            field.value = field.value.trim();

            const min = +field.getAttribute('minlength') || 1;

            field.setCustomValidity(
                field.value.length < min
                ? `Please enter at least ${min} character(s).`
                : ''
            );

        });

        if (!form.reportValidity()) return;

        const data = new FormData(form);

        const name = data.get('name');
        const email = data.get('email');
        const subject = data.get('subject');
        const message = data.get('message');

        const text =
`Name: ${name}
Email: ${email}
Subject: ${subject}

Message:
${message}`;

        const method = e.submitter?.dataset.send || 'email';

        // SEND VIA EMAIL

        if (method === 'email') {

            if (!links.email) {

                out.textContent =
                    'Email is currently unavailable. Please use WhatsApp.';

                return;

            }

            const emailURL =
                `${links.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;

            window.location.href = emailURL;

            out.textContent =
                'Email draft prepared. Please press Send in your email application.';

        }

        // SEND VIA WHATSAPP

        else if (method === 'whatsapp') {

            if (!links.whatsapp) {

                out.textContent =
                    'WhatsApp is currently unavailable.';

                return;

            }

            const whatsappURL =
                `${links.whatsapp}?text=${encodeURIComponent(text)}`;

            window.open(
                whatsappURL,
                '_blank',
                'noopener,noreferrer'
            );

            out.textContent =
                'WhatsApp message prepared. Please press Send in WhatsApp.';

        }

    });

}

})();