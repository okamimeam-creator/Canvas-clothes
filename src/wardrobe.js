/* WardrobeRackShowcase: hanging-rack garment browser built from the site's own catalog.
   Bundled with esbuild into wardrobe.bundle.js (keeps the strict CSP: script-src 'self'). */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const pad2 = (n) => String(n).padStart(2, '0');
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

/* ---------- Lenis momentum scrolling (page level) ---------- */
let lenis = null;
function initLenis() {
  if (reduce) return;
  lenis = new Lenis({ lerp: 0.1, anchors: { offset: -72 } });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

/* ---------- Data: everything comes from the site's catalog ---------- */
const SIZES = ['XS', 'S', 'M', 'L', 'XL'];
const sizeFor = {};
const getSize = (p) => sizeFor[p.id] || 'M';

function specsFor(piece) {
  const colorGroup = window.CC?.getDenimColor ? cap(window.CC.getDenimColor(piece)) : '';
  return [
    ['MATERIAL', `Denim · ${piece.medium || 'Hand-painted'}`],
    ['COLOR', piece.wash ? `${piece.wash}${colorGroup ? ` (${colorGroup})` : ''}` : colorGroup || 'Denim']
  ];
}

function syncSizeChips() {
  document.querySelectorAll('.wr-size-chip').forEach((b) => {
    const on = sizeFor[b.dataset.id] ? sizeFor[b.dataset.id] === b.dataset.size : b.dataset.size === 'M';
    b.classList.toggle('is-selected', on);
    b.setAttribute('aria-checked', String(on));
  });
}

function sizePicker(piece, openChart) {
  const wrap = el('div', 'wr-size');
  const group = el('div', 'wr-size-chips');
  group.setAttribute('role', 'radiogroup');
  group.setAttribute('aria-label', `Size for ${piece.title}`);
  SIZES.forEach((s) => {
    const b = el('button', 'wr-size-chip', s);
    b.type = 'button';
    b.setAttribute('role', 'radio');
    b.dataset.size = s;
    b.dataset.id = piece.id;
    b.addEventListener('click', () => { sizeFor[piece.id] = s; syncSizeChips(); });
    group.appendChild(b);
  });
  const chart = el('button', 'wr-chart-link', 'Size chart');
  chart.type = 'button';
  chart.addEventListener('click', (e) => openChart(piece, e.currentTarget));
  wrap.appendChild(group);
  wrap.appendChild(chart);
  return wrap;
}

function galleryFor(piece) {
  const list = [];
  if (piece.image) list.push([piece.image, `${piece.title}, full view`]);
  if (Array.isArray(piece.stages) && piece.stages.length) {
    piece.stages.forEach((s, i) => s.img && list.push([s.img, `${piece.title}, stage ${i + 1}`]));
  }
  list.push([`assets/images/${piece.id}-closeup.jpg`, `${piece.title}, painted detail close-up`, true]);
  return list;
}

const signature = (cat) => cat.map((p) => [p.id, p.title, p.price, p.image, p.wash].join('|')).join('~');

function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
}

function cutoutHanger(fit) {
  const ns = 'http://www.w3.org/2000/svg';
  const wrap = el('span', 'wr-hang is-' + fit.kind);
  wrap.setAttribute('aria-hidden', 'true');
  const left = fit.kind === 'jeans' ? fit.l : fit.cx;
  const mid = fit.kind === 'jeans' ? (fit.l + fit.r) / 2 : fit.cx;
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 30 40');
  svg.setAttribute('class', 'wr-hookpiece');
  svg.setAttribute('focusable', 'false');
  svg.style.left = (mid * 100) + '%';
  const path = document.createElementNS(ns, 'path');
  path.setAttribute('d', 'M15 40 V27 C15 20 22 19 22 12 C22 6 17 3 12.5 3 C8.5 3 6 6 6 9.5');
  path.setAttribute('fill', 'none');
  path.setAttribute('stroke', 'currentColor');
  path.setAttribute('stroke-width', '2.6');
  path.setAttribute('stroke-linecap', 'round');
  svg.appendChild(path);
  wrap.appendChild(svg);
  if (fit.kind === 'jeans') {
    const span = fit.r - fit.l;
    const bar = el('span', 'wr-bar');
    bar.style.left = ((fit.l + span * 0.04) * 100) + '%';
    bar.style.width = (span * 0.92 * 100) + '%';
    wrap.appendChild(bar);
    [0.2, 0.8].forEach((t) => {
      const c = el('span', 'wr-clip');
      c.style.left = ((fit.l + span * t) * 100) + '%';
      wrap.appendChild(c);
    });
    wrap.style.setProperty('--left', String(left));
  } else {
    wrap.style.setProperty('--dip', String(fit.dip || 0));
  }
  return wrap;
}

function hookSvg() {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 160 56');
  svg.setAttribute('class', 'wr-hook');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  const path = document.createElementNS(ns, 'path');
  path.setAttribute('d', 'M80 24 V19 C80 6 96 6 96 15 M80 24 L6 52 H154 L80 24');
  path.setAttribute('fill', 'none');
  path.setAttribute('stroke', 'currentColor');
  path.setAttribute('stroke-width', '2.6');
  path.setAttribute('stroke-linecap', 'round');
  path.setAttribute('stroke-linejoin', 'round');
  svg.appendChild(path);
  return svg;
}

function init() {
  const root = document.getElementById('wardrobe');
  if (!root || !window.CC) return;

  const vp = document.getElementById('wrViewport');
  const track = document.getElementById('wrTrack');
  const stage = document.getElementById('wrStage');
  const $ = (id) => document.getElementById(id);
  const hud = { index: $('wrIndex'), title: $('wrTitle'), desc: $('wrDesc'), specs: $('wrSpecs'), count: $('wrStepCount') };
  const drawer = $('wrDrawer');

  let catalog = [];
  let items = [];
  let sways = [];
  let shifts = [];
  let active = -1;
  let sig = '';
  let arrived = reduce;
  let arrivalTrigger = null;
  const pos = { x: 0 };
  let targetX = 0;
  let follow = false;

  /* ----- track motion ----- */
  // Range lets every garment be centred on the rod, so the rack slides even when all pieces fit on screen.
  const bounds = () => {
    if (!items.length) return { min: 0, max: 0 };
    const mid = vp.clientWidth / 2;
    const c = (it) => it.offsetLeft + it.offsetWidth / 2;
    return { min: mid - c(items[items.length - 1]), max: mid - c(items[0]) };
  };
  const applyX = () => {
    gsap.set(track, { x: pos.x });
    if (follow) syncActiveToCenter();
  };
  function moveTo(x, { dur = 0.7, track: f = false } = {}) {
    const b = bounds();
    targetX = clamp(x, b.min, b.max);
    follow = f;
    gsap.to(pos, {
      x: targetX,
      duration: reduce ? 0 : dur,
      ease: 'power3.out',
      overwrite: true,
      onUpdate: applyX,
      onComplete: () => { follow = false; }
    });
  }
  function centerOn(i) {
    const it = items[i];
    if (!it) return;
    moveTo(vp.clientWidth / 2 - (it.offsetLeft + it.offsetWidth / 2), { dur: 0.75 });
  }
  function nearestToCenter() {
    const mid = vp.clientWidth / 2 - pos.x;
    let best = 0;
    let bestD = Infinity;
    items.forEach((it, i) => {
      const d = Math.abs(it.offsetLeft + it.offsetWidth / 2 - mid);
      if (d < bestD) { bestD = d; best = i; }
    });
    return best;
  }
  function syncActiveToCenter() {
    const i = nearestToCenter();
    if (i !== active) setActive(i, { center: false, sway: false });
  }

  /* ----- HUD ----- */
  function fillSpecs(dl, piece) {
    dl.textContent = '';
    specsFor(piece).forEach(([k, v]) => {
      const row = el('div', 'wr-spec-row');
      row.appendChild(el('dt', null, k));
      row.appendChild(el('dd', null, v));
      dl.appendChild(row);
    });
    const sz = el('div', 'wr-spec-row');
    sz.appendChild(el('dt', null, 'SIZE'));
    const dd = el('dd');
    dd.appendChild(sizePicker(piece, openChart));
    sz.appendChild(dd);
    dl.appendChild(sz);
    syncSizeChips();
  }
  function updateHud(i, animate) {
    const p = catalog[i];
    const n = catalog.length;
    const idx = `${pad2(i + 1)} / ${pad2(n)}`;
    hud.index.textContent = idx;
    hud.count.textContent = idx;
    hud.title.textContent = p.title;
    hud.desc.textContent = p.summary || '';
    fillSpecs(hud.specs, p);
    if (animate && !reduce) {
      gsap.fromTo([hud.title, hud.desc, hud.specs], { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.3, stagger: 0.04, ease: 'power2.out', overwrite: true });
    }
  }

  /* ----- active garment ----- */
  function setActive(i, { center = true, sway = true, focus = false, force = false } = {}) {
    if (i < 0 || i >= items.length) return;
    const changed = i !== active || force;
    active = i;
    items.forEach((it, k) => {
      const on = k === i;
      it.classList.toggle('is-active', on);
      const btn = it.querySelector('.wr-hanger');
      btn.tabIndex = on ? 0 : -1;
      btn.setAttribute('aria-selected', String(on));
    });
    track.classList.add('has-active');
    shifts.forEach((s, k) => {
      const dx = k === i ? 0 : k < i ? -14 : 14;
      gsap.to(s, { x: reduce ? 0 : dx, duration: reduce ? 0 : 0.45, ease: 'power3.out', overwrite: 'auto' });
    });
    if (changed) {
      updateHud(i, true);
      if (sway && !reduce) gsap.fromTo(sways[i], { rotation: 3.2 }, { rotation: 0, duration: 1.5, ease: 'elastic.out(1, 0.35)', overwrite: 'auto' });
    }
    if (center) centerOn(i);
    if (focus) items[i].querySelector('.wr-hanger').focus({ preventScroll: true });
  }
  const step = (d, focus) => setActive(clamp(active + d, 0, items.length - 1), { focus });

  /* ----- build items ----- */
  function build() {
    catalog = window.CC.getCatalog().filter((p) => p && p.image);
    const next = signature(catalog);
    if (next === sig) return;
    sig = next;
    const keepId = catalog[active]?.id;
    track.textContent = '';
    items = [];
    sways = [];
    shifts = [];
    const n = catalog.length;
    if (!n) return;

    catalog.forEach((p, i) => {
      const li = el('li', 'wr-item');
      li.setAttribute('role', 'presentation');
      const shift = el('div', 'wr-shift');
      const idle = el('div', 'wr-idle');
      idle.style.setProperty('--wr-delay', `${(i * -1.3).toFixed(2)}s`);
      const btn = el('button', 'wr-hanger');
      btn.type = 'button';
      btn.setAttribute('role', 'option');
      btn.setAttribute('aria-selected', 'false');
      btn.setAttribute('aria-label', `${p.title}, ${i + 1} of ${n}, ${window.CC.finalPrice(p)} PKR. Press Enter for details.`);
      btn.tabIndex = -1;
      const cut = !!(p.rackImage && p.rackFit && p.rackFor === p.image);
      if (cut) {
        btn.classList.add('is-cutout');
        btn.dataset.kind = p.rackFit.kind;
        btn.style.setProperty('--ar', String(p.rackFit.w / p.rackFit.h));
        btn.appendChild(cutoutHanger(p.rackFit));
      } else {
        btn.appendChild(hookSvg());
      }

      const frame = el('span', cut ? 'wr-garment is-cutout' : 'wr-garment');
      const img = new Image();
      img.src = cut ? p.rackImage : p.image;
      img.alt = `${p.title}: ${p.garment || 'denim'} in ${p.wash || 'denim'}, hand-painted`;
      img.width = cut ? p.rackFit.w : 900;
      img.height = cut ? p.rackFit.h : 1500;
      img.decoding = 'async';
      img.loading = i < 4 ? 'eager' : 'lazy';
      img.draggable = false;
      frame.appendChild(img);
      btn.appendChild(frame);
      btn.appendChild(el('span', 'wr-tag', `${p.title} · ${window.CC.finalPrice(p)} PKR`));

      idle.appendChild(btn);
      shift.appendChild(idle);
      li.appendChild(shift);
      track.appendChild(li);
      items.push(li);
      sways.push(btn);
      shifts.push(shift);

      btn.addEventListener('pointerenter', (e) => {
        if (e.pointerType === 'mouse' && !dragging) setActive(i, { center: false });
      });
      btn.addEventListener('focus', () => { if (i !== active) setActive(i, { center: true, sway: false }); });
      btn.addEventListener('click', (e) => {
        if (suppressClick) { e.preventDefault(); return; }
        const touchLike = e.pointerType === 'touch' || e.pointerType === 'pen' || window.matchMedia('(hover: none)').matches;
        if (touchLike && i !== active) { setActive(i); return; }
        setActive(i);
        openDrawer(i, btn);
      });
    });

    const idx = Math.max(0, keepId ? catalog.findIndex((p) => p.id === keepId) : 0);
    pos.x = 0;
    gsap.set(track, { x: 0 });
    active = -1;
    setActive(idx, { center: true, sway: false, force: true });
    gsap.set(pos, { x: pos.x });
    if (!arrived) gsap.set(items, { autoAlpha: 0 });
    refreshArrival();
  }

  /* ----- sequential arrival (GSAP + ScrollTrigger) ----- */
  function playArrival() {
    if (arrived) return;
    arrived = true;
    const tl = gsap.timeline();
    tl.fromTo(items, { x: () => Math.min(window.innerWidth * 0.8, 900), autoAlpha: 0 },
      { x: 0, autoAlpha: 1, duration: 1.1, ease: 'power3.out', stagger: 0.38, clearProps: 'transform' }, 0);
    tl.fromTo(sways, { rotation: -9 },
      { rotation: 0, duration: 1.9, ease: 'elastic.out(1, 0.32)', stagger: 0.38 }, 0.28);
  }
  function refreshArrival() {
    if (arrivalTrigger) arrivalTrigger.kill();
    if (arrived) { gsap.set(items, { autoAlpha: 1 }); return; }
    arrivalTrigger = ScrollTrigger.create({ trigger: stage, start: 'top 80%', once: true, onEnter: playArrival });
  }

  /* ----- drag / swipe ----- */
  let drag = null;
  let dragging = false;
  let suppressClick = false;
  vp.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || items.length < 2) return;
    gsap.killTweensOf(pos);
    drag = { id: e.pointerId, x0: e.clientX, p0: pos.x, last: e.clientX, t: performance.now(), v: 0, moved: false };
  });
  vp.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x0;
    if (!drag.moved && Math.abs(dx) < 6) return;
    if (!drag.moved) { drag.moved = true; dragging = true; vp.setPointerCapture(e.pointerId); vp.classList.add('is-dragging'); }
    const now = performance.now();
    const dt = Math.max(1, now - drag.t);
    drag.v = (e.clientX - drag.last) / dt;
    drag.last = e.clientX;
    drag.t = now;
    const b = bounds();
    let x = drag.p0 + dx;
    if (x > b.max) x = b.max + (x - b.max) * 0.3;
    if (x < b.min) x = b.min + (x - b.min) * 0.3;
    pos.x = x;
    gsap.set(track, { x });
    syncActiveToCenter();
    if (!reduce) gsap.to(sways, { rotation: clamp(-drag.v * 9, -9, 9), duration: 0.25, overwrite: 'auto' });
  });
  function endDrag(e) {
    if (!drag || e.pointerId !== drag.id) return;
    const d = drag;
    drag = null;
    vp.classList.remove('is-dragging');
    if (!d.moved) return;
    suppressClick = true;
    setTimeout(() => { suppressClick = false; dragging = false; }, 0);
    moveTo(pos.x + d.v * 320, { dur: 1, track: true });
    if (!reduce) gsap.to(sways, { rotation: 0, duration: 1.7, ease: 'elastic.out(1, 0.3)', overwrite: 'auto' });
  }
  vp.addEventListener('pointerup', endDrag);
  vp.addEventListener('pointercancel', endDrag);

  /* ----- wheel: vertical wheel scrubs the rack sideways while it can still move ----- */
  vp.addEventListener('wheel', (e) => {
    const b = bounds();
    if (items.length < 2) return;
    const d = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    const base = gsap.isTweening(pos) ? targetX : pos.x;
    const next = clamp(base - d, b.min, b.max);
    if (next === base) return;
    e.preventDefault();
    moveTo(next, { dur: 0.55, track: true });
    if (!reduce) {
      gsap.to(sways, { rotation: clamp(-d * 0.05, -6, 6), duration: 0.2, overwrite: 'auto' });
      gsap.to(sways, { rotation: 0, duration: 1.4, delay: 0.2, ease: 'elastic.out(1, 0.35)' });
    }
  }, { passive: false });

  /* ----- keyboard (while focus is inside the section) ----- */
  root.addEventListener('keydown', (e) => {
    if (!drawer.hidden || !chart.hidden) return;
    if (e.target.closest('input, select, textarea')) return;
    const k = e.key;
    if (k === 'ArrowRight') step(1, true);
    else if (k === 'ArrowLeft') step(-1, true);
    else if (k === 'Home') setActive(0, { focus: true });
    else if (k === 'End') setActive(items.length - 1, { focus: true });
    else return;
    e.preventDefault();
  });
  $('wrPrev').addEventListener('click', () => step(-1));
  $('wrNext').addEventListener('click', () => step(1));
  $('wrDetailsBtn').addEventListener('click', (e) => openDrawer(active, e.currentTarget));

  /* ----- size chart (opens only on click) ----- */
  const chart = $('wrSizeChart');
  let chartOpener = null;
  function openChart(piece, from) {
    chartOpener = from;
    const jacket = /jacket/i.test(piece.garment || '') || (piece.tags || []).includes('jacket');
    $('wrChartPants').hidden = false;
    $('wrChartJackets').hidden = false;
    chart.classList.toggle('jacket-first', jacket);
    $('wrChartPants').classList.toggle('is-relevant', !jacket);
    $('wrChartJackets').classList.toggle('is-relevant', jacket);
    chart.hidden = false;
    $('wrChartClose').focus();
  }
  function closeChart() {
    if (chart.hidden) return;
    chart.hidden = true;
    if (chartOpener && chartOpener.isConnected) chartOpener.focus({ preventScroll: true });
  }
  $('wrChartClose').addEventListener('click', closeChart);
  chart.querySelector('[data-wr-chart-close]').addEventListener('click', closeChart);
  chart.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    e.preventDefault();
    $('wrChartClose').focus();
  });

  /* ----- detail drawer ----- */
  let opener = null;
  const focusables = () => [...drawer.querySelectorAll('button, a[href], [tabindex]:not([tabindex="-1"])')].filter((n) => !n.hidden && n.offsetParent !== null);
  function openDrawer(i, from) {
    const p = catalog[i];
    if (!p) return;
    opener = from || document.activeElement;
    $('wrDrawerIndex').textContent = `${pad2(i + 1)} / ${pad2(catalog.length)}`;
    $('wrDrawerTitle').textContent = p.title;
    window.CC.fillPrice($('wrDrawerPrice'), p);
    $('wrDrawerDesc').textContent = p.description || p.summary || '';
    fillSpecs($('wrDrawerSpecs'), p);
    const addBtn = $('wrAddCartBtn');
    addBtn.textContent = 'Add to Cart';
    addBtn.onclick = () => { window.CC.addToCart(p.id, { size: getSize(p) }); addBtn.textContent = `Added: size ${getSize(p)} ✓`; };
    const gal = $('wrGallery');
    gal.textContent = '';
    galleryFor(p).forEach(([src, alt, optional, caption], k) => {
      const fig = el('figure', 'wr-gallery-item');
      const im = new Image();
      im.src = src;
      im.alt = alt;
      im.width = 900;
      im.height = 1500;
      im.decoding = 'async';
      im.loading = k === 0 ? 'eager' : 'lazy';
      if (optional) im.addEventListener('error', () => fig.remove());
      fig.appendChild(im);
      if (caption) fig.appendChild(el('figcaption', 'wr-caption', caption));
      gal.appendChild(fig);
    });
    drawer.hidden = false;
    document.body.classList.add('wr-lock');
    if (lenis) lenis.stop();
    gal.scrollTop = 0;
    if (!reduce) gsap.fromTo('.wr-drawer-panel', { xPercent: 6, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 0.3, ease: 'power3.out' });
    $('wrCloseBtn').focus();
  }
  function closeDrawer() {
    if (drawer.hidden) return;
    drawer.hidden = true;
    document.body.classList.remove('wr-lock');
    if (lenis) lenis.start();
    if (opener && opener.isConnected) opener.focus({ preventScroll: true });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (!chart.hidden) { closeChart(); return; }
    if (!drawer.hidden) closeDrawer();
  });
  $('wrCloseBtn').addEventListener('click', closeDrawer);
  drawer.querySelector('[data-wr-close]').addEventListener('click', closeDrawer);
  $('wrOrderBtn').addEventListener('click', () => { const p = catalog[active]; closeDrawer(); if (p) window.CC.startOrder(p); });
  drawer.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const f = focusables();
    if (!f.length) return;
    const first = f[0];
    const last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  /* ----- lifecycle ----- */
  window.addEventListener('cc:catalog', build);
  let rt;
  window.addEventListener('resize', () => {
    clearTimeout(rt);
    rt = setTimeout(() => { if (active > -1) centerOn(active); ScrollTrigger.refresh(); }, 150);
  });
  build();
}

initLenis();
if (window.CC) init();
else window.addEventListener('cc:ready', init, { once: true });
