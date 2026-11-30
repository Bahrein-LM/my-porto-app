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
  if (!rateLimit(req, res, { windowMs: 60000, maxRequests: 60, keyPrefix: 'services' })) return;

  res.statusCode = 200;
  res.end(
    JSON.stringify({
      success: true,
      data: [
        {
          id: 'influencer',
          badge: 'FOR CREATORS & TALENTS',
          title: 'The Iconic Media Kit & Digital Empire',
          subtitle: 'Ubah jutaan followers menjadi aset bisnis bernilai miliaran rupiah.',
          highlights: [
            'Interactive Rate Card & Dynamic Analytics',
            'Direct Sponsor Inquiry & Automated Booking',
            'Exclusive Digital Products / Merch Store',
            'Sub-second Mobile Experience',
          ],
          accent_color: 'from-red-500 to-rose-600',
        },
        {
          id: 'director',
          badge: 'FOR DIRECTORS & C-SUITE',
          title: 'Enterprise Authority & Investor Portal',
          subtitle: 'Reputasi korporasi tanpa kompromi dengan keamanan bank-grade.',
          highlights: [
            'ISO & SOC2 Ready Security Architecture',
            'Investor Relations & ESG Metrics Showcase',
            'Microservice / High-load Scalability',
            'Dedicated SLA & Confidentiality',
          ],
          accent_color: 'from-red-700 to-red-950',
        },
        {
          id: 'umkm',
          badge: 'FOR GROWING MSMEs / UMKM',
          title: 'The High-Conversion Growth Machine',
          subtitle: 'Landing page kelas dunia yang mendongkrak omzet dan kepercayaan pembeli.',
          highlights: [
            'Direct-to-WhatsApp Smart Lead Capture',
            'Instant Speed — Calon pembeli tidak kabur',
            'SEO Local Domination & Google Review Sync',
            'Integrated Analytics Dashboard',
          ],
          accent_color: 'from-rose-600 to-red-900',
        },
      ],
    })
  );
};
