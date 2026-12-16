/* ==========================================================================
   CANVAS & CLOTHES: Studio Storefront, Process Order, Auth & Admin Studio
   ========================================================================== */

const STORAGE_CATALOG_KEY = 'cc_catalog_v2';
const STORAGE_NOTICE_KEY = 'cc_notice_v2';
const STORAGE_SESSION_KEY = 'cc_session_v2';

const ADMIN_EMAIL = 'okamimeam@gmail.com';
const ADMIN_PASSCODE_SHA256 = '19436af72f995980aba0b6a0b601f4142d53ef6f769f5efc8de795769b8ed884';

function randomDummyPrice() {
  return Math.random() < 0.5 ? 500 : 1000;
}

const DEFAULT_ARTWORKS = [
  {
    id: 'jellyfish',
    title: 'Kurage Jellyfish Jacket',
    badge: 'NEW IN',
    isNewArrival: true,
    price: randomDummyPrice(),
    wash: 'Classic Blue Denim',
    garment: 'Denim Jacket',
    tags: ['jacket', 'graphic'],
    theme: 'Motifs',
    placement: 'Full Back Panel (Jacket)',
    fitDetail: 'Relaxed trucker cut, center back panel',
    medium: 'Fabric and acrylic paints, heat-set varnish',
    care: 'Gentle manual cold wash; do not iron directly',
    summary: 'Classic washed-blue denim jacket featuring layered cobalt jellyfish brushwork, floating bubbles, and Japanese Kurage lettering.',
    description:
      'Hand-painted on the center back panel of a classic washed-blue denim jacket. Built over an opaque white primer base with layered periwinkle, cyan, purple, and white rim highlights alongside "JELLY FISH / クラゲ KURAGE" typography.',
    stages: [
      {
        label: 'Base',
        title: 'Opaque White Base Coat',
        note: 'Initial white silhouette and "JELLY FISH / クラゲ KURAGE" lettering blocked cleanly to prime the blue denim weave.',
        img: 'assets/images/jellyfish-wip-base.jpg'
      },
      {
        label: 'Wash',
        title: 'Flat Blue Wash & Studio Palette',
        note: 'Mixing periwinkle and light-blue Sakura acrylics over the primed white silhouette with flat and liner brushes.',
        img: 'assets/images/jellyfish-studio-tools.jpg'
      },
      {
        label: 'Shading',
        title: 'Cobalt & Cyan Gradient Shading',
        note: 'Blending cyan, deep indigo, and violet shading into the jellyfish bell and undulating tentacles.',
        img: 'assets/images/jellyfish-wip-shading.jpg'
      },
      {
        label: 'Glow',
        title: 'Tendril Rim Dots & Bubbles',
        note: 'Adding the purple companion motif, crisp white stippled rim dots, and cyan bubbles.',
        img: 'assets/images/jellyfish-wip-glow.jpg'
      },
      {
        label: 'Detail',
        title: 'Close-Up Inspection',
        note: 'Close check of the shaded bell, fine tentacles, and lettering prior to final curing.',
        img: 'assets/images/jellyfish-closeup.jpg'
      },
      {
        label: 'Final',
        title: 'Varnished & Heat-Set Jacket',
        note: 'Completed denim jacket sealed with protective varnish and heat-cured for manual washing.',
        img: 'assets/images/jellyfish-final.jpg'
      }
    ]
  },
  {
    id: 'celestial',
    title: 'Celestial Orbit Flares',
    badge: 'NEW IN',
    isNewArrival: true,
    price: randomDummyPrice(),
    wash: 'Deep Indigo Denim',
    garment: 'Denim Jeans',
    tags: ['jeans', 'botanical'],
    theme: 'Cosmic / Celestial',
    placement: 'Single Leg / Pocket Motif',
    fitDetail: 'High-rise seamed flare cut with diagonal pocket zippers',
    medium: 'Precision white fabric paint, heat-set matte seal',
    care: 'Gentle manual cold wash; do not iron directly',
    summary: 'Mid-indigo seamed flare jeans detailed along the front leg seam with crisp sunbursts, ringed planets, and stars.',
    description:
      'Hand-painted along the vertical front seam of mid-indigo flare jeans. Taped cleanly along the seam and executed in crisp white fabric pigment with radiating solar rays, cratered moons, ringed Saturn geometry, and fine starlight.',
    stages: [
      {
        label: 'Tape',
        title: 'Seam Masking Tape Framing',
        note: 'Framing a narrow vertical painting window aligned beside the front leg seam.',
        img: 'assets/images/celestial-wip-tape.jpg'
      },
      {
        label: 'Outline',
        title: 'Planetary Sphere Outlines',
        note: 'Spacing and painting balanced circles down the vertical axis with a fine round brush.',
        img: 'assets/images/celestial-wip-outline.jpg'
      },
      {
        label: 'Brushwork',
        title: 'Sunburst & Ring Detailing',
        note: 'Adding solar rays, crater shading, Saturn rings, and small orbital stars.',
        img: 'assets/images/celestial-wip-brushes.jpg'
      },
      {
        label: 'Pre-Seal',
        title: 'Pre-Varnish Alignment Check',
        note: 'Checking crisp white contrast inside the taped frame before removing tape and sealing.',
        img: 'assets/images/celestial-wip-preseal.jpg'
      },
      {
        label: 'Detail',
        title: 'Cured Linework Detail',
        note: 'Inspecting clean edges and star dots along the indigo denim weave.',
        img: 'assets/images/celestial-closeup.jpg'
      },
      {
        label: 'Final',
        title: 'Final Sealed Indigo Flares',
        note: 'Completed indigo flare jeans sealed and heat-set for daily wear.',
        img: 'assets/images/celestial-final.jpg'
      }
    ]
  },
  {
    id: 'spidey',
    title: 'Anansi & Spidey Jeans',
    badge: 'CUSTOM',
    isNewArrival: false,
    price: randomDummyPrice(),
    wash: 'Light Grey / Acid Wash',
    garment: 'Denim Jeans',
    tags: ['jeans', 'graphic'],
    theme: 'Gothic & Graphic',
    placement: 'Single Leg / Pocket Motif',
    fitDetail: 'Relaxed wide-leg grey denim, front pocket & thigh',
    medium: 'Fabric ink, crimson-black acrylic, heat-cured varnish',
    care: 'Gentle manual cold wash; do not iron directly',
    summary: 'Light-wash wide-leg grey jeans with pocket-wrap spiderwebs, crimson-edged spider shading, and bilingual lettering.',
    description:
      'Custom graphic design anchored around the front pocket and belt loops of light grey wide-leg denim, combining freehand radial web lines, a crimson-highlighted spider, and "SPIDEY / ANANSI / عنكبوت" lettering.',
    stages: [
      {
        label: 'Sketch',
        title: 'Pencil Layout on Denim',
        note: 'Mapping the web curves across the front pocket, belt loops, and upper thigh directly on grey denim.',
        img: 'assets/images/spidey-wip-sketch.jpg'
      },
      {
        label: 'Web Ink',
        title: 'Pocket Web Linework',
        note: 'Inking radial web lines wrapping over the front pocket seam and down the drop thread.',
        img: 'assets/images/spidey-wip-web.jpg'
      },
      {
        label: 'Spider',
        title: 'Spider Silhouette Fill',
        note: 'Blocking the angular spider body and legs in matte black fabric pigment.',
        img: 'assets/images/spidey-wip-spider.jpg'
      },
      {
        label: 'Crimson',
        title: 'Crimson Accents & Lettering',
        note: 'Adding crimson highlights around the spider legs alongside hand-lettered "SPIDEY", "ANANSI", and "عنكبوت".',
        img: 'assets/images/spidey-wip-crimson.jpg'
      },
      {
        label: 'Detail',
        title: 'Macro Texture Check',
        note: 'Inspecting line sharpness and crimson shading across the twill grain before heat-setting.',
        img: 'assets/images/spidey-closeup.jpg'
      },
      {
        label: 'Final',
        title: 'Sealed Wide-Leg Jeans',
        note: 'Varnished and heat-cured finished garment ready to wear.',
        img: 'assets/images/spidey-final.jpg'
      }
    ]
  },
  {
    id: 'sunflower',
    title: 'Golden Sunflower Flares',
    badge: 'SEALED',
    isNewArrival: false,
    price: randomDummyPrice(),
    wash: 'Jet Black Denim',
    garment: 'Denim Jeans',
    tags: ['jeans', 'botanical'],
    theme: 'Floral & Botanical',
    placement: 'Single Leg / Pocket Motif',
    fitDetail: 'Raw-hem flare black denim, full thigh-to-knee placement',
    medium: 'Opaque white primer, botanical acrylics, gloss varnish',
    care: 'Gentle manual cold wash; do not iron directly',
    summary: 'Jet-black raw-hem flare jeans primed in white and layered with warm amber sunflowers, green foliage, and gloss varnish.',
    description:
      'Hand-painted botanical composition running down the left leg of jet-black flare jeans. Primed in opaque white so warm orange and golden yellow petals stay vivid against dark denim, finished with gloss picture varnish and heat curing.',
    stages: [
      {
        label: 'Raw',
        title: 'Chalk Sketch on Black Denim',
        note: 'Light freehand chalk flower outlines mapped onto blank jet-black flare denim prior to taping.',
        img: 'assets/images/sunflower-wip-blank.jpg'
      },
      {
        label: 'Primer',
        title: 'Opaque White Primer',
        note: 'Blocking every petal and leaf in white primer so yellow and orange pigments read clearly over black denim.',
        img: 'assets/images/sunflower-wip-base.jpg'
      },
      {
        label: 'Orange',
        title: 'Warm Orange Shading',
        note: 'Blending burnt-orange petal bases outward toward lighter tips.',
        img: 'assets/images/sunflower-wip-shading.jpg'
      },
      {
        label: 'Yellow',
        title: 'Golden Yellow Layering',
        note: 'Adding warm yellow highlights across the petals and fine leaf structure.',
        img: 'assets/images/sunflower-wip-yellow.jpg'
      },
      {
        label: 'Varnish',
        title: 'Protective Gloss Varnish',
        note: 'Applying gloss varnish over the green stems, leaves, and dark flower centers.',
        img: 'assets/images/sunflower-wip-varnish.jpg'
      },
      {
        label: 'Detail',
        title: 'Botanical Close-Up',
        note: 'Detailed check of cured petal gradients and dark-wash contrast.',
        img: 'assets/images/sunflower-closeup.jpg'
      },
      {
        label: 'Final',
        title: 'Final Heat-Set Flares',
        note: 'Finished raw-hem jet-black flare jeans ready for delivery.',
        img: 'assets/images/sunflower-final.jpg'
      }
    ]
  }
];

/* ---------- Security & Storage Helpers ---------- */
function sanitizeText(str, maxLen = 400) {
  return String(str || '')
    .replace(/[<>`{}]/g, '')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .trim()
    .slice(0, maxLen);
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(email || '').trim());
}

async function sha256Hex(text) {
  if (window.crypto?.subtle) {
    const data = new TextEncoder().encode(text);
    const hashBuf = await window.crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(hashBuf))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  return '';
}

function loadCatalog() {
  try {
    const raw = localStorage.getItem(STORAGE_CATALOG_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch {
    // fallback to defaults
  }
  const initial = DEFAULT_ARTWORKS.map((item) => ({
    ...item,
    price: randomDummyPrice()
  }));
  saveCatalog(initial);
  return initial;
}

function saveCatalog(list) {
  try {
    localStorage.setItem(STORAGE_CATALOG_KEY, JSON.stringify(list));
  } catch {
    // ignore quota errors
  }
}

let catalog = loadCatalog();

function getArtworkById(id) {
  return catalog.find((item) => item.id === id) || null;
}

/* ---------- Header & Mobile Drawer ---------- */
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const siteHeader = document.getElementById('siteHeader');
const headerLoginBtn = document.getElementById('headerLoginBtn');
const mobileLoginBtn = document.getElementById('mobileLoginBtn');

function syncHeaderScroll() {
  if (siteHeader) {
    siteHeader.classList.toggle('scrolled', window.scrollY > 40);
  }
}
window.addEventListener('scroll', syncHeaderScroll, { passive: true });
syncHeaderScroll();

const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileDrawer = document.getElementById('mobileDrawer');

mobileMenuBtn?.addEventListener('click', () => {
  const isOpen = mobileDrawer.classList.toggle('open');
  mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
});

mobileDrawer?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mobileDrawer.classList.remove('open');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
  });
});

/* ---------- Order Pre-fill Helper ---------- */
function startOrderForPiece(piece) {
  if (!piece) return;
  document.getElementById('garmentType').value = piece.garment || 'Denim Jeans';
  const washSelect = document.getElementById('denimWash');
  Array.from(washSelect.options).forEach((opt) => {
    if (opt.value.toUpperCase() === (piece.wash || '').toUpperCase()) {
      washSelect.value = opt.value;
    }
  });
  const themeSelect = document.getElementById('primaryTheme');
  Array.from(themeSelect.options).forEach((opt) => {
    if (opt.value.toUpperCase() === (piece.theme || '').toUpperCase()) {
      themeSelect.value = opt.value;
    }
  });
  const priceSelect = document.getElementById('selectedArticlePrice');
  const priceVal = `${piece.price} PKR`;
  Array.from(priceSelect.options).forEach((opt) => {
    if (opt.value === priceVal) {
      priceSelect.value = opt.value;
    }
  });
  document.getElementById('artworkPlacement').value = piece.placement || 'Single Leg / Pocket Motif';
  document.getElementById('designIdea').value = `Order for "${piece.title}" (${priceVal}) - ${piece.summary}`;
  updateCommissionBrief();
  document.getElementById('commission')?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
}

/* ---------- Render New Arrivals & Main Collection ---------- */
const newArrivalsGrid = document.getElementById('newArrivalsGrid');
const galleryGrid = document.getElementById('galleryGrid');
let activeCollectionFilter = 'all';

function renderNewArrivals() {
  if (!newArrivalsGrid) return;
  newArrivalsGrid.textContent = '';

  const arrivals = catalog.filter((item) => item.isNewArrival);
  const displayList = arrivals.length > 0 ? arrivals : catalog.slice(0, 2);

  displayList.forEach((piece) => {
    const finalStage = piece.stages[piece.stages.length - 1] || piece.stages[0];

    const card = document.createElement('article');
    card.className = 'arrival-card';

    const media = document.createElement('div');
    media.className = 'arrival-media';
    const img = document.createElement('img');
    img.src = finalStage.img;
    img.alt = `${piece.title} completed product`;
    img.loading = 'lazy';
    media.appendChild(img);

    const body = document.createElement('div');
    body.className = 'arrival-body';

    const topSection = document.createElement('div');
    const topRow = document.createElement('div');
    topRow.className = 'arrival-top-row';
    const badge = document.createElement('span');
    badge.className = 'signal-badge';
    badge.textContent = piece.badge || 'NEW IN';
    const price = document.createElement('span');
    price.className = 'price-tag';
    price.textContent = `${piece.price} PKR`;
    topRow.appendChild(badge);
    topRow.appendChild(price);

    const h3 = document.createElement('h3');
    h3.className = 'sub-heading';
    h3.style.marginTop = '12px';
    h3.textContent = piece.title;

    const p = document.createElement('p');
    p.className = 'body-copy';
    p.style.fontSize = '14.5px';
    p.style.marginTop = '8px';
    p.textContent = piece.description;

    const specs = document.createElement('ul');
    specs.className = 'arrival-meta-list';
    [
      ['Garment', `${piece.garment} (${piece.fitDetail})`],
      ['Denim Wash', piece.wash],
      ['Theme & Placement', `${piece.theme} · ${piece.placement}`],
      ['Medium & Care', `${piece.medium} · ${piece.care}`]
    ].forEach(([label, val]) => {
      const li = document.createElement('li');
      const strong = document.createElement('strong');
      strong.textContent = `${label}: `;
      li.appendChild(strong);
      li.appendChild(document.createTextNode(val));
      specs.appendChild(li);
    });

    topSection.appendChild(topRow);
    topSection.appendChild(h3);
    topSection.appendChild(p);
    topSection.appendChild(specs);

    const actions = document.createElement('div');
    actions.className = 'card-action-stack';
    const orderBtn = document.createElement('button');
    orderBtn.type = 'button';
    orderBtn.className = 'btn btn-order-bright btn-sm';
    orderBtn.textContent = `Place Order · ${piece.price} PKR`;
    orderBtn.addEventListener('click', () => startOrderForPiece(piece));

    const processBtn = document.createElement('button');
    processBtn.type = 'button';
    processBtn.className = 'btn btn-outline-dark btn-sm';
    processBtn.textContent = 'View Painting Process';
    processBtn.addEventListener('click', () => openArtworkModal(piece.id, 0));

    actions.appendChild(orderBtn);
    actions.appendChild(processBtn);

    body.appendChild(topSection);
    body.appendChild(actions);

    card.appendChild(media);
    card.appendChild(body);
    newArrivalsGrid.appendChild(card);
  });
}

function renderCollectionGrid() {
  if (!galleryGrid) return;
  galleryGrid.textContent = '';

  catalog.forEach((piece) => {
    const finalStage = piece.stages[piece.stages.length - 1] || piece.stages[0];
    const tags = piece.tags || [];
    const show = activeCollectionFilter === 'all' || tags.includes(activeCollectionFilter);

    const card = document.createElement('article');
    card.className = `art-card${show ? '' : ' hidden-card'}`;
    card.dataset.id = piece.id;
    card.dataset.tags = tags.join(' ');

    const media = document.createElement('div');
    media.className = 'art-card-media';
    media.addEventListener('click', () => openArtworkModal(piece.id, 0));
    const img = document.createElement('img');
    img.src = finalStage.img;
    img.alt = `Full view of ${piece.title}`;
    img.loading = 'lazy';
    media.appendChild(img);

    const info = document.createElement('div');
    info.className = 'art-card-info';

    const titleRow = document.createElement('div');
    titleRow.className = 'art-card-title-row';
    const h3 = document.createElement('h3');
    h3.className = 'art-card-name';
    h3.textContent = piece.title;
    const badge = document.createElement('span');
    badge.className = 'signal-badge';
    badge.textContent = piece.badge || 'CUSTOM';
    titleRow.appendChild(h3);
    titleRow.appendChild(badge);

    const priceRow = document.createElement('div');
    priceRow.className = 'art-card-price-row';
    const specLine = document.createElement('span');
    specLine.className = 'art-card-spec-line';
    specLine.textContent = `${piece.garment} · ${piece.wash}`;
    const priceTag = document.createElement('span');
    priceTag.className = 'price-tag';
    priceTag.textContent = `${piece.price} PKR`;
    priceRow.appendChild(specLine);
    priceRow.appendChild(priceTag);

    const sub = document.createElement('p');
    sub.className = 'art-card-sub';
    sub.textContent = `${piece.summary} (${piece.fitDetail})`;

    const actions = document.createElement('div');
    actions.className = 'card-action-stack';
    const orderBtn = document.createElement('button');
    orderBtn.type = 'button';
    orderBtn.className = 'btn btn-order-bright btn-sm';
    orderBtn.style.width = '100%';
    orderBtn.textContent = `Place Order · ${piece.price} PKR`;
    orderBtn.addEventListener('click', () => startOrderForPiece(piece));

    const processBtn = document.createElement('button');
    processBtn.type = 'button';
    processBtn.className = 'btn btn-outline-dark btn-sm';
    processBtn.style.width = '100%';
    processBtn.textContent = 'View Process & Details';
    processBtn.addEventListener('click', () => openArtworkModal(piece.id, 0));

    actions.appendChild(orderBtn);
    actions.appendChild(processBtn);

    info.appendChild(titleRow);
    info.appendChild(priceRow);
    info.appendChild(sub);
    info.appendChild(actions);

    card.appendChild(media);
    card.appendChild(info);
    galleryGrid.appendChild(card);
  });
}

/* ---------- Collection Filter Tabs & Sliding Indicator ---------- */
const filterBar = document.getElementById('filterBar');
const filterIndicator = document.getElementById('filterIndicator');

function moveFilterIndicator(activeBtn) {
  if (!filterBar || !filterIndicator || !activeBtn) return;
  const barRect = filterBar.getBoundingClientRect();
  const btnRect = activeBtn.getBoundingClientRect();
  filterIndicator.style.width = `${btnRect.width}px`;
  filterIndicator.style.transform = `translate3d(${btnRect.left - barRect.left}px, 0, 0)`;
}

function applyCollectionFilter(filter) {
  activeCollectionFilter = filter;
  let activeBtn = null;
  document.querySelectorAll('.filter-tab').forEach((t) => {
    const isMatch = t.dataset.filter === filter;
    t.classList.toggle('active', isMatch);
    if (isMatch) activeBtn = t;
  });
  moveFilterIndicator(activeBtn);
  renderCollectionGrid();
}

document.querySelectorAll('.filter-tab').forEach((tab) => {
  tab.addEventListener('click', () => applyCollectionFilter(tab.dataset.filter));
});

document.querySelectorAll('[data-jump-filter]').forEach((tile) => {
  tile.addEventListener('click', () => applyCollectionFilter(tile.dataset.jumpFilter));
});

window.addEventListener('resize', () => {
  moveFilterIndicator(document.querySelector('.filter-tab.active'));
});

/* ---------- Chronological Process Modal & Lightbox (Zero Step Counts) ---------- */
const artworkModal = document.getElementById('artworkModal');
const modalCloseBtn = document.getElementById('modalCloseBtn');
const modalDoneBtn = document.getElementById('modalDoneBtn');
const modalMainImg = document.getElementById('modalMainImg');
const modalStages = document.getElementById('modalStages');
const modalWashBadge = document.getElementById('modalWashBadge');
const modalPriceTag = document.getElementById('modalPriceTag');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalSpecs = document.getElementById('modalSpecs');
const modalStageNote = document.getElementById('modalStageNote');
const modalStageCounter = document.getElementById('modalStageCounter');
const modalPrevStageBtn = document.getElementById('modalPrevStageBtn');
const modalNextStageBtn = document.getElementById('modalNextStageBtn');
const modalCommissionBtn = document.getElementById('modalCommissionBtn');
const modalFullscreenBtn = document.getElementById('modalFullscreenBtn');

const lightboxModal = document.getElementById('lightboxModal');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCloseBtn = document.getElementById('lightboxCloseBtn');

let currentModalPiece = null;
let currentStageIdx = 0;

function renderModalStage(idx) {
  if (!currentModalPiece) return;
  const stages = currentModalPiece.stages;
  currentStageIdx = (idx + stages.length) % stages.length;
  const st = stages[currentStageIdx];

  modalMainImg.src = st.img;
  modalMainImg.alt = `${currentModalPiece.title}: ${st.title}`;
  if (!prefersReducedMotion) {
    modalMainImg.classList.remove('stage-animate-in');
    void modalMainImg.offsetWidth;
    modalMainImg.classList.add('stage-animate-in');
  }

  modalStageCounter.textContent = `Stage: ${st.label}`;

  modalStageNote.textContent = '';
  const strongTitle = document.createElement('strong');
  strongTitle.textContent = st.title;
  strongTitle.style.display = 'block';
  strongTitle.style.marginBottom = '4px';
  const noteText = document.createElement('span');
  noteText.textContent = st.note;
  modalStageNote.appendChild(strongTitle);
  modalStageNote.appendChild(noteText);

  modalStages.querySelectorAll('.modal-stage-thumb').forEach((btn, i) => {
    btn.classList.toggle('active', i === currentStageIdx);
  });
}

function openArtworkModal(id, startIndex = 0) {
  const piece = getArtworkById(id);
  if (!piece) return;
  currentModalPiece = piece;

  modalWashBadge.textContent = (piece.wash || 'Denim').toUpperCase();
  modalPriceTag.textContent = `${piece.price} PKR`;
  modalTitle.textContent = piece.title;
  modalDesc.textContent = piece.description;

  modalSpecs.textContent = '';
  const specRows = [
    ['Price', `${piece.price} PKR`],
    ['Garment & Fit', `${piece.garment} (${piece.fitDetail})`],
    ['Denim Wash', piece.wash],
    ['Theme', piece.theme],
    ['Placement', piece.placement],
    ['Medium', piece.medium],
    ['Care', piece.care]
  ];
  specRows.forEach(([label, value]) => {
    const row = document.createElement('div');
    row.className = 'modal-spec-row';
    const k = document.createElement('span');
    k.textContent = label;
    const v = document.createElement('strong');
    v.textContent = value;
    row.appendChild(k);
    row.appendChild(v);
    modalSpecs.appendChild(row);
  });

  modalStages.textContent = '';
  piece.stages.forEach((st, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'modal-stage-thumb';
    const img = document.createElement('img');
    img.src = st.img;
    img.alt = `${piece.title}: ${st.label}`;
    const span = document.createElement('span');
    span.textContent = st.label;
    btn.appendChild(img);
    btn.appendChild(span);
    btn.addEventListener('click', () => renderModalStage(idx));
    modalStages.appendChild(btn);
  });

  renderModalStage(startIndex);
  artworkModal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeArtworkModal() {
  artworkModal.classList.remove('open');
  document.body.style.overflow = '';
}

function openLightbox() {
  if (!modalMainImg.src) return;
  lightboxImg.src = modalMainImg.src;
  lightboxImg.alt = modalMainImg.alt;
  lightboxModal.classList.add('open');
}

function closeLightbox() {
  lightboxModal.classList.remove('open');
}

document.querySelectorAll('[data-open-piece]').forEach((el) => {
  el.addEventListener('click', () => openArtworkModal(el.dataset.openPiece, 0));
});

modalPrevStageBtn?.addEventListener('click', () => renderModalStage(currentStageIdx - 1));
modalNextStageBtn?.addEventListener('click', () => renderModalStage(currentStageIdx + 1));
modalMainImg?.addEventListener('click', openLightbox);
modalFullscreenBtn?.addEventListener('click', openLightbox);
lightboxCloseBtn?.addEventListener('click', closeLightbox);
lightboxModal?.addEventListener('click', (e) => {
  if (e.target === lightboxModal) closeLightbox();
});

modalCloseBtn?.addEventListener('click', closeArtworkModal);
modalDoneBtn?.addEventListener('click', closeArtworkModal);
artworkModal?.addEventListener('click', (e) => {
  if (e.target === artworkModal) closeArtworkModal();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (lightboxModal.classList.contains('open')) {
      closeLightbox();
    } else if (artworkModal.classList.contains('open')) {
      closeArtworkModal();
    }
  } else if (artworkModal.classList.contains('open') && !lightboxModal.classList.contains('open')) {
    if (e.key === 'ArrowLeft') renderModalStage(currentStageIdx - 1);
    if (e.key === 'ArrowRight') renderModalStage(currentStageIdx + 1);
  }
});

modalCommissionBtn?.addEventListener('click', () => {
  const piece = currentModalPiece;
  closeArtworkModal();
  startOrderForPiece(piece);
});

/* ---------- 14 Custom Painting Themes Synced with Order Form ---------- */
const selectedStyles = new Set();
const stylesSelectedSummary = document.getElementById('stylesSelectedSummary');
const formSelectedThemesWrap = document.getElementById('formSelectedThemesWrap');
const formSelectedThemes = document.getElementById('formSelectedThemes');
const clearStylesBtn = document.getElementById('clearStylesBtn');
const applyStylesBtn = document.getElementById('applyStylesBtn');

function renderSelectedStyles() {
  const list = Array.from(selectedStyles);
  stylesSelectedSummary.textContent = list.length
    ? `${list.length} selected: ${list.join(', ')}`
    : 'None selected yet. Click any theme card above.';

  document.querySelectorAll('.style-chip-card').forEach((card) => {
    card.classList.toggle('selected', selectedStyles.has(card.dataset.style));
  });

  formSelectedThemes.textContent = '';
  if (list.length > 0) {
    formSelectedThemesWrap.style.display = 'block';
    list.forEach((styleName) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'theme-pill-mini';
      btn.textContent = `${styleName} ×`;
      btn.addEventListener('click', () => {
        selectedStyles.delete(styleName);
        renderSelectedStyles();
        updateCommissionBrief();
      });
      formSelectedThemes.appendChild(btn);
    });
    const firstStyle = list[0];
    const themeSelect = document.getElementById('primaryTheme');
    Array.from(themeSelect.options).forEach((opt) => {
      if (opt.value.toLowerCase().includes(firstStyle.toLowerCase().split(' ')[0])) {
        themeSelect.value = opt.value;
      }
    });
  } else {
    formSelectedThemesWrap.style.display = 'none';
  }
}

document.querySelectorAll('.style-chip-card').forEach((card) => {
  card.addEventListener('click', () => {
    const s = card.dataset.style;
    if (selectedStyles.has(s)) {
      selectedStyles.delete(s);
    } else {
      selectedStyles.add(s);
    }
    renderSelectedStyles();
    updateCommissionBrief();
  });
});

clearStylesBtn?.addEventListener('click', () => {
  selectedStyles.clear();
  renderSelectedStyles();
  updateCommissionBrief();
});

applyStylesBtn?.addEventListener('click', () => {
  updateCommissionBrief();
});

/* ---------- Before / After Comparison Slider ---------- */
const COMPARE_SETS = {
  sunflower: {
    id: 'sunflower',
    title: 'Golden Sunflower Flares',
    before: 'assets/images/sunflower-wip-blank.jpg',
    after: 'assets/images/sunflower-final.jpg'
  },
  celestial: {
    id: 'celestial',
    title: 'Celestial Orbit Flares',
    before: 'assets/images/celestial-wip-tape.jpg',
    after: 'assets/images/celestial-final.jpg'
  }
};

let activeCompareKey = 'sunflower';
const compareRange = document.getElementById('compareRange');
const compareAfterLayer = document.getElementById('compareAfterLayer');
const compareDivider = document.getElementById('compareDivider');
const compareHandle = document.getElementById('compareHandle');
const compareBeforeImg = document.getElementById('compareBeforeImg');
const compareAfterImg = document.getElementById('compareAfterImg');
const compareTitle = document.getElementById('compareTitle');
const compareOpenModalBtn = document.getElementById('compareOpenModalBtn');

function setComparePosition(pct) {
  compareAfterLayer.style.clipPath = `inset(0 0 0 ${pct}%)`;
  compareDivider.style.left = `${pct}%`;
  compareHandle.style.left = `${pct}%`;
}

compareRange?.addEventListener('input', (e) => {
  setComparePosition(e.target.value);
});

document.querySelectorAll('[data-compare]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const set = COMPARE_SETS[btn.dataset.compare];
    if (!set) return;
    activeCompareKey = set.id;
    document.querySelectorAll('[data-compare]').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    compareTitle.textContent = set.title;
    compareBeforeImg.src = set.before;
    compareAfterImg.src = set.after;
    compareRange.value = 50;
    setComparePosition(50);
  });
});

compareOpenModalBtn?.addEventListener('click', () => {
  openArtworkModal(activeCompareKey, 0);
});

/* ---------- FAQ Accordion ---------- */
const toggleAllFaqsBtn = document.getElementById('toggleAllFaqsBtn');

document.querySelectorAll('.faq-trigger').forEach((trigger) => {
  trigger.addEventListener('click', () => {
    const item = trigger.closest('.faq-item');
    const panel = item.querySelector('.faq-panel');
    const isOpen = item.classList.contains('open');

    item.classList.toggle('open', !isOpen);
    trigger.setAttribute('aria-expanded', String(!isOpen));
    item.querySelector('.faq-plus').textContent = !isOpen ? '−' : '+';
    panel.style.maxHeight = !isOpen ? `${panel.scrollHeight + 24}px` : null;
  });
});

let allExpanded = false;
toggleAllFaqsBtn?.addEventListener('click', () => {
  allExpanded = !allExpanded;
  document.querySelectorAll('.faq-item').forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    const panel = item.querySelector('.faq-panel');
    item.classList.toggle('open', allExpanded);
    trigger.setAttribute('aria-expanded', String(allExpanded));
    item.querySelector('.faq-plus').textContent = allExpanded ? '−' : '+';
    panel.style.maxHeight = allExpanded ? `${panel.scrollHeight + 24}px` : null;
  });
  toggleAllFaqsBtn.textContent = allExpanded ? 'Collapse All' : 'Expand All';
});

/* ---------- Auth System: Client (Email Only) vs Admin Studio ---------- */
const clientRoleTab = document.getElementById('clientRoleTab');
const adminRoleTab = document.getElementById('adminRoleTab');
const clientLoginForm = document.getElementById('clientLoginForm');
const adminLoginForm = document.getElementById('adminLoginForm');
const clientLoginEmail = document.getElementById('clientLoginEmail');
const adminLoginEmail = document.getElementById('adminLoginEmail');
const adminLoginPasscode = document.getElementById('adminLoginPasscode');
const authErrorMsg = document.getElementById('authErrorMsg');

const sessionRoleBadge = document.getElementById('sessionRoleBadge');
const sessionHeading = document.getElementById('sessionHeading');
const sessionDesc = document.getElementById('sessionDesc');
const logoutBtn = document.getElementById('logoutBtn');
const adminStudioPanel = document.getElementById('adminStudioPanel');

function loadSession() {
  try {
    const raw = localStorage.getItem(STORAGE_SESSION_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  return { role: 'guest', email: '' };
}

function saveSession(session) {
  try {
    localStorage.setItem(STORAGE_SESSION_KEY, JSON.stringify(session));
  } catch {
    // ignore
  }
}

let currentSession = loadSession();

function showAuthError(msg) {
  authErrorMsg.textContent = msg;
  authErrorMsg.classList.toggle('visible', Boolean(msg));
}

function setLoginRoleTab(mode) {
  const isClient = mode === 'client';
  clientRoleTab.classList.toggle('active', isClient);
  adminRoleTab.classList.toggle('active', !isClient);
  clientLoginForm.style.display = isClient ? 'block' : 'none';
  adminLoginForm.style.display = isClient ? 'none' : 'block';
  showAuthError('');
}

clientRoleTab?.addEventListener('click', () => setLoginRoleTab('client'));
adminRoleTab?.addEventListener('click', () => setLoginRoleTab('admin'));

function renderSessionUI() {
  const isAdmin = currentSession.role === 'admin' && currentSession.email === ADMIN_EMAIL;
  const isClient = currentSession.role === 'client' && isValidEmail(currentSession.email);

  if (isAdmin) {
    sessionRoleBadge.textContent = 'STUDIO ADMIN';
    sessionHeading.textContent = `Signed in as Admin (${currentSession.email})`;
    sessionDesc.textContent = 'You have access to the Admin Editable Studio below. Add, update, or remove garments and edit the announcement banner.';
    logoutBtn.style.display = 'inline-flex';
    adminStudioPanel.classList.add('unlocked');
    if (headerLoginBtn) headerLoginBtn.textContent = 'Admin Studio';
    if (mobileLoginBtn) mobileLoginBtn.textContent = 'Admin Studio';
    renderAdminProductList();
  } else if (isClient) {
    sessionRoleBadge.textContent = 'CLIENT ACCOUNT';
    sessionHeading.textContent = `Signed in: ${currentSession.email}`;
    sessionDesc.textContent = 'Your email is saved on your commission orders below. Only Studio Admin accounts can access the editable catalog area.';
    logoutBtn.style.display = 'inline-flex';
    adminStudioPanel.classList.remove('unlocked');
    if (headerLoginBtn) headerLoginBtn.textContent = 'Account';
    if (mobileLoginBtn) mobileLoginBtn.textContent = 'Account';
    const orderEmailInput = document.getElementById('clientEmail');
    if (orderEmailInput && !orderEmailInput.value) {
      orderEmailInput.value = currentSession.email;
      updateCommissionBrief();
    }
  } else {
    sessionRoleBadge.textContent = 'NOT SIGNED IN';
    sessionHeading.textContent = 'Guest Mode';
    sessionDesc.textContent = 'Sign in with your email to save your customer details on orders, or sign in as Studio Admin to add and edit products, prices, and New Arrivals.';
    logoutBtn.style.display = 'none';
    adminStudioPanel.classList.remove('unlocked');
    if (headerLoginBtn) headerLoginBtn.textContent = 'Login';
    if (mobileLoginBtn) mobileLoginBtn.textContent = 'Login';
  }
}

clientLoginForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = sanitizeText(clientLoginEmail.value, 80).toLowerCase();
  if (!isValidEmail(email)) {
    showAuthError('Please enter a valid email address.');
    return;
  }
  if (email === ADMIN_EMAIL) {
    showAuthError('For Studio Admin editing, switch to the Admin Login tab and enter your passcode.');
    return;
  }
  showAuthError('');
  currentSession = { role: 'client', email };
  saveSession(currentSession);
  document.getElementById('clientEmail').value = email;
  renderSessionUI();
  updateCommissionBrief();
});

adminLoginForm?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = sanitizeText(adminLoginEmail.value, 80).toLowerCase();
  const pass = String(adminLoginPasscode.value || '');
  if (email !== ADMIN_EMAIL) {
    showAuthError('Admin editable access is restricted to the authorized studio admin email.');
    return;
  }
  const digest = await sha256Hex(pass);
  if (digest !== ADMIN_PASSCODE_SHA256) {
    showAuthError('Incorrect admin passcode.');
    return;
  }
  showAuthError('');
  adminLoginPasscode.value = '';
  currentSession = { role: 'admin', email };
  saveSession(currentSession);
  document.getElementById('clientEmail').value = email;
  renderSessionUI();
  updateCommissionBrief();
});

logoutBtn?.addEventListener('click', () => {
  currentSession = { role: 'guest', email: '' };
  saveSession(currentSession);
  renderSessionUI();
});

/* ---------- Admin Editable Studio Controls (Guarded by Admin Session) ---------- */
const adminProductForm = document.getElementById('adminProductForm');
const adminFormHeading = document.getElementById('adminFormHeading');
const adminEditId = document.getElementById('adminEditId');
const adminTitle = document.getElementById('adminTitle');
const adminGarmentType = document.getElementById('adminGarmentType');
const adminPrice = document.getElementById('adminPrice');
const adminWash = document.getElementById('adminWash');
const adminTheme = document.getElementById('adminTheme');
const adminBadge = document.getElementById('adminBadge');
const adminNewArrival = document.getElementById('adminNewArrival');
const adminImagePreset = document.getElementById('adminImagePreset');
const adminImageFile = document.getElementById('adminImageFile');
const adminDesc = document.getElementById('adminDesc');
const adminClearFormBtn = document.getElementById('adminClearFormBtn');
const adminProductList = document.getElementById('adminProductList');
const adminResetCatalogBtn = document.getElementById('adminResetCatalogBtn');

const studioNoticeText = document.getElementById('studioNoticeText');
const adminNoticeInput = document.getElementById('adminNoticeInput');
const adminSaveNoticeBtn = document.getElementById('adminSaveNoticeBtn');

let uploadedDataUrl = '';

function isAdminAuthenticated() {
  return currentSession.role === 'admin' && currentSession.email === ADMIN_EMAIL;
}

function loadStudioNotice() {
  try {
    const saved = localStorage.getItem(STORAGE_NOTICE_KEY);
    if (saved) {
      studioNoticeText.textContent = saved;
    }
  } catch {
    // ignore
  }
  if (adminNoticeInput) {
    adminNoticeInput.value = studioNoticeText.textContent;
  }
}

adminSaveNoticeBtn?.addEventListener('click', () => {
  if (!isAdminAuthenticated()) return;
  const txt = sanitizeText(adminNoticeInput.value, 140);
  if (!txt) return;
  studioNoticeText.textContent = txt;
  try {
    localStorage.setItem(STORAGE_NOTICE_KEY, txt);
  } catch {
    // ignore
  }
});

adminImageFile?.addEventListener('change', (e) => {
  const file = e.target.files?.[0];
  if (!file || !file.type.startsWith('image/')) return;
  const reader = new FileReader();
  reader.onload = () => {
    if (typeof reader.result === 'string') {
      uploadedDataUrl = reader.result;
    }
  };
  reader.readAsDataURL(file);
});

function clearAdminForm() {
  adminEditId.value = '';
  adminFormHeading.textContent = 'Add or Edit Garment';
  adminTitle.value = '';
  adminGarmentType.selectedIndex = 0;
  adminPrice.value = '500';
  adminWash.selectedIndex = 0;
  adminTheme.value = 'Custom Artwork';
  adminBadge.value = 'NEW IN';
  adminNewArrival.value = 'yes';
  adminImagePreset.selectedIndex = 0;
  adminImageFile.value = '';
  adminDesc.value = '';
  uploadedDataUrl = '';
}

adminClearFormBtn?.addEventListener('click', clearAdminForm);

adminProductForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!isAdminAuthenticated()) return;

  const title = sanitizeText(adminTitle.value, 80);
  if (!title) return;

  const garment = sanitizeText(adminGarmentType.value, 40);
  const price = Number(adminPrice.value) === 1000 ? 1000 : 500;
  const wash = sanitizeText(adminWash.value, 40);
  const theme = sanitizeText(adminTheme.value, 40) || 'Custom Artwork';
  const badge = sanitizeText(adminBadge.value, 20) || 'NEW IN';
  const isNewArrival = adminNewArrival.value === 'yes';
  const desc = sanitizeText(adminDesc.value, 320) || `Custom hand-painted ${garment.toLowerCase()} on ${wash.toLowerCase()}.`;
  const imgSrc = uploadedDataUrl || adminImagePreset.value;
  const tags = [garment === 'Denim Jacket' ? 'jacket' : 'jeans', 'graphic'];

  const editId = adminEditId.value;
  if (editId) {
    const existing = getArtworkById(editId);
    if (existing) {
      existing.title = title;
      existing.garment = garment;
      existing.price = price;
      existing.wash = wash;
      existing.theme = theme;
      existing.badge = badge;
      existing.isNewArrival = isNewArrival;
      existing.description = desc;
      existing.summary = desc;
      existing.tags = tags;
      if (uploadedDataUrl) {
        existing.stages[existing.stages.length - 1].img = uploadedDataUrl;
      }
    }
  } else {
    const newId = `custom-${Date.now()}`;
    catalog.unshift({
      id: newId,
      title,
      badge,
      isNewArrival,
      price,
      wash,
      garment,
      tags,
      theme,
      placement: garment === 'Denim Jacket' ? 'Full Back Panel (Jacket)' : 'Single Leg / Pocket Motif',
      fitDetail: `${garment} studio custom edition`,
      medium: 'Fabric and acrylic paints, heat-set varnish',
      care: 'Gentle manual cold wash; do not iron directly',
      summary: desc,
      description: desc,
      stages: [
        {
          label: 'Final',
          title: `${title} Studio Piece`,
          note: desc,
          img: imgSrc
        }
      ]
    });
  }

  saveCatalog(catalog);
  clearAdminForm();
  renderNewArrivals();
  renderCollectionGrid();
  renderAdminProductList();
});

function renderAdminProductList() {
  if (!adminProductList || !isAdminAuthenticated()) return;
  adminProductList.textContent = '';

  catalog.forEach((piece) => {
    const row = document.createElement('div');
    row.className = 'admin-item-row';

    const info = document.createElement('div');
    const title = document.createElement('strong');
    title.textContent = `${piece.title} (${piece.price} PKR)`;
    const meta = document.createElement('div');
    meta.style.fontSize = '12px';
    meta.style.color = '#525D6D';
    meta.textContent = `${piece.garment} · ${piece.badge}${piece.isNewArrival ? ' · New Arrival' : ''}`;
    info.appendChild(title);
    info.appendChild(meta);

    const actions = document.createElement('div');
    actions.className = 'admin-item-actions';

    const editBtn = document.createElement('button');
    editBtn.type = 'button';
    editBtn.className = 'btn btn-outline-dark btn-sm';
    editBtn.textContent = 'Edit';
    editBtn.addEventListener('click', () => {
      adminEditId.value = piece.id;
      adminFormHeading.textContent = `Editing: ${piece.title}`;
      adminTitle.value = piece.title;
      adminGarmentType.value = piece.garment;
      adminPrice.value = String(piece.price);
      adminWash.value = piece.wash;
      adminTheme.value = piece.theme;
      adminBadge.value = piece.badge;
      adminNewArrival.value = piece.isNewArrival ? 'yes' : 'no';
      adminDesc.value = piece.description;
      adminTitle.focus();
    });

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'btn btn-outline-dark btn-sm';
    delBtn.textContent = 'Delete';
    delBtn.addEventListener('click', () => {
      if (catalog.length <= 1) return;
      catalog = catalog.filter((item) => item.id !== piece.id);
      saveCatalog(catalog);
      renderNewArrivals();
      renderCollectionGrid();
      renderAdminProductList();
    });

    actions.appendChild(editBtn);
    actions.appendChild(delBtn);

    row.appendChild(info);
    row.appendChild(actions);
    adminProductList.appendChild(row);
  });
}

adminResetCatalogBtn?.addEventListener('click', () => {
  if (!isAdminAuthenticated()) return;
  catalog = DEFAULT_ARTWORKS.map((item) => ({
    ...item,
    price: randomDummyPrice()
  }));
  saveCatalog(catalog);
  clearAdminForm();
  renderNewArrivals();
  renderCollectionGrid();
  renderAdminProductList();
});

/* ---------- Live Order / Commission Brief Builder (JazzCash & EasyPaisa Only) ---------- */
const clientName = document.getElementById('clientName');
const clientEmail = document.getElementById('clientEmail');
const clientCity = document.getElementById('clientCity');
const selectedArticlePrice = document.getElementById('selectedArticlePrice');
const garmentType = document.getElementById('garmentType');
const denimWash = document.getElementById('denimWash');
const primaryTheme = document.getElementById('primaryTheme');
const artworkPlacement = document.getElementById('artworkPlacement');
const designIdea = document.getElementById('designIdea');
const briefPreview = document.getElementById('briefPreview');
const whatsappOrderBtn = document.getElementById('whatsappOrderBtn');
const emailOrderBtn = document.getElementById('emailOrderBtn');
const copyBriefBtn = document.getElementById('copyBriefBtn');
const copyToast = document.getElementById('copyToast');
const resetFormBtn = document.getElementById('resetFormBtn');

let selectedPayment = 'JazzCash';

document.querySelectorAll('.payment-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    selectedPayment = btn.dataset.payment;
    document.querySelectorAll('.payment-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    updateCommissionBrief();
  });
});

function updateCommissionBrief() {
  const name = sanitizeText(clientName.value, 60) || 'Guest';
  const email = sanitizeText(clientEmail.value, 80) || (currentSession.email || 'Not provided');
  const city = sanitizeText(clientCity.value, 60) || 'Lahore, Pakistan';
  const priceText = sanitizeText(selectedArticlePrice.value, 40);
  const garment = sanitizeText(garmentType.value, 40);
  const wash = sanitizeText(denimWash.value, 40);
  const themeMain = sanitizeText(primaryTheme.value, 50);
  const extraThemes = Array.from(selectedStyles);
  const themeSummary = extraThemes.length ? `${themeMain} (${extraThemes.join(', ')})` : themeMain;
  const placement = sanitizeText(artworkPlacement.value, 50);
  const idea = sanitizeText(designIdea.value, 500) || 'Custom hand-painted artwork (details to follow)';

  const message = [
    `Canvas & Clothes Order Brief`,
    `Name: ${name}`,
    `Email: ${email}`,
    `Location: ${city}`,
    `Garment: ${garment} (${wash})`,
    `Price: ${priceText}`,
    `Theme: ${themeSummary}`,
    `Placement: ${placement}`,
    `Payment: ${selectedPayment}`,
    `Details: ${idea}`,
    `Please confirm order availability and timeline.`
  ].join('\n');

  briefPreview.textContent = message;

  const encoded = encodeURIComponent(message);
  whatsappOrderBtn.href = `https://wa.me/923214149899?text=${encoded}`;
  emailOrderBtn.href = `mailto:okamimeam@gmail.com?subject=${encodeURIComponent(`Canvas & Clothes Order: ${garment} (${priceText})`)}&body=${encoded}`;
}

[clientName, clientEmail, clientCity, selectedArticlePrice, garmentType, denimWash, primaryTheme, artworkPlacement, designIdea].forEach((el) => {
  el?.addEventListener('input', updateCommissionBrief);
  el?.addEventListener('change', updateCommissionBrief);
});

function shakeIfEmptyBrief() {
  if (!designIdea.value.trim() && selectedStyles.size === 0) {
    if (!prefersReducedMotion) {
      designIdea.classList.remove('motion-shake');
      void designIdea.offsetWidth;
      designIdea.classList.add('motion-shake');
    }
    designIdea.focus();
  }
}

whatsappOrderBtn?.addEventListener('click', shakeIfEmptyBrief);
emailOrderBtn?.addEventListener('click', shakeIfEmptyBrief);

copyBriefBtn?.addEventListener('click', async () => {
  shakeIfEmptyBrief();
  try {
    await navigator.clipboard.writeText(briefPreview.textContent);
    copyToast.textContent = 'Order copied. Paste directly into @okamimeam on Instagram.';
    copyToast.classList.add('visible');
    setTimeout(() => copyToast.classList.remove('visible'), 3600);
  } catch {
    copyToast.textContent = 'Select and copy the order box above for @okamimeam on Instagram.';
    copyToast.classList.add('visible');
  }
});

resetFormBtn?.addEventListener('click', () => {
  clientName.value = '';
  clientEmail.value = currentSession.email || '';
  clientCity.value = 'Lahore, Pakistan';
  selectedArticlePrice.selectedIndex = 0;
  garmentType.selectedIndex = 0;
  denimWash.selectedIndex = 0;
  primaryTheme.selectedIndex = 0;
  artworkPlacement.selectedIndex = 0;
  designIdea.value = '';
  selectedPayment = 'JazzCash';
  document.querySelectorAll('.payment-btn').forEach((b, i) => b.classList.toggle('active', i === 0));
  selectedStyles.clear();
  renderSelectedStyles();
  updateCommissionBrief();
});

document.getElementById('backToTopBtn')?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
});

/* ---------- Initialize Storefront ---------- */
loadStudioNotice();
renderNewArrivals();
renderCollectionGrid();
renderSelectedStyles();
renderSessionUI();
updateCommissionBrief();
setTimeout(() => {
  moveFilterIndicator(document.querySelector('.filter-tab.active'));
}, 60);
