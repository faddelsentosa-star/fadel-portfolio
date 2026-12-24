import React, { useState } from 'react';
import { Head, useForm, usePage } from '@inertiajs/react';
import { motion } from 'framer-motion';
import {
    Check,
    Copy,
    Loader2,
    Mail,
    MapPin,
    MessageCircle,
    Music2,
    Send,
} from 'lucide-react';
import { GithubIcon, InstagramIcon } from '@/Components/BrandIcons';
import { ScrollReveal } from '@/Components/ScrollReveal';
import { SpotlightCard } from '@/Components/SpotlightCard';
import { useUi } from '@/Contexts/UiContext';
import type { SharedPageProps } from '@/types/portfolio';

export default function Contact() {
    const { props } = usePage<SharedPageProps>();
    const { pushToast } = useUi();
    const owner = props.owner;
    const [copied, setCopied] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        subject: '',
        message: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/kontak', {
            preserveScroll: true,
            onSuccess: () => reset(),
        });
    };

    const copyEmail = async () => {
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

    return (
        <>
            <Head title="Kontak" />

            <div className="mx-auto max-w-7xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
                <ScrollReveal className="space-y-2">
                    <span className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-400">
                        Hubungi Saya
                    </span>
                    <h1 className="font-display text-3xl font-bold text-white sm:text-5xl">
                        Mari Berkolaborasi
                    </h1>
                    <p className="max-w-2xl text-sm text-slate-400 sm:text-base">
                        Pesan dari formulir ini divalidasi oleh Laravel Controller dan disimpan langsung ke tabel `contact_messages` di database MySQL.
                    </p>
                </ScrollReveal>

                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                    {/* Direct Contact Cards */}
                    <ScrollReveal delay={0.05} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
                        <SpotlightCard accent="cyan" className="p-5">
                            <div className="flex items-center justify-between gap-3">
                                <div className="flex items-center gap-3.5 min-w-0">
                                    <div className="rounded-xl border border-cyan-400/25 bg-cyan-500/15 p-2.5 text-cyan-300">
                                        <Mail className="h-5 w-5" />
                                    </div>
                                    <div className="min-w-0">
                                        <p className="font-mono text-[11px] text-slate-400">Email</p>
                                        <p className="truncate text-sm font-semibold text-white">
                                            {owner.email}
                                        </p>
                                    </div>
                                </div>
                                <button
                                    type="button"
                                    onClick={copyEmail}
                                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-3 py-1.5 font-mono text-xs text-cyan-300 hover:bg-cyan-400/20"
                                >
                                    {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                                    <span>{copied ? 'Disalin' : 'Salin'}</span>
                                </button>
                            </div>
                        </SpotlightCard>

                        <a href={owner.whatsapp} target="_blank" rel="noopener noreferrer" className="block">
                            <SpotlightCard accent="emerald" className="p-5">
                                <div className="flex items-center gap-3.5">
                                    <div className="rounded-xl border border-emerald-400/25 bg-emerald-500/15 p-2.5 text-emerald-300">
                                        <MessageCircle className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <p className="font-mono text-[11px] text-slate-400">WhatsApp</p>
                                        <p className="text-sm font-semibold text-white">Chat Langsung via WA</p>
                                    </div>
                                </div>
                            </SpotlightCard>
                        </a>

                        <a href={owner.github} target="_blank" rel="noopener noreferrer" className="block">
                            <SpotlightCard accent="violet" className="p-5">
                                <div className="flex items-center gap-3.5">
                                    <div className="rounded-xl border border-violet-400/25 bg-violet-500/15 p-2.5 text-violet-300">
                                        <GithubIcon className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <p className="font-mono text-[11px] text-slate-400">GitHub</p>
                                        <p className="text-sm font-semibold text-white">{owner.github_handle}</p>
                                    </div>
                                </div>
                            </SpotlightCard>
                        </a>

                        <a href={owner.instagram} target="_blank" rel="noopener noreferrer" className="block">
                            <SpotlightCard accent="cyan" className="p-5">
                                <div className="flex items-center gap-3.5">
                                    <div className="rounded-xl border border-pink-400/25 bg-pink-500/15 p-2.5 text-pink-300">
                                        <InstagramIcon className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <p className="font-mono text-[11px] text-slate-400">Instagram</p>
                                        <p className="text-sm font-semibold text-white">{owner.instagram_handle}</p>
                                    </div>
                                </div>
                            </SpotlightCard>
                        </a>

                        <a href={owner.tiktok} target="_blank" rel="noopener noreferrer" className="block">
                            <SpotlightCard accent="violet" className="p-5">
                                <div className="flex items-center gap-3.5">
                                    <div className="rounded-xl border border-sky-400/25 bg-sky-500/15 p-2.5 text-sky-300">
                                        <Music2 className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <p className="font-mono text-[11px] text-slate-400">TikTok</p>
                                        <p className="text-sm font-semibold text-white">{owner.tiktok_handle}</p>
                                    </div>
                                </div>
                            </SpotlightCard>
                        </a>

                        <SpotlightCard accent="amber" className="p-5">
                            <div className="flex items-center gap-3.5">
                                <div className="rounded-xl border border-amber-400/25 bg-amber-500/15 p-2.5 text-amber-300">
                                    <MapPin className="h-5 w-5" />
                                </div>
                                <div>
                                    <p className="font-mono text-[11px] text-slate-400">Lokasi</p>
                                    <p className="text-sm font-semibold text-white">{owner.location}</p>
                                </div>
                            </div>
                        </SpotlightCard>
                    </ScrollReveal>

                    {/* Full Contact Form */}
                    <ScrollReveal delay={0.1} className="lg:col-span-7">
                        <form
                            onSubmit={handleSubmit}
                            className="glass-panel rounded-2xl p-6 sm:p-8 space-y-5"
                        >
                            <h2 className="font-display text-xl font-bold text-white">
                                Kirim Pesan Langsung
                            </h2>

                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div>
                                    <label
                                        htmlFor="contact-name"
                                        className="mb-1.5 block font-mono text-xs text-slate-400"
                                    >
                                        Nama Lengkap
                                    </label>
                                    <input
                                        id="contact-name"
                                        type="text"
                                        required
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        placeholder="Nama Anda"
                                        className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400/40"
                                    />
                                    {errors.name && (
                                        <p className="mt-1 text-xs text-rose-400">{errors.name}</p>
                                    )}
                                </div>

                                <div>
                                    <label
                                        htmlFor="contact-email"
                                        className="mb-1.5 block font-mono text-xs text-slate-400"
                                    >
                                        Alamat Email
                                    </label>
                                    <input
                                        id="contact-email"
                                        type="email"
                                        required
                                        value={data.email}
                                        onChange={(e) => setData('email', e.target.value)}
                                        placeholder="email@domain.com"
                                        className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400/40"
                                    />
                                    {errors.email && (
                                        <p className="mt-1 text-xs text-rose-400">{errors.email}</p>
                                    )}
                                </div>
                            </div>

                            <div>
                                <label
                                    htmlFor="contact-subject"
                                    className="mb-1.5 block font-mono text-xs text-slate-400"
                                >
                                    Subjek
                                </label>
                                <input
                                    id="contact-subject"
                                    type="text"
                                    required
                                    value={data.subject}
                                    onChange={(e) => setData('subject', e.target.value)}
                                    placeholder="Diskusi Proyek / Tawaran Kerja / Kolaborasi"
                                    className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400/40"
                                />
                                {errors.subject && (
                                    <p className="mt-1 text-xs text-rose-400">{errors.subject}</p>
                                )}
                            </div>

                            <div>
                                <label
                                    htmlFor="contact-message"
                                    className="mb-1.5 block font-mono text-xs text-slate-400"
                                >
                                    Pesan
                                </label>
                                <textarea
                                    id="contact-message"
                                    rows={6}
                                    required
                                    value={data.message}
                                    onChange={(e) => setData('message', e.target.value)}
                                    placeholder="Tuliskan detail kebutuhan, timeline, atau pesan Anda..."
                                    className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400/40"
                                />
                                {errors.message && (
                                    <p className="mt-1 text-xs text-rose-400">{errors.message}</p>
                                )}
                            </div>

                            <motion.button
                                type="submit"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.96 }}
                                disabled={processing}
                                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 px-7 py-3.5 text-sm font-bold text-slate-950 shadow-[0_0_22px_rgba(34,211,238,0.28)] transition-opacity hover:opacity-95 disabled:opacity-60 sm:w-auto"
                            >
                                {processing ? (
                                    <>
                                        <Loader2 className="h-4 w-4 animate-spin" />
                                        <span>Menyimpan Pesan...</span>
                                    </>
                                ) : (
                                    <>
                                        <span>Kirim Pesan Sekarang</span>
                                        <Send className="h-4 w-4" />
                                    </>
                                )}
                            </motion.button>
                        </form>
                    </ScrollReveal>
                </div>
            </div>
        </>
    );
}
