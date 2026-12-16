/* ==========================================================================
   CANVAS & CLOTHES — Motion-Framer Patterns, Chronological Process Review,
   14+ Theme Builder, EasyPaisa/JazzCash & Input Security
   ========================================================================== */

const ARTWORKS = {
  jellyfish: {
    id: 'jellyfish',
    title: 'KURAGE JELLYFISH JACKET',
    wash: 'CLASSIC BLUE DENIM',
    garment: 'Denim Jacket',
    theme: 'Motifs',
    placement: 'Full Back Panel (Jacket)',
    medium: 'Fabric & acrylic paints + heat-set varnish',
    description:
      'COMPLETE 6-STAGE STUDIO EVOLUTION ACROSS A CLASSIC WASHED-BLUE DENIM JACKET BACK PANEL — FROM OPAQUE WHITE UNDERCOAT TO LUMINOUS COBALT TENDRILS, BUBBLES, AND JAPANESE クラゲ LETTERING.',
    stages: [
      {
        label: '01 BASE',
        title: 'STAGE 01 · OPAQUE WHITE BASE COAT',
        note: 'Initial white silhouette and "JELLY FISH / クラゲ KURAGE" lettering blocked cleanly to prime the blue denim weave.',
        img: 'assets/images/jellyfish-wip-base.jpg'
      },
      {
        label: '02 SHADE',
        title: 'STAGE 02 · FIRST COBALT SHADING',
        note: 'Mixing soft indigo and cobalt tones on the studio palette to establish translucent jellyfish depth.',
        img: 'assets/images/jellyfish-wip-shading.jpg'
      },
      {
        label: '03 LAYER',
        title: 'STAGE 03 · LAYERED ACRYLICS & TOOLS',
        note: 'Building opaque light-blue and violet gradients with Sakura acrylics and fine flat/liner brushes.',
        img: 'assets/images/jellyfish-studio-tools.jpg'
      },
      {
        label: '04 GLOW',
        title: 'STAGE 04 · TENDRIL HIGHLIGHTS & BUBBLES',
        note: 'Adding crisp white rim highlights, floating bubbles, and bright bioluminescent edge dots.',
        img: 'assets/images/jellyfish-wip-glow.jpg'
      },
      {
        label: '05 DETAIL',
        title: 'STAGE 05 · FULL DETAIL INSPECTION',
        note: 'Close-up check of delicate tentacles, stippled glow, and crisp typography before final curing.',
        img: 'assets/images/jellyfish-closeup.jpg'
      },
      {
        label: '06 FINAL',
        title: 'STAGE 06 · VARNISHED & HEAT-SET JACKET',
        note: 'Finished studio garment sealed with protective varnish and heat-cured for long-lasting wear.',
        img: 'assets/images/jellyfish-final.jpg'
      }
    ]
  },
  spidey: {
    id: 'spidey',
    title: 'ANANSI & SPIDEY JEANS',
    wash: 'LIGHT GREY / ACID WASH',
    garment: 'Denim Jeans',
    theme: 'Gothic & Graphic',
    placement: 'Single Leg / Pocket Motif',
    medium: 'Fabric ink, crimson-black acrylic & heat-cured varnish',
    description:
      'COMPLETE 6-STAGE STUDIO EVOLUTION ON LIGHT-WASH GREY WIDE-LEG JEANS — FROM FREEHAND PENCIL SKETCHING TO POCKET-WRAP WEB INKWORK, SPIDER FILL, CRIMSON SHADOWS, AND ARABIC/LATIN LETTERING.',
    stages: [
      {
        label: '01 SKETCH',
        title: 'STAGE 01 · RAW PENCIL LAYOUT',
        note: 'Mapping web strands across the front pocket, belt loops, and thigh proportion directly onto washed grey denim.',
        img: 'assets/images/spidey-wip-sketch.jpg'
      },
      {
        label: '02 WEB INK',
        title: 'STAGE 02 · POCKET WEB LINEWORK',
        note: 'Inking crisp architectural spiderweb curves radiating from the pocket seam down into the drop thread.',
        img: 'assets/images/spidey-wip-web.jpg'
      },
      {
        label: '03 SPIDER',
        title: 'STAGE 03 · SPIDER SILHOUETTE FILL',
        note: 'Blocking the sharp angular spider body and eight tapered legs with deep matte black fabric pigment.',
        img: 'assets/images/spidey-wip-spider.jpg'
      },
      {
        label: '04 CRIMSON',
        title: 'STAGE 04 · CRIMSON ACCENTS & TYPE',
        note: 'Adding crimson-red edge highlights around the spider plus hand-lettered "SPIDEY", "ANANSI", and "عنكبوت".',
        img: 'assets/images/spidey-wip-crimson.jpg'
      },
      {
        label: '05 DETAIL',
        title: 'STAGE 05 · MACRO TEXTURE CHECK',
        note: 'Close-up studio inspection of crimson shading and denim grain before heat-setting.',
        img: 'assets/images/spidey-closeup.jpg'
      },
      {
        label: '06 FINAL',
        title: 'STAGE 06 · SEALED WIDE-LEG JEANS',
        note: 'Varnished and heat-cured finished piece ready for daily wear.',
        img: 'assets/images/spidey-final.jpg'
      }
    ]
  },
  sunflower: {
    id: 'sunflower',
    title: 'GOLDEN SUNFLOWER FLARES',
    wash: 'JET BLACK DENIM',
    garment: 'Denim Jeans',
    theme: 'Floral & Botanical',
    placement: 'Single Leg / Pocket Motif',
    medium: 'Opaque white base, botanical acrylics & gloss varnish',
    description:
      'COMPLETE 7-STAGE STUDIO EVOLUTION ON JET-BLACK FLARE JEANS — DEMONSTRATING HOW DARK DENIM IS PRIMED IN WHITE BEFORE BUILDING AMBER, GOLD, AND FOREST-GREEN BOTANICAL LAYERS AND GLOSS VARNISH.',
    stages: [
      {
        label: '01 RAW',
        title: 'STAGE 01 · CHALK SKETCH ON BLACK DENIM',
        note: 'Light freehand chalk outlines mapped onto blank jet-black flare denim prior to taping.',
        img: 'assets/images/sunflower-wip-blank.jpg'
      },
      {
        label: '02 BASE',
        title: 'STAGE 02 · OPAQUE WHITE BASE PRIMER',
        note: 'Blocking every petal and leaf in opaque white so warm yellows and oranges stay luminous over black fabric.',
        img: 'assets/images/sunflower-wip-base.jpg'
      },
      {
        label: '03 ORANGE',
        title: 'STAGE 03 · WARM AMBER & ORANGE SHADING',
        note: 'Blending warm burnt-orange petal bases outward toward lighter tips.',
        img: 'assets/images/sunflower-wip-shading.jpg'
      },
      {
        label: '04 YELLOW',
        title: 'STAGE 04 · GOLDEN PETAL LAYERING',
        note: 'Adding golden yellow highlights across the petals and fine leaf structure.',
        img: 'assets/images/sunflower-wip-yellow.jpg'
      },
      {
        label: '05 VARNISH',
        title: 'STAGE 05 · PROTECTIVE VARNISH COAT',
        note: 'Applying gloss protective varnish over the finished green stems, leaves, and sunflower centers.',
        img: 'assets/images/sunflower-wip-varnish.jpg'
      },
      {
        label: '06 DETAIL',
        title: 'STAGE 06 · BOTANICAL CLOSE-UP',
        note: 'Detailed inspection of cured petal gradients and dark-wash contrast.',
        img: 'assets/images/sunflower-closeup.jpg'
      },
      {
        label: '07 FINAL',
        title: 'STAGE 07 · FINAL HEAT-SET FLARES',
        note: 'Finished raw-hem jet-black flare jeans ready for dispatch.',
        img: 'assets/images/sunflower-final.jpg'
      }
    ]
  },
  celestial: {
    id: 'celestial',
    title: 'CELESTIAL ORBIT FLARES',
    wash: 'DEEP INDIGO DENIM',
    garment: 'Denim Jeans',
    theme: 'Cosmic / Celestial',
    placement: 'Single Leg / Pocket Motif',
    medium: 'Precision white fabric paint + heat-set matte seal',
    description:
      'COMPLETE 6-STAGE STUDIO EVOLUTION ALONG THE VERTICAL FRONT SEAM OF INDIGO FLARE JEANS — FROM TAPE FRAMING AND GEOMETRIC PLANET OUTLINES TO FINE-LINER RINGS AND VARNISH SEALING.',
    stages: [
      {
        label: '01 TAPE',
        title: 'STAGE 01 · SEAM MASKING TAPE PREP',
        note: 'Framing a crisp vertical composition window aligned parallel to the front leg seam.',
        img: 'assets/images/celestial-wip-tape.jpg'
      },
      {
        label: '02 OUTLINE',
        title: 'STAGE 02 · PLANETARY CIRCLE OUTLINES',
        note: 'Spacing and painting balanced planetary spheres down the vertical axis with a fine round brush.',
        img: 'assets/images/celestial-wip-outline.jpg'
      },
      {
        label: '03 DETAIL',
        title: 'STAGE 03 · SUNBURST & RING BRUSHWORK',
        note: 'Detailing radiating solar rays, textured cratered moons, Saturn rings, and orbital dots.',
        img: 'assets/images/celestial-wip-brushes.jpg'
      },
      {
        label: '04 PRE-SEAL',
        title: 'STAGE 04 · PRE-VARNISH FULL ALIGNMENT',
        note: 'Checking crisp monochrome contrast inside the masked frame prior to tape removal and varnish.',
        img: 'assets/images/celestial-wip-preseal.jpg'
      },
      {
        label: '05 CLOSE-UP',
        title: 'STAGE 05 · CURED LINEWORK DETAIL',
        note: 'Close-up check after removing painter tape, showing sharp starlight dots and clean indigo weave.',
        img: 'assets/images/celestial-closeup.jpg'
      },
      {
        label: '06 FINAL',
        title: 'STAGE 06 · FINAL SEALED INDIGO FLARES',
        note: 'Completed custom indigo flare jeans sealed and heat-set for wear.',
        img: 'assets/images/celestial-final.jpg'
      }
    ]
  }
};

/* ---------- Security: Input Sanitization Helper ---------- */
function sanitizeText(str, maxLen = 400) {
  return String(str || '')
    .replace(/[<>`{}]/g, '')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .trim()
    .slice(0, maxLen);
}

/* ---------- Motion-Framer: Scroll Progress & Hero Parallax ---------- */
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const scrollProgressBar = document.getElementById('scrollProgress');
const heroParallaxStrip = document.getElementById('heroParallaxStrip');
const siteHeader = document.getElementById('siteHeader');

function onScrollUpdate() {
  const scrollY = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;

  if (scrollProgressBar) {
    scrollProgressBar.style.transform = `scaleX(${progress})`;
  }
  if (siteHeader) {
    siteHeader.classList.toggle('scrolled', scrollY > 40);
  }
  if (heroParallaxStrip && !prefersReducedMotion && window.innerWidth > 768) {
    const shift = Math.min(36, scrollY * 0.08);
    heroParallaxStrip.style.transform = `translate3d(0, ${shift}px, 0)`;
  }
}

window.addEventListener('scroll', onScrollUpdate, { passive: true });
onScrollUpdate();

/* ---------- Motion-Framer: Staggered whileInView Observer ---------- */
const revealEls = Array.from(document.querySelectorAll('[data-motion="reveal"]'));
if (prefersReducedMotion || !('IntersectionObserver' in window)) {
  revealEls.forEach((el) => el.classList.add('in-view'));
} else {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      let staggerIndex = 0;
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = Math.min(staggerIndex * 70, 280);
          entry.target.style.transitionDelay = `${delay}ms`;
          entry.target.classList.add('in-view');
          staggerIndex += 1;
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );
  revealEls.forEach((el) => revealObserver.observe(el));
}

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

/* ---------- Motion-Framer Shared layoutId Filter Tab Indicator ---------- */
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
    if (show && !prefersReducedMotion) {
      card.classList.remove('stage-animate-in');
      void card.offsetWidth;
      card.classList.add('stage-animate-in');
    }
  });
}

document.querySelectorAll('.filter-tab').forEach((tab) => {
  tab.addEventListener('click', () => applyCollectionFilter(tab.dataset.filter));
});

document.querySelectorAll('[data-jump-filter]').forEach((tile) => {
  tile.addEventListener('click', () => applyCollectionFilter(tile.dataset.jumpFilter));
});

window.addEventListener('resize', () => {
  const active = document.querySelector('.filter-tab.active');
  moveFilterIndicator(active);
});

setTimeout(() => {
  moveFilterIndicator(document.querySelector('.filter-tab.active'));
}, 50);

/* ---------- Hero Garment Tiles Open Process Modal ---------- */
document.querySelectorAll('[data-open-piece]').forEach((btn) => {
  btn.addEventListener('click', () => openArtworkModal(btn.dataset.openPiece, 0));
});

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
  modalMainImg.alt = `${currentModalPiece.title} — ${st.title}`;
  if (!prefersReducedMotion) {
    modalMainImg.classList.remove('stage-animate-in');
    void modalMainImg.offsetWidth;
    modalMainImg.classList.add('stage-animate-in');
  }

  modalStageCounter.textContent = `STAGE ${String(currentStageIdx + 1).padStart(2, '0')} / ${String(stages.length).padStart(2, '0')}`;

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

  modalWashBadge.textContent = piece.wash;
  modalTitle.textContent = piece.title;
  modalDesc.textContent = piece.description;

  modalSpecs.textContent = '';
  const specRows = [
    ['GARMENT BASE', piece.garment],
    ['DENIM WASH', piece.wash],
    ['THEME', piece.theme],
    ['PLACEMENT', piece.placement],
    ['TOTAL PROCESS', `${piece.stages.length} CHRONOLOGICAL STAGES`],
    ['MEDIUM & FINISH', piece.medium]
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
    img.alt = `${piece.title} — ${st.label}`;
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

document.querySelectorAll('.art-card').forEach((card) => {
  card.addEventListener('click', () => openArtworkModal(card.dataset.id, 0));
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
      if (opt.value.toUpperCase() === currentModalPiece.wash) {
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
    document.getElementById('designIdea').value = `INSPIRED BY "${currentModalPiece.title}"`;
    updateCommissionBrief();
  }
  closeArtworkModal();
  document.getElementById('commission')?.scrollIntoView({ behavior: 'smooth' });
});

/* ---------- 14+ Custom Theme Selector Synced with Commission Form ---------- */
const selectedStyles = new Set();
const stylesSelectedSummary = document.getElementById('stylesSelectedSummary');
const formSelectedThemesWrap = document.getElementById('formSelectedThemesWrap');
const formSelectedThemes = document.getElementById('formSelectedThemes');
const clearStylesBtn = document.getElementById('clearStylesBtn');
const applyStylesBtn = document.getElementById('applyStylesBtn');

function renderSelectedStyles() {
  const list = Array.from(selectedStyles);
  stylesSelectedSummary.textContent = list.length
    ? `${list.length} SELECTED: ${list.join(' · ').toUpperCase()}`
    : 'NONE SELECTED YET — CLICK ANY THEME CARD ABOVE';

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

/* ---------- Interactive Before / After Comparison Slider ---------- */
const COMPARE_SETS = {
  sunflower: {
    id: 'sunflower',
    title: 'GOLDEN SUNFLOWER FLARES',
    before: 'assets/images/sunflower-wip-blank.jpg',
    after: 'assets/images/sunflower-final.jpg'
  },
  celestial: {
    id: 'celestial',
    title: 'CELESTIAL ORBIT FLARES',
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

/* ---------- FAQ Accordion & Expand/Collapse All ---------- */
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
  toggleAllFaqsBtn.textContent = allExpanded ? 'COLLAPSE ALL' : 'EXPAND ALL';
});

/* ---------- Live Commission Brief Builder (JazzCash + EasyPaisa + Validation) ---------- */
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
  const idea = sanitizeText(designIdea.value, 500) || 'Custom hand-painted artwork (details to be shared)';

  const message = [
    `CANVAS & CLOTHES — COMMISSION SPEC`,
    `NAME: ${name}`,
    `LOCATION: ${city}`,
    `GARMENT: ${garment} (${wash})`,
    `THEME: ${themeSummary}`,
    `PLACEMENT: ${placement}`,
    `PAYMENT: ${selectedPayment}`,
    `IDEA: ${idea}`,
    `REQUESTING PRICE QUOTE & TIMELINE.`
  ].join('\n');

  briefPreview.textContent = message;

  const encoded = encodeURIComponent(message);
  whatsappOrderBtn.href = `https://wa.me/923214149899?text=${encoded}`;
  emailOrderBtn.href = `mailto:okamimeam@gmail.com?subject=${encodeURIComponent(`Canvas & Clothes Commission — ${garment}`)}&body=${encoded}`;
}

[clientName, clientCity, garmentType, denimWash, primaryTheme, artworkPlacement, designIdea].forEach((el) => {
  el?.addEventListener('input', updateCommissionBrief);
  el?.addEventListener('change', updateCommissionBrief);
});

function shakeIfEmptyBrief(e) {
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
    copyToast.textContent = 'BRIEF COPIED — READY TO PASTE IN @OKAMIMEAM DM.';
    copyToast.classList.add('visible');
    setTimeout(() => copyToast.classList.remove('visible'), 3600);
  } catch {
    copyToast.textContent = 'SELECT & COPY THE SPEC BOX ABOVE FOR @OKAMIMEAM DM.';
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
