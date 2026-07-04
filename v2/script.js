/* ============================================================
   ALKO PLUS v2 – Script
   ============================================================ */

/* ── Industry data ── */
const industries = [
  {
    title: 'CONSTRUCTION',
    desc: 'From high-rise buildings to large infrastructure projects, we provide complete PPE solutions ensuring safety, compliance and peace of mind at every step.',
    img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&h=500&fit=crop'
  },
  {
    title: 'OIL & GAS',
    desc: 'Flame-resistant, chemical-proof PPE designed for oil and gas workers exposed to extreme temperatures, hazardous chemicals, and high-pressure environments.',
    img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=500&fit=crop'
  },
  {
    title: 'MANUFACTURING',
    desc: 'Complete head-to-toe protection for manufacturing workers — from heavy machinery hazards to chemical exposure, ergonomic risks and noise.',
    img: 'https://images.unsplash.com/photo-1565715735054-ce48c0b0e7a6?w=600&h=500&fit=crop'
  },
  {
    title: 'MINING',
    desc: 'Heavy-duty PPE for mining operations where workers face rock falls, dust inhalation, and underground hazards. Built to withstand the harshest conditions.',
    img: 'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=600&h=500&fit=crop'
  },
  {
    title: 'INFRASTRUCTURE',
    desc: 'From bridge construction to road projects, Alko Plus equips infrastructure teams with certified PPE designed for diverse site risks and compliance.',
    img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=500&fit=crop'
  },
  {
    title: 'WAREHOUSING & LOGISTICS',
    desc: 'Comfort-first safety footwear, high-visibility vests, and gloves for warehouse and logistics professionals who are on their feet all day.',
    img: 'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=600&h=500&fit=crop'
  }
];

let currentInd = 0;

function setIndustry(idx) {
  currentInd = (idx + industries.length) % industries.length;
  const data = industries[currentInd];

  // Image
  const img = document.getElementById('indImg');
  if (img) {
    img.style.opacity = '0';
    img.style.transform = 'scale(1.04)';
    setTimeout(() => {
      img.src = data.img;
      img.alt = data.title;
      img.style.opacity = '1';
      img.style.transform = 'scale(1)';
    }, 200);
  }

  // Title & desc
  const title = document.getElementById('indTitle');
  const desc  = document.getElementById('indDesc');
  if (title) title.textContent = data.title;
  if (desc)  desc.textContent  = data.desc;

  // Tabs
  document.querySelectorAll('.ind-tab').forEach((t, i) => t.classList.toggle('active', i === currentInd));
  document.querySelectorAll('.ind-dot').forEach((d, i) => d.classList.toggle('active', i === currentInd));
}

document.addEventListener('DOMContentLoaded', () => {

  /* ── Navbar scroll ── */
  const nav = document.querySelector('.main-nav');
  if (nav) {
    window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 50), { passive: true });
  }

  /* ── Industry tabs ── */
  document.querySelectorAll('.ind-tab').forEach((btn, i) => {
    btn.addEventListener('click', () => setIndustry(i));
  });
  document.querySelectorAll('.ind-dot').forEach((dot, i) => {
    dot.addEventListener('click', () => setIndustry(i));
  });
  const prevBtn = document.getElementById('indPrev');
  const nextBtn = document.getElementById('indNext');
  if (prevBtn) prevBtn.addEventListener('click', () => setIndustry(currentInd - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => setIndustry(currentInd + 1));

  /* Image fade transition style */
  const indImg = document.getElementById('indImg');
  if (indImg) {
    indImg.style.transition = 'opacity .3s ease, transform .4s ease';
  }

  /* Auto-rotate industries every 4s */
  setInterval(() => setIndustry(currentInd + 1), 4000);

  /* ══════════════════════════════════════════
     PROTECT SECTION — SVG connector lines
     ══════════════════════════════════════════ */
  const protectBody = document.getElementById('protectBody');
  const connSvg     = document.getElementById('connectorSvg');
  const workerWrap  = document.getElementById('workerWrap');
  const domainRows  = document.querySelectorAll('.domain-row');
  const hotspots    = document.querySelectorAll('.hotspot');

  /* domain → hotspot lookup */
  const hsMap = {};
  hotspots.forEach(h => { hsMap[h.dataset.domain] = h; });

  /* domain → SVG path lookup */
  const lineMap = {};

  function drawLines() {
    if (!connSvg || !protectBody || window.innerWidth < 992) return;

    connSvg.innerHTML = '';
    /* Measure relative to the SVG's own bounding rect */
    const svgRect = connSvg.getBoundingClientRect();

    domainRows.forEach(row => {
      const domain = row.dataset.domain;
      const hs = hsMap[domain];
      if (!hs) return;

      /* Row right-edge midpoint */
      const rr = row.getBoundingClientRect();
      const x1 = rr.right  - svgRect.left;
      const y1 = rr.top + rr.height / 2 - svgRect.top;

      /* Hotspot center */
      const hr = hs.getBoundingClientRect();
      const x2 = hr.left + hr.width  / 2 - svgRect.left;
      const y2 = hr.top  + hr.height / 2 - svgRect.top;

      /*
        Path shape (matching reference image):
        — Go horizontal right from row edge to a midpoint
        — Then straight line to hotspot
        midX is 70% of the way to the hotspot horizontally
      */
      const midX = x1 + (x2 - x1) * 0.65;
      const d = `M ${x1},${y1} L ${midX},${y1} L ${x2},${y2}`;

      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', d);
      path.classList.add('conn-line');
      if (row.classList.contains('active')) path.classList.add('active');
      path.dataset.domain = domain;
      connSvg.appendChild(path);
      lineMap[domain] = path;
    });
  }

  function setActiveDomain(domain) {
    domainRows.forEach(r => r.classList.toggle('active', r.dataset.domain === domain));
    hotspots.forEach(h  => h.classList.toggle('active',  h.dataset.domain  === domain));
    Object.keys(lineMap).forEach(d => {
      lineMap[d].classList.toggle('active', d === domain);
    });
  }

  /* Clicks on rows */
  domainRows.forEach(row => {
    row.addEventListener('click', () => setActiveDomain(row.dataset.domain));
  });
  /* Clicks on hotspots */
  hotspots.forEach(hs => {
    hs.addEventListener('click', () => setActiveDomain(hs.dataset.domain));
  });

  /* Init: wait for worker image so its height is known */
  function initLines() {
    /* Make worker visible */
    if (workerWrap) workerWrap.classList.add('is-visible');
    /* Small delay so layout settles */
    setTimeout(() => {
      drawLines();
      setActiveDomain('head');
    }, 120);
  }

  const wImg = document.getElementById('workerImg');
  if (wImg) {
    if (wImg.complete && wImg.naturalHeight > 0) {
      initLines();
    } else {
      wImg.addEventListener('load', initLines);
      wImg.addEventListener('error', initLines); /* fallback even if image 404 */
    }
  } else {
    setTimeout(initLines, 400);
  }

  /* Redraw on resize */
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      drawLines();
      const active = document.querySelector('.domain-row.active');
      setActiveDomain(active ? active.dataset.domain : 'head');
    }, 150);
  }, { passive: true });

  /* ── Scroll reveal ── */
  const revealMap = [
    { sel: '.stat-item',      delay: 0.08 },
    { sel: '.cat-card',       delay: 0.12 },
    { sel: '.ind-tab',        delay: 0.07 },
    { sel: '.why-item',       delay: 0.10 },
    { sel: '.hero-content',   delay: 0 },
    { sel: '.testi-card',     delay: 0.12 },
    { sel: '.ac-feature',     delay: 0.08 },
    { sel: '.cert-item',      delay: 0.06 },
    { sel: '.brand-chip',     delay: 0.04 },
    { sel: '.ac-img-grid',    delay: 0 },
    { sel: '.ac-content',     delay: 0 },
  ];

  revealMap.forEach(({ sel, delay }) => {
    document.querySelectorAll(sel).forEach((el, i) => {
      el.classList.add('reveal');
      el.style.transitionDelay = (i * delay) + 's';
    });
  });

  /* domain-row scroll reveal */
  const sectionIo = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('is-visible');
        sectionIo.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.domain-row').forEach(el => sectionIo.observe(el));

  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('is-visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.10 });

  document.querySelectorAll('.reveal, .reveal-left').forEach(el => io.observe(el));

  /* ── Stat counter animation ── */
  const counters = document.querySelectorAll('.stat-num');
  const done = new WeakSet();
  const cio = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting || done.has(entry.target)) return;
      done.add(entry.target);
      const el = entry.target;
      const raw = el.textContent.trim();
      const numMatch = raw.match(/[\d.]+/);
      if (!numMatch) return;
      const target = parseFloat(numMatch[0]);
      const suffix = raw.replace(numMatch[0], '');
      const dur = 1400;
      const start = performance.now();
      const step = (now) => {
        const prog = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - prog, 3);
        el.textContent = Math.round(eased * target) + suffix;
        if (prog < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      cio.unobserve(el);
    });
  }, { threshold: 0.5 });
  counters.forEach(el => cio.observe(el));

  /* ── Ripple on CTA buttons ── */
  document.querySelectorAll('.btn-hero-primary, .cta-btn, .btn-quote').forEach(btn => {
    btn.addEventListener('click', function(e) {
      const circle = document.createElement('span');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      circle.style.cssText = `
        position:absolute; border-radius:50%; pointer-events:none;
        width:${size}px; height:${size}px;
        left:${e.clientX - rect.left - size/2}px;
        top:${e.clientY - rect.top - size/2}px;
        background:rgba(255,255,255,0.25);
        transform:scale(0); animation:ripple .55s ease-out forwards;
      `;
      this.style.position = 'relative';
      this.style.overflow = 'hidden';
      this.appendChild(circle);
      setTimeout(() => circle.remove(), 600);
    });
  });

});
