/* Supabase-backed catalogue adapter. Loads public products and routes admin writes
   through the server API; no privileged database key is exposed to the browser. */
(() => {
  'use strict';
  const ADMIN_EMAIL = 'abc1234@gmail.com';
  let adminToken = sessionStorage.getItem('cc_admin_session') || '';
  const $ = id => document.getElementById(id);
  async function api(method, body, slug) {
    const headers = { 'Content-Type': 'application/json' };
    if (adminToken) headers.Authorization = 'Bearer ' + adminToken;
    const url = '/api/products' + (slug ? '?slug=' + encodeURIComponent(slug) : '');
    const response = await fetch(url, { method, headers, body: body ? JSON.stringify(body) : undefined, cache: 'no-store' });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.error || 'Catalogue request failed.');
    return data;
  }
  function refresh() {
    if (typeof renderNewArrivals === 'function') renderNewArrivals();
    if (typeof renderCollectionGrid === 'function') renderCollectionGrid();
    if (typeof renderAdminProductList === 'function' && adminToken) renderAdminProductList();
  }
  function hydrate(row) {
    const local = (typeof DEFAULT_ARTWORKS !== 'undefined' ? DEFAULT_ARTWORKS : []).find(x => x.id === row.id);
    if (local && local.rackImage && row.image === local.rackFor) {
      row.rackImage = local.rackImage; row.rackFor = local.rackFor; row.rackFit = local.rackFit;
    }
    return row;
  }
  async function load() {
    try {
      const data = await api('GET');
      if (!Array.isArray(data.products) || !data.products.length) return;
      catalog = data.products.map(hydrate);
      try { localStorage.setItem('cc_catalog_v3', JSON.stringify(catalog)); } catch {}
      refresh();
    } catch (error) {
      console.warn('Database catalogue unavailable; retaining cached catalogue.', error.message);
    }
  }
  function formPayload() {
    if (typeof uploadedDataUrl !== 'undefined' && uploadedDataUrl) throw new Error('Direct image uploads are not connected to Supabase Storage yet. Please choose an existing image preset.');
    const title = $('adminTitle').value.trim();
    const garment = $('adminGarmentType').value;
    const desc = $('adminDesc').value.trim() || 'Custom hand-painted ' + garment.toLowerCase() + '.';
    const id = $('adminEditId').value || 'custom-' + Date.now();
    const existing = catalog.find(x => x.id === id);
    return {
      id, slug: id, title, garment, price: Number($('adminPrice').value),
      badge: $('adminBadge').value, isNewArrival: $('adminNewArrival').value === 'yes',
      wash: $('adminWash').value, theme: $('adminTheme').value,
      placement: existing?.placement || (garment === 'Denim Jacket' ? 'Full Back Panel (Jacket)' : 'Single Leg / Pocket Motif'),
      fitDetail: existing?.fitDetail || garment + ' studio custom edition',
      medium: existing?.medium || 'Fabric and acrylic paints, heat-set varnish',
      care: existing?.care || 'Gentle manual cold wash; do not iron directly',
      summary: desc, description: desc,
      image: (existing && !$('adminImagePreset').value && !$('adminImageFile').value)
        ? existing.image : ($('adminImagePreset').value || existing?.image || ''),
      tags: [garment === 'Denim Jacket' ? 'jacket' : 'jeans', 'graphic'],
      isPublished: true, displayOrder: existing?.displayOrder ?? catalog.length + 1
    };
  }
  document.addEventListener('submit', async event => {
    if (event.target?.id !== 'adminProductForm') return;
    if (!adminToken || !JSON.parse(localStorage.getItem('cc_session_v3') || '{}').email ||
        JSON.parse(localStorage.getItem('cc_session_v3') || '{}').email.toLowerCase() !== ADMIN_EMAIL) return;
    event.preventDefault(); event.stopImmediatePropagation();
    const button = event.target.querySelector('[type="submit"]');
    if (button) button.disabled = true;
    try {
      const payload = formPayload();
      const isEdit = Boolean($('adminEditId').value);
      const result = await api(isEdit ? 'PATCH' : 'POST', payload);
      const at = catalog.findIndex(x => x.id === result.product.id);
      if (at >= 0) catalog[at] = result.product; else catalog.unshift(result.product);
      localStorage.setItem('cc_catalog_v3', JSON.stringify(catalog));
      if (typeof clearAdminForm === 'function') clearAdminForm();
      refresh();
      const toast = $('adminProductList');
      if (toast) toast.dataset.notice = 'Product saved to Supabase.';
    } catch (error) { window.alert(error.message); }
    finally { if (button) button.disabled = false; }
  }, true);
  document.addEventListener('click', async event => {
    const button = event.target.closest('#adminProductList button');
    if (!button || button.textContent.trim() !== 'Delete') return;
    if (!adminToken) return;
    event.preventDefault(); event.stopImmediatePropagation();
    const row = button.closest('.admin-item-row');
    const title = row?.querySelector('strong')?.textContent || '';
    const piece = catalog.find(item => title.startsWith(item.title + ' ('));
    if (!piece || catalog.length <= 1 || !window.confirm('Delete ' + piece.title + ' from the live catalogue?')) return;
    button.disabled = true;
    try {
      await api('DELETE', null, piece.id);
      catalog = catalog.filter(item => item.id !== piece.id);
      localStorage.setItem('cc_catalog_v3', JSON.stringify(catalog));
      refresh();
    } catch (error) { window.alert(error.message); button.disabled = false; }
  }, true);
  document.addEventListener('click', async event => {
    if (!event.target.closest('#adminResetCatalogBtn') || !adminToken) return;
    event.preventDefault(); event.stopImmediatePropagation();
    window.alert('Catalogue reset is disabled until a reviewed restore operation is available. Existing database products were not changed.');
  }, true);
  document.addEventListener('submit', event => {
    if (event.target?.id !== 'clientLoginForm') return;
    const email = ($('clientLoginEmail')?.value || '').trim().toLowerCase();
    if (email !== ADMIN_EMAIL) return;
    setTimeout(() => {
      adminToken = sessionStorage.getItem('cc_admin_session') || '';
      if (adminToken) load();
    }, 0);
  }, true);
  $('logoutBtn')?.addEventListener('click', () => { adminToken = ''; });
  window.ccLoadProducts = load;
  window.addEventListener('load', () => {
    adminToken = sessionStorage.getItem('cc_admin_session') || '';
    load();
  });
})();
