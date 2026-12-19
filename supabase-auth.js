/* Canvas & Clothes — Supabase customer authentication.
   Uses the public publishable key only. Privileged keys must never be added here. */
(() => {
  'use strict';
  const config = window.CANVAS_CLOTHES_SUPABASE || {};
  const clientFactory = window.supabase && window.supabase.createClient;
  const $ = id => document.getElementById(id);
  const emailValid = value => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(value || '').trim());
  if (!config.url || !config.publishableKey || !clientFactory) {
    console.error('Supabase customer authentication could not start: public configuration or client library is missing.');
    return;
  }
  const client = clientFactory(config.url, config.publishableKey, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
  });
  window.ccSupabase = client;
  let createAccount = false;
  const ADMIN_EMAIL = 'abc1234@gmail.com';
  function message(text, isError = false) {
    const node = $('authErrorMsg');
    if (!node) return;
    node.textContent = text;
    node.style.color = isError ? '#b42318' : '';
    node.classList.add('visible');
  }
  let syncedProfileUserId = '';
  async function syncProfile(user) {
    if (!user?.id || syncedProfileUserId === user.id) return;
    syncedProfileUserId = user.id;
    try {
      const { data: { session } } = await client.auth.getSession();
      if (!session?.access_token) return;
      const response = await fetch('/api/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + session.access_token },
        body: JSON.stringify({
          full_name: user.user_metadata?.full_name || '',
          phone: user.user_metadata?.phone || '',
          city: user.user_metadata?.city || 'Lahore',
          country: user.user_metadata?.country || 'Pakistan',
          area_locality: user.user_metadata?.area_locality || '',
          postal_address: user.user_metadata?.postal_address || ''
        })
      });
      if (!response.ok) throw new Error('Profile sync failed');
    } catch (error) {
      syncedProfileUserId = '';
      console.warn('Customer profile could not be synced:', error.message);
    }
  }
  function setSessionUi(user) {
    const email = user?.email || '';
    const isAdmin = false;
    if (user) {
      localStorage.setItem('cc_session_v3', JSON.stringify({ role: 'client', email }));
      $('sessionRoleBadge') && ($('sessionRoleBadge').textContent = 'CLIENT ACCOUNT');
      $('sessionHeading') && ($('sessionHeading').textContent = 'Signed in: ' + email);
      $('sessionDesc') && ($('sessionDesc').textContent = 'Your customer account is connected. Your saved orders appear below.');
      $('logoutBtn') && ($('logoutBtn').style.display = 'inline-flex');
      if ($('menuLogoutBtn')) $('menuLogoutBtn').hidden = false;
      $('adminStudioPanel')?.classList.remove('unlocked');
      if ($('headerLoginBtn')) $('headerLoginBtn').textContent = 'Account';
      if ($('mobileLoginBtn')) $('mobileLoginBtn').textContent = 'Account';
      if ($('clientEmail') && !$('clientEmail').value) $('clientEmail').value = email;
      if ($('cartCustomerEmail') && !$('cartCustomerEmail').value) $('cartCustomerEmail').value = email;
      if ($('cartCustomerName') && user.user_metadata?.full_name && !$('cartCustomerName').value) $('cartCustomerName').value = user.user_metadata.full_name;
      loadCustomerOrders();
      syncProfile(user);
    } else {
      const current = JSON.parse(localStorage.getItem('cc_session_v3') || '{}');
      // The studio admin uses the separate server-verified admin session; do not clear its UI.
      if (current.role === 'admin') return;
      if (current.role === 'client') localStorage.setItem('cc_session_v3', JSON.stringify({ role: 'guest', email: '' }));
      if ($('sessionRoleBadge')) $('sessionRoleBadge').textContent = 'NOT SIGNED IN';
      if ($('sessionHeading')) $('sessionHeading').textContent = 'Guest Mode';
      if ($('sessionDesc')) $('sessionDesc').textContent = 'Sign in with your customer account to see your orders.';
      if ($('logoutBtn')) $('logoutBtn').style.display = 'none';
      if ($('menuLogoutBtn')) $('menuLogoutBtn').hidden = true;
      $('adminStudioPanel')?.classList.remove('unlocked');
      if ($('headerLoginBtn')) $('headerLoginBtn').textContent = 'Login';
      if ($('mobileLoginBtn')) $('mobileLoginBtn').textContent = 'Login';
      if ($('customerOrderHistory')) $('customerOrderHistory').textContent = 'Sign in to view orders placed through your account.';
    }
  }
  async function loadCustomerOrders() {
    const root = $('customerOrderHistory');
    if (!root) return;
    root.textContent = 'Loading your orders…';
    try {
      const { data: { session } } = await client.auth.getSession();
      if (!session?.access_token) throw new Error('Please sign in to view your orders.');
      const response = await fetch('/api/orders', { headers: { Authorization: 'Bearer ' + session.access_token }, cache: 'no-store' });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || 'Could not load your orders.');
      root.textContent = '';
      if (!data.orders?.length) { root.textContent = 'No orders are linked to this account yet.'; return; }
      data.orders.forEach(order => {
        const card = document.createElement('article');
        card.className = 'admin-order-card';
        const title = document.createElement('strong');
        title.textContent = (order.order_number || 'Order') + ' · ' + (order.status || 'new').replaceAll('_', ' ');
        const details = document.createElement('p');
        details.textContent = 'Tracking: ' + (order.tracking_code || '—') + ' · ' + Number(order.total_pkr || 0).toLocaleString() + ' PKR · ' + new Date(order.created_at).toLocaleDateString();
        const items = document.createElement('p');
        items.textContent = (order.order_items || []).map(item => item.product_title + ' × ' + item.quantity).join(' · ');
        card.append(title, details, items);
        root.appendChild(card);
      });
    } catch (error) { root.textContent = error.message; }
  }
  $('toggleCustomerSignup')?.addEventListener('click', () => {
    createAccount = !createAccount;
    $('loginSubmitBtn').textContent = createAccount ? 'Create Account' : 'Sign In';
    $('toggleCustomerSignup').textContent = createAccount ? 'Already have an account? Sign in' : 'Create a customer account';
    $('customerAuthHint').textContent = createAccount ? 'Use a valid email and a password with at least 8 characters. Check your email if confirmation is required.' : 'Sign in to save your profile and see your orders in one place.';
    $('customerPassword')?.setAttribute('autocomplete', createAccount ? 'new-password' : 'current-password');
    if ($('clientLoginEmail')?.value.trim().toLowerCase() === ADMIN_EMAIL) {
      createAccount = false;
      $('loginSubmitBtn').textContent = 'Continue to Admin Sign In';
    }
  });
  $('clientLoginEmail')?.addEventListener('input', () => {
    const isAdmin = $('clientLoginEmail').value.trim().toLowerCase() === ADMIN_EMAIL;
    if ($('customerPasswordField')) $('customerPasswordField').hidden = isAdmin;
    if ($('toggleCustomerSignup')) $('toggleCustomerSignup').hidden = isAdmin;
    if (isAdmin) {
      createAccount = false;
      $('loginSubmitBtn').textContent = 'Continue to Admin Sign In';
    } else {
      $('loginSubmitBtn').textContent = createAccount ? 'Create Account' : 'Sign In';
    }
  });
  $('clientLoginForm')?.addEventListener('submit', async event => {
    const email = $('clientLoginEmail')?.value.trim().toLowerCase() || '';
    if (email === ADMIN_EMAIL) return; // Keep the existing server-verified admin flow.
    event.preventDefault();
    event.stopImmediatePropagation();
    if (!emailValid(email)) return message('Enter a valid email address.', true);
    const password = $('customerPassword')?.value || '';
    if (password.length < 8) return message('Password must be at least 8 characters.', true);
    const button = $('loginSubmitBtn');
    button.disabled = true;
    try {
      if (createAccount) {
        const fullName = $('cartCustomerName')?.value.trim() || '';
        const phone = $('cartCustomerPhone')?.value.trim() || '';
        const city = $('cartCustomerCity')?.value.trim() || 'Lahore';
        const { data, error } = await client.auth.signUp({
          email, password,
          options: { data: { full_name: fullName, phone, city, country: 'Pakistan' }, emailRedirectTo: window.location.origin + '/#login' }
        });
        if (error) throw error;
        if (data.session) {
          message('Your account has been created and you are signed in.');
          setSessionUi(data.user);
        } else {
          message('Account created. Check your email to confirm your address, then sign in.');
        }
      } else {
        const { data, error } = await client.auth.signInWithPassword({ email, password });
        if (error) throw error;
        message('');
        setSessionUi(data.user);
        if ($('clientEmail')) $('clientEmail').value = email;
        if ($('cartCustomerEmail')) $('cartCustomerEmail').value = email;
        $('customerOrderHistory')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    } catch (error) { message(error.message || 'Sign-in failed. Please try again.', true); }
    finally { button.disabled = false; }
  }, true);
  $('logoutBtn')?.addEventListener('click', async () => {
    const { data: { session } } = await client.auth.getSession();
    if (session) await client.auth.signOut();
  }, true);
  client.auth.onAuthStateChange((event, session) => {
    setSessionUi(session?.user || null);
    if (event === 'SIGNED_IN' && session) window.ccRecordCustomerLogin?.(session);
  });
  client.auth.getSession().then(({ data }) => setSessionUi(data.session?.user || null));
  window.ccLoadCustomerOrders = loadCustomerOrders;
  window.ccSyncProfile = syncProfile;
})();