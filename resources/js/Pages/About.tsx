import React from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import {
    ArrowRight,
    BookOpen,
    Cpu,
    FileText,
    Globe2,
    GraduationCap,
    MapPin,
    Workflow,
} from 'lucide-react';
import { AnimatedCounter } from '@/Components/AnimatedCounter';
import { ProfileAvatar } from '@/Components/ProfileAvatar';
import { ScrollReveal } from '@/Components/ScrollReveal';
import { SpotlightCard } from '@/Components/SpotlightCard';
import { useUi } from '@/Contexts/UiContext';
import { LANGUAGE_SKILLS } from '@/data/portfolioData';
import type { SharedPageProps } from '@/types/portfolio';

interface AboutProps {
    projectCount: number;
    experienceCount: number;
}

export default function About({ projectCount, experienceCount }: AboutProps) {
    const { props } = usePage<SharedPageProps>();
    const { openCvModal, openAiChat } = useUi();
    const avatarUrl = props.profile?.avatar_url;

    return (
        <>
            <Head title="About" />

            <div className="mx-auto max-w-7xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">
                <ScrollReveal className="space-y-2">
                    <span className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-400">
                        Profil Lengkap // FADEL.DEV
                    </span>
                    <h1 className="font-display text-3xl font-bold text-white sm:text-5xl">
                        Tentang Muhammad Fadel Sentosa
                    </h1>
                </ScrollReveal>

                <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
                    {/* Primary Profile Portrait Card */}
                    <ScrollReveal className="lg:col-span-5">
                        <SpotlightCard accent="cyan" className="group p-6 sm:p-7">
                            <div className="space-y-6">
                                {/* Portrait / Square Photo Frame */}
                                <div className="relative mx-auto w-full max-w-sm overflow-hidden rounded-2xl border border-white/10 shadow-[0_20px_45px_-20px_rgba(34,211,238,0.25)]">
                                    <ProfileAvatar
                                        src={avatarUrl}
                                        alt="Foto Profil Muhammad Fadel Sentosa"
                                        className="aspect-square w-full"
                                        imgClassName="group-hover:scale-[1.03]"
                                        fallbackClassName="text-6xl"
                                    />
                                    <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#05070D]/90 via-[#05070D]/40 to-transparent p-4">
                                        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-[#05070D]/80 px-3 py-1 font-mono text-[11px] text-emerald-300 backdrop-blur-md">
                                            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                                            <span>Open to Work / Full-Stack &amp; IT Systems</span>
                                        </span>
                                    </div>
                                </div>

                                <div className="text-center sm:text-left">
                                    <h2 className="font-display text-xl font-bold text-white">
                                        Muhammad Fadel Sentosa
                                    </h2>
                                    <p className="font-mono text-xs text-cyan-300 mt-0.5">
                                        Full-Stack Dev • 3D &amp; Automation Builder
                                    </p>
                                </div>

                                <div className="space-y-3 border-t border-white/10 pt-5 text-sm">
                                    <div className="flex items-center justify-between gap-3">
                                        <span className="inline-flex items-center gap-1.5 text-slate-400">
                                            <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                                            Domisili
                                        </span>
                                        <span className="text-right font-medium text-white">
                                            Parung, Bogor, Jawa Barat
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between gap-3">
                                        <span className="inline-flex items-center gap-1.5 text-slate-400">
                                            <GraduationCap className="h-3.5 w-3.5 text-violet-400" />
                                            Pendidikan
                                        </span>
                                        <span className="text-right font-medium text-white">
                                            S1 Sistem Informasi — UNPAM
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between gap-3">
                                        <span className="inline-flex items-center gap-1.5 text-slate-400">
                                            <Globe2 className="h-3.5 w-3.5 text-emerald-400" />
                                            Status
                                        </span>
                                        <span className="font-mono text-xs text-emerald-300">
                                            Open to Work &amp; Collab
                                        </span>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-3 pt-1">
                                    <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-center">
                                        <p className="font-display text-2xl font-bold text-cyan-300">
                                            <AnimatedCounter target={projectCount} />
                                        </p>
                                        <p className="font-mono text-[10px] text-slate-400">Proyek Tercatat</p>
                                    </div>
                                    <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-center">
                                        <p className="font-display text-2xl font-bold text-violet-300">
                                            <AnimatedCounter target={experienceCount} />
                                        </p>
                                        <p className="font-mono text-[10px] text-slate-400">Jejak Pengalaman</p>
                                    </div>
                                </div>

                                <div className="flex flex-wrap gap-2.5 pt-1">
                                    <button
                                        type="button"
                                        onClick={openCvModal}
                                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 px-4 py-2.5 text-xs font-bold text-slate-950"
                                    >
                                        <FileText className="h-3.5 w-3.5" />
                                        <span>Preview CV</span>
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => openAiChat('Ceritakan lebih lengkap tentang perjalanan Fadel!')}
                                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-cyan-400/35 bg-cyan-500/10 px-4 py-2.5 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/20"
                                    >
                                        <span>Tanya AI</span>
                                        <ArrowRight className="h-3.5 w-3.5" />
                                    </button>
                                </div>
                            </div>
                        </SpotlightCard>
                    </ScrollReveal>

                    {/* Story & Focus Areas */}
                    <div className="space-y-6 lg:col-span-7">
                        <ScrollReveal delay={0.08}>
                            <div className="glass-panel rounded-2xl p-7 space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                                <h3 className="font-display text-xl font-bold text-white">
                                    Perjalanan &amp; Transformasi ke Dunia Teknologi
                                </h3>
                                <p>
                                    Halo, saya <strong className="text-white">Muhammad Fadel Sentosa</strong>, mahasiswa <strong className="text-white">S1 Sistem Informasi Universitas Pamulang (UNPAM)</strong> yang berdomisili di <strong className="text-white">Parung, Bogor</strong>. Perjalanan saya memadukan pengalaman nyata di lapangan—mulai dari mengajar Bahasa Arab, pemasaran fiber optik, mengelola retail mandiri, hingga operasional gudang di DT Furniture—yang kemudian mendorong saya mendalami rekayasa perangkat lunak.
                                </p>
                                <p>
                                    Fokus utama saya adalah menghubungkan <strong className="text-cyan-300">aplikasi web full-stack</strong> (Laravel 12, PHP, React, TypeScript, MySQL), <strong className="text-violet-300">sistem informasi &amp; otomasi</strong> (AppSheet, Apps Script, n8n, MCP, TrueNAS SCALE), serta <strong className="text-emerald-300">visualisasi 3D interaktif</strong> (Blender 3D &amp; Three.js) agar bisnis memiliki alat kerja digital yang benar-benar membantu operasional harian.
                                </p>
                            </div>
                        </ScrollReveal>

                        {/* Honest Language Summary */}
                        <ScrollReveal delay={0.14}>
                            <div className="glass-panel rounded-2xl p-7 space-y-4">
                                <div className="flex flex-wrap items-center justify-between gap-3">
                                    <div>
                                        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-emerald-400">
                                            Honest Self-Assessment • Always Growing
                                        </span>
                                        <h3 className="font-display text-lg font-bold text-white mt-0.5">
                                            Ringkasan Kemampuan Bahasa
                                        </h3>
                                    </div>
                                    <Link
                                        href="/skill"
                                        className="font-mono text-xs text-cyan-300 hover:text-cyan-200"
                                    >
                                        Detail di Skill →
                                    </Link>
                                </div>

                                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                                    {LANGUAGE_SKILLS.map((lang) => (
                                        <div
                                            key={lang.code}
                                            className="rounded-xl border border-white/10 bg-white/[0.03] p-4 space-y-1.5"
                                        >
                                            <div className="flex items-center justify-between">
                                                <span className="font-mono text-xs font-bold text-slate-300">
                                                    {lang.name}
                                                </span>
                                                <span className={`font-mono text-sm font-bold ${lang.textColor}`}>
                                                    <AnimatedCounter target={lang.level} suffix="%" />
                                                </span>
                                            </div>
                                            <p className="text-[11px] text-slate-400">{lang.status}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </ScrollReveal>

                        {/* Research & Focus Interests */}
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                            <ScrollReveal delay={0.16}>
                                <SpotlightCard accent="cyan" className="h-full p-5 transition-transform hover:-translate-y-1">
                                    <Cpu className="mb-3 h-5 w-5 text-cyan-300" />
                                    <h4 className="font-display text-sm font-bold text-white">Web Architecture</h4>
                                    <p className="mt-1 text-xs leading-relaxed text-slate-400">
                                        Clean MVC, Inertia SPA, REST API aman, dan optimasi query MySQL.
                                    </p>
                                </SpotlightCard>
                            </ScrollReveal>
                            <ScrollReveal delay={0.2}>
                                <SpotlightCard accent="violet" className="h-full p-5 transition-transform hover:-translate-y-1">
                                    <Workflow className="mb-3 h-5 w-5 text-violet-300" />
                                    <h4 className="font-display text-sm font-bold text-white">AI &amp; Automation</h4>
                                    <p className="mt-1 text-xs leading-relaxed text-slate-400">
                                        Pipeline n8n, protokol MCP, OpenRouter, serta homelab TrueNAS &amp; Tailscale.
                                    </p>
                                </SpotlightCard>
                            </ScrollReveal>
                            <ScrollReveal delay={0.24}>
                                <SpotlightCard accent="emerald" className="h-full p-5 transition-transform hover:-translate-y-1">
                                    <BookOpen className="mb-3 h-5 w-5 text-emerald-300" />
                                    <h4 className="font-display text-sm font-bold text-white">3D &amp; Visual Web</h4>
                                    <p className="mt-1 text-xs leading-relaxed text-slate-400">
                                        Pemodelan produk Blender 3D yang diintegrasikan ke kanvas WebGL / Three.js.
                                    </p>
                                </SpotlightCard>
                            </ScrollReveal>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
