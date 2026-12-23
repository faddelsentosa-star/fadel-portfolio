import React, { useState } from 'react';
import { Head, router, useForm } from '@inertiajs/react';
import {
    CheckCircle2,
    FolderGit2,
    LogOut,
    Mail,
    MailOpen,
    Pencil,
    Plus,
    Trash2,
    X,
} from 'lucide-react';
import type { AccentColor, ContactMessage, Project } from '@/types/portfolio';

interface AdminDashboardProps {
    projects: Project[];
    messages: ContactMessage[];
    stats: {
        totalProjects: number;
        featuredProjects: number;
        totalMessages: number;
        unreadMessages: number;
    };
}

export default function AdminDashboard({ projects, messages, stats }: AdminDashboardProps) {
    const [tab, setTab] = useState<'projects' | 'messages'>('projects');
    const [modalOpen, setModalOpen] = useState(false);
    const [editing, setEditing] = useState<Project | null>(null);

    const form = useForm<{
        title: string;
        category: Project['category'];
        summary: string;
        description: string;
        tech_stack_text: string;
        highlights_text: string;
        role: string;
        year: string;
        repo_url: string;
        demo_url: string;
        accent_color: AccentColor;
        is_featured: boolean;
        sort_order: number;
    }>({
        title: '',
        category: 'Web Full-Stack',
        summary: '',
        description: '',
        tech_stack_text: '',
        highlights_text: '',
        role: '',
        year: '2026',
        repo_url: 'https://github.com/faddelsentosa-star',
        demo_url: '',
        accent_color: 'cyan',
        is_featured: false,
        sort_order: projects.length + 1,
    });

    const openCreate = () => {
        setEditing(null);
        form.setData({
            title: '',
            category: 'Web Full-Stack',
            summary: '',
            description: '',
            tech_stack_text: '',
            highlights_text: '',
            role: '',
            year: '2026',
            repo_url: 'https://github.com/faddelsentosa-star',
            demo_url: '',
            accent_color: 'cyan',
            is_featured: false,
            sort_order: projects.length + 1,
        });
        form.clearErrors();
        setModalOpen(true);
    };

    const openEdit = (proj: Project) => {
        setEditing(proj);
        form.setData({
            title: proj.title,
            category: proj.category,
            summary: proj.summary,
            description: proj.description,
            tech_stack_text: proj.tech_stack.join(', '),
            highlights_text: proj.highlights.join('\n'),
            role: proj.role || '',
            year: proj.year,
            repo_url: proj.repo_url || '',
            demo_url: proj.demo_url || '',
            accent_color: proj.accent_color,
            is_featured: proj.is_featured,
            sort_order: proj.sort_order,
        });
        form.clearErrors();
        setModalOpen(true);
    };

    const submitProject = (e: React.FormEvent) => {
        e.preventDefault();
        const techStack = form.data.tech_stack_text
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean);
        const highlights = form.data.highlights_text
            .split('\n')
            .map((s) => s.trim())
            .filter(Boolean);

        const payload = {
            title: form.data.title,
            category: form.data.category,
            summary: form.data.summary,
            description: form.data.description,
            tech_stack: techStack.length ? techStack : ['Laravel'],
            highlights: highlights.length ? highlights : ['Implementasi fitur utama'],
            role: form.data.role || null,
            year: form.data.year,
            repo_url: form.data.repo_url || null,
            demo_url: form.data.demo_url || null,
            accent_color: form.data.accent_color,
            is_featured: form.data.is_featured,
            sort_order: Number(form.data.sort_order) || 0,
        };

        if (editing) {
            router.put(`/admin/projects/${editing.id}`, payload, {
                onSuccess: () => setModalOpen(false),
            });
        } else {
            router.post('/admin/projects', payload, {
                onSuccess: () => setModalOpen(false),
            });
        }
    };

    const deleteProject = (proj: Project) => {
        if (!window.confirm(`Hapus proyek "${proj.title}"?`)) return;
        router.delete(`/admin/projects/${proj.id}`);
    };

    const toggleRead = (msg: ContactMessage) => {
        router.patch(`/admin/messages/${msg.id}/toggle-read`, {}, { preserveScroll: true });
    };

    const deleteMessage = (msg: ContactMessage) => {
        if (!window.confirm(`Hapus pesan dari "${msg.name}"?`)) return;
        router.delete(`/admin/messages/${msg.id}`, { preserveScroll: true });
    };

    return (
        <>
            <Head title="Admin Dashboard" />

            <div className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400">
                            Laravel Auth Protected
                        </span>
                        <h1 className="font-display text-3xl font-bold text-white">
                            Admin Mini-Dashboard
                        </h1>
                    </div>
                    <button
                        type="button"
                        onClick={() => router.post('/admin/logout')}
                        className="inline-flex items-center gap-2 rounded-xl border border-rose-400/35 bg-rose-500/10 px-4 py-2 font-mono text-xs text-rose-300 hover:bg-rose-500/20"
                    >
                        <LogOut className="h-3.5 w-3.5" />
                        <span>Logout</span>
                    </button>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                    <div className="glass-panel rounded-2xl p-5">
                        <p className="font-mono text-[11px] text-slate-400">Total Proyek</p>
                        <p className="mt-1 font-display text-3xl font-bold text-cyan-300">
                            {stats.totalProjects}
                        </p>
                    </div>
                    <div className="glass-panel rounded-2xl p-5">
                        <p className="font-mono text-[11px] text-slate-400">Proyek Featured</p>
                        <p className="mt-1 font-display text-3xl font-bold text-violet-300">
                            {stats.featuredProjects}
                        </p>
                    </div>
                    <div className="glass-panel rounded-2xl p-5">
                        <p className="font-mono text-[11px] text-slate-400">Total Pesan</p>
                        <p className="mt-1 font-display text-3xl font-bold text-white">
                            {stats.totalMessages}
                        </p>
                    </div>
                    <div className="glass-panel rounded-2xl p-5">
                        <p className="font-mono text-[11px] text-slate-400">Belum Dibaca</p>
                        <p className="mt-1 font-display text-3xl font-bold text-emerald-300">
                            {stats.unreadMessages}
                        </p>
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
                    <div className="flex gap-2">
                        <button
                            type="button"
                            onClick={() => setTab('projects')}
                            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 font-mono text-xs ${
                                tab === 'projects'
                                    ? 'bg-cyan-400 font-bold text-slate-950'
                                    : 'border border-white/10 bg-white/[0.04] text-slate-300'
                            }`}
                        >
                            <FolderGit2 className="h-3.5 w-3.5" />
                            <span>Daftar Proyek ({projects.length})</span>
                        </button>
                        <button
                            type="button"
                            onClick={() => setTab('messages')}
                            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 font-mono text-xs ${
                                tab === 'messages'
                                    ? 'bg-cyan-400 font-bold text-slate-950'
                                    : 'border border-white/10 bg-white/[0.04] text-slate-300'
                            }`}
                        >
                            <Mail className="h-3.5 w-3.5" />
                            <span>Pesan Masuk ({messages.length})</span>
                        </button>
                    </div>

                    {tab === 'projects' && (
                        <button
                            type="button"
                            onClick={openCreate}
                            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 px-4 py-2 text-xs font-bold text-slate-950"
                        >
                            <Plus className="h-4 w-4" />
                            <span>Tambah Proyek</span>
                        </button>
                    )}
                </div>

                {/* Projects Table */}
                {tab === 'projects' ? (
                    <div className="glass-panel overflow-x-auto rounded-2xl">
                        <table className="w-full min-w-[700px] text-left text-xs">
                            <thead className="border-b border-white/10 font-mono text-[11px] uppercase text-slate-400">
                                <tr>
                                    <th className="px-5 py-3.5">Proyek</th>
                                    <th className="px-4 py-3.5">Kategori</th>
                                    <th className="px-4 py-3.5">Tahun</th>
                                    <th className="px-4 py-3.5">Featured</th>
                                    <th className="px-5 py-3.5 text-right">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/[0.06]">
                                {projects.map((proj) => (
                                    <tr key={proj.id} className="hover:bg-white/[0.02]">
                                        <td className="px-5 py-4">
                                            <p className="font-semibold text-white">{proj.title}</p>
                                            <p className="mt-0.5 line-clamp-1 text-[11px] text-slate-400">
                                                {proj.tech_stack.join(', ')}
                                            </p>
                                        </td>
                                        <td className="px-4 py-4 font-mono text-cyan-300">
                                            {proj.category}
                                        </td>
                                        <td className="px-4 py-4 font-mono text-slate-400">
                                            {proj.year}
                                        </td>
                                        <td className="px-4 py-4">
                                            {proj.is_featured ? (
                                                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
                                                    <CheckCircle2 className="h-3 w-3" /> Ya
                                                </span>
                                            ) : (
                                                <span className="font-mono text-[10px] text-slate-500">Tidak</span>
                                            )}
                                        </td>
                                        <td className="px-5 py-4 text-right">
                                            <div className="inline-flex items-center gap-2">
                                                <button
                                                    type="button"
                                                    onClick={() => openEdit(proj)}
                                                    aria-label={`Edit ${proj.title}`}
                                                    className="rounded-lg border border-white/10 bg-white/[0.04] p-2 text-slate-300 hover:border-cyan-400/40 hover:text-cyan-300"
                                                >
                                                    <Pencil className="h-3.5 w-3.5" />
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => deleteProject(proj)}
                                                    aria-label={`Hapus ${proj.title}`}
                                                    className="rounded-lg border border-white/10 bg-white/[0.04] p-2 text-slate-300 hover:border-rose-400/40 hover:text-rose-400"
                                                >
                                                    <Trash2 className="h-3.5 w-3.5" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    /* Messages List */
                    <div className="space-y-4">
                        {messages.length === 0 ? (
                            <div className="glass-panel rounded-2xl py-14 text-center text-sm text-slate-400">
                                Belum ada pesan masuk dari halaman `/kontak` atau footer.
                            </div>
                        ) : (
                            messages.map((msg) => (
                                <div
                                    key={msg.id}
                                    className={`glass-panel rounded-2xl p-5 space-y-3 border ${
                                        msg.is_read ? 'border-white/10 opacity-80' : 'border-cyan-400/35'
                                    }`}
                                >
                                    <div className="flex flex-wrap items-start justify-between gap-3">
                                        <div>
                                            <div className="flex flex-wrap items-center gap-2">
                                                <h3 className="font-display text-base font-bold text-white">
                                                    {msg.subject}
                                                </h3>
                                                {!msg.is_read && (
                                                    <span className="rounded-full bg-cyan-400/20 px-2 py-0.5 font-mono text-[10px] text-cyan-300">
                                                        Baru
                                                    </span>
                                                )}
                                                <span className="rounded-full bg-white/[0.06] px-2 py-0.5 font-mono text-[10px] text-slate-400">
                                                    {msg.source}
                                                </span>
                                            </div>
                                            <p className="mt-0.5 font-mono text-xs text-slate-400">
                                                {msg.name} &lt;{msg.email}&gt;
                                            </p>
                                        </div>

                                        <div className="flex items-center gap-2">
                                            <button
                                                type="button"
                                                onClick={() => toggleRead(msg)}
                                                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-[11px] text-slate-200 hover:border-cyan-400/40"
                                            >
                                                {msg.is_read ? (
                                                    <Mail className="h-3.5 w-3.5" />
                                                ) : (
                                                    <MailOpen className="h-3.5 w-3.5 text-emerald-400" />
                                                )}
                                                <span>{msg.is_read ? 'Tandai Baru' : 'Sudah Dibaca'}</span>
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => deleteMessage(msg)}
                                                aria-label={`Hapus pesan dari ${msg.name}`}
                                                className="rounded-lg border border-white/10 bg-white/[0.04] p-1.5 text-slate-300 hover:border-rose-400/40 hover:text-rose-400"
                                            >
                                                <Trash2 className="h-3.5 w-3.5" />
                                            </button>
                                        </div>
                                    </div>

                                    <p className="whitespace-pre-wrap text-sm leading-relaxed text-slate-300">
                                        {msg.message}
                                    </p>
                                </div>
                            ))
                        )}
                    </div>
                )}
            </div>

            {/* Create/Edit Project Modal */}
            {modalOpen && (
                <div
                    onClick={() => setModalOpen(false)}
                    className="fixed inset-0 z-[75] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
                >
                    <form
                        onClick={(e) => e.stopPropagation()}
                        onSubmit={submitProject}
                        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-cyan-400/30 bg-[#0A0F1D] p-6 sm:p-8 space-y-4"
                    >
                        <div className="flex items-center justify-between">
                            <h2 className="font-display text-xl font-bold text-white">
                                {editing ? 'Edit Proyek' : 'Tambah Proyek Baru'}
                            </h2>
                            <button
                                type="button"
                                onClick={() => setModalOpen(false)}
                                className="rounded-lg p-1.5 text-slate-400 hover:text-white"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div className="sm:col-span-2">
                                <label className="mb-1 block font-mono text-[11px] text-slate-400">Judul Proyek</label>
                                <input
                                    type="text"
                                    required
                                    value={form.data.title}
                                    onChange={(e) => form.setData('title', e.target.value)}
                                    className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
                                />
                            </div>
                            <div>
                                <label className="mb-1 block font-mono text-[11px] text-slate-400">Kategori</label>
                                <select
                                    value={form.data.category}
                                    onChange={(e) =>
                                        form.setData('category', e.target.value as Project['category'])
                                    }
                                    className="w-full rounded-xl border border-white/10 bg-[#0F1629] px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
                                >
                                    <option value="Web Full-Stack">Web Full-Stack</option>
                                    <option value="3D & Visual">3D &amp; Visual</option>
                                    <option value="System/Automation">System/Automation</option>
                                </select>
                            </div>
                            <div>
                                <label className="mb-1 block font-mono text-[11px] text-slate-400">Tahun</label>
                                <input
                                    type="text"
                                    required
                                    value={form.data.year}
                                    onChange={(e) => form.setData('year', e.target.value)}
                                    className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
                                />
                            </div>
                            <div className="sm:col-span-2">
                                <label className="mb-1 block font-mono text-[11px] text-slate-400">Ringkasan Singkat</label>
                                <input
                                    type="text"
                                    required
                                    value={form.data.summary}
                                    onChange={(e) => form.setData('summary', e.target.value)}
                                    className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
                                />
                            </div>
                            <div className="sm:col-span-2">
                                <label className="mb-1 block font-mono text-[11px] text-slate-400">Deskripsi Lengkap</label>
                                <textarea
                                    rows={3}
                                    required
                                    value={form.data.description}
                                    onChange={(e) => form.setData('description', e.target.value)}
                                    className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
                                />
                            </div>
                            <div className="sm:col-span-2">
                                <label className="mb-1 block font-mono text-[11px] text-slate-400">
                                    Tech Stack (pisahkan dengan koma)
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={form.data.tech_stack_text}
                                    onChange={(e) => form.setData('tech_stack_text', e.target.value)}
                                    placeholder="Laravel 12, React, TypeScript, MySQL"
                                    className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
                                />
                            </div>
                            <div className="sm:col-span-2">
                                <label className="mb-1 block font-mono text-[11px] text-slate-400">
                                    Highlights (1 baris = 1 poin)
                                </label>
                                <textarea
                                    rows={3}
                                    required
                                    value={form.data.highlights_text}
                                    onChange={(e) => form.setData('highlights_text', e.target.value)}
                                    className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
                                />
                            </div>
                            <div>
                                <label className="mb-1 block font-mono text-[11px] text-slate-400">Accent Color</label>
                                <select
                                    value={form.data.accent_color}
                                    onChange={(e) =>
                                        form.setData('accent_color', e.target.value as AccentColor)
                                    }
                                    className="w-full rounded-xl border border-white/10 bg-[#0F1629] px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
                                >
                                    <option value="cyan">Cyan</option>
                                    <option value="violet">Violet</option>
                                    <option value="emerald">Emerald</option>
                                    <option value="amber">Amber</option>
                                </select>
                            </div>
                            <div>
                                <label className="mb-1 block font-mono text-[11px] text-slate-400">Urutan</label>
                                <input
                                    type="number"
                                    min={0}
                                    value={form.data.sort_order}
                                    onChange={(e) =>
                                        form.setData('sort_order', Number(e.target.value) || 0)
                                    }
                                    className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
                                />
                            </div>
                            <label className="flex items-center gap-2 text-xs text-slate-300 sm:col-span-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={form.data.is_featured}
                                    onChange={(e) => form.setData('is_featured', e.target.checked)}
                                />
                                <span>Tampilkan sebagai Highlight Proyek di Beranda</span>
                            </label>
                        </div>

                        <div className="flex justify-end gap-3 border-t border-white/10 pt-4">
                            <button
                                type="button"
                                onClick={() => setModalOpen(false)}
                                className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2 text-xs text-slate-300"
                            >
                                Batal
                            </button>
                            <button
                                type="submit"
                                className="rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 px-5 py-2 text-xs font-bold text-slate-950"
                            >
                                {editing ? 'Simpan Perubahan' : 'Tambah Proyek'}
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </>
    );
}
