import React, { useEffect, useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { motion } from 'framer-motion';
import {
    Check,
    Clock,
    Copy,
    Loader2,
    Mail,
    MessageCircle,
    Music2,
    Send,
    Shield,
} from 'lucide-react';
import { GithubIcon, InstagramIcon } from '@/Components/BrandIcons';
import { ScrollReveal } from '@/Components/ScrollReveal';
import { useUi } from '@/Contexts/UiContext';
import type { SharedPageProps } from '@/types/portfolio';

export const Footer: React.FC = () => {
    const { props } = usePage<SharedPageProps>();
    const { pushToast } = useUi();
    const owner = props.owner;

    const [wibTime, setWibTime] = useState('--:--:-- WIB');
    const [copied, setCopied] = useState(false);

    // Quick message form state (POST /api/messages)
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [formError, setFormError] = useState<string | null>(null);

    useEffect(() => {
        const updateClock = () => {
            try {
                const now = new Date();
                const formatted = new Intl.DateTimeFormat('id-ID', {
                    timeZone: 'Asia/Jakarta',
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit',
                    hour12: false,
                })
                    .format(now)
                    .replace(/\./g, ':');
                setWibTime(`${formatted} WIB`);
            } catch {
                setWibTime(`${new Date().toLocaleTimeString()} WIB`);
            }
        };
        updateClock();
        const interval = window.setInterval(updateClock, 1000);
        return () => window.clearInterval(interval);
    }, []);

    const handleCopyEmail = async () => {
        try {
            if (navigator.clipboard && window.isSecureContext) {
                await navigator.clipboard.writeText(owner.email);
            } else {
                const ta = document.createElement('textarea');
                ta.value = owner.email;
                ta.style.position = 'fixed';
                ta.style.opacity = '0';
                document.body.appendChild(ta);
                ta.select();
                document.execCommand('copy');
                document.body.removeChild(ta);
            }
            setCopied(true);
            pushToast(`Email ${owner.email} berhasil disalin!`, 'success');
            window.setTimeout(() => setCopied(false), 2000);
        } catch {
            pushToast(`Email: ${owner.email}`, 'info');
        }
    };

    const handleFooterSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setFormError(null);
        setSubmitting(true);

        try {
            const response = await fetch('/api/messages', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                },
                body: JSON.stringify({
                    name: name.trim(),
                    email: email.trim(),
                    subject: 'Pesan Cepat via Footer',
                    message: message.trim(),
                }),
            });

            const data = (await response.json().catch(() => ({}))) as {
                message?: string;
                errors?: Record<string, string[]>;
            };

            if (!response.ok) {
                const firstError = data.errors
                    ? Object.values(data.errors).flat()[0]
                    : data.message;
                setFormError(firstError || 'Gagal mengirim pesan. Periksa kembali isian Anda.');
                pushToast(firstError || 'Gagal mengirim pesan.', 'error');
                return;
            }

            setName('');
            setEmail('');
            setMessage('');
            pushToast(
                data.message || 'Pesan berhasil dikirim! Terima kasih telah menghubungi Fadel.',
                'success'
            );
        } catch {
            setFormError('Tidak dapat terhubung ke server. Coba beberapa saat lagi.');
            pushToast('Koneksi gagal saat mengirim pesan.', 'error');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <footer className="no-print relative z-10 mt-20 border-t border-white/[0.08] bg-[#060913]/90 backdrop-blur-2xl">
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8">
                {/* Brand & Real-Time WIB Clock */}
                <ScrollReveal delay={0.02} className="space-y-5 lg:col-span-4">
                    <div className="flex items-center gap-2.5">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/40 bg-gradient-to-br from-cyan-400/20 to-violet-500/25">
                            <span className="font-display text-xs font-bold text-cyan-300">FS</span>
                        </div>
                        <span className="font-display text-xl font-bold text-white">
                            FADEL<span className="text-cyan-400">.DEV</span>
                        </span>
                    </div>

                    <p className="text-sm leading-relaxed text-slate-400 max-w-sm">
                        Mengintegrasikan rekayasa web full-stack, sistem informasi, otomasi AI, dan visualisasi 3D interaktif dari Parung, Bogor.
                    </p>

                    <div className="inline-flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2 font-mono text-xs text-cyan-300">
                        <Clock className="h-4 w-4 text-violet-400" />
                        <span className="tabular-nums">{wibTime}</span>
                    </div>

                    <div className="flex items-center gap-2 font-mono text-xs text-emerald-300">
                        <span className="relative flex h-2.5 w-2.5">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                        </span>
                        <span>Open to Work &amp; Collaboration</span>
                    </div>
                </ScrollReveal>

                {/* Quick Navigation & Neon Social Icons */}
                <ScrollReveal delay={0.08} className="space-y-6 lg:col-span-4">
                    <div>
                        <h3 className="mb-3 font-display text-xs font-bold uppercase tracking-[0.18em] text-white">
                            Navigasi Cepat
                        </h3>
                        <div className="grid grid-cols-2 gap-2 text-sm text-slate-400">
                            <Link href="/" className="hover:text-cyan-300 transition-colors">→ Beranda</Link>
                            <Link href="/about" className="hover:text-cyan-300 transition-colors">→ About</Link>
                            <Link href="/pengalaman" className="hover:text-cyan-300 transition-colors">→ Pengalaman</Link>
                            <Link href="/skill" className="hover:text-cyan-300 transition-colors">→ Skill</Link>
                            <Link href="/progres" className="hover:text-cyan-300 transition-colors">→ Progres</Link>
                            <Link href="/proyek" className="hover:text-cyan-300 transition-colors">→ Proyek</Link>
                            <Link href="/kontak" className="hover:text-cyan-300 transition-colors">→ Kontak</Link>
                            <Link
                                href={props.auth.user ? '/admin' : '/admin/login'}
                                className="inline-flex items-center gap-1.5 hover:text-violet-300 transition-colors"
                            >
                                <Shield className="h-3.5 w-3.5" />
                                <span>Admin</span>
                            </Link>
                        </div>
                    </div>

                    <div>
                        <h3 className="mb-3 font-display text-xs font-bold uppercase tracking-[0.18em] text-white">
                            Sosial &amp; Kontak
                        </h3>
                        <div className="flex flex-wrap items-center gap-2.5">
                            <a
                                href={owner.instagram}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Instagram"
                                title={`Instagram ${owner.instagram_handle}`}
                                className="rounded-xl border border-white/10 bg-white/[0.05] p-2.5 text-slate-300 transition-all hover:-translate-y-0.5 hover:border-pink-400/50 hover:text-pink-400 hover:shadow-[0_0_16px_rgba(244,114,182,0.3)]"
                            >
                                <InstagramIcon className="h-4 w-4" />
                            </a>
                            <a
                                href={owner.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="GitHub"
                                title={`GitHub ${owner.github_handle}`}
                                className="rounded-xl border border-white/10 bg-white/[0.05] p-2.5 text-slate-300 transition-all hover:-translate-y-0.5 hover:border-cyan-400/50 hover:text-cyan-300 hover:shadow-[0_0_16px_rgba(34,211,238,0.3)]"
                            >
                                <GithubIcon className="h-4 w-4" />
                            </a>
                            <a
                                href={owner.tiktok}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="TikTok"
                                title={`TikTok ${owner.tiktok_handle}`}
                                className="rounded-xl border border-white/10 bg-white/[0.05] p-2.5 text-slate-300 transition-all hover:-translate-y-0.5 hover:border-violet-400/50 hover:text-violet-400 hover:shadow-[0_0_16px_rgba(139,92,246,0.3)]"
                            >
                                <Music2 className="h-4 w-4" />
                            </a>
                            <a
                                href={owner.whatsapp}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="WhatsApp"
                                title="WhatsApp"
                                className="rounded-xl border border-white/10 bg-white/[0.05] p-2.5 text-slate-300 transition-all hover:-translate-y-0.5 hover:border-emerald-400/50 hover:text-emerald-400 hover:shadow-[0_0_16px_rgba(52,211,153,0.3)]"
                            >
                                <MessageCircle className="h-4 w-4" />
                            </a>
                            <a
                                href={`mailto:${owner.email}`}
                                aria-label="Email"
                                title={`Email ${owner.email}`}
                                className="rounded-xl border border-white/10 bg-white/[0.05] p-2.5 text-slate-300 transition-all hover:-translate-y-0.5 hover:border-amber-400/50 hover:text-amber-300 hover:shadow-[0_0_16px_rgba(251,191,36,0.3)]"
                            >
                                <Mail className="h-4 w-4" />
                            </a>
                        </div>

                        <div className="mt-3 flex flex-wrap items-center gap-2 font-mono text-xs text-slate-400">
                            <span>{owner.email}</span>
                            <button
                                type="button"
                                onClick={handleCopyEmail}
                                className="inline-flex items-center gap-1 rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-2 py-0.5 text-[11px] text-cyan-300 transition-colors hover:bg-cyan-400/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                            >
                                {copied ? (
                                    <>
                                        <Check className="h-3 w-3 text-emerald-400" />
                                        <span className="text-emerald-300">Disalin</span>
                                    </>
                                ) : (
                                    <>
                                        <Copy className="h-3 w-3" />
                                        <span>Salin</span>
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </ScrollReveal>

                {/* Embedded Quick Message Form -> POST /api/messages */}
                <ScrollReveal delay={0.14} className="lg:col-span-4">
                    <form
                        onSubmit={handleFooterSubmit}
                        className="glass-panel space-y-3 rounded-2xl p-5"
                    >
                        <h3 className="flex items-center gap-2 font-display text-sm font-bold text-white">
                            <Send className="h-4 w-4 text-cyan-400" />
                            <span>Kirim Pesan Cepat</span>
                        </h3>

                        <div>
                            <label htmlFor="footer-name" className="sr-only">Nama Anda</label>
                            <input
                                id="footer-name"
                                type="text"
                                required
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Nama Anda"
                                className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400/40"
                            />
                        </div>

                        <div>
                            <label htmlFor="footer-email" className="sr-only">Email Anda</label>
                            <input
                                id="footer-email"
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Email Anda"
                                className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400/40"
                            />
                        </div>

                        <div>
                            <label htmlFor="footer-message" className="sr-only">Pesan singkat</label>
                            <textarea
                                id="footer-message"
                                rows={2}
                                required
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                placeholder="Tulis pesan singkat..."
                                className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400/40"
                            />
                        </div>

                        {formError && (
                            <p className="text-[11px] text-rose-400" role="alert">
                                {formError}
                            </p>
                        )}

                        <motion.button
                            type="submit"
                            whileHover={{ scale: 1.015 }}
                            whileTap={{ scale: 0.97 }}
                            disabled={submitting}
                            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 py-2.5 text-xs font-bold text-slate-950 transition-opacity hover:opacity-95 disabled:opacity-60"
                        >
                            {submitting ? (
                                <>
                                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                    <span>Mengirim...</span>
                                </>
                            ) : (
                                <>
                                    <span>Kirim Pesan</span>
                                    <Send className="h-3.5 w-3.5" />
                                </>
                            )}
                        </motion.button>
                    </form>
                </ScrollReveal>
            </div>

            <div className="border-t border-white/[0.06] px-4 py-5 text-center font-mono text-[11px] text-slate-500">
                © {new Date().getFullYear()} Muhammad Fadel Sentosa (FADEL.DEV) — Laravel 12, React, TypeScript, Inertia &amp; Three.js.
            </div>
        </footer>
    );
};
