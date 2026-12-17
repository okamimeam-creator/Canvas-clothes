/* ==========================================================================
   CANVAS & CLOTHES: Search, Cart, Single-Style, Reference Images & Admin Analytics
   ========================================================================== */

const STORAGE_CATALOG_KEY = 'cc_catalog_v3';
const STORAGE_NOTICE_KEY = 'cc_notice_v3';
const STORAGE_SESSION_KEY = 'cc_session_v3';
const STORAGE_CART_KEY = 'cc_cart_v3';
const STORAGE_CART_STATS_KEY = 'cc_cart_stats_v3';
const STORAGE_ORDERS_KEY = 'cc_orders_v3';
const STORAGE_VISITOR_ID_KEY = 'cc_visitor_id_v3';
const THEME_STORAGE_KEY = 'cc_theme_preference_v1';

const ADMIN_EMAIL = 'abc1234@gmail.com';
const ADMIN_PASSCODE_SHA256 = '03ac674216f3e15c761ee1a5e255f067953623c8b388b4459e13f978d7c846f4';

const DEFAULT_PRICES = { jellyfish: 1000, celestial: 1000, spidey: 500, sunflower: 500 };
function randomDummyPrice() {
  return 500;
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
    image: 'assets/images/jellyfish-final.jpg',
    rackImage: 'assets/images/rack/jellyfish.png',
    rackFor: 'assets/images/jellyfish-final.jpg',
    rackFit: {kind: 'jacket', w: 683, h: 900, cx: 0.477, dip: 0.007}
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
    image: 'assets/images/celestial-final.jpg',
    rackImage: 'assets/images/rack/celestial.png',
    rackFor: 'assets/images/celestial-final.jpg',
    rackFit: { kind: 'jeans', w: 397, h: 900, l: 0.06, r: 0.824 }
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
    image: 'assets/images/spidey-final.jpg',
    rackImage: 'assets/images/rack/spidey.png',
    rackFor: 'assets/images/spidey-final.jpg',
    rackFit: { kind: 'jeans', w: 421, h: 900, l: 0.09, r: 0.846 }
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
    theme: 'Floral',
    placement: 'Single Leg / Pocket Motif',
    fitDetail: 'Raw-hem flare black denim, full thigh-to-knee placement',
    medium: 'Opaque white primer, botanical acrylics, gloss varnish',
    care: 'Gentle manual cold wash; do not iron directly',
    summary: 'Jet-black raw-hem flare jeans primed in white and layered with warm amber sunflowers, green foliage, and gloss varnish.',
    description:
      'Hand-painted botanical composition running down the left leg of jet-black flare jeans. Primed in opaque white so warm orange and golden yellow petals stay vivid against dark denim, finished with gloss picture varnish and heat curing.',
    image: 'assets/images/sunflower-final.jpg',
    rackImage: 'assets/images/rack/sunflower.png',
    rackFor: 'assets/images/sunflower-final.jpg',
    rackFit: { kind: 'jeans', w: 383, h: 900, l: 0.097, r: 0.872 }
  }
];

const STYLE_CATALOG = [
  { name: 'Abstract', tag: 'STYLE', desc: 'Fluid brushwork, expressive color blocking, and layered organic shapes.' },
  { name: 'Landscape', tag: 'SCENE', desc: 'Skies, mountains, ocean waves, and full scenic horizons across jacket backs.' },
  { name: 'Pocket Paint', tag: 'DETAIL', desc: 'Custom artwork wrapped around front coin pockets, back pockets, and belt loops.' },
  { name: 'Motifs', tag: 'ICON', desc: 'Koi fish, jellyfish, butterflies, cultural symbols, and personal emblems.' },
  { name: 'Music Theme', tag: 'AUDIO', desc: 'Album covers, vinyl records, cassettes, lyric lettering, and band marks.' },
  { name: 'Cybersigilism', tag: 'NEW IN', desc: 'Fine razor-sharp organic thorns, neo-tribal symmetry, and metallic linework.' },
  { name: 'Floral', tag: 'POPULAR', desc: 'Sunflowers, wild roses, cherry blossoms, and trailing flower stems.' },
  { name: 'Botanical', tag: 'FLORA', desc: 'Ferns, olive branches, pressed leaves, and natural vine placements.' },
  { name: 'Cosmic / Celestial', tag: 'CLASSIC', desc: 'Sunbursts, moons, ringed planets, constellations, and fine white starlight.' },
  { name: 'Characters', tag: 'CUSTOM', desc: 'Anime frames, comic heroes, cartoon figures, and stylized character portraits.' },
  { name: 'Doodle', tag: 'SKETCH', desc: 'Hand-drawn stars, sketchbook margins, playful icons, and spontaneous line art.' },
  { name: 'Pattern', tag: 'REPEAT', desc: 'Repeating checkerboards, tile geometry, stars, or full-seam border repeats.' },
  { name: 'Kanji & Calligraphy', tag: 'SCRIPT', desc: 'Japanese kanji, Urdu or Arabic script, custom quotes, and initials.' },
  { name: 'Gothic & Graphic', tag: 'BOLD', desc: 'Spider webs, sharp contrast motifs, crimson highlights, and dark-wash art.' }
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

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore storage errors
  }
  return fallback;
}

function writeJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore quota errors
  }
  if (key === STORAGE_CATALOG_KEY) window.dispatchEvent(new Event('cc:catalog'));
}

function getVisitorId() {
  let vid = '';
  try {
    vid = localStorage.getItem(STORAGE_VISITOR_ID_KEY) || '';
    if (!vid) {
      vid = `guest-${Math.random().toString(36).slice(2, 8)}`;
      localStorage.setItem(STORAGE_VISITOR_ID_KEY, vid);
    }
  } catch {
    vid = 'guest-session';
  }
  return vid;
}

function loadCatalog() {
  const saved = readJson(STORAGE_CATALOG_KEY, null);
  if (Array.isArray(saved) && saved.length > 0) {
    // Visitors with a saved catalog still get the wardrobe cut-outs for the built-in pieces.
    saved.forEach((p) => {
      const d = DEFAULT_ARTWORKS.find((x) => x.id === p.id);
      if (d && d.rackImage && !p.rackImage && p.image === d.rackFor) {
        p.rackImage = d.rackImage; p.rackFor = d.rackFor; p.rackFit = d.rackFit;
      }
    });
    return saved;
  }
  const initial = DEFAULT_ARTWORKS.map((item) => ({
    ...item,
    price: DEFAULT_PRICES[item.id] || item.price
  }));
  writeJson(STORAGE_CATALOG_KEY, initial);
  return initial;
}

let catalog = loadCatalog();

// Refresh the storefront catalog from Supabase. The published-products RLS policy
// permits public SELECT only; all order writes continue through server API routes.
async function refreshCatalogFromDatabase() {
  const client = window.ccSupabase;
  if (!client) return;
  try {
    const { data, error } = await client
      .from('products')
      .select('id,slug,title,badge,is_new_arrival,price_pkr,garment,wash,tags,theme,placement,fit_detail,medium,care,summary,description,image_path,is_published,display_order')
      .eq('is_published', true)
      .order('display_order', { ascending: true });
    if (error) throw error;
    if (!Array.isArray(data) || data.length === 0) return;
    catalog = data.map((row) => {
      const local = DEFAULT_ARTWORKS.find((item) => item.id === row.slug) || {};
      return {
        ...local,
        id: row.slug || row.id,
        databaseId: row.id,
        title: row.title,
        badge: row.badge || '',
        isNewArrival: Boolean(row.is_new_arrival),
        price: Number(row.price_pkr) || 0,
        wash: row.wash || '',
        garment: row.garment || '',
        tags: Array.isArray(row.tags) ? row.tags : [],
        theme: row.theme || '',
        placement: row.placement || '',
        fitDetail: row.fit_detail || '',
        medium: row.medium || '',
        care: row.care || '',
        summary: row.summary || '',
        description: row.description || '',
        image: row.image_path || local.image || ''
      };
    });
    writeJson(STORAGE_CATALOG_KEY, catalog);
    renderNewArrivals();
    renderCollectionGrid();
    renderAdminProductList();
    populateOrderPieces();
    refreshOrderPrice();
    window.dispatchEvent(new Event('cc:catalog'));
  } catch (error) {
    console.error('Supabase catalog refresh failed; using cached catalog:', error.message);
  }
}
window.addEventListener('load', refreshCatalogFromDatabase, { once: true });
let cart = readJson(STORAGE_CART_KEY, []);
Object.defineProperty(window, 'ccCart', {
  configurable: false,
  get: () => cart,
  set: value => { cart = Array.isArray(value) ? value : []; writeJson(STORAGE_CART_KEY, cart); }
});
let cartStats = readJson(STORAGE_CART_STATS_KEY, {});
let studioOrders = readJson(STORAGE_ORDERS_KEY, []);
function normalizeSession(s) {
  const guest = { role: 'guest', email: '' };
  if (!s || typeof s !== 'object') return guest;
  const email = String(s.email || '').toLowerCase();
  if (s.role === 'admin') return email === ADMIN_EMAIL ? { role: 'admin', email } : guest;
  if (s.role === 'client' && email && email !== ADMIN_EMAIL && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return { role: 'client', email };
  return guest;
}
let currentSession = normalizeSession(readJson(STORAGE_SESSION_KEY, null));

function discountOf(p) {
  const d = Math.round(Number(p && p.discount) || 0);
  return d > 0 && d < 100 ? d : 0;
}
function finalPrice(p) {
  const base = Number(p && p.price) || 500;
  return Math.round((base * (100 - discountOf(p))) / 100);
}
function fillPrice(el, p) {
  el.textContent = '';
  const d = discountOf(p);
  if (!d) { el.textContent = `${finalPrice(p)} PKR`; return; }
  const old = document.createElement('s');
  old.className = 'price-old';
  old.textContent = `${Number(p.price)} PKR`;
  const badge = document.createElement('span');
  badge.className = 'discount-badge';
  badge.textContent = `-${d}%`;
  el.appendChild(old);
  el.appendChild(document.createTextNode(` ${finalPrice(p)} PKR `));
  el.appendChild(badge);
}

function getArtworkById(id) {
  return catalog.find((item) => item.id === id) || null;
}

function getArtworkImage(piece) {
  if (!piece) return '';
  if (piece.image) return piece.image;
  if (Array.isArray(piece.stages) && piece.stages.length > 0) {
    return piece.stages[piece.stages.length - 1].img;
  }
  return 'assets/images/jellyfish-final.jpg';
}

/* ---------- Header & Mobile Drawer ---------- */
const MOTION_KEY = 'cc_reduce_motion_v1';
const TEXT_KEY = 'cc_large_text_v1';
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches || localStorage.getItem('cc_reduce_motion_v1') === '1';
const siteHeader = document.getElementById('siteHeader');
const headerLoginBtn = document.getElementById('headerLoginBtn');
const mobileLoginBtn = document.getElementById('mobileLoginBtn');
const headerCartBtn = document.getElementById('headerCartBtn');
const mobileCartBtn = document.getElementById('mobileCartBtn');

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

/* ---------- Cart Logic & Per-Product Cart Person Tracking ---------- */
function recordCartEngagement(pieceId) {
  const actor = currentSession.email || getVisitorId();
  if (!cartStats[pieceId]) {
    cartStats[pieceId] = { actors: [] };
  }
  if (!cartStats[pieceId].actors.includes(actor)) {
    cartStats[pieceId].actors.push(actor);
  }
  writeJson(STORAGE_CART_STATS_KEY, cartStats);
  if (isAdminAuthenticated()) {
    renderAdminCartStats();
  }
}

function addToCart(pieceId, opts = {}) {
  const piece = getArtworkById(pieceId);
  if (!piece) return;
  const size = opts.size ? String(opts.size).slice(0, 4) : '';
  const key = size ? `${piece.id}@${size}` : piece.id;

  const existing = cart.find((c) => c.id === key);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      id: key,
      pieceId: piece.id,
      title: size ? `${piece.title} (Size ${size})` : piece.title,
      size,
      garment: piece.garment,
      wash: piece.wash,
      price: finalPrice(piece),
      image: getArtworkImage(piece),
      qty: 1
    });
  }
  writeJson(STORAGE_CART_KEY, cart);
  recordCartEngagement(piece.id);
  renderCart();
}

function updateCartQty(id, delta) {
  const item = cart.find((c) => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((c) => c.id !== id);
  }
  writeJson(STORAGE_CART_KEY, cart);
  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter((c) => c.id !== id);
  writeJson(STORAGE_CART_KEY, cart);
  renderCart();
}

const cartItemsContainer = document.getElementById('cartItemsContainer');
const cartTotalDisplay = document.getElementById('cartTotalDisplay');

function renderCart() {
  const totalCount = cart.reduce((acc, item) => acc + item.qty, 0);
  if (headerCartBtn) headerCartBtn.textContent = `Cart (${totalCount})`;
  if (mobileCartBtn) mobileCartBtn.textContent = `Cart (${totalCount})`;

  const totalPkr = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  if (cartTotalDisplay) cartTotalDisplay.textContent = `${totalPkr} PKR`;

  if (!cartItemsContainer) return;
  cartItemsContainer.textContent = '';

  if (cart.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'cart-empty-state';
    const p = document.createElement('p');
    p.textContent = 'Your cart is currently empty. Add any New Arrival or Collection garment to begin.';
    empty.appendChild(p);
    cartItemsContainer.appendChild(empty);
    return;
  }

  cart.forEach((item) => {
    const row = document.createElement('div');
    row.className = 'cart-item-row';

    const img = document.createElement('img');
    img.className = 'cart-item-thumb';
    img.src = item.image;
    img.alt = item.title;

    const info = document.createElement('div');
    const title = document.createElement('strong');
    title.textContent = item.title;
    const meta = document.createElement('div');
    meta.style.fontSize = '13px';
    meta.style.color = '#525D6D';
    meta.textContent = `${item.garment} · ${item.wash} · ${item.price} PKR each`;
    info.appendChild(title);
    info.appendChild(meta);

    const controls = document.createElement('div');
    controls.className = 'cart-qty-controls';

    const decBtn = document.createElement('button');
    decBtn.type = 'button';
    decBtn.className = 'qty-btn';
    decBtn.setAttribute('aria-label', `Decrease quantity of ${item.title}`);
    decBtn.textContent = '-';
    decBtn.addEventListener('click', () => updateCartQty(item.id, -1));

    const qtySpan = document.createElement('span');
    qtySpan.style.minWidth = '24px';
    qtySpan.style.textAlign = 'center';
    qtySpan.style.fontWeight = '600';
    qtySpan.textContent = String(item.qty);

    const incBtn = document.createElement('button');
    incBtn.type = 'button';
    incBtn.className = 'qty-btn';
    incBtn.setAttribute('aria-label', `Increase quantity of ${item.title}`);
    incBtn.textContent = '+';
    incBtn.addEventListener('click', () => updateCartQty(item.id, 1));

    const remBtn = document.createElement('button');
    remBtn.type = 'button';
    remBtn.className = 'btn btn-outline-dark btn-sm';
    remBtn.textContent = 'Remove';
    remBtn.addEventListener('click', () => removeFromCart(item.id));

    controls.appendChild(decBtn);
    controls.appendChild(qtySpan);
    controls.appendChild(incBtn);
    controls.appendChild(remBtn);

    row.appendChild(img);
    row.appendChild(info);
    row.appendChild(controls);
    cartItemsContainer.appendChild(row);
  });
}

let cartPaymentMethod = 'Cash on Delivery (COD)';
document.querySelectorAll('.cart-pay-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    cartPaymentMethod = btn.dataset.cartPayment;
    document.querySelectorAll('.cart-pay-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
  });
});

const cartCustomerName = document.getElementById('cartCustomerName');
const cartCustomerEmail = document.getElementById('cartCustomerEmail');
const cartNotes = document.getElementById('cartNotes');
const checkoutCartBtn = document.getElementById('checkoutCartBtn');
const cartCheckoutToast = document.getElementById('cartCheckoutToast');

function saveStudioOrder(orderRecord) {
  studioOrders.unshift(orderRecord);
  writeJson(STORAGE_ORDERS_KEY, studioOrders);
  if (isAdminAuthenticated()) {
    renderAdminOrdersList();
  }
}

checkoutCartBtn?.addEventListener('click', () => {
  if (cart.length === 0) {
    cartCheckoutToast.textContent = 'Please add at least one garment to your cart first.';
    cartCheckoutToast.classList.add('visible');
    return;
  }
  const cName = sanitizeText(cartCustomerName.value, 60) || 'Guest Customer';
  const cEmail = sanitizeText(cartCustomerEmail.value, 80) || currentSession.email || 'Not provided';
  const notes = sanitizeText(cartNotes.value, 300) || 'Cart checkout order';
  const totalPkr = cart.reduce((acc, i) => acc + i.price * i.qty, 0);
  const itemsText = cart.map((i) => `${i.title} x${i.qty} (${i.price} PKR)`).join(', ');

  const order = {
    id: `ORD-${Date.now().toString().slice(-5)}`,
    createdAt: new Date().toLocaleString(),
    source: 'Cart Checkout',
    customerName: cName,
    customerEmail: cEmail,
    city: 'To be confirmed',
    itemsSummary: itemsText,
    garment: cart.map((i) => i.title).join(', '),
    wash: cart.map((i) => i.wash).join(', '),
    theme: 'Ready Articles',
    price: `${totalPkr} PKR`,
    payment: cartPaymentMethod,
    description: notes,
    refImages: []
  };

  saveStudioOrder(order);
  cart = [];
  writeJson(STORAGE_CART_KEY, cart);
  cartNotes.value = '';
  renderCart();

  cartCheckoutToast.textContent = `Order ${order.id} (${totalPkr} PKR) recorded via ${cartPaymentMethod}.`;
  cartCheckoutToast.classList.add('visible');
  setTimeout(() => cartCheckoutToast.classList.remove('visible'), 5000);
});

/* ---------- Order Pre-fill Helper ---------- */
function startOrderForPiece(piece) {
  if (!piece) return;
  setTimeout(() => setOrderType('ready-made', piece.id), 0);
  document.getElementById('garmentType').value = piece.garment || 'Denim Jeans';
  const washSelect = document.getElementById('denimWash');
  Array.from(washSelect.options).forEach((opt) => {
    if (opt.value.toUpperCase() === (piece.wash || '').toUpperCase()) {
      washSelect.value = opt.value;
    }
  });
  setSingleStyle(piece.theme || '');
  const priceVal = `${finalPrice(piece)} PKR`;
  document.getElementById('artworkPlacement').value = piece.placement || 'Single Leg / Pocket Motif';
  document.getElementById('designIdea').value = `Order for "${piece.title}" (${priceVal}) - ${piece.summary}`;
  updateCommissionBrief();
  document.getElementById('commission')?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
}

/* ---------- Render New Arrivals & Main Collection ---------- */
const newArrivalsGrid = document.getElementById('newArrivalsGrid');
const galleryGrid = document.getElementById('galleryGrid');
let activeCollectionFilter = 'all';
let activeColorFilter = 'all';
let activePriceSort = 'default';

function renderNewArrivals() {
  if (!newArrivalsGrid) return;
  newArrivalsGrid.textContent = '';

  const arrivals = catalog.filter((item) => item.isNewArrival);
  const displayList = arrivals.length > 0 ? arrivals : catalog.slice(0, 2);

  displayList.forEach((piece) => {
    const imgSrc = getArtworkImage(piece);

    const card = document.createElement('article');
    card.className = 'arrival-card';

    const media = document.createElement('div');
    media.className = 'arrival-media';
    media.addEventListener('click', () => openArtworkModal(piece.id));
    const img = document.createElement('img');
    img.src = imgSrc;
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
    fillPrice(price, piece);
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
    const btnRow = document.createElement('div');
    btnRow.className = 'card-btn-row';

    const cartBtn = document.createElement('button');
    cartBtn.type = 'button';
    cartBtn.className = 'btn btn-primary btn-sm';
    cartBtn.textContent = 'Add to Cart';
    cartBtn.addEventListener('click', () => {
      addToCart(piece.id);
      cartBtn.textContent = 'Added to Cart';
      setTimeout(() => {
        cartBtn.textContent = 'Add to Cart';
      }, 1400);
    });

    const orderBtn = document.createElement('button');
    orderBtn.type = 'button';
    orderBtn.className = 'btn btn-order-bright btn-sm';
    orderBtn.textContent = `Place Order · ${finalPrice(piece)} PKR`;
    orderBtn.addEventListener('click', () => startOrderForPiece(piece));

    btnRow.appendChild(cartBtn);
    btnRow.appendChild(orderBtn);

    const detailsBtn = document.createElement('button');
    detailsBtn.type = 'button';
    detailsBtn.className = 'btn btn-outline-dark btn-sm';
    detailsBtn.textContent = 'View Piece Details';
    detailsBtn.addEventListener('click', () => openArtworkModal(piece.id));

    actions.appendChild(btnRow);
    actions.appendChild(detailsBtn);

    body.appendChild(topSection);
    body.appendChild(actions);

    card.appendChild(media);
    card.appendChild(body);
    newArrivalsGrid.appendChild(card);
  });
}

function getDenimColor(piece) {
  if (piece.denimColor) return piece.denimColor;
  const w = `${piece.wash || ''}`.toLowerCase();
  if (/black/.test(w)) return 'black';
  if (/white|grey|gray|acid|light/.test(w)) return 'white';
  return 'blue';
}

function getVisibleCatalog() {
  const list = catalog.filter((p) =>
    (activeCollectionFilter === 'all' || (p.tags || []).includes(activeCollectionFilter)) &&
    (activeColorFilter === 'all' || getDenimColor(p) === activeColorFilter));
  if (activePriceSort === 'asc') list.sort((a, b) => finalPrice(a) - finalPrice(b));
  if (activePriceSort === 'desc') list.sort((a, b) => finalPrice(b) - finalPrice(a));
  return list;
}

function renderCollectionGrid() {
  if (!galleryGrid) return;
  galleryGrid.textContent = '';

  const visible = getVisibleCatalog();
  if (visible.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'gallery-empty';
    empty.setAttribute('role', 'status');
    empty.textContent = 'No pieces match these filters yet. Try another color or category.';
    galleryGrid.appendChild(empty);
    return;
  }

  visible.forEach((piece) => {
    const imgSrc = getArtworkImage(piece);
    const tags = piece.tags || [];
    const show = true;

    const card = document.createElement('article');
    card.className = `art-card${show ? '' : ' hidden-card'}`;
    card.dataset.id = piece.id;
    card.dataset.tags = tags.join(' ');

    const media = document.createElement('div');
    media.className = 'art-card-media';
    media.addEventListener('click', () => openArtworkModal(piece.id));
    const img = document.createElement('img');
    img.src = imgSrc;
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
    fillPrice(priceTag, piece);
    priceRow.appendChild(specLine);
    priceRow.appendChild(priceTag);

    const sub = document.createElement('p');
    sub.className = 'art-card-sub';
    sub.textContent = `${piece.summary} (${piece.fitDetail})`;

    const actions = document.createElement('div');
    actions.className = 'card-action-stack';

    const cartBtn = document.createElement('button');
    cartBtn.type = 'button';
    cartBtn.className = 'btn btn-primary btn-sm';
    cartBtn.style.width = '100%';
    cartBtn.textContent = 'Add to Cart';
    cartBtn.addEventListener('click', () => {
      addToCart(piece.id);
      cartBtn.textContent = 'Added to Cart';
      setTimeout(() => {
        cartBtn.textContent = 'Add to Cart';
      }, 1400);
    });

    const orderBtn = document.createElement('button');
    orderBtn.type = 'button';
    orderBtn.className = 'btn btn-order-bright btn-sm';
    orderBtn.style.width = '100%';
    orderBtn.textContent = `Place Order · ${finalPrice(piece)} PKR`;
    orderBtn.addEventListener('click', () => startOrderForPiece(piece));

    const detailsBtn = document.createElement('button');
    detailsBtn.type = 'button';
    detailsBtn.className = 'btn btn-outline-dark btn-sm';
    detailsBtn.style.width = '100%';
    detailsBtn.textContent = 'View Details';
    detailsBtn.addEventListener('click', () => openArtworkModal(piece.id));

    actions.appendChild(cartBtn);
    actions.appendChild(orderBtn);
    actions.appendChild(detailsBtn);

    info.appendChild(titleRow);
    info.appendChild(priceRow);
    info.appendChild(sub);
    info.appendChild(actions);

    card.appendChild(media);
    card.appendChild(info);
    galleryGrid.appendChild(card);
  });
}

/* ---------- Search Styles & Articles ---------- */
const siteSearchForm = document.getElementById('siteSearchForm');
const siteSearchInput = document.getElementById('siteSearchInput');
const siteSearchClearBtn = document.getElementById('siteSearchClearBtn');
const searchResultsBox = document.getElementById('searchResultsBox');
const searchResultsSummary = document.getElementById('searchResultsSummary');
const searchResultsGrid = document.getElementById('searchResultsGrid');
const closeSearchResultsBtn = document.getElementById('closeSearchResultsBtn');

function runSiteSearch() {
  const q = sanitizeText(siteSearchInput.value, 80).toLowerCase();
  if (!q) {
    searchResultsBox.classList.remove('open');
    return;
  }

  const matchingPieces = catalog.filter((p) => {
    const hay = `${p.title} ${p.garment} ${p.wash} ${p.theme} ${p.description} ${p.summary}`.toLowerCase();
    return hay.includes(q);
  });

  const matchingStyles = STYLE_CATALOG.filter((s) => {
    const hay = `${s.name} ${s.tag} ${s.desc}`.toLowerCase();
    return hay.includes(q);
  });

  searchResultsGrid.textContent = '';
  const total = matchingPieces.length + matchingStyles.length;
  searchResultsSummary.textContent = total
    ? `Found ${matchingPieces.length} article(s) and ${matchingStyles.length} style(s) for "${q}"`
    : `No matching articles or styles found for "${q}".`;

  matchingPieces.forEach((p) => {
    const card = document.createElement('div');
    card.className = 'search-result-card';

    const img = document.createElement('img');
    img.className = 'search-result-thumb';
    img.src = getArtworkImage(p);
    img.alt = p.title;

    const title = document.createElement('strong');
    title.textContent = `${p.title} (${finalPrice(p)} PKR)`;
    const desc = document.createElement('p');
    desc.style.fontSize = '13px';
    desc.style.margin = '4px 0';
    desc.textContent = `${p.garment} · ${p.wash} · ${p.theme}`;

    const btnRow = document.createElement('div');
    btnRow.className = 'card-btn-row';
    const addBtn = document.createElement('button');
    addBtn.type = 'button';
    addBtn.className = 'btn btn-primary btn-sm';
    addBtn.textContent = 'Add to Cart';
    addBtn.addEventListener('click', () => addToCart(p.id));

    const ordBtn = document.createElement('button');
    ordBtn.type = 'button';
    ordBtn.className = 'btn btn-order-bright btn-sm';
    ordBtn.textContent = 'Place Order';
    ordBtn.addEventListener('click', () => startOrderForPiece(p));

    btnRow.appendChild(addBtn);
    btnRow.appendChild(ordBtn);

    card.appendChild(img);
    card.appendChild(title);
    card.appendChild(desc);
    card.appendChild(btnRow);
    searchResultsGrid.appendChild(card);
  });

  matchingStyles.forEach((s) => {
    const card = document.createElement('div');
    card.className = 'search-result-card';

    const badge = document.createElement('span');
    badge.className = 'signal-badge';
    badge.style.alignSelf = 'flex-start';
    badge.textContent = `THEME · ${s.tag}`;

    const title = document.createElement('strong');
    title.textContent = s.name;
    const desc = document.createElement('p');
    desc.style.fontSize = '13px';
    desc.style.margin = '4px 0';
    desc.textContent = s.desc;

    const selectBtn = document.createElement('button');
    selectBtn.type = 'button';
    selectBtn.className = 'btn btn-order-bright btn-sm';
    selectBtn.textContent = 'Select Style & Order';
    selectBtn.addEventListener('click', () => {
      setSingleStyle(s.name);
      document.getElementById('commission')?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });

    card.appendChild(badge);
    card.appendChild(title);
    card.appendChild(desc);
    card.appendChild(selectBtn);
    searchResultsGrid.appendChild(card);
  });

  searchResultsBox.classList.add('open');
}

siteSearchForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  runSiteSearch();
});

siteSearchClearBtn?.addEventListener('click', () => {
  siteSearchInput.value = '';
  searchResultsBox.classList.remove('open');
});

closeSearchResultsBtn?.addEventListener('click', () => {
  searchResultsBox.classList.remove('open');
});

/* ---------- Collection Filter Tabs ---------- */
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

document.querySelectorAll('#colorFilter .chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    activeColorFilter = chip.dataset.color;
    document.querySelectorAll('#colorFilter .chip').forEach((c) => {
      const on = c === chip;
      c.classList.toggle('active', on);
      c.setAttribute('aria-pressed', String(on));
    });
    renderCollectionGrid();
  });
});

document.getElementById('priceSort')?.addEventListener('change', (e) => {
  activePriceSort = e.target.value;
  renderCollectionGrid();
});

document.querySelectorAll('[data-jump-filter]').forEach((tile) => {
  tile.addEventListener('click', () => applyCollectionFilter(tile.dataset.jumpFilter));
});

window.addEventListener('resize', () => {
  moveFilterIndicator(document.querySelector('.filter-tab.active'));
});

/* ---------- Product Detail Modal & Lightbox (Finished Garments Only) ---------- */
const artworkModal = document.getElementById('artworkModal');
const modalCloseBtn = document.getElementById('modalCloseBtn');
const modalDoneBtn = document.getElementById('modalDoneBtn');
const modalMainImg = document.getElementById('modalMainImg');
const modalWashBadge = document.getElementById('modalWashBadge');
const modalPriceTag = document.getElementById('modalPriceTag');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalSpecs = document.getElementById('modalSpecs');
const modalCommissionBtn = document.getElementById('modalCommissionBtn');
const modalAddToCartBtn = document.getElementById('modalAddToCartBtn');
const modalFullscreenBtn = document.getElementById('modalFullscreenBtn');

const lightboxModal = document.getElementById('lightboxModal');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCloseBtn = document.getElementById('lightboxCloseBtn');

let currentModalPiece = null;

function openArtworkModal(id) {
  const piece = getArtworkById(id);
  if (!piece) return;
  currentModalPiece = piece;

  modalWashBadge.textContent = (piece.wash || 'Denim').toUpperCase();
  fillPrice(modalPriceTag, piece);
  modalTitle.textContent = piece.title;
  modalDesc.textContent = piece.description;
  modalMainImg.src = getArtworkImage(piece);
  modalMainImg.alt = `${piece.title} finished garment`;

  modalSpecs.textContent = '';
  const specRows = [
    ['Price', discountOf(piece) ? `${finalPrice(piece)} PKR (was ${piece.price}, ${discountOf(piece)}% off)` : `${finalPrice(piece)} PKR`],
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
  el.addEventListener('click', () => openArtworkModal(el.dataset.openPiece));
});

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
  }
});

modalCommissionBtn?.addEventListener('click', () => {
  const piece = currentModalPiece;
  closeArtworkModal();
  startOrderForPiece(piece);
});

modalAddToCartBtn?.addEventListener('click', () => {
  if (!currentModalPiece) return;
  addToCart(currentModalPiece.id);
  modalAddToCartBtn.textContent = 'Added to Cart';
  setTimeout(() => {
    modalAddToCartBtn.textContent = 'Add to Cart';
  }, 1400);
});

/* ---------- Single-Select Artwork Style Picker (One Style at a Time) ---------- */
let activeSelectedStyle = '';
const stylesSelectedSummary = document.getElementById('stylesSelectedSummary');
const clearStylesBtn = document.getElementById('clearStylesBtn');
const applyStylesBtn = document.getElementById('applyStylesBtn');
const primaryThemeSelect = document.getElementById('primaryTheme');

function setSingleStyle(styleName) {
  activeSelectedStyle = styleName || '';
  stylesSelectedSummary.textContent = activeSelectedStyle
    ? `Selected Style: ${activeSelectedStyle}`
    : 'None selected yet. Click one theme card above.';

  document.querySelectorAll('.style-chip-card').forEach((card) => {
    card.classList.toggle('selected', card.dataset.style === activeSelectedStyle);
  });

  if (activeSelectedStyle && primaryThemeSelect) {
    Array.from(primaryThemeSelect.options).forEach((opt) => {
      if (opt.value.toLowerCase() === activeSelectedStyle.toLowerCase()) {
        primaryThemeSelect.value = opt.value;
      }
    });
  }
  updateCommissionBrief();
}

document.querySelectorAll('.style-chip-card').forEach((card) => {
  card.addEventListener('click', () => {
    const s = card.dataset.style;
    setSingleStyle(activeSelectedStyle === s ? '' : s);
  });
});

clearStylesBtn?.addEventListener('click', () => {
  setSingleStyle('');
});

applyStylesBtn?.addEventListener('click', () => {
  updateCommissionBrief();
});

primaryThemeSelect?.addEventListener('change', () => {
  setSingleStyle(primaryThemeSelect.value);
});

/* ---------- Single-Piece Cosmic Before/After Slider ---------- */
const compareRange = document.getElementById('compareRange');
const compareAfterLayer = document.getElementById('compareAfterLayer');
const compareDivider = document.getElementById('compareDivider');
const compareHandle = document.getElementById('compareHandle');

function setComparePosition(pct) {
  compareAfterLayer.style.clipPath = `inset(0 0 0 ${pct}%)`;
  compareDivider.style.left = `${pct}%`;
  compareHandle.style.left = `${pct}%`;
}

compareRange?.addEventListener('input', (e) => {
  setComparePosition(e.target.value);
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

/* ---------- Customer Reference Image Upload in Order Form ---------- */
const designRefImages = document.getElementById('designRefImages');
const designRefPreviews = document.getElementById('designRefPreviews');
let attachedOrderImages = [];

function refThumb(imgObj) {
  if (String(imgObj.dataUrl).startsWith('data:application/pdf')) {
    const a = document.createElement('a');
    a.className = 'ref-pdf-chip';
    a.href = imgObj.dataUrl;
    a.download = imgObj.name || 'artwork.pdf';
    a.textContent = `PDF · ${imgObj.name || 'artwork.pdf'}`;
    return a;
  }
  const img = document.createElement('img');
  img.src = imgObj.dataUrl;
  img.alt = imgObj.name || 'Customer reference';
  return img;
}

function renderAttachedOrderImages() {
  if (!designRefPreviews) return;
  designRefPreviews.textContent = '';

  attachedOrderImages.forEach((imgObj, idx) => {
    const item = document.createElement('div');
    item.className = 'ref-thumb-item';

    const img = refThumb(imgObj);

    const rm = document.createElement('button');
    rm.type = 'button';
    rm.className = 'ref-thumb-remove';
    rm.textContent = 'Remove';
    rm.addEventListener('click', () => {
      attachedOrderImages.splice(idx, 1);
      renderAttachedOrderImages();
      updateCommissionBrief();
    });

    item.appendChild(img);
    item.appendChild(rm);
    designRefPreviews.appendChild(item);
  });
}

designRefImages?.addEventListener('change', (e) => {
  const files = Array.from(e.target.files || []).slice(0, 4);
  files.forEach((file) => {
    const isPdf = file.type === 'application/pdf';
    if (!file.type.startsWith('image/') && !isPdf) return;
    if (file.size > (isPdf ? 1.5 : 3) * 1024 * 1024) { copyToast.textContent = `${file.name} is too large (max ${isPdf ? '1.5' : '3'} MB).`; copyToast.classList.add('visible'); setTimeout(() => copyToast.classList.remove('visible'), 3500); return; }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        attachedOrderImages.push({
          name: sanitizeText(file.name, 40) || 'reference.jpg',
          dataUrl: reader.result
        });
        attachedOrderImages = attachedOrderImages.slice(0, 4);
        renderAttachedOrderImages();
        updateCommissionBrief();
      }
    };
    reader.readAsDataURL(file);
  });
});

/* ---------- Auth System: Client (Email Only) vs Admin Studio ---------- */
const clientLoginForm = document.getElementById('clientLoginForm');
const loginPasscodeField = document.getElementById('loginPasscodeField');
const loginSubmitBtn = document.getElementById('loginSubmitBtn');
const clientLoginEmail = document.getElementById('clientLoginEmail');
const adminLoginPasscode = document.getElementById('adminLoginPasscode');
const authErrorMsg = document.getElementById('authErrorMsg');

const sessionRoleBadge = document.getElementById('sessionRoleBadge');
const sessionHeading = document.getElementById('sessionHeading');
const sessionDesc = document.getElementById('sessionDesc');
const logoutBtn = document.getElementById('logoutBtn');
const adminStudioPanel = document.getElementById('adminStudioPanel');

function showAuthError(msg) {
  authErrorMsg.textContent = msg;
  authErrorMsg.classList.toggle('visible', Boolean(msg));
}


function isAdminAuthenticated() {
  return currentSession.role === 'admin' && currentSession.email === ADMIN_EMAIL;
}

function moveToPostLoginSection(target) {
  if (!target) return;
  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  target.classList.remove('auth-arrival');
  void target.offsetWidth;
  target.classList.add('auth-arrival');
  target.addEventListener('animationend', () => target.classList.remove('auth-arrival'), { once: true });
}

function renderSessionUI() {
  const isAdmin = isAdminAuthenticated();
  const isClient = currentSession.role === 'client' && isValidEmail(currentSession.email);

  if (isAdmin) {
    sessionRoleBadge.textContent = 'STUDIO ADMIN';
    sessionHeading.textContent = `Signed in as Admin (${currentSession.email})`;
    sessionDesc.textContent = 'Admin controls unlocked. Manage products, check how many people carted each item, and review customer orders with reference images.';
    logoutBtn.style.display = 'inline-flex';
    adminStudioPanel.classList.add('unlocked');
    if (headerLoginBtn) headerLoginBtn.textContent = 'Account';
    if (mobileLoginBtn) mobileLoginBtn.textContent = 'Account';
    renderAdminProductList();
    renderAdminCartStats();
    renderAdminOrdersList();
  } else if (isClient) {
    sessionRoleBadge.textContent = 'CLIENT ACCOUNT';
    sessionHeading.textContent = `Signed in: ${currentSession.email}`;
    sessionDesc.textContent = 'Your email is linked to your cart and commission orders.';
    logoutBtn.style.display = 'inline-flex';
    adminStudioPanel.classList.remove('unlocked');
    if (headerLoginBtn) headerLoginBtn.textContent = 'Account';
    if (mobileLoginBtn) mobileLoginBtn.textContent = 'Account';
    const orderEmailInput = document.getElementById('clientEmail');
    if (orderEmailInput && !orderEmailInput.value) {
      orderEmailInput.value = currentSession.email;
      updateCommissionBrief();
    }
    if (cartCustomerEmail && !cartCustomerEmail.value) {
      cartCustomerEmail.value = currentSession.email;
    }
  } else {
    sessionRoleBadge.textContent = 'NOT SIGNED IN';
    sessionHeading.textContent = 'Guest Mode';
    sessionDesc.textContent = 'Sign in with your email to link your cart and orders.';
    logoutBtn.style.display = 'none';
    adminStudioPanel.classList.remove('unlocked');
    if (headerLoginBtn) headerLoginBtn.textContent = 'Login';
    if (mobileLoginBtn) mobileLoginBtn.textContent = 'Login';
  }
}

function syncLoginPasscodeField() {
  const email = sanitizeText(clientLoginEmail.value, 80).toLowerCase();
  const needsPass = email === ADMIN_EMAIL;
  if (loginPasscodeField) loginPasscodeField.hidden = !needsPass;
  if (!needsPass && adminLoginPasscode) adminLoginPasscode.value = '';
  return needsPass;
}
clientLoginEmail?.addEventListener('input', syncLoginPasscodeField);

clientLoginForm?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = sanitizeText(clientLoginEmail.value, 80).toLowerCase();
  if (!isValidEmail(email)) {
    showAuthError('Please enter a valid email address.');
    return;
  }
  if (syncLoginPasscodeField()) {
    const pass = String(adminLoginPasscode.value || '');
    if (!pass) {
      showAuthError('Please enter your passcode.');
      adminLoginPasscode.focus();
      return;
    }
    const digest = await sha256Hex(pass);
    if (!digest) {
      showAuthError('Secure sign-in needs HTTPS (Web Crypto is unavailable in this browser context).');
      return;
    }
    if (digest !== ADMIN_PASSCODE_SHA256) {
      showAuthError('Incorrect passcode.');
      return;
    }
    showAuthError('');
    adminLoginPasscode.value = '';
    currentSession = { role: 'admin', email };
    writeJson(STORAGE_SESSION_KEY, currentSession);
    document.getElementById('clientEmail').value = email;
    if (cartCustomerEmail) cartCustomerEmail.value = email;
    renderSessionUI();
    updateCommissionBrief();
    moveToPostLoginSection(adminStudioPanel);
    return;
  }
  showAuthError('');
  currentSession = { role: 'client', email };
  writeJson(STORAGE_SESSION_KEY, currentSession);
  document.getElementById('clientEmail').value = email;
  if (cartCustomerEmail) cartCustomerEmail.value = email;
  renderSessionUI();
  updateCommissionBrief();
  moveToPostLoginSection(document.getElementById('commission'));
});

function signOut() {
  const wasAdmin = currentSession.role === 'admin';
  currentSession = { role: 'guest', email: '' };
  writeJson(STORAGE_SESSION_KEY, currentSession);
  cart = [];
  writeJson(STORAGE_CART_KEY, cart);
  [clientLoginEmail, adminLoginPasscode,
    document.getElementById('clientEmail'), cartCustomerEmail,
    document.getElementById('cartCustomerName')].forEach((el) => { if (el) el.value = ''; });
  ['adminProductList', 'adminCartStatsList', 'adminOrdersList'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.textContent = '';
  });
  showAuthError('');
  syncLoginPasscodeField();
  renderSessionUI();
  renderCart();
  updateCommissionBrief();
  window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  history.replaceState(null, '', window.location.pathname);
}

logoutBtn?.addEventListener('click', signOut);

// Keep every open tab in sync when another tab signs in or out.
window.addEventListener('storage', (e) => {
  if (e.key !== STORAGE_SESSION_KEY && e.key !== STORAGE_CART_KEY) return;
  currentSession = normalizeSession(readJson(STORAGE_SESSION_KEY, null));
  cart = readJson(STORAGE_CART_KEY, []);
  renderSessionUI();
  renderCart();
});

/* ---------- Admin Analytics: Cart Counts & Customer Orders ---------- */
const adminCartStatsList = document.getElementById('adminCartStatsList');
const adminOrdersList = document.getElementById('adminOrdersList');
const adminClearOrdersBtn = document.getElementById('adminClearOrdersBtn');

function renderAdminCartStats() {
  if (!adminCartStatsList || !isAdminAuthenticated()) return;
  adminCartStatsList.textContent = '';

  catalog.forEach((piece) => {
    const stat = cartStats[piece.id] || { actors: [] };
    const count = stat.actors.length;

    const row = document.createElement('div');
    row.className = 'admin-item-row';

    const left = document.createElement('div');
    const title = document.createElement('strong');
    title.textContent = `${piece.title} (${piece.price} PKR)`;
    const who = document.createElement('div');
    who.style.fontSize = '12.5px';
    who.style.color = '#525D6D';
    who.textContent = count > 0
      ? `Carted by: ${stat.actors.join(', ')}`
      : 'No clients have carted this product yet.';
    left.appendChild(title);
    left.appendChild(who);

    const badge = document.createElement('span');
    badge.className = 'price-tag';
    badge.textContent = `${count} ${count === 1 ? 'person' : 'people'} carted`;

    row.appendChild(left);
    row.appendChild(badge);
    adminCartStatsList.appendChild(row);
  });
}

function renderAdminOrdersList() {
  if (!adminOrdersList || !isAdminAuthenticated()) return;
  adminOrdersList.textContent = '';

  if (studioOrders.length === 0) {
    const p = document.createElement('p');
    p.style.fontSize = '14px';
    p.style.color = '#525D6D';
    p.style.margin = '12px 0 0';
    p.textContent = 'No customer orders recorded yet. Any order placed via the Cart or Commission Builder appears here with full details.';
    adminOrdersList.appendChild(p);
    return;
  }

  studioOrders.forEach((ord) => {
    const card = document.createElement('div');
    card.className = 'admin-order-card';

    const head = document.createElement('div');
    head.style.display = 'flex';
    head.style.justifyContent = 'space-between';
    head.style.flexWrap = 'wrap';
    head.style.gap = '8px';

    const left = document.createElement('strong');
    left.textContent = `${ord.id} · ${ord.customerName} (${ord.customerEmail})`;
    const right = document.createElement('span');
    right.className = 'signal-badge';
    right.textContent = `${ord.price} · ${ord.payment}`;
    head.appendChild(left);
    head.appendChild(right);

    const details = document.createElement('div');
    details.style.fontSize = '13.5px';
    details.style.marginTop = '8px';
    details.style.lineHeight = '1.55';
    details.textContent = `${ord.source} | ${ord.createdAt} | Items/Garment: ${ord.itemsSummary || ord.garment} | Wash: ${ord.wash} | Theme: ${ord.theme} | Details: ${ord.description}`;

    card.appendChild(head);
    card.appendChild(details);

    if (Array.isArray(ord.refImages) && ord.refImages.length > 0) {
      const thumbs = document.createElement('div');
      thumbs.className = 'admin-order-thumbs';
      ord.refImages.forEach((imgObj) => {
        thumbs.appendChild(refThumb(imgObj));
      });
      card.appendChild(thumbs);
    }

    adminOrdersList.appendChild(card);
  });
}

adminClearOrdersBtn?.addEventListener('click', () => {
  if (!isAdminAuthenticated()) return;
  studioOrders = [];
  writeJson(STORAGE_ORDERS_KEY, studioOrders);
  renderAdminOrdersList();
});

/* ---------- Admin Editable Catalog Controls ---------- */
const adminProductForm = document.getElementById('adminProductForm');
const adminFormHeading = document.getElementById('adminFormHeading');
const adminEditId = document.getElementById('adminEditId');
const adminTitle = document.getElementById('adminTitle');
const adminGarmentType = document.getElementById('adminGarmentType');
const adminPrice = document.getElementById('adminPrice');
const adminDiscount = document.getElementById('adminDiscount');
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

function loadStudioNotice() {
  try {
    const saved = localStorage.getItem(STORAGE_NOTICE_KEY);
    if (saved && !/lahore|jazzcash|easypaisa/i.test(saved)) studioNoticeText.textContent = saved;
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
  adminDiscount.value = '0';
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
  const price = Math.min(100000, Math.max(100, Math.round(Number(adminPrice.value) || 500)));
  const discount = Math.min(90, Math.max(0, Math.round(Number(adminDiscount.value) || 0)));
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
      existing.discount = discount;
      existing.wash = wash;
      existing.theme = theme;
      existing.badge = badge;
      existing.isNewArrival = isNewArrival;
      existing.description = desc;
      existing.summary = desc;
      existing.tags = tags;
      if (uploadedDataUrl) {
        existing.image = uploadedDataUrl;
      }
    }
  } else {
    catalog.unshift({
      id: `custom-${Date.now()}`,
      title,
      badge,
      isNewArrival,
      price,
      discount,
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
      image: imgSrc
    });
  }

  writeJson(STORAGE_CATALOG_KEY, catalog);
  clearAdminForm();
  renderNewArrivals();
  renderCollectionGrid();
  renderAdminProductList();
  renderAdminCartStats();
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
      adminDiscount.value = String(discountOf(piece));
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
      writeJson(STORAGE_CATALOG_KEY, catalog);
      renderNewArrivals();
      renderCollectionGrid();
      renderAdminProductList();
      renderAdminCartStats();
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
  writeJson(STORAGE_CATALOG_KEY, catalog);
  clearAdminForm();
  renderNewArrivals();
  renderCollectionGrid();
  renderAdminProductList();
  renderAdminCartStats();
});

/* ---------- Live Order / Commission Builder ---------- */
const clientName = document.getElementById('clientName');
const clientEmail = document.getElementById('clientEmail');
const clientPhone = document.getElementById('clientPhone');
const honeypot = document.getElementById('website');
const clientCity = document.getElementById('clientCity');
const selectedArticlePrice = document.getElementById('selectedArticlePrice');
const garmentType = document.getElementById('garmentType');
const denimWash = document.getElementById('denimWash');
const primaryTheme = document.getElementById('primaryTheme');
const artworkPlacement = document.getElementById('artworkPlacement');
const designIdea = document.getElementById('designIdea');
const briefPreview = document.getElementById('briefPreview');
const submitDirectOrderBtn = document.getElementById('submitDirectOrderBtn');
const whatsappOrderBtn = document.getElementById('whatsappOrderBtn');
const emailOrderBtn = document.getElementById('emailOrderBtn');
const copyBriefBtn = document.getElementById('copyBriefBtn');
const copyToast = document.getElementById('copyToast');
const ORDER_TYPE_LABELS = {
  'customize-own': 'Customize Our Piece (your own denim)',
  'ready-made': 'Buy a New Ready-Made Piece',
  'customize-new': 'Customize a New Piece'
};
let orderType = 'customize-own';
const orderPieceSelect = document.getElementById('orderPiece');
const orderPieceField = document.getElementById('orderPieceField');
const priceBreakdown = document.getElementById('priceBreakdown');

const resetFormBtn = document.getElementById('resetFormBtn');

let selectedPayment = 'Cash on Delivery (COD)';

document.querySelectorAll('.payment-btn:not(.cart-pay-btn)').forEach((btn) => {
  btn.addEventListener('click', () => {
    selectedPayment = btn.dataset.payment;
    document.querySelectorAll('.payment-btn:not(.cart-pay-btn)').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    updateCommissionBrief();
  });
});

function buildOrderPayload() {
  const name = sanitizeText(clientName.value, 60);
  const email = sanitizeText(clientEmail.value, 120).toLowerCase();
  const phone = sanitizeText(clientPhone?.value, 24);
  const city = 'Lahore, Pakistan'; // delivery is Lahore-only
  const priceText = `${sanitizeText(selectedArticlePrice.value, 40)} (${priceBreakdown ? priceBreakdown.textContent : ''})`;
  const garment = sanitizeText(garmentType.value, 40);
  const wash = sanitizeText(denimWash.value, 40);
  const themeMain = activeSelectedStyle || sanitizeText(primaryTheme.value, 50);
  const placement = sanitizeText(artworkPlacement.value, 50);
  const idea = sanitizeText(designIdea.value, 500) || 'Custom hand-painted artwork (details to follow)';
  const refNote = attachedOrderImages.length > 0
    ? `${attachedOrderImages.length} file(s) attached (${attachedOrderImages.map((x) => x.name).join(', ')})`
    : 'None';

  return { orderTypeLabel: ORDER_TYPE_LABELS[orderType], name, email, phone, city, priceText, garment, wash, themeMain, placement, idea, refNote };
}

function updateCommissionBrief() {
  const p = buildOrderPayload();
  const message = [
    `Canvas & Clothes Order Brief`,
    `Name: ${p.name}`,
    `Email: ${p.email}`,
    `Order Type: ${p.orderTypeLabel}`,
    `WhatsApp: ${p.phone}`,
    `Delivery City: ${p.city}`,
    `Garment: ${p.garment} (${p.wash})`,
    `Price: ${p.priceText}`,
    `Theme: ${p.themeMain}`,
    `Placement: ${p.placement}`,
    `Payment: ${selectedPayment}`,
    `Reference Images: ${p.refNote}`,
    `Details: ${p.idea}`,
    `Please confirm order availability and timeline.`
  ].join('\n');

  briefPreview.textContent = message;

  const encoded = encodeURIComponent(message);
  whatsappOrderBtn.href = `https://wa.me/923214149899?text=${encoded}`;
  emailOrderBtn.href = `https://mail.google.com/mail/?view=cm&fs=1&to=okamimeam%40gmail.com&su=${encodeURIComponent(`Canvas & Clothes Order: ${p.garment} (${p.priceText})`)}&body=${encoded}`;
}

[clientName, clientEmail, clientPhone, clientCity, selectedArticlePrice, garmentType, denimWash, primaryTheme, artworkPlacement, designIdea].forEach((el) => {
  el?.addEventListener('input', updateCommissionBrief);
  el?.addEventListener('change', updateCommissionBrief);
});

function recordDirectOrder() {
  // Order records are created only after the server confirms a database save.
  return null;
}

function shakeIfEmptyBrief() {
  if (!designIdea.value.trim() && !activeSelectedStyle && attachedOrderImages.length === 0) {
    if (!prefersReducedMotion) {
      designIdea.classList.remove('motion-shake');
      void designIdea.offsetWidth;
      designIdea.classList.add('motion-shake');
    }
    designIdea.focus();
  }
}

let inquirySubmitting = false;
let inquiryIdempotencyKey = '';

function createInquiryKey() {
  if (window.crypto?.randomUUID) return window.crypto.randomUUID();
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
    const r = Math.random() * 16 | 0;
    return (c === 'x' ? r : (r & 3 | 8)).toString(16);
  });
}

function showInquiryStatus(message, isError = false) {
  copyToast.textContent = message;
  copyToast.style.borderColor = isError ? '#c92a2a' : '';
  copyToast.style.color = isError ? '#c92a2a' : '';
  copyToast.classList.add('visible');
}

submitDirectOrderBtn?.addEventListener('click', async () => {
  if (inquirySubmitting) return;
  const p = buildOrderPayload();
  const emailValid = isValidEmail(p.email);
  const phoneDigits = p.phone.replace(/[^0-9]/g, '');
  if (!p.name || !emailValid || phoneDigits.length < 10 || !p.city || !p.idea ||
      !p.garment || !p.wash || !p.themeMain || !p.placement) {
    showInquiryStatus('Please enter your name, valid email, WhatsApp number and design details.', true);
    ( !p.name ? clientName : !emailValid ? clientEmail : phoneDigits.length < 10 ? clientPhone : designIdea ).focus();
    return;
  }
  if (honeypot?.value) return;
  inquirySubmitting = true;
  submitDirectOrderBtn.disabled = true;
  submitDirectOrderBtn.textContent = 'Submitting…';
  if (!inquiryIdempotencyKey) inquiryIdempotencyKey = createInquiryKey();
  try {
    const response = await fetch('/api/inquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: p.name, email: p.email, phone: p.phone, city: p.city,
        garment: p.garment, wash: p.wash, theme: p.themeMain, placement: p.placement,
        budget: sanitizeText(selectedArticlePrice.value, 40), payment: selectedPayment, designBrief: '[' + p.orderTypeLabel + '] ' + p.idea,
        referenceImages: attachedOrderImages.map(img => ({ name: img.name })),
        idempotencyKey: inquiryIdempotencyKey,
        website: honeypot?.value || ''
      })
    });
    const result = await response.json();
    if (!response.ok || !result.ok) throw new Error(result.error || 'Submission failed.');
    inquiryIdempotencyKey = '';
    showInquiryStatus('Inquiry ' + (result.inquiryNumber || '') + ' saved. We will contact you after reviewing your request.');
  } catch (error) {
    showInquiryStatus(error.message || 'We could not submit your inquiry. Please try again.', true);
  } finally {
    inquirySubmitting = false;
    submitDirectOrderBtn.disabled = false;
    submitDirectOrderBtn.textContent = 'Save & Record Order in Studio';
  }
});

whatsappOrderBtn?.addEventListener('click', () => {
  shakeIfEmptyBrief();
  recordDirectOrder('WhatsApp Order');
});

emailOrderBtn?.addEventListener('click', () => {
  shakeIfEmptyBrief();
  recordDirectOrder('Email Order');
});

copyBriefBtn?.addEventListener('click', async () => {
  shakeIfEmptyBrief();
  recordDirectOrder('Instagram DM Order');
  try {
    await navigator.clipboard.writeText(briefPreview.textContent);
    copyToast.textContent = 'Order saved and copied. Paste directly into @okamimeam on Instagram.';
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
  if (clientPhone) clientPhone.value = '';
  if (honeypot) honeypot.value = '';
  inquiryIdempotencyKey = '';
  clientCity.value = 'Lahore, Pakistan';
  setOrderType('customize-own');
  garmentType.selectedIndex = 0;
  denimWash.selectedIndex = 0;
  primaryTheme.selectedIndex = 0;
  artworkPlacement.selectedIndex = 0;
  designIdea.value = '';
  attachedOrderImages = [];
  if (designRefImages) designRefImages.value = '';
  renderAttachedOrderImages();
  selectedPayment = 'Cash on Delivery (COD)';
  document.querySelectorAll('.payment-btn:not(.cart-pay-btn)').forEach((b, i) => b.classList.toggle('active', i === 0));
  setSingleStyle('');
  updateCommissionBrief();
});

document.getElementById('backToTopBtn')?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
});

/* ---------- Theme preference: Light / Dark ---------- */
const themePreferenceButtons = [
  document.getElementById('themePreferenceButton'),
  document.getElementById('mobileThemePreferenceButton')
].filter(Boolean);

function getThemePreference() {
  const saved = localStorage.getItem(THEME_STORAGE_KEY);
  return saved === 'dark' ? 'dark' : 'light';
}

function renderThemePreference() {
  const preference = getThemePreference();
  document.querySelectorAll('[data-theme-choice]').forEach((b) => {
    const on = b.dataset.themeChoice === preference;
    b.classList.toggle('is-on', on);
    b.setAttribute('aria-checked', String(on));
  });
  const isDark = preference === 'dark';
  const labelText = isDark ? 'Dark' : 'Light';
  const titleText = isDark ? 'Dark appearance enabled' : 'Light appearance enabled';
  const iconMarkup = isDark
    ? '<path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.6 8.6 0 1 0 20.5 14.2Z"></path>'
    : '<circle cx="12" cy="12" r="4"></circle><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"></path>';

  themePreferenceButtons.forEach((button) => {
    const icon = button.querySelector('.theme-cycle-icon');
    const label = button.querySelector('.theme-cycle-label');
    if (icon) icon.innerHTML = iconMarkup;
    if (label) label.textContent = labelText;
    button.setAttribute('aria-label', 'Appearance: ' + labelText);
    button.setAttribute('title', titleText + '. Click to switch.');
  });

  document.documentElement.setAttribute('data-theme', preference);
}

function cycleThemePreference() {
  const nextPreference = getThemePreference() === 'light' ? 'dark' : 'light';
  localStorage.setItem(THEME_STORAGE_KEY, nextPreference);
  renderThemePreference();
}

themePreferenceButtons.forEach((button) => button.addEventListener('click', cycleThemePreference));
document.querySelectorAll('[data-theme-choice]').forEach((b) => b.addEventListener('click', () => {
  localStorage.setItem(THEME_STORAGE_KEY, b.dataset.themeChoice);
  renderThemePreference();
}));
renderThemePreference();

/* ---------- Main menu: side panel with navigation + settings ---------- */
(function initMainMenu() {
  const btn = document.getElementById('mainMenuBtn');
  const panel = document.getElementById('mainMenuPanel');
  const closeBtn = document.getElementById('mainMenuClose');
  if (!btn || !panel) return;

  const motion = document.getElementById('setReduceMotion');
  const text = document.getElementById('setLargeText');
  const flag = (key) => localStorage.getItem(key) === '1';
  function applySettings() {
    document.documentElement.classList.toggle('reduce-motion', flag(MOTION_KEY));
    document.documentElement.classList.toggle('large-text', flag(TEXT_KEY));
    motion.setAttribute('aria-checked', String(flag(MOTION_KEY)));
    text.setAttribute('aria-checked', String(flag(TEXT_KEY)));
  }
  [[motion, MOTION_KEY], [text, TEXT_KEY]].forEach(([el, key]) => el.addEventListener('click', () => {
    localStorage.setItem(key, flag(key) ? '0' : '1');
    applySettings();
  }));
  applySettings();

  const focusables = () => [...panel.querySelectorAll('a[href], button')].filter((n) => n.offsetParent !== null);
  function open() {
    panel.hidden = false;
    document.body.classList.add('menu-open');
    btn.setAttribute('aria-expanded', 'true');
    closeBtn.focus();
  }
  function close(returnFocus = true) {
    if (panel.hidden) return;
    panel.hidden = true;
    document.body.classList.remove('menu-open');
    btn.setAttribute('aria-expanded', 'false');
    if (returnFocus) btn.focus({ preventScroll: true });
  }
  btn.addEventListener('click', open);
  closeBtn.addEventListener('click', () => close());
  panel.querySelector('[data-menu-close]').addEventListener('click', () => close());
  panel.querySelectorAll('.menu-links a, .menu-actions a').forEach((a) => a.addEventListener('click', () => close(false)));
  panel.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { e.stopPropagation(); close(); return; }
    if (e.key !== 'Tab') return;
    const f = focusables();
    const first = f[0];
    const last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
})();

/* ---------- Initialize Storefront ---------- */
loadStudioNotice();
renderNewArrivals();
renderCollectionGrid();
renderCart();
setSingleStyle('');
renderSessionUI();
updateCommissionBrief();
setTimeout(() => {
  moveFilterIndicator(document.querySelector('.filter-tab.active'));
}, 60);

/* ---------- Search buttons: jump to and focus the search field ---------- */
['headerSearchBtn', 'heroSearchBtn'].forEach((id) => {
  document.getElementById(id)?.addEventListener('click', () => {
    setTimeout(() => document.getElementById('siteSearchInput')?.focus({ preventScroll: true }), prefersReducedMotion ? 0 : 450);
  });
});

/* ---------- Order types + dynamic pricing ---------- */

function customizationFee() {
  return artworkPlacement.value === 'Single Leg / Pocket Motif' ? 500 : 1000;
}
function computeOrderPrice() {
  const fee = customizationFee();
  if (orderType === 'customize-own') return { total: fee, text: `custom painting ${fee} PKR` };
  const piece = getArtworkById(orderPieceSelect.value);
  if (!piece) return { total: 0, text: 'choose a piece' };
  const base = finalPrice(piece);
  if (orderType === 'ready-made') return { total: base, text: `${piece.title} ${base} PKR` };
  return { total: base + fee, text: `${piece.title} ${base} + custom painting ${fee} PKR` };
}
function populateOrderPieces() {
  if (!orderPieceSelect) return;
  const keep = orderPieceSelect.value;
  orderPieceSelect.textContent = '';
  catalog.forEach((p) => {
    const o = document.createElement('option');
    o.value = p.id;
    o.textContent = `${p.title} · ${finalPrice(p)} PKR`;
    orderPieceSelect.appendChild(o);
  });
  if (keep && getArtworkById(keep)) orderPieceSelect.value = keep;
}
function refreshOrderPrice() {
  const own = orderType === 'customize-own';
  const ready = orderType === 'ready-made';
  orderPieceField.hidden = own;
  primaryTheme.closest('.form-row').hidden = ready;
  if (!own) {
    const piece = getArtworkById(orderPieceSelect.value);
    if (piece) {
      garmentType.value = piece.garment || garmentType.value;
      Array.from(denimWash.options).forEach((o) => { if (o.value.toUpperCase() === (piece.wash || '').toUpperCase()) denimWash.value = o.value; });
    }
  }
  garmentType.disabled = !own;
  denimWash.disabled = !own;
  const { total, text } = computeOrderPrice();
  selectedArticlePrice.value = total ? `${total} PKR` : 'Choose a piece';
  priceBreakdown.textContent = text;
  updateCommissionBrief();
}
function setOrderType(type, pieceId) {
  orderType = type;
  document.querySelectorAll('[data-order-type]').forEach((b) => {
    const on = b.dataset.orderType === type;
    b.classList.toggle('active', on);
    b.setAttribute('aria-checked', String(on));
  });
  if (pieceId && getArtworkById(pieceId)) orderPieceSelect.value = pieceId;
  refreshOrderPrice();
}
document.querySelectorAll('[data-order-type]').forEach((b) => b.addEventListener('click', () => setOrderType(b.dataset.orderType)));
orderPieceSelect?.addEventListener('change', refreshOrderPrice);
artworkPlacement?.addEventListener('change', refreshOrderPrice);
window.addEventListener('cc:catalog', () => { populateOrderPieces(); refreshOrderPrice(); });
populateOrderPieces();
refreshOrderPrice();

/* ---------- Bridge for the wardrobe rack (wardrobe.bundle.js) ---------- */
window.CC = {
  getCatalog: () => catalog,
  getDenimColor,
  finalPrice,
  discountOf,
  fillPrice,
  addToCart,
  openPiece: openArtworkModal,
  startOrder: (piece) => { startOrderForPiece(piece); setOrderType('ready-made', piece.id); }
};
window.dispatchEvent(new Event('cc:ready'));
