import React, { useMemo, useState } from 'react';
import { Head } from '@inertiajs/react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, MapPin } from 'lucide-react';
import { SpotlightCard } from '@/Components/SpotlightCard';
import type { Experience } from '@/types/portfolio';

interface ExperienceProps {
    experiences: Experience[];
}

const FILTERS = ['Semua', 'Kerja', 'Pendidikan', 'Proyek Mandiri'] as const;
type FilterValue = (typeof FILTERS)[number];

const dotColor: Record<string, string> = {
    cyan: 'bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.85)]',
    violet: 'bg-violet-400 shadow-[0_0_12px_rgba(139,92,246,0.85)]',
    emerald: 'bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.85)]',
    amber: 'bg-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.85)]',
};

export default function ExperiencePage({ experiences }: ExperienceProps) {
    const [activeFilter, setActiveFilter] = useState<FilterValue>('Semua');

    const filtered = useMemo(() => {
        if (activeFilter === 'Semua') return experiences;
        return experiences.filter((item) => item.category === activeFilter);
    }, [experiences, activeFilter]);

    return (
        <>
            <Head title="Pengalaman" />

            <div className="mx-auto max-w-5xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
                <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                    <div className="space-y-2">
                        <span className="font-mono text-xs uppercase tracking-[0.22em] text-violet-400">
                            Timeline Interaktif
                        </span>
                        <h1 className="font-display text-3xl font-bold text-white sm:text-5xl">
                            Pengalaman &amp; Pendidikan
                        </h1>
                        <p className="max-w-xl text-sm text-slate-400">
                            Perpaduan pengalaman kerja lapangan, mengajar, berwirausaha, pendidikan S1 Sistem Informasi UNPAM, dan proyek mandiri.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter pengalaman">
                        {FILTERS.map((filter) => {
                            const active = activeFilter === filter;
                            return (
                                <button
                                    key={filter}
                                    type="button"
                                    role="tab"
                                    aria-selected={active}
                                    onClick={() => setActiveFilter(filter)}
                                    className={`rounded-xl px-4 py-2 font-mono text-xs transition-all ${
                                        active
                                            ? 'bg-cyan-400 font-bold text-slate-950 shadow-[0_0_16px_rgba(34,211,238,0.3)]'
                                            : 'border border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/[0.08]'
                                    }`}
                                >
                                    {filter}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Vertical Timeline */}
                <div className="relative space-y-7 border-l-2 border-cyan-500/30 pl-6 sm:pl-9">
                    <AnimatePresence mode="popLayout">
                        {filtered.map((item) => (
                            <motion.div
                                key={item.id}
                                layout
                                initial={{ opacity: 0, y: 16 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -12 }}
                                transition={{ duration: 0.28 }}
                                className="relative"
                            >
                                <span
                                    aria-hidden="true"
                                    className={`absolute -left-[31px] sm:-left-[43px] top-6 h-3.5 w-3.5 rounded-full border-2 border-[#05070D] ${
                                        dotColor[item.accent_color] || dotColor.cyan
                                    }`}
                                />
                                <SpotlightCard accent={item.accent_color || 'cyan'} className="p-6 sm:p-7">
                                    <div className="space-y-4">
                                        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                                            <span className="rounded-lg border border-cyan-400/25 bg-cyan-500/10 px-2.5 py-1 text-cyan-300">
                                                {item.period}
                                            </span>
                                            <div className="flex items-center gap-3 text-slate-400">
                                                {item.location && (
                                                    <span className="inline-flex items-center gap-1">
                                                        <MapPin className="h-3 w-3 text-violet-400" />
                                                        {item.location}
                                                    </span>
                                                )}
                                                <span className="rounded-md bg-white/[0.05] px-2 py-0.5 text-slate-300">
                                                    {item.category}
                                                </span>
                                            </div>
                                        </div>

                                        <div>
                                            <h2 className="font-display text-xl font-bold text-white">
                                                {item.title}
                                            </h2>
                                            <p className="mt-0.5 font-mono text-xs text-violet-300">
                                                {item.organization}
                                            </p>
                                        </div>

                                        <p className="text-sm leading-relaxed text-slate-300">
                                            {item.description}
                                        </p>

                                        {item.highlights.length > 0 && (
                                            <ul className="space-y-1.5">
                                                {item.highlights.map((hl, idx) => (
                                                    <li
                                                        key={idx}
                                                        className="flex items-start gap-2 text-xs text-slate-400"
                                                    >
                                                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                                                        <span>{hl}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}

                                        <div className="flex flex-wrap gap-1.5 pt-1">
                                            {item.tags.map((tag) => (
                                                <span
                                                    key={tag}
                                                    className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-slate-300"
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </SpotlightCard>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>
        </>
    );
}
