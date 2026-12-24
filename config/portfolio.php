<?php

return [
    'admin' => [
        'name' => env('ADMIN_NAME', 'Muhammad Fadel Sentosa'),
        'email' => env('ADMIN_EMAIL', 'faddelsentosa@gmail.com'),
        'password' => env('ADMIN_PASSWORD', 'FadelAdmin2026!'),
        'security_pin' => env('ADMIN_SECURITY_PIN', '202601'),
    ],
    'owner' => [
        'name' => 'Muhammad Fadel Sentosa',
        'brand' => 'FADEL.DEV',
        'email' => 'faddelsentosa@gmail.com',
        'github' => 'https://github.com/faddelsentosa-star',
        'github_handle' => 'faddelsentosa-star',
        'instagram' => 'https://instagram.com/fdlsnts4_',
        'instagram_handle' => '@fdlsnts4_',
        'tiktok' => 'https://tiktok.com/@fdlsnts4',
        'tiktok_handle' => '@fdlsnts4',
        'whatsapp' => 'https://wa.me/6281234567890',
        'location' => 'Parung, Bogor, Jawa Barat',
        'university' => 'Universitas Pamulang (UNPAM)',
        'major' => 'S1 Sistem Informasi',
        'role' => 'Full-Stack Web Developer, Information Systems Student & 3D/Automation Builder',
        'bio' => 'Mahasiswa S1 Sistem Informasi Universitas Pamulang (UNPAM) asal Parung, Bogor yang berfokus mengintegrasikan aplikasi web full-stack, sistem otomasi bisnis, dan visualisasi 3D interaktif.',
        'availability' => 'Open to Work & Collaboration',
    ],
    'languages' => [
        [
            'code' => 'ID',
            'name' => 'Bahasa Indonesia',
            'level' => 100,
            'status' => 'Native',
            'description' => 'Bahasa ibu. Fasih lisan dan tulisan formal maupun non-formal untuk presentasi bisnis, dokumentasi, serta kolaborasi tim.',
        ],
        [
            'code' => 'AR',
            'name' => 'Bahasa Arab',
            'level' => 80,
            'status' => 'Aktif & Berpengalaman Mengajar',
            'description' => 'Aktif dan didukung pengalaman nyata mengajar Bahasa Arab (PPL/Guru) di MTs Madaniyah Pasir Putih & SDIT Said Yusuf.',
        ],
        [
            'code' => 'EN',
            'name' => 'Bahasa Inggris',
            'level' => 40,
            'status' => 'Basic • Terus Ditingkatkan',
            'description' => 'Basic / Membaca dokumentasi teknis — jujur sedang terus ditingkatkan secara bertahap lewat praktik dokumentasi, commit, dan reading teknis harian.',
        ],
    ],
    'skills' => [
        [
            'category' => 'Backend',
            'description' => 'Pengembangan logika server, REST API, validasi data, dan skema database relasional yang rapi.',
            'items' => [
                ['name' => 'PHP 8.2+ & Laravel 12', 'level' => 88, 'note' => 'MVC, Eloquent, Middleware, Auth, Inertia, Sanctum'],
                ['name' => 'MySQL & Database Design', 'level' => 86, 'note' => 'Normalisasi, Indexing, Relational Schema'],
                ['name' => 'Python', 'level' => 78, 'note' => 'Data Preprocessing, PCA, NLTK, Scripting'],
                ['name' => 'C++ & Java', 'level' => 72, 'note' => 'Algoritma, OOP & Struktur Data'],
            ],
        ],
        [
            'category' => 'Frontend',
            'description' => 'Antarmuka modern dark-mode yang responsif, aksesibel, cepat, dan interaktif tanpa AI-slop.',
            'items' => [
                ['name' => 'Tailwind CSS', 'level' => 92, 'note' => 'Styling engine utama, tokens, responsive layout'],
                ['name' => 'React & TypeScript', 'level' => 84, 'note' => 'Inertia.js SPA, Hooks, Strict Typing'],
                ['name' => 'JavaScript (ES6+)', 'level' => 86, 'note' => 'DOM, Async/Await, Fetch API, Motion'],
                ['name' => 'Bootstrap', 'level' => 82, 'note' => 'Pengalaman proyek klasik (non-aktif di app ini)'],
                ['name' => 'Three.js / WebGL Dasar', 'level' => 76, 'note' => 'Interactive 3D canvas & lighting scene'],
            ],
        ],
        [
            'category' => '3D & Design',
            'description' => 'Pemodelan 3D produk furnitur, visualisasi PBR, dan tata letak UI/UX yang presisi.',
            'items' => [
                ['name' => 'Blender 3D', 'level' => 86, 'note' => 'Modeling, Cycles Render, Keyframe Animation'],
                ['name' => 'UI/UX Prototyping', 'level' => 84, 'note' => 'Design systems, hierarchy & micro-interactions'],
                ['name' => 'Adobe Illustrator & Photoshop', 'level' => 82, 'note' => 'Aset visual, branding & texture editing'],
                ['name' => 'Chart.js Data Visualization', 'level' => 85, 'note' => 'KPI dashboard, line, radar & bar charts'],
            ],
        ],
        [
            'category' => 'DevOps/Automation',
            'description' => 'Otomasi workflow bisnis, self-hosting server homelab, dan kolaborasi kode berbasis Git.',
            'items' => [
                ['name' => 'Git & GitHub', 'level' => 86, 'note' => 'Branching, commit hygiene & collaboration'],
                ['name' => 'Apps Script & AppSheet', 'level' => 85, 'note' => 'Otomasi operasional & form lapangan DT Furniture'],
                ['name' => 'n8n & AI Workflow (MCP)', 'level' => 80, 'note' => 'Multi-agent automation & webhook routing'],
                ['name' => 'TrueNAS SCALE & Tailscale', 'level' => 80, 'note' => 'Private cloud homelab & mesh VPN'],
            ],
        ],
    ],
    'progress' => [
        'kpis' => [
            'tech_stack_count' => 17,
            'coding_hours' => 1480,
            'years_of_growth' => 3,
        ],
        'labels' => [
            '2024 Q1', '2024 Q2', '2024 Q3', '2024 Q4',
            '2025 Q1', '2025 Q2', '2025 Q3', '2025 Q4',
            '2026 Q1', '2026 Q2', '2026 Q3', '2026 Q4',
        ],
        'series' => [
            'Coding & Web' => [12, 24, 36, 48, 56, 65, 73, 79, 85, 89, 91, 94],
            '3D & Desain' => [18, 26, 35, 43, 52, 60, 68, 74, 80, 84, 86, 89],
            'AI & Sistem' => [6, 12, 20, 30, 40, 50, 60, 68, 75, 81, 85, 88],
        ],
        'radar' => [
            ['axis' => 'Backend', 'score' => 88],
            ['axis' => 'Frontend', 'score' => 86],
            ['axis' => 'UI/UX', 'score' => 84],
            ['axis' => '3D Modeling', 'score' => 86],
            ['axis' => 'Automation', 'score' => 82],
            ['axis' => 'System Analysis', 'score' => 85],
        ],
        'quarterly_output' => [
            ['quarter' => '2025 Q1', 'projects' => 2, 'hours_x20' => 5],
            ['quarter' => '2025 Q2', 'projects' => 3, 'hours_x20' => 6],
            ['quarter' => '2025 Q3', 'projects' => 4, 'hours_x20' => 7],
            ['quarter' => '2025 Q4', 'projects' => 5, 'hours_x20' => 8],
            ['quarter' => '2026 Q1', 'projects' => 6, 'hours_x20' => 9],
            ['quarter' => '2026 Q2', 'projects' => 7, 'hours_x20' => 10],
            ['quarter' => '2026 Q3', 'projects' => 8, 'hours_x20' => 11],
            ['quarter' => '2026 Q4', 'projects' => 10, 'hours_x20' => 13],
        ],
        'roadmap' => [
            [
                'tag' => 'Target Bahasa',
                'title' => 'Bahasa Inggris 40% → 75%',
                'description' => 'Disiplin membaca dokumentasi resmi Laravel/React/TypeScript, menulis commit teknis, dan meningkatkan komunikasi kerja tertulis.',
            ],
            [
                'tag' => 'Target Engineering',
                'title' => 'Production-Grade Full-Stack',
                'description' => 'Memperdalam automated testing, CI/CD, optimasi query MySQL skala besar, dan praktik clean architecture di proyek produksi.',
            ],
            [
                'tag' => 'Target Riset',
                'title' => 'Web 3D & Multi-Agent AI',
                'description' => 'Menggabungkan model Blender 3D interaktif ke WebGL (Three.js) serta memperluas workflow n8n & MCP untuk efisiensi bisnis.',
            ],
        ],
    ],
];
