const { json, getSupabase, verifyClerkToken, methodNotAllowed } = require('../_lib/common');

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') return methodNotAllowed(res, ['POST']);
  try {
    const user = await verifyClerkToken(req);
    const body = req.body || {};
    const customer = body.customer || {};
    const items = Array.isArray(body.items) ? body.items : [];
    if (!String(customer.name || '').trim()) return json(res, 400, { error: 'Customer name is required.' });
    if (!items.length || items.length > 30) return json(res, 400, { error: 'Add between 1 and 30 order items.' });

    const normalized = [];
    for (const item of items) {
      const qty = Number(item.quantity);
      if (!Number.isInteger(qty) || qty < 1 || qty > 20) return json(res, 400, { error: 'Invalid item quantity.' });
      if (item.productId) {
        const rows = await getSupabase(`products?id=eq.${encodeURIComponent(item.productId)}&is_published=eq.true&select=id,title,garment,wash,price_pkr`);
        if (!rows.length) return json(res, 400, { error: 'A selected product is unavailable.' });
        const product = rows[0];
        normalized.push({
          product_id: product.id, product_title: product.title, garment: product.garment,
          wash: product.wash, quantity: qty, unit_price_pkr: product.price_pkr,
          line_total_pkr: product.price_pkr * qty, customization: item.customization || {}
        });
      } else {
        const title = String(item.title || 'Custom garment').slice(0, 120);
        const price = Number(item.quotedPricePkr);
        if (!Number.isInteger(price) || price < 0 || price > 1000000) {
          return json(res, 400, { error: 'Custom orders require a valid studio-confirmed price.' });
        }
        normalized.push({
          product_title: title, garment: String(item.garment || '').slice(0, 80),
          wash: String(item.wash || '').slice(0, 80), quantity: qty,
          unit_price_pkr: price, line_total_pkr: price * qty,
          customization: item.customization || {}
        });
      }
    }

    const subtotal = normalized.reduce((sum, item) => sum + item.line_total_pkr, 0);
    const orderRows = await getSupabase('orders', {
      method: 'POST',
      body: JSON.stringify([{
        clerk_user_id: user?.userId || null,
        customer_name: String(customer.name).trim().slice(0, 100),
        customer_email: String(customer.email || '').slice(0, 254) || null,
        customer_phone: String(customer.phone || '').slice(0, 30) || null,
        city: String(customer.city || 'Lahore').slice(0, 80),
        source: 'website', status: 'new', subtotal_pkr: subtotal, total_pkr: subtotal,
        payment_method: String(body.paymentMethod || '').slice(0, 40) || null,
        customer_notes: String(body.notes || '').slice(0, 2000) || null
      }])
    });
    const order = orderRows[0];
    await getSupabase('order_items', { method: 'POST', body: JSON.stringify(normalized.map(item => ({ ...item, order_id: order.id }))) });
    const orderNumber = `CC-${new Date().getFullYear()}-${order.id.slice(0, 8).toUpperCase()}`;
    await getSupabase(`orders?id=eq.${order.id}`, {
      method: 'PATCH', body: JSON.stringify({ order_number: orderNumber })
    });
    return json(res, 201, { success: true, orderId: order.id, orderNumber, totalPkr: subtotal });
  } catch (error) {
    console.error('Order creation failed:', error.message);
    return json(res, error.status || 500, { error: error.status && error.status < 500 ? error.message : 'Unable to place order right now.' });
  }
};
