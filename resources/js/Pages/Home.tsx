import React, { useEffect, useState } from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import { motion } from 'framer-motion';
import {
    ArrowRight,
    ArrowUpRight,
    Briefcase,
    Eye,
    FileText,
    FolderGit2,
    ShieldCheck,
    Sparkles,
    Target,
} from 'lucide-react';
import { AnimatedCounter } from '@/Components/AnimatedCounter';
import { CyberCore3D } from '@/Components/CyberCore3D';
import { GithubHeatmap } from '@/Components/GithubHeatmap';
import { ProfileAvatar } from '@/Components/ProfileAvatar';
import { ProjectDetailModal } from '@/Components/ProjectDetailModal';
import { ScrollReveal } from '@/Components/ScrollReveal';
import { SpotlightCard } from '@/Components/SpotlightCard';
import { TechMarquee } from '@/Components/TechMarquee';
import { useUi } from '@/Contexts/UiContext';
import type { Experience, Project, SharedPageProps } from '@/types/portfolio';

interface HomeProps {
    featuredProjects: Project[];
    featuredExperiences: Experience[];
    stats: {
        projectCount: number;
        experienceCount: number;
        techCount: number;
    };
}

const ROLES = [
    'Full-Stack Web Developer',
    'Information Systems Student',
    '3D & Automation Builder',
];

const accentBadge: Record<string, string> = {
    cyan: 'border-cyan-400/30 bg-cyan-500/15 text-cyan-300',
    violet: 'border-violet-400/30 bg-violet-500/15 text-violet-300',
    emerald: 'border-emerald-400/30 bg-emerald-500/15 text-emerald-300',
    amber: 'border-amber-400/30 bg-amber-500/15 text-amber-300',
};

export default function Home({ featuredProjects, featuredExperiences, stats }: HomeProps) {
    const { props } = usePage<SharedPageProps>();
    const { openCvModal } = useUi();
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const [roleText, setRoleText] = useState(ROLES[0]);
    const avatarUrl = props.profile?.avatar_url;

    useEffect(() => {
        let cancelled = false;
        let timerId = 0;
        let roleIdx = 0;
        let charIdx = ROLES[0].length;
        let deleting = true;

        const schedule = (fn: () => void, ms: number) => {
            timerId = window.setTimeout(() => {
                if (!cancelled) fn();
            }, ms);
        };

        const tick = () => {
            const current = ROLES[roleIdx];
            if (deleting) {
                charIdx--;
                setRoleText(current.slice(0, Math.max(0, charIdx)));
                if (charIdx <= 0) {
                    deleting = false;
                    roleIdx = (roleIdx + 1) % ROLES.length;
                    schedule(tick, 320);
                    return;
                }
                schedule(tick, 38);
            } else {
                charIdx++;
                setRoleText(current.slice(0, charIdx));
                if (charIdx >= current.length) {
                    deleting = true;
                    schedule(tick, 1650);
                    return;
                }
                schedule(tick, 68);
            }
        };

        schedule(tick, 650);

        return () => {
            cancelled = true;
            window.clearTimeout(timerId);
        };
    }, []);

    return (
        <>
            <Head title="Beranda" />

            {/* 1. Hero Section */}
            <section className="mx-auto max-w-7xl px-4 pt-10 pb-14 sm:px-6 lg:px-8 lg:pt-14 lg:pb-16">
                <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
                    <div className="space-y-6 lg:col-span-6">
                        <motion.div
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.45 }}
                            className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-1.5 font-mono text-xs text-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.16)]"
                        >
                            <Sparkles className="h-3.5 w-3.5 animate-pulse" />
                            <span>Welcome to My Digital Space</span>
                        </motion.div>

                        {/* Compact Hero Profile Card + Heading */}
                        <motion.div
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.06 }}
                            className="space-y-4"
                        >
                            <div className="inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-2 pr-4 backdrop-blur-md">
                                <ProfileAvatar
                                    src={avatarUrl}
                                    alt="Muhammad Fadel Sentosa"
                                    className="h-12 w-12 shrink-0 rounded-xl border border-cyan-400/40"
                                    fallbackClassName="text-base"
                                />
                                <div className="min-w-0">
                                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-cyan-300">
                                        FADEL.DEV
                                    </p>
                                    <p className="flex items-center gap-1.5 text-xs text-slate-300">
                                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                        <span>Parung, Bogor • S1 Sistem Informasi UNPAM</span>
                                    </p>
                                </div>
                            </div>

                            <h1 className="font-display text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl xl:text-[3.6rem]">
                                Muhammad Fadel{' '}
                                <span className="animate-gradient-text bg-gradient-to-r from-cyan-300 via-sky-400 to-violet-400 bg-clip-text text-transparent">
                                    Sentosa
                                </span>
                            </h1>
                        </motion.div>

                        {/* Typewriter Role */}
                        <div className="flex w-fit items-center gap-2 rounded-xl border border-white/[0.09] bg-white/[0.03] px-4 py-2.5 font-mono text-sm sm:text-base text-cyan-300">
                            <span className="text-violet-400">&gt;_</span>
                            <span className="min-h-[1.4em]">{roleText}</span>
                            <span className="typewriter-cursor" aria-hidden="true" />
                        </div>

                        <p className="max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
                            Membangun aplikasi web full-stack modern dengan Laravel 12, React &amp; TypeScript, merancang sistem otomasi bisnis yang rapi, serta menghadirkan visualisasi 3D interaktif menggunakan Blender 3D dan Three.js.
                        </p>

                        {/* CTAs */}
                        <div className="flex flex-wrap items-center gap-3.5 pt-1">
                            <Link
                                href="/proyek"
                                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 px-6 py-3 text-sm font-bold text-slate-950 shadow-[0_0_24px_rgba(34,211,238,0.3)] transition-all hover:scale-[1.02] hover:shadow-[0_0_32px_rgba(139,92,246,0.45)] active:scale-95"
                            >
                                <FolderGit2 className="h-4 w-4" />
                                <span>Lihat Proyek</span>
                                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                            </Link>

                            <button
                                type="button"
                                onClick={openCvModal}
                                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white transition-all hover:border-cyan-400/40 hover:bg-white/[0.08] active:scale-95"
                            >
                                <FileText className="h-4 w-4 text-cyan-400" />
                                <span>Preview CV</span>
                            </button>
                        </div>

                        {/* Quick Stats Row */}
                        <div className="grid grid-cols-3 gap-3 pt-2 max-w-md">
                            <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] px-3.5 py-2.5 transition-colors hover:border-cyan-400/30">
                                <p className="font-display text-xl font-bold text-white">
                                    <AnimatedCounter target={stats.projectCount} />
                                </p>
                                <p className="font-mono text-[10px] text-slate-400">Proyek DB</p>
                            </div>
                            <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] px-3.5 py-2.5 transition-colors hover:border-violet-400/30">
                                <p className="font-display text-xl font-bold text-white">
                                    <AnimatedCounter target={stats.techCount} suffix="+" />
                                </p>
                                <p className="font-mono text-[10px] text-slate-400">Tech Stack</p>
                            </div>
                            <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] px-3.5 py-2.5 transition-colors hover:border-emerald-400/30">
                                <p className="font-display text-xl font-bold text-emerald-400">Open</p>
                                <p className="font-mono text-[10px] text-slate-400">To Work</p>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Interactive Three.js 3D Cyber-Core */}
                    <div className="lg:col-span-6">
                        <CyberCore3D />
                    </div>
                </div>
            </section>

            {/* 2. Draggable Non-Clickable Tech Stack Marquee */}
            <TechMarquee />

            {/* 3. Tentang Saya (Visi, Misi, Prinsip Kerja) */}
            <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
                <ScrollReveal className="mx-auto mb-12 max-w-2xl text-center space-y-2.5">
                    <span className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-400">
                        01 // Fondasi &amp; Nilai
                    </span>
                    <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
                        Visi, Misi &amp; Prinsip Kerja
                    </h2>
                    <p className="text-sm leading-relaxed text-slate-400 sm:text-base">
                        Teknologi terbaik lahir dari kode yang terstruktur, empati terhadap proses bisnis lapangan, dan keberanian untuk terus belajar.
                    </p>
                </ScrollReveal>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                    <ScrollReveal delay={0.04}>
                        <SpotlightCard accent="cyan" className="h-full p-7 transition-transform duration-300 hover:-translate-y-1">
                            <div className="space-y-4">
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/15 text-cyan-300">
                                    <Eye className="h-5 w-5" />
                                </div>
                                <h3 className="font-display text-xl font-bold text-white">Visi</h3>
                                <p className="text-sm leading-relaxed text-slate-400">
                                    Menjadi pengembang sistem informasi dan kreator digital yang menghadirkan solusi efisien, modern, serta berdampak nyata bagi operasional bisnis maupun masyarakat.
                                </p>
                            </div>
                        </SpotlightCard>
                    </ScrollReveal>

                    <ScrollReveal delay={0.1}>
                        <SpotlightCard accent="violet" className="h-full p-7 transition-transform duration-300 hover:-translate-y-1">
                            <div className="space-y-4">
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-400/30 bg-violet-500/15 text-violet-300">
                                    <Target className="h-5 w-5" />
                                </div>
                                <h3 className="font-display text-xl font-bold text-white">Misi</h3>
                                <p className="text-sm leading-relaxed text-slate-400">
                                    Mengintegrasikan pengembangan web full-stack, otomasi alur kerja, dan visual 3D agar proses kerja lebih cepat, terukur, dan profesional.
                                </p>
                            </div>
                        </SpotlightCard>
                    </ScrollReveal>

                    <ScrollReveal delay={0.16}>
                        <SpotlightCard accent="emerald" className="h-full p-7 transition-transform duration-300 hover:-translate-y-1">
                            <div className="space-y-4">
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-500/15 text-emerald-300">
                                    <ShieldCheck className="h-5 w-5" />
                                </div>
                                <h3 className="font-display text-xl font-bold text-white">Prinsip Kerja</h3>
                                <ul className="space-y-2 text-sm text-slate-400">
                                    <li className="flex items-center gap-2">
                                        <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                                        <span>Arsitektur rapi &amp; terukur</span>
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
                                        <span>Jujur, adaptif &amp; terus bertumbuh</span>
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                                        <span>Berorientasi pada solusi nyata</span>
                                    </li>
                                </ul>
                            </div>
                        </SpotlightCard>
                    </ScrollReveal>
                </div>
            </section>

            {/* 4. Highlight Proyek & Pengalaman Kerja */}
            <section className="mx-auto max-w-7xl space-y-20 px-4 pb-16 sm:px-6 lg:px-8">
                {/* Featured Projects */}
                <div>
                    <ScrollReveal className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                        <div>
                            <span className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-400">
                                02 // Karya Pilihan
                            </span>
                            <h2 className="mt-1 font-display text-3xl font-bold text-white">
                                Highlight Proyek
                            </h2>
                        </div>
                        <Link
                            href="/proyek"
                            className="group inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 hover:text-cyan-200"
                        >
                            <span>Lihat Semua Proyek</span>
                            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                    </ScrollReveal>

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                        {featuredProjects.map((project, idx) => (
                            <ScrollReveal key={project.id} delay={idx * 0.06}>
                                <SpotlightCard
                                    accent={project.accent_color || 'cyan'}
                                    onClick={() => setSelectedProject(project)}
                                    role="button"
                                    tabIndex={0}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' || e.key === ' ') {
                                            e.preventDefault();
                                            setSelectedProject(project);
                                        }
                                    }}
                                    className="group h-full cursor-pointer p-6 transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                                >
                                    <div className="flex h-full flex-col justify-between gap-4">
                                        <div className="space-y-3">
                                            <div className="flex items-center justify-between gap-2">
                                                <span
                                                    className={`rounded-full border px-3 py-0.5 font-mono text-[11px] ${
                                                        accentBadge[project.accent_color] || accentBadge.cyan
                                                    }`}
                                                >
                                                    {project.category}
                                                </span>
                                                <span className="rounded-lg bg-white/[0.04] p-1.5 text-slate-400 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-300">
                                                    <ArrowUpRight className="h-4 w-4" />
                                                </span>
                                            </div>
                                            <h3 className="font-display text-lg font-bold text-white transition-colors group-hover:text-cyan-300">
                                                {project.title}
                                            </h3>
                                            <p className="text-sm leading-relaxed text-slate-400">
                                                {project.summary}
                                            </p>
                                        </div>
                                        <div className="flex flex-wrap gap-1.5">
                                            {project.tech_stack.slice(0, 5).map((tech) => (
                                                <span
                                                    key={tech}
                                                    className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-slate-300"
                                                >
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </SpotlightCard>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>

                {/* Highlight Experiences */}
                <div>
                    <ScrollReveal className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                        <div>
                            <span className="font-mono text-xs uppercase tracking-[0.22em] text-violet-400">
                                03 // Rekam Jejak
                            </span>
                            <h2 className="mt-1 font-display text-3xl font-bold text-white">
                                Pengalaman Kerja
                            </h2>
                        </div>
                        <Link
                            href="/pengalaman"
                            className="group inline-flex items-center gap-2 text-sm font-semibold text-violet-300 hover:text-violet-200"
                        >
                            <span>Timeline Lengkap</span>
                            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                    </ScrollReveal>

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                        {featuredExperiences.map((exp, idx) => (
                            <ScrollReveal key={exp.id} delay={idx * 0.05}>
                                <SpotlightCard
                                    accent={exp.accent_color || 'violet'}
                                    className="h-full p-6 transition-transform duration-300 hover:-translate-y-1"
                                >
                                    <div className="flex items-start gap-4">
                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-cyan-300">
                                            <Briefcase className="h-4 w-4" />
                                        </div>
                                        <div className="space-y-1.5 min-w-0">
                                            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                                                <span className="text-cyan-300">{exp.organization}</span>
                                                <span className="text-slate-600">•</span>
                                                <span className="text-slate-400">{exp.period}</span>
                                            </div>
                                            <h3 className="font-display text-base font-bold text-white">
                                                {exp.title}
                                            </h3>
                                            <p className="text-xs leading-relaxed text-slate-400 line-clamp-2">
                                                {exp.description}
                                            </p>
                                        </div>
                                    </div>
                                </SpotlightCard>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>

                {/* 5. GitHub Activity Heatmap */}
                <ScrollReveal>
                    <GithubHeatmap />
                </ScrollReveal>
            </section>

            <ProjectDetailModal
                project={selectedProject}
                onClose={() => setSelectedProject(null)}
            />
        </>
    );
}
