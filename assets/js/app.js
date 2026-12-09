/* Al Khair Mother & Baby Care: page renderer.
   Draws every page from window.AK (content.js). No libraries, no build step.
   Pages: / /about /services /packages /book, plus 404. */
(() => {
  'use strict';
  const C = window.AK;
  const app = document.getElementById('app');
  if (!C || !app) return;

  const ROUTES = { home: '/', about: '/about', services: '/services', packages: '/packages', book: '/book' };
  const BY_PATH = { '/': 'home', '/index': 'home', '/about': 'about', '/services': 'services', '/packages': 'packages', '/book': 'book' };
  const mq = q => !!(window.matchMedia && window.matchMedia(q).matches);
  const REDUCED = mq('(prefers-reduced-motion: reduce)');
  const SAVE_DATA = !!(navigator.connection && navigator.connection.saveData);

  /* ---------- state ---------- */
  const params = new URLSearchParams(location.search);
  let lang = readLang();
  const S = {
    route: readRoute(),
    pkg: pickPkg(params.get('d')),
    stay: pickStay(params.get('s')),
    filter: pickFilter(params.get('c')),
    booked: null
  };

  function readLang() {
    const q = params.get('lang');
    if (q === 'en' || q === 'ml') { saveLang(q); return q; }
    try { const v = localStorage.getItem('ak-lang'); if (v === 'en' || v === 'ml') return v; } catch (e) { /* storage blocked */ }
    return 'en';
  }
  function saveLang(v) { try { localStorage.setItem('ak-lang', v); } catch (e) { /* storage blocked */ } }
  function cleanPath(p) { p = (p || '/').replace(/\.html$/, '').replace(/\/+$/, ''); return p === '' ? '/' : p; }
  function readRoute() {
    const r = document.body.dataset.route;
    if (r === 'notfound' || (r && r in ROUTES)) return r;
    return BY_PATH[cleanPath(location.pathname)] || 'notfound';
  }
  function pickPkg(d) { return (C.packages.find(x => x.id === d) || C.packages.find(x => x.recommended) || C.packages[0]).id; }
  function pickStay(s) { return (C.stays.find(x => x.id === s) || C.stays[1]).id; }
  function pickFilter(c) { return C.serviceCats.some(x => x.id === c) ? c : 'all'; }

  /* ---------- text helpers ---------- */
  const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ESC[c]);
  const tr = v => (v == null ? '' : typeof v === 'object' ? (v[lang] ?? v.en ?? '') : String(v));
  const t = v => esc(tr(v));
  const fill = (s, vars) => (vars ? s.replace(/\{(\w+)\}/g, (_, k) => (vars[k] ?? '')) : s);
  const u = (k, vars) => fill((C.ui[lang] && C.ui[lang][k]) ?? C.ui.en[k] ?? k, vars);
  const ue = (k, vars) => esc(u(k, vars));
  const svc = id => C.services.find(s => s.id === id) || { id, name: { en: id, ml: id }, text: {} };
  const pkgById = id => C.packages.find(p => p.id === id);
  const stayById = id => C.stays.find(s => s.id === id);

  /* ---------- links ---------- */
  const wa = (msg, num) => 'https://wa.me/' + (num || C.contact.whatsapp) + '?text=' + encodeURIComponent(msg);
  const href = (route, q) => ROUTES[route] + (q || '');
  const a = (route, label, cls, q) => `<a href="${href(route, q)}" data-link${cls ? ` class="${cls}"` : ''}>${label}</a>`;
  const waLink = (msg, label, cls = 'btn btn-primary', num) =>
    `<a class="${cls}" href="${esc(wa(msg, num))}" target="_blank" rel="noopener">${icon('wa')}<span>${label}</span></a>`;
  const telLink = (cls = 'btn btn-quiet') => `<a class="${cls}" href="tel:${C.contact.phone}">${icon('phone')}<span>${ue('call')}</span></a>`;
  const pkMsg = (p, s) => u('waPackage', { name: tr(p.name), days: p.days, stay: tr(s.inMsg) });

  /* ---------- icons (24px line set) ---------- */
  const I = {
    oil: '<path d="M4 13.5h16a8 8 0 0 1-16 0Z"/><path d="M12 3.5c1.7 2.2 2.6 3.7 2.6 4.9a2.6 2.6 0 0 1-5.2 0c0-1.2.9-2.7 2.6-4.9Z"/>',
    bath: '<path d="M5 11h14l-1.1 7.3a2 2 0 0 1-2 1.7H8.1a2 2 0 0 1-2-1.7Z"/><path d="M3.5 11h17"/><path d="M9 8c-.9-.9-.9-1.9 0-2.8s.9-1.9 0-2.7M13 8c-.9-.9-.9-1.9 0-2.8s.9-1.9 0-2.7"/>',
    wrap: '<path d="M7.5 3c.2 3.5 1 6 1 9s-.8 5.5-1 9M16.5 3c-.2 3.5-1 6-1 9s.8 5.5 1 9"/><path d="M8.3 9.5h7.4M8.5 12.5h7M8.3 15.5h7.4"/>',
    hair: '<path d="M6 21c-.6-3-1-6.3-1-8.5C5 7.6 8.1 4 12 4s7 3.6 7 8.5c0 2.2-.4 5.5-1 8.5"/><path d="M9 20.5c-.4-2.3-.6-4.4-.6-6 0-3 1.6-5.2 3.6-5.2s3.6 2.2 3.6 5.2c0 1.6-.2 3.7-.6 6"/>',
    head: '<path d="M8.5 20.5v-3.3C6.4 15.9 5 13.6 5 11c0-4 3-6.9 6.8-6.9 3.5 0 6.4 2.6 6.4 6.3 0 1.1.7 2.2 1.3 3.1l-1.4.6v2.4a1.5 1.5 0 0 1-1.5 1.5h-1.9v2.5"/><path d="M9.6 4.6c.7-1.1 1.7-1.7 2.9-1.7"/>',
    kizhi: '<path d="M12 7.2c-3.7 1.1-6 3.7-6 6.9C6 18 8.7 20.5 12 20.5s6-2.5 6-6.4c0-3.2-2.3-5.8-6-6.9Z"/><path d="M9.6 7.2c.4-1.4 1.2-2.6 2.4-3.7 1.2 1.1 2 2.3 2.4 3.7"/><path d="M9.5 7.4h5"/>',
    rice: '<path d="M12 21V10"/><path d="M12 10c-2.2-.6-3.4-2.3-3.4-4.6 2.2.3 3.4 1.9 3.4 4.1M12 13.5c-2.3-.4-3.8-1.9-4-4.2 2.3.2 3.8 1.7 4 3.9M12 10c2.2-.6 3.4-2.3 3.4-4.6-2.2.3-3.4 1.9-3.4 4.1M12 13.5c2.3-.4 3.8-1.9 4-4.2-2.3.2-3.8 1.7-4 3.9"/>',
    dhara: '<path d="M7.5 3h9M8.5 3v2.5a3.5 3.5 0 0 0 7 0V3"/><path d="M12 9.5v5" stroke-dasharray="1.6 2.2"/><path d="M4 20.5h16"/><path d="M6.5 18c1.3-1.8 3.2-2.8 5.5-2.8s4.2 1 5.5 2.8"/>',
    face: '<circle cx="12" cy="12" r="8.5"/><path d="M5.4 9.2c4.3-1.9 8.9-1.9 13.2 0"/><path d="M9.3 12.4h.01M14.7 12.4h.01"/><path d="M9.6 15.6c1.4 1 3.4 1 4.8 0"/>',
    steam: '<path d="M5 20.5h14"/><path d="M8 17c-1.3-1.3-1.3-2.7 0-4s1.3-2.7 0-4M12 17c-1.3-1.3-1.3-2.7 0-4s1.3-2.7 0-4M16 17c-1.3-1.3-1.3-2.7 0-4s1.3-2.7 0-4"/>',
    yoga: '<circle cx="12" cy="4.8" r="2"/><path d="M12 7.5v5"/><path d="M6.5 10.5 12 12.5l5.5-2"/><path d="M4.5 18.5c2.3-2 4.8-3 7.5-3s5.2 1 7.5 3"/><path d="M3.5 19h17"/>',
    physio: '<circle cx="12" cy="4.5" r="1.9"/><path d="M12 7v7l-3 6.5M12 14l3 6.5"/><path d="M5.5 8.5 12 10l6.5-1.5"/>',
    feed: '<path d="M12 3.5c3 3.7 5 6.5 5 9a5 5 0 0 1-10 0c0-2.5 2-5.3 5-9Z"/><path d="M12 15.8s-2.4-1.4-2.4-3a1.2 1.2 0 0 1 2.4-.4 1.2 1.2 0 0 1 2.4.4c0 1.6-2.4 3-2.4 3Z"/>',
    mind: '<path d="M12 20s-7.5-4.5-7.5-10A4 4 0 0 1 12 7.6 4 4 0 0 1 19.5 10C19.5 15.5 12 20 12 20Z"/><path d="M12 7.6c.2-2 1.4-3.4 3.4-4"/>',
    steth: '<path d="M6 3.5V8a4 4 0 0 0 8 0V3.5"/><path d="M10 12v3a5 5 0 0 0 10 0v-2.2"/><circle cx="20" cy="10.8" r="2"/>',
    bowl: '<path d="M3.5 11.5h17a8.5 8.5 0 0 1-17 0Z"/><path d="M8 8.3c.7-.8.7-1.6 0-2.4M12 8.3c.7-.8.7-1.6 0-2.4M16 8.3c.7-.8.7-1.6 0-2.4"/>',
    jar: '<rect x="6" y="8" width="12" height="12.5" rx="2.2"/><path d="M7.5 8V4.5h9V8"/><path d="M9.5 14.2h5M12 11.7v5"/>',
    baby: '<circle cx="12" cy="9" r="5"/><path d="M11 4.3c.6-.9 1.7-1 2.4-.3"/><path d="M10 9.2h.01M14 9.2h.01"/><path d="M10.6 11.4c.8.6 2 .6 2.8 0"/><path d="M5.5 21c.4-2.7 3.1-4.7 6.5-4.7s6.1 2 6.5 4.7"/>',
    tub: '<path d="M3 12h18v1.6A5.4 5.4 0 0 1 15.6 19H8.4A5.4 5.4 0 0 1 3 13.6Z"/><path d="M6 12V6.2a2.2 2.2 0 0 1 4-1.3"/><circle cx="13.5" cy="8.4" r="1"/><circle cx="17" cy="6.6" r="1.4"/><path d="M7 19l-1 2M17 19l1 2"/>',
    navel: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="1.8"/><path d="M12 6v1.6M12 16.4V18M6 12h1.6M16.4 12H18"/>',
    babysteth: '<path d="M5 3.5V8a4 4 0 0 0 8 0V3.5"/><path d="M9 12v2.6a4.6 4.6 0 0 0 9.2 0v-1.3"/><path d="M18.2 9.8c.5-.8 1.6-.8 2 0 .4.8 0 1.6-1 2.4-1-.8-1.4-1.6-1-2.4Z"/>',
    moon: '<path d="M19.5 14.5A7.8 7.8 0 0 1 9.5 4.5a7.8 7.8 0 1 0 10 10Z"/><path d="M15.5 3.5h3.5l-3.5 3.5H19"/>',
    chart: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2.8h6V4"/><path d="M8.5 16.5l2.5-3 2 2 2.6-4.2"/>',
    calendar: '<rect x="4" y="5" width="16" height="15.5" rx="2.2"/><path d="M4 9.8h16M8.5 3v4M15.5 3v4"/><path d="M12 18s-2.6-1.6-2.6-3.3a1.3 1.3 0 0 1 2.6-.4 1.3 1.3 0 0 1 2.6.4C14.6 16.4 12 18 12 18Z"/>',
    group: '<circle cx="8" cy="8.5" r="2.6"/><circle cx="16" cy="8.5" r="2.6"/><path d="M3 19.5c.2-3 2.3-5 5-5s4.8 2 5 5M11 19.5c.2-3 2.3-5 5-5s4.8 2 5 5"/>',
    spa: '<path d="M12 21c-3.9-1.6-6.5-4.8-6.5-8.8 2.9.4 5.3 2.8 6.5 5.8 1.2-3 3.6-5.4 6.5-5.8 0 4-2.6 7.2-6.5 8.8Z"/><path d="M12 15.5c-1.6-2.3-1.9-5.4-.1-8.5 1.9 3.1 1.6 6.2.1 8.5Z"/>',
    clipboard: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2.8h6V4"/><path d="M8.8 13l2.2 2.2 4.2-4.4"/>',
    women: '<circle cx="12" cy="7.5" r="3.2"/><path d="M8.8 7.5c0 3.6-1.3 5.2-2.6 6.2M15.2 7.5c0 3.6 1.3 5.2 2.6 6.2"/><path d="M5.5 21c.6-3.4 3.2-5.6 6.5-5.6s5.9 2.2 6.5 5.6"/>',
    home: '<path d="M3.5 11 12 3.8l8.5 7.2"/><path d="M5.8 9.3v11.2h12.4V9.3"/><path d="M12 17.6s-2.7-1.7-2.7-3.5a1.35 1.35 0 0 1 2.7-.5 1.35 1.35 0 0 1 2.7.5c0 1.8-2.7 3.5-2.7 3.5Z"/>',
    sofa: '<path d="M5 10.5V8.8A2.8 2.8 0 0 1 7.8 6h8.4A2.8 2.8 0 0 1 19 8.8v1.7"/><path d="M3 12.2a2 2 0 0 1 4 0V14h10v-1.8a2 2 0 0 1 4 0V18H3Z"/><path d="M5.5 18v2M18.5 18v2"/>',
    snow: '<path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5 4.2 16.5"/><path d="M9.6 4.6 12 6l2.4-1.4M9.6 19.4 12 18l2.4 1.4"/>',
    fan: '<circle cx="12" cy="12" r="1.6"/><path d="M12 10.4c-.2-3.2.9-6.4 3.3-6.4 2.1 0 2 2.7-.6 4.6"/><path d="M13.4 12.8c2.8 1.5 5 4.2 3.8 6.3-1 1.8-3.4.4-3.9-2.7"/><path d="M10.6 12.8c-2.7 1.6-6 2.2-7.2.1-1-1.8 1.4-3.2 4.5-2.1"/>',
    wa: '<path d="M4 20l1.2-3.8A8.2 8.2 0 1 1 8.1 19Z"/><path d="M9.2 8.2c-.3 2.9 2.7 6.6 6.2 6.8l1.1-1.4-1.9-1.1-.9.7a4.4 4.4 0 0 1-2.5-2.6l.7-.9-1-1.9Z"/>',
    phone: '<path d="M6.6 3.5h2.3l1.6 4.1-2.1 1.4a11.5 11.5 0 0 0 6.6 6.6l1.4-2.1 4.1 1.6v2.3a2.2 2.2 0 0 1-2.4 2.2A15.4 15.4 0 0 1 4.4 5.9a2.2 2.2 0 0 1 2.2-2.4Z"/>',
    pin: '<path d="M12 21s-6.8-6-6.8-11.2a6.8 6.8 0 0 1 13.6 0C18.8 15 12 21 12 21Z"/><circle cx="12" cy="9.8" r="2.4"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 1.9"/>',
    check: '<path d="M5 12.5 9.5 17 19 7.5"/>',
    heart: '<path d="M12 20s-7.5-4.6-7.5-10A4 4 0 0 1 12 7.7 4 4 0 0 1 19.5 10C19.5 15.4 12 20 12 20Z"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h11"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    play: '<path d="M8 5.5v13l10.5-6.5Z" fill="currentColor"/>',
    map: '<path d="M9 4.5 3.5 6.5v13L9 17.5l6 2 5.5-2v-13L15 6.5Z"/><path d="M9 4.5v13M15 6.5v13"/>',
    chat: '<path d="M5 18.5v-11A2.5 2.5 0 0 1 7.5 5h9A2.5 2.5 0 0 1 19 7.5v6a2.5 2.5 0 0 1-2.5 2.5H9.5Z"/><path d="M9 10.5h6M9 13h3.5"/>',
    sparkle: '<path d="M12 3.5c.7 3.8 2.2 5.4 6 6-3.8.7-5.3 2.2-6 6-.7-3.8-2.2-5.3-6-6 3.8-.6 5.3-2.2 6-6Z"/><path d="M18.5 15.5c.3 1.5.9 2.1 2.4 2.4-1.5.3-2.1.9-2.4 2.4-.3-1.5-.9-2.1-2.4-2.4 1.5-.3 2.1-.9 2.4-2.4Z"/>',
    handshake: '<path d="M3 8.5 6.5 6l4 2.5L14 6.5l3.5-.5L21 8.5"/><path d="M3 8.5v6l5.5 4 1.6-1.2 1.4 1 1.5-1.1 1.3.9 2-1.6-1.2-1M21 8.5v6l-3 2.2"/><path d="M10.5 8.5 8 11.2c.8.9 2.1 1 3 .2l2.2-1.9 4.3 4"/>'
  };
  const icon = (n, cls = '') =>
    `<svg class="i${cls ? ' ' + cls : ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${I[n] || ''}</svg>`;

  /* the logo's leaves and pink crescent, redrawn as decoration */
  const leaves = cls => `<svg class="leaves ${cls}" viewBox="0 0 220 170" aria-hidden="true" focusable="false">
    <path d="M10 160C18 100 62 62 136 56 126 112 78 152 10 160Z" fill="#2C9334"/><path d="M16 154C46 124 82 96 128 62" fill="none" stroke="#fff" stroke-opacity=".42" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M48 166c38-44 92-62 166-44-32 42-92 60-166 44Z" fill="#063F24"/><path d="M58 162c46-22 96-34 148-38" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M62 112C58 66 84 26 132 8c14 44-8 86-70 104Z" fill="#6DBE45"/><path d="M66 106c16-30 36-60 62-92" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="2.2" stroke-linecap="round"/>
  </svg>`;
  const crescent = () => `<svg class="crescent" viewBox="0 0 200 300" aria-hidden="true" focusable="false"><path d="M170 8C80 6 14 76 14 158s54 136 140 140C92 280 50 226 50 158 50 90 94 30 170 8Z" fill="#EE246B" fill-opacity=".9"/><path d="M150 24c10-8 24-10 30-2-6 6-18 8-30 2Z" fill="#B4154D"/></svg>`;

  /* ---------- small builders ---------- */
  function countLabel(v, s) {
    if (v === 'daily') return u('daily');
    if (v === 'asNeeded') return u('asNeeded');
    if (v === 'included') return u('included');
    if (typeof v === 'number') return u(s && s.unit === 'visit' ? (v === 1 ? 'nVisit1' : 'nVisits') : (v === 1 ? 'nSession1' : 'nSessions'), { n: v });
    return '';
  }
  function valueIn(p, id) {
    if (p.mother && id in p.mother) return p.mother[id];
    if (p.baby && id in p.baby) return p.baby[id];
    if (p.daily && p.daily.includes(id)) return 'daily';
    return null;
  }
  const faqList = ids => `<div class="faq">${ids.map(id => {
    const f = C.faq[id];
    return f ? `<details><summary><span>${t(f.q)}</span><span class="pm">${icon('plus')}</span></summary><p>${t(f.a)}</p></details>` : '';
  }).join('')}</div>`;
  const cta = () => `<section class="band cta"><div class="wrap cta-in">
    <div><h2>${t(C.home.ctaTitle)}</h2><p class="lead">${t(C.home.ctaText)}</p></div>
    <div class="ctas">${a('book', ue('book'), 'btn btn-primary')}${waLink(u('waGreeting'), ue('chatWa'), 'btn btn-quiet')}</div>
  </div></section>`;

  /* ---------- shared chrome ---------- */
  function header() {
    const nav = ['home', 'about', 'services', 'packages'].map(r =>
      `<a href="${ROUTES[r]}" data-link${S.route === r ? ' aria-current="page"' : ''}>${ue(r)}</a>`).join('');
    const sheetNav = ['home', 'about', 'services', 'packages', 'book'].map(r =>
      `<a href="${ROUTES[r]}" data-link${S.route === r ? ' aria-current="page"' : ''}>${ue(r)}</a>`).join('');
    return `<a class="skip" href="#main">${ue('skip')}</a>
<header class="hdr" id="hdr"><div class="hdr-in">
  <a class="brand" href="/" data-link aria-label="Al Khair Mother &amp; Baby Care">
    <img src="/assets/img/mark-240.webp" width="240" height="190" alt="">
    <span class="brand-t"><b>Al Khair</b><small>Mother &amp; Baby Care</small></span>
  </a>
  <nav class="nav" aria-label="${ue('navLabel')}">${nav}</nav>
  <div class="lang" role="group" aria-label="${ue('langLabel')}"><button type="button" data-set-lang="en" lang="en" aria-pressed="${lang === 'en'}">EN</button><button type="button" data-set-lang="ml" lang="ml" aria-pressed="${lang === 'ml'}">മല</button></div>
  <a class="btn btn-primary btn-sm hdr-book" href="/book" data-link>${ue('bookShort')}</a>
  <button class="menu-btn" type="button" aria-expanded="false" aria-controls="sheet" data-menu>${icon('menu', 'i-open')}${icon('close', 'i-close')}<span class="sr">${ue('menu')}</span></button>
</div></header>
<div class="sheet" id="sheet" hidden>
  <nav class="sheet-nav" aria-label="${ue('navLabel')}">${sheetNav}</nav>
  <div class="sheet-cta">${waLink(u('waGreeting'), ue('chatWa'))}${telLink()}</div>
  <p class="sheet-note">${icon('pin')}<span>${t(C.contact.centre.short)}</span></p>
</div>`;
  }

  function footer() {
    const c = C.contact;
    return `<footer class="ftr"><div class="ftr-in">
  <div class="ftr-brand"><span class="medal"><img src="/assets/img/logo-full.webp" width="638" height="556" alt="Al Khair Mother and Baby Care LLP" loading="lazy"></span>
    <p>${ue('footerAbout')}</p><p class="tagline">${ue('footerTag')}</p></div>
  <div><h2 class="ftr-h">${ue('quickLinks')}</h2><ul class="ftr-links">${['home', 'about', 'services', 'packages', 'book'].map(r => `<li>${a(r, ue(r))}</li>`).join('')}</ul></div>
  <div><h2 class="ftr-h">${ue('reachUs')}</h2><ul class="ftr-links">
    <li><a href="tel:${c.phone}">${icon('phone')}<span>${esc(c.phoneDisplay)}</span></a></li>
    <li><a href="${esc(wa(u('waGreeting')))}" target="_blank" rel="noopener">${icon('wa')}<span>${ue('whatsapp')}</span></a></li>
    <li class="muted">${icon('clock')}<span>${t(c.hours)}</span></li></ul></div>
  <div><h2 class="ftr-h">${t(c.centre.title)}</h2><p class="addr">${t(c.centre.lines)}</p>
    <h2 class="ftr-h">${t(c.office.title)}</h2><p class="addr">${t(c.office.lines)}</p>
    <p><a class="text-link ftr-partner" href="${esc(wa(u('waPartner'), c.partnerWhatsapp))}" target="_blank" rel="noopener">${ue('partner')}</a></p></div>
</div>
<div class="ftr-base"><p>© ${new Date().getFullYear()} ${esc(c.legal)}. ${ue('rights')}</p><p class="demo">${ue('demoNote')}</p><p>${ue('madeBy')}</p></div></footer>`;
  }

  function bar() {
    let main;
    if (S.route === 'packages') {
      const p = pkgById(S.pkg);
      main = waLink(pkMsg(p, stayById(S.stay)), ue('barPkg', { n: p.days }));
    } else {
      main = waLink(u('waGreeting'), ue('barWa'));
    }
    const msg = S.route === 'packages' ? pkMsg(pkgById(S.pkg), stayById(S.stay)) : u('waGreeting');
    return `<div class="bar" id="bar">${main}${telLink()}</div>
<a class="fab" id="fab" href="${esc(wa(msg))}" target="_blank" rel="noopener" aria-label="${ue('chatWa')}">${icon('wa')}</a>`;
  }

  /* ---------- pages ---------- */
  function home() {
    const H = C.home;
    const row = id => { const s = svc(id); return `<li><span class="ic">${icon(s.icon)}</span><span><b>${t(s.name)}</b><span>${t(s.text)}</span></span></li>`; };
    return `
<section class="hero"><div class="hero-in">
  <p class="loc">${icon('pin')}<span>${t(H.loc)}</span></p>
  <h1 id="page-title" tabindex="-1">${t(H.title)}</h1>
  <div class="hero-art">${crescent()}<div class="arch hero-arch"><img src="/assets/img/centre-arch.webp" width="576" height="720" alt="${t(H.heroAlt)}" fetchpriority="high"></div>${leaves('leaves-hero')}<div class="seal" aria-hidden="true"><span>${ue('openingSoon')}<br>${ue('openingSoon2')}</span></div></div>
  <div class="hero-body"><p class="lead">${t(H.lead)}</p>
    <div class="ctas">${a('packages', ue('seePackages'), 'btn btn-primary')}${waLink(u('waGreeting'), ue('chatWa'), 'btn btn-quiet')}</div></div>
</div></section>

<section class="band band-trust" aria-labelledby="h-trust"><div class="wrap">
  <h2 class="sr" id="h-trust">${ue('trustTitle')}</h2>
  <ul class="trust">${H.trust.map(x => `<li><span class="ic">${icon(x.icon)}</span><h3>${t(x.title)}</h3><p>${t(x.text)}</p></li>`).join('')}</ul>
</div></section>

<section class="band band-blush" aria-labelledby="h-pk"><div class="wrap">
  <div class="sec-head"><h2 id="h-pk">${t(H.pkTitle)}</h2><p>${t(H.pkText)}</p></div>
  <div class="pk-row">${C.packages.map(p => `<a class="pk-card${p.recommended ? ' is-rec' : ''}" href="${href('packages', '?d=' + p.id)}" data-link>
    <span class="pk-arch"><span class="pk-n">${p.days}</span><span class="pk-u">${ue('days')}</span></span>
    <span class="pk-body">${p.recommended ? `<span class="badge">${icon('heart')}${ue('recommended')}</span>` : ''}<span class="pk-name">${t(p.name)}</span><span class="pk-tag">${t(p.tagline)}</span><span class="text-link">${ue('whatsIncluded')}</span></span></a>`).join('')}</div>
  <p class="sec-more">${a('packages', ue('comparePackages'), 'text-link')}</p>
</div></section>

<section class="band" aria-labelledby="h-day"><div class="wrap day-wrap">
  <div class="sec-head"><h2 id="h-day">${t(H.dayTitle)}</h2><p>${t(H.dayText)}</p></div>
  <ol class="day">${H.day.map(d => `<li><span class="day-t"><span class="day-h">${esc(d.time)}</span><span class="day-ap">${t(d.ampm)}</span></span><span class="day-c"><b>${t(d.title)}</b><span>${t(d.text)}</span></span></li>`).join('')}</ol>
</div></section>

<section class="band band-blush" aria-labelledby="h-both"><div class="wrap">
  <div class="sec-head"><h2 id="h-both">${t(H.bothTitle)}</h2><p>${t(H.bothText)}</p></div>
  <div class="both">
    <div><h3 class="list-h">${icon('heart')}${ue('forYou')}</h3><ul class="rows">${H.bothMother.map(row).join('')}</ul></div>
    <div><h3 class="list-h">${icon('baby')}${ue('forBaby')}</h3><ul class="rows">${H.bothBaby.map(row).join('')}</ul></div>
  </div>
  <p class="sec-more">${a('services', t(H.allTherapies), 'text-link')}</p>
</div></section>

<section class="band" aria-labelledby="h-rise"><div class="wrap rise">
  <div class="rise-art"><div class="arch arch-tall"><video muted loop playsinline preload="none" poster="/assets/img/centre-tall.webp" data-src="/assets/media/rise.mp4" aria-label="${ue('riseVideoLabel')}"></video><button class="play" type="button" hidden>${icon('play')}<span class="sr">${ue('playVideo')}</span></button></div>${leaves('leaves-rise')}<p class="cap">${ue('visualisation')}</p></div>
  <div class="rise-text"><h2 id="h-rise">${t(H.riseTitle)}</h2><p class="lead">${t(H.riseText)}</p>
    <p class="addr-line">${icon('pin')}<span>${t(C.contact.centre.lines)}</span></p>
    <div class="ctas">${a('book', ue('preBook'), 'btn btn-primary')}<a class="btn btn-quiet" href="${esc(C.contact.centre.maps)}" target="_blank" rel="noopener">${icon('map')}<span>${ue('getDirections')}</span></a></div></div>
</div></section>

<section class="band band-blush" aria-labelledby="h-stays"><div class="wrap">
  <div class="sec-head"><h2 id="h-stays">${t(H.staysTitle)}</h2><p>${t(H.staysText)}</p></div>
  <ul class="stays">${C.stays.map(s => `<li class="stay"><span class="ic">${icon(s.icon)}</span><h3>${t(s.name)}</h3><p>${t(s.text)}</p></li>`).join('')}</ul>
</div></section>

<section class="band band-forest" aria-labelledby="h-app"><div class="wrap app">
  <div class="app-text"><span class="soon">${ue('comingSoon')}</span><h2 id="h-app">${t(H.appTitle)}</h2><p class="lead">${t(H.appText)}</p>
    <ul class="feat">${H.appFeatures.map(f => `<li><span class="ic">${icon(f.icon)}</span><span><b>${t(f.title)}</b><span>${t(f.text)}</span></span></li>`).join('')}</ul></div>
  <div class="app-art" aria-hidden="true">${phone()}</div>
</div></section>

<section class="band" aria-labelledby="h-faq"><div class="wrap faq-wrap">
  <div class="sec-head"><h2 id="h-faq">${ue('faqTitle')}</h2></div>${faqList(H.faq)}
</div></section>
${cta()}`;
  }

  function phone() {
    const P = C.home.phone;
    return `<div class="phone"><div class="screen">
  <div class="scr-top"><img src="/assets/img/mark-240.webp" alt="" width="240" height="190" loading="lazy"><span class="scr-day">${t(P.day)}</span></div>
  <p class="scr-hello">${t(P.hello)}</p>
  <div class="scr-prog"><span style="width:${(12 / 28 * 100).toFixed(1)}%"></span></div>
  <p class="scr-h">${t(P.today)}</p>
  <ul class="scr-list">${P.items.map(i => `<li class="${i.done ? 'done' : ''}"><span class="scr-t">${esc(i.time)}</span><span class="scr-l">${t(i.label)}</span><span class="scr-c">${i.done ? icon('check') : ''}</span></li>`).join('')}</ul>
  <p class="scr-h">${t(P.baby)}</p>
  <div class="scr-stats">${P.stats.map(s => `<span><b>${esc(s.v)}</b>${t(s.l)}</span>`).join('')}</div>
  <div class="scr-note">${icon('chat')}<span><b>${t(P.note.title)}</b>${t(P.note.text)}</span></div>
</div></div>`;
  }

  function packages() {
    const P = C.pk, p = pkgById(S.pkg), s = stayById(S.stay);
    return `
<section class="page-hero"><div class="wrap">
  <h1 id="page-title" tabindex="-1">${t(P.title)}</h1><p class="lead">${t(P.lead)}</p>
  <div class="pk-tabs" role="tablist" aria-label="${ue('howManyDays')}">${C.packages.map(x => `<button type="button" role="tab" class="pk-tab" id="tab-${x.id}" data-pkg="${x.id}" aria-controls="pk-panel" aria-selected="${x.id === p.id}" tabindex="${x.id === p.id ? 0 : -1}"><span class="pk-n">${x.days}</span><span class="pk-u">${ue('days')}</span>${x.recommended ? `<span class="pk-rec" aria-hidden="true">${icon('heart')}</span>` : ''}<span class="sr">${t(x.name)}</span></button>`).join('')}</div>
</div></section>
<section class="band band-flush"><div class="wrap"><div class="pk-panel" id="pk-panel" role="tabpanel" aria-labelledby="tab-${p.id}">${pkPanel(p, s)}</div></div></section>
<section class="band band-blush" aria-labelledby="h-cmp"><div class="wrap"><div class="sec-head"><h2 id="h-cmp">${ue('comparePackages')}</h2><p>${ue('compareNote')}</p></div>${compare()}</div></section>
<section class="band" aria-labelledby="h-inc"><div class="wrap"><div class="sec-head"><h2 id="h-inc">${t(P.includesTitle)}</h2></div>
  <ul class="incl">${P.includes.map(x => `<li>${icon('check')}<span>${t(x)}</span></li>`).join('')}</ul></div></section>
<section class="band band-blush" aria-labelledby="h-faq"><div class="wrap faq-wrap"><div class="sec-head"><h2 id="h-faq">${ue('faqTitle')}</h2></div>${faqList(P.faq)}</div></section>
${cta()}`;
  }

  function pkPanel(p, s) {
    const price = C.settings.showPrices && p.tariff && p.tariff[s.id];
    const rows = obj => Object.entries(obj).map(([id, v]) => { const x = svc(id); return `<li><span>${t(x.name)}</span><span class="cnt">${esc(countLabel(v, x))}</span></li>`; }).join('');
    return `<div class="pk-head">
    ${p.recommended ? `<span class="badge">${icon('heart')}${ue('recommended')}</span>` : ''}
    <h2>${t(p.name)} <span class="pk-days">${ue('nDays', { n: p.days })}</span></h2>
    <p class="pk-tagline">${t(p.tagline)}</p>
    <p class="best">${icon('heart')}<span><b>${ue('bestFor')}</b> ${t(p.bestFor)}</span></p>
  </div>
  <fieldset class="stay-pick"><legend>${ue('whereStay')}</legend>
    <div class="chips">${C.stays.map(x => `<label class="chip"><input type="radio" name="stay" value="${x.id}"${x.id === s.id ? ' checked' : ''}><span>${icon(x.icon)}${t(x.name)}</span></label>`).join('')}</div>
    <p class="stay-desc">${t(s.text)}</p></fieldset>
  <div class="tariff"><div class="tariff-t"><span class="lbl">${ue('tariff')}</span>${price
      ? `<span class="price">₹${Number(price).toLocaleString('en-IN')}</span><span class="per">${ue('perStay')}</span>`
      : `<span class="price-note">${ue('tariffOnWa')}</span>`}</div>${waLink(pkMsg(p, s), ue('askTariff'))}</div>
  <div class="plan">
    <div><h3 class="list-h">${icon('heart')}${ue('forYou')}</h3><ul class="plan-list">${rows(p.mother)}</ul></div>
    <div><h3 class="list-h">${icon('baby')}${ue('forBaby')}</h3><ul class="plan-list">${rows(p.baby)}</ul>
      <h3 class="list-h mt">${icon('clock')}${ue('everyDay')}</h3><ul class="checks">${p.daily.map(id => `<li>${icon('check')}<span>${t(svc(id).name)}</span></li>`).join('')}</ul></div>
  </div>
  <p class="fine">${ue('countsNote')}</p>`;
  }

  function compare() {
    const P = C.packages;
    const head = `<tr><th scope="col">${ue('therapy')}</th>${P.map(p => `<th scope="col"${p.recommended ? ' class="rec"' : ''}><span class="th-n">${p.days}</span> ${ue('days')}</th>`).join('')}</tr>`;
    const body = C.pk.compareRows.map(id => {
      const s = svc(id);
      return `<tr><th scope="row">${t(s.name)}</th>${P.map(p => {
        const v = valueIn(p, id);
        const cell = v == null
          ? `<span aria-hidden="true" class="none">–</span><span class="sr">${ue('notIncluded')}</span>`
          : esc(typeof v === 'number' ? String(v) : countLabel(v, s));
        return `<td${p.recommended ? ' class="rec"' : ''}>${cell}</td>`;
      }).join('')}</tr>`;
    }).join('');
    return `<p class="swipe-hint">${ue('swipeHint')}</p><div class="tbl" tabindex="0" role="region" aria-labelledby="h-cmp"><table class="cmp"><thead>${head}</thead><tbody>${body}</tbody></table></div>`;
  }

  function services() {
    const P = C.svcPage;
    const list = C.services.filter(s => S.filter === 'all' || s.cat === S.filter);
    const other = lang === 'en' ? 'ml' : 'en';
    const card = s => {
      const inP = C.packages.filter(p => valueIn(p, s.id) != null).map(p => p.days);
      return `<article class="svc"><div class="svc-top"><span class="ic">${icon(s.icon)}</span><div><h2 class="svc-h">${t(s.name)}</h2><p class="svc-alt" lang="${other}">${esc(s.name[other])}</p></div></div>
  <p class="svc-p">${t(s.text)}</p>
  <div class="tags">${inP.length ? `<span class="tag">${ue('inPackages', { list: inP.join(', ') })}</span>` : ''}${s.alone ? `<span class="tag tag-solo">${ue('bookAlone')}</span>` : ''}</div>
  <a class="ask" href="${esc(wa(u('waService', { service: tr(s.name) })))}" target="_blank" rel="noopener">${icon('wa')}<span>${ue('askAbout')}</span></a></article>`;
    };
    return `<section class="page-hero"><div class="wrap"><h1 id="page-title" tabindex="-1">${t(P.title)}</h1><p class="lead">${t(P.lead)}</p>
  <div class="filters" role="group" aria-label="${ue('filterLabel')}">${C.serviceCats.map(c => `<button type="button" class="filter" data-filter="${c.id}" aria-pressed="${S.filter === c.id}">${t(c.name)}</button>`).join('')}</div></div></section>
<section class="band band-flush"><div class="wrap"><div class="svc-grid">${list.map(card).join('')}</div>
  <p class="note">${icon('steth')}<span>${t(P.note)}</span></p></div></section>
${cta()}`;
  }

  function about() {
    const A = C.about, c = C.contact;
    return `<section class="page-hero about-hero"><div class="wrap about-top">
  <div class="about-text"><h1 id="page-title" tabindex="-1">${t(A.title)}</h1><p class="lead">${t(A.lead)}</p>${A.story.map(p => `<p class="story">${t(p)}</p>`).join('')}</div>
  <div class="about-art"><div class="arch arch-tall"><img src="/assets/img/centre-tall.webp" width="576" height="960" alt="${t(C.home.heroAlt)}"></div>${leaves('leaves-about')}<p class="cap">${ue('visualisation')}</p></div>
</div></section>
<section class="band band-flush" aria-labelledby="h-steps"><div class="wrap"><div class="sec-head"><h2 id="h-steps">${t(A.stepsTitle)}</h2></div>
  <ol class="steps">${A.steps.map((s, i) => `<li><span class="step-n">${i + 1}</span><h3>${t(s.title)}</h3><p>${t(s.text)}</p></li>`).join('')}</ol></div></section>
<section class="band band-blush" aria-labelledby="h-prom"><div class="wrap"><div class="sec-head"><h2 id="h-prom">${t(A.promisesTitle)}</h2></div>
  <ul class="promises">${A.promises.map(x => `<li><span class="ic">${icon(x.icon)}</span><h3>${t(x.title)}</h3><p>${t(x.text)}</p></li>`).join('')}</ul></div></section>
<section class="band" aria-labelledby="h-team"><div class="wrap"><div class="sec-head"><h2 id="h-team">${t(A.teamTitle)}</h2><p>${t(A.teamNote)}</p></div>
  <ul class="team">${A.team.map(x => `<li><span class="ic">${icon(x.icon)}</span><div><h3>${t(x.title)}</h3><p>${t(x.text)}</p></div></li>`).join('')}</ul></div></section>
<section class="band band-blush" aria-labelledby="h-place"><div class="wrap"><div class="sec-head"><h2 id="h-place">${t(A.placeTitle)}</h2></div><div class="places">
  <div class="place"><span class="ic">${icon('pin')}</span><h3>${t(c.centre.title)}</h3><p>${t(c.centre.lines)}</p><a class="text-link" href="${esc(c.centre.maps)}" target="_blank" rel="noopener">${ue('getDirections')}</a></div>
  <div class="place"><span class="ic">${icon('home')}</span><h3>${t(c.office.title)}</h3><p>${t(c.office.lines)}</p><a class="text-link" href="tel:${c.phone}">${esc(c.phoneDisplay)}</a></div>
</div></div></section>
<section class="band band-forest" aria-labelledby="h-partner"><div class="wrap partner"><div><h2 id="h-partner">${t(A.partnerTitle)}</h2><p class="lead">${t(A.partnerText)}</p></div>
  <div class="partner-cta">${waLink(u('waPartner'), t(A.partnerCta), 'btn btn-light', c.partnerWhatsapp)}<p class="partner-nums">${c.partnerPhones.map(n => `<a href="tel:${n.replace(/\s/g, '')}">${esc(n)}</a>`).join('')}</p></div></div></section>
${cta()}`;
  }

  function book() {
    const B = C.bookPage, c = C.contact;
    return `<section class="page-hero"><div class="wrap"><h1 id="page-title" tabindex="-1">${t(B.title)}</h1><p class="lead">${t(B.lead)}</p></div></section>
<section class="band band-flush"><div class="wrap book">
  <div class="book-form" id="book-box">${S.booked ? bookDone() : bookForm()}</div>
  <aside class="book-side">
    <div><h2 class="h-side">${ue('nextTitle')}</h2>
    <ol class="next">${B.next.map((n, i) => `<li><span class="step-n">${i + 1}</span><div><h3>${t(n.title)}</h3><p>${t(n.text)}</p></div></li>`).join('')}</ol></div>
    <div class="contact-card"><h2 class="h-side">${ue('callUs')}</h2><p class="big-num"><a href="tel:${c.phone}">${esc(c.phoneDisplay)}</a></p>
      <p class="muted">${icon('clock')}<span>${t(c.hours)}</span></p>
      <div class="ctas">${waLink(u('waGreeting'), ue('chatWa'))}${telLink()}</div>
      <p class="addr-sm">${icon('pin')}<span>${t(c.centre.short)}</span></p></div>
  </aside>
</div></section>`;
  }

  function bookForm() {
    const opt = (v, label, sel) => `<option value="${esc(v)}"${sel ? ' selected' : ''}>${label}</option>`;
    const pre = new URLSearchParams(location.search).get('d');
    const prePkg = C.packages.some(p => p.id === pre) ? pre : '';
    return `<form id="book-form" novalidate>
  <div class="field"><label for="f-name">${ue('fName')}</label><input id="f-name" name="name" autocomplete="name" required aria-describedby="e-name"><p class="err" id="e-name" hidden></p></div>
  <div class="field"><label for="f-phone">${ue('fPhone')}</label><div class="tel-row"><span class="cc" aria-hidden="true">+91</span><input id="f-phone" name="phone" type="tel" inputmode="numeric" autocomplete="tel-national" maxlength="17" required aria-describedby="h-phone e-phone"></div><p class="hint" id="h-phone">${ue('fPhoneHint')}</p><p class="err" id="e-phone" hidden></p></div>
  <fieldset class="field"><legend>${ue('fStage')}</legend><div class="seg"><label><input type="radio" name="stage" value="expecting" checked><span>${ue('fExpecting')}</span></label><label><input type="radio" name="stage" value="delivered"><span>${ue('fDelivered')}</span></label></div></fieldset>
  <div class="field"><label for="f-date" id="l-date">${ue('fDue')}</label><input id="f-date" name="date" type="date"></div>
  <div class="field-row">
    <div class="field"><label for="f-pkg">${ue('fPackage')}</label><select id="f-pkg" name="pkg">${opt('', ue('fNotSure'), !prePkg)}${C.packages.map(p => opt(p.id, `${t(p.name)}, ${ue('nDays', { n: p.days })}`, p.id === prePkg)).join('')}</select></div>
    <div class="field"><label for="f-stay">${ue('fStay')}</label><select id="f-stay" name="stay">${opt('', ue('fNotSure'), true)}${C.stays.map(s => opt(s.id, t(s.name))).join('')}</select></div>
  </div>
  <div class="field"><label for="f-place">${ue('fPlace')}</label><input id="f-place" name="place" autocomplete="address-level2" placeholder="${ue('fPlaceHint')}"></div>
  <div class="field"><label for="f-msg">${ue('fMsg')} <span class="opt">(${ue('fOptional')})</span></label><textarea id="f-msg" name="msg" rows="3"></textarea></div>
  <div class="field"><label class="check"><input type="checkbox" name="consent" id="f-consent" aria-describedby="e-consent"><span>${ue('fConsent')}</span></label><p class="err" id="e-consent" hidden></p></div>
  <p class="privacy">${ue('fPrivacy')}</p>
  <button class="btn btn-primary btn-wide" type="submit">${icon('wa')}<span>${ue('fSubmit')}</span></button>
</form>`;
  }

  function bookDone() {
    return `<div class="done" role="status"><span class="done-ic">${icon('check')}</span><h2 tabindex="-1">${ue('doneTitle')}</h2><p>${ue('doneText')}</p>
  <div class="ctas"><a class="btn btn-primary" href="${esc(S.booked)}" target="_blank" rel="noopener">${icon('wa')}<span>${ue('doneAgain')}</span></a><button class="btn btn-quiet" type="button" data-reset>${ue('doneNew')}</button></div></div>`;
  }

  function notfound() {
    return `<section class="page-hero nf"><div class="wrap"><h1 id="page-title" tabindex="-1">${ue('notFoundTitle')}</h1><p class="lead">${ue('notFoundText')}</p>
  <div class="ctas">${a('home', ue('goHome'), 'btn btn-primary')}${waLink(u('waGreeting'), ue('chatWa'), 'btn btn-quiet')}</div></div></section>`;
  }

  const PAGES = { home, about, services, packages, book, notfound };

  /* ---------- render & navigation ---------- */
  function render(keepScroll) {
    const y = window.scrollY;
    document.documentElement.lang = lang;
    document.documentElement.dataset.lang = lang;
    app.innerHTML = header() + `<main id="main">${PAGES[S.route]()}</main>` + footer() + bar();
    const m = C.meta[S.route] || C.meta.home;
    document.title = tr(m.title);
    const d = document.querySelector('meta[name="description"]');
    if (d && tr(m.desc)) d.setAttribute('content', tr(m.desc));
    onScroll();
    bindVideos();
    if (keepScroll) window.scrollTo(0, y);
  }

  function go(url, push) {
    const next = new URL(url, location.href);
    const route = BY_PATH[cleanPath(next.pathname)];
    if (!route || next.origin !== location.origin) { location.href = next.href; return; }
    if (push !== false) history.pushState(null, '', next.pathname + next.search + next.hash);
    const q = next.searchParams;
    S.route = route;
    if (route === 'packages') { S.pkg = pickPkg(q.get('d')); if (q.get('s')) S.stay = pickStay(q.get('s')); }
    if (route === 'services') S.filter = pickFilter(q.get('c'));
    if (route !== 'book') S.booked = null;
    document.body.classList.remove('menu-open');
    render();
    const target = next.hash && document.getElementById(next.hash.slice(1));
    if (target) target.scrollIntoView(); else window.scrollTo(0, 0);
    const h = document.getElementById('page-title');
    if (h && push !== false) h.focus({ preventScroll: true });
  }

  function replaceQuery(changes) {
    const url = new URL(location.href);
    Object.entries(changes).forEach(([k, v]) => (v == null ? url.searchParams.delete(k) : url.searchParams.set(k, v)));
    history.replaceState(null, '', url.pathname + url.search + url.hash);
  }

  function setLang(v) {
    if (v === lang || (v !== 'en' && v !== 'ml')) return;
    lang = v; saveLang(v); replaceQuery({ lang: null });
    render(true);
    const b = document.querySelector(`[data-set-lang="${v}"]`);
    if (b) b.focus({ preventScroll: true });
  }

  function toggleMenu(force) {
    const sheet = document.getElementById('sheet'), btn = document.querySelector('[data-menu]');
    if (!sheet || !btn) return;
    const open = typeof force === 'boolean' ? force : sheet.hidden;
    sheet.hidden = !open;
    btn.setAttribute('aria-expanded', String(open));
    btn.querySelector('.sr').textContent = u(open ? 'close' : 'menu');
    document.body.classList.toggle('menu-open', open);
    if (open) { const f = sheet.querySelector('a'); if (f) f.focus(); }
  }

  function selectPkg(id, focusTab) {
    if (!pkgById(id)) return;
    S.pkg = id; replaceQuery({ d: id });
    document.querySelectorAll('.pk-tab').forEach(b => {
      const on = b.dataset.pkg === id;
      b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1;
    });
    const panel = document.getElementById('pk-panel');
    panel.setAttribute('aria-labelledby', 'tab-' + id);
    panel.innerHTML = pkPanel(pkgById(id), stayById(S.stay));
    if (!REDUCED) { panel.classList.remove('swap'); void panel.offsetWidth; panel.classList.add('swap'); }
    refreshBar();
    if (focusTab) document.getElementById('tab-' + id).focus();
  }
  function refreshBar() {
    const b = document.getElementById('bar'), f = document.getElementById('fab');
    if (!b) return;
    const tmp = document.createElement('div'); tmp.innerHTML = bar();
    b.replaceWith(tmp.firstElementChild);
    if (f) f.replaceWith(tmp.lastElementChild);
  }

  /* ---------- booking form ---------- */
  function setErr(form, name, msg, bad) {
    const input = form.querySelector(`[name="${name}"]`), el = form.querySelector('#e-' + name);
    if (!input || !el) return;
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    el.textContent = msg; el.hidden = !msg;
    if (msg) bad.push(input);
  }
  function fmtDate(v) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v);
    if (!m) return '';
    const dt = new Date(+m[1], +m[2] - 1, +m[3]);
    try { return dt.toLocaleDateString(lang === 'ml' ? 'ml-IN' : 'en-IN', { day: 'numeric', month: 'long', year: 'numeric' }); }
    catch (e) { return `${m[3]}/${m[2]}/${m[1]}`; }
  }
  function onBook(form) {
    const d = new FormData(form);
    const name = String(d.get('name') || '').trim();
    let phone = String(d.get('phone') || '').replace(/\D/g, '');
    if (phone.length === 12 && phone.startsWith('91')) phone = phone.slice(2);
    if (phone.length === 11 && phone.startsWith('0')) phone = phone.slice(1);
    const bad = [];
    setErr(form, 'name', name ? '' : u('errName'), bad);
    setErr(form, 'phone', /^[6-9]\d{9}$/.test(phone) ? '' : u('errPhone'), bad);
    setErr(form, 'consent', d.get('consent') ? '' : u('errConsent'), bad);
    if (bad.length) { bad[0].focus(); return; }

    const date = fmtDate(String(d.get('date') || ''));
    const delivered = d.get('stage') === 'delivered';
    const status = delivered ? (date ? u('msgDelivered', { date }) : u('msgDeliveredNoDate')) : (date ? u('msgExpecting', { date }) : u('msgExpectingNoDate'));
    const p = pkgById(String(d.get('pkg') || '')), s = stayById(String(d.get('stay') || ''));
    const lines = [u('msgIntro'), '', `${u('msgName')}: ${name}`, `${u('msgPhone')}: +91 ${phone.slice(0, 5)} ${phone.slice(5)}`, `${u('msgStatus')}: ${status}`];
    if (p) lines.push(`${u('msgPackage')}: ${tr(p.name)} (${u('nDays', { n: p.days })})`);
    if (s) lines.push(`${u('msgStay')}: ${tr(s.name)}`);
    const place = String(d.get('place') || '').trim(); if (place) lines.push(`${u('msgPlace')}: ${place}`);
    const note = String(d.get('msg') || '').trim(); if (note) lines.push(`${u('msgNote')}: ${note}`);
    lines.push(`${u('msgLang')}: ${u('msgLangVal')}`);

    const link = wa(lines.join('\n'));
    S.booked = link;
    const box = document.getElementById('book-box');
    box.innerHTML = bookDone();
    const h = box.querySelector('h2'); if (h) h.focus();
    if (mq('(pointer: coarse)')) { location.href = link; return; }
    const w = window.open(link, '_blank');
    if (w) w.opener = null; else location.href = link;
  }

  /* ---------- video: load and play only when on screen ---------- */
  let io = null;
  function loadVideo(v) { if (!v.getAttribute('src')) v.src = v.dataset.src; }
  function bindVideos() {
    if (io) { io.disconnect(); io = null; }
    const vids = document.querySelectorAll('video[data-src]');
    if (!vids.length) return;
    if (REDUCED || SAVE_DATA || !('IntersectionObserver' in window)) {
      vids.forEach(v => { const b = v.parentElement.querySelector('.play'); if (b) b.hidden = false; });
      return;
    }
    io = new IntersectionObserver(entries => entries.forEach(en => {
      const v = en.target;
      if (en.isIntersecting) { loadVideo(v); const pr = v.play(); if (pr && pr.catch) pr.catch(() => { const b = v.parentElement.querySelector('.play'); if (b) b.hidden = false; }); }
      else if (!v.paused) v.pause();
    }), { threshold: 0.35 });
    vids.forEach(v => io.observe(v));
  }

  function onScroll() {
    const h = document.getElementById('hdr');
    if (h) h.classList.toggle('scrolled', window.scrollY > 4);
  }

  /* ---------- events (delegated once) ---------- */
  document.addEventListener('click', e => {
    const link = e.target.closest('a[data-link]');
    if (link) {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault(); go(link.getAttribute('href')); return;
    }
    const lb = e.target.closest('[data-set-lang]');
    if (lb) { setLang(lb.dataset.setLang); return; }
    if (e.target.closest('[data-menu]')) { toggleMenu(); return; }
    const tab = e.target.closest('[data-pkg]');
    if (tab) { selectPkg(tab.dataset.pkg, false); return; }
    const flt = e.target.closest('[data-filter]');
    if (flt) {
      S.filter = flt.dataset.filter; replaceQuery({ c: S.filter === 'all' ? null : S.filter });
      render(true);
      const b = document.querySelector(`[data-filter="${S.filter}"]`); if (b) b.focus({ preventScroll: true });
      return;
    }
    if (e.target.closest('[data-reset]')) {
      S.booked = null;
      const box = document.getElementById('book-box'); box.innerHTML = bookForm();
      const f = box.querySelector('input'); if (f) f.focus();
      return;
    }
    const play = e.target.closest('.play');
    if (play) {
      const v = play.parentElement.querySelector('video');
      loadVideo(v); v.controls = true; const pr = v.play(); if (pr && pr.catch) pr.catch(() => {});
      play.hidden = true;
    }
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && document.body.classList.contains('menu-open')) {
      toggleMenu(false); const b = document.querySelector('[data-menu]'); if (b) b.focus(); return;
    }
    const tab = e.target.closest && e.target.closest('.pk-tab');
    if (tab && ['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) {
      e.preventDefault();
      const ids = C.packages.map(p => p.id), i = ids.indexOf(tab.dataset.pkg);
      const n = e.key === 'Home' ? 0 : e.key === 'End' ? ids.length - 1 : (i + (e.key === 'ArrowRight' ? 1 : -1) + ids.length) % ids.length;
      selectPkg(ids[n], true);
    }
  });

  document.addEventListener('change', e => {
    const el = e.target;
    if (el.matches('#pk-panel input[name="stay"]')) {
      S.stay = el.value; replaceQuery({ s: S.stay });
      const panel = document.getElementById('pk-panel');
      panel.innerHTML = pkPanel(pkgById(S.pkg), stayById(S.stay));
      const r = panel.querySelector(`input[name="stay"][value="${S.stay}"]`); if (r) r.focus({ preventScroll: true });
      refreshBar();
    } else if (el.matches('input[name="stage"]')) {
      const l = document.getElementById('l-date'); if (l) l.textContent = u(el.value === 'delivered' ? 'fBorn' : 'fDue');
    }
  });

  document.addEventListener('submit', e => {
    if (e.target && e.target.id === 'book-form') { e.preventDefault(); onBook(e.target); }
  });

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('popstate', () => go(location.href, false));

  render();
  if (location.hash) { const el = document.getElementById(location.hash.slice(1)); if (el) el.scrollIntoView(); }
})();
