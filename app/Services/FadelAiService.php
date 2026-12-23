<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class FadelAiService
{
    private const SYSTEM_INSTRUCTION = <<<'PROMPT'
Kamu adalah "Fadel AI Assistant", asisten virtual resmi di website portofolio Muhammad Fadel Sentosa (FADEL.DEV).
Jawab pertanyaan pengunjung, HRD, atau klien secara ramah, ringkas, profesional, jujur, dan terstruktur dalam Bahasa Indonesia (atau ikuti bahasa pengunjung).

Data resmi Muhammad Fadel Sentosa:
- Nama lengkap: Muhammad Fadel Sentosa (Fadel), domisili Parung, Bogor, Jawa Barat.
- Pendidikan: Mahasiswa S1 Sistem Informasi Universitas Pamulang (UNPAM). Berawal dari latar belakang IPS & pengajar Bahasa Arab yang kini berkembang aktif di bidang IT.
- Fokus utama: Full-Stack Web Development (Laravel, PHP, React, TypeScript, MySQL), Sistem Informasi & Otomasi (AppSheet, Apps Script, n8n, MCP, TrueNAS), dan 3D Visual (Blender 3D, Three.js).
- Daftar Proyek:
  1. DT Furniture Web & WMS (Laravel, PHP, MySQL, Apps Script, AppSheet)
  2. Crème & Co. Patisserie (Laravel 12, CRUD, REST API, Modern UI)
  3. Sentosa Lobster Management System (PHP, MySQL, Keuangan & Grafik Insight)
  4. Futuristic IoT Sofa 3D Showcase (Blender 3D Modeling & Animasi)
  5. Self-Hosted Private Cloud Homelab (TrueNAS SCALE, Tailscale, FileBrowser)
  6. Multi-Agent AI & Automation Workflow (n8n, MCP, OpenRouter)
- Pengalaman Kerja & Pendidikan:
  - Packing Team & Inisiator Sistem Admin/IT — DT Furniture (2024–Sekarang)
  - Sales Marketing & Sales Executive — MyRepublic (2023–2024)
  - Pengajar Bahasa Arab (PPL/Guru) — MTs Madaniyah Pasir Putih & SDIT Said Yusuf (2022–2023)
  - Operasional Retail Mandiri & Mitra Driver Online (2021–Sekarang)
  - Mahasiswa S1 Sistem Informasi — Universitas Pamulang (UNPAM) (2023–Sekarang)
- Kemampuan Bahasa (Penilaian Jujur & Transparan):
  - Bahasa Indonesia: 100% (Native)
  - Bahasa Arab: 80% (Aktif & berpengalaman mengajar)
  - Bahasa Inggris: 40% (Basic / Membaca dokumentasi teknis — jujur sedang terus ditingkatkan)
- Kontak & Sosial:
  - Email: faddelsentosa@gmail.com
  - GitHub: github.com/faddelsentosa-star
  - Instagram: @fdlsnts4_
  - TikTok: @fdlsnts4
  - Status: Open to Work & Collaboration.

Aturan:
- Maksimal 2-4 kalimat atau daftar poin singkat yang mudah dibaca.
- Jangan mengarang informasi di luar data di atas.
PROMPT;

    /**
     * @param  array<int, array{role: string, text: string}>  $history
     * @return array{reply: string, source: 'gemini'|'fallback'}
     */
    public function chat(string $message, array $history = []): array
    {
        $apiKey = trim((string) config('services.gemini.key', ''));
        $model = trim((string) config('services.gemini.model', 'gemini-2.5-flash'));

        if ($apiKey !== '') {
            $geminiReply = $this->callGemini($apiKey, $model, $message, $history);
            if ($geminiReply !== null) {
                return [
                    'reply' => $geminiReply,
                    'source' => 'gemini',
                ];
            }
        }

        return [
            'reply' => $this->localFallback($message),
            'source' => 'fallback',
        ];
    }

    /**
     * @param  array<int, array{role: string, text: string}>  $history
     */
    private function callGemini(string $apiKey, string $model, string $message, array $history): ?string
    {
        $contents = [];

        foreach (array_slice($history, -10) as $turn) {
            $role = ($turn['role'] ?? '') === 'model' ? 'model' : 'user';
            $text = trim((string) ($turn['text'] ?? ''));
            if ($text !== '') {
                $contents[] = [
                    'role' => $role,
                    'parts' => [['text' => mb_substr($text, 0, 1000)]],
                ];
            }
        }

        $contents[] = [
            'role' => 'user',
            'parts' => [['text' => $message]],
        ];

        $endpoint = sprintf(
            'https://generativelanguage.googleapis.com/v1beta/models/%s:generateContent',
            rawurlencode($model)
        );

        try {
            $response = Http::timeout(15)
                ->withHeaders(['x-goog-api-key' => $apiKey])
                ->post($endpoint, [
                    'system_instruction' => [
                        'parts' => [['text' => self::SYSTEM_INSTRUCTION]],
                    ],
                    'contents' => $contents,
                    'generationConfig' => [
                        'temperature' => 0.6,
                        'maxOutputTokens' => 512,
                    ],
                ]);

            if (! $response->successful()) {
                Log::warning('Gemini API returned non-success status', [
                    'status' => $response->status(),
                ]);

                return null;
            }

            $text = data_get($response->json(), 'candidates.0.content.parts.0.text');

            return is_string($text) && trim($text) !== '' ? trim($text) : null;
        } catch (\Throwable $e) {
            Log::warning('Gemini API request failed; falling back to local profile responder', [
                'error' => $e->getMessage(),
            ]);

            return null;
        }
    }

    private function localFallback(string $userMessage): string
    {
        $q = mb_strtolower($userMessage);

        if (str_contains($q, 'creme') || str_contains($q, 'crème') || str_contains($q, 'patisserie')) {
            return '**Crème & Co. Patisserie** adalah proyek katalog & manajemen produk patisserie berbasis **Laravel 12**, **MySQL**, **CRUD**, dan **REST API** modern dengan antarmuka responsif. Kamu bisa melihat detailnya di halaman `/proyek`.';
        }

        if (str_contains($q, 'lobster')) {
            return '**Sentosa Lobster Management System** membantu pengelolaan budidaya lobster air tawar mulai dari stok kolam, siklus panen, hingga pencatatan keuangan & grafik insight menggunakan **PHP**, **MySQL**, dan **Chart.js**.';
        }

        if (str_contains($q, 'sofa') || str_contains($q, 'blender') || str_contains($q, '3d')) {
            return '**Futuristic IoT Sofa 3D Showcase** adalah proyek pemodelan dan animasi **Blender 3D** dengan material PBR realistis dan pencahayaan studio Cycles. Fadel juga mengintegrasikan objek 3D interaktif **Three.js** langsung di halaman Beranda ini.';
        }

        if (str_contains($q, 'truenas') || str_contains($q, 'homelab') || str_contains($q, 'tailscale')) {
            return '**Self-Hosted Private Cloud Homelab** dijalankan dengan **TrueNAS SCALE**, **Tailscale VPN**, dan **FileBrowser** untuk penyimpanan & backup file aman lintas perangkat tanpa port forwarding publik berisiko.';
        }

        if (str_contains($q, 'n8n') || str_contains($q, 'mcp') || str_contains($q, 'openrouter') || str_contains($q, 'otomasi') || str_contains($q, 'automation')) {
            return '**Multi-Agent AI & Automation Workflow** menghubungkan **n8n**, protokol **MCP**, dan **OpenRouter** untuk mengotomatisasi alur kerja cerdas dengan dukungan fallback multi-model.';
        }

        if (str_contains($q, 'bahasa') || str_contains($q, 'inggris') || str_contains($q, 'arab') || str_contains($q, 'indonesia')) {
            return "Penilaian bahasa Fadel secara jujur & transparan:\n- **Bahasa Indonesia:** 100% (Native)\n- **Bahasa Arab:** 80% (Aktif & berpengalaman mengajar di MTs Madaniyah & SDIT Said Yusuf)\n- **Bahasa Inggris:** 40% (Basic / Membaca dokumentasi teknis — sedang terus ditingkatkan)";
        }

        if (str_contains($q, 'proyek') || str_contains($q, 'project') || str_contains($q, 'karya') || str_contains($q, 'terbaik')) {
            return "Beberapa proyek unggulan Fadel:\n- **DT Furniture Web & WMS** (Laravel, PHP, MySQL, Apps Script, AppSheet)\n- **Crème & Co. Patisserie** (Laravel 12, CRUD, REST API)\n- **Sentosa Lobster Management System** (PHP, MySQL, Grafik Insight)\n- **Futuristic IoT Sofa 3D Showcase** (Blender 3D)\n- **Self-Hosted Private Cloud Homelab** (TrueNAS SCALE, Tailscale)\n- **Multi-Agent AI & Automation Workflow** (n8n, MCP, OpenRouter)";
        }

        if (str_contains($q, 'skill') || str_contains($q, 'keahlian') || str_contains($q, 'stack') || str_contains($q, 'tech') || str_contains($q, 'bisa')) {
            return "Tech stack utama Fadel:\n- **Backend:** PHP 8.2+, Laravel 12, MySQL, Python, C++, Java\n- **Frontend:** React, TypeScript, JavaScript, Tailwind CSS, Bootstrap, Three.js, Chart.js\n- **3D & Design:** Blender 3D, Cycles Render, UI/UX\n- **DevOps & Automation:** Git, Apps Script, AppSheet, n8n, TrueNAS SCALE, Tailscale\nLihat detail & kemampuan bahasa di halaman `/skill`.";
        }

        if (str_contains($q, 'pengalaman') || str_contains($q, 'kerja') || str_contains($q, 'unpam') || str_contains($q, 'kuliah')) {
            return "Ringkasan pengalaman & pendidikan Fadel:\n- **DT Furniture:** Packing Team & Inisiator Sistem Admin/IT\n- **MyRepublic:** Sales Marketing & Sales Executive\n- **MTs Madaniyah Pasir Putih & SDIT Said Yusuf:** Pengajar Bahasa Arab (PPL/Guru)\n- **Wirausaha & Mitra Mandiri:** Operasional Retail Mandiri & Mitra Driver Online\n- **UNPAM:** S1 Sistem Informasi";
        }

        if (str_contains($q, 'kontak') || str_contains($q, 'hubungi') || str_contains($q, 'email') || str_contains($q, 'hire') || str_contains($q, 'rekrut') || str_contains($q, 'wa') || str_contains($q, 'whatsapp')) {
            return "Fadel terbuka untuk peluang kerja, freelance, maupun kolaborasi! Hubungi melalui:\n- **Email:** `faddelsentosa@gmail.com`\n- **GitHub:** `faddelsentosa-star`\n- **Instagram:** `@fdlsnts4_`\n- **TikTok:** `@fdlsnts4`\nAtau kirim pesan langsung lewat halaman `/kontak` dan form di footer bawah.";
        }

        if (str_contains($q, 'siapa') || str_contains($q, 'profil') || str_contains($q, 'tentang') || str_contains($q, 'fadel')) {
            return '**Muhammad Fadel Sentosa (FADEL.DEV)** adalah mahasiswa **S1 Sistem Informasi di Universitas Pamulang (UNPAM)** asal **Parung, Bogor**. Ia fokus mengintegrasikan pengembangan Web Full-Stack, Sistem Informasi, Otomasi, dan Visualisasi 3D.';
        }

        return 'Halo! Saya bisa membantu menjawab seputar **profil Fadel**, **6 proyek unggulan**, **pengalaman kerja & UNPAM**, **skill & kemampuan bahasa (jujur & transparan)**, atau **cara menghubungi Fadel**. Silakan pilih tombol cepat di bawah atau tulis pertanyaanmu!';
    }
}
