const reply = (statusCode, message) => ({
  statusCode,
  headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  body: JSON.stringify({ message })
});

exports.handler = async event => {
  if (event.httpMethod !== 'POST') return reply(405, 'Use the contact form to send a message.');
  const fields = new URLSearchParams(event.body || '');
  if (fields.get('website')) return reply(200, 'Message received.');

  const name = (fields.get('name') || '').trim();
  const email = (fields.get('email') || '').trim();
  const subject = (fields.get('subject') || '').trim();
  const message = (fields.get('message') || '').trim();
  if (!name || name.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      email.length > 254 || subject.length > 160 || !message || message.length > 8000) {
    return reply(422, 'Please check your name, email, and message.');
  }

  const botEmail = process.env.ZULIP_BOT_EMAIL;
  const apiKey = process.env.ZULIP_API_KEY;
  if (!botEmail || !apiKey) return reply(503, 'Message service is unavailable. Please email me directly.');

  const content = `**Name:** ${name}\n**Email:** ${email}\n**Subject:** ${subject || 'Portfolio contact'}\n**Message:** ${message}`;
  const auth = Buffer.from(`${botEmail}:${apiKey}`).toString('base64');
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);
  try {
    const response = await fetch('https://codeworld.zulipchat.com/api/v1/messages', {
      method: 'POST',
      headers: { Authorization: `Basic ${auth}`, 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ type: 'stream', to: 'general', topic: 'New Contact Message', content }),
      signal: controller.signal
    });
    const data = await response.json();
    if (response.ok && data.result === 'success') return reply(200, 'Message sent successfully.');
    console.error('Zulip delivery failed with status', response.status);
    return reply(502, 'Could not send your message. Please email me directly.');
  } catch {
    return reply(502, 'Could not send your message. Please email me directly.');
  } finally {
    clearTimeout(timeout);
  }
};
