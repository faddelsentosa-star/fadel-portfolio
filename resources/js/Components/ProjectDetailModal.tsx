import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ExternalLink, X } from 'lucide-react';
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
                    className="fixed inset-0 z-[70] flex items-center justify-center bg-black/78 p-4 backdrop-blur-md"
                    role="dialog"
                    aria-modal="true"
                    aria-label={project.title}
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.94, y: 18 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.94, y: 18 }}
                        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                        onClick={(e) => e.stopPropagation()}
                        className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl border border-cyan-400/30 bg-[#0A0F1D]/95 p-6 sm:p-8 shadow-2xl space-y-5"
                    >
                        <div className="flex items-start justify-between gap-4">
                            <div className="space-y-1.5">
                                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                                    <span className="rounded-full border border-cyan-400/35 bg-cyan-500/15 px-3 py-0.5 text-cyan-300">
                                        {project.category}
                                    </span>
                                    <span className="text-slate-400">{project.year}</span>
                                </div>
                                <h2 className="font-display text-2xl font-bold text-white">
                                    {project.title}
                                </h2>
                                {project.role && (
                                    <p className="font-mono text-xs text-violet-300">{project.role}</p>
                                )}
                            </div>
                            <button
                                type="button"
                                onClick={onClose}
                                aria-label="Tutup detail proyek"
                                className="rounded-xl border border-white/10 bg-white/[0.05] p-2 text-slate-300 hover:text-white"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        </div>

                        <p className="text-sm leading-relaxed text-slate-300">
                            {project.description}
                        </p>

                        <div className="space-y-2.5">
                            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400">
                                Highlight &amp; Fitur Kunci
                            </h3>
                            <ul className="space-y-2">
                                {project.highlights.map((item, idx) => (
                                    <li
                                        key={idx}
                                        className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300"
                                    >
                                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="space-y-2">
                            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400">
                                Teknologi
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {project.tech_stack.map((tech) => (
                                    <span
                                        key={tech}
                                        className="rounded-lg border border-cyan-400/25 bg-cyan-500/10 px-3 py-1 font-mono text-[11px] text-cyan-200"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-5">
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
                                    className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 px-4 py-2 text-xs font-bold text-slate-950 hover:opacity-95"
                                >
                                    <GithubIcon className="h-3.5 w-3.5" />
                                    <span>Lihat GitHub</span>
                                </a>
                            )}
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
