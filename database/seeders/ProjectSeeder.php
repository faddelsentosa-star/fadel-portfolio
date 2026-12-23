<?php

namespace Database\Seeders;

use App\Models\Project;
use Illuminate\Database\Seeder;

class ProjectSeeder extends Seeder
{
    public function run(): void
    {
        $projects = [
            [
                'title' => 'DT Furniture Web & WMS',
                'slug' => 'dt-furniture-web-wms',
                'category' => 'Web Full-Stack',
                'summary' => 'Sistem manajemen gudang (WMS), inventori stok, pencatatan order, dan company profile terintegrasi untuk operasional DT Furniture.',
                'description' => 'Merancang dan mengembangkan sistem inventori serta company profile terpadu untuk DT Furniture guna menggantikan pencatatan manual menjadi alur kerja digital yang cepat, akurat, dan mudah dipantau. Dilengkapi otomasi cetak faktur & laporan PDF, pencatatan status pengiriman/packing, serta integrasi lapangan menggunakan AppSheet dan Google Apps Script.',
                'tech_stack' => ['Laravel', 'PHP', 'MySQL', 'Apps Script', 'AppSheet'],
                'highlights' => [
                    'Manajemen inventori bahan baku, barang jadi, dan status pengiriman real-time',
                    'Otomasi sinkronisasi spreadsheet & form mobile lapangan via AppSheet + Google Apps Script',
                    'Generate invoice, surat jalan, dan laporan stok bulanan terstruktur (PDF)',
                    'Dashboard operasional responsif untuk mempermudah koordinasi tim packing & admin',
                ],
                'role' => 'Inisiator Sistem Admin/IT & Full-Stack Developer',
                'year' => '2025 - 2026',
                'repo_url' => 'https://github.com/faddelsentosa-star',
                'demo_url' => null,
                'accent_color' => 'cyan',
                'is_featured' => true,
                'sort_order' => 1,
            ],
            [
                'title' => 'Crème & Co. Patisserie',
                'slug' => 'creme-and-co-patisserie',
                'category' => 'Web Full-Stack',
                'summary' => 'Aplikasi web patisserie modern berbasis Laravel 12 lengkap dengan manajemen katalog CRUD, REST API bersih, dan UI responsif.',
                'description' => 'Platform katalog dan pemesanan patisserie artisan yang dibangun dengan arsitektur Laravel 12 modern. Menghadirkan pengalaman visual editorial yang hangat dan tajam, endpoint RESTful API terstandarisasi untuk integrasi menu & kategori, validasi form ketat, serta panel manajemen produk CRUD yang efisien.',
                'tech_stack' => ['Laravel 12', 'PHP', 'MySQL', 'REST API', 'Modern UI'],
                'highlights' => [
                    'Arsitektur REST API JSON bersih dengan pagination dan validasi request terstruktur',
                    'Modul CRUD katalog produk, kategori, harga, dan ketersediaan stok harian',
                    'Antarmuka storefront modern yang mobile-first dengan navigasi cepat',
                    'Optimasi query database relasional agar respons API tetap ringan',
                ],
                'role' => 'Full-Stack Web Developer',
                'year' => '2026',
                'repo_url' => 'https://github.com/faddelsentosa-star',
                'demo_url' => null,
                'accent_color' => 'violet',
                'is_featured' => true,
                'sort_order' => 2,
            ],
            [
                'title' => 'Sentosa Lobster Management System',
                'slug' => 'sentosa-lobster-management-system',
                'category' => 'Web Full-Stack',
                'summary' => 'Sistem manajemen budidaya lobster air tawar dengan modul keuangan, pencatatan siklus panen, dan grafik insight performa.',
                'description' => 'Aplikasi web khusus operasional usaha budidaya lobster air tawar yang membantu memantau kesehatan kolam, pakan, stok indukan & benih, siklus panen, hingga pencatatan arus kas masuk/keluar. Menyajikan ringkasan grafik finansial agar pemilik usaha dapat mengambil keputusan berbasis data.',
                'tech_stack' => ['PHP', 'MySQL', 'Chart.js', 'Tailwind CSS', 'Financial Tracker'],
                'highlights' => [
                    'Pencatatan transaksi pemasukan, pengeluaran operasional, dan margin panen',
                    'Visualisasi grafik performa usaha & cash flow bulanan yang mudah dibaca',
                    'Tracking siklus budidaya per kolam termasuk jadwal pemberian pakan & panen',
                    'Skema database MySQL ternormalisasi dengan perhitungan nominal presisi',
                ],
                'role' => 'System Designer & Backend Developer',
                'year' => '2025',
                'repo_url' => 'https://github.com/faddelsentosa-star',
                'demo_url' => null,
                'accent_color' => 'emerald',
                'is_featured' => true,
                'sort_order' => 3,
            ],
            [
                'title' => 'Futuristic IoT Sofa 3D Showcase',
                'slug' => 'futuristic-iot-sofa-3d-showcase',
                'category' => '3D & Visual',
                'summary' => 'Pemodelan 3D sofa pintar futuristik berbasis konsep IoT dengan material PBR, pencahayaan studio, dan animasi kamera di Blender 3D.',
                'description' => 'Eksplorasi visualisasi produk furnitur generasi berikutnya menggunakan Blender 3D. Menggabungkan estetika desain furnitur modern dengan panel kontrol pintar IoT terintegrasi, material kain & logam bertekstur PBR realistis, render Cycles beresolusi tinggi, serta keyframed camera showcase untuk katalog digital.',
                'tech_stack' => ['Blender 3D', 'Cycles Render', 'PBR Materials', '3D Animation'],
                'highlights' => [
                    'Topologi mesh bersih untuk kebutuhan render katalog maupun optimasi web 3D',
                    'Material kain fabric, kulit sintetis, dan aksen LED ambient berbasis PBR',
                    'Pencahayaan studio tiga titik sinematik dan animasi kamera turntable',
                    'Konsep desain furnitur pintar yang terhubung dengan pengalaman digital',
                ],
                'role' => '3D Modeler & Visual Artist',
                'year' => '2025',
                'repo_url' => 'https://github.com/faddelsentosa-star',
                'demo_url' => null,
                'accent_color' => 'violet',
                'is_featured' => true,
                'sort_order' => 4,
            ],
            [
                'title' => 'Self-Hosted Private Cloud Homelab',
                'slug' => 'self-hosted-private-cloud-homelab',
                'category' => 'System/Automation',
                'summary' => 'Infrastruktur cloud pribadi mandiri menggunakan TrueNAS SCALE, mesh VPN Tailscale, dan antarmuka FileBrowser yang aman.',
                'description' => 'Membangun server penyimpanan private cloud mandiri di lingkungan homelab untuk mengelola backup data proyek, aset 3D Blender, dan berbagi file lintas perangkat secara aman tanpa bergantung penuh pada cloud publik. Akses jarak jauh dienkripsi melalui jaringan mesh VPN Tailscale.',
                'tech_stack' => ['TrueNAS SCALE', 'Tailscale', 'FileBrowser', 'Linux', 'Docker'],
                'highlights' => [
                    'Akses remote terenkripsi peer-to-peer tanpa port forwarding publik berisiko',
                    'Manajemen storage terstruktur untuk backup aset kerja, kode, dan render 3D',
                    'Portal manajemen file berbasis web responsif menggunakan FileBrowser',
                    'Orkestrasi layanan ringan di atas environment container Ubuntu/TrueNAS',
                ],
                'role' => 'Homelab & Systems Builder',
                'year' => '2025 - 2026',
                'repo_url' => 'https://github.com/faddelsentosa-star',
                'demo_url' => null,
                'accent_color' => 'cyan',
                'is_featured' => true,
                'sort_order' => 5,
            ],
            [
                'title' => 'Multi-Agent AI & Automation Workflow',
                'slug' => 'multi-agent-ai-automation-workflow',
                'category' => 'System/Automation',
                'summary' => 'Orkestrasi workflow otomasi multi-agent menggunakan n8n, protokol MCP, dan routing model melalui OpenRouter.',
                'description' => 'Merancang pipeline otomasi kerja cerdas yang menghubungkan webhook, pemrosesan dokumen, notifikasi otomatis, dan orkestrasi beberapa agen AI melalui n8n serta Model Context Protocol (MCP). Menggunakan OpenRouter untuk fleksibilitas pemilihan model sesuai kebutuhan biaya dan latensi.',
                'tech_stack' => ['n8n', 'MCP', 'OpenRouter', 'REST Webhook', 'JSON'],
                'highlights' => [
                    'Pipeline otomasi node-based untuk tugas repetitif dan pengolahan ringkasan data',
                    'Integrasi multi-model LLM melalui OpenRouter dengan fallback terstruktur',
                    'Eksplorasi tool-calling terstandarisasi menggunakan ekosistem MCP',
                    'Logging payload dan error handling untuk menjaga reliabilitas workflow',
                ],
                'role' => 'Automation & AI Workflow Builder',
                'year' => '2026',
                'repo_url' => 'https://github.com/faddelsentosa-star',
                'demo_url' => null,
                'accent_color' => 'emerald',
                'is_featured' => true,
                'sort_order' => 6,
            ],
        ];

        foreach ($projects as $project) {
            Project::updateOrCreate(
                ['slug' => $project['slug']],
                $project
            );
        }
    }
}
