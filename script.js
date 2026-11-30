/* ==========================================================================
   WEDDING_CONFIG — the single source of truth.
   Every name, date, countdown, media path, event and line of copy on the page
   is read from here. Edit this object; you should never need to touch HTML.
   ========================================================================== */
const WEDDING_CONFIG = {
  couple: {
    groom: { first: 'Parth', full: 'Parth Sanjay Shah' },
    bride: { first: 'Tanvi', full: 'Tanvi Ajay Mehta' },
    display: 'Parth & Tanvi',
    monogram: { a: 'P', b: 'T' },
  },

  dates: {
    display: 'February 26 – 28, 2027',
    days: '26 – 28',
    monthYear: 'February 2027',
    countdownTarget: '2027-02-26T00:00:00+05:30', // IST
    countdownCaption: 'Until we celebrate in Khandala',
    countdownDoneText: 'The celebrations have begun',
  },

  venue: {
    name: 'Athiva Resort',
    full: 'Athiva Resort, Khandala',
    region: 'Khandala · Maharashtra',
    mapsUrl: 'https://maps.app.goo.gl/QybB6wZ89jgZTcuv6',
    mapsLabel: 'Open in Google Maps',
    blurb: 'Perched above the Sahyadri valleys, where mornings arrive wrapped in mist and evenings melt into gold.',
    travel: [
      { from: 'Mumbai', distance: '~85 km', duration: '~2 hrs', route: 'Mumbai–Pune Expressway, Khandala exit' },
      { from: 'Pune', distance: '~65 km', duration: '~1.5 hrs', route: 'Mumbai–Pune Expressway, Khandala exit' },
    ],
    weather: 'February in Khandala means sunny days near 30°C and cool evenings around 15°C, so bring a light shawl.',
  },

  family: {
    invocation: '|| Shri Ganeshaya Namah ||',
    greeting: 'With hearts full of gratitude and the blessings of our elders, the Shah and Mehta families warmly welcome you to the misty hills of Khandala.',
    groomParents: { label: "Groom's Parents", names: ['Shri Sanjay Amulakhbhai Shah', 'Smt. Khushboo Sanjay Shah'] },
    brideParents: { label: "Bride's Parents", names: ['Shri Ajay Prataprai Mehta', 'Late Smt. Avani Ajay Mehta'] },
    closing: 'request the honour of your presence at the wedding of their beloved children',
  },

  /* Optimised media (generated from /images and /video by tools/optimize-media.ps1) */
  media: {
    gateVideo: 'assets/opening-gate.mp4',   // from video/opening.mp4 (keeps its soundtrack)
    gateVideoVolume: 0.85,
    gatePoster: 'assets/gate-poster.webp',  // first frame: the closed gate & ribbon
    heroImage: 'assets/hero-resort.webp',   // last frame: Athiva at dusk
    resortLoop: 'assets/resort-loop.mp4',   // silent aerial loop for the destination
    bgMusic: 'assets/music.mp3',            // optional — add this file to enable music
    musicVolume: 0.55,
    ganpati: 'assets/ganpati.webp',
    terrace: 'assets/terrace.webp',
    terraceMist: 'assets/terrace-mist.webp',
    dayOne: 'assets/day-one.webp',
    doorLeft: 'assets/door-left.webp',
    doorRight: 'assets/door-right.webp',
    weddingMandap: 'assets/wedding-mandap.webp',
    desktopBackdrop: 'assets/backdrop-desktop.webp',
  },

  copy: {
    gateKicker: 'The wedding of',
    gatePrompt: 'Tap to untie the ribbon',
    heroKicker: 'Together with their families',
    heroLine: 'invite you to celebrate their wedding in the misty hills of Khandala',
    heroAlt: 'Aerial view of Athiva Resort, Khandala at dusk',
    scrollCue: 'Begin',
    dateScript: 'Save the Date',
    dateKicker: 'A view worth the wait',
    dateLede: "Khandala is famous for its mist. Wipe the glass to see when we'll meet.",
    dateJoin: 'Join us',
    terraceAlt: 'Watercolour view from a terrace at Athiva Resort over the Sahyadri hills',
    mistHint: 'Wipe the glass',
    mistFallback: 'Or tap to clear the mist',
    celebrationsKicker: 'The Celebrations',
    celebrationsTitle: 'Three days in the hills',
    celebrationsLede: 'Scroll slowly. Every moment has its own page.',
    bridgeLine: '…and then, the morning of the wedding.',
    doorsHint: 'Scroll to open the doors',
    wardrobeKicker: 'Wardrobe Notes',
    wardrobeTitle: 'Dress the part',
    wardrobeLede: 'A little inspiration from the couple themselves.',
    venueKicker: 'The Destination',
  },

  days: {
    day1: { label: 'Day One', script: 'Sunshine to Starlight', date: 'Friday · 26 February 2027', events: 'Haldi Carnival · Starry Nights Sangeet' },
    day2: { label: 'Day Two', script: 'The Wedding Day', date: 'Saturday · 27 February 2027', events: 'Baraat · Varmala · Pheras' },
    day3: { label: 'Day Three', script: 'Fond Farewells', date: 'Sunday · 28 February 2027', text: 'A slow breakfast with the hills for company, warm goodbyes, and checkout by 11 AM.' },
  },

  /* The five events. Times & places are placeholders — please confirm.
     theme / themeIcon: shown as a badge on the event. Leave theme '' to hide it. */
  events: [
    {
      id: 'haldi', layout: 'souk', image: 'assets/haldi.webp',
      imageAlt: 'Watercolour of Parth and Tanvi applying haldi to each other under marigold garlands',
      theme: 'Royal Souk Bazaar', themeIcon: 'lantern',
      day: 'Day One · Afternoon', time: '12:30 PM', place: 'Garden Lawn',
      title: 'Haldi Carnival',
      description: 'Our garden lawn becomes a royal souk: striped canopies, brass lanterns, spice-bright colours and marigolds by the basketful. Wander the bazaar, then get gloriously yellow.',
      stalls: ['Striped canopies', 'Brass lanterns', 'Marigold showers', 'Spice-bright colours'],
      vibe: 'Bazaar brights · saffron, marigold & teal', swatches: ['#E8A33D', '#F3C443', '#1F6F78', '#FAF3E0'],
    },
    {
      id: 'sangeet', tone: 'dark', image: 'assets/sangeet.webp',
      imageAlt: 'Watercolour of Parth and Tanvi under a moonlit palace arch at night',
      theme: 'Starry Nights', themeIcon: 'star',
      chip: 'Day One · Night', time: '7:30 PM', place: 'Heritage Courtyard',
      title: 'The Sangeet',
      description: 'A Bollywood night and a Garba night under a sky full of stars. Bring your best filmi moves and your dandiyas.',
      vibe: 'Starry nights · midnight blues & silver', swatches: ['#1B2A5C', '#2E3F7F', '#C9CCD5', '#D4B26A'],
    },
    {
      id: 'baraat', tone: 'light', image: 'assets/baraat.webp',
      imageAlt: 'Watercolour of Parth arriving in a garlanded vintage car with dhol players and dancing guests',
      lift: '12%', // the car sits low in this painting; lift it clear of the text
      chip: 'Day Two · Afternoon', time: '3:30 PM', place: 'Resort Driveway',
      title: 'The Baraat',
      description: 'Dhol beats, flying petals and a groom arriving in a flower-decked vintage car. Dance him all the way to the mandap.',
      vibe: 'Festive pastels · safas for the Baraat', swatches: ['#F7EFE6', '#D8A7AD', '#C8A986', '#A7B8A1'],
    },
    {
      id: 'varmala', tone: 'light', image: 'assets/varmala.webp',
      imageAlt: 'Watercolour of Parth and Tanvi exchanging garlands in a floral mandap with hills behind',
      chip: 'Day Two · Sunset', time: '5:30 PM', place: 'Hillside Lawn',
      title: 'The Varmala',
      description: 'As the sun slips behind the Sahyadris, two garlands and one very happy promise.',
      action: { label: 'Shower flowers', again: 'Shower more flowers' }, // petal-shower button
      vibe: 'Traditional · rose & twilight tones', swatches: ['#5B1F2E', '#D9A7AE', '#E8C9A1', '#F5EAE6'],
    },
    {
      id: 'wedding', layout: 'mandap', image: 'assets/wedding-mandap.webp',
      theme: '', themeIcon: 'star', // theme still to be decided — add it here and the badge appears
      chip: 'Day Two · Night', time: '7:30 PM', place: 'Hillside Mandap',
      title: 'The Wedding', script: 'Vivah',
      description: 'Sacred vows and pheras, surrounded by the love of our families and the blessings of our elders.',
      vibe: 'Classic ethnic · ivory, gold & wine', swatches: ['#8E1F2F', '#E8C9A1', '#F5EAE6', '#C5A880'],
    },
  ],

  sangeetNight: {
    kicker: 'The Sangeet · Day One',
    script: 'Starry Nights',
    line: 'Two celebrations, one sky full of stars',
    acts: [
      { icon: 'reel', title: 'Bollywood Night', text: 'Filmi hits & a live DJ' },
      { icon: 'dandiya', title: 'Garba Night', text: 'Dandiya & garba under the stars' },
    ],
    extra: 'Signature mocktails till late night',
    dress: 'Dress code · midnight blues, silver & a little sparkle',
    tapHint: 'Tap the sky to make a wish',
  },

  wardrobe: [
    {
      id: 'haldi', tab: 'Haldi', image: 'assets/look-haldi.webp', alt: 'Parth and Tanvi in ivory and yellow haldi outfits',
      title: 'Haldi Carnival · Royal Souk Bazaar', tint: 'rgba(243, 190, 90, .45)',
      note: 'Bazaar brights: saffron, marigold, teal and ivory, with a little mirror-work or zari. Expect haldi, so nothing too precious.',
      swatches: ['#E8A33D', '#F3C443', '#1F6F78', '#FAF3E0'],
    },
    {
      id: 'sangeet', tab: 'Sangeet', image: 'assets/look-sangeet.webp', alt: 'Parth and Tanvi dancing in midnight-blue sangeet outfits',
      title: 'Sangeet · Starry Nights', tint: 'rgba(90, 110, 180, .30)',
      note: 'Midnight blues, silver and a little sparkle. Something twirl-worthy for garba, and shoes you can dance Bollywood in.',
      swatches: ['#1B2A5C', '#2E3F7F', '#C9CCD5', '#D4B26A'],
    },
    {
      id: 'wedding', tab: 'Wedding Day', image: 'assets/look-wedding.webp', alt: 'Parth and Tanvi in wedding attire exchanging garlands',
      title: 'Baraat, Varmala & Wedding', tint: 'rgba(214, 110, 130, .26)',
      note: 'Traditional festive wear in rich silks: safas for the Baraat, rose and wine for the Varmala, and your finest for the wedding.',
      swatches: ['#8E1F2F', '#D99AA2', '#E8C9A1', '#F5EAE6'],
    },
  ],

  /* "Match the Moments" — a memory game made from the couple's illustrations.
     Each card is a moment; finding its pair reveals its caption. */
  memory: {
    kicker: 'Before you go',
    title: 'Match the moments',
    lede: 'Flip two cards at a time and find every pair from our three days in Khandala.',
    cards: [
      { id: 'gate', image: 'assets/gate-poster.webp', caption: 'The gates of Athiva', pos: '50% 62%' },
      { id: 'resort', image: 'assets/hero-resort.webp', caption: 'Dusk over Khandala', pos: '50% 60%' },
      { id: 'haldi', image: 'assets/haldi.webp', caption: 'Haldi Carnival · Royal Souk Bazaar', pos: '50% 30%' },
      { id: 'sangeet', image: 'assets/sangeet.webp', caption: 'The Sangeet · Starry Nights', pos: '50% 32%' },
      { id: 'baraat', image: 'assets/baraat.webp', caption: 'The Baraat arrives in style', pos: '50% 45%' },
      { id: 'varmala', image: 'assets/varmala.webp', caption: 'The Varmala at sunset', pos: '50% 32%' },
      { id: 'terrace', image: 'assets/terrace.webp', caption: 'Chai on the terrace', pos: '50% 55%' },
      { id: 'couple', image: 'assets/look-wedding.webp', caption: 'Parth & Tanvi', pos: '50% 40%', contain: true },
    ],
    winTitle: 'Every moment, matched!',
    winText: 'Now come and make the real ones with us in Khandala.',
    again: 'Play again',
  },

  /* Desktop side panels (wide screens only) */
  desktop: {
    nav: [
      { target: 'hero', label: 'Welcome' },
      { target: 'blessing', label: 'Blessings' },
      { target: 'date', label: 'Save the Date' },
      { target: 'celebrations', label: 'Celebrations' },
      { target: 'wardrobe', label: 'Dress Code' },
      { target: 'venue', label: 'Destination' },
      { target: 'memory', label: 'Match the Moments' },
    ],
    musicLabel: 'Our song',
    dateTeaser: 'Hidden in the mist. Wipe the glass to reveal it.',
    dateTeaserLink: 'Reveal the date',
  },

  footer: {
    with: 'With love,',
    meta: 'February 2027 · Khandala',
    line: 'Until we meet in the hills.',
  },
};

/* ==========================================================================
   App
   ========================================================================== */
(function () {
  'use strict';

  const C = WEDDING_CONFIG;
  const doc = document;
  const root = doc.documentElement;
  const body = doc.body;
  const TAU = Math.PI * 2;

  /* ---------- Helpers ---------- */
  const $ = (s, r) => (r || doc).querySelector(s);
  const $$ = (s, r) => Array.from((r || doc).querySelectorAll(s));
  const later = (fn, ms) => window.setTimeout(fn, ms);
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const rand = (a, b) => a + Math.random() * (b - a);
  const pad = (n) => String(n).padStart(2, '0');
  const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const getPath = (path, obj) => path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), obj || C);
  const vibrate = (p) => { try { if (navigator.vibrate) navigator.vibrate(p); } catch (_) { /* unsupported */ } };
  const el = (tag, cls, text) => {
    const n = doc.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };
  const swatchRow = (colors) => {
    const s = el('span', 'swatches');
    s.setAttribute('aria-hidden', 'true');
    (colors || []).forEach((c) => { const d = el('span'); d.style.background = c; s.appendChild(d); });
    return s;
  };

  /* Line icons (trusted constants) */
  const icon = (inner, vb) => `<svg viewBox="${vb || '0 0 24 24'}" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
  const ICONS = {
    star: icon('<path d="M12 3l1.9 6.1L20 12l-6.1 1.9L12 21l-1.9-7.1L4 12l6.1-2.9z"/>'),
    lantern: icon('<path d="M12 2v2"/><path d="M9 4h6l1.2 2.4H7.8z"/><path d="M7.8 6.4C6.4 9.6 6.4 14.4 8 18h8c1.6-3.6 1.6-8.4.2-11.6"/><path d="M10 9.5c-.4 2.4-.4 4.6.2 6.5M14 9.5c.4 2.4.4 4.6-.2 6.5" opacity=".6"/><path d="M8 18l1.4 2.4h5.2L16 18"/>'),
    reel: icon('<circle cx="16" cy="16" r="12"/><circle cx="16" cy="16" r="2"/><circle cx="16" cy="9" r="2.6"/><circle cx="16" cy="23" r="2.6"/><circle cx="9" cy="16" r="2.6"/><circle cx="23" cy="16" r="2.6"/><path d="M27 25l3 3"/>', '0 0 32 32'),
    dandiya: icon('<path d="M8 27L23 6"/><path d="M24 27L9 6"/><path d="M19.6 10.6l2 1.4M12.4 10.6l-2 1.4M11.4 22.6l2 1.4M20.6 22.6l-2 1.4"/><circle cx="23" cy="6" r="1.7"/><circle cx="9" cy="6" r="1.7"/><path d="M8 27l-2.4 2.6M24 27l2.4 2.6"/>', '0 0 32 32'),
    flower: icon('<circle cx="12" cy="12" r="2.2"/>' + [0, 72, 144, 216, 288].map((a) => `<ellipse cx="12" cy="6.6" rx="2.6" ry="3.8" transform="rotate(${a} 12 12)"/>`).join('')),
    mocktail: icon('<path d="M5 6h14l-7 8z"/><path d="M12 14v6M8.5 20h7"/><path d="M15 3l-2 5"/><circle cx="17.5" cy="6" r="1.8"/>'),
  };

  /* A souk lantern in brass & coloured glass */
  const soukLantern = (glass) => `<svg viewBox="0 0 20 36" aria-hidden="true">
    <path d="M10 0v4" stroke="#7A5422" stroke-width="1"/>
    <path d="M6 4h8l1.6 3H4.4z" fill="#8E6328"/>
    <path class="souk__glow" d="M4.6 7C3 12 3 19.5 5.2 25h9.6C17 19.5 17 12 15.4 7z" fill="${glass}" fill-opacity=".85"/>
    <path d="M4.6 7C3 12 3 19.5 5.2 25h9.6C17 19.5 17 12 15.4 7z" fill="none" stroke="#7A5422" stroke-width=".9"/>
    <path d="M7.3 9c-.8 4-.8 10 .3 14M12.7 9c.8 4 .8 10-.3 14M10 8v16" stroke="#FFF3D6" stroke-opacity=".55" stroke-width=".7" fill="none"/>
    <path d="M6 25h8l-1.6 3H7.6z" fill="#8E6328"/>
    <path d="M10 28v5" stroke="#7A5422" stroke-width="1"/>
    <circle cx="10" cy="34.4" r="1.2" fill="#8E6328"/></svg>`;

  const motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  let reduced = !!(motionQuery && motionQuery.matches);
  if (motionQuery) {
    const onChange = (e) => { reduced = e.matches; };
    if (motionQuery.addEventListener) motionQuery.addEventListener('change', onChange);
    else if (motionQuery.addListener) motionQuery.addListener(onChange);
  }

  /* ======================================================================
     1. Content binding
     ====================================================================== */
  function bindContent() {
    $$('[data-bind]').forEach((n) => {
      const v = getPath(n.dataset.bind);
      if (typeof v === 'string' || typeof v === 'number') n.textContent = v;
    });
    $$('[data-src-bind]').forEach((n) => {
      const v = getPath(n.dataset.srcBind);
      if (typeof v === 'string' && v) n.setAttribute('src', v);
    });
    $$('[data-alt-bind]').forEach((n) => {
      const v = getPath(n.dataset.altBind);
      if (typeof v === 'string') n.setAttribute('alt', v);
    });
    $$('[data-day]').forEach((wrap) => {
      const day = C.days[wrap.dataset.day];
      if (!day) return;
      $$('[data-day-field]', wrap).forEach((n) => {
        const v = day[n.dataset.dayField];
        if (typeof v === 'string') n.textContent = v;
      });
    });

    doc.title = `${C.couple.display} · ${C.dates.monthYear} · ${C.venue.full}`;
    const meta = $('meta[name="description"]');
    if (meta) meta.setAttribute('content', `You are warmly invited to celebrate the wedding of ${C.couple.display} at ${C.venue.full}, ${C.dates.display}.`);

    renderParents('#groom-parents', C.family.groomParents);
    renderParents('#bride-parents', C.family.brideParents);

    const maps = $('#maps-link');
    if (maps && C.venue.mapsUrl) maps.href = C.venue.mapsUrl;

    const acts = $('#night-acts');
    if (acts) (C.sangeetNight.acts || []).forEach((a) => {
      const card = el('div', 'night__act');
      const icon = el('span');
      icon.innerHTML = ICONS[a.icon] || ICONS.star;
      card.append(icon, el('p', 'night__act-title', a.title), el('p', 'night__act-text', a.text));
      acts.appendChild(card);
    });
    const extra = $('#night-extra');
    if (extra && C.sangeetNight.extra) {
      const icon = el('span');
      icon.innerHTML = ICONS.mocktail;
      extra.append(icon, doc.createTextNode(C.sangeetNight.extra));
    }

    renderTravel();
  }

  function renderParents(sel, data) {
    const n = $(sel);
    if (!n || !data) return;
    n.textContent = '';
    (data.names || []).forEach((name, i) => {
      if (i) n.appendChild(doc.createElement('br'));
      n.appendChild(doc.createTextNode(name));
    });
  }

  function renderTravel() {
    const list = $('#travel-list');
    if (!list) return;
    const car = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 15.5V12l1.8-4.6A2 2 0 0 1 7.7 6h8.6a2 2 0 0 1 1.9 1.4L20 12v3.5"/><path d="M3 15.5h18V18H3z"/><path d="M4.5 12h15"/><circle cx="7.5" cy="18.5" r="1.4"/><circle cx="16.5" cy="18.5" r="1.4"/></svg>';
    (C.venue.travel || []).forEach((t) => {
      const li = el('li', 'travel__item');
      const icon = el('span', 'travel__icon');
      icon.innerHTML = car;
      const text = el('div');
      text.append(el('p', 'travel__from', `From ${t.from}`), el('p', 'travel__eta', `${t.distance} · ${t.duration}`), el('p', 'travel__route', t.route));
      li.append(icon, text);
      list.appendChild(li);
    });
  }

  /* Desktop backdrop: only fetched when the screen is wide enough to show it */
  function initBackdrop() {
    const bd = $('#backdrop');
    if (!bd || !C.media.desktopBackdrop || !window.matchMedia) return;
    const mq = window.matchMedia('(min-width: 700px)');
    const apply = () => { if (mq.matches && !bd.dataset.loaded) { bd.style.backgroundImage = `url("${C.media.desktopBackdrop}")`; bd.dataset.loaded = '1'; } };
    apply();
    if (mq.addEventListener) mq.addEventListener('change', apply); else if (mq.addListener) mq.addListener(apply);
  }

  /* ======================================================================
     2. Background music — unlocked silently in the tap, faded in after the film
     ====================================================================== */
  const Music = (function () {
    const audio = $('#bg-music');
    const btn = $('#audio-toggle');
    const target = clamp(Number(C.media.musicVolume) || 0.55, 0, 1);
    let available = !!(C.media.bgMusic && audio);
    let playing = false, muted = false, wantFade = false, resumeOnShow = false;
    let actx = null, gainNode = null, volRaf = 0, token = 0;

    const listeners = [];
    let loopFading = false;

    if (available) {
      audio.addEventListener('error', () => { available = false; playing = false; if (btn) btn.hidden = true; sync(); });
      audio.src = C.media.bgMusic; // preload="none": nothing is fetched until the guest taps
      /* Gentle crossfade at the loop point so a short track never "jumps" back */
      audio.addEventListener('timeupdate', () => {
        const d = audio.duration;
        if (!d || !isFinite(d) || !playing || muted) return;
        const t = audio.currentTime;
        if (!loopFading && t > d - 1.8) { loopFading = true; fadeTo(0, 1500); }
        else if (loopFading && t < 1.2) { loopFading = false; fadeTo(target, 1600); }
      });
    }

    function sync() {
      const on = playing && !muted && available;
      if (btn) {
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        btn.setAttribute('aria-label', on ? 'Mute music' : 'Play music');
        btn.classList.toggle('is-playing', on);
      }
      listeners.forEach((fn) => fn({ available, on, started: playing || muted }));
    }

    function setupGraph() {
      if (actx || !/^https?:$/.test(location.protocol)) return; // file:// would silence the graph
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      try {
        actx = new AC();
        const src = actx.createMediaElementSource(audio);
        gainNode = actx.createGain();
        gainNode.gain.value = 0;
        src.connect(gainNode);
        gainNode.connect(actx.destination);
      } catch (_) { actx = null; gainNode = null; }
    }

    const resumeCtx = () => { if (actx && actx.state === 'suspended') actx.resume().catch(() => {}); };

    function fadeTo(value, ms, done) {
      if (gainNode && actx) {
        const now = actx.currentTime, g = gainNode.gain;
        g.cancelScheduledValues(now);
        g.setValueAtTime(g.value, now);
        g.linearRampToValueAtTime(value, now + ms / 1000);
        if (done) later(done, ms + 40);
        return;
      }
      cancelAnimationFrame(volRaf);
      const from = audio.volume, t0 = performance.now();
      const step = (t) => {
        const k = clamp((t - t0) / ms, 0, 1);
        try { audio.volume = from + (value - from) * k; } catch (_) { /* iOS: read-only */ }
        if (k < 1) volRaf = requestAnimationFrame(step); else if (done) done();
      };
      volRaf = requestAnimationFrame(step);
    }

    /* Inside the tap: start playback at zero volume so later fades are allowed */
    function unlock() {
      if (!available) return;
      setupGraph();
      resumeCtx();
      if (!gainNode) { try { audio.volume = 0; } catch (_) { /* iOS */ } }
      const p = audio.play();
      const ok = () => { playing = true; sync(); if (wantFade) fadeIn(); };
      const fail = (err) => {
        playing = false;
        // Missing/unplayable file: hide the control rather than show a dead button
        if (audio.error || (err && err.name === 'NotSupportedError')) { available = false; if (btn) btn.hidden = true; }
        sync();
      };
      if (p && typeof p.then === 'function') p.then(ok).catch(fail);
      else ok();
    }

    function fadeIn(ms) {
      wantFade = true;
      if (!available || !playing || muted) return;
      resumeCtx();
      fadeTo(target, ms || 2600);
    }

    function toggle() {
      if (!available) return;
      const t = ++token;
      if (playing && !muted) {
        muted = true; sync();
        fadeTo(0, 600, () => { if (t === token && muted) audio.pause(); });
      } else {
        muted = false; loopFading = false; resumeCtx();
        const p = audio.play();
        const ok = () => { playing = true; sync(); fadeTo(target, 900); };
        if (p && p.then) p.then(ok).catch(() => { playing = false; sync(); }); else ok();
      }
    }

    function reveal() {
      if (!btn || !available) return;
      btn.hidden = false;
      sync();
      requestAnimationFrame(() => requestAnimationFrame(() => btn.classList.add('is-visible')));
    }

    if (btn) btn.addEventListener('click', toggle);
    doc.addEventListener('visibilitychange', () => {
      if (!available || !playing) return;
      if (doc.hidden) { resumeOnShow = !muted && !audio.paused; if (resumeOnShow) audio.pause(); }
      else if (resumeOnShow) {
        resumeOnShow = false; resumeCtx();
        const p = audio.play();
        if (p && p.catch) p.catch(() => { muted = true; sync(); });
      }
    });

    const subscribe = (fn) => { listeners.push(fn); fn({ available, on: playing && !muted && available, started: playing || muted }); };

    return { unlock, fadeIn, reveal, toggle, subscribe };
  })();

  /* ======================================================================
     3. Rose petals — one lightweight canvas (ambient drift + bursts)
     ====================================================================== */
  const Petals = (function () {
    const cvs = $('#petals');
    const noop = { burst() {}, setAmbient() {}, shower() {} };
    if (!cvs || !cvs.getContext) return noop;
    const ctx = cvs.getContext('2d');
    if (!ctx) return noop;

    const ROSE = [['#FBE7E4', '#D99CA0'], ['#F8EAE0', '#E0AFA4'], ['#F4E6CF', '#C9A57A'], ['#F6DCDD', '#B87482'], ['#FFF3EE', '#E7BDB8']];
    const SHOWER = [['#FFD9DF', '#D6445F'], ['#FFE6E9', '#E2667F'], ['#FFE3A3', '#F2A93B'], ['#FFD08A', '#E9822E'], ['#FFF6EE', '#E9B7BE']];
    const toSprite = ([a, b]) => {
      const c = doc.createElement('canvas');
      c.width = 40; c.height = 56;
      const g = c.getContext('2d');
      const grd = g.createRadialGradient(16, 16, 2, 20, 30, 32);
      grd.addColorStop(0, a); grd.addColorStop(1, b);
      g.fillStyle = grd;
      g.beginPath();
      g.moveTo(20, 4);
      g.bezierCurveTo(30, -2, 40, 16, 34, 32);
      g.bezierCurveTo(30, 44, 24, 50, 20, 54);
      g.bezierCurveTo(16, 50, 10, 44, 6, 32);
      g.bezierCurveTo(0, 16, 10, -2, 20, 4);
      g.fill();
      return c;
    };
    const sprites = ROSE.map(toSprite);
    const showerSprites = SHOWER.map(toSprite); // deeper rose & marigold for the Varmala shower

    let W = 0, H = 0, raf = 0, last = 0, ambientOn = false, seeded = false;
    const ambient = [], bursts = [];

    function resize() {
      const r = cvs.getBoundingClientRect();
      W = r.width; H = r.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cvs.width = Math.max(1, Math.round(W * dpr));
      cvs.height = Math.max(1, Math.round(H * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    const make = (o) => Object.assign({
      x: rand(0, W), y: rand(-60, -20), vx: rand(-6, 6), vy: rand(16, 32), size: rand(9, 15),
      rot: rand(0, TAU), vr: rand(-0.8, 0.8), tumble: rand(0, TAU), vt: rand(1.2, 2.6),
      sway: rand(10, 24), swayF: rand(0.35, 0.8), phase: rand(0, TAU), alpha: rand(0.25, 0.45),
      gravity: 0, drag: 0, maxVy: 0, t: 0, life: Infinity, delay: 0,
      sprite: sprites[(Math.random() * sprites.length) | 0],
    }, o);

    function advance(p, dt) {
      p.phase += p.swayF * dt * TAU;
      if (p.drag) { const k = Math.exp(-p.drag * dt); p.vx *= k; p.vy *= k; }
      if (p.gravity) { p.vy += p.gravity * dt; if (p.maxVy && p.vy > p.maxVy) p.vy = p.maxVy; }
      p.x += (p.vx + Math.cos(p.phase) * p.sway) * dt;
      p.y += p.vy * dt;
      p.rot += p.vr * dt;
      p.tumble += p.vt * dt;
    }
    function draw(p, a) {
      const s = p.size;
      ctx.save();
      ctx.globalAlpha = a;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.scale(1, Math.max(0.2, Math.abs(Math.cos(p.tumble))));
      ctx.drawImage(p.sprite, -s * 0.36, -s * 0.5, s * 0.72, s);
      ctx.restore();
    }
    function frame(now) {
      raf = 0;
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
      last = now;
      ctx.clearRect(0, 0, W, H);
      for (let i = ambient.length - 1; i >= 0; i--) {
        const p = ambient[i];
        advance(p, dt);
        if (p.y > H + 30 || p.x < -40 || p.x > W + 40) {
          if (ambientOn) Object.assign(p, make({})); else ambient.splice(i, 1);
          continue;
        }
        draw(p, p.alpha);
      }
      for (let i = bursts.length - 1; i >= 0; i--) {
        const p = bursts[i];
        if (p.delay > 0) { p.delay -= dt; continue; }
        p.t += dt;
        advance(p, dt);
        const fade = Math.min(1, p.life - p.t);
        if (fade <= 0 || p.y > H + 40) { bursts.splice(i, 1); continue; }
        draw(p, p.alpha * fade);
      }
      if (ambient.length || bursts.length) raf = requestAnimationFrame(frame); else last = 0;
    }
    const start = () => { if (!raf && !doc.hidden) { last = 0; raf = requestAnimationFrame(frame); } };

    function setAmbient(on) {
      ambientOn = !!on && !reduced;
      if (!ambientOn) return;
      const n = W > 420 ? 11 : 8;
      while (ambient.length < n) ambient.push(make(seeded ? {} : { y: rand(-H * 0.2, H) }));
      seeded = true;
      start();
    }
    function burst(vx, vy) {
      if (reduced) return;
      const r = cvs.getBoundingClientRect();
      const cx = vx - r.left, cy = vy - r.top;
      for (let i = 0; i < 42; i++) {
        const a = rand(-Math.PI * 0.95, -Math.PI * 0.05), sp = rand(160, 420);
        bursts.push(make({ x: cx, y: cy, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, gravity: rand(240, 320), drag: 1.5, maxVy: rand(70, 120), size: rand(10, 18), alpha: 0.95, life: rand(2.6, 3.8), vr: rand(-4, 4), vt: rand(3, 6), sway: rand(6, 16) }));
      }
      for (let i = 0; i < 24; i++) bursts.push(make({ x: rand(0, W), y: rand(-120, -20), vy: rand(80, 140), alpha: 0.85, size: rand(10, 17), life: rand(4.2, 6), delay: rand(0, 0.9) }));
      start();
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });
    doc.addEventListener('visibilitychange', () => {
      if (doc.hidden) { if (raf) cancelAnimationFrame(raf); raf = 0; } else if (ambient.length || bursts.length) start();
    });
    /* Flower shower: a generous fall of rose & marigold petals from the top */
    function shower(count) {
      if (reduced) return;
      const n = count || (W > 420 ? 90 : 70);
      for (let i = 0; i < n; i++) {
        bursts.push(make({
          x: rand(-10, W + 10), y: rand(-180, -12), vx: rand(-25, 25), vy: rand(95, 175),
          size: rand(11, 20), alpha: rand(0.85, 1), life: rand(4.6, 6.6), delay: rand(0, 1.5),
          vr: rand(-3, 3), vt: rand(2, 5), sway: rand(12, 30),
          sprite: showerSprites[(Math.random() * showerSprites.length) | 0],
        }));
      }
      start();
    }

    return { burst, setAmbient, shower };
  })();

  /* ======================================================================
     4. Page entry, reveals, ambient zones
     ====================================================================== */
  let entered = false;
  function enterPage() {
    if (entered) return;
    entered = true;
    root.classList.remove('is-gated');
    body.classList.add('is-entered');
    Music.reveal();
    initReveals();
    initAmbientZones();
  }

  function initReveals() {
    $$('section, footer, .day-page, .night, .coda, .bridge').forEach((sec) => {
      $$(':scope > .reveal, :scope > * > .reveal, :scope .section-head > .reveal', sec).forEach((n, i) => {
        if (!n.style.getPropertyValue('--rd')) n.style.setProperty('--rd', (Math.min(i, 6) * 0.09).toFixed(2) + 's');
      });
    });
    const items = $$('.reveal');
    if (!('IntersectionObserver' in window)) { items.forEach((n) => n.classList.add('is-visible')); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    items.forEach((n) => io.observe(n));
  }

  function initAmbientZones() {
    const zones = $$('[data-ambient]');
    if (!('IntersectionObserver' in window)) { Petals.setAmbient(true); return; }
    const visible = new Set();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) visible.add(en.target); else visible.delete(en.target); });
      Petals.setAmbient(visible.size > 0);
    });
    zones.forEach((z) => io.observe(z));
  }

  /* ======================================================================
     5. Entrance — untie the ribbon, play the real gate film
     ====================================================================== */
  function initGate() {
    const gate = $('#gate');
    const skip = $('#gate-skip');
    const video = $('#gate-video');
    if (!gate) { enterPage(); return; }

    let state = 'idle';
    let videoOk = !!(C.media.gateVideo && video);
    let capTimer = 0;

    if (videoOk) {
      video.addEventListener('error', () => { videoOk = false; }, { once: true });
      video.src = C.media.gateVideo;
      video.load();
    }

    function finish() {
      if (state === 'done') return;
      state = 'done';
      clearTimeout(capTimer);
      Music.fadeIn();
      enterPage();
      gate.classList.add('is-leaving');
      later(() => {
        gate.hidden = true;
        if (video) {
          try { video.pause(); } catch (_) { /* noop */ }
          video.removeAttribute('src');
          video.load();
        }
      }, 1200);
    }

    function fallbackOpen() {
      if (state === 'done') return;
      state = 'fallback';
      gate.classList.add('is-fallback');
      later(finish, reduced ? 50 : 1250);
    }

    function onTime() {
      // Begin the hand-off just before the end; the hero holds the identical final frame
      if (video.duration && video.currentTime >= video.duration - 0.55) { video.removeEventListener('timeupdate', onTime); finish(); }
    }

    function open() {
      if (state !== 'idle') return;
      state = 'opening';
      Music.unlock();
      vibrate(12);
      gate.classList.add('is-opening');
      later(() => { if (state !== 'done') skip.classList.add('is-visible'); }, 1500);

      if (!videoOk) { later(fallbackOpen, 350); return; }

      let settled = false;
      const fail = () => {
        if (settled) return;
        settled = true;
        try { video.pause(); } catch (_) { /* noop */ }
        fallbackOpen();
      };
      video.addEventListener('playing', () => {
        if (settled) return;
        settled = true;
        gate.classList.add('is-playing');
        const secs = isFinite(video.duration) && video.duration > 0 ? video.duration : 10;
        capTimer = later(finish, Math.min(secs * 1000 + 2500, 25000));
      }, { once: true });
      video.addEventListener('timeupdate', onTime);
      video.addEventListener('ended', finish, { once: true });
      video.addEventListener('error', fail, { once: true });
      later(fail, 6000); // very slow connection: don't keep guests waiting

      try { video.currentTime = 0; } catch (_) { /* not seekable yet */ }
      video.muted = false;
      try { video.volume = clamp(Number(C.media.gateVideoVolume) || 0.85, 0, 1); } catch (_) { /* iOS */ }
      const p = video.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          // Sound not allowed? Play silently rather than not at all.
          if (settled) return;
          video.muted = true;
          const p2 = video.play();
          if (p2 && p2.catch) p2.catch(fail);
        });
      }
    }

    gate.addEventListener('click', (e) => { if (!e.target.closest('#gate-skip')) open(); });
    skip.addEventListener('click', (e) => { e.stopPropagation(); finish(); });
  }

  /* ======================================================================
     6. Save the date — wipe away the Khandala mist
     ====================================================================== */
  function initMist(onReveal) {
    const wrap = $('#mist');
    const cvs = $('#mist-glass');
    const fallbackBtn = $('#mist-fallback');
    if (!wrap || !cvs || !cvs.getContext) { onReveal(); return; }
    let ctx = null;
    try { ctx = cvs.getContext('2d', { willReadFrequently: true }); } catch (_) { ctx = null; }
    if (!ctx) ctx = cvs.getContext('2d');
    if (!ctx) { onReveal(); return; }

    const THRESHOLD = 0.42;
    let w = 0, h = 0, dpr = 1, radius = 30, brush = null;
    let revealed = false, touched = false, drawing = false, last = null, lastCheck = 0;
    let mistImg = null;
    const drips = [];
    let dripRaf = 0;

    const img = new Image();
    img.decoding = 'async';
    img.onload = () => { mistImg = img; if (!touched && !revealed) paint(); };
    img.src = C.media.terraceMist;

    function makeBrush() {
      const size = Math.ceil(radius * 2 * dpr);
      const b = doc.createElement('canvas');
      b.width = b.height = size;
      const g = b.getContext('2d');
      const grd = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
      grd.addColorStop(0, 'rgba(0,0,0,1)');
      grd.addColorStop(0.55, 'rgba(0,0,0,.9)');
      grd.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = grd;
      g.fillRect(0, 0, size, size);
      brush = b;
    }

    function paint() {
      ctx.save();
      ctx.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, w, h);
      if (mistImg) ctx.drawImage(mistImg, 0, 0, w, h);
      else { const g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#E9E6E2'); g.addColorStop(1, '#F3EEE8'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h); }
      // milky haze
      const haze = ctx.createLinearGradient(0, 0, 0, h);
      haze.addColorStop(0, 'rgba(255,255,255,.28)'); haze.addColorStop(0.6, 'rgba(255,255,255,.12)'); haze.addColorStop(1, 'rgba(255,255,255,.34)');
      ctx.fillStyle = haze; ctx.fillRect(0, 0, w, h);
      // condensation: fine beads + a few larger drops
      const beads = Math.round((w * h) / 220);
      for (let i = 0; i < beads; i++) {
        const x = Math.random() * w, y = Math.random() * h, r = Math.random() < 0.94 ? rand(0.4, 1.3) : rand(1.8, 3.6);
        ctx.fillStyle = `rgba(255,255,255,${rand(0.25, 0.6).toFixed(2)})`;
        ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
        if (r > 1.6) {
          ctx.fillStyle = 'rgba(110,100,95,.12)';
          ctx.beginPath(); ctx.arc(x + r * 0.25, y + r * 0.35, r * 0.85, 0, TAU); ctx.fill();
          ctx.fillStyle = 'rgba(255,255,255,.85)';
          ctx.beginPath(); ctx.arc(x - r * 0.3, y - r * 0.3, r * 0.3, 0, TAU); ctx.fill();
        }
      }
      ctx.restore();
    }

    function size(force) {
      if (revealed) return;
      const r = wrap.getBoundingClientRect();
      const nw = Math.round(r.width), nh = Math.round(r.height);
      if (!nw || !nh || (!force && nw === w && nh === h)) return;
      w = nw; h = nh;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cvs.width = Math.round(w * dpr);
      cvs.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      radius = clamp(w * 0.085, 22, 40);
      makeBrush();
      touched = false;
      wrap.classList.remove('is-touched');
      paint();
    }

    const point = (e) => { const r = cvs.getBoundingClientRect(); return { x: (e.clientX - r.left) * (w / r.width), y: (e.clientY - r.top) * (h / r.height) }; };

    function stamp(x, y) {
      ctx.drawImage(brush, x - radius, y - radius, radius * 2, radius * 2);
    }
    function wipe(a, b) {
      ctx.globalCompositeOperation = 'destination-out';
      const dist = Math.hypot(b.x - a.x, b.y - a.y);
      const steps = Math.max(1, Math.ceil(dist / (radius * 0.28)));
      for (let i = 1; i <= steps; i++) stamp(a.x + ((b.x - a.x) * i) / steps, a.y + ((b.y - a.y) * i) / steps);
      if (!reduced && drips.length < 7 && Math.random() < Math.min(0.5, dist / 260)) {
        drips.push({ x: b.x + rand(-radius * 0.5, radius * 0.5), y: b.y + radius * 0.55, vy: rand(55, 95), w: rand(1.6, 3), life: rand(0.7, 1.5), t: 0 });
        if (!dripRaf) dripRaf = requestAnimationFrame(runDrips);
      }
    }
    let dripLast = 0;
    function runDrips(now) {
      const dt = dripLast ? Math.min(0.05, (now - dripLast) / 1000) : 0.016;
      dripLast = now;
      ctx.save();
      ctx.globalCompositeOperation = 'destination-out';
      ctx.lineCap = 'round';
      for (let i = drips.length - 1; i >= 0; i--) {
        const d = drips[i];
        d.t += dt;
        const ny = d.y + d.vy * dt;
        d.vy *= 0.985;
        ctx.lineWidth = d.w * (1 - d.t / d.life * 0.5);
        ctx.strokeStyle = 'rgba(0,0,0,.85)';
        ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.lineTo(d.x + rand(-0.4, 0.4), ny); ctx.stroke();
        d.y = ny;
        if (d.t > d.life || d.y > h) drips.splice(i, 1);
      }
      ctx.restore();
      if (drips.length && !revealed) dripRaf = requestAnimationFrame(runDrips); else { dripRaf = 0; dripLast = 0; }
    }

    function clearedRatio() {
      let data;
      try { data = ctx.getImageData(0, 0, cvs.width, cvs.height).data; } catch (_) { return 1; }
      const step = Math.max(4, Math.round(7 * dpr));
      let total = 0, clear = 0;
      for (let y = 0; y < cvs.height; y += step) {
        for (let x = 0; x < cvs.width; x += step) { total++; if (data[(y * cvs.width + x) * 4 + 3] < 60) clear++; }
      }
      return total ? clear / total : 0;
    }

    function complete() {
      if (revealed) return;
      revealed = true;
      drawing = false;
      wrap.classList.remove('is-wiping');
      wrap.classList.add('is-touched', 'is-clear');
      if (fallbackBtn) { fallbackBtn.classList.add('is-hidden'); fallbackBtn.tabIndex = -1; }
      vibrate([14, 50, 14]);
      later(() => { cvs.style.display = 'none'; }, 1700);
      later(onReveal, reduced ? 0 : 1300);
    }

    cvs.addEventListener('pointerdown', (e) => {
      if (revealed || (e.pointerType === 'mouse' && e.button !== 0)) return;
      e.preventDefault();
      drawing = true;
      if (!touched) { touched = true; wrap.classList.add('is-touched'); }
      wrap.classList.add('is-wiping');
      try { cvs.setPointerCapture(e.pointerId); } catch (_) { /* noop */ }
      last = point(e);
      ctx.globalCompositeOperation = 'destination-out';
      stamp(last.x, last.y);
    });
    cvs.addEventListener('pointermove', (e) => {
      if (revealed) return;
      // A mouse drag that began just outside the arch and slides in still wipes
      if (!drawing && e.pointerType === 'mouse' && (e.buttons & 1)) {
        drawing = true;
        if (!touched) { touched = true; wrap.classList.add('is-touched'); }
        wrap.classList.add('is-wiping');
        last = null;
      }
      if (!drawing) return;
      e.preventDefault();
      const list = typeof e.getCoalescedEvents === 'function' ? e.getCoalescedEvents() : null;
      (list && list.length ? list : [e]).forEach((ev) => { const p = point(ev); wipe(last || p, p); last = p; });
      const now = performance.now();
      if (now - lastCheck > 260) { lastCheck = now; if (clearedRatio() >= THRESHOLD) complete(); }
    });
    const end = () => {
      if (!drawing) return;
      drawing = false; last = null;
      wrap.classList.remove('is-wiping');
      if (!revealed && clearedRatio() >= THRESHOLD) complete();
    };
    cvs.addEventListener('pointerup', end);
    cvs.addEventListener('pointercancel', end);
    cvs.addEventListener('lostpointercapture', end);
    if (fallbackBtn) fallbackBtn.addEventListener('click', complete);

    size(true);
    if ('ResizeObserver' in window) new ResizeObserver(() => size(false)).observe(wrap);
    else window.addEventListener('resize', () => size(false), { passive: true });
  }

  /* ======================================================================
     7. Countdown — only starts (and only appears) after the mist clears
     ====================================================================== */
  function createCountdown() {
    const shell = $('#countdown-reveal');
    const box = $('#countdown');
    const els = { d: $('#cd-days'), h: $('#cd-hours'), m: $('#cd-mins'), s: $('#cd-secs') };
    const target = Date.parse(C.dates.countdownTarget);
    const prev = {};
    let started = false;

    const parts = () => {
      const diff = target - Date.now();
      if (diff <= 0) return null;
      return { d: Math.floor(diff / 864e5), h: Math.floor(diff / 36e5) % 24, m: Math.floor(diff / 6e4) % 60, s: Math.floor(diff / 1e3) % 60 };
    };
    const set = (k, v, animate) => {
      const txt = pad(v);
      if (prev[k] === txt) return;
      prev[k] = txt;
      els[k].textContent = txt;
      if (animate && !reduced && !doc.hidden && typeof els[k].animate === 'function') {
        els[k].animate([{ opacity: 0, transform: 'translateY(-45%)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 600, easing: 'cubic-bezier(.22,.8,.24,1)' });
      }
    };
    const tick = () => {
      const p = parts();
      if (!p) { box.classList.add('is-done'); return; }
      Object.keys(p).forEach((k) => set(k, p[k], true));
      later(tick, 1000 - (Date.now() % 1000) + 15);
    };

    /* Numbers count up from zero as the panel unfolds */
    function rollIn() {
      const p = parts();
      if (!p) { box.classList.add('is-done'); return; }
      if (reduced) { Object.keys(p).forEach((k) => set(k, p[k], false)); later(tick, 1000); return; }
      const t0 = performance.now(), dur = 1500;
      const step = (now) => {
        const k = clamp((now - t0) / dur, 0, 1), e = 1 - Math.pow(1 - k, 3);
        const live = parts() || p;
        Object.keys(live).forEach((key) => set(key, Math.round(live[key] * e), false));
        if (k < 1) requestAnimationFrame(step); else later(tick, 1000 - (Date.now() % 1000) + 15);
      };
      requestAnimationFrame(step);
    }

    return function start() {
      if (started || !shell || !box || isNaN(target)) return;
      started = true;
      shell.removeAttribute('aria-hidden');
      shell.classList.add('is-open');
      doc.dispatchEvent(new CustomEvent('wedding:date-revealed'));
      later(rollIn, reduced ? 0 : 350);
    };
  }

  /* ======================================================================
     8. Celebrations — chapters, souk bazaar, wedding, parallax, doors, starry sky
     ====================================================================== */
  function buildChapters() {
    C.events.forEach((ev) => {
      const host = $(`[data-event="${ev.id}"]`);
      if (!host) return;
      if (ev.layout === 'mandap') { buildWedding(host, ev); return; }
      if (ev.layout === 'souk') { buildSouk(host, ev); return; }
      host.setAttribute('aria-label', ev.title);
      const media = el('div', 'chapter__media');
      const pic = lazyImg('chapter__img', ev.image, ev.imageAlt);
      if (ev.lift) pic.style.setProperty('--lift', ev.lift); // nudge a painting up so its subject clears the text
      media.appendChild(pic);
      const chip = el('span', 'chapter__chip', ev.chip);
      const text = el('div', 'chapter__text');
      const vibe = el('p', 'chapter__vibe reveal');
      vibe.append(swatchRow(ev.swatches), doc.createTextNode(ev.vibe));
      const parts = [
        themeBadge(ev),
        el('p', 'micro chapter__when reveal', [ev.time, ev.place].filter(Boolean).join(' · ')),
        el('h3', 'chapter__title reveal', ev.title),
        el('p', 'chapter__desc reveal', ev.description),
        vibe,
        ev.action ? showerButton(ev.action) : null,
      ].filter(Boolean);
      parts.forEach((n, i) => n.style.setProperty('--rd', (i * 0.1).toFixed(2) + 's'));
      text.append(...parts);
      host.append(media, chip, text);
    });
  }

  function lazyImg(cls, src, alt) {
    const img = el('img', cls);
    img.alt = alt || '';
    img.loading = 'lazy';
    img.decoding = 'async';
    img.draggable = false;
    img.src = src;
    return img;
  }

  /* Varmala: let guests shower flowers on the couple */
  function showerButton(action) {
    const wrap = el('div', 'reveal');
    const btn = el('button', 'petal-btn');
    btn.type = 'button';
    const ic = el('span');
    ic.innerHTML = ICONS.flower;
    const label = el('span', null, action.label);
    btn.append(ic, label);
    btn.addEventListener('click', () => {
      Petals.shower();
      vibrate([10, 30, 10]);
      label.textContent = action.again || action.label;
      btn.classList.remove('is-pop');
      void btn.offsetWidth;
      btn.classList.add('is-pop');
    });
    wrap.appendChild(btn);
    return wrap;
  }

  function themeBadge(ev) {
    if (!ev.theme) return null;
    const b = el('p', 'chapter__theme reveal');
    const ic = el('span');
    ic.innerHTML = ICONS[ev.themeIcon] || ICONS.star;
    b.append(ic, doc.createTextNode(`Theme · ${ev.theme}`));
    return b;
  }

  /* Brass souk lanterns hanging from the bazaar canopy */
  function soukLanterns() {
    const wrap = el('div', 'souk');
    wrap.setAttribute('aria-hidden', 'true');
    [
      { glass: '#E9A23B', x: 7, len: 34, w: 24, d: 0 },
      { glass: '#1F8C99', x: 24, len: 74, w: 30, d: -1.2 },
      { glass: '#D9452F', x: 76, len: 58, w: 28, d: -2.1 },
      { glass: '#3E8E5A', x: 93, len: 26, w: 22, d: -0.6 },
    ].forEach((l) => {
      const item = el('span', 'souk__item');
      item.style.left = l.x + '%';
      item.style.setProperty('--len', l.len + 'px');
      item.style.setProperty('--w', l.w + 'px');
      item.style.setProperty('--d', l.d + 's');
      item.style.setProperty('--sw', (3.2 + Math.random()).toFixed(2) + 's');
      item.appendChild(el('span', 'souk__cord'));
      const lamp = el('span');
      lamp.innerHTML = soukLantern(l.glass);
      item.appendChild(lamp.firstElementChild);
      wrap.appendChild(item);
    });
    return wrap;
  }

  /* Haldi Carnival as a royal souk: striped canopy, lanterns, zellige walls,
     the painting framed in a horseshoe arch, details on a bazaar signboard. */
  function buildSouk(host, ev) {
    host.setAttribute('aria-label', `${ev.title} · ${ev.theme}`);
    const awning = el('div', 'souk-page__awning');
    awning.setAttribute('aria-hidden', 'true');
    const arch = el('div', 'souk-page__arch reveal');
    arch.appendChild(lazyImg('', ev.image, ev.imageAlt));
    const sign = el('div', 'souk-page__sign reveal');
    const stalls = el('ul', 'souk-stalls');
    (ev.stalls || []).forEach((s) => stalls.appendChild(el('li', null, s)));
    const vibe = el('p', 'chapter__vibe');
    vibe.append(swatchRow(ev.swatches), doc.createTextNode(ev.vibe));
    sign.append(...[
      themeBadge(ev),
      el('p', 'micro souk-page__when', [ev.day, ev.time, ev.place].filter(Boolean).join(' · ')),
      el('h3', 'souk-page__title', ev.title),
      el('p', 'souk-page__desc', ev.description),
      stalls,
      vibe,
    ].filter(Boolean));
    const badge = sign.querySelector('.chapter__theme');
    if (badge) badge.classList.remove('reveal');
    host.append(awning, soukLanterns(), arch, sign);
  }

  function buildWedding(host, ev) {
    host.setAttribute('aria-label', ev.title);
    const frame = lazyImg('wedding__frame', ev.image || C.media.weddingMandap, '');
    const text = el('div', 'wedding__text');
    const vibe = el('p', 'chapter__vibe reveal');
    vibe.append(swatchRow(ev.swatches), doc.createTextNode(ev.vibe));
    const orn = el('div', 'ornament wedding__orn reveal');
    orn.setAttribute('aria-hidden', 'true');
    orn.innerHTML = '<svg viewBox="0 0 10 10"><path d="M5 0 10 5 5 10 0 5z" fill="currentColor"/></svg>';
    const nodes = [
      themeBadge(ev),
      el('p', 'micro chapter__when reveal', [ev.time, ev.place].filter(Boolean).join(' · ')),
      el('h3', 'chapter__title reveal', ev.title),
      ev.script ? el('p', 'wedding__script reveal', ev.script) : null,
      el('p', 'chapter__desc reveal', ev.description),
      orn,
      vibe,
    ].filter(Boolean);
    nodes.forEach((n, i) => n.style.setProperty('--rd', (i * 0.09).toFixed(2) + 's'));
    text.append(...nodes);
    host.append(frame, el('span', 'chapter__chip', ev.chip), text);
  }

  /* One rAF-throttled scroll loop drives chapter parallax and the doors */
  function initScrollScenes() {
    const parallax = $$('.chapter__img');
    const stage = $('#doors-stage');
    const doors = $('#doors');
    const active = new Set();
    let doorsActive = false, ticking = false;

    function update() {
      ticking = false;
      const vh = window.innerHeight;
      if (!reduced) {
        active.forEach((img) => {
          const r = img.parentElement.getBoundingClientRect();
          const offset = (r.top + r.height / 2 - vh / 2) * -0.07;
          img.style.setProperty('--py', offset.toFixed(1) + 'px');
        });
      }
      if (doorsActive && doors && stage) {
        const r = doors.getBoundingClientRect();
        const range = Math.max(1, r.height - vh);
        const raw = clamp(-r.top / range, 0, 1);
        const p = easeInOut(clamp((raw - 0.06) / 0.8, 0, 1));
        stage.style.setProperty('--p', p.toFixed(4));
      }
    }
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.target === doors) doorsActive = en.isIntersecting;
          else if (en.isIntersecting) active.add(en.target.querySelector('.chapter__img')); else active.delete(en.target.querySelector('.chapter__img'));
        });
        onScroll();
      }, { rootMargin: '10% 0px' });
      parallax.forEach((img) => io.observe(img.parentElement));
      if (doors) io.observe(doors);
    } else { parallax.forEach((img) => active.add(img)); doorsActive = true; }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    update();
  }

  /* Sangeet "Starry Nights": twinkling stars, a Milky Way band, shooting stars.
     Runs only while on screen. Tap the sky to send a shooting star. */
  function initStarryNight() {
    const night = $('#night');
    const cvs = $('#night-sky');
    if (!night || !cvs || !cvs.getContext) return;
    const ctx = cvs.getContext('2d');
    if (!ctx) return;
    let W = 0, H = 0, dpr = 1, base = null, stars = [], raf = 0, visible = false, last = 0, nextAuto = 0;
    const shooters = [];
    const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;

    function build() {
      const r = night.getBoundingClientRect();
      if (!r.width || !r.height || (Math.abs(r.width - W) < 1 && Math.abs(r.height - H) < 1)) return;
      W = r.width; H = r.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cvs.width = Math.round(W * dpr); cvs.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Static layer: Milky Way + faint background stars (drawn once)
      base = doc.createElement('canvas');
      base.width = cvs.width; base.height = cvs.height;
      const b = base.getContext('2d');
      b.setTransform(dpr, 0, 0, dpr, 0, 0);
      b.save();
      b.translate(W * 0.5, H * 0.3);
      b.rotate(-0.5);
      const band = b.createLinearGradient(0, -H * 0.11, 0, H * 0.11);
      band.addColorStop(0, 'rgba(160,150,255,0)');
      band.addColorStop(0.5, 'rgba(200,185,255,.13)');
      band.addColorStop(1, 'rgba(160,150,255,0)');
      b.fillStyle = band;
      b.fillRect(-W * 1.2, -H * 0.11, W * 2.4, H * 0.22);
      for (let i = 0; i < 900; i++) {
        b.fillStyle = `rgba(255,255,255,${rand(0.05, 0.38).toFixed(2)})`;
        const s = rand(0.4, 1.1);
        b.fillRect(rand(-W * 1.1, W * 1.1), gauss() * H * 0.08, s, s);
      }
      b.restore();
      for (let i = 0; i < Math.round((W * H) / 900); i++) {
        b.fillStyle = `rgba(255,255,255,${rand(0.08, 0.35).toFixed(2)})`;
        const s = rand(0.4, 0.9);
        b.fillRect(rand(0, W), rand(0, H * 0.78), s, s);
      }

      // Twinkling stars (a few bright ones get a soft cross flare)
      const tints = ['255,255,255', '255,240,210', '210,225,255'];
      stars = Array.from({ length: Math.round((W * H) / 1700) }, (_, i) => ({
        x: rand(0, W), y: rand(0, H * 0.74) * (Math.random() < 0.7 ? 0.8 : 1),
        r: i < 7 ? rand(1.4, 2) : rand(0.5, 1.3), a: rand(0.5, 1),
        c: tints[(Math.random() * tints.length) | 0], ph: rand(0, TAU), sp: rand(0.8, 2.6), flare: i < 7,
      }));
      if (!raf) drawFrame(performance.now(), true);
    }

    function spawn(x, y) {
      if (shooters.length > 4) return;
      const ang = rand(Math.PI * 0.78, Math.PI * 0.86); // down-left
      const sp = rand(420, 560);
      shooters.push({ x, y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, t: 0, life: rand(0.8, 1.1) });
    }

    function drawFrame(now, still) {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
      last = now;
      ctx.clearRect(0, 0, W, H);
      if (base) ctx.drawImage(base, 0, 0, W, H);
      const t = now / 1000;
      for (const s of stars) {
        const a = still ? s.a : s.a * (0.55 + 0.45 * Math.sin(t * s.sp + s.ph));
        ctx.fillStyle = `rgba(${s.c},${a.toFixed(3)})`;
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, TAU); ctx.fill();
        if (s.flare) {
          ctx.strokeStyle = `rgba(${s.c},${(a * 0.55).toFixed(3)})`;
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.moveTo(s.x - s.r * 4, s.y); ctx.lineTo(s.x + s.r * 4, s.y);
          ctx.moveTo(s.x, s.y - s.r * 4); ctx.lineTo(s.x, s.y + s.r * 4);
          ctx.stroke();
        }
      }
      if (still) return;
      if (!reduced && now > nextAuto) { spawn(rand(W * 0.3, W * 1.05), rand(-10, H * 0.3)); nextAuto = now + rand(2800, 5600); }
      for (let i = shooters.length - 1; i >= 0; i--) {
        const s = shooters[i];
        s.t += dt; s.x += s.vx * dt; s.y += s.vy * dt;
        const k = s.t / s.life;
        if (k >= 1) { shooters.splice(i, 1); continue; }
        const alpha = Math.sin(Math.PI * k);
        const tx = s.x - s.vx * 0.16, ty = s.y - s.vy * 0.16;
        const g = ctx.createLinearGradient(s.x, s.y, tx, ty);
        g.addColorStop(0, `rgba(255,248,230,${alpha.toFixed(3)})`);
        g.addColorStop(1, 'rgba(255,248,230,0)');
        ctx.strokeStyle = g; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(tx, ty); ctx.stroke();
        ctx.fillStyle = `rgba(255,250,240,${alpha.toFixed(3)})`;
        ctx.beginPath(); ctx.arc(s.x, s.y, 1.6, 0, TAU); ctx.fill();
      }
    }

    function loop(now) {
      raf = 0;
      drawFrame(now, false);
      if (visible && !doc.hidden && !reduced) raf = requestAnimationFrame(loop);
    }
    const start = () => { if (!raf && visible && !doc.hidden && !reduced) { last = 0; raf = requestAnimationFrame(loop); } };
    const stop = () => { if (raf) cancelAnimationFrame(raf); raf = 0; };

    night.addEventListener('pointerdown', (e) => {
      if (reduced) return;
      const r = night.getBoundingClientRect();
      spawn(e.clientX - r.left, e.clientY - r.top);
      vibrate(8);
      start();
    });

    build();
    if ('ResizeObserver' in window) new ResizeObserver(build).observe(night);
    else window.addEventListener('resize', build, { passive: true });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((en) => { visible = en[0].isIntersecting; if (visible) start(); else stop(); }).observe(night);
    } else { visible = true; start(); }
    doc.addEventListener('visibilitychange', () => { if (doc.hidden) stop(); else start(); });
  }

  /* ======================================================================
     9. Wardrobe lookbook (tabs + swipe)
     ====================================================================== */
  function initWardrobe() {
    const tabs = $('#looks-tabs');
    const stage = $('#looks-stage');
    const info = $('#look-info');
    const looks = C.wardrobe || [];
    if (!tabs || !stage || !info || !looks.length) return;
    const titleEl = $('.look-info__title', info);
    const noteEl = $('.look-info__note', info);
    let current = -1;

    const buttons = looks.map((lk, i) => {
      const b = el('button', 'looks__tab', lk.tab);
      b.type = 'button';
      b.setAttribute('role', 'tab');
      b.id = `look-tab-${lk.id}`;
      b.addEventListener('click', () => select(i));
      tabs.appendChild(b);
      const fig = el('figure', 'look');
      fig.style.setProperty('--tint', lk.tint || 'rgba(197,168,128,.25)');
      const wash = el('span', 'look__wash');
      const img = el('img');
      img.alt = lk.alt || '';
      img.loading = 'lazy';
      img.decoding = 'async';
      img.draggable = false;
      img.src = lk.image;
      fig.append(wash, img);
      fig.setAttribute('role', 'tabpanel');
      fig.setAttribute('aria-labelledby', b.id);
      stage.appendChild(fig);
      return { b, fig };
    });

    function select(i) {
      i = (i + looks.length) % looks.length;
      if (i === current) return;
      current = i;
      tabs.style.setProperty('--i', i);
      const thumb = $('.looks__thumb', tabs);
      if (thumb) thumb.style.setProperty('--i', i);
      buttons.forEach(({ b, fig }, k) => {
        b.setAttribute('aria-selected', k === i ? 'true' : 'false');
        b.tabIndex = k === i ? 0 : -1;
        fig.classList.toggle('is-active', k === i);
      });
      const lk = looks[i];
      titleEl.textContent = lk.title;
      noteEl.textContent = lk.note;
      const old = $('.swatches', info);
      const row = swatchRow(lk.swatches);
      if (old) old.replaceWith(row); else info.appendChild(row);
      info.classList.remove('is-swapping');
      void info.offsetWidth;
      info.classList.add('is-swapping');
    }

    tabs.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        select(current + (e.key === 'ArrowRight' ? 1 : -1));
        buttons[current].b.focus();
      }
    });

    let sx = null, sy = null;
    stage.addEventListener('pointerdown', (e) => { sx = e.clientX; sy = e.clientY; });
    stage.addEventListener('pointerup', (e) => {
      if (sx == null) return;
      const dx = e.clientX - sx, dy = e.clientY - sy;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) select(current + (dx < 0 ? 1 : -1));
      sx = sy = null;
    });
    stage.addEventListener('pointercancel', () => { sx = sy = null; });

    select(0);
  }

  /* ======================================================================
     10. Destination film — loads & plays only while on screen
     ====================================================================== */
  function initVenueFilm() {
    const video = $('#venue-video');
    if (!video || !C.media.resortLoop) return;
    video.muted = true;
    let loaded = false;
    const play = () => {
      if (reduced) return;
      if (!loaded) { video.src = C.media.resortLoop; loaded = true; }
      const p = video.play();
      if (p && p.catch) p.catch(() => { /* autoplay blocked: poster stays */ });
    };
    video.addEventListener('playing', () => video.classList.add('is-playing'));
    video.addEventListener('error', () => video.classList.remove('is-playing'));
    if (!('IntersectionObserver' in window)) { play(); return; }
    new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) play(); else if (loaded) video.pause(); });
    }, { rootMargin: '120px 0px' }).observe(video);
  }

  /* ======================================================================
     11. Match the Moments — a memory game made from the couple's art
     ====================================================================== */
  function initMemory() {
    const M = C.memory;
    const section = $('#memory');
    const grid = $('#memory-grid');
    const movesEl = $('#memory-moves');
    const pairsEl = $('#memory-pairs');
    const toast = $('#memory-toast');
    const win = $('#memory-win');
    const winText = $('#memory-win-text');
    const againBtn = $('#memory-again');
    if (!section || !grid || !M || !(M.cards || []).length) return;

    const total = M.cards.length;
    let first = null, pending = null, pendingTimer = 0, moves = 0, matched = 0, toastTimer = 0;

    const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const update = () => { movesEl.textContent = String(moves); pairsEl.textContent = `${matched} / ${total}`; };

    function showToast(text) {
      toast.textContent = text;
      toast.classList.add('is-shown');
      clearTimeout(toastTimer);
      toastTimer = later(() => toast.classList.remove('is-shown'), 2200);
    }

    function faceDown(card) {
      card.b.classList.remove('is-up');
      card.b.setAttribute('aria-label', 'Hidden card');
    }

    /* Flip a mismatched pair back now (called early if the guest keeps tapping) */
    function settlePending() {
      if (!pending) return;
      clearTimeout(pendingTimer);
      pending.forEach(faceDown);
      pending = null;
    }

    function flip(b, c) {
      if (b.classList.contains('is-up')) return;
      settlePending();
      b.classList.add('is-up');
      b.setAttribute('aria-label', c.caption);
      vibrate(6);
      if (!first) { first = { b, c }; return; }
      const second = { b, c };
      moves++;
      if (first.c.id === c.id) {
        // A match locks in immediately — no waiting, no lockout
        [first, second].forEach((x) => { x.b.classList.add('is-matched'); x.b.disabled = true; });
        matched++;
        showToast(c.caption);
        first = null;
        update();
        if (matched === total) won();
      } else {
        pending = [first, second];
        first = null;
        update();
        pendingTimer = later(settlePending, 1000);
      }
    }

    function won() {
      later(() => {
        winText.textContent = `${M.winText} (Found in ${moves} moves.)`;
        win.hidden = false;
        section.classList.add('is-won');
        vibrate([12, 40, 12, 40, 20]);
        const r = grid.getBoundingClientRect();
        Petals.burst(r.left + r.width / 2, r.top + r.height / 2);
        if (againBtn) againBtn.focus({ preventScroll: true });
      }, 650);
    }

    function deal() {
      grid.textContent = '';
      clearTimeout(pendingTimer);
      first = null; pending = null; moves = 0; matched = 0;
      win.hidden = true;
      section.classList.remove('is-won');
      toast.classList.remove('is-shown');
      update();
      shuffle(M.cards.flatMap((c) => [c, c])).forEach((c, i) => {
        const b = el('button', 'mcard');
        b.type = 'button';
        b.style.setProperty('--i', i);
        b.setAttribute('aria-label', 'Hidden card');
        const inner = el('span', 'mcard__inner');
        const back = el('span', 'mcard__face mcard__back');
        const mono = el('span', 'mcard__mono');
        mono.append(doc.createTextNode(C.couple.monogram.a), el('em', null, '&'), doc.createTextNode(C.couple.monogram.b));
        back.appendChild(mono);
        const front = el('span', 'mcard__face mcard__front' + (c.contain ? ' is-contain' : ''));
        const img = lazyImg('', c.image, '');
        img.style.objectPosition = c.pos || '50% 50%';
        front.appendChild(img);
        inner.append(back, front);
        b.appendChild(inner);
        b.addEventListener('click', () => flip(b, c));
        grid.appendChild(b);
      });
    }

    if (againBtn) againBtn.addEventListener('click', deal);
    deal();
  }

  /* ======================================================================
     12. Desktop side panels — chapter menu, music, date & reading progress
     (shown only on wide screens; see .rail in styles.css)
     ====================================================================== */
  function initRails() {
    const D = C.desktop || {};
    const nav = $('#rail-nav');
    const musicBlock = $('#rail-music');
    const musicBtn = $('#rail-music-btn');
    const musicState = $('#rail-music-state');
    const dateBox = $('#rail-date');
    const bar = $('#rail-progress-bar');
    if (!nav || !dateBox) return;

    /* Chapter menu */
    const links = (D.nav || []).map((n) => {
      const target = doc.getElementById(n.target);
      if (!target) return null;
      const a = el('a', 'rail__link', n.label);
      a.href = '#' + n.target;
      a.addEventListener('click', (e) => { e.preventDefault(); target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' }); });
      nav.appendChild(a);
      return { a, target };
    }).filter(Boolean);

    let ticking = false, current = null;
    function onScroll() {
      ticking = false;
      const vh = window.innerHeight;
      let active = links[0];
      links.forEach((l) => { if (l.target.getBoundingClientRect().top <= vh * 0.4) active = l; });
      if (active !== current) {
        current = active;
        links.forEach((l) => { const on = l === active; l.a.classList.toggle('is-active', on); if (on) l.a.setAttribute('aria-current', 'true'); else l.a.removeAttribute('aria-current'); });
      }
      if (bar) {
        const max = doc.documentElement.scrollHeight - vh;
        bar.style.transform = `scaleY(${max > 0 ? clamp(window.scrollY / max, 0, 1).toFixed(4) : 0})`;
      }
    }
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    onScroll();

    /* Music control mirrors the background music */
    if (musicBlock && musicBtn) {
      Music.subscribe((s) => {
        musicBlock.hidden = !(s.available && s.started);
        musicBtn.setAttribute('aria-pressed', s.on ? 'true' : 'false');
        musicBtn.setAttribute('aria-label', s.on ? 'Pause music' : 'Play music');
        musicBlock.classList.toggle('is-on', s.on);
        if (musicState) musicState.textContent = s.on ? 'Playing' : 'Paused';
      });
      musicBtn.addEventListener('click', () => Music.toggle());
    }

    /* Date stays a secret until the mist is wiped, then shows with a live countdown */
    const teaser = el('p', 'rail__teaser', D.dateTeaser);
    const go = el('button', 'rail__reveal', D.dateTeaserLink);
    go.type = 'button';
    go.addEventListener('click', () => { const m = $('#mist'); if (m) m.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' }); });
    dateBox.append(teaser, go);

    doc.addEventListener('wedding:date-revealed', () => {
      dateBox.textContent = '';
      dateBox.classList.add('is-revealed');
      const units = ['Days', 'Hrs', 'Min', 'Sec'].map((lbl) => {
        const u = el('span', 'rail__unit');
        const b = el('b', null, '00');
        u.append(b, el('small', null, lbl));
        return { u, b };
      });
      const grid = el('div', 'rail__cd');
      units.forEach((x) => grid.appendChild(x.u));
      dateBox.append(el('p', 'rail__date', C.dates.display), el('p', 'micro rail__venue2', C.venue.full), grid);
      const target = Date.parse(C.dates.countdownTarget);
      const tick = () => {
        const diff = target - Date.now();
        if (diff <= 0) { grid.textContent = C.dates.countdownDoneText; return; }
        [Math.floor(diff / 864e5), Math.floor(diff / 36e5) % 24, Math.floor(diff / 6e4) % 60, Math.floor(diff / 1e3) % 60]
          .forEach((v, i) => { units[i].b.textContent = pad(v); });
        later(tick, 1000 - (Date.now() % 1000) + 15);
      };
      tick();
    }, { once: true });
  }

  /* ======================================================================
     Boot
     ====================================================================== */
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.scrollTo(0, 0);

  bindContent();
  initBackdrop();
  buildChapters();
  initMist(createCountdown());
  initScrollScenes();
  initStarryNight();
  initWardrobe();
  initVenueFilm();
  initMemory();
  initRails();
  initGate();
})();
