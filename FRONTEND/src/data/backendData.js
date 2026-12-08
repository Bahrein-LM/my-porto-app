/**
 * Temporary local mirror of data previously served by CodeIgniter 4 BACKEND
 * (ApiController::stats, ::services, ::portfolio) for UI synchronization.
 *
 * Once the standalone REST API is live, set VITE_API_BASE_URL in FRONTEND/.env
 * and consume via src/lib/api/client.js so these become automatic offline fallbacks.
 */

export const platformStats = {
  enterprise_metrics: {
    label: "Enterprise SLA Uptime",
    value: "99.99%",
    sub: "Zero Downtime Edge Architecture",
  },
  influencer_metrics: {
    label: "Total Audience Reach",
    value: "120M+",
    sub: "Optimized for Viral Media & High Concurrency",
  },
  umkm_metrics: {
    label: "Average Conversion Lift",
    value: "+340%",
    sub: "Optimized Sales Funnel & WhatsApp Automation",
  },
  performance_metrics: {
    label: "Core Web Vitals Score",
    value: "100 / 100",
    sub: "Sub-second Load on 4G Mobile",
  },
};

export const serviceOfferings = [
  {
    id: "influencer",
    badge: "FOR CREATORS & TALENTS",
    title: "The Iconic Media Kit & Digital Empire",
    subtitle: "Ubah jutaan followers menjadi aset bisnis bernilai miliaran rupiah.",
    highlights: [
      "Interactive Rate Card & Dynamic Analytics",
      "Direct Sponsor Inquiry & Automated Booking",
      "Exclusive Digital Products / Merch Store",
      "Sub-second Mobile Experience",
    ],
    accent_color: "from-red-500 to-rose-600",
  },
  {
    id: "director",
    badge: "FOR DIRECTORS & C-SUITE",
    title: "Enterprise Authority & Investor Portal",
    subtitle: "Reputasi korporasi tanpa kompromi dengan keamanan bank-grade.",
    highlights: [
      "ISO & SOC2 Ready Security Architecture",
      "Investor Relations & ESG Metrics Showcase",
      "Microservice / High-load Scalability",
      "Dedicated SLA & Confidentiality",
    ],
    accent_color: "from-red-700 to-red-950",
  },
  {
    id: "umkm",
    badge: "FOR GROWING MSMEs / UMKM",
    title: "The High-Conversion Growth Machine",
    subtitle: "Landing page kelas dunia yang mendongkrak omzet dan kepercayaan pembeli.",
    highlights: [
      "Direct-to-WhatsApp Smart Lead Capture",
      "Instant Speed — Calon pembeli tidak kabur",
      "SEO Local Domination & Google Review Sync",
      "Integrated Analytics Dashboard",
    ],
    accent_color: "from-rose-600 to-red-900",
  },
];

export const featuredCaseStudies = [
  {
    title: "Circle AI Ecosystem",
    category: "AI Community & SaaS",
    impact: "50,000+ Active Members",
    stack: ["Svelte 5", "CodeIgniter 4", "Tailwind", "Cloudflare D1"],
    accent: "red",
  },
  {
    title: "Aura Private Wealth",
    category: "Corporate Director Portal",
    impact: "$45M+ AUM Tracked",
    stack: ["Svelte 5", "CodeIgniter 4", "PostgreSQL", "Docker"],
    accent: "crimson",
  },
  {
    title: "Nova Luxury Brand Studio",
    category: "Top Influencer Flagship",
    impact: "3.2M Unique Visitors / mo",
    stack: ["Svelte 5", "CodeIgniter 4", "Edge CDN", "Redis"],
    accent: "rose",
  },
];

export const leadClientTypes = ["influencer", "director", "umkm", "general"];
