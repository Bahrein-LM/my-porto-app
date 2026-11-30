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
  if (!rateLimit(req, res, { windowMs: 60000, maxRequests: 60, keyPrefix: 'portfolio' })) return;

  res.statusCode = 200;
  res.end(
    JSON.stringify({
      success: true,
      data: [
        {
          title: 'Circle AI Ecosystem',
          category: 'AI Community & SaaS',
          impact: '50,000+ Active Members',
          stack: ['Svelte 5', 'CodeIgniter 4', 'Tailwind', 'Cloudflare D1'],
          accent: 'red',
        },
        {
          title: 'Aura Private Wealth',
          category: 'Corporate Director Portal',
          impact: '$45M+ AUM Tracked',
          stack: ['Svelte 5', 'CodeIgniter 4', 'PostgreSQL', 'Docker'],
          accent: 'crimson',
        },
        {
          title: 'Nova Luxury Brand Studio',
          category: 'Top Influencer Flagship',
          impact: '3.2M Unique Visitors / mo',
          stack: ['Svelte 5', 'CodeIgniter 4', 'Edge CDN', 'Redis'],
          accent: 'rose',
        },
      ],
    })
  );
};
