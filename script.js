
const AMENITY_DATA = {
  relax: {
    items: [
      'Reception', 'Lounge Space', 'Pre-function Area',
      'Party Hall', 'Pantry', 'Change Room/Toilets',
      'Steam Room', 'Yoga Room', 'Crèche',
      'Multipurpose Studio',
    ],
    images: [
      { src: 'images/Amenities/relax/photograph-architect-room 1.png',   bg: 'linear-gradient(135deg,#2d2926 0%,#4a403a 50%,#6b5a50 100%)', label: 'Room' },
      { src: 'images/Amenities/relax/natural-background-wallpaper-photo 1.png', bg: 'linear-gradient(160deg,#5a7a50 0%,#8aaa70 60%,#c0d8a0 100%)', label: 'Garden' },
      { src: 'images/Amenities/relax/still-life-yoga-equipment 1.png',   bg: 'linear-gradient(135deg,#3a3032 0%,#5a4a50 60%,#8a7a80 100%)', label: 'Yoga' },
      { src: 'images/Amenities/relax/wood-decorated-dark-kitchen-area-with-coocking-island-huge-modern-spacious-apartment-with-high-loft-style-ceilings-wooden-decoration-grey-walls 1.png', bg: 'linear-gradient(160deg,#1a1210 0%,#3a2820 50%,#6b4a30 100%)', label: 'Dining' },
    ],
  },
  recharge: {
    items: [
      'Swimming Pool', 'Kids\' Pool', 'Badminton Court',
      'Pickleball Court', 'Basketball Court', 'Tennis Court',
      'Padel Court', 'Kids\' Play Area', 'Pets\' Park',
      'Table Tennis Room', 'Foosball Table', 'Pool Room',
      'Cards Room', 'Billiards Table', 'Gymnasium',
    ],
    images: [
      { src: 'images/Amenities/recharge/water-2026-03-11-00-59-40-utc 1.png', bg: 'linear-gradient(160deg,#2c7da0 0%,#5bb8d4 60%,#a8dff0 100%)', label: 'Swimming Pool' },
      { src: 'images/Amenities/recharge/young-boy-having-fun-playground 1.png', bg: 'linear-gradient(135deg,#5a8050 0%,#8aaa70 60%,#c0d8a0 100%)', label: 'Kids Play' },
      { src: 'images/Amenities/recharge/exploring-joy-pickleball-game-everyone 1.png', bg: 'linear-gradient(135deg,#2d4a2a 0%,#4a6a40 50%,#7a9a68 100%)', label: 'Pickleball' },
      { src: 'images/Amenities/recharge/foosball-table-soccer-sport-team-football-game 2.png', bg: 'linear-gradient(135deg,#3a2820 0%,#6a4030 50%,#a07050 100%)', label: 'Foosball' },
      { src: 'images/Amenities/recharge/determined-sportsman-working-out-sunny-day-man-sportive-clothes-open-air-sports-ground-pulling-up-bars-sport-health-working-out-concept 2.png', bg: 'linear-gradient(160deg,#1a2a3a 0%,#2c4a5a 50%,#5a8aaa 100%)', label: 'Gymnasium' },
      { src: 'images/Amenities/recharge/dog-leaping-frisbee-park 2.png', bg: 'linear-gradient(135deg,#4a6a28 0%,#7aa050 60%,#aad080 100%)', label: 'Pets Park' },
    ],
  },
  reconnect: {
    items: [
      'Landscaped Courtyard', 'Amphitheatre', 'Senior Citizens\' Court',
      'Outdoor Co-working Space', 'Tree Court with Seating', 'Community Seating Area',
      'Conference Room', 'Bus Drop-off Area',
    ],
    images: [
      { src: 'images/Amenities/reconnect/Mask group.png',      bg: 'linear-gradient(135deg,#4a6a28 0%,#7aa050 60%,#aad080 100%)', label: 'Outdoor' },
      { src: 'images/Amenities/reconnect/smiling-female-manager-is-making-notes-meeting-with-colleague-coworking-space 1.png', bg: 'linear-gradient(135deg,#2d2926 0%,#4a403a 50%,#6b5a50 100%)', label: 'Co-working' },
      { src: 'images/Amenities/reconnect/senior-man-sitting-bench-outdoors 2.png', bg: 'linear-gradient(160deg,#2c6040 0%,#4a8a60 40%,#7aaa80 100%)', label: 'Senior Court' },
      { src: 'images/Amenities/reconnect/Mask group (1).png',  bg: 'linear-gradient(135deg,#3a5a3a 0%,#5a7a5a 60%,#8aaa8a 100%)', label: 'Garden' },
    ],
  },
};

const PEEK_CARDS = [
  { src: 'images/Gallery slider/Group 1113.png',     bg: 'linear-gradient(160deg,#2c4a5a 0%,#1e3040 30%,#3d3428 70%,#6b4e38 100%)',    title: 'The Arrival Experience' },
  { src: 'images/Gallery slider/Group 1113 (1).png', bg: 'linear-gradient(135deg,#c4945a 0%,#a07040 30%,#6b4a28 60%,#3d2e20 100%)',    title: 'The Lobby' },
  { src: 'images/Gallery slider/Group 1113 (2).png', bg: 'linear-gradient(160deg,#2c6040 0%,#4a8a60 40%,#7aaa80 70%,#aad0a0 100%)',    title: 'Landscaped Gardens' },
  { src: 'images/Gallery slider/Group 1113 (3).png', bg: 'linear-gradient(135deg,#1a2e3a 0%,#2c4a5a 40%,#5a8aaa 80%,#8ab8d0 100%)',    title: '~77% Open Space' },
  { src: 'images/Gallery slider/Group 1113 (4).png', bg: 'linear-gradient(160deg,#3a2820 0%,#6a4030 40%,#a07050 80%,#d0a080 100%)',    title: 'Clubhouse Interior' },
  { src: 'images/Gallery slider/Group 1113 (5).png', bg: 'linear-gradient(135deg,#2a3828 0%,#4a6040 50%,#8aaa80 100%)',                 title: 'Sky Terrace' },
  { src: 'images/Gallery slider/Group 1113 (6).png', bg: 'linear-gradient(160deg,#1e1a18 0%,#3a3028 40%,#7a6858 80%,#c0a890 100%)',    title: 'The Residence' },
];

const SPEC_DATA = [
  {
    title: 'Structure',
    body: 'Seismic-resistant RCC structure using system formwork with concrete walls in main building & RCC framed structure up to ground floor and amenity block with block work and plastering.',
  },
  {
    title: 'Architecture',
    columns: [
      [
        {
          heading: 'DOORS',
          value: 'Engineered Wooden Doors',
          items: ['Main door', 'Bedrooms & toilet doors'],
        },
        {
          heading: 'FLOORING AND WALL CLADDING',
          items: ['Living / Dining / Kitchen', 'All Bedrooms', 'Balcony & Bathroom'],
        },
        { heading: 'INTERNAL WALL FINISH' },
        { heading: 'BALCONY RAILINGS' },
      ],
      [
        { heading: 'WINDOWS, SLIDING DOORS & VENTILATORS' },
        { heading: 'FALSE CEILING' },
        { heading: 'EXTERNAL WALL FINISH' },
      ],
    ],
  },
  {
    title: 'Plumbing, Electrical & Services',
    columns: [
      [
        { heading: 'CP AND SANITARY FITTINGS AND FIXTURES' },
        {
          heading: 'SERVICES',
          items: ['Water treatment plant', 'Sewage treatment plant'],
        },
        {
          heading: 'SAFETY AND SECURITY',
          items: ['CCTV'],
        },
      ],
      [
        {
          heading: 'GRID POWER AND BACK UP POWER',
          items: ['EB Power', 'DG Power backup'],
        },
        { heading: 'ELEVATORS' },
      ],
    ],
  },
  {
    title: 'Green Features',
    columns: [
      [
        {
          heading: 'WATER CONSERVATION',
          items: [
            'Dual piping system',
            'Dual flush',
            'Recycled water for flushing',
            'Water-efficient fixtures',
            'Rainwater harvesting',
            'Groundwater recharge',
          ],
        },
        {
          heading: 'SOLID WASTE MANAGEMENT',
          items: ['Segregation at source', 'Organic waste convertor'],
        },
      ],
      [
        {
          heading: 'ENERGY CONSERVATION',
          items: [
            'Solar heated water',
            'Energy-efficient lights',
            'Energy-efficient streetlights',
            'EV charging stations',
          ],
        },
      ],
    ],
  },
];

/* ─── HELPERS ───────────────────────────────────────────────────── */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/* ─── NAVBAR SCROLL ─────────────────────────────────────────────── */
(function initNavbar() {
  const nav = $('#navbar');
  const onScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

/* ─── HAMBURGER / MENU ──────────────────────────────────────────── */
(function initMenu() {
  const btn     = $('#hamburgerBtn');
  const overlay = $('#menuOverlay');

  function toggle(open) {
    btn.classList.toggle('open', open);
    overlay.classList.toggle('open', open);
    overlay.setAttribute('aria-hidden', String(!open));
    btn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  btn.addEventListener('click', () => toggle(!btn.classList.contains('open')));

  // Close on link click
  $$('[data-close]', overlay).forEach(el =>
    el.addEventListener('click', () => toggle(false))
  );

  // Close on backdrop click
  overlay.addEventListener('click', e => {
    if (e.target === overlay) toggle(false);
  });

  // Close on Escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') toggle(false);
  });
})();


/* ─── AMENITIES TAB + GRID ──────────────────────────────────────── */
(function initAmenities() {
  const tabBtns = $$('.tab-btn');
  const listEl  = $('#amenityList');
  const gridEl  = $('#amGrid');

  function makeTile(img) {
    const tile = document.createElement('div');
    tile.className = 'am-tile';

    const bg = document.createElement('div');
    bg.className = 'am-tile-bg';
    bg.style.background = img.bg;
    tile.appendChild(bg);

    const im = document.createElement('img');
    im.src  = img.src;
    im.alt  = img.label || '';
    tile.appendChild(im);

    return tile;
  }

  function renderGrid(images) {
    gridEl.innerHTML = '';

    // Split into 2 columns (even → col0, odd → col1)
    const cols = [
      images.filter((_, i) => i % 2 === 0),
      images.filter((_, i) => i % 2 !== 0),
    ];

    cols.forEach((colImgs, ci) => {
      const col = document.createElement('div');
      col.className = 'am-col';
      if (ci === 1) col.classList.add('am-col--stagger');

      // Duplicate for seamless infinite loop
      [...colImgs, ...colImgs].forEach(img => col.appendChild(makeTile(img)));

      gridEl.appendChild(col);
    });
  }

  function renderList(items) {
    listEl.innerHTML = '';
    items.forEach((item, i) => {
      const li = document.createElement('li');
      li.style.animationDelay = `${i * 0.05}s`;

      const num = document.createElement('span');
      num.className = 'am-num';
      num.textContent = i + 1;

      const txt = document.createElement('span');
      txt.className = 'am-label';
      txt.textContent = item;

      li.appendChild(num);
      li.appendChild(txt);
      listEl.appendChild(li);
    });
  }

  function setTab(tab) {
    const data = AMENITY_DATA[tab];
    tabBtns.forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
    renderList(data.items);
    renderGrid(data.images);
  }

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => setTab(btn.dataset.tab));
  });

  // Init on relax tab
  setTab('relax');
})();

/* ─── PEEK GALLERY ──────────────────────────────────────────────── */
(function initPeek() {
  const track   = $('#peekTrack');
  const prevBtn = $('#peekPrev');
  const nextBtn = $('#peekNext');
  const GAP     = 20;
  const N       = PEEK_CARDS.length;

  // Infinite loop: [clone of last] + all real cards + [clone of first]
  // Real cards live at indices 1 … N; clones at 0 and N+1
  const renderList = [PEEK_CARDS[N - 1], ...PEEK_CARDS, PEEK_CARDS[0]];

  let currentIdx  = 1; // start on real first card (index 1)
  let isAnimating = false;

  function makeCard(card) {
    const el = document.createElement('div');
    el.className = 'peek-card';

    const bg = document.createElement('div');
    bg.className = 'peek-card-bg';
    bg.style.background = card.bg;
    el.appendChild(bg);

    if (card.src) {
      const img = document.createElement('img');
      img.src = card.src;
      img.alt = card.title;
      el.appendChild(img);
    }

    return el;
  }

  renderList.forEach(card => track.appendChild(makeCard(card)));

  function calcOffset(idx) {
    const vp    = track.parentElement;
    const vpW   = vp.offsetWidth;
    // Mirror the CSS min() values exactly so JS and CSS agree
    const sideW  = Math.min(312, vpW * 0.217);   /* inactive: min(312px, 21.7vw) */
    const activeW = Math.min(899, vpW * 0.624);  /* active:   min(899px, 62.4vw) */
    const left   = idx * (sideW + GAP);          /* all cards before idx are side-width */
    return (vpW / 2) - (left + activeW / 2);
  }

  function applyOffset(idx, animate) {
    // 1. Update active class first — size changes instantly (no flex-basis transition)
    const cards = track.querySelectorAll('.peek-card');
    cards.forEach((c, i) => c.classList.toggle('active', i === idx));
    void track.offsetHeight; // force reflow so new widths are applied

    // 2. Animate (or snap) track position
    track.style.transition = animate
      ? 'transform 0.6s cubic-bezier(0.4,0,0.2,1)'
      : 'none';
    if (!animate) void track.offsetHeight;
    track.style.transform = `translateX(${calcOffset(idx)}px)`;
  }

  function goTo(idx) {
    if (isAnimating) return;
    isAnimating = true;
    currentIdx  = idx;
    applyOffset(idx, true);

    setTimeout(() => {
      // Silent jump from clones back to real cards
      if (currentIdx === 0) {
        currentIdx = N;
        applyOffset(N, false);
      } else if (currentIdx === N + 1) {
        currentIdx = 1;
        applyOffset(1, false);
      }
      isAnimating = false;
    }, 620);
  }

  prevBtn.addEventListener('click', () => goTo(currentIdx - 1));
  nextBtn.addEventListener('click', () => goTo(currentIdx + 1));

  requestAnimationFrame(() => applyOffset(1, false));
  window.addEventListener('resize', () => applyOffset(currentIdx, false));
})();

/* ─── ACCORDION ─────────────────────────────────────────────────── */
(function initAccordion() {
  const container = $('#accordion');

  // Chevron SVG — rotates when open
  const chevronDown = `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 5.5L8 10.5L13 5.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;

  SPEC_DATA.forEach((spec, i) => {
    const item = document.createElement('div');
    item.className = 'acc-item';

    const header = document.createElement('div');
    header.className = 'acc-header';
    header.setAttribute('role', 'button');
    header.setAttribute('tabindex', '0');
    header.setAttribute('aria-expanded', 'false');

    const title = document.createElement('span');
    title.className = 'acc-title';
    title.textContent = spec.title;

    const icon = document.createElement('span');
    icon.className = 'acc-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.innerHTML = chevronDown;

    header.appendChild(title);
    header.appendChild(icon);

    const body = document.createElement('div');
    body.className = 'acc-body';
    body.setAttribute('role', 'region');

    const content = document.createElement('div');
    content.className = 'acc-content';

    if (spec.body) {
      const p = document.createElement('p');
      p.textContent = spec.body;
      content.appendChild(p);
    } else if (spec.columns) {
      const colsEl = document.createElement('div');
      colsEl.className = 'acc-cols';

      spec.columns.forEach(col => {
        const colEl = document.createElement('div');
        colEl.className = 'acc-col';

        col.forEach(section => {
          const sec = document.createElement('div');
          sec.className = 'acc-section';

          const hEl = document.createElement('div');
          hEl.className = 'acc-sec-heading';
          hEl.textContent = section.heading;
          sec.appendChild(hEl);

          if (section.value) {
            const vEl = document.createElement('div');
            vEl.className = 'acc-sec-value';
            vEl.textContent = section.value;
            sec.appendChild(vEl);
          }

          if (section.items && section.items.length) {
            const ul = document.createElement('ul');
            ul.className = 'acc-sec-items';
            section.items.forEach(item => {
              const li = document.createElement('li');
              li.textContent = item;
              ul.appendChild(li);
            });
            sec.appendChild(ul);
          }

          colEl.appendChild(sec);
        });

        colsEl.appendChild(colEl);
      });

      content.appendChild(colsEl);
    }

    body.appendChild(content);
    item.appendChild(header);
    item.appendChild(body);
    container.appendChild(item);

    function toggleItem() {
      const isOpen = item.classList.contains('open');

      $$('.acc-item.open', container).forEach(o => {
        o.classList.remove('open');
        o.querySelector('.acc-body').classList.remove('open');
        o.querySelector('.acc-header').setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        item.classList.add('open');
        body.classList.add('open');
        header.setAttribute('aria-expanded', 'true');
      }
    }

    header.addEventListener('click', toggleItem);
    header.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleItem(); }
    });
  });

  // Open first item by default
  const first = container.querySelector('.acc-item');
  if (first) {
    first.classList.add('open');
    first.querySelector('.acc-body').classList.add('open');
    first.querySelector('.acc-header').setAttribute('aria-expanded', 'true');
  }
})();

/* ─── ENQUIRE FORM ──────────────────────────────────────────────── */
(function initForm() {
  const form = $('#enquireForm');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();

    const data = Object.fromEntries(new FormData(form).entries());
    const missing = ['name', 'phone', 'email'].filter(k => !data[k]?.trim());

    if (missing.length) {
      alert(`Please fill in: ${missing.join(', ')}`);
      return;
    }

    const btn = form.querySelector('.form-submit');
    btn.textContent = 'Sending…';
    btn.disabled    = true;

    // Simulate async submit
    setTimeout(() => {
      btn.textContent = 'Thank you! We will contact you soon.';
      form.reset();
      setTimeout(() => {
        btn.textContent = 'Enquire Now';
        btn.disabled    = false;
      }, 4000);
    }, 1200);
  });
})();

/* ─── INTERSECTION OBSERVER (scroll reveals) ────────────────────── */
(function initReveal() {
  const targets = [
    '.about-text-block',
    '.masterplan-header',
    '.masterplan-body',
    '.amenities-wrap',
    '.peek-header',
    '.specs-wrap',
    '.footer-inner',
  ];

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  targets.forEach(sel => {
    const el = document.querySelector(sel);
    if (el) { el.classList.add('reveal'); observer.observe(el); }
  });
})();

/* ─── SMOOTH SCROLL for anchor links ────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ─── ENQUIRE FIXED VISIBILITY ──────────────────────────────────── */
(function initEnquireFixed() {
  const btn  = $('.enquire-fixed');
  const hero = $('#home');
  if (!btn || !hero) return;
  const observer = new IntersectionObserver(
    ([entry]) => btn.classList.toggle('hero-visible', entry.isIntersecting),
    { threshold: 0.1 }
  );
  observer.observe(hero);
})();

document.querySelectorAll('.about-img-placeholder, .specs-img-placeholder').forEach(el => {
  const img = el.previousElementSibling;
  if (!img) return;
  if (img.complete && img.naturalWidth > 0) { el.style.display = 'none'; return; }
  img.addEventListener('load', () => { el.style.display = 'none'; });
});
