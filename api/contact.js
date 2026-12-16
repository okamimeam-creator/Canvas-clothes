const { google } = require('googleapis');
const { json, getSupabase, verifyClerkToken, methodNotAllowed } = require('./_lib/common');

function clean(value, max = 500) {
  return String(value || '').replace(/[<>\u0000-\u001F\u007F]/g, ' ').trim().slice(0, max);
}

function b64url(value) {
  return Buffer.from(value).toString('base64url');
}

async function sendGmail({ to, subject, text }) {
  const oauth = new google.auth.OAuth2(
    process.env.GMAIL_CLIENT_ID,
    process.env.GMAIL_CLIENT_SECRET,
    process.env.GMAIL_REDIRECT_URI
  );
  oauth.setCredentials({ refresh_token: process.env.GMAIL_REFRESH_TOKEN });
  const gmail = google.gmail({ version: 'v1', auth: oauth });
  const from = process.env.GMAIL_USER;
  const raw = [
    `From: Canvas & Clothes <${from}>`,
    `To: ${to}`,
    `Subject: ${subject}`,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset="UTF-8"',
    '',
    text
  ].join('\r\n');
  await gmail.users.messages.send({ userId: 'me', requestBody: { raw: b64url(raw) } });
}

async function sendWhatsAppTemplate(to, name, params) {
  const token = process.env.WHATSAPP_TOKEN;
  const phoneId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const template = process.env.WHATSAPP_TEMPLATE_NAME;
  if (!token || !phoneId || !template) return { skipped: true, reason: 'WhatsApp template settings are not configured.' };
  const components = params.length ? [{
    type: 'body',
    parameters: params.map(text => ({ type: 'text', text: String(text).slice(0, 1024) }))
  }] : [];
  const response = await fetch(`https://graph.facebook.com/v21.0/${phoneId}/messages`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      messaging_product: 'whatsapp',
      to,
      type: 'template',
      template: { name: template, language: { code: process.env.WHATSAPP_TEMPLATE_LANGUAGE || 'en' }, components }
    })
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error?.message || 'WhatsApp message failed.');
  return { messageId: data.messages?.[0]?.id || null };
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') return methodNotAllowed(res, ['POST']);
  try {
    const user = await verifyClerkToken(req);
    const body = req.body || {};
    const customer = body.customer || {};
    const name = clean(customer.name, 100);
    const email = clean(customer.email, 254);
    const phone = clean(customer.phone, 30);
    const brief = clean(body.designBrief, 5000);
    if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || !phone || !brief) {
      return json(res, 400, { error: 'Name, valid email, phone number and design details are required.' });
    }
    const phoneDigits = phone.replace(/\D/g, '');
    if (phoneDigits.length < 10 || phoneDigits.length > 15) return json(res, 400, { error: 'Please enter a valid phone number with country code.' });

    const inserted = await getSupabase('inquiries', {
      method: 'POST',
      body: JSON.stringify([{
        clerk_user_id: user?.userId || null,
        customer_name: name,
        customer_email: email,
        customer_phone: phone,
        city: clean(customer.city, 80) || 'Lahore',
        garment: clean(body.garment, 80) || null,
        wash: clean(body.wash, 80) || null,
        theme: clean(body.theme, 100) || null,
        placement: clean(body.placement, 150) || null,
        budget_pkr: Number.isInteger(Number(body.budgetPkr)) ? Number(body.budgetPkr) : null,
        payment_preference: clean(body.paymentPreference, 40) || null,
        design_brief: brief,
        reference_images: []
      }])
    });
    const inquiry = inserted[0];
    const inquiryNumber = `CCI-${new Date().getFullYear()}-${inquiry.id.slice(0, 8).toUpperCase()}`;
    await getSupabase(`inquiries?id=eq.${inquiry.id}`, { method: 'PATCH', body: JSON.stringify({ inquiry_number: inquiryNumber }) });

    const message = [
      'New Canvas & Clothes inquiry',
      `Reference: ${inquiryNumber}`,
      `Customer: ${name}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      `City: ${clean(customer.city, 80) || 'Lahore'}`,
      `Garment: ${clean(body.garment, 80)} / ${clean(body.wash, 80)}`,
      `Theme: ${clean(body.theme, 100)}`,
      `Placement: ${clean(body.placement, 150)}`,
      `Payment preference: ${clean(body.paymentPreference, 40)}`,
      `Details: ${brief}`
    ].join('\n');

    const notifications = [];
    try {
      await sendGmail({ to: process.env.GMAIL_USER, subject: `New website inquiry ${inquiryNumber}`, text: message });
      notifications.push({ inquiry_id: inquiry.id, channel: 'gmail', recipient: process.env.GMAIL_USER, status: 'sent', sent_at: new Date().toISOString() });
    } catch (error) {
      console.error('Owner email notification failed:', error.message);
      notifications.push({ inquiry_id: inquiry.id, channel: 'gmail', recipient: process.env.GMAIL_USER || 'unconfigured', status: 'failed', error_message: error.message.slice(0, 500), attempts: 1 });
    }

    try {
      const wa = await sendWhatsAppTemplate(phoneDigits, process.env.WHATSAPP_TEMPLATE_NAME, [name, inquiryNumber]);
      notifications.push({
        inquiry_id: inquiry.id, channel: 'whatsapp', recipient: phoneDigits,
        status: wa.skipped ? 'skipped' : 'sent',
        provider_message_id: wa.messageId || null,
        sent_at: wa.skipped ? null : new Date().toISOString(),
        error_message: wa.reason || null
      });
    } catch (error) {
      console.error('Customer WhatsApp notification failed:', error.message);
      notifications.push({ inquiry_id: inquiry.id, channel: 'whatsapp', recipient: phoneDigits, status: 'failed', error_message: error.message.slice(0, 500), attempts: 1 });
    }
    if (notifications.length) await getSupabase('notifications', { method: 'POST', body: JSON.stringify(notifications) });

    return json(res, 201, {
      success: true,
      inquiryNumber,
      notifications: notifications.map(n => ({ channel: n.channel, status: n.status }))
    });
  } catch (error) {
    console.error('Contact API failed:', error.message);
    return json(res, error.status || 500, { error: error.status && error.status < 500 ? error.message : 'We could not submit your inquiry right now. Please try again or contact us on WhatsApp.' });
  }
};
