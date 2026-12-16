const { json, getSupabase, verifyClerkToken, methodNotAllowed } = require('../_lib/common');

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') return methodNotAllowed(res, ['POST']);
  try {
    const user = await verifyClerkToken(req);
    const body = req.body || {};
    const customer = body.customer || {};
    if (!String(customer.name || '').trim() || !String(body.designBrief || '').trim()) {
      return json(res, 400, { error: 'Name and design brief are required.' });
    }
    const rows = await getSupabase('inquiries', {
      method: 'POST',
      body: JSON.stringify([{
        clerk_user_id: user?.userId || null,
        customer_name: String(customer.name).trim().slice(0, 100),
        customer_email: String(customer.email || '').slice(0, 254) || null,
        customer_phone: String(customer.phone || '').slice(0, 30) || null,
        city: String(customer.city || 'Lahore').slice(0, 80),
        garment: String(body.garment || '').slice(0, 80) || null,
        wash: String(body.wash || '').slice(0, 80) || null,
        theme: String(body.theme || '').slice(0, 100) || null,
        placement: String(body.placement || '').slice(0, 150) || null,
        budget_pkr: Number.isInteger(Number(body.budgetPkr)) ? Number(body.budgetPkr) : null,
        payment_preference: String(body.paymentPreference || '').slice(0, 40) || null,
        design_brief: String(body.designBrief).trim().slice(0, 5000),
        reference_images: Array.isArray(body.referenceImages) ? body.referenceImages.slice(0, 8) : []
      }])
    });
    const inquiry = rows[0];
    const inquiryNumber = `CCI-${new Date().getFullYear()}-${inquiry.id.slice(0, 8).toUpperCase()}`;
    await getSupabase(`inquiries?id=eq.${inquiry.id}`, {
      method: 'PATCH', body: JSON.stringify({ inquiry_number: inquiryNumber })
    });
    return json(res, 201, { success: true, inquiryId: inquiry.id, inquiryNumber });
  } catch (error) {
    console.error('Inquiry creation failed:', error.message);
    return json(res, error.status || 500, { error: error.status && error.status < 500 ? error.message : 'Unable to submit inquiry right now.' });
  }
};
