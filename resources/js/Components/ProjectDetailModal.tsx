import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
    AlertTriangle,
    Calendar,
    CheckCircle2,
    Clock,
    ExternalLink,
    FileDown,
    Layers,
    Lightbulb,
    SearchCheck,
    TrendingUp,
    UserCheck,
    Wrench,
    X,
} from 'lucide-react';
import { GithubIcon } from '@/Components/BrandIcons';
import type { Project } from '@/types/portfolio';

interface ProjectDetailModalProps {
    project: Project | null;
    onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({ project, onClose }) => {
    return (
        <AnimatePresence>
            {project && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-3 sm:p-5 backdrop-blur-md"
                    role="dialog"
                    aria-modal="true"
                    aria-label={project.title}
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.93, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.94, y: 14 }}
                        transition={{ type: 'spring', stiffness: 360, damping: 30, mass: 0.85 }}
                        onClick={(e) => e.stopPropagation()}
                        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl border border-cyan-400/30 bg-[#0A0F1D]/98 p-5 sm:p-8 shadow-2xl space-y-6"
                    >
                        {/* Header */}
                        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
                            <div className="space-y-2.5 min-w-0">
                                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                                    <span className="rounded-full border border-cyan-400/35 bg-cyan-500/15 px-3 py-0.5 text-cyan-300">
                                        {project.category}
                                    </span>
                                    <span className="text-slate-400">
                                        {project.project_year || project.year}
                                    </span>
                                </div>
                                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
                                    {project.title}
                                </h2>

                                {/* Metadata Grid */}
                                <div className="grid grid-cols-1 gap-2 pt-1 sm:grid-cols-3 text-xs">
                                    <div className="flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-slate-300">
                                        <Calendar className="h-3.5 w-3.5 shrink-0 text-cyan-400" />
                                        <span className="truncate">{project.project_date || project.year}</span>
                                    </div>
                                    <div className="flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-slate-300">
                                        <Clock className="h-3.5 w-3.5 shrink-0 text-violet-400" />
                                        <span className="truncate">{project.duration || 'Iteratif'}</span>
                                    </div>
                                    <div className="flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-slate-300">
                                        <UserCheck className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                                        <span className="truncate">{project.role || 'Full-Stack Developer'}</span>
                                    </div>
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={onClose}
                                aria-label="Tutup detail proyek"
                                className="shrink-0 rounded-xl border border-white/10 bg-white/[0.05] p-2 text-slate-300 hover:text-white"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        </div>

                        {/* Tech Stack & Export PDF Action Banner */}
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                            <div className="flex flex-wrap gap-1.5">
                                {project.tech_stack.map((tech) => (
                                    <span
                                        key={tech}
                                        className="rounded-lg border border-cyan-400/25 bg-cyan-500/10 px-2.5 py-1 font-mono text-[10px] text-cyan-200"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            <a
                                href={`/projects/${project.slug}/export-pdf`}
                                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 px-4 py-2.5 text-xs font-bold text-slate-950 shadow-[0_0_20px_rgba(34,211,238,0.28)] transition-all hover:opacity-95 active:scale-95"
                            >
                                <FileDown className="h-4 w-4" />
                                <span>Ekspor ke PDF (Studi Kasus)</span>
                            </a>
                        </div>

                        {/* Summary & Description */}
                        <div className="space-y-2 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4 sm:p-5">
                            <h3 className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-cyan-300">
                                <Layers className="h-3.5 w-3.5" />
                                <span>Ringkasan Proyek</span>
                            </h3>
                            <p className="text-sm leading-relaxed text-slate-300">
                                {project.description || project.summary}
                            </p>
                        </div>

                        {/* Structured Case Study Sections */}
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            {project.problem_statement && (
                                <div className="space-y-2 rounded-2xl border border-rose-400/20 bg-rose-500/[0.04] p-4 sm:p-5">
                                    <h3 className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-rose-300">
                                        <AlertTriangle className="h-3.5 w-3.5" />
                                        <span>Masalah (Problem)</span>
                                    </h3>
                                    <p className="text-xs sm:text-[13px] leading-relaxed text-slate-300 whitespace-pre-line">
                                        {project.problem_statement}
                                    </p>
                                </div>
                            )}

                            {project.analysis && (
                                <div className="space-y-2 rounded-2xl border border-sky-400/20 bg-sky-500/[0.04] p-4 sm:p-5">
                                    <h3 className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-sky-300">
                                        <SearchCheck className="h-3.5 w-3.5" />
                                        <span>Analisis Sistem</span>
                                    </h3>
                                    <p className="text-xs sm:text-[13px] leading-relaxed text-slate-300 whitespace-pre-line">
                                        {project.analysis}
                                    </p>
                                </div>
                            )}

                            {project.development_process && (
                                <div className="space-y-2 rounded-2xl border border-violet-400/20 bg-violet-500/[0.04] p-4 sm:p-5">
                                    <h3 className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-violet-300">
                                        <Wrench className="h-3.5 w-3.5" />
                                        <span>Proses Pembuatan</span>
                                    </h3>
                                    <p className="text-xs sm:text-[13px] leading-relaxed text-slate-300 whitespace-pre-line">
                                        {project.development_process}
                                    </p>
                                </div>
                            )}

                            {project.solution && (
                                <div className="space-y-2 rounded-2xl border border-emerald-400/20 bg-emerald-500/[0.04] p-4 sm:p-5">
                                    <h3 className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-emerald-300">
                                        <Lightbulb className="h-3.5 w-3.5" />
                                        <span>Solusi &amp; Implementasi</span>
                                    </h3>
                                    <p className="text-xs sm:text-[13px] leading-relaxed text-slate-300 whitespace-pre-line">
                                        {project.solution}
                                    </p>
                                </div>
                            )}
                        </div>

                        {/* Pros vs Cons 2-Column Comparison */}
                        {((project.pros && project.pros.length > 0) ||
                            (project.cons && project.cons.length > 0)) && (
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                <div className="space-y-2.5 rounded-2xl border border-emerald-400/25 bg-emerald-500/[0.05] p-4 sm:p-5">
                                    <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-emerald-300 font-bold">
                                        ✓ Kelebihan &amp; Keunggulan
                                    </h3>
                                    <ul className="space-y-2">
                                        {(project.pros || []).map((pro, idx) => (
                                            <li
                                                key={idx}
                                                className="flex items-start gap-2 text-xs sm:text-[13px] leading-relaxed text-slate-200"
                                            >
                                                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                                                <span>{pro}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="space-y-2.5 rounded-2xl border border-amber-400/25 bg-amber-500/[0.05] p-4 sm:p-5">
                                    <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-amber-300 font-bold">
                                        ! Kekurangan &amp; Rencana Pengembangan
                                    </h3>
                                    <ul className="space-y-2">
                                        {(project.cons || []).map((con, idx) => (
                                            <li
                                                key={idx}
                                                className="flex items-start gap-2 text-xs sm:text-[13px] leading-relaxed text-slate-200"
                                            >
                                                <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
                                                <span>{con}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        )}

                        {/* Impact / Highlights */}
                        <div className="space-y-2.5 rounded-2xl border border-cyan-400/20 bg-cyan-500/[0.04] p-4 sm:p-5">
                            <h3 className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-cyan-300">
                                <TrendingUp className="h-3.5 w-3.5" />
                                <span>Hasil &amp; Dampak</span>
                            </h3>
                            <ul className="space-y-2">
                                {(project.impact && project.impact.length > 0
                                    ? project.impact
                                    : project.highlights
                                ).map((item, idx) => (
                                    <li
                                        key={idx}
                                        className="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-200"
                                    >
                                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Footer Actions */}
                        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                            <a
                                href={`/projects/${project.slug}/export-pdf`}
                                className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/35 bg-cyan-500/10 px-4 py-2 font-mono text-xs text-cyan-200 hover:bg-cyan-500/20"
                            >
                                <FileDown className="h-3.5 w-3.5" />
                                <span>Unduh PDF</span>
                            </a>

                            <div className="flex flex-wrap items-center gap-2.5">
                                <button
                                    type="button"
                                    onClick={onClose}
                                    className="rounded-xl border border-white/10 bg-white/[0.05] px-4 py-2 text-xs font-medium text-slate-300 hover:text-white"
                                >
                                    Tutup
                                </button>
                                {project.demo_url && (
                                    <a
                                        href={project.demo_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 rounded-xl border border-violet-400/40 bg-violet-500/15 px-4 py-2 text-xs font-semibold text-violet-200 hover:bg-violet-500/25"
                                    >
                                        <ExternalLink className="h-3.5 w-3.5" />
                                        <span>Live Demo</span>
                                    </a>
                                )}
                                {project.repo_url && (
                                    <a
                                        href={project.repo_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-semibold text-white hover:bg-white/[0.12]"
                                    >
                                        <GithubIcon className="h-3.5 w-3.5" />
                                        <span>Lihat GitHub</span>
                                    </a>
                                )}
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
