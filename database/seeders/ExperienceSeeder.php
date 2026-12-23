<?php

namespace Database\Seeders;

use App\Models\Experience;
use Illuminate\Database\Seeder;

class ExperienceSeeder extends Seeder
{
    public function run(): void
    {
        $experiences = [
            [
                'title' => 'Packing Team & Inisiator Sistem Admin/IT',
                'organization' => 'DT Furniture',
                'location' => 'Bogor, Jawa Barat',
                'category' => 'Kerja',
                'period' => '2024 — Sekarang',
                'description' => 'Terlibat langsung dalam operasional pengemasan produk furnitur sekaligus mengambil inisiatif mendigitalisasi pencatatan inventori, pesanan, dan laporan administrasi melalui pengembangan sistem Web WMS berbasis Laravel, MySQL, Google Apps Script, dan AppSheet.',
                'highlights' => [
                    'Memetakan bottleneck pencatatan manual langsung dari lantai operasional packing',
                    'Menginisiasi sistem inventori dan pelacakan order terpusat berbasis web & mobile',
                    'Menghemat waktu rekap laporan dan koordinasi tim dengan otomasi Apps Script',
                ],
                'tags' => ['Laravel', 'MySQL', 'Apps Script', 'AppSheet', 'Operasional'],
                'accent_color' => 'cyan',
                'is_featured' => true,
                'sort_order' => 1,
            ],
            [
                'title' => 'Sales Marketing & Sales Executive',
                'organization' => 'MyRepublic',
                'location' => 'Jabodetabek',
                'category' => 'Kerja',
                'period' => '2023 — 2024',
                'description' => 'Menjalankan aktivitas pemasaran langsung, edukasi solusi layanan internet fiber optik kepada calon pelanggan residensial, negosiasi penawaran, follow-up prospek, hingga pencapaian target akuisisi bulanan secara konsisten.',
                'highlights' => [
                    'Melatih kemampuan komunikasi persuasif dan memahami kebutuhan nyata pelanggan',
                    'Mengelola pipeline prospek lapangan dan jadwal follow-up secara disiplin',
                    'Terbiasa bekerja dengan target terukur dan dinamika tim pemasaran cepat',
                ],
                'tags' => ['Sales Executive', 'Komunikasi', 'Negosiasi', 'Target Oriented'],
                'accent_color' => 'violet',
                'is_featured' => true,
                'sort_order' => 2,
            ],
            [
                'title' => 'Pengajar Bahasa Arab (PPL/Guru)',
                'organization' => 'MTs Madaniyah Pasir Putih & SDIT Said Yusuf',
                'location' => 'Bogor & Depok',
                'category' => 'Kerja',
                'period' => '2022 — 2023',
                'description' => 'Mengajar mata pelajaran Bahasa Arab untuk jenjang dasar dan menengah melalui metode pembelajaran interaktif, penyusunan materi terstruktur, evaluasi pemahaman siswa, serta penguatan kemampuan public speaking.',
                'highlights' => [
                    'Menyampaikan materi tata bahasa dan kosakata kompleks menjadi mudah dipahami',
                    'Merancang lembar latihan, evaluasi belajar, dan pendekatan komunikatif di kelas',
                    'Fondasi kuat di balik penguasaan Bahasa Arab aktif (80%)',
                ],
                'tags' => ['Bahasa Arab', 'Public Speaking', 'Pedagogi', 'Kurikulum'],
                'accent_color' => 'emerald',
                'is_featured' => true,
                'sort_order' => 3,
            ],
            [
                'title' => 'Operasional Retail Mandiri & Mitra Driver Online',
                'organization' => 'Wirausaha & Mitra Mandiri',
                'location' => 'Parung, Bogor',
                'category' => 'Kerja',
                'period' => '2021 — Sekarang',
                'description' => 'Menjalankan pengelolaan operasional retail mandiri—mulai dari kontrol stok, pelayanan pelanggan, hingga pencatatan keuangan harian—sambil tetap produktif dan adaptif sebagai mitra driver online untuk menjaga kemandirian finansial serta manajemen waktu.',
                'highlights' => [
                    'Mengasah ketangguhan lapangan, etos kerja tinggi, dan manajemen waktu ketat',
                    'Memahami realitas arus kas UMKM yang mendorong minat membangun aplikasi bisnis',
                    'Terbiasa mengambil keputusan cepat dalam situasi operasional harian',
                ],
                'tags' => ['Entrepreneurship', 'Manajemen Stok', 'Keuangan', 'Adaptabilitas'],
                'accent_color' => 'amber',
                'is_featured' => true,
                'sort_order' => 4,
            ],
            [
                'title' => 'S1 Sistem Informasi',
                'organization' => 'Universitas Pamulang (UNPAM)',
                'location' => 'Tangerang Selatan, Banten',
                'category' => 'Pendidikan',
                'period' => '2023 — Sekarang',
                'description' => 'Menempuh pendidikan sarjana dengan fokus pada rekayasa perangkat lunak, pemrograman web full-stack, analisis & perancangan sistem informasi, basis data relasional, serta eksplorasi pengolahan data dan otomasi teknologi.',
                'highlights' => [
                    'Berhasil bertransformasi dari latar belakang IPS ke bidang teknologi & software engineering',
                    'Aktif menerjemahkan materi kuliah langsung ke proyek sistem nyata untuk bisnis',
                    'Mendalami arsitektur database, SDLC, REST API, dan analitik data',
                ],
                'tags' => ['Sistem Informasi', 'Database', 'Software Engineering', 'UNPAM'],
                'accent_color' => 'cyan',
                'is_featured' => false,
                'sort_order' => 5,
            ],
            [
                'title' => 'Full-Stack, 3D Visual & Automation Builder',
                'organization' => 'FADEL.DEV Independent Lab',
                'location' => 'Parung, Bogor (Remote)',
                'category' => 'Proyek Mandiri',
                'period' => '2024 — Sekarang',
                'description' => 'Laboratorium belajar dan eksperimen mandiri untuk mengintegrasikan web aplikasi full-stack (Laravel, React, TypeScript), pemodelan 3D interaktif (Blender 3D & Three.js), homelab server (TrueNAS & Tailscale), serta workflow otomasi AI (n8n & MCP).',
                'highlights' => [
                    'Membangun portofolio proyek nyata lintas domain Web, 3D, dan Infrastruktur',
                    'Konsisten meningkatkan kemampuan bahasa Inggris teknis melalui dokumentasi resmi',
                    'Menerapkan praktik Git workflow, TypeScript strict, dan desain UI modern',
                ],
                'tags' => ['Laravel 12', 'React', 'TypeScript', 'Blender 3D', 'n8n', 'TrueNAS'],
                'accent_color' => 'violet',
                'is_featured' => false,
                'sort_order' => 6,
            ],
        ];

        foreach ($experiences as $experience) {
            Experience::updateOrCreate(
                [
                    'title' => $experience['title'],
                    'organization' => $experience['organization'],
                ],
                $experience
            );
        }
    }
}
