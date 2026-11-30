const crypto = require('crypto');
const {
  applyApiSecurityHeaders,
  handleCors,
  enforceMethod,
  rateLimit,
  parseJsonBody,
  sanitizeText,
  requireAdminAuth,
} = require('./_security');

const ALLOWED_CLIENT_TYPES = new Set(['influencer', 'director', 'umkm', 'general']);
const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

// Ephemeral warm-instance buffer for quick inspection when webhook isn't configured
const recentLeadsBuffer = [];

async function forwardLeadWebhook(lead) {
  const webhookUrl = process.env.LEADS_WEBHOOK_URL;
  if (!webhookUrl) return;

  let parsed;
  try {
    parsed = new URL(webhookUrl);
  } catch {
    return;
  }

  // Strictly enforce HTTPS-only external webhook destination (SSRF prevention)
  if (parsed.protocol !== 'https:') return;

  try {
    await fetch(parsed.toString(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        event: 'new_lead',
        lead,
      }),
      signal: AbortSignal.timeout(4000),
    });
  } catch {
    // Do not leak webhook errors or internal URLs to client
  }
}

module.exports = async function handler(req, res) {
  applyApiSecurityHeaders(res);
  if (!handleCors(req, res, ['GET', 'POST', 'OPTIONS'])) return;
  if (!enforceMethod(req, res, ['GET', 'POST'])) return;

  if (req.method === 'GET') {
    if (!rateLimit(req, res, { windowMs: 60000, maxRequests: 20, keyPrefix: 'leads_get' })) return;
    if (!requireAdminAuth(req, res)) return;

    res.statusCode = 200;
    res.end(
      JSON.stringify({
        success: true,
        count: recentLeadsBuffer.length,
        data: recentLeadsBuffer.slice(-50).reverse(),
      })
    );
    return;
  }

  // POST /api/leads — strict anti-spam, rate-limit, and input validation
  if (!rateLimit(req, res, { windowMs: 60000, maxRequests: 5, keyPrefix: 'leads_post' })) return;

  const contentType = req.headers['content-type'] || '';
  if (!contentType.toLowerCase().includes('application/json')) {
    res.statusCode = 415;
    res.end(JSON.stringify({ success: false, error: 'Content-Type harus application/json.' }));
    return;
  }

  let input;
  try {
    input = await parseJsonBody(req, 16384);
  } catch (err) {
    res.statusCode = err.statusCode || 400;
    res.end(
      JSON.stringify({
        success: false,
        error: err.statusCode === 413 ? 'Ukuran payload terlalu besar.' : 'Format JSON tidak valid.',
      })
    );
    return;
  }

  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    res.statusCode = 400;
    res.end(JSON.stringify({ success: false, error: 'Data request kosong atau tidak valid.' }));
    return;
  }

  // Honeypot trap: bots filling hidden fields get silent 200 drop without forwarding
  if (input.website || input._hp) {
    res.statusCode = 201;
    res.end(
      JSON.stringify({
        success: true,
        message: 'Terima kasih atas minat Anda!',
      })
    );
    return;
  }

  const name = sanitizeText(input.name, 80);
  const email = sanitizeText(input.email, 120).toLowerCase();
  const company = sanitizeText(input.company_or_brand, 100);
  const rawType = sanitizeText(input.client_type || 'general', 32).toLowerCase();
  const clientType = ALLOWED_CLIENT_TYPES.has(rawType) ? rawType : 'general';
  const budgetRange = sanitizeText(input.budget_range, 60);
  const message = sanitizeText(input.message, 2000);

  const errors = [];
  if (name.length < 2) {
    errors.push('Nama wajib diisi minimal 2 karakter.');
  }
  if (!EMAIL_REGEX.test(email)) {
    errors.push('Alamat email tidak valid.');
  }
  if (message.length < 5) {
    errors.push('Pesan atau kebutuhan proyek wajib diisi minimal 5 karakter.');
  }

  if (errors.length > 0) {
    res.statusCode = 422;
    res.end(JSON.stringify({ success: false, errors }));
    return;
  }

  const lead = {
    lead_id: crypto.randomUUID(),
    name,
    email,
    company_or_brand: company,
    client_type: clientType,
    budget_range: budgetRange,
    message,
    received_at: new Date().toISOString(),
  };

  if (recentLeadsBuffer.length >= 100) {
    recentLeadsBuffer.shift();
  }
  recentLeadsBuffer.push(lead);

  await forwardLeadWebhook(lead);

  res.statusCode = 201;
  res.end(
    JSON.stringify({
      success: true,
      message: 'Terima kasih atas minat Anda! Tim konsultan senior kami akan menghubungi Anda dalam 1x24 jam.',
      data: {
        lead_id: lead.lead_id,
        client_type: lead.client_type,
        received_at: lead.received_at,
      },
    })
  );
};
