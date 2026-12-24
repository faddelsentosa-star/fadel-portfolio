import React, { useMemo, useRef, useState } from 'react';
import { Head } from '@inertiajs/react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { CheckCircle2, MapPin } from 'lucide-react';
import { ScrollReveal } from '@/Components/ScrollReveal';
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

const ringColor: Record<string, string> = {
    cyan: 'bg-cyan-400/50',
    violet: 'bg-violet-400/50',
    emerald: 'bg-emerald-400/50',
    amber: 'bg-amber-400/50',
};

export default function ExperiencePage({ experiences }: ExperienceProps) {
    const [activeFilter, setActiveFilter] = useState<FilterValue>('Semua');
    const timelineRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: timelineRef,
        offset: ['start 80%', 'end 60%'],
    });
    const lineScaleY = useSpring(scrollYProgress, {
        stiffness: 180,
        damping: 30,
        restDelta: 0.001,
    });

    const filtered = useMemo(() => {
        if (activeFilter === 'Semua') return experiences;
        return experiences.filter((item) => item.category === activeFilter);
    }, [experiences, activeFilter]);

    return (
        <>
            <Head title="Pengalaman" />

            <div className="mx-auto max-w-5xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
                <ScrollReveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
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
                                    className={`relative rounded-xl px-4 py-2 font-mono text-xs transition-colors ${
                                        active
                                            ? 'font-bold text-slate-950'
                                            : 'border border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/[0.08]'
                                    }`}
                                >
                                    {active && (
                                        <motion.span
                                            layoutId="experienceFilterPill"
                                            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                                            className="absolute inset-0 -z-10 rounded-xl bg-cyan-400 shadow-[0_0_16px_rgba(34,211,238,0.3)]"
                                        />
                                    )}
                                    {filter}
                                </button>
                            );
                        })}
                    </div>
                </ScrollReveal>

                {/* Scroll-Driven Animated Vertical Timeline */}
                <div ref={timelineRef} className="relative space-y-7 pl-6 sm:pl-10">
                    {/* Static track */}
                    <div
                        aria-hidden="true"
                        className="absolute top-2 bottom-2 left-0 w-0.5 rounded-full bg-white/10"
                    />
                    {/* Animated drawn progress line */}
                    <motion.div
                        aria-hidden="true"
                        style={{ scaleY: lineScaleY }}
                        className="absolute top-2 bottom-2 left-0 w-0.5 origin-top rounded-full bg-gradient-to-b from-cyan-400 via-violet-400 to-emerald-400 shadow-[0_0_14px_rgba(34,211,238,0.5)]"
                    />

                    <AnimatePresence mode="popLayout">
                        {filtered.map((item, idx) => {
                            const slideFrom = idx % 2 === 0 ? -24 : 24;
                            return (
                                <motion.div
                                    key={item.id}
                                    layout
                                    initial={{ opacity: 0, x: slideFrom, y: 12 }}
                                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.96, y: -10 }}
                                    viewport={{ once: true, amount: 'some' }}
                                    transition={{
                                        duration: 0.42,
                                        delay: Math.min(idx * 0.06, 0.3),
                                        ease: [0.22, 1, 0.36, 1],
                                    }}
                                    className="relative"
                                >
                                    {/* Pulsing Timeline Node */}
                                    <span
                                        aria-hidden="true"
                                        className="absolute -left-[30px] sm:-left-[46px] top-6 flex h-3.5 w-3.5 items-center justify-center"
                                    >
                                        <span
                                            className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-60 ${
                                                ringColor[item.accent_color] || ringColor.cyan
                                            }`}
                                        />
                                        <span
                                            className={`relative h-3.5 w-3.5 rounded-full border-2 border-[#05070D] ${
                                                dotColor[item.accent_color] || dotColor.cyan
                                            }`}
                                        />
                                    </span>

                                    <SpotlightCard
                                        accent={item.accent_color || 'cyan'}
                                        className="p-6 sm:p-7 transition-transform duration-300 hover:-translate-y-1"
                                    >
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
                                                    {item.highlights.map((hl, hlIdx) => (
                                                        <li
                                                            key={hlIdx}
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
                            );
                        })}
                    </AnimatePresence>
                </div>
            </div>
        </>
    );
}
