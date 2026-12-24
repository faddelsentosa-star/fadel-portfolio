import React, { useMemo, useState } from 'react';
import { Head } from '@inertiajs/react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, FileDown, Search } from 'lucide-react';
import { ProjectDetailModal } from '@/Components/ProjectDetailModal';
import { SpotlightCard } from '@/Components/SpotlightCard';
import type { Project } from '@/types/portfolio';

interface ProjectsProps {
    projects: Project[];
}

const CATEGORIES = ['All', 'Web Full-Stack', '3D & Visual', 'System/Automation'] as const;
type CategoryFilter = (typeof CATEGORIES)[number];

const badgeStyles: Record<string, string> = {
    cyan: 'border-cyan-400/30 bg-cyan-500/15 text-cyan-300',
    violet: 'border-violet-400/30 bg-violet-500/15 text-violet-300',
    emerald: 'border-emerald-400/30 bg-emerald-500/15 text-emerald-300',
    amber: 'border-amber-400/30 bg-amber-500/15 text-amber-300',
};

export default function Projects({ projects }: ProjectsProps) {
    const [activeCat, setActiveCat] = useState<CategoryFilter>('All');
    const [search, setSearch] = useState('');
    const [selected, setSelected] = useState<Project | null>(null);

    const filtered = useMemo(() => {
        const q = search.trim().toLowerCase();
        return projects.filter((proj) => {
            const matchCat = activeCat === 'All' || proj.category === activeCat;
            const matchQuery =
                !q ||
                proj.title.toLowerCase().includes(q) ||
                proj.summary.toLowerCase().includes(q) ||
                proj.tech_stack.some((t) => t.toLowerCase().includes(q));
            return matchCat && matchQuery;
        });
    }, [projects, activeCat, search]);

    return (
        <>
            <Head title="Proyek" />

            <div className="mx-auto max-w-7xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
                <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                    <div className="space-y-2">
                        <span className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-400">
                            Portofolio Karya // Studi Kasus &amp; PDF
                        </span>
                        <h1 className="font-display text-3xl font-bold text-white sm:text-5xl">
                            Semua Proyek
                        </h1>
                        <p className="max-w-2xl text-sm text-slate-400">
                            Klik kartu proyek untuk membaca studi kasus lengkap (Masalah, Analisis, Proses, Solusi, Kelebihan &amp; Kekurangan, Dampak) atau unduh versi PDF secara langsung.
                        </p>
                    </div>

                    <div className="relative w-full lg:w-72">
                        <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Cari judul atau tech stack..."
                            className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-2.5 pr-4 pl-10 text-xs text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400/40"
                        />
                    </div>
                </div>

                {/* Category Filters */}
                <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter kategori proyek">
                    {CATEGORIES.map((cat) => {
                        const active = activeCat === cat;
                        return (
                            <button
                                key={cat}
                                type="button"
                                role="tab"
                                aria-selected={active}
                                onClick={() => setActiveCat(cat)}
                                className={`relative rounded-xl px-4 py-2 font-mono text-xs transition-colors ${
                                    active
                                        ? 'font-bold text-slate-950'
                                        : 'border border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/[0.08]'
                                }`}
                            >
                                {active && (
                                    <motion.span
                                        layoutId="projectCategoryPill"
                                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                                        className="absolute inset-0 -z-10 rounded-xl bg-cyan-400 shadow-[0_0_16px_rgba(34,211,238,0.3)]"
                                    />
                                )}
                                {cat}
                            </button>
                        );
                    })}
                </div>

                {/* Projects Grid */}
                {filtered.length === 0 ? (
                    <div className="glass-panel rounded-2xl py-16 text-center space-y-2">
                        <p className="font-display text-lg font-bold text-white">Proyek tidak ditemukan</p>
                        <p className="text-xs text-slate-400">
                            Coba ganti kata kunci pencarian atau pilih kategori &ldquo;All&rdquo;.
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                        <AnimatePresence mode="popLayout">
                            {filtered.map((project, idx) => (
                                <motion.div
                                    key={project.id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.95, y: 14 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.95, y: -10 }}
                                    transition={{
                                        duration: 0.28,
                                        delay: Math.min(idx * 0.04, 0.24),
                                        ease: [0.22, 1, 0.36, 1],
                                    }}
                                >
                                    <SpotlightCard
                                        accent={project.accent_color || 'cyan'}
                                        onClick={() => setSelected(project)}
                                        role="button"
                                        tabIndex={0}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === ' ') {
                                                e.preventDefault();
                                                setSelected(project);
                                            }
                                        }}
                                        className="group h-full cursor-pointer p-6 transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                                    >
                                        <div className="flex h-full flex-col justify-between gap-4">
                                            <div className="space-y-3">
                                                <div className="flex items-center justify-between gap-2">
                                                    <span
                                                        className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] ${
                                                            badgeStyles[project.accent_color] || badgeStyles.cyan
                                                        }`}
                                                    >
                                                        {project.category}
                                                    </span>
                                                    <span className="inline-flex items-center gap-1 font-mono text-[10px] text-slate-400">
                                                        {project.project_year || project.year}
                                                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-300" />
                                                    </span>
                                                </div>

                                                <h2 className="font-display text-lg font-bold text-white transition-colors group-hover:text-cyan-300">
                                                    {project.title}
                                                </h2>
                                                <p className="text-xs sm:text-sm leading-relaxed text-slate-400">
                                                    {project.summary}
                                                </p>
                                            </div>

                                            <div className="space-y-3 pt-2">
                                                <div className="flex flex-wrap gap-1.5">
                                                    {project.tech_stack.map((tech) => (
                                                        <span
                                                            key={tech}
                                                            className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-slate-300"
                                                        >
                                                            {tech}
                                                        </span>
                                                    ))}
                                                </div>

                                                <div className="flex items-center justify-between border-t border-white/[0.08] pt-3">
                                                    <span className="font-mono text-[10px] text-cyan-300 group-hover:underline">
                                                        Baca Studi Kasus →
                                                    </span>
                                                    <a
                                                        href={`/projects/${project.slug}/export-pdf`}
                                                        onClick={(e) => e.stopPropagation()}
                                                        title={`Unduh PDF Studi Kasus ${project.title}`}
                                                        className="inline-flex items-center gap-1 rounded-lg border border-cyan-400/30 bg-cyan-500/10 px-2.5 py-1 font-mono text-[10px] text-cyan-200 transition-colors hover:bg-cyan-500/20"
                                                    >
                                                        <FileDown className="h-3 w-3" />
                                                        <span>PDF</span>
                                                    </a>
                                                </div>
                                            </div>
                                        </div>
                                    </SpotlightCard>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                )}
            </div>

            <ProjectDetailModal project={selected} onClose={() => setSelected(null)} />
        </>
    );
}
