import React, { useMemo, useState } from 'react';
import { Head } from '@inertiajs/react';
import { AnimatePresence, motion } from 'framer-motion';
import { Box, Code2, Layout, Server, Sparkles } from 'lucide-react';
import { AnimatedCounter } from '@/Components/AnimatedCounter';
import { ScrollReveal } from '@/Components/ScrollReveal';
import { SpotlightCard } from '@/Components/SpotlightCard';
import { LANGUAGE_SKILLS, SKILL_GROUPS, type SkillCategory } from '@/data/portfolioData';

const FILTERS: ('Semua' | SkillCategory)[] = [
    'Semua',
    'Backend',
    'Frontend',
    '3D & Design',
    'DevOps/Automation',
];

const iconMap: Record<SkillCategory, React.ComponentType<{ className?: string }>> = {
    Backend: Code2,
    Frontend: Layout,
    '3D & Design': Box,
    'DevOps/Automation': Server,
};

export default function Skills() {
    const [activeFilter, setActiveFilter] = useState<'Semua' | SkillCategory>('Semua');

    const visibleGroups = useMemo(() => {
        if (activeFilter === 'Semua') return SKILL_GROUPS;
        return SKILL_GROUPS.filter((group) => group.category === activeFilter);
    }, [activeFilter]);

    return (
        <>
            <Head title="Skill" />

            <div className="mx-auto max-w-7xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
                <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                    <div className="space-y-2">
                        <span className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-400">
                            Kompetensi Teknis
                        </span>
                        <h1 className="font-display text-3xl font-bold text-white sm:text-5xl">
                            Skill &amp; Tech Stack
                        </h1>
                        <p className="max-w-2xl text-sm text-slate-400 sm:text-base">
                            Kombinasi Backend, Frontend (termasuk Bootstrap pada proyek klasik &amp; Tailwind CSS sebagai engine utama), 3D Modeling, serta Otomasi &amp; Self-Hosted Infrastructure.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter kategori skill">
                        {FILTERS.map((cat) => {
                            const active = activeFilter === cat;
                            return (
                                <button
                                    key={cat}
                                    type="button"
                                    role="tab"
                                    aria-selected={active}
                                    onClick={() => setActiveFilter(cat)}
                                    className={`relative rounded-xl px-3.5 py-2 font-mono text-xs transition-colors ${
                                        active
                                            ? 'font-bold text-slate-950'
                                            : 'border border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/[0.08]'
                                    }`}
                                >
                                    {active && (
                                        <motion.span
                                            layoutId="skillFilterPill"
                                            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                                            className="absolute inset-0 -z-10 rounded-xl bg-cyan-400 shadow-[0_0_16px_rgba(34,211,238,0.3)]"
                                        />
                                    )}
                                    {cat}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Technical Skill Categories Grid */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    <AnimatePresence mode="popLayout">
                    {visibleGroups.map((group, groupIdx) => {
                        const Icon = iconMap[group.category];
                        return (
                            <motion.div
                                key={group.category}
                                layout
                                initial={{ opacity: 0, y: 16 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.96 }}
                                transition={{ duration: 0.3, delay: Math.min(groupIdx * 0.05, 0.2) }}
                            >
                            <SpotlightCard accent={group.accent} className="h-full p-6 sm:p-7 transition-transform duration-300 hover:-translate-y-1">
                                <div className="space-y-5">
                                    <div className="flex items-start gap-3">
                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-cyan-300">
                                            <Icon className="h-5 w-5" />
                                        </div>
                                        <div>
                                            <h2 className="font-display text-lg font-bold text-white">
                                                {group.category}
                                            </h2>
                                            <p className="text-xs text-slate-400">{group.description}</p>
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        {group.items.map((skill) => (
                                            <div key={skill.name} className="space-y-1.5">
                                                <div className="flex items-center justify-between gap-2 text-xs sm:text-sm">
                                                    <span className="font-medium text-slate-100">
                                                        {skill.name}
                                                    </span>
                                                    <span className="font-mono text-cyan-300 tabular-nums">
                                                        <AnimatedCounter target={skill.level} suffix="%" />
                                                    </span>
                                                </div>
                                                <div className="h-2 overflow-hidden rounded-full bg-white/[0.08]">
                                                    <motion.div
                                                        initial={{ width: 0 }}
                                                        whileInView={{ width: `${skill.level}%` }}
                                                        viewport={{ once: true, amount: 'some' }}
                                                        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                                                        className={`h-full rounded-full bg-gradient-to-r ${group.gradient}`}
                                                    />
                                                </div>
                                                <p className="font-mono text-[10px] text-slate-500">
                                                    {skill.note}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </SpotlightCard>
                            </motion.div>
                        );
                    })}
                    </AnimatePresence>
                </div>

                {/* Dedicated Honest Language Section */}
                <ScrollReveal>
                <section className="glass-panel rounded-3xl border border-cyan-400/25 p-7 sm:p-9 space-y-6">
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                        <div>
                            <span className="font-mono text-xs uppercase tracking-[0.22em] text-emerald-400">
                                Transparansi &amp; Growth Mindset
                            </span>
                            <h2 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
                                Kemampuan Bahasa
                            </h2>
                        </div>
                        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-violet-400/35 bg-violet-500/15 px-3.5 py-1.5 font-mono text-xs text-violet-200">
                            <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
                            <span>Honest Self-Assessment • Always Growing</span>
                        </span>
                    </div>

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                        {LANGUAGE_SKILLS.map((lang, langIdx) => (
                            <motion.div
                                key={lang.code}
                                initial={{ opacity: 0, y: 14 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 'some' }}
                                transition={{ duration: 0.35, delay: langIdx * 0.08 }}
                                className="space-y-3 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-transform duration-300 hover:-translate-y-1 hover:border-cyan-400/30"
                            >
                                <div className="flex items-center justify-between gap-2">
                                    <div className="flex items-center gap-2.5">
                                        <span
                                            className={`rounded-lg border px-2 py-0.5 font-mono text-xs font-bold ${lang.badge}`}
                                        >
                                            {lang.code}
                                        </span>
                                        <h3 className="font-display text-base font-bold text-white">
                                            {lang.name}
                                        </h3>
                                    </div>
                                    <span className={`font-mono text-lg font-bold tabular-nums ${lang.textColor}`}>
                                        <AnimatedCounter target={lang.level} suffix="%" />
                                    </span>
                                </div>

                                <div className="h-2.5 overflow-hidden rounded-full bg-white/[0.08]">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        whileInView={{ width: `${lang.level}%` }}
                                        viewport={{ once: true, amount: 'some' }}
                                        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                                        className={`h-full rounded-full bg-gradient-to-r ${lang.bar}`}
                                    />
                                </div>

                                <p className="font-mono text-[11px] font-semibold text-slate-200">
                                    {lang.status}
                                </p>
                                <p className="text-xs leading-relaxed text-slate-400">
                                    {lang.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </section>
                </ScrollReveal>
            </div>
        </>
    );
}
