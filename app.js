/* ==========================================================================
   CANVAS & CLOTHES: Studio Interactions, Chronological Stages & Sanitized Brief
   ========================================================================== */

const ARTWORKS = {
  jellyfish: {
    id: 'jellyfish',
    title: 'Kurage Jellyfish Jacket',
    wash: 'Classic Blue Denim',
    garment: 'Denim Jacket',
    theme: 'Motifs',
    placement: 'Full Back Panel (Jacket)',
    medium: 'Fabric and acrylic paints, heat-set varnish',
    description:
      'Six-stage studio progression on a washed-blue denim jacket back panel, moving from an opaque white primer silhouette to layered cobalt shading, bright tentacle highlights, and Japanese lettering.',
    stages: [
      {
        label: '01 Base',
        title: 'Stage 01: Opaque White Base Coat',
        note: 'Initial white silhouette and "JELLY FISH / クラゲ KURAGE" lettering blocked in to prime the blue denim weave.',
        img: 'assets/images/jellyfish-wip-base.jpg'
      },
      {
        label: '02 Shade',
        title: 'Stage 02: First Cobalt Shading',
        note: 'Mixing indigo and cobalt tones on the studio palette to build translucent jellyfish depth.',
        img: 'assets/images/jellyfish-wip-shading.jpg'
      },
      {
        label: '03 Layer',
        title: 'Stage 03: Layered Acrylics & Brushes',
        note: 'Layering sky-blue and violet gradients with Sakura acrylics and fine flat and liner brushes.',
        img: 'assets/images/jellyfish-studio-tools.jpg'
      },
      {
        label: '04 Glow',
        title: 'Stage 04: Tendril Highlights & Bubbles',
        note: 'Adding crisp white rim highlights, floating bubbles, and edge dots along the tendrils.',
        img: 'assets/images/jellyfish-wip-glow.jpg'
      },
      {
        label: '05 Detail',
        title: 'Stage 05: Close-Up Inspection',
        note: 'Close inspection of the shaded bell, fine tentacles, and lettering prior to final curing.',
        img: 'assets/images/jellyfish-closeup.jpg'
      },
      {
        label: '06 Final',
        title: 'Stage 06: Varnished & Heat-Set Jacket',
        note: 'Completed denim jacket sealed with protective varnish and heat-cured for manual washing.',
        img: 'assets/images/jellyfish-final.jpg'
      }
    ]
  },
  spidey: {
    id: 'spidey',
    title: 'Anansi & Spidey Jeans',
    wash: 'Light Grey / Acid Wash',
    garment: 'Denim Jeans',
    theme: 'Gothic & Graphic',
    placement: 'Single Leg / Pocket Motif',
    medium: 'Fabric ink, crimson-black acrylic, heat-cured varnish',
    description:
      'Six-stage studio progression on light grey wide-leg jeans, from freehand pencil layout across the pocket to ink web curves, solid spider silhouette, crimson shading, and bilingual lettering.',
    stages: [
      {
        label: '01 Sketch',
        title: 'Stage 01: Pencil Layout on Denim',
        note: 'Mapping the web curves across the front pocket, belt loops, and upper thigh directly on grey denim.',
        img: 'assets/images/spidey-wip-sketch.jpg'
      },
      {
        label: '02 Web Ink',
        title: 'Stage 02: Pocket Web Linework',
        note: 'Inking clean radial web lines wrapping over the front pocket seam and down the drop thread.',
        img: 'assets/images/spidey-wip-web.jpg'
      },
      {
        label: '03 Spider',
        title: 'Stage 03: Spider Silhouette Fill',
        note: 'Blocking the angular spider body and legs in matte black fabric pigment.',
        img: 'assets/images/spidey-wip-spider.jpg'
      },
      {
        label: '04 Crimson',
        title: 'Stage 04: Crimson Accents & Lettering',
        note: 'Adding crimson highlights around the spider legs alongside hand-lettered "SPIDEY", "ANANSI", and "عنكبوت".',
        img: 'assets/images/spidey-wip-crimson.jpg'
      },
      {
        label: '05 Detail',
        title: 'Stage 05: Macro Texture Check',
        note: 'Inspecting line sharpness and crimson shading across the twill grain before heat-setting.',
        img: 'assets/images/spidey-closeup.jpg'
      },
      {
        label: '06 Final',
        title: 'Stage 06: Sealed Wide-Leg Jeans',
        note: 'Varnished and heat-cured finished garment ready to wear.',
        img: 'assets/images/spidey-final.jpg'
      }
    ]
  },
  sunflower: {
    id: 'sunflower',
    title: 'Golden Sunflower Flares',
    wash: 'Jet Black Denim',
    garment: 'Denim Jeans',
    theme: 'Floral & Botanical',
    placement: 'Single Leg / Pocket Motif',
    medium: 'Opaque white primer, botanical acrylics, gloss varnish',
    description:
      'Seven-stage studio progression on jet-black flare jeans, showing how dark denim is primed in opaque white before layering orange and yellow petals, green foliage, and gloss varnish.',
    stages: [
      {
        label: '01 Raw',
        title: 'Stage 01: Chalk Sketch on Black Denim',
        note: 'Light freehand chalk flower outlines mapped onto blank jet-black flare denim prior to taping.',
        img: 'assets/images/sunflower-wip-blank.jpg'
      },
      {
        label: '02 Base',
        title: 'Stage 02: Opaque White Primer',
        note: 'Blocking every petal and leaf in white primer so yellow and orange pigments read clearly over black denim.',
        img: 'assets/images/sunflower-wip-base.jpg'
      },
      {
        label: '03 Orange',
        title: 'Stage 03: Warm Orange Shading',
        note: 'Blending burnt-orange petal bases outward toward lighter tips.',
        img: 'assets/images/sunflower-wip-shading.jpg'
      },
      {
        label: '04 Yellow',
        title: 'Stage 04: Golden Yellow Layering',
        note: 'Adding warm yellow highlights across the petals and fine leaf structure.',
        img: 'assets/images/sunflower-wip-yellow.jpg'
      },
      {
        label: '05 Varnish',
        title: 'Stage 05: Protective Gloss Varnish',
        note: 'Applying gloss varnish over the green stems, leaves, and dark flower centers.',
        img: 'assets/images/sunflower-wip-varnish.jpg'
      },
      {
        label: '06 Detail',
        title: 'Stage 06: Botanical Close-Up',
        note: 'Detailed check of cured petal gradients and dark-wash contrast.',
        img: 'assets/images/sunflower-closeup.jpg'
      },
      {
        label: '07 Final',
        title: 'Stage 07: Final Heat-Set Flares',
        note: 'Finished raw-hem jet-black flare jeans ready for delivery.',
        img: 'assets/images/sunflower-final.jpg'
      }
    ]
  },
  celestial: {
    id: 'celestial',
    title: 'Celestial Orbit Flares',
    wash: 'Deep Indigo Denim',
    garment: 'Denim Jeans',
    theme: 'Cosmic / Celestial',
    placement: 'Single Leg / Pocket Motif',
    medium: 'Precision white fabric paint, heat-set matte seal',
    description:
      'Six-stage studio progression along the front vertical seam of mid-indigo flare jeans, moving from masking tape framing and geometric circles to sunburst rays, planet details, and varnish sealing.',
    stages: [
      {
        label: '01 Tape',
        title: 'Stage 01: Seam Masking Tape Framing',
        note: 'Framing a narrow vertical painting window aligned beside the front leg seam.',
        img: 'assets/images/celestial-wip-tape.jpg'
      },
      {
        label: '02 Outline',
        title: 'Stage 02: Planetary Sphere Outlines',
        note: 'Spacing and painting balanced circles down the vertical axis with a fine round brush.',
        img: 'assets/images/celestial-wip-outline.jpg'
      },
      {
        label: '03 Detail',
        title: 'Stage 03: Sunburst & Ring Brushwork',
        note: 'Adding solar rays, crater shading, Saturn rings, and small orbital stars.',
        img: 'assets/images/celestial-wip-brushes.jpg'
      },
      {
        label: '04 Pre-Seal',
        title: 'Stage 04: Pre-Varnish Alignment Check',
        note: 'Checking white contrast inside the taped frame before removing tape and sealing.',
        img: 'assets/images/celestial-wip-preseal.jpg'
      },
      {
        label: '05 Detail',
        title: 'Stage 05: Cured Linework Detail',
        note: 'Inspecting clean edges and star dots along the indigo denim weave.',
        img: 'assets/images/celestial-closeup.jpg'
      },
      {
        label: '06 Final',
        title: 'Stage 06: Final Sealed Indigo Flares',
        note: 'Completed indigo flare jeans sealed and heat-set for daily wear.',
        img: 'assets/images/celestial-final.jpg'
      }
    ]
  }
};

/* ---------- Security: Input Sanitization ---------- */
function sanitizeText(str, maxLen = 400) {
  return String(str || '')
    .replace(/[<>`{}]/g, '')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .trim()
    .slice(0, maxLen);
}

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const siteHeader = document.getElementById('siteHeader');

function syncHeaderScroll() {
  if (siteHeader) {
    siteHeader.classList.toggle('scrolled', window.scrollY > 40);
  }
}
window.addEventListener('scroll', syncHeaderScroll, { passive: true });
syncHeaderScroll();

/* ---------- Mobile Navigation Drawer ---------- */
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
  let activeBtn = null;
  document.querySelectorAll('.filter-tab').forEach((t) => {
    const isMatch = t.dataset.filter === filter;
    t.classList.toggle('active', isMatch);
    if (isMatch) activeBtn = t;
  });
  moveFilterIndicator(activeBtn);

  document.querySelectorAll('.art-card').forEach((card) => {
    const tags = (card.dataset.tags || '').split(' ');
    const show = filter === 'all' || tags.includes(filter);
    card.classList.toggle('hidden-card', !show);
  });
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

setTimeout(() => {
  moveFilterIndicator(document.querySelector('.filter-tab.active'));
}, 50);

/* ---------- Complete Chronological Artwork Process Modal & Lightbox ---------- */
const artworkModal = document.getElementById('artworkModal');
const modalCloseBtn = document.getElementById('modalCloseBtn');
const modalDoneBtn = document.getElementById('modalDoneBtn');
const modalMainImg = document.getElementById('modalMainImg');
const modalStages = document.getElementById('modalStages');
const modalWashBadge = document.getElementById('modalWashBadge');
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

  modalStageCounter.textContent = `Stage ${String(currentStageIdx + 1).padStart(2, '0')} / ${String(stages.length).padStart(2, '0')}`;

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
  const piece = ARTWORKS[id];
  if (!piece) return;
  currentModalPiece = piece;

  modalWashBadge.textContent = piece.wash.toUpperCase();
  modalTitle.textContent = piece.title;
  modalDesc.textContent = piece.description;

  modalSpecs.textContent = '';
  const specRows = [
    ['Garment', piece.garment],
    ['Denim Wash', piece.wash],
    ['Theme', piece.theme],
    ['Placement', piece.placement],
    ['Process Photos', `${piece.stages.length} chronological stages`],
    ['Medium', piece.medium]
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
  if (currentModalPiece) {
    document.getElementById('garmentType').value = currentModalPiece.garment;
    const washSelect = document.getElementById('denimWash');
    Array.from(washSelect.options).forEach((opt) => {
      if (opt.value.toUpperCase() === currentModalPiece.wash.toUpperCase()) {
        washSelect.value = opt.value;
      }
    });
    const themeSelect = document.getElementById('primaryTheme');
    Array.from(themeSelect.options).forEach((opt) => {
      if (opt.value.toUpperCase() === currentModalPiece.theme.toUpperCase()) {
        themeSelect.value = opt.value;
      }
    });
    document.getElementById('artworkPlacement').value = currentModalPiece.placement;
    document.getElementById('designIdea').value = `Similar to "${currentModalPiece.title}"`;
    updateCommissionBrief();
  }
  closeArtworkModal();
  document.getElementById('commission')?.scrollIntoView({ behavior: 'smooth' });
});

/* ---------- 14 Custom Painting Themes Synced with Commission Form ---------- */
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

/* ---------- Live Commission Brief Builder ---------- */
const clientName = document.getElementById('clientName');
const clientCity = document.getElementById('clientCity');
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
  const city = sanitizeText(clientCity.value, 60) || 'Lahore, Pakistan';
  const garment = sanitizeText(garmentType.value, 40);
  const wash = sanitizeText(denimWash.value, 40);
  const themeMain = sanitizeText(primaryTheme.value, 50);
  const extraThemes = Array.from(selectedStyles);
  const themeSummary = extraThemes.length ? `${themeMain} (${extraThemes.join(', ')})` : themeMain;
  const placement = sanitizeText(artworkPlacement.value, 50);
  const idea = sanitizeText(designIdea.value, 500) || 'Custom hand-painted artwork (details to follow)';

  const message = [
    `Canvas & Clothes Commission Brief`,
    `Name: ${name}`,
    `Location: ${city}`,
    `Garment: ${garment} (${wash})`,
    `Theme: ${themeSummary}`,
    `Placement: ${placement}`,
    `Payment: ${selectedPayment}`,
    `Idea: ${idea}`,
    `Please share an estimated price quote and timeline.`
  ].join('\n');

  briefPreview.textContent = message;

  const encoded = encodeURIComponent(message);
  whatsappOrderBtn.href = `https://wa.me/923214149899?text=${encoded}`;
  emailOrderBtn.href = `mailto:okamimeam@gmail.com?subject=${encodeURIComponent(`Canvas & Clothes Commission: ${garment}`)}&body=${encoded}`;
}

[clientName, clientCity, garmentType, denimWash, primaryTheme, artworkPlacement, designIdea].forEach((el) => {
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
    copyToast.textContent = 'Brief copied. Paste directly into @okamimeam on Instagram.';
    copyToast.classList.add('visible');
    setTimeout(() => copyToast.classList.remove('visible'), 3600);
  } catch {
    copyToast.textContent = 'Select and copy the brief box above for @okamimeam on Instagram.';
    copyToast.classList.add('visible');
  }
});

resetFormBtn?.addEventListener('click', () => {
  clientName.value = '';
  clientCity.value = 'Lahore, Pakistan';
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

/* ---------- Back to Top ---------- */
document.getElementById('backToTopBtn')?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
});

renderSelectedStyles();
updateCommissionBrief();
