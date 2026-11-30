const {
  applyApiSecurityHeaders,
  handleCors,
  enforceMethod,
  rateLimit,
} = require('./_security');

module.exports = async function handler(req, res) {
  applyApiSecurityHeaders(res);
  if (!handleCors(req, res, ['GET', 'OPTIONS'])) return;
  if (!enforceMethod(req, res, ['GET'])) return;
  if (!rateLimit(req, res, { windowMs: 60000, maxRequests: 60, keyPrefix: 'health' })) return;

  res.statusCode = 200;
  res.end(
    JSON.stringify({
      status: 'online',
      timestamp: new Date().toISOString(),
    })
  );
};
