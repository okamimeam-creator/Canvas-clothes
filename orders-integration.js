/* Canvas & Clothes — database-backed checkout and order tracking.
   This file deliberately leaves catalog artwork and presentation untouched. */
(() => {
  'use strict';
  const ADMIN_EMAIL = 'abc1234@gmail.com';
  const STATUS_LABELS = {
    new: 'New', confirmed: 'Confirmed', in_progress: 'In Progress',
    ready_for_dispatch: 'Ready for Dispatch', dispatched: 'Dispatched',
    delivered: 'Delivered', cancelled: 'Cancelled'
  };
  let adminToken = sessionStorage.getItem('cc_admin_session') || '';
  const $ = id => document.getElementById(id);
  const clean = value => String(value || '').trim();
  const emailValid = value => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
  async function request(url, options = {}) {
    const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
    if (adminToken) headers.Authorization = 'Bearer ' + adminToken;
    const response = await fetch(url, { ...options, headers, cache: 'no-store' });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.error || 'Could not complete request.');
    return data;
  }
  function notice(element, message, error = false) {
    if (!element) return;
    element.textContent = message;
    element.style.color = error ? '#b42318' : '';
    element.classList.add('visible');
  }
  function renderTracking(order) {
    const result = $('customerOrderTrackingResult');
    if (!result) return;
    result.textContent = '';
    const heading = document.createElement('strong');
    heading.textContent = (order.order_number || 'Order') + ' — ' + (STATUS_LABELS[order.status] || order.status);
    result.appendChild(heading);
    const p = document.createElement('p');
    p.textContent = 'Last updated: ' + (order.updated_at || order.created_at ? new Date(order.updated_at || order.created_at).toLocaleString() : '—') +
      ' · Total: ' + Number(order.total_pkr || 0).toLocaleString() + ' PKR';
    result.appendChild(p);
    const list = document.createElement('ol');
    (order.order_status_history || []).forEach(event => {
      const li = document.createElement('li');
      li.textContent = (STATUS_LABELS[event.new_status] || event.new_status) + ' — ' +
        new Date(event.created_at).toLocaleString() + (event.note ? ' · ' + event.note : '');
      list.appendChild(li);
    });
    result.appendChild(list);
  }
  async function trackOrder() {
    const code = clean($('trackingCodeInput')?.value).toUpperCase();
    const email = clean($('trackingEmailInput')?.value).toLowerCase();
    if (!code || !emailValid(email)) {
      notice($('customerOrderTrackingResult'), 'Enter the tracking code and valid order email.', true);
      return;
    }
    notice($('customerOrderTrackingResult'), 'Loading order progress…');
    try {
      const result = await request('/api/orders?tracking_code=' + encodeURIComponent(code) + '&email=' + encodeURIComponent(email));
      renderTracking(result.order);
    } catch (error) { notice($('customerOrderTrackingResult'), error.message, true); }
  }
  function renderAdminOrders(orders) {
    const root = $('adminOrdersList');
    if (!root) return;
    root.textContent = '';
    if (!orders.length) {
      const p = document.createElement('p');
      p.textContent = 'No database orders recorded yet.';
      root.appendChild(p);
      return;
    }
    orders.forEach(order => {
      const card = document.createElement('article');
      card.className = 'admin-order-card';
      const heading = document.createElement('strong');
      heading.textContent = (order.order_number || order.id) + ' · ' + order.customer_name + ' (' + (order.customer_email || '') + ')';
      const details = document.createElement('p');
      details.textContent = 'Tracking: ' + order.tracking_code + ' · ' + (order.total_pkr || 0) +
        ' PKR · ' + (order.payment_method || '—') + ' · ' + new Date(order.created_at).toLocaleString();
      const items = document.createElement('p');
      items.textContent = (order.order_items || []).map(item =>
        item.product_title + ' × ' + item.quantity + ' — ' + item.line_total_pkr + ' PKR'
      ).join(' | ');
      const select = document.createElement('select');
      Object.entries(STATUS_LABELS).forEach(([value, label]) => {
        const option = document.createElement('option');
        option.value = value; option.textContent = label;
        option.selected = value === order.status;
        select.appendChild(option);
      });
      const note = document.createElement('input');
      note.type = 'text'; note.maxLength = 300; note.placeholder = 'Progress note (optional)';
      const save = document.createElement('button');
      save.type = 'button'; save.className = 'btn btn-outline-dark btn-sm'; save.textContent = 'Save progress';
      save.addEventListener('click', async () => {
        save.disabled = true;
        try {
          await request('/api/orders', { method: 'PATCH', body: JSON.stringify({
            orderId: order.id, status: select.value, note: note.value
          }) });
          await loadAdminOrders();
        } catch (error) { window.alert(error.message); }
        finally { save.disabled = false; }
      });
      const history = document.createElement('ol');
      (order.order_status_history || []).forEach(event => {
        const li = document.createElement('li');
        li.textContent = (STATUS_LABELS[event.new_status] || event.new_status) + ' — ' +
          new Date(event.created_at).toLocaleString() + (event.note ? ' · ' + event.note : '');
        history.appendChild(li);
      });
      card.append(heading, details, items, select, note, save, history);
      root.appendChild(card);
    });
  }
  async function loadAdminOrders() {
    if (!adminToken) return;
    try {
      const result = await request('/api/orders');
      renderAdminOrders(result.orders || []);
    } catch (error) {
      const root = $('adminOrdersList');
      if (root) root.textContent = error.message;
    }
  }
  async function createCartOrder() {
    const cart = Array.isArray(window.ccCart) ? window.ccCart : [];
    if (!cart.length) return notice($('cartCheckoutToast'), 'Please add at least one item first.', true);
    const name = clean($('cartCustomerName')?.value);
    const email = clean($('cartCustomerEmail')?.value).toLowerCase();
    const phone = clean($('cartCustomerPhone')?.value);
    const city = clean($('cartCustomerCity')?.value);
    if (!name || !emailValid(email) || phone.replace(/\D/g, '').length < 10 || !city) {
      return notice($('cartCheckoutToast'), 'Enter your name, valid email, phone number and delivery city.', true);
    }
    const button = $('checkoutCartBtn');
    button.disabled = true; button.textContent = 'Saving order…';
    try {
      const result = await request('/api/orders', {
        method: 'POST',
        body: JSON.stringify({
          customerName: name, customerEmail: email, customerPhone: phone, city,
          notes: clean($('cartNotes')?.value), paymentMethod: 'Cash on Delivery (COD)',
          source: 'website_cart',
          items: cart.map(item => ({
            title: item.title, quantity: item.qty, unitPricePkr: item.price,
            garment: item.garment, wash: item.wash,
            customization: { size: item.size || null, catalogPieceId: item.pieceId || null }
          }))
        })
      });
      window.ccCart = [];
      localStorage.setItem('cc_cart_v3', '[]');
      if (typeof window.renderCart === 'function') window.renderCart();
      notice($('cartCheckoutToast'), 'Order ' + result.order.orderNumber + ' saved in the database. Tracking code: ' + result.order.trackingCode + '. Save this code to follow progress.');
      if ($('trackingCodeInput')) $('trackingCodeInput').value = result.order.trackingCode;
      if ($('trackingEmailInput')) $('trackingEmailInput').value = email;
      if (adminToken) await loadAdminOrders();
    } catch (error) { notice($('cartCheckoutToast'), error.message, true); }
    finally { button.disabled = false; button.textContent = 'Place Cart Order'; }
  }
  async function createCustomOrder() {
    const name = clean($('clientName')?.value);
    const email = clean($('clientEmail')?.value).toLowerCase();
    const phone = clean($('clientPhone')?.value);
    const garment = clean($('garmentType')?.value);
    const wash = clean($('denimWash')?.value);
    const theme = clean($('primaryTheme')?.value) || clean(document.querySelector('[data-style].active')?.dataset.style);
    const placement = clean($('artworkPlacement')?.value);
    const brief = clean($('designIdea')?.value);
    const budget = clean($('selectedArticlePrice')?.value);
    const city = clean($('clientCity')?.value) || 'Lahore, Pakistan';
    const toast = $('copyToast');
    if (!name || !emailValid(email) || phone.replace(/\D/g, '').length < 10 || !garment || !wash || !theme || !placement || !brief) {
      return notice(toast, 'Please complete your name, email, phone and design details.', true);
    }
    const button = $('submitDirectOrderBtn');
    button.disabled = true; button.textContent = 'Saving to database…';
    try {
      const idempotencyKey = (window.crypto?.randomUUID ? crypto.randomUUID() : String(Date.now()) + '-' + Math.random());
      const result = await request('/api/inquiries', {
        method: 'POST',
        body: JSON.stringify({
          name, email, phone, city, garment, wash, theme, placement,
          budget, payment: 'Cash on Delivery (COD)',
          designBrief: brief, referenceImages: (typeof attachedOrderImages !== 'undefined' ? attachedOrderImages : []).map(img => ({ name: img.name, dataUrl: img.dataUrl })),
          idempotencyKey, website: $('website')?.value || ''
        })
      });
      notice(toast, 'Your request is saved. Order: ' + (result.order?.orderNumber || result.inquiryNumber) +
        '. Tracking code: ' + (result.order?.trackingCode || 'not returned') + '. Save it to follow progress.');
      if ($('trackingCodeInput') && result.order?.trackingCode) $('trackingCodeInput').value = result.order.trackingCode;
      if ($('trackingEmailInput')) $('trackingEmailInput').value = email;
      if (typeof attachedOrderImages !== 'undefined') { attachedOrderImages = []; if (typeof renderAttachedOrderImages === 'function') renderAttachedOrderImages(); }
    } catch (error) { notice(toast, error.message, true); }
    finally { button.disabled = false; button.textContent = 'Save & Record Order in Studio'; }
  }

  // Capture before the legacy localStorage-only click handlers run.
  document.addEventListener('click', event => {
    const target = event.target.closest('#checkoutCartBtn');
    if (!target) return;
    event.preventDefault(); event.stopImmediatePropagation();
    createCartOrder();
  }, true);
  document.addEventListener('click', event => {
    const target = event.target.closest('#submitDirectOrderBtn');
    if (!target) return;
    event.preventDefault(); event.stopImmediatePropagation();
    createCustomOrder();
  }, true);
  $('trackOrderBtn')?.addEventListener('click', trackOrder);

  // Server-verified admin login. Non-admin client email flow remains unchanged for now.
  document.addEventListener('submit', async event => {
    if (event.target?.id !== 'clientLoginForm') return;
    const email = clean($('clientLoginEmail')?.value).toLowerCase();
    if (email !== ADMIN_EMAIL) return;
    event.preventDefault(); event.stopImmediatePropagation();
    const passcode = clean($('adminLoginPasscode')?.value);
    try {
      const result = await request('/api/admin-session', { method: 'POST', body: JSON.stringify({ email, passcode }) });
      adminToken = result.token;
      sessionStorage.setItem('cc_admin_session', adminToken);
      window.ccLoadProducts?.();
      localStorage.setItem('cc_session_v3', JSON.stringify({ role: 'admin', email }));
      $('adminLoginPasscode').value = '';
      $('authErrorMsg').textContent = '';
      $('sessionRoleBadge').textContent = 'STUDIO ADMIN';
      $('sessionHeading').textContent = 'Signed in as Admin (' + email + ')';
      $('sessionDesc').textContent = 'Database-backed order management is active.';
      $('logoutBtn').style.display = 'inline-flex';
      if ($('menuLogoutBtn')) $('menuLogoutBtn').hidden = false;
      $('adminStudioPanel').classList.add('unlocked');
      await loadAdminOrders();
      window.ccLoadAdminData?.();
      window.ccLoadAnalytics?.();
      $('adminStudioPanel').scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch (error) {
      $('authErrorMsg').textContent = error.message;
      $('authErrorMsg').classList.add('visible');
    }
  }, true);
  $('logoutBtn')?.addEventListener('click', () => {
    adminToken = ''; sessionStorage.removeItem('cc_admin_session');
  });

  window.addEventListener('load', () => {
    if (adminToken && localStorage.getItem('cc_session_v3')?.includes('"role":"admin"')) { loadAdminOrders(); window.ccLoadAnalytics?.(); }
  });
})();
