export type SkillCategory = 'Backend' | 'Frontend' | '3D & Design' | 'DevOps/Automation';

export interface SkillGroupItem {
    name: string;
    level: number;
    note: string;
}

export interface SkillGroup {
    category: SkillCategory;
    accent: 'cyan' | 'violet' | 'emerald' | 'amber';
    gradient: string;
    description: string;
    items: SkillGroupItem[];
}

export const SKILL_GROUPS: SkillGroup[] = [
    {
        category: 'Backend',
        accent: 'cyan',
        gradient: 'from-cyan-400 to-sky-500',
        description: 'Pengembangan logika server, REST API, validasi data, dan skema database relasional yang rapi.',
        items: [
            { name: 'PHP 8.2+ & Laravel 12', level: 88, note: 'MVC, Eloquent, Middleware, Auth, Inertia' },
            { name: 'MySQL & Database Design', level: 86, note: 'Normalisasi, Indexing, Relational Schema' },
            { name: 'Python', level: 78, note: 'Data Preprocessing, PCA, NLTK, Scripting' },
            { name: 'C++ & Java', level: 72, note: 'Algoritma, OOP & Struktur Data' },
        ],
    },
    {
        category: 'Frontend',
        accent: 'violet',
        gradient: 'from-violet-400 to-fuchsia-500',
        description: 'Antarmuka modern dark-mode yang responsif, aksesibel, cepat, dan interaktif tanpa AI-slop.',
        items: [
            { name: 'Tailwind CSS', level: 92, note: 'Styling engine utama, tokens, responsive layout' },
            { name: 'React & TypeScript', level: 84, note: 'Inertia.js SPA, Hooks, Strict Typing' },
            { name: 'JavaScript (ES6+)', level: 86, note: 'DOM, Async/Await, Fetch API, Motion' },
            { name: 'Bootstrap', level: 82, note: 'Pengalaman proyek klasik (non-aktif di app ini)' },
            { name: 'Three.js / WebGL Dasar', level: 76, note: 'Interactive 3D canvas & lighting scene' },
        ],
    },
    {
        category: '3D & Design',
        accent: 'emerald',
        gradient: 'from-emerald-400 to-teal-500',
        description: 'Pemodelan 3D produk furnitur, visualisasi PBR, dan tata letak UI/UX yang presisi.',
        items: [
            { name: 'Blender 3D', level: 86, note: 'Modeling, Cycles Render, Keyframe Animation' },
            { name: 'UI/UX Prototyping', level: 84, note: 'Design systems, hierarchy & micro-interactions' },
            { name: 'Adobe Illustrator & Photoshop', level: 82, note: 'Aset visual, branding & texture editing' },
            { name: 'Chart.js Data Visualization', level: 85, note: 'KPI dashboard, line, radar & bar charts' },
        ],
    },
    {
        category: 'DevOps/Automation',
        accent: 'amber',
        gradient: 'from-amber-400 to-orange-500',
        description: 'Otomasi workflow bisnis, self-hosting server homelab, dan kolaborasi kode berbasis Git.',
        items: [
            { name: 'Git & GitHub', level: 86, note: 'Branching, commit hygiene & collaboration' },
            { name: 'Apps Script & AppSheet', level: 85, note: 'Otomasi operasional & form lapangan DT Furniture' },
            { name: 'n8n & AI Workflow (MCP)', level: 80, note: 'Multi-agent automation & webhook routing' },
            { name: 'TrueNAS SCALE & Tailscale', level: 80, note: 'Private cloud homelab & mesh VPN' },
        ],
    },
];

export const LANGUAGE_SKILLS = [
    {
        code: 'ID',
        name: 'Bahasa Indonesia',
        level: 100,
        status: 'Native',
        bar: 'from-emerald-400 to-teal-400',
        badge: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30',
        textColor: 'text-emerald-400',
        description:
            'Bahasa ibu. Fasih lisan dan tulisan formal maupun non-formal untuk presentasi bisnis, dokumentasi, serta kolaborasi tim.',
    },
    {
        code: 'AR',
        name: 'Bahasa Arab',
        level: 80,
        status: 'Aktif & Berpengalaman Mengajar',
        bar: 'from-cyan-400 to-sky-500',
        badge: 'bg-cyan-500/15 text-cyan-300 border-cyan-400/30',
        textColor: 'text-cyan-300',
        description:
            'Aktif dan didukung pengalaman nyata mengajar Bahasa Arab (PPL/Guru) di MTs Madaniyah Pasir Putih & SDIT Said Yusuf.',
    },
    {
        code: 'EN',
        name: 'Bahasa Inggris',
        level: 40,
        status: 'Basic • Terus Ditingkatkan',
        bar: 'from-amber-400 to-orange-500',
        badge: 'bg-amber-500/15 text-amber-300 border-amber-400/30',
        textColor: 'text-amber-300',
        description:
            'Basic / Membaca dokumentasi teknis — jujur sedang terus ditingkatkan secara bertahap lewat praktik dokumentasi, commit, dan reading teknis harian.',
    },
];
