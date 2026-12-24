import React, { useEffect, useMemo, useRef, useState } from 'react';
import { router } from '@inertiajs/react';
import { AnimatePresence, motion } from 'framer-motion';
import {
    Bot,
    Briefcase,
    Cpu,
    FileText,
    FolderGit2,
    Home,
    Mail,
    RotateCcw,
    Search,
    Shield,
    TrendingUp,
    User,
    X,
} from 'lucide-react';
import { useUi } from '@/Contexts/UiContext';

interface CommandItem {
    id: string;
    label: string;
    group: 'Navigasi' | 'Aksi Cepat';
    hint: string;
    icon: React.ComponentType<{ className?: string }>;
    action: () => void;
}

export const CommandPalette: React.FC = () => {
    const {
        commandOpen,
        closeCommandPalette,
        toggleCommandPalette,
        openAiChat,
        openCvModal,
        replaySplash,
    } = useUi();
    const [query, setQuery] = useState('');
    const [activeIdx, setActiveIdx] = useState(0);
    const inputRef = useRef<HTMLInputElement>(null);

    const items = useMemo<CommandItem[]>(
        () => [
            { id: 'home', label: 'Beranda', group: 'Navigasi', hint: '/', icon: Home, action: () => router.visit('/') },
            { id: 'about', label: 'About — Profil Lengkap', group: 'Navigasi', hint: '/about', icon: User, action: () => router.visit('/about') },
            { id: 'exp', label: 'Pengalaman & Pendidikan', group: 'Navigasi', hint: '/pengalaman', icon: Briefcase, action: () => router.visit('/pengalaman') },
            { id: 'skill', label: 'Skill & Kemampuan Bahasa', group: 'Navigasi', hint: '/skill', icon: Cpu, action: () => router.visit('/skill') },
            { id: 'prog', label: 'Progres & Grafik Analitik', group: 'Navigasi', hint: '/progres', icon: TrendingUp, action: () => router.visit('/progres') },
            { id: 'proj', label: 'Proyek & Karya Pilihan', group: 'Navigasi', hint: '/proyek', icon: FolderGit2, action: () => router.visit('/proyek') },
            { id: 'contact', label: 'Kontak & Kirim Pesan', group: 'Navigasi', hint: '/kontak', icon: Mail, action: () => router.visit('/kontak') },
            { id: 'admin', label: 'Admin Mini-Dashboard', group: 'Navigasi', hint: '/admin', icon: Shield, action: () => router.visit('/admin') },
            { id: 'cv', label: 'Preview & Cetak CV (PDF)', group: 'Aksi Cepat', hint: 'ATS-Friendly', icon: FileText, action: () => openCvModal() },
            { id: 'ai', label: 'Buka Fadel AI Assistant', group: 'Aksi Cepat', hint: 'Gemini AI', icon: Bot, action: () => openAiChat() },
            { id: 'splash', label: 'Replay Intro Splash Screen', group: 'Aksi Cepat', hint: 'Animasi', icon: RotateCcw, action: () => replaySplash() },
        ],
        [openAiChat, openCvModal, replaySplash]
    );

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        if (!q) return items;
        return items.filter(
            (item) =>
                item.label.toLowerCase().includes(q) ||
                item.hint.toLowerCase().includes(q) ||
                item.group.toLowerCase().includes(q)
        );
    }, [items, query]);

    useEffect(() => {
        const onKeyDown = (e: KeyboardEvent) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                toggleCommandPalette();
            } else if (e.key === 'Escape' && commandOpen) {
                e.preventDefault();
                closeCommandPalette();
            }
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [commandOpen, toggleCommandPalette, closeCommandPalette]);

    useEffect(() => {
        if (commandOpen) {
            setQuery('');
            setActiveIdx(0);
            window.setTimeout(() => inputRef.current?.focus(), 60);
        }
    }, [commandOpen]);

    useEffect(() => {
        setActiveIdx(0);
    }, [query]);

    const runItem = (item: CommandItem) => {
        closeCommandPalette();
        item.action();
    };

    const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            setActiveIdx((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setActiveIdx((prev) => (filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0));
        } else if (e.key === 'Enter' && filtered[activeIdx]) {
            e.preventDefault();
            runItem(filtered[activeIdx]);
        }
    };

    return (
        <AnimatePresence>
            {commandOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={closeCommandPalette}
                    className="no-print fixed inset-0 z-[70] flex items-start justify-center bg-black/75 px-4 pt-20 sm:pt-28 backdrop-blur-md"
                    role="dialog"
                    aria-modal="true"
                    aria-label="Command Palette"
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.94, y: -14 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.94, y: -12 }}
                        transition={{ type: 'spring', stiffness: 360, damping: 30, mass: 0.85 }}
                        onClick={(e) => e.stopPropagation()}
                        className="w-full max-w-xl overflow-hidden rounded-2xl border border-cyan-400/30 bg-[#0A0F1D]/95 shadow-[0_30px_70px_-20px_rgba(0,0,0,0.9),0_0_30px_-10px_rgba(34,211,238,0.25)] backdrop-blur-2xl"
                    >
                        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
                            <Search className="h-4 w-4 shrink-0 text-cyan-400" />
                            <input
                                ref={inputRef}
                                type="text"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                onKeyDown={handleInputKeyDown}
                                placeholder="Cari halaman, CV, AI Chat, atau replay intro..."
                                className="flex-1 bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none"
                            />
                            <button
                                type="button"
                                onClick={closeCommandPalette}
                                aria-label="Tutup Command Palette"
                                className="rounded-lg p-1 text-slate-400 hover:bg-white/[0.06] hover:text-white"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        </div>

                        <div className="max-h-80 overflow-y-auto p-2 space-y-1">
                            {filtered.length === 0 ? (
                                <p className="py-10 text-center font-mono text-xs text-slate-500">
                                    Tidak ditemukan perintah untuk &ldquo;{query}&rdquo;.
                                </p>
                            ) : (
                                filtered.map((item, idx) => {
                                    const Icon = item.icon;
                                    const selected = idx === activeIdx;
                                    return (
                                        <button
                                            key={item.id}
                                            type="button"
                                            onMouseEnter={() => setActiveIdx(idx)}
                                            onClick={() => runItem(item)}
                                            className={`flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors ${
                                                selected
                                                    ? 'border border-cyan-400/35 bg-cyan-500/15 text-white'
                                                    : 'border border-transparent text-slate-300 hover:bg-white/[0.04]'
                                            }`}
                                        >
                                            <div className="flex items-center gap-3 min-w-0">
                                                <Icon
                                                    className={`h-4 w-4 shrink-0 ${
                                                        selected ? 'text-cyan-300' : 'text-slate-400'
                                                    }`}
                                                />
                                                <span className="truncate text-sm font-medium">{item.label}</span>
                                            </div>
                                            <span className="shrink-0 font-mono text-[10px] text-slate-400">
                                                {item.hint}
                                            </span>
                                        </button>
                                    );
                                })
                            )}
                        </div>

                        <div className="flex items-center justify-between border-t border-white/[0.08] px-4 py-2 font-mono text-[10px] text-slate-500">
                            <span>↑ ↓ pilih • Enter jalankan</span>
                            <span>Esc tutup</span>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
