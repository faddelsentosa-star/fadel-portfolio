import React, { useState } from 'react';
import { router, useForm } from '@inertiajs/react';
import {
    AlertTriangle,
    Check,
    CheckCircle2,
    Copy,
    KeyRound,
    Loader2,
    QrCode,
    ShieldAlert,
    ShieldCheck,
    Smartphone,
    X,
} from 'lucide-react';
import type { AdminMfaStatus } from '@/types/portfolio';

interface AdminSecurityPanelProps {
    mfa: AdminMfaStatus;
}

export const AdminSecurityPanel: React.FC<AdminSecurityPanelProps> = ({ mfa }) => {
    const [copiedSecret, setCopiedSecret] = useState(false);
    const [copiedRecovery, setCopiedRecovery] = useState(false);
    const [showDisableForm, setShowDisableForm] = useState(false);
    const [switchingMode, setSwitchingMode] = useState(false);

    const pinForm = useForm({
        current_password: '',
        pin: '',
        pin_confirmation: '',
    });

    const totpConfirmForm = useForm({
        totp_code: '',
    });

    const disableTotpForm = useForm({
        current_password: '',
    });

    const handleSwitchMode = (mode: '2fa' | '3fa') => {
        if (mode === mfa.mfa_mode || switchingMode) return;
        setSwitchingMode(true);
        router.patch(
            '/admin/security/mfa-mode',
            { mfa_mode: mode },
            {
                preserveScroll: true,
                onFinish: () => setSwitchingMode(false),
            }
        );
    };

    const handleUpdatePin = (e: React.FormEvent) => {
        e.preventDefault();
        pinForm.patch('/admin/security/pin', {
            preserveScroll: true,
            onSuccess: () => pinForm.reset(),
        });
    };

    const handleStartTotp = () => {
        router.post('/admin/security/totp/setup', {}, { preserveScroll: true });
    };

    const handleCancelTotp = () => {
        router.post('/admin/security/totp/cancel', {}, { preserveScroll: true });
    };

    const handleConfirmTotp = (e: React.FormEvent) => {
        e.preventDefault();
        totpConfirmForm.post('/admin/security/totp/confirm', {
            preserveScroll: true,
            onSuccess: () => totpConfirmForm.reset(),
        });
    };

    const handleDisableTotp = (e: React.FormEvent) => {
        e.preventDefault();
        disableTotpForm.delete('/admin/security/totp', {
            preserveScroll: true,
            onSuccess: () => {
                disableTotpForm.reset();
                setShowDisableForm(false);
            },
        });
    };

    const copyText = async (text: string, onDone: (v: boolean) => void) => {
        try {
            if (navigator.clipboard && window.isSecureContext) {
                await navigator.clipboard.writeText(text);
            } else {
                const ta = document.createElement('textarea');
                ta.value = text;
                ta.style.position = 'fixed';
                ta.style.opacity = '0';
                document.body.appendChild(ta);
                ta.select();
                document.execCommand('copy');
                document.body.removeChild(ta);
            }
            onDone(true);
            window.setTimeout(() => onDone(false), 2000);
        } catch {
            // Silent fallback
        }
    };

    const disableError = (disableTotpForm.errors as Record<string, string | undefined>)
        .disable_totp_password || disableTotpForm.errors.current_password;

    return (
        <div className="space-y-6">
            {/* Warning Banner if using default PIN */}
            {mfa.is_default_pin && (
                <div className="flex items-start gap-3 rounded-2xl border border-amber-400/35 bg-amber-500/10 p-4 text-xs sm:text-sm text-amber-200">
                    <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                    <div className="space-y-1">
                        <p className="font-semibold text-amber-100">
                            Peringatan: Akun masih menggunakan Security PIN default
                        </p>
                        <p className="text-xs text-amber-200/85">
                            Demi keamanan produksi, segera ganti Security PIN 6 digit Anda pada formulir di bawah ini atau aktifkan Authenticator App (TOTP).
                        </p>
                    </div>
                </div>
            )}

            {/* One-Time Recovery Codes Banner */}
            {mfa.fresh_recovery_codes && mfa.fresh_recovery_codes.length > 0 && (
                <div className="rounded-2xl border border-emerald-400/40 bg-emerald-500/10 p-6 space-y-4">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="space-y-1">
                            <h3 className="flex items-center gap-2 font-display text-base font-bold text-emerald-200">
                                <KeyRound className="h-4 w-4 text-emerald-400" />
                                <span>8 Recovery Codes Anda (Hanya Ditampilkan Sekali!)</span>
                            </h3>
                            <p className="text-xs text-emerald-100/80">
                                Simpan kode berikut di tempat aman. Setiap kode hanya dapat digunakan sekali jika Anda kehilangan akses ke Authenticator App.
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={() =>
                                void copyText(
                                    mfa.fresh_recovery_codes!.join('\n'),
                                    setCopiedRecovery
                                )
                            }
                            className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/40 bg-emerald-500/20 px-3 py-1.5 font-mono text-xs text-emerald-100 hover:bg-emerald-500/30"
                        >
                            {copiedRecovery ? (
                                <>
                                    <Check className="h-3.5 w-3.5" />
                                    <span>Tersalin!</span>
                                </>
                            ) : (
                                <>
                                    <Copy className="h-3.5 w-3.5" />
                                    <span>Salin Semua Kode</span>
                                </>
                            )}
                        </button>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                        {mfa.fresh_recovery_codes.map((code) => (
                            <div
                                key={code}
                                className="rounded-xl border border-emerald-400/25 bg-[#05070D]/80 px-3 py-2 text-center font-mono text-xs font-bold tracking-wider text-emerald-200"
                            >
                                {code}
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* 1. MFA Mode Switcher */}
            <section className="glass-panel rounded-2xl p-6 space-y-4">
                <div className="space-y-1">
                    <h2 className="flex items-center gap-2 font-display text-lg font-bold text-white">
                        <ShieldCheck className="h-5 w-5 text-cyan-400" />
                        <span>Mode Verifikasi Login Admin</span>
                    </h2>
                    <p className="text-xs text-slate-400">
                        Pilih tingkat perlindungan autentikasi saat masuk ke `/admin/login`.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <button
                        type="button"
                        onClick={() => handleSwitchMode('2fa')}
                        disabled={switchingMode}
                        className={`rounded-2xl border p-5 text-left transition-all ${
                            mfa.mfa_mode === '2fa'
                                ? 'border-cyan-400/60 bg-cyan-500/15 shadow-[0_0_24px_rgba(34,211,238,0.16)]'
                                : 'border-white/10 bg-white/[0.03] hover:border-white/25'
                        }`}
                    >
                        <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-xs font-bold text-cyan-300">2FA • 2 LANGKAH</span>
                            {mfa.mfa_mode === '2fa' && (
                                <span className="inline-flex items-center gap-1 rounded-full bg-cyan-400/20 px-2.5 py-0.5 font-mono text-[10px] text-cyan-200">
                                    <CheckCircle2 className="h-3 w-3" /> Aktif
                                </span>
                            )}
                        </div>
                        <p className="mt-2 font-display text-base font-bold text-white">
                            Password + Email OTP
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                            Setelah password benar, masukkan 6 digit OTP yang dikirim ke email admin.
                        </p>
                    </button>

                    <button
                        type="button"
                        onClick={() => handleSwitchMode('3fa')}
                        disabled={switchingMode}
                        className={`rounded-2xl border p-5 text-left transition-all ${
                            mfa.mfa_mode === '3fa'
                                ? 'border-violet-400/60 bg-violet-500/15 shadow-[0_0_24px_rgba(139,92,246,0.18)]'
                                : 'border-white/10 bg-white/[0.03] hover:border-white/25'
                        }`}
                    >
                        <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-xs font-bold text-violet-300">
                                3FA • 3 LANGKAH (DIREKOMENDASIKAN)
                            </span>
                            {mfa.mfa_mode === '3fa' && (
                                <span className="inline-flex items-center gap-1 rounded-full bg-violet-400/20 px-2.5 py-0.5 font-mono text-[10px] text-violet-200">
                                    <CheckCircle2 className="h-3 w-3" /> Aktif
                                </span>
                            )}
                        </div>
                        <p className="mt-2 font-display text-base font-bold text-white">
                            Password + Email OTP + PIN / Authenticator
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                            Menambahkan faktor verifikasi ketiga berupa Authenticator App (TOTP) atau Security PIN 6 digit.
                        </p>
                    </button>
                </div>
            </section>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                {/* 2. Change Security PIN */}
                <form
                    onSubmit={handleUpdatePin}
                    className="glass-panel rounded-2xl p-6 space-y-4"
                >
                    <div className="space-y-1">
                        <h3 className="flex items-center gap-2 font-display text-lg font-bold text-white">
                            <KeyRound className="h-4 w-4 text-cyan-400" />
                            <span>Ubah Security PIN (6 Digit)</span>
                        </h3>
                        <p className="text-xs text-slate-400">
                            Digunakan pada Langkah 3 apabila Authenticator App (TOTP) belum diaktifkan.
                        </p>
                    </div>

                    <div>
                        <label htmlFor="pin-current-password" className="mb-1 block font-mono text-[11px] text-slate-400">
                            Password Saat Ini
                        </label>
                        <input
                            id="pin-current-password"
                            type="password"
                            required
                            value={pinForm.data.current_password}
                            onChange={(e) => pinForm.setData('current_password', e.target.value)}
                            className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
                        />
                        {pinForm.errors.current_password && (
                            <p className="mt-1 text-xs text-rose-400">{pinForm.errors.current_password}</p>
                        )}
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div>
                            <label htmlFor="pin-new" className="mb-1 block font-mono text-[11px] text-slate-400">
                                PIN Baru (6 Digit)
                            </label>
                            <input
                                id="pin-new"
                                type="password"
                                inputMode="numeric"
                                required
                                maxLength={6}
                                value={pinForm.data.pin}
                                onChange={(e) =>
                                    pinForm.setData('pin', e.target.value.replace(/\D/g, '').slice(0, 6))
                                }
                                placeholder="••••••"
                                className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-center font-mono tracking-[0.25em] text-sm text-white focus:border-cyan-400 focus:outline-none"
                            />
                            {pinForm.errors.pin && (
                                <p className="mt-1 text-xs text-rose-400">{pinForm.errors.pin}</p>
                            )}
                        </div>
                        <div>
                            <label htmlFor="pin-confirm" className="mb-1 block font-mono text-[11px] text-slate-400">
                                Ulangi PIN Baru
                            </label>
                            <input
                                id="pin-confirm"
                                type="password"
                                inputMode="numeric"
                                required
                                maxLength={6}
                                value={pinForm.data.pin_confirmation}
                                onChange={(e) =>
                                    pinForm.setData(
                                        'pin_confirmation',
                                        e.target.value.replace(/\D/g, '').slice(0, 6)
                                    )
                                }
                                placeholder="••••••"
                                className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-center font-mono tracking-[0.25em] text-sm text-white focus:border-cyan-400 focus:outline-none"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={pinForm.processing}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 py-2.5 text-xs font-bold text-slate-950 disabled:opacity-55"
                    >
                        {pinForm.processing ? (
                            <>
                                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                <span>Menyimpan PIN...</span>
                            </>
                        ) : (
                            <span>Simpan Security PIN Baru</span>
                        )}
                    </button>
                </form>

                {/* 3. Authenticator App (TOTP) */}
                <section className="glass-panel rounded-2xl p-6 space-y-4">
                    <div className="flex items-start justify-between gap-2">
                        <div className="space-y-1">
                            <h3 className="flex items-center gap-2 font-display text-lg font-bold text-white">
                                <Smartphone className="h-4 w-4 text-violet-400" />
                                <span>Authenticator App (TOTP)</span>
                            </h3>
                            <p className="text-xs text-slate-400">
                                Kompatibel dengan Google Authenticator, Authy, dan 1Password (RFC 6238).
                            </p>
                        </div>
                        <span
                            className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] ${
                                mfa.totp_enabled
                                    ? 'border-emerald-400/35 bg-emerald-500/15 text-emerald-300'
                                    : 'border-white/15 bg-white/[0.04] text-slate-400'
                            }`}
                        >
                            {mfa.totp_enabled ? 'Aktif' : 'Nonaktif'}
                        </span>
                    </div>

                    {mfa.totp_enabled ? (
                        <div className="space-y-4">
                            <div className="rounded-xl border border-emerald-400/25 bg-emerald-500/[0.06] p-4 text-xs text-emerald-100 space-y-1">
                                <p className="font-semibold">
                                    Authenticator App aktif sebagai verifikasi Langkah 3.
                                </p>
                                <p className="text-emerald-200/80">
                                    Sisa Recovery Codes tersimpan:{' '}
                                    <span className="font-mono font-bold">{mfa.recovery_codes_count}</span>
                                </p>
                            </div>

                            {!showDisableForm ? (
                                <button
                                    type="button"
                                    onClick={() => setShowDisableForm(true)}
                                    className="inline-flex items-center gap-2 rounded-xl border border-rose-400/35 bg-rose-500/10 px-4 py-2 font-mono text-xs text-rose-300 hover:bg-rose-500/20"
                                >
                                    <AlertTriangle className="h-3.5 w-3.5" />
                                    <span>Nonaktifkan Authenticator App</span>
                                </button>
                            ) : (
                                <form onSubmit={handleDisableTotp} className="space-y-3 rounded-xl border border-rose-400/30 bg-rose-500/[0.06] p-4">
                                    <label htmlFor="disable-totp-pass" className="block font-mono text-[11px] text-rose-200">
                                        Masukkan Password Saat Ini untuk Menonaktifkan
                                    </label>
                                    <input
                                        id="disable-totp-pass"
                                        type="password"
                                        required
                                        value={disableTotpForm.data.current_password}
                                        onChange={(e) =>
                                            disableTotpForm.setData('current_password', e.target.value)
                                        }
                                        className="w-full rounded-xl border border-white/10 bg-[#05070D]/80 px-3.5 py-2 text-sm text-white focus:border-rose-400 focus:outline-none"
                                    />
                                    {disableError && (
                                        <p className="text-xs text-rose-400">{disableError}</p>
                                    )}
                                    <div className="flex gap-2">
                                        <button
                                            type="submit"
                                            disabled={disableTotpForm.processing}
                                            className="rounded-xl bg-rose-500 px-4 py-2 text-xs font-bold text-white hover:bg-rose-600 disabled:opacity-55"
                                        >
                                            Konfirmasi Nonaktifkan
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setShowDisableForm(false)}
                                            className="rounded-xl border border-white/15 px-3 py-2 text-xs text-slate-300"
                                        >
                                            Batal
                                        </button>
                                    </div>
                                </form>
                            )}
                        </div>
                    ) : mfa.pending_totp ? (
                        <div className="space-y-4">
                            <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
                                <div
                                    className="shrink-0 overflow-hidden rounded-2xl border border-white/20 bg-white p-2.5 shadow-lg"
                                    dangerouslySetInnerHTML={{ __html: mfa.pending_totp.qr_svg }}
                                />
                                <div className="space-y-2.5 min-w-0 flex-1 text-xs">
                                    <p className="text-slate-300">
                                        1. Scan QR Code di samping menggunakan aplikasi Authenticator Anda.
                                    </p>
                                    <p className="text-slate-400">
                                        2. Atau masukkan kunci manual berikut:
                                    </p>
                                    <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#05070D]/80 px-3 py-2">
                                        <code className="flex-1 break-all font-mono text-[11px] text-cyan-300">
                                            {mfa.pending_totp.secret}
                                        </code>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                void copyText(
                                                    mfa.pending_totp!.secret,
                                                    setCopiedSecret
                                                )
                                            }
                                            className="shrink-0 rounded-lg border border-cyan-400/30 bg-cyan-500/10 p-1.5 text-cyan-300"
                                            aria-label="Salin kunci manual TOTP"
                                        >
                                            {copiedSecret ? (
                                                <Check className="h-3.5 w-3.5 text-emerald-400" />
                                            ) : (
                                                <Copy className="h-3.5 w-3.5" />
                                            )}
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <form onSubmit={handleConfirmTotp} className="space-y-3 border-t border-white/10 pt-4">
                                <label htmlFor="confirm-totp-code" className="block font-mono text-[11px] text-slate-400">
                                    3. Masukkan 6 Digit Kode dari Aplikasi Authenticator
                                </label>
                                <div className="flex flex-wrap items-center gap-2.5">
                                    <input
                                        id="confirm-totp-code"
                                        type="text"
                                        inputMode="numeric"
                                        required
                                        maxLength={6}
                                        value={totpConfirmForm.data.totp_code}
                                        onChange={(e) =>
                                            totpConfirmForm.setData(
                                                'totp_code',
                                                e.target.value.replace(/\D/g, '').slice(0, 6)
                                            )
                                        }
                                        placeholder="123456"
                                        className="w-40 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2 text-center font-mono text-base tracking-[0.25em] text-white focus:border-cyan-400 focus:outline-none"
                                    />
                                    <button
                                        type="submit"
                                        disabled={
                                            totpConfirmForm.processing ||
                                            totpConfirmForm.data.totp_code.length !== 6
                                        }
                                        className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 px-4 py-2.5 text-xs font-bold text-slate-950 disabled:opacity-55"
                                    >
                                        {totpConfirmForm.processing && (
                                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                        )}
                                        <span>Verifikasi &amp; Aktifkan</span>
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleCancelTotp}
                                        className="inline-flex items-center gap-1 rounded-xl border border-white/15 px-3 py-2.5 text-xs text-slate-300"
                                    >
                                        <X className="h-3.5 w-3.5" />
                                        <span>Batal</span>
                                    </button>
                                </div>
                                {totpConfirmForm.errors.totp_code && (
                                    <p className="text-xs text-rose-400">
                                        {totpConfirmForm.errors.totp_code}
                                    </p>
                                )}
                            </form>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            <p className="text-xs leading-relaxed text-slate-400">
                                Aktifkan TOTP untuk meningkatkan keamanan Langkah 3 menggunakan aplikasi Authenticator di ponsel Anda. Sistem akan otomatis membuat 8 Recovery Codes sekali pakai.
                            </p>
                            <button
                                type="button"
                                onClick={handleStartTotp}
                                className="inline-flex items-center gap-2 rounded-xl border border-violet-400/40 bg-violet-500/15 px-4 py-2.5 text-xs font-semibold text-violet-200 hover:bg-violet-500/25"
                            >
                                <QrCode className="h-4 w-4" />
                                <span>Aktifkan Authenticator App</span>
                            </button>
                        </div>
                    )}
                </section>
            </div>
        </div>
    );
};
