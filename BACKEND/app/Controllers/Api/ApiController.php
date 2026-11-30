<?php

namespace App\Controllers\Api;

use App\Controllers\BaseController;
use CodeIgniter\HTTP\ResponseInterface;

class ApiController extends BaseController
{
    protected $db;

    public function __construct()
    {
        $this->ensureDatabase();
    }

    /**
     * Pastikan tabel leads ada di SQLite
     */
    private function ensureDatabase()
    {
        try {
            $dbPath = WRITEPATH . 'database.sqlite';
            $pdo = new \PDO("sqlite:" . $dbPath);
            $pdo->setAttribute(\PDO::ATTR_ERRMODE, \PDO::ERRMODE_EXCEPTION);
            
            $query = "CREATE TABLE IF NOT EXISTS leads (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT NOT NULL,
                company_or_brand TEXT,
                client_type TEXT NOT NULL,
                budget_range TEXT,
                message TEXT NOT NULL,
                status TEXT DEFAULT 'NEW',
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )";
            $pdo->exec($query);
        } catch (\Exception $e) {
            log_message('error', 'Database init error: ' . $e->getMessage());
        }
    }

    private function getPdo(): \PDO
    {
        $dbPath = WRITEPATH . 'database.sqlite';
        $pdo = new \PDO("sqlite:" . $dbPath);
        $pdo->setAttribute(\PDO::ATTR_ERRMODE, \PDO::ERRMODE_EXCEPTION);
        return $pdo;
    }

    /**
     * GET /api/health
     * Minimized health payload (no framework, PHP version, or environment leakage)
     */
    public function health(): ResponseInterface
    {
        return $this->response->setJSON([
            'status'    => 'online',
            'timestamp' => gmdate('c'),
        ]);
    }

    private function sanitizeInput(string $value, int $maxLength = 255): string
    {
        $clean = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/', '', $value) ?? '';
        $clean = str_replace(['<', '>'], '', $clean);
        return mb_substr(trim($clean), 0, $maxLength);
    }

    /**
     * GET /api/stats
     * Statistik bernilai tinggi untuk meyakinkan Direktur, Influencer, dan UMKM
     */
    public function stats(): ResponseInterface
    {
        return $this->response->setJSON([
            'success' => true,
            'data' => [
                'enterprise_metrics' => [
                    'label' => 'Enterprise SLA Uptime',
                    'value' => '99.99%',
                    'sub'   => 'Zero Downtime Edge Architecture'
                ],
                'influencer_metrics' => [
                    'label' => 'Total Audience Reach',
                    'value' => '120M+',
                    'sub'   => 'Optimized for Viral Media & High Concurrency'
                ],
                'umkm_metrics' => [
                    'label' => 'Average Conversion Lift',
                    'value' => '+340%',
                    'sub'   => 'Optimized Sales Funnel & WhatsApp Automation'
                ],
                'performance_metrics' => [
                    'label' => 'Core Web Vitals Score',
                    'value' => '100 / 100',
                    'sub'   => 'Sub-second Load on 4G Mobile'
                ]
            ]
        ]);
    }

    /**
     * GET /api/services
     * Penawaran khusus untuk masing-masing persona (Influencer, Direktur, UMKM)
     */
    public function services(): ResponseInterface
    {
        return $this->response->setJSON([
            'success' => true,
            'data' => [
                [
                    'id'          => 'influencer',
                    'badge'       => 'FOR CREATORS & TALENTS',
                    'title'       => 'The Iconic Media Kit & Digital Empire',
                    'subtitle'    => 'Ubah jutaan followers menjadi aset bisnis bernilai miliaran rupiah.',
                    'highlights'  => [
                        'Interactive Rate Card & Dynamic Analytics',
                        'Direct Sponsor Inquiry & Automated Booking',
                        'Exclusive Digital Products / Merch Store',
                        'Sub-second Mobile Experience'
                    ],
                    'accent_color'=> 'from-purple-500 to-pink-500'
                ],
                [
                    'id'          => 'director',
                    'badge'       => 'FOR DIRECTORS & C-SUITE',
                    'title'       => 'Enterprise Authority & Investor Portal',
                    'subtitle'    => 'Reputasi korporasi tanpa kompromi dengan keamanan bank-grade.',
                    'highlights'  => [
                        'ISO & SOC2 Ready Security Architecture',
                        'Investor Relations & ESG Metrics Showcase',
                        'Microservice / High-load Scalability',
                        'Dedicated SLA & Confidentiality'
                    ],
                    'accent_color'=> 'from-blue-600 to-indigo-600'
                ],
                [
                    'id'          => 'umkm',
                    'badge'       => 'FOR GROWING MSMEs / UMKM',
                    'title'       => 'The High-Conversion Growth Machine',
                    'subtitle'    => 'Landing page kelas dunia yang mendongkrak omzet dan kepercayaan pembeli.',
                    'highlights'  => [
                        'Direct-to-WhatsApp Smart Lead Capture',
                        'Instant Speed — Calon pembeli tidak kabur',
                        'SEO Local Domination & Google Review Sync',
                        'Integrated Analytics Dashboard'
                    ],
                    'accent_color'=> 'from-emerald-500 to-teal-500'
                ]
            ]
        ]);
    }

    /**
     * GET /api/portfolio
     */
    public function portfolio(): ResponseInterface
    {
        return $this->response->setJSON([
            'success' => true,
            'data' => [
                [
                    'title'       => 'Circle AI Ecosystem',
                    'category'    => 'AI Community & SaaS',
                    'impact'      => '50,000+ Active Members',
                    'stack'       => ['Svelte 5', 'CodeIgniter 4', 'Tailwind', 'Cloudflare D1'],
                    'accent'      => 'emerald'
                ],
                [
                    'title'       => 'Aura Private Wealth',
                    'category'    => 'Corporate Director Portal',
                    'impact'      => '$45M+ AUM Tracked',
                    'stack'       => ['Svelte 5', 'CodeIgniter 4', 'PostgreSQL', 'Docker'],
                    'accent'      => 'blue'
                ],
                [
                    'title'       => 'Nova Luxury Brand Studio',
                    'category'    => 'Top Influencer Flagship',
                    'impact'      => '3.2M Unique Visitors / mo',
                    'stack'       => ['Svelte 5', 'CodeIgniter 4', 'Edge CDN', 'Redis'],
                    'accent'      => 'purple'
                ]
            ]
        ]);
    }

    /**
     * POST /api/leads
     * Validasi dan simpan inquiry calon klien
     */
    public function createLead(): ResponseInterface
    {
        $input = $this->request->getJSON(true);
        if (!$input) {
            $input = $this->request->getPost();
        }

        if (empty($input) || !is_array($input)) {
            return $this->response->setStatusCode(400)->setJSON([
                'success' => false,
                'error'   => 'Data request kosong atau format JSON tidak valid.'
            ]);
        }

        // Honeypot trap for automated spam bots
        if (!empty($input['website']) || !empty($input['_hp'])) {
            return $this->response->setStatusCode(201)->setJSON([
                'success' => true,
                'message' => 'Terima kasih atas minat Anda!'
            ]);
        }

        // Validasi & sanitasi input ketat (Anti-XSS / Buffer Bloat)
        $allowedTypes = ['influencer', 'director', 'umkm', 'general'];
        $rawType      = strtolower($this->sanitizeInput((string) ($input['client_type'] ?? 'general'), 32));
        $clientType   = in_array($rawType, $allowedTypes, true) ? $rawType : 'general';

        $name        = $this->sanitizeInput((string) ($input['name'] ?? ''), 80);
        $email       = strtolower($this->sanitizeInput((string) ($input['email'] ?? ''), 120));
        $company     = $this->sanitizeInput((string) ($input['company_or_brand'] ?? ''), 100);
        $budgetRange = $this->sanitizeInput((string) ($input['budget_range'] ?? ''), 60);
        $message     = $this->sanitizeInput((string) ($input['message'] ?? ''), 2000);

        $errors = [];
        if (mb_strlen($name) < 2) {
            $errors[] = 'Nama wajib diisi minimal 2 karakter.';
        }
        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            $errors[] = 'Alamat email tidak valid.';
        }
        if (mb_strlen($message) < 5) {
            $errors[] = 'Pesan atau kebutuhan proyek wajib diisi minimal 5 karakter.';
        }

        if (!empty($errors)) {
            return $this->response->setStatusCode(422)->setJSON([
                'success' => false,
                'errors'  => $errors
            ]);
        }

        try {
            $pdo = $this->getPdo();
            $stmt = $pdo->prepare("INSERT INTO leads (name, email, company_or_brand, client_type, budget_range, message) VALUES (?, ?, ?, ?, ?, ?)");
            $stmt->execute([$name, $email, $company, $clientType, $budgetRange, $message]);
            $leadId = $pdo->lastInsertId();

            return $this->response->setStatusCode(201)->setJSON([
                'success' => true,
                'message' => 'Terima kasih atas minat Anda! Tim konsultan senior kami akan menghubungi Anda dalam 1x24 jam.',
                'data'    => [
                    'lead_id'     => $leadId,
                    'client_type' => $clientType,
                    'received_at' => gmdate('c')
                ]
            ]);
        } catch (\Exception $e) {
            log_message('error', 'Lead creation failed: ' . $e->getMessage());
            return $this->response->setStatusCode(500)->setJSON([
                'success' => false,
                'error'   => 'Terjadi kendala internal pada server.'
            ]);
        }
    }

    /**
     * GET /api/leads
     * Dilindungi autentikasi Bearer Token (timing-safe, fail-closed)
     */
    public function getLeads(): ResponseInterface
    {
        $expectedToken = (string) env('ADMIN_API_TOKEN', '');
        if (strlen($expectedToken) < 16) {
            return $this->response->setStatusCode(503)->setJSON([
                'success' => false,
                'error'   => 'Admin access is not configured.'
            ]);
        }

        $authHeader = $this->request->getHeaderLine('Authorization');
        if (!str_starts_with($authHeader, 'Bearer ')) {
            return $this->response->setStatusCode(401)->setJSON([
                'success' => false,
                'error'   => 'Unauthorized.'
            ]);
        }

        $providedToken = trim(substr($authHeader, 7));
        if (!hash_equals(hash('sha256', $expectedToken), hash('sha256', $providedToken))) {
            return $this->response->setStatusCode(403)->setJSON([
                'success' => false,
                'error'   => 'Forbidden.'
            ]);
        }

        try {
            $pdo = $this->getPdo();
            $stmt = $pdo->query("SELECT id, name, email, company_or_brand, client_type, budget_range, message, status, created_at FROM leads ORDER BY id DESC LIMIT 50");
            $leads = $stmt->fetchAll(\PDO::FETCH_ASSOC);

            return $this->response->setJSON([
                'success' => true,
                'count'   => count($leads),
                'data'    => $leads
            ]);
        } catch (\Exception $e) {
            log_message('error', 'Failed loading leads: ' . $e->getMessage());
            return $this->response->setStatusCode(500)->setJSON([
                'success' => false,
                'error'   => 'Terjadi kendala internal pada server.'
            ]);
        }
    }
}
