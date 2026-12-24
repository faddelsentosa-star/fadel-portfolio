import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, Loader2, Lock, Shield } from 'lucide-react';

export default function AdminLogin() {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/admin/login');
    };

    return (
        <>
            <Head title="Admin Login" />

            <div className="mx-auto flex min-h-[72vh] max-w-md flex-col justify-center px-4 py-12">
                <Link
                    href="/"
                    className="mb-6 inline-flex w-fit items-center gap-2 font-mono text-xs text-slate-400 hover:text-cyan-300"
                >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>Kembali ke Beranda</span>
                </Link>

                <form
                    onSubmit={handleSubmit}
                    className="glass-panel rounded-3xl border border-cyan-400/25 p-7 sm:p-8 space-y-5"
                >
                    <div className="space-y-2 text-center">
                        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/35 bg-cyan-500/15 text-cyan-300">
                            <Shield className="h-6 w-6" />
                        </div>
                        <h1 className="font-display text-2xl font-bold text-white">
                            Admin Mini-Dashboard
                        </h1>
                        <p className="text-xs text-slate-400">
                            Login dengan proteksi verifikasi bertahap (2FA / 3FA: Password, Email OTP, dan Security PIN / Authenticator).
                        </p>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 font-mono text-[10px] text-emerald-300">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            <span>Multi-Factor Protected</span>
                        </span>
                    </div>

                    <div>
                        <label htmlFor="admin-email" className="mb-1.5 block font-mono text-xs text-slate-400">
                            Email Admin
                        </label>
                        <input
                            id="admin-email"
                            type="email"
                            required
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            placeholder="faddelsentosa@gmail.com"
                            className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                        />
                        {errors.email && (
                            <p className="mt-1 text-xs text-rose-400">{errors.email}</p>
                        )}
                    </div>

                    <div>
                        <label htmlFor="admin-password" className="mb-1.5 block font-mono text-xs text-slate-400">
                            Password
                        </label>
                        <input
                            id="admin-password"
                            type="password"
                            required
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            placeholder="••••••••"
                            className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                        />
                        {errors.password && (
                            <p className="mt-1 text-xs text-rose-400">{errors.password}</p>
                        )}
                    </div>

                    <label className="flex items-center gap-2 text-xs text-slate-400 cursor-pointer">
                        <input
                            type="checkbox"
                            checked={data.remember}
                            onChange={(e) => setData('remember', e.target.checked)}
                            className="rounded border-white/20 bg-white/[0.05] text-cyan-400 focus:ring-cyan-400"
                        />
                        <span>Ingat sesi login ini</span>
                    </label>

                    <button
                        type="submit"
                        disabled={processing}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 py-3 text-sm font-bold text-slate-950 transition-all hover:opacity-95 disabled:opacity-60"
                    >
                        {processing ? (
                            <>
                                <Loader2 className="h-4 w-4 animate-spin" />
                                <span>Memverifikasi...</span>
                            </>
                        ) : (
                            <>
                                <Lock className="h-4 w-4" />
                                <span>Lanjut ke Verifikasi</span>
                            </>
                        )}
                    </button>
                </form>
            </div>
        </>
    );
}
