import React, { useEffect, useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { AnimatePresence, motion } from 'framer-motion';
import {
    Bot,
    Briefcase,
    Cpu,
    FileText,
    FolderGit2,
    Home,
    Mail,
    Menu,
    RotateCcw,
    Search,
    Shield,
    TrendingUp,
    User,
    X,
} from 'lucide-react';
import { useUi } from '@/Contexts/UiContext';
import type { SharedPageProps } from '@/types/portfolio';

export const NAV_ITEMS = [
    { href: '/', label: 'Beranda', icon: Home },
    { href: '/about', label: 'About', icon: User },
    { href: '/pengalaman', label: 'Pengalaman', icon: Briefcase },
    { href: '/skill', label: 'Skill', icon: Cpu },
    { href: '/progres', label: 'Progres', icon: TrendingUp },
    { href: '/proyek', label: 'Proyek', icon: FolderGit2 },
    { href: '/kontak', label: 'Kontak', icon: Mail },
] as const;

export const Navbar: React.FC = () => {
    const { url, props } = usePage<SharedPageProps>();
    const { openAiChat, openCommandPalette, openCvModal, replaySplash } = useUi();
    const [mobileOpen, setMobileOpen] = useState(false);

    const pathname = url.split('?')[0] || '/';

    useEffect(() => {
        setMobileOpen(false);
    }, [pathname]);

    const isActive = (href: string) => {
        if (href === '/') return pathname === '/';
        return pathname === href || pathname.startsWith(`${href}/`);
    };

    return (
        <>
            <header className="no-print sticky top-0 z-40 border-b border-white/[0.08] bg-[#05070D]/80 backdrop-blur-xl">
                <div className="mx-auto flex h-16 sm:h-[70px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
                    {/* Brand */}
                    <Link
                        href="/"
                        className="group flex items-center gap-2.5 shrink-0 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                    >
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/40 bg-gradient-to-br from-cyan-400/20 to-violet-500/25 shadow-[0_0_16px_rgba(34,211,238,0.22)] transition-transform duration-200 group-hover:scale-105">
                            <span className="bg-gradient-to-r from-cyan-300 to-violet-400 bg-clip-text font-display text-xs font-bold tracking-tight text-transparent">
                                FS
                            </span>
                        </div>
                        <span className="font-display text-base sm:text-lg font-bold tracking-wider text-white">
                            FADEL<span className="text-cyan-400">.DEV</span>
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav
                        aria-label="Navigasi Utama"
                        className="hidden xl:flex items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.02] p-1"
                    >
                        {NAV_ITEMS.map((item) => {
                            const active = isActive(item.href);
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                                        active ? 'text-white' : 'text-slate-400 hover:text-slate-100'
                                    }`}
                                >
                                    {active && (
                                        <motion.span
                                            layoutId="activeNavIndicator"
                                            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                                            className="absolute inset-0 -z-10 rounded-full border border-cyan-400/35 bg-gradient-to-r from-cyan-500/20 to-violet-500/20 shadow-[0_0_18px_rgba(34,211,238,0.24)]"
                                        />
                                    )}
                                    {item.label}
                                </Link>
                            );
                        })}
                    </nav>

                    {/* Right Utility Actions */}
                    <div className="flex items-center gap-2 shrink-0">
                        <button
                            type="button"
                            onClick={openCommandPalette}
                            title="Command Palette (Ctrl+K)"
                            aria-label="Buka Command Palette"
                            className="hidden md:inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-2.5 py-1.5 font-mono text-[11px] text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                        >
                            <Search className="h-3.5 w-3.5 text-cyan-400" />
                            <span className="hidden lg:inline">Cari</span>
                            <kbd className="rounded bg-white/[0.08] px-1.5 py-0.5 text-[10px] text-slate-400">
                                Ctrl+K
                            </kbd>
                        </button>

                        <button
                            type="button"
                            onClick={replaySplash}
                            title="Replay Intro Splash Screen"
                            aria-label="Replay Intro"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition-all hover:border-cyan-400/40 hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                        >
                            <RotateCcw className="h-3.5 w-3.5" />
                        </button>

                        <button
                            type="button"
                            onClick={openCvModal}
                            title="Preview & Cetak CV (PDF)"
                            aria-label="Preview CV"
                            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-2.5 py-1.5 font-mono text-[11px] text-slate-200 transition-all hover:border-violet-400/40 hover:text-violet-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                        >
                            <FileText className="h-3.5 w-3.5 text-violet-400" />
                            <span>CV</span>
                        </button>

                        <button
                            type="button"
                            onClick={() => openAiChat()}
                            aria-label="Buka Fadel AI Assistant"
                            className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/35 bg-gradient-to-r from-cyan-500/15 to-violet-500/20 px-3 py-1.5 font-mono text-[11px] text-cyan-200 shadow-[0_0_16px_rgba(34,211,238,0.18)] transition-all hover:border-cyan-300 hover:shadow-[0_0_22px_rgba(139,92,246,0.34)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                        >
                            <Bot className="h-3.5 w-3.5 text-cyan-300" />
                            <span>Tanya AI</span>
                        </button>

                        <button
                            type="button"
                            onClick={() => setMobileOpen(true)}
                            aria-label="Buka Menu Navigasi"
                            className="inline-flex xl:hidden h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-slate-200 transition-colors hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                        >
                            <Menu className="h-5 w-5" />
                        </button>
                    </div>
                </div>
            </header>

            {/* Mobile Slide-Over Drawer */}
            <AnimatePresence>
                {mobileOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setMobileOpen(false)}
                            className="no-print fixed inset-0 z-50 bg-black/70 backdrop-blur-sm xl:hidden"
                        />
                        <motion.aside
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
                            className="no-print fixed top-0 right-0 z-50 flex h-full w-72 flex-col justify-between border-l border-white/10 bg-[#090D18]/95 p-6 backdrop-blur-2xl xl:hidden"
                        >
                            <div className="space-y-6">
                                <div className="flex items-center justify-between">
                                    <span className="font-display text-lg font-bold text-white">
                                        FADEL<span className="text-cyan-400">.DEV</span>
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() => setMobileOpen(false)}
                                        aria-label="Tutup Menu"
                                        className="rounded-xl bg-white/[0.05] p-2 text-slate-300 hover:text-white"
                                    >
                                        <X className="h-5 w-5" />
                                    </button>
                                </div>

                                <div className="space-y-1.5">
                                    {NAV_ITEMS.map((item) => {
                                        const Icon = item.icon;
                                        const active = isActive(item.href);
                                        return (
                                            <Link
                                                key={item.href}
                                                href={item.href}
                                                className={`relative flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                                                    active
                                                        ? 'text-cyan-200'
                                                        : 'text-slate-300 hover:bg-white/[0.05]'
                                                }`}
                                            >
                                                {active && (
                                                    <motion.span
                                                        layoutId="activeMobileNavIndicator"
                                                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                                                        className="absolute inset-0 -z-10 rounded-xl border border-cyan-400/35 bg-cyan-500/15 shadow-[0_0_16px_rgba(34,211,238,0.18)]"
                                                    />
                                                )}
                                                <Icon className="h-4 w-4" />
                                                <span>{item.label}</span>
                                            </Link>
                                        );
                                    })}
                                </div>

                                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setMobileOpen(false);
                                            openCvModal();
                                        }}
                                        className="flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] py-2 font-mono text-xs text-slate-200 hover:border-violet-400/40"
                                    >
                                        <FileText className="h-3.5 w-3.5 text-violet-400" />
                                        CV PDF
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setMobileOpen(false);
                                            openCommandPalette();
                                        }}
                                        className="flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] py-2 font-mono text-xs text-slate-200 hover:border-cyan-400/40"
                                    >
                                        <Search className="h-3.5 w-3.5 text-cyan-400" />
                                        Cari
                                    </button>
                                </div>
                            </div>

                            <div className="space-y-3 border-t border-white/10 pt-4 text-xs text-slate-400">
                                <Link
                                    href={props.auth.user ? '/admin' : '/admin/login'}
                                    className="flex items-center gap-2 font-mono text-[11px] text-slate-400 hover:text-cyan-300"
                                >
                                    <Shield className="h-3.5 w-3.5" />
                                    <span>{props.auth.user ? 'Admin Dashboard' : 'Admin Login'}</span>
                                </Link>
                                <div className="inline-flex items-center gap-2 font-mono text-emerald-300">
                                    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                                    <span>Open to Work • Bogor</span>
                                </div>
                            </div>
                        </motion.aside>
                    </>
                )}
            </AnimatePresence>
        </>
    );
};
