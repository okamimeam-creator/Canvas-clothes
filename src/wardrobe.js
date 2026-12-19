/* WardrobeRackShowcase: hanging-rack garment browser built from the site's own catalog.
   Bundled with esbuild into wardrobe.bundle.js (keeps the strict CSP: script-src 'self'). */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches || localStorage.getItem('cc_reduce_motion_v1') === '1';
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
  const centerOn = () => {};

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
    const prevActive = active;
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
      if (sway && !reduce && hs[i]) hs[i].va += 7 * (i >= prevActive ? 1 : -1);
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
      if (cut) {
        frame.style.setProperty('--cut', `url("${p.rackImage}")`);
        const back = img.cloneNode();
        back.className = 'wr-back';
        back.alt = '';
        back.setAttribute('aria-hidden', 'true');
        frame.appendChild(back);
      }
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
    active = -1;
    setActive(idx, { center: false, sway: false, force: true });
    initPhysics();
  }

  /* ----- hanger physics: every hanger is its own pendulum and slides on the rod ----- */
  let hs = [];
  let dragging = false;
  let suppressClick = false;
  let entered = false;
  let grab = null;
  let physicsOn = false;
  const ptr = { x: 0, vx: 0, t: 0 };
  const SW = { k: 34, c: 2.1, kc: 6 };

  const homeC = (i) => items[i].offsetLeft + items[i].offsetWidth / 2;
  const itemW = (i) => items[i].offsetWidth;
  const hitIndex = (cx) => items.findIndex((it) => { const r = it.getBoundingClientRect(); return cx >= r.left && cx <= r.right; });

  function initPhysics() {
    const W = vp.clientWidth;
    hs = items.map((it, i) => ({
      x: reduce ? 0 : W - homeC(i) + 60, vx: 0, a: 0, va: 0, ry: 0, tilt: 0, tiltT: 0, tiltX: 0, tiltXT: 0,
      grab: false, home: false, hd: 0, alpha: reduce ? 1 : 0, rest: false
    }));
    if (!physicsOn) { physicsOn = true; gsap.ticker.add(tick); }
    if (reduce) entered = true;
    if (rackTrigger) rackTrigger.kill();
    rackTrigger = ScrollTrigger.create({
      trigger: stage, start: 'top 80%', end: 'bottom 10%',
      onEnter: () => resetRack(), onEnterBack: () => resetRack()
    });
  }
  let rackTrigger = null;

  // Bring every hanger back to its original spot, one after another.
  function resetRack() {
    const first = !entered;
    entered = true;
    hs.forEach((h, i) => {
      h.grab = false;
      h.home = true;
      h.rest = false;
      h.hd = reduce ? 0 : i * (first ? 0.38 : 0.16);
      if (reduce) { h.x = 0; h.vx = 0; h.alpha = 1; }
    });
  }

  function tick(_t, deltaMs) {
    const n = hs.length;
    if (!n) return;
    const dt = Math.min(0.033, deltaMs / 1000);
    for (let i = 0; i < n; i++) {
      const h = hs[i];
      // slide along the rod
      if (!h.grab) {
        if (h.home) {
          if (h.hd > 0) h.hd -= dt;
          else {
            h.vx += (-26 * h.x - 6.5 * h.vx) * dt;
            h.alpha = Math.min(1, h.alpha + dt * 3);
          }
        } else {
          h.vx *= Math.exp(-2.8 * dt);
        }
        h.x += h.vx * dt;
      }
      // swing: leans against the sliding direction, then rocks back like a pendulum
      if (reduce) { h.a = 0; h.va = 0; h.ry = 0; h.tilt = 0; continue; }
      const aT = clamp(-h.vx * 0.0065, -16, 16);
      const l = i > 0 ? hs[i - 1].a - h.a : 0;
      const r = i < n - 1 ? hs[i + 1].a - h.a : 0;
      h.va += (-SW.k * (h.a - aT) - SW.c * h.va + SW.kc * (l + r)) * dt;
      h.a = clamp(h.a + h.va * dt, -38, 38);
      h.tilt += (h.tiltT - h.tilt) * Math.min(1, dt * 8);
      h.tiltX += (h.tiltXT - h.tiltX) * Math.min(1, dt * 8);
    }
    // hangers can't pass through each other or fall off the rod; bumping one makes the next one swing
    const lo = itemW(0) * 0.5;
    const hi = Math.max(track.scrollWidth, vp.clientWidth) - itemW(n - 1) * 0.5;
    for (let pass = 0; pass < 3; pass++) {
      for (let i = 0; i < n - 1; i++) {
        const a = hs[i];
        const b = hs[i + 1];
        const gap = ((itemW(i) + itemW(i + 1)) / 2) * 0.86;
        const ov = homeC(i) + a.x + gap - (homeC(i + 1) + b.x);
        if (ov <= 0) continue;
        const rel = a.vx - b.vx;
        if (a.grab) { b.x += ov; b.vx = Math.max(b.vx, a.vx * 0.8); }
        else if (b.grab) { a.x -= ov; a.vx = Math.min(a.vx, b.vx * 0.8); }
        else { a.x -= ov / 2; b.x += ov / 2; const m = (a.vx + b.vx) / 2; a.vx = m - rel * 0.1; b.vx = m + rel * 0.1; }
        if (!reduce && pass === 0) { b.va += clamp(rel * 0.012, -9, 9); a.va -= clamp(rel * 0.006, -5, 5); }
      }
      hs[0].x = Math.max(hs[0].x, lo - homeC(0));
      hs[n - 1].x = Math.min(hs[n - 1].x, hi - homeC(n - 1));
    }
    for (let i = 0; i < n; i++) {
      const h = hs[i];
      const still = !h.grab && !h.home && Math.abs(h.vx) < 0.3 && Math.abs(h.a) < 0.03 && Math.abs(h.va) < 0.1 && Math.abs(h.tilt) < 0.05 && Math.abs(h.tiltT) < 0.05 && h.alpha >= 1;
      if (still && h.rest) continue;
      h.rest = still;
      const ry = clamp(h.va * 0.32 + h.a * 0.7, -42, 42) + h.tilt;
      gsap.set(items[i], { x: h.x });
      items[i].style.opacity = h.alpha < 1 ? String(h.alpha) : '';
      gsap.set(sways[i], { rotation: h.a, rotationY: ry, rotationX: h.tiltX, transformPerspective: 900, transformOrigin: '50% 0' });
      sways[i].style.setProperty('--sh', `${clamp(50 + ry * 1.6, 0, 100)}%`);
      sways[i].style.setProperty('--sd', `${clamp(Math.abs(ry) / 42, 0, 1).toFixed(2)}`);
    }
  }

  vp.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    const i = hitIndex(e.clientX);
    if (i < 0 || !hs[i]) return;
    grab = { i, id: e.pointerId, sx: e.clientX, x0: hs[i].x, lx: e.clientX, lt: performance.now(), moved: false };
  });
  vp.addEventListener('pointermove', (e) => {
    const now = performance.now();
    const dtm = Math.max(8, now - (ptr.t || now - 16));
    ptr.vx = ptr.vx * 0.6 + ((e.clientX - ptr.x) / dtm) * 1000 * 0.4;
    ptr.x = e.clientX;
    ptr.t = now;
    if (grab && e.pointerId === grab.id) {
      const h = hs[grab.i];
      const dx = e.clientX - grab.sx;
      if (!grab.moved && Math.abs(dx) < 5) return;
      if (!grab.moved) {
        grab.moved = true;
        dragging = true;
        h.grab = true;
        h.home = false;
        vp.setPointerCapture(e.pointerId);
        vp.classList.add('is-dragging');
        setActive(grab.i, { center: false, sway: false });
      }
      const nx = grab.x0 + dx;
      const dtg = Math.max(8, now - grab.lt);
      h.vx = clamp(h.vx * 0.55 + ((nx - h.x) / dtg) * 1000 * 0.45, -2200, 2200);
      h.x = nx;
      grab.lt = now;
      return;
    }
    if (e.pointerType !== 'mouse') return;
    const i = hitIndex(e.clientX);
    hs.forEach((h, k) => { if (k !== i) { h.tiltT = 0; h.tiltXT = 0; } });
    if (i < 0) return;
    const r = items[i].getBoundingClientRect();
    hs[i].tiltT = clamp(((e.clientX - (r.left + r.width / 2)) / r.width) * 30, -18, 18);
    hs[i].tiltXT = clamp(-((e.clientY - (r.top + r.height / 2)) / r.height) * 12, -8, 8);
    // brushing past a hanger sets it swinging
    if (!reduce && Math.abs(ptr.vx) > 140) hs[i].va += clamp(ptr.vx * 0.0016, -2.5, 2.5);
  });
  vp.addEventListener('pointerleave', () => hs.forEach((h) => { h.tiltT = 0; h.tiltXT = 0; }));
  function endDrag(e) {
    if (!grab || e.pointerId !== grab.id) return;
    const g = grab;
    grab = null;
    vp.classList.remove('is-dragging');
    if (!g.moved) return;
    hs[g.i].grab = false;
    suppressClick = true;
    setTimeout(() => { suppressClick = false; dragging = false; }, 0);
  }
  vp.addEventListener('pointerup', endDrag);
  vp.addEventListener('pointercancel', endDrag);

  // Scrolling over the rack nudges the hanger under the cursor; the page still scrolls normally.
  vp.addEventListener('wheel', (e) => {
    if (reduce) return;
    const i = hitIndex(e.clientX);
    if (i >= 0 && hs[i]) hs[i].va += clamp(e.deltaY * 0.035, -8, 8);
  }, { passive: true });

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
  const drawerIndex = $('wrDrawerIndex');
  function applyDrawerIndex() {
    const requested = Number(drawerIndex.value);
    const maxProduct = Math.min(4, catalog.length);
    if (drawerIndex.value.trim() !== '' && Number.isInteger(requested) && requested >= 1 && requested <= maxProduct) {
      setActive(requested - 1, { center: true, sway: false });
      openDrawer(requested - 1, drawerIndex);
      drawerIndex.focus();
      return true;
    }
    drawerIndex.value = pad2(Math.max(1, active + 1));
    return false;
  }
  drawerIndex.maxLength = 1;
  drawerIndex.addEventListener('input', () => { if (drawerIndex.value && !/^[1-4]$/.test(drawerIndex.value)) drawerIndex.value = ''; });
  drawerIndex.addEventListener('focus', () => drawerIndex.select());
  drawerIndex.addEventListener('change', applyDrawerIndex);
  drawerIndex.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.preventDefault(); applyDrawerIndex(); }
  });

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
  const focusables = () => [...drawer.querySelectorAll('input:not([disabled]), button, a[href], [tabindex]:not([tabindex="-1"])')].filter((n) => !n.hidden && n.offsetParent !== null);
  function openDrawer(i, from) {
    const p = catalog[i];
    if (!p) return;
    opener = from || document.activeElement;
    $('wrDrawerIndex').value = String(i + 1);
    $('wrDrawerTotal').textContent = pad2(catalog.length);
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
