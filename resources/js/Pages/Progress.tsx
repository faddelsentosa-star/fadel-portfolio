import React, { useMemo, useState } from 'react';
import { Head } from '@inertiajs/react';
import { motion } from 'framer-motion';
import {
    ArcElement,
    BarElement,
    CategoryScale,
    Chart as ChartJS,
    Filler,
    Legend,
    LineElement,
    LinearScale,
    PointElement,
    RadialLinearScale,
    Tooltip,
    type ChartOptions,
} from 'chart.js';
import { Bar, Line, Radar } from 'react-chartjs-2';
import { Activity, Clock, FolderCheck, Layers, TrendingUp } from 'lucide-react';
import { AnimatedCounter } from '@/Components/AnimatedCounter';
import { ScrollReveal } from '@/Components/ScrollReveal';
import { SpotlightCard } from '@/Components/SpotlightCard';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    RadialLinearScale,
    ArcElement,
    Filler,
    Tooltip,
    Legend
);

interface ProgressProps {
    projectCount: number;
}

type TrendFilter = 'Semua' | 'Coding & Web' | '3D & Desain' | 'AI & Sistem';

const TREND_LABELS = [
    '2024 Q1',
    '2024 Q2',
    '2024 Q3',
    '2024 Q4',
    '2025 Q1',
    '2025 Q2',
    '2025 Q3',
    '2025 Q4',
    '2026 Q1',
    '2026 Q2',
    '2026 Q3',
    '2026 Q4',
];

const TREND_SERIES: Record<
    Exclude<TrendFilter, 'Semua'>,
    { label: string; data: number[]; borderColor: string; backgroundColor: string }
> = {
    'Coding & Web': {
        label: 'Coding & Web (Laravel/React/TS)',
        data: [12, 24, 36, 48, 56, 65, 73, 79, 85, 89, 91, 94],
        borderColor: '#22D3EE',
        backgroundColor: 'rgba(34, 211, 238, 0.16)',
    },
    '3D & Desain': {
        label: '3D & Desain (Blender/Three.js/UI)',
        data: [18, 26, 35, 43, 52, 60, 68, 74, 80, 84, 86, 89],
        borderColor: '#8B5CF6',
        backgroundColor: 'rgba(139, 92, 246, 0.16)',
    },
    'AI & Sistem': {
        label: 'AI, Otomasi & Sistem (n8n/TrueNAS)',
        data: [6, 12, 20, 30, 40, 50, 60, 68, 75, 81, 85, 88],
        borderColor: '#34D399',
        backgroundColor: 'rgba(52, 211, 153, 0.15)',
    },
};

export default function Progress({ projectCount }: ProgressProps) {
    const [trendFilter, setTrendFilter] = useState<TrendFilter>('Semua');

    const lineData = useMemo(() => {
        const keys: Exclude<TrendFilter, 'Semua'>[] =
            trendFilter === 'Semua'
                ? ['Coding & Web', '3D & Desain', 'AI & Sistem']
                : [trendFilter];
        return {
            labels: TREND_LABELS,
            datasets: keys.map((key) => ({
                label: TREND_SERIES[key].label,
                data: TREND_SERIES[key].data,
                borderColor: TREND_SERIES[key].borderColor,
                backgroundColor: TREND_SERIES[key].backgroundColor,
                borderWidth: 2.5,
                tension: 0.38,
                fill: true,
                pointRadius: 3.5,
                pointHoverRadius: 6,
                pointBackgroundColor: TREND_SERIES[key].borderColor,
            })),
        };
    }, [trendFilter]);

    const lineOptions: ChartOptions<'line'> = useMemo(
        () => ({
            responsive: true,
            maintainAspectRatio: false,
            animation: { duration: 850, easing: 'easeOutQuart' },
            plugins: {
                legend: {
                    labels: { color: '#CBD5E1', font: { family: 'JetBrains Mono', size: 11 } },
                },
                tooltip: {
                    backgroundColor: 'rgba(11, 16, 29, 0.96)',
                    borderColor: 'rgba(34, 211, 238, 0.45)',
                    borderWidth: 1,
                    titleColor: '#22D3EE',
                    bodyColor: '#E2E8F0',
                    padding: 12,
                },
            },
            scales: {
                x: {
                    grid: { color: 'rgba(148, 163, 184, 0.08)' },
                    ticks: { color: '#94A3B8', font: { family: 'JetBrains Mono', size: 10 } },
                },
                y: {
                    min: 0,
                    max: 100,
                    grid: { color: 'rgba(148, 163, 184, 0.08)' },
                    ticks: {
                        color: '#94A3B8',
                        callback: (value) => `${value}%`,
                        font: { family: 'JetBrains Mono', size: 10 },
                    },
                },
            },
        }),
        []
    );

    const radarData = useMemo(
        () => ({
            labels: ['Backend', 'Frontend', 'UI/UX', '3D Modeling', 'Automation', 'System Analysis'],
            datasets: [
                {
                    label: 'Keseimbangan Kompetensi (%)',
                    data: [88, 86, 84, 86, 82, 85],
                    backgroundColor: 'rgba(34, 211, 238, 0.2)',
                    borderColor: '#22D3EE',
                    pointBackgroundColor: '#8B5CF6',
                    pointBorderColor: '#FFFFFF',
                    borderWidth: 2,
                },
            ],
        }),
        []
    );

    const radarOptions: ChartOptions<'radar'> = useMemo(
        () => ({
            responsive: true,
            maintainAspectRatio: false,
            animation: { duration: 850, easing: 'easeOutQuart' },
            plugins: {
                legend: {
                    labels: { color: '#CBD5E1', font: { family: 'JetBrains Mono', size: 11 } },
                },
                tooltip: {
                    backgroundColor: 'rgba(11, 16, 29, 0.96)',
                    borderColor: 'rgba(139, 92, 246, 0.45)',
                    borderWidth: 1,
                },
            },
            scales: {
                r: {
                    min: 0,
                    max: 100,
                    grid: { color: 'rgba(148, 163, 184, 0.14)' },
                    angleLines: { color: 'rgba(148, 163, 184, 0.14)' },
                    pointLabels: { color: '#E2E8F0', font: { family: 'Plus Jakarta Sans', size: 11 } },
                    ticks: { display: false, stepSize: 20 },
                },
            },
        }),
        []
    );

    const barData = useMemo(
        () => ({
            labels: ['2025 Q1', '2025 Q2', '2025 Q3', '2025 Q4', '2026 Q1', '2026 Q2', '2026 Q3', '2026 Q4'],
            datasets: [
                {
                    label: 'Modul & Proyek Selesai',
                    data: [2, 3, 4, 5, 6, 7, 8, 10],
                    backgroundColor: 'rgba(34, 211, 238, 0.78)',
                    borderRadius: 6,
                },
                {
                    label: 'Jam Eksplorasi (x20 Jam)',
                    data: [5, 6, 7, 8, 9, 10, 11, 13],
                    backgroundColor: 'rgba(139, 92, 246, 0.78)',
                    borderRadius: 6,
                },
            ],
        }),
        []
    );

    const barOptions: ChartOptions<'bar'> = useMemo(
        () => ({
            responsive: true,
            maintainAspectRatio: false,
            animation: { duration: 850, easing: 'easeOutQuart' },
            plugins: {
                legend: {
                    labels: { color: '#CBD5E1', font: { family: 'JetBrains Mono', size: 11 } },
                },
                tooltip: {
                    backgroundColor: 'rgba(11, 16, 29, 0.96)',
                    borderColor: 'rgba(34, 211, 238, 0.4)',
                    borderWidth: 1,
                },
            },
            scales: {
                x: {
                    grid: { display: false },
                    ticks: { color: '#94A3B8', font: { family: 'JetBrains Mono', size: 10 } },
                },
                y: {
                    grid: { color: 'rgba(148, 163, 184, 0.08)' },
                    ticks: { color: '#94A3B8', font: { family: 'JetBrains Mono', size: 10 } },
                },
            },
        }),
        []
    );

    return (
        <>
            <Head title="Progres" />

            <div className="mx-auto max-w-7xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
                    <div className="space-y-2">
                        <span className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-400">
                            Growth Analytics // 2024 — 2026
                        </span>
                        <h1 className="font-display text-3xl font-bold text-white sm:text-5xl">
                            Grafik Perkembangan
                        </h1>
                        <p className="max-w-2xl text-sm text-slate-400 sm:text-base">
                            Visualisasi data progres belajar, keseimbangan kompetensi lintas bidang, output proyek per kuartal, dan target berikutnya.
                        </p>
                    </div>
                    <span className="inline-flex w-fit items-center gap-2 rounded-xl border border-cyan-400/30 bg-cyan-500/10 px-4 py-2 font-mono text-xs text-cyan-300">
                        <Activity className="h-4 w-4" />
                        <span>Chart.js Interactive</span>
                    </span>
                </div>

                {/* 4 KPI Cards with Animated Count-Up */}
                <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 sm:gap-5">
                    <ScrollReveal delay={0.02}>
                        <SpotlightCard accent="cyan" className="h-full p-5 sm:p-6 transition-transform duration-300 hover:-translate-y-1">
                            <div className="mb-2 flex items-center justify-between text-cyan-300">
                                <span className="font-mono text-[10px] uppercase tracking-wider">Total Proyek</span>
                                <FolderCheck className="h-4 w-4" />
                            </div>
                            <p className="font-display text-3xl font-bold text-white sm:text-4xl">
                                <AnimatedCounter target={projectCount} suffix="+" />
                            </p>
                            <p className="mt-1 font-mono text-[11px] text-slate-400">Web, 3D &amp; Otomasi</p>
                        </SpotlightCard>
                    </ScrollReveal>

                    <ScrollReveal delay={0.07}>
                        <SpotlightCard accent="violet" className="h-full p-5 sm:p-6 transition-transform duration-300 hover:-translate-y-1">
                            <div className="mb-2 flex items-center justify-between text-violet-300">
                                <span className="font-mono text-[10px] uppercase tracking-wider">Tech Stack</span>
                                <Layers className="h-4 w-4" />
                            </div>
                            <p className="font-display text-3xl font-bold text-white sm:text-4xl">
                                <AnimatedCounter target={17} suffix="+" />
                            </p>
                            <p className="mt-1 font-mono text-[11px] text-slate-400">Tools &amp; Frameworks</p>
                        </SpotlightCard>
                    </ScrollReveal>

                    <ScrollReveal delay={0.12}>
                        <SpotlightCard accent="emerald" className="h-full p-5 sm:p-6 transition-transform duration-300 hover:-translate-y-1">
                            <div className="mb-2 flex items-center justify-between text-emerald-300">
                                <span className="font-mono text-[10px] uppercase tracking-wider">Jam Ngoding</span>
                                <Clock className="h-4 w-4" />
                            </div>
                            <p className="font-display text-3xl font-bold text-white sm:text-4xl">
                                <AnimatedCounter target={1480} suffix="+" />
                            </p>
                            <p className="mt-1 font-mono text-[11px] text-emerald-400">Eksplorasi &amp; Praktik</p>
                        </SpotlightCard>
                    </ScrollReveal>

                    <ScrollReveal delay={0.17}>
                        <SpotlightCard accent="amber" className="h-full p-5 sm:p-6 transition-transform duration-300 hover:-translate-y-1">
                            <div className="mb-2 flex items-center justify-between text-amber-300">
                                <span className="font-mono text-[10px] uppercase tracking-wider">Tahun Progres</span>
                                <TrendingUp className="h-4 w-4" />
                            </div>
                            <p className="font-display text-3xl font-bold text-white sm:text-4xl">
                                <AnimatedCounter target={3} suffix=" Thn" />
                            </p>
                            <p className="mt-1 font-mono text-[11px] text-amber-300">2024 → 2026</p>
                        </SpotlightCard>
                    </ScrollReveal>
                </div>

                {/* Main Line/Area Chart */}
                <ScrollReveal>
                <section className="glass-panel rounded-2xl p-6 sm:p-7 space-y-5">
                    <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                        <div>
                            <h2 className="font-display text-xl font-bold text-white">
                                Tren Peningkatan Skill (2024 — 2026)
                            </h2>
                            <p className="mt-1 text-xs text-slate-400">
                                Filter kategori untuk membandingkan pertumbuhan Coding &amp; Web, 3D &amp; Desain, serta AI &amp; Sistem.
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-2">
                            {(['Semua', 'Coding & Web', '3D & Desain', 'AI & Sistem'] as TrendFilter[]).map((tab) => {
                                const active = trendFilter === tab;
                                return (
                                    <button
                                        key={tab}
                                        type="button"
                                        onClick={() => setTrendFilter(tab)}
                                        className={`relative rounded-lg px-3.5 py-1.5 font-mono text-xs transition-colors ${
                                            active
                                                ? 'font-bold text-slate-950'
                                                : 'border border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/[0.08]'
                                        }`}
                                    >
                                        {active && (
                                            <motion.span
                                                layoutId="progressTrendPill"
                                                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                                                className="absolute inset-0 -z-10 rounded-lg bg-cyan-400 shadow-[0_0_16px_rgba(34,211,238,0.3)]"
                                            />
                                        )}
                                        {tab}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    <div className="relative h-[300px] sm:h-[360px] w-full">
                        <Line data={lineData} options={lineOptions} />
                    </div>
                </section>
                </ScrollReveal>

                {/* Radar & Bar Charts */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                    <ScrollReveal delay={0.04} className="lg:col-span-5">
                        <section className="glass-panel h-full rounded-2xl p-6 sm:p-7 space-y-4">
                            <div>
                                <h2 className="font-display text-lg font-bold text-white">
                                    Keseimbangan Kompetensi
                                </h2>
                                <p className="text-xs text-slate-400">
                                    Backend, Frontend, UI/UX, 3D Modeling, Automation &amp; System Analysis.
                                </p>
                            </div>
                            <div className="relative h-[300px] w-full">
                                <Radar data={radarData} options={radarOptions} />
                            </div>
                        </section>
                    </ScrollReveal>

                    <ScrollReveal delay={0.1} className="lg:col-span-7">
                        <section className="glass-panel h-full rounded-2xl p-6 sm:p-7 space-y-4">
                            <div>
                                <h2 className="font-display text-lg font-bold text-white">
                                    Output Proyek per Kuartal
                                </h2>
                                <p className="text-xs text-slate-400">
                                    Pertumbuhan jumlah modul, eksperimen, dan jam praktik tiap kuartal (2025–2026).
                                </p>
                            </div>
                            <div className="relative h-[300px] w-full">
                                <Bar data={barData} options={barOptions} />
                            </div>
                        </section>
                    </ScrollReveal>
                </div>

                {/* Growth Roadmap */}
                <ScrollReveal>
                <section className="space-y-4">
                    <h2 className="font-display text-2xl font-bold text-white">
                        Growth Roadmap — Target Berikutnya
                    </h2>
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                        <SpotlightCard accent="amber" className="p-6 space-y-2.5 transition-transform duration-300 hover:-translate-y-1">
                            <span className="inline-block rounded-lg border border-amber-400/30 bg-amber-500/15 px-2.5 py-1 font-mono text-[10px] text-amber-300">
                                Target Bahasa
                            </span>
                            <h3 className="font-display text-lg font-bold text-white">
                                Bahasa Inggris 40% → 75%
                            </h3>
                            <p className="text-xs leading-relaxed text-slate-400">
                                Disiplin membaca dokumentasi resmi Laravel/React/TypeScript, menulis commit teknis, dan meningkatkan komunikasi kerja tertulis.
                            </p>
                        </SpotlightCard>

                        <SpotlightCard accent="cyan" className="p-6 space-y-2.5 transition-transform duration-300 hover:-translate-y-1">
                            <span className="inline-block rounded-lg border border-cyan-400/30 bg-cyan-500/15 px-2.5 py-1 font-mono text-[10px] text-cyan-300">
                                Target Engineering
                            </span>
                            <h3 className="font-display text-lg font-bold text-white">
                                Production-Grade Full-Stack
                            </h3>
                            <p className="text-xs leading-relaxed text-slate-400">
                                Memperdalam automated testing, CI/CD, optimasi query MySQL skala besar, dan praktik clean architecture di proyek produksi.
                            </p>
                        </SpotlightCard>

                        <SpotlightCard accent="violet" className="p-6 space-y-2.5 transition-transform duration-300 hover:-translate-y-1">
                            <span className="inline-block rounded-lg border border-violet-400/30 bg-violet-500/15 px-2.5 py-1 font-mono text-[10px] text-violet-300">
                                Target Riset
                            </span>
                            <h3 className="font-display text-lg font-bold text-white">
                                Web 3D &amp; Multi-Agent AI
                            </h3>
                            <p className="text-xs leading-relaxed text-slate-400">
                                Menggabungkan model Blender 3D interaktif ke WebGL (Three.js) serta memperluas workflow n8n &amp; MCP untuk efisiensi bisnis.
                            </p>
                        </SpotlightCard>
                    </div>
                </section>
                </ScrollReveal>
            </div>
        </>
    );
}
