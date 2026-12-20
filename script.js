(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Nav scroll state + mobile menu
  const nav = $('.nav-wrap');
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 20);
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const burger = $('#burger'), links = $('#navLinks');
  burger.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(open));
  });
  $$('#navLinks a').forEach(a => a.addEventListener('click', () => { links.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }));

  // Tech logo marquee
  const logos = [
    ['aws', 'AWS'], ['docker', 'Docker'], ['kubernetes', 'Kubernetes'], ['terraform', 'Terraform'],
    ['githubactions', 'GitHub Actions'], ['python', 'Python'], ['fastapi', 'FastAPI'], ['nodedotjs', 'Node.js'],
    ['react', 'React'], ['typescript', 'TypeScript'], ['postgresql', 'PostgreSQL'], ['linux', 'Linux'],
    ['git', 'Git'], ['grafana', 'Grafana'], ['prometheus', 'Prometheus']
  ];
  const track = $('#logoTrack');
  const item = ([f, n]) => '<div class="logo-item"><img src="assets/icons/' + f + '.svg" alt="" loading="lazy" /><span>' + n + '</span></div>';
  track.innerHTML = logos.map(item).join('') + logos.map(item).join('');

  // Reveal on scroll
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach((el, i) => { el.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(el); });

  // Count-up stats
  const counters = $$('[data-count]');
  const cio = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target, target = +el.dataset.count, start = performance.now(), dur = 1400;
      const tick = now => {
        const t = Math.min(1, (now - start) / dur);
        el.textContent = Math.round(target * (1 - Math.pow(1 - t, 3)));
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      cio.unobserve(el);
    });
  }, { threshold: 0.5 });
  counters.forEach(c => cio.observe(c));

  // Achievements slider
  const slides = $$('.ach-slide'), dots = $('#achDots');
  let idx = 0, timer;
  slides.forEach((_, i) => { const d = document.createElement('i'); if (i === 0) d.className = 'on'; dots.appendChild(d); });
  const show = i => {
    idx = (i + slides.length) % slides.length;
    const prevIdx = slides.findIndex(s => s.classList.contains('active'));
    slides.forEach((s, k) => { s.classList.toggle('prev', k === prevIdx && k !== idx); s.classList.toggle('active', k === idx); });
    [...dots.children].forEach((d, k) => d.classList.toggle('on', k === idx));
    $('#achRank').textContent = slides[idx].dataset.rank;
    $('.trophy').textContent = slides[idx].dataset.icon;
  };
  const restart = () => { clearInterval(timer); timer = setInterval(() => show(idx + 1), 5000); };
  $('#achPrev').addEventListener('click', () => { show(idx - 1); restart(); });
  $('#achNext').addEventListener('click', () => { show(idx + 1); restart(); });
  restart();

  // Contact form -> opens the visitor's mail client addressed to Varun
  $('#contactForm').addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(e.target);
    const subject = encodeURIComponent('Portfolio message from ' + f.get('name'));
    const body = encodeURIComponent(f.get('message') + '\n\nFrom: ' + f.get('name') + ' (' + f.get('email') + ')');
    window.location.href = 'mailto:varunkumar.sn2024cce@sece.ac.in?subject=' + subject + '&body=' + body;
  });

  $('#year').textContent = new Date().getFullYear();

  // Hero animated gradient (soft peach / pink blobs like the template)
  const c = $('#heroCanvas'), ctx = c.getContext('2d');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let w, h, dpr;
  const blobs = [
    { x: .15, y: .10, r: .55, col: [255, 170, 120], dx: .00006, dy: .00004 },
    { x: .85, y: .15, r: .55, col: [255, 150, 170], dx: -.00005, dy: .00005 },
    { x: .50, y: .45, r: .60, col: [255, 190, 160], dx: .00004, dy: -.00005 },
    { x: .20, y: .60, r: .50, col: [255, 205, 160], dx: .00005, dy: -.00003 },
    { x: .90, y: .65, r: .50, col: [250, 170, 200], dx: -.00004, dy: .00004 },
  ];
  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = c.clientWidth; h = c.clientHeight;
    c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  const draw = t => {
    ctx.fillStyle = '#ffd9b8'; ctx.fillRect(0, 0, w, h);
    blobs.forEach((b, i) => {
      const x = (b.x + Math.sin(t * b.dx * 10 + i) * .06) * w;
      const y = (b.y + Math.cos(t * b.dy * 10 + i) * .06) * h;
      const r = b.r * Math.max(w, h * .8);
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, 'rgba(' + b.col.join(',') + ',.95)');
      g.addColorStop(1, 'rgba(' + b.col.join(',') + ',0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    });
    if (!reduce) requestAnimationFrame(draw);
  };
  resize(); window.addEventListener('resize', () => { resize(); if (reduce) draw(0); });
  requestAnimationFrame(draw);
})();

/* ================= MOTION PASS ================= */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js');

  // Hero load choreography
  const start = () => requestAnimationFrame(() => requestAnimationFrame(() => {
    document.documentElement.classList.add('loaded');
    setTimeout(() => $$('.orbit').forEach(o => o.classList.add('float-on')), reduce ? 0 : 1500);
  }));
  if (document.readyState === 'complete') start(); else window.addEventListener('load', start);
  setTimeout(start, 2500);

  // Kinetic text roll: wrap text nodes of nav links, buttons and footer links
  const rollTargets = [
    ...$$('.nav-links a:not(.btn)'),
    ...$$('.foot-cols a'),
    ...$$('.btn')
  ];
  rollTargets.forEach(el => {
    if (el.querySelector('.roll')) return;
    const nodes = [...el.childNodes].filter(n => n.nodeType === 3 && n.textContent.trim());
    if (!nodes.length) return;
    const roll = document.createElement('span'); roll.className = 'roll';
    const a = document.createElement('span'); a.textContent = nodes.map(n => n.textContent.trim()).join(' ');
    const b = a.cloneNode(true); b.setAttribute('aria-hidden', 'true');
    roll.append(a, b);
    nodes.forEach(n => n.remove());
    el.insertBefore(roll, el.firstChild);
    el.classList.add('roll-host');
  });

  // Reveal variants matched per section
  const variants = {
    '.stat': 'rv-up12', '.do-card': 'rv-pop', '.exp-wrap': 'rv-up160', '.edu-card': 'rv-up20',
    '.edu-path.p1': 'rv-left', '.edu-path.p2': 'rv-right', '.ach-card': 'rv-up100',
    '.contact-item': '', '.footer': 'rv-up30', '.foot-bottom': 'rv-up30'
  };
  Object.entries(variants).forEach(([sel, v]) => $$(sel).forEach(el => { el.classList.add('reveal'); if (v) el.classList.add(v); }));
  $$('.edu-path').forEach(el => el.classList.add('reveal'));

  // Stagger within sibling groups
  const groups = ['.stats', '.do-grid', '.skill-stack', '.proj-grid', '.edu', '.certs', '.contact-grid', '.contact-form', '.hero-intro'];
  groups.forEach(g => $$(g).forEach(gr => {
    const kids = [...gr.children].filter(k => k.classList.contains('reveal'));
    kids.forEach((k, i) => k.style.setProperty('--d', (g === '.do-grid' ? 100 : 90) * i + 100 + 'ms'));
  }));
  $$('.reveal').forEach(el => { if (!el.style.getPropertyValue('--d')) el.style.setProperty('--d', '150ms'); });

  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      if (e.target.classList.contains('edu-path')) e.target.classList.add('drawn');
      io.unobserve(e.target);
    });
  }, { threshold: 0, rootMargin: '0px 0px 0px 0px' });
  $$('.reveal').forEach(el => io.observe(el));
  // Timeline paths: trigger with their neighbouring card
  $$('.edu-path').forEach(p => { io.unobserve(p); });
  const pio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in', 'drawn'); pio.unobserve(e.target); } }), { threshold: 0, rootMargin: '0px 0px -10% 0px' });
  $$('.edu-path').forEach(p => pio.observe(p));

  // Safety: anything already scrolled past becomes visible
  const sweep = () => {
    const H = window.innerHeight;
    $$('.reveal:not(.in)').forEach(el => { const r = el.getBoundingClientRect(); if (r.top < H) { el.classList.add('in'); if (el.classList.contains('edu-path')) el.classList.add('drawn'); } });
  };
  window.addEventListener('scroll', sweep, { passive: true });

  // Counters (ease-out, ~1.6s like the template)
  const counters = $$('[data-count]');
  if (reduce) counters.forEach(c => { c.textContent = c.dataset.count; });
  else counters.forEach(c => { c.textContent = '0'; });
  const cio = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target, target = +el.dataset.count;
      if (reduce) { el.textContent = target; cio.unobserve(el); return; }
      const t0 = performance.now(), dur = 1600;
      const tick = now => {
        const t = Math.min(1, (now - t0) / dur);
        const k = 1 - Math.pow(1 - t, 4);
        el.textContent = Math.round(target * k);
        if (t < 1) requestAnimationFrame(tick); else el.textContent = target;
      };
      requestAnimationFrame(tick);
      cio.unobserve(el);
    });
  }, { threshold: 0.4 });
  counters.forEach(c => cio.observe(c));
  setTimeout(sweep, 300);

  // Skill stack scroll-linked scale/fade
  const cards = $$('.skill-card');
  cards.forEach((c, i) => c.style.setProperty('--i', i));
  let ticking = false;
  const stack = () => {
    ticking = false;
    if (window.innerWidth < 810 || reduce) { cards.forEach(c => c.classList.remove('stacked')); return; }
    cards.forEach((c, i) => {
      const next = cards[i + 1];
      if (!next) return;
      const top = parseFloat(getComputedStyle(c).top) || 96;
      const r = c.getBoundingClientRect(), n = next.getBoundingClientRect();
      const dist = n.top - r.top;
      const range = Math.max(1, r.height);
      const p = Math.min(1, Math.max(0, 1 - dist / range));
      const stuck = r.top <= top + 2;
      if (stuck && p > 0) {
        c.classList.add('stacked');
        c.style.setProperty('--sc', (1 - 0.08 * p).toFixed(4));
        c.style.setProperty('--so', (1 - 0.55 * p).toFixed(3));
      } else c.classList.remove('stacked');
    });
  };
  const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(stack); } };
  window.addEventListener('scroll', req, { passive: true });
  window.addEventListener('resize', req);
  req();

  // Nav active link
  const sections = ['experience', 'skills', 'projects', 'achievements'].map(id => document.getElementById(id)).filter(Boolean);
  const navLinks = $$('.nav-links a:not(.btn)');
  const spy = () => {
    let cur = null;
    sections.forEach(s => { if (s.getBoundingClientRect().top < window.innerHeight * 0.4) cur = s.id; });
    navLinks.forEach(a => a.classList.toggle('active', cur && a.getAttribute('href') === '#' + cur));
  };
  window.addEventListener('scroll', spy, { passive: true }); spy();

  // Certifications accordion
  const certs = $$('.cert');
  const details = [
    'Udemy learning path covering DevOps foundations: CI/CD concepts, containers, and automation.',
    'AWS certification validating core cloud concepts, services, security and pricing on AWS.',
    'NPTEL certification on the design thinking process for solving problems creatively.',
    'NPTEL certification on incubation, entrepreneurship and building startups.'
  ];
  certs.forEach((cert, i) => {
    const link = cert.querySelector('.cert-link');
    const head = document.createElement('button');
    head.type = 'button'; head.className = 'cert-head';
    head.setAttribute('aria-expanded', 'false');
    [...cert.children].forEach(ch => { if (ch !== link) head.appendChild(ch); });
    const tog = document.createElement('span'); tog.className = 'cert-toggle'; tog.setAttribute('aria-hidden', 'true');
    head.appendChild(tog);
    const panel = document.createElement('div'); panel.className = 'cert-panel';
    const inner = document.createElement('div'); inner.className = 'cert-panel-in';
    const body = document.createElement('div'); body.className = 'cert-panel-body';
    body.innerHTML = '<p>' + (details[i] || '') + '</p>';
    if (link) { link.remove(); body.appendChild(link); }
    inner.appendChild(body); panel.appendChild(inner);
    cert.append(head, panel);
    head.addEventListener('click', () => {
      const open = !cert.classList.contains('open');
      certs.forEach(c => { c.classList.remove('open'); c.querySelector('.cert-head').setAttribute('aria-expanded', 'false'); });
      if (open) { cert.classList.add('open'); head.setAttribute('aria-expanded', 'true'); }
    });
  });
})();
