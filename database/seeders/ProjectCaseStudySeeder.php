<?php

namespace Database\Seeders;

use App\Models\Project;
use Illuminate\Database\Seeder;

class ProjectCaseStudySeeder extends Seeder
{
    public function run(): void
    {
        $studies = [
            'dt-furniture-web-wms' => [
                'project_date' => 'Maret 2025 – Berjalan',
                'project_year' => '2026',
                'duration' => '± 4 Bulan (Iteratif)',
                'role' => 'Inisiator Sistem Admin/IT & Full-Stack Developer',
                'problem_statement' => 'Operasional gudang dan pengemasan di DT Furniture sebelumnya mengandalkan pencatatan manual di kertas dan spreadsheet terpisah. Hal ini sering menimbulkan selisih stok barang jadi, keterlambatan rekap surat jalan, serta sulitnya melacak status pesanan dari tahap packing hingga pengiriman ke pelanggan.',
                'analysis' => 'Observasi langsung dari posisi tim packing memetakan alur fisik barang masuk, quality control, pengemasan, pembuatan faktur, hingga dispatch armada. Diidentifikasi kebutuhan utama berupa satu sumber data stok terpusat, input cepat dari HP untuk staf gudang, serta pencetakan dokumen PDF siap pakai tanpa menyalin ulang data.',
                'development_process' => 'Tahap 1: Pemodelan ERD MySQL (produk, varian, stok masuk/keluar, pesanan, surat jalan). Tahap 2: Pengembangan web backend & panel admin dengan Laravel + PHP untuk pencatatan tervalidasi. Tahap 3: Pembuatan otomasi jembatan data menggunakan Google Apps Script dan aplikasi input mobile lapangan via AppSheet. Tahap 4: Integrasi cetak PDF invoice dan laporan bulanan terstruktur.',
                'solution' => 'Membangun ekosistem DT Furniture Web & WMS yang menyatukan pencatatan inventori terpusat, alur order end-to-end, sinkronisasi Google Sheets/AppSheet untuk staf lapangan, dan fitur cetak faktur/surat jalan otomatis. Manajemen dapat memantau ketersediaan stok dan status pesanan dari satu dashboard.',
                'pros' => [
                    'Alur data lahir langsung dari kebutuhan operasional lantai gudang sehingga mudah diadopsi staf.',
                    'Mengurangi risiko duplikasi input dan selisih stok akibat pencatatan manual terpisah.',
                    'Integrasi AppSheet memungkinkan pemindaian/input cepat dari smartphone tanpa biaya aplikasi native.',
                    'Laporan stok dan invoice PDF dapat dihasilkan konsisten dalam hitungan detik.',
                ],
                'cons' => [
                    'Sinkronisasi antara AppSheet/Google Sheets dan database MySQL masih semi-real-time (bergantung pada jadwal trigger).',
                    'Belum dilengkapi barcode/QR scanner terintegrasi langsung di aplikasi web untuk bulk packing.',
                    'Dokumentasi teknis pengguna akhir masih perlu diperluas menjadi SOP video singkat.',
                ],
                'impact' => [
                    'Mempercepat proses rekap order dan pembuatan dokumen pengiriman secara signifikan dibanding manual.',
                    'Meningkatkan visibilitas status barang jadi dan mempermudah koordinasi tim admin dengan tim packing.',
                    'Menjadi fondasi transformasi digital internal di lingkungan UMKM furnitur.',
                ],
            ],
            'creme-and-co-patisserie' => [
                'project_date' => 'Mei 2026',
                'project_year' => '2026',
                'duration' => '± 3 Minggu',
                'role' => 'Full-Stack Web Developer',
                'problem_statement' => 'Brand patisserie artisan membutuhkan storefront katalog digital sekaligus panel admin modern agar perubahan menu musiman, harga, dan ketersediaan stok harian dapat dikelola cepat tanpa harus mengedit kode HTML secara manual.',
                'analysis' => 'Dilakukan perancangan kontrak data katalog (kategori, produk, varian, ketersediaan, deskripsi rasa) serta pemisahan antara antarmuka pelanggan dan manajemen backend melalui endpoint RESTful API JSON agar kelak mudah dikonsumsi aplikasi mobile maupun integrasi WhatsApp order.',
                'development_process' => 'Tahap 1: Setup Laravel 12 dan migrasi skema relasional MySQL dengan index kategori & slug unik. Tahap 2: Pembuatan controller CRUD, FormRequest validation, dan REST API terstandarisasi. Tahap 3: Perancangan UI storefront responsif bergaya editorial modern yang optimal di layar mobile. Tahap 4: Uji fungsional endpoint CRUD dan validasi input.',
                'solution' => 'Aplikasi web Crème & Co. Patisserie berbasis Laravel 12 yang memadukan storefront katalog bersih dengan backend CRUD tervalidasi dan REST API JSON rapi. Pemilik toko dapat menambah, memperbarui, atau menonaktifkan menu kapan saja dari panel manajemen.',
                'pros' => [
                    'Arsitektur Laravel 12 rapi dengan pemisahan layer controller, model, dan validasi.',
                    'REST API terstandarisasi sehingga siap diintegrasikan ke frontend SPA atau aplikasi kasir di masa depan.',
                    'Tampilan mobile-first yang menonjolkan visual produk dan navigasi cepat.',
                    'Query database efisien dengan relasi kategori yang bersih.',
                ],
                'cons' => [
                    'Belum memiliki integrasi payment gateway otomatis (saat ini fokus katalog & pemesanan terarah).',
                    'Belum menyertakan pelacakan stok bahan baku resep (BOM) secara detail.',
                    'Cakupan automated feature test masih dapat diperluas untuk skenario edge-case checkout.',
                ],
                'impact' => [
                    'Mempercepat pembaruan menu musiman dari hitungan jam menjadi di bawah 2 menit.',
                    'Menjadi referensi arsitektur CRUD + REST API modern yang siap dipakai ulang di proyek lain.',
                ],
            ],
            'sentosa-lobster-management-system' => [
                'project_date' => 'November 2025',
                'project_year' => '2025',
                'duration' => '± 4 Minggu',
                'role' => 'System Designer & Backend Developer',
                'problem_statement' => 'Budidaya lobster air tawar melibatkan banyak pencatatan siklus—mulai dari tebar benih, biaya pakan, perawatan kolam, tingkat mortalitas, hingga penjualan panen. Tanpa pencatatan terstruktur, peternak kesulitan menghitung margin bersih setiap siklus kolam secara akurat.',
                'analysis' => 'Dilakukan pemetaan komponen biaya tetap dan variabel budidaya serta alur pencatatan harian per kolam. Kebutuhan utama yang diidentifikasi adalah input transaksi cepat dari perangkat mobile dan visualisasi arus kas bulanan dalam bentuk grafik yang mudah dipahami.',
                'development_process' => 'Tahap 1: Desain skema database MySQL untuk kolam, siklus tebar, log pakan/air, dan buku kas transaksi menggunakan tipe data DECIMAL presisi. Tahap 2: Implementasi logika backend PHP terstruktur dengan query terparameterisasi. Tahap 3: Pembuatan antarmuka ringkas dengan Tailwind CSS dan integrasi grafik keuangan interaktif memakai Chart.js.',
                'solution' => 'Sentosa Lobster Management System menyediakan pencatatan terpusat untuk stok indukan/benih, jadwal pemeliharaan, transaksi pemasukan/pengeluaran, serta dashboard grafik performa keuangan bulanan guna mendukung keputusan panen dan efisiensi biaya.',
                'pros' => [
                    'Perhitungan finansial menggunakan skema relasional presisi tanpa rawan salah rumus spreadsheet.',
                    'Grafik arus kas Chart.js membantu membaca tren laba/rugi tiap siklus secara cepat.',
                    'Antarmuka ringan dan nyaman diakses langsung dari HP saat berada di area kolam.',
                ],
                'cons' => [
                    'Belum terhubung dengan sensor IoT kualitas air (pH/suhu/DO) secara otomatis.',
                    'Belum mendukung multi-cabang/multi-role penuh untuk pekerja lapangan vs pemilik usaha.',
                    'Fitur ekspor laporan keuangan PDF/Excel bulanan masih masuk backlog pengembangan.',
                ],
                'impact' => [
                    'Memberikan visibilitas jelas terhadap biaya pakan dan estimasi margin per siklus panen.',
                    'Mempermudah evaluasi performa antar kolam berdasarkan histori pencatatan digital.',
                ],
            ],
            'futuristic-iot-sofa-3d-showcase' => [
                'project_date' => 'September 2025',
                'project_year' => '2025',
                'duration' => '± 3 Minggu',
                'role' => '3D Modeler & Visual Artist',
                'problem_statement' => 'Katalog furnitur konvensional berbentuk foto 2D datar sering kali kurang mampu menjelaskan konsep fitur modern seperti panel kontrol IoT terintegrasi, aksen pencahayaan ambient, dan detail tekstur material dari berbagai sudut pandang.',
                'analysis' => 'Dilakukan studi proporsi ergonomis sofa modern, tata letak panel kontrol pintar di sisi sandaran tangan, referensi material fabric/kulit sintetis serta logam brushed, dan kebutuhan angle kamera turntable agar cocok untuk presentasi digital maupun katalog web.',
                'development_process' => 'Tahap 1: Blockout dan hard-surface/subdivision modeling bodi sofa serta modul IoT di Blender 3D. Tahap 2: UV unwrapping dan penyusunan shader PBR realistis (roughness, bump, fabric weave). Tahap 3: Setup pencahayaan studio tiga titik dengan aksen LED ambient dan render menggunakan Cycles. Tahap 4: Animasi keyframed kamera turntable untuk showcase produk.',
                'solution' => 'Menghasilkan aset 3D sofa pintar futuristik berkualitas tinggi beserta rangkaian render studio fotorealistis dan animasi presentasi kamera. Topologi dijaga tetap rapi agar kedepannya dapat di-bake dan diekspor ke format glTF/GLB untuk Three.js di web.',
                'pros' => [
                    'Visual produk jauh lebih informatif dan menarik dibandingkan gambar katalog datar.',
                    'Material PBR dan pencahayaan studio menonjolkan detail tekstur kain, jahitan, dan logam.',
                    'Konsep desain modular memudahkan variasi warna dan material tanpa pemotretan ulang.',
                ],
                'cons' => [
                    'Model versi Cycles ber-poligon tinggi perlu proses retopologi/LOD sebelum ideal di-load langsung di web mobile.',
                    'Waktu render frame resolusi tinggi pada hardware lokal cukup memakan waktu.',
                    'Belum dilengkapi konfigurator warna interaktif real-time berbasis WebGL.',
                ],
                'impact' => [
                    'Memperkuat kemampuan presentasi visual produk furnitur inovatif secara digital.',
                    'Menjadi jembatan nyata antara keahlian Blender 3D dan pengembangan web 3D interaktif (Three.js).',
                ],
            ],
            'self-hosted-private-cloud-homelab' => [
                'project_date' => 'Januari – Juni 2026',
                'project_year' => '2026',
                'duration' => '± 2 Bulan (Pembangunan & Tuning)',
                'role' => 'Homelab & Systems Builder',
                'problem_statement' => 'Aset kerja berukuran besar seperti file proyek Blender 3D, backup database, dan dokumentasi kode membutuhkan penyimpanan aman yang mudah diakses lintas perangkat tanpa biaya langganan cloud publik yang terus meningkat dan tanpa mengekspos port jaringan rumah ke internet terbuka.',
                'analysis' => 'Dibandingkan beberapa opsi NAS dan VPN (port forwarding publik vs WireGuard manual vs mesh VPN Tailscale). Dipilih kombinasi TrueNAS SCALE untuk manajemen storage/container ZFS yang stabil, Tailscale untuk konektivitas terenkripsi peer-to-peer tanpa buka port router, dan FileBrowser untuk antarmuka web ringan.',
                'development_process' => 'Tahap 1: Instalasi dan konfigurasi pool penyimpanan serta hak akses dataset pada TrueNAS SCALE. Tahap 2: Deployment container FileBrowser berbasis Docker untuk akses file modern lewat browser. Tahap 3: Integrasi Tailscale VPN pada node homelab dan perangkat klien agar dapat diakses dari luar jaringan lokal secara aman. Tahap 4: Pengujian backup rutin dan monitoring resource.',
                'solution' => 'Infrastruktur private cloud mandiri yang memberikan penyimpanan terpusat, manajemen file berbasis web, dan akses remote terenkripsi dari mana saja melalui jaringan mesh Tailscale tanpa mengekspos IP publik server.',
                'pros' => [
                    'Kendali penuh atas privasi data dan tidak terkena biaya langganan bulanan per terabyte.',
                    'Keamanan jauh lebih baik karena tidak membutuhkan port forwarding terbuka di router.',
                    'Akses lintas perangkat (laptop & smartphone) tetap praktis lewat antarmuka web FileBrowser.',
                ],
                'cons' => [
                    'Ketersediaan layanan bergantung pada stabilitas listrik dan koneksi internet lokasi homelab.',
                    'Kapasitas redundancy masih terbatas oleh jumlah drive fisik yang tersedia saat ini.',
                    'Backup off-site terenkripsi otomatis masih dalam rencana peningkatan berikutnya.',
                ],
                'impact' => [
                    'Menjadi tempat sentral backup aset portofolio, proyek web, dan render Blender 3D secara aman.',
                    'Meningkatkan pemahaman praktis Linux, Docker, networking VPN, dan administrasi server.',
                ],
            ],
            'multi-agent-ai-automation-workflow' => [
                'project_date' => 'Oktober 2026',
                'project_year' => '2026',
                'duration' => '± 3 Minggu (Eksplorasi Berkelanjutan)',
                'role' => 'Automation & AI Workflow Builder',
                'problem_statement' => 'Banyak tugas berulang dalam riset, pengolahan data teks, dan komunikasi teknis membutuhkan perpindahan antar banyak aplikasi serta berisiko berhenti saat satu penyedia model AI mengalami rate limit atau gangguan layanan.',
                'analysis' => 'Diperlukan arsitektur orkestrasi visual yang fleksibel agar webhook, transformasi JSON, pemanggilan tool berbasis protokol MCP, dan pemilihan model LLM dapat diatur tanpa mengunci seluruh alur kerja ke satu vendor saja.',
                'development_process' => 'Tahap 1: Pemetaan alur trigger-process-output dan struktur payload JSON antar node. Tahap 2: Perancangan workflow node-based di n8n dengan error handling dan retry dasar. Tahap 3: Integrasi OpenRouter untuk routing multi-model dengan skema fallback. Tahap 4: Eksplorasi koneksi tool terstandarisasi melalui ekosistem MCP.',
                'solution' => 'Pipeline otomasi multi-agent menggunakan n8n, protokol MCP, dan OpenRouter yang mampu menerima input webhook, memproses tugas secara terstruktur melalui model AI yang sesuai, serta memiliki jalur fallback ketika terjadi error.',
                'pros' => [
                    'Fleksibel berganti model AI via OpenRouter untuk menyeimbangkan biaya, kecepatan, dan kualitas.',
                    'Visual workflow n8n mempermudah debugging payload dan modifikasi logika tanpa deploy ulang kode besar.',
                    'Standarisasi tool-calling melalui MCP memperluas interoperabilitas antar agent.',
                ],
                'cons' => [
                    'Pengelolaan secret dan rate-limit lintas penyedia AI memerlukan disiplin konfigurasi ekstra.',
                    'Alur multi-agent kompleks dapat menimbulkan latensi kumulatif jika tidak dibatasi timeout-nya.',
                    'Observability/alerting otomatis biaya token per workflow masih perlu disempurnakan.',
                ],
                'impact' => [
                    'Mempercepat eksperimen otomasi tugas administratif dan pengolahan ringkasan informasi.',
                    'Menambah portofolio arsitektur integrasi AI modern yang selaras dengan kebutuhan industri.',
                ],
            ],
        ];

        foreach ($studies as $slug => $data) {
            Project::where('slug', $slug)->update($data);
        }
    }
}
