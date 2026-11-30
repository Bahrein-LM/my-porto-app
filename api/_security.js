const crypto = require('crypto');

const rateBuckets = new Map();
const MAX_BUCKETS = 5000;

function getClientIp(req) {
  const xff = req.headers['x-forwarded-for'];
  if (typeof xff === 'string' && xff.length > 0) {
    return xff.split(',')[0].trim().slice(0, 64);
  }
  const realIp = req.headers['x-real-ip'];
  if (typeof realIp === 'string' && realIp.length > 0) {
    return realIp.trim().slice(0, 64);
  }
  return (req.socket && req.socket.remoteAddress) || 'unknown';
}

function getAllowedOrigins() {
  const origins = new Set();

  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    origins.add(`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`);
  }
  if (process.env.VERCEL_URL) {
    origins.add(`https://${process.env.VERCEL_URL}`);
  }
  if (process.env.VERCEL_BRANCH_URL) {
    origins.add(`https://${process.env.VERCEL_BRANCH_URL}`);
  }
  if (process.env.ALLOWED_ORIGINS) {
    for (const item of process.env.ALLOWED_ORIGINS.split(',')) {
      const trimmed = item.trim().replace(/\/+$/, '');
      if (trimmed.startsWith('https://') || trimmed.startsWith('http://localhost')) {
        origins.add(trimmed);
      }
    }
  }
  if (process.env.NODE_ENV !== 'production' && !process.env.VERCEL) {
    origins.add('http://localhost:5173');
    origins.add('http://127.0.0.1:5173');
    origins.add('http://localhost:3000');
  }

  return origins;
}

function applyApiSecurityHeaders(res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
  res.setHeader('Pragma', 'no-cache');
}

/**
 * Enforces strict origin allowlisting (never Access-Control-Allow-Origin: *).
 * Returns false if preflight handled or unauthorized origin blocked.
 */
function handleCors(req, res, allowedMethods = ['GET', 'OPTIONS']) {
  const origin = req.headers.origin;
  if (origin) {
    const allowed = getAllowedOrigins();
    const isSameHost =
      req.headers.host &&
      (origin === `https://${req.headers.host}` || origin === `http://${req.headers.host}`);

    if (!allowed.has(origin) && !isSameHost) {
      if (req.method === 'OPTIONS' || req.method === 'POST') {
        res.statusCode = 403;
        res.end(JSON.stringify({ success: false, error: 'Origin not allowed.' }));
        return false;
      }
    } else {
      res.setHeader('Access-Control-Allow-Origin', origin);
      res.setHeader('Vary', 'Origin');
      res.setHeader('Access-Control-Allow-Methods', allowedMethods.join(', '));
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
      res.setHeader('Access-Control-Max-Age', '7200');
    }
  }

  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return false;
  }

  return true;
}

function enforceMethod(req, res, allowedMethods) {
  if (!allowedMethods.includes(req.method)) {
    res.setHeader('Allow', allowedMethods.join(', '));
    res.statusCode = 405;
    res.end(JSON.stringify({ success: false, error: 'Method not allowed.' }));
    return false;
  }
  return true;
}

/**
 * Sliding-window per-IP rate limiter protecting against brute-force / spam floods.
 */
function rateLimit(req, res, { windowMs = 60000, maxRequests = 30, keyPrefix = 'api' } = {}) {
  const now = Date.now();
  const ip = getClientIp(req);
  const key = `${keyPrefix}:${ip}`;

  if (rateBuckets.size > MAX_BUCKETS) {
    for (const [k, entry] of rateBuckets.entries()) {
      if (entry.resetAt <= now) rateBuckets.delete(k);
    }
  }

  let bucket = rateBuckets.get(key);
  if (!bucket || bucket.resetAt <= now) {
    bucket = { count: 0, resetAt: now + windowMs };
    rateBuckets.set(key, bucket);
  }

  bucket.count += 1;
  const remaining = Math.max(0, maxRequests - bucket.count);
  res.setHeader('X-RateLimit-Limit', String(maxRequests));
  res.setHeader('X-RateLimit-Remaining', String(remaining));

  if (bucket.count > maxRequests) {
    const retrySec = Math.max(1, Math.ceil((bucket.resetAt - now) / 1000));
    res.setHeader('Retry-After', String(retrySec));
    res.statusCode = 429;
    res.end(JSON.stringify({ success: false, error: 'Terlalu banyak permintaan. Coba lagi beberapa saat.' }));
    return false;
  }

  return true;
}

function hasDangerousKeys(obj) {
  if (!obj || typeof obj !== 'object') return false;
  return (
    Object.prototype.hasOwnProperty.call(obj, '__proto__') ||
    Object.prototype.hasOwnProperty.call(obj, 'constructor') ||
    Object.prototype.hasOwnProperty.call(obj, 'prototype')
  );
}

async function parseJsonBody(req, maxBytes = 16384) {
  if (req.body && typeof req.body === 'object' && !Buffer.isBuffer(req.body)) {
    const size = Buffer.byteLength(JSON.stringify(req.body), 'utf8');
    if (size > maxBytes) {
      throw Object.assign(new Error('Payload too large'), { statusCode: 413 });
    }
    if (hasDangerousKeys(req.body)) {
      throw Object.assign(new Error('Invalid payload keys'), { statusCode: 400 });
    }
    return req.body;
  }

  if (typeof req.body === 'string') {
    if (Buffer.byteLength(req.body, 'utf8') > maxBytes) {
      throw Object.assign(new Error('Payload too large'), { statusCode: 413 });
    }
    const parsed = JSON.parse(req.body);
    if (hasDangerousKeys(parsed)) {
      throw Object.assign(new Error('Invalid payload keys'), { statusCode: 400 });
    }
    return parsed;
  }

  const chunks = [];
  let total = 0;
  for await (const chunk of req) {
    total += chunk.length;
    if (total > maxBytes) {
      throw Object.assign(new Error('Payload too large'), { statusCode: 413 });
    }
    chunks.push(chunk);
  }

  const raw = Buffer.concat(chunks).toString('utf8').trim();
  if (!raw) return null;
  const parsed = JSON.parse(raw);
  if (hasDangerousKeys(parsed)) {
    throw Object.assign(new Error('Invalid payload keys'), { statusCode: 400 });
  }
  return parsed;
}

function sanitizeText(value, maxLen = 255) {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, maxLen);
}

/**
 * Timing-safe Bearer token verification protecting private endpoints (fail-closed).
 */
function requireAdminAuth(req, res) {
  const expected = process.env.ADMIN_API_TOKEN;
  if (!expected || expected.length < 16) {
    res.statusCode = 503;
    res.end(JSON.stringify({ success: false, error: 'Admin access is not configured.' }));
    return false;
  }

  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) {
    res.statusCode = 401;
    res.setHeader('WWW-Authenticate', 'Bearer');
    res.end(JSON.stringify({ success: false, error: 'Unauthorized.' }));
    return false;
  }

  const provided = authHeader.slice(7).trim();
  const providedDigest = crypto.createHash('sha256').update(provided).digest();
  const expectedDigest = crypto.createHash('sha256').update(expected).digest();

  if (!crypto.timingSafeEqual(providedDigest, expectedDigest)) {
    res.statusCode = 403;
    res.end(JSON.stringify({ success: false, error: 'Forbidden.' }));
    return false;
  }

  return true;
}

module.exports = {
  applyApiSecurityHeaders,
  handleCors,
  enforceMethod,
  rateLimit,
  parseJsonBody,
  sanitizeText,
  requireAdminAuth,
  rateBuckets,
};
