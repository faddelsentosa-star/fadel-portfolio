import React, { useEffect, useRef, useState } from 'react';
import { Head, router, useForm } from '@inertiajs/react';
import { AnimatePresence, motion } from 'framer-motion';
import {
    ArrowLeft,
    CheckCircle2,
    KeyRound,
    Loader2,
    MailCheck,
    RefreshCw,
    ShieldCheck,
    Smartphone,
} from 'lucide-react';

interface AdminVerifyProps {
    step: 2 | 3;
    mfaMode: '2fa' | '3fa';
    maskedEmail: string;
    hasTotp: boolean;
    hasRecoveryCodes: boolean;
    challengeExpiresIn: number;
    otpExpiresIn: number;
    resendCooldown: number;
}

function formatSeconds(sec: number): string {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export default function AdminVerify({
    step,
    mfaMode,
    maskedEmail,
    hasTotp,
    hasRecoveryCodes,
    otpExpiresIn,
    resendCooldown,
}: AdminVerifyProps) {
    const [otpDigits, setOtpDigits] = useState<string[]>(['', '', '', '', '', '']);
    const [otpTimer, setOtpTimer] = useState(otpExpiresIn);
    const [cooldownTimer, setCooldownTimer] = useState(resendCooldown);
    const [resending, setResending] = useState(false);
    const [useRecovery, setUseRecovery] = useState(false);

    const digitRefs = useRef<(HTMLInputElement | null)[]>([]);

    const otpForm = useForm({ code: '' });
    const factorForm = useForm<{ method: 'pin' | 'totp' | 'recovery'; code: string }>({
        method: hasTotp ? 'totp' : 'pin',
        code: '',
    });

    useEffect(() => {
        setOtpTimer(otpExpiresIn);
    }, [otpExpiresIn]);

    useEffect(() => {
        setCooldownTimer(resendCooldown);
    }, [resendCooldown]);

    useEffect(() => {
        setUseRecovery(false);
        factorForm.setData({
            method: hasTotp ? 'totp' : 'pin',
            code: '',
        });
        factorForm.clearErrors();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [step, hasTotp]);

    useEffect(() => {
        const interval = window.setInterval(() => {
            setOtpTimer((prev) => (prev > 0 ? prev - 1 : 0));
            setCooldownTimer((prev) => (prev > 0 ? prev - 1 : 0));
        }, 1000);
        return () => window.clearInterval(interval);
    }, []);

    useEffect(() => {
        if (step === 2) {
            window.setTimeout(() => digitRefs.current[0]?.focus(), 120);
        }
    }, [step]);

    const handleDigitChange = (idx: number, value: string) => {
        const digit = value.replace(/\D/g, '').slice(-1);
        const next = [...otpDigits];
        next[idx] = digit;
        setOtpDigits(next);
        otpForm.setData('code', next.join(''));
        if (digit && idx < 5) {
            digitRefs.current[idx + 1]?.focus();
        }
    };

    const handleDigitKeyDown = (idx: number, e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Backspace' && !otpDigits[idx] && idx > 0) {
            digitRefs.current[idx - 1]?.focus();
        }
    };

    const handleDigitPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
        e.preventDefault();
        const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
        if (!pasted) return;
        const next = ['', '', '', '', '', ''];
        for (let i = 0; i < pasted.length; i++) {
            next[i] = pasted[i];
        }
        setOtpDigits(next);
        otpForm.setData('code', next.join(''));
        const focusIdx = Math.min(5, pasted.length);
        digitRefs.current[focusIdx]?.focus();
    };

    const submitOtp = (e: React.FormEvent) => {
        e.preventDefault();
        const combined = otpDigits.join('');
        otpForm.transform(() => ({ code: combined }));
        otpForm.post('/admin/verify/otp', {
            preserveScroll: true,
        });
    };

    const handleResend = () => {
        if (cooldownTimer > 0 || resending) return;
        setResending(true);
        router.post(
            '/admin/verify/otp/resend',
            {},
            {
                preserveScroll: true,
                onSuccess: () => {
                    setOtpDigits(['', '', '', '', '', '']);
                    otpForm.setData('code', '');
                    window.setTimeout(() => digitRefs.current[0]?.focus(), 100);
                },
                onFinish: () => setResending(false),
            }
        );
    };

    const toggleRecoveryMode = () => {
        const nextUseRecovery = !useRecovery;
        setUseRecovery(nextUseRecovery);
        factorForm.clearErrors();
        factorForm.setData({
            method: nextUseRecovery ? 'recovery' : hasTotp ? 'totp' : 'pin',
            code: '',
        });
    };

    const submitFactor = (e: React.FormEvent) => {
        e.preventDefault();
        factorForm.post('/admin/verify/factor', {
            preserveScroll: true,
        });
    };

    const handleCancel = () => {
        router.post('/admin/verify/cancel');
    };

    const totalSteps = mfaMode === '3fa' ? 3 : 2;
    const steps = [
        { num: 1, label: 'Password' },
        { num: 2, label: 'Email OTP' },
        ...(mfaMode === '3fa' ? [{ num: 3, label: hasTotp ? 'Authenticator' : 'Security PIN' }] : []),
    ];

    return (
        <>
            <Head title="Verifikasi Login Admin" />

            <div className="mx-auto flex min-h-[76vh] max-w-lg flex-col justify-center px-4 py-12">
                <button
                    type="button"
                    onClick={handleCancel}
                    className="mb-6 inline-flex w-fit items-center gap-2 font-mono text-xs text-slate-400 transition-colors hover:text-cyan-300"
                >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>Batalkan &amp; Kembali ke Login</span>
                </button>

                <div className="glass-panel rounded-3xl border border-cyan-400/25 p-7 sm:p-8 space-y-6">
                    {/* Header */}
                    <div className="space-y-2 text-center">
                        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/35 bg-cyan-500/15 text-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.2)]">
                            <ShieldCheck className="h-6 w-6" />
                        </div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-cyan-400">
                            Autentikasi {totalSteps} Langkah ({mfaMode.toUpperCase()})
                        </p>
                        <h1 className="font-display text-2xl font-bold text-white">
                            Verifikasi Keamanan Admin
                        </h1>
                    </div>

                    {/* Visual Stepper */}
                    <div className="flex items-center justify-between gap-2 px-1">
                        {steps.map((s, idx) => {
                            const done = s.num < step;
                            const active = s.num === step;
                            return (
                                <React.Fragment key={s.num}>
                                    <div className="flex flex-col items-center gap-1.5 min-w-0">
                                        <div
                                            className={`flex h-9 w-9 items-center justify-center rounded-full border font-mono text-xs font-bold transition-all ${
                                                done
                                                    ? 'border-emerald-400 bg-emerald-500/20 text-emerald-300'
                                                    : active
                                                      ? 'border-cyan-400 bg-cyan-500/20 text-cyan-200 shadow-[0_0_16px_rgba(34,211,238,0.35)]'
                                                      : 'border-white/15 bg-white/[0.03] text-slate-500'
                                            }`}
                                        >
                                            {done ? <CheckCircle2 className="h-4 w-4" /> : s.num}
                                        </div>
                                        <span
                                            className={`truncate font-mono text-[10px] ${
                                                active
                                                    ? 'text-cyan-300 font-semibold'
                                                    : done
                                                      ? 'text-emerald-300'
                                                      : 'text-slate-500'
                                            }`}
                                        >
                                            {s.label}
                                        </span>
                                    </div>
                                    {idx < steps.length - 1 && (
                                        <div
                                            className={`mb-5 h-0.5 flex-1 rounded-full transition-colors ${
                                                s.num < step ? 'bg-emerald-400/70' : 'bg-white/10'
                                            }`}
                                        />
                                    )}
                                </React.Fragment>
                            );
                        })}
                    </div>

                    <AnimatePresence mode="wait">
                        {step === 2 ? (
                            <motion.form
                                key="step-otp"
                                initial={{ opacity: 0, x: 16 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -16 }}
                                transition={{ duration: 0.24 }}
                                onSubmit={submitOtp}
                                className="space-y-5"
                            >
                                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-center text-xs text-slate-300 space-y-1">
                                    <p className="flex items-center justify-center gap-1.5 font-semibold text-white">
                                        <MailCheck className="h-4 w-4 text-cyan-400" />
                                        <span>Kode OTP Dikirim ke Email</span>
                                    </p>
                                    <p className="font-mono text-cyan-300">{maskedEmail}</p>
                                    <p className="text-[11px] text-slate-400">
                                        Berlaku{' '}
                                        <span className={otpTimer <= 30 ? 'text-rose-400 font-mono font-bold' : 'text-emerald-300 font-mono'}>
                                            {formatSeconds(otpTimer)}
                                        </span>
                                    </p>
                                </div>

                                <div>
                                    <label className="mb-2 block text-center font-mono text-[11px] text-slate-400">
                                        Masukkan 6 Digit Kode OTP (bisa paste langsung)
                                    </label>
                                    <div className="grid grid-cols-6 gap-2 sm:gap-3">
                                        {otpDigits.map((digit, idx) => (
                                            <input
                                                key={idx}
                                                ref={(el) => {
                                                    digitRefs.current[idx] = el;
                                                }}
                                                type="text"
                                                inputMode="numeric"
                                                maxLength={1}
                                                value={digit}
                                                onChange={(e) => handleDigitChange(idx, e.target.value)}
                                                onKeyDown={(e) => handleDigitKeyDown(idx, e)}
                                                onPaste={handleDigitPaste}
                                                aria-label={`Digit OTP ${idx + 1}`}
                                                className="h-12 sm:h-14 w-full rounded-xl border border-white/15 bg-white/[0.04] text-center font-mono text-xl font-bold text-white transition-all focus:border-cyan-400 focus:bg-cyan-500/10 focus:outline-none focus:ring-2 focus:ring-cyan-400/30"
                                            />
                                        ))}
                                    </div>
                                    {otpForm.errors.code && (
                                        <p className="mt-2.5 text-center text-xs text-rose-400" role="alert">
                                            {otpForm.errors.code}
                                        </p>
                                    )}
                                </div>

                                <button
                                    type="submit"
                                    disabled={otpForm.processing || otpDigits.join('').length !== 6}
                                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 py-3 text-sm font-bold text-slate-950 transition-all hover:opacity-95 active:scale-[0.98] disabled:opacity-55"
                                >
                                    {otpForm.processing ? (
                                        <>
                                            <Loader2 className="h-4 w-4 animate-spin" />
                                            <span>Memverifikasi OTP...</span>
                                        </>
                                    ) : (
                                        <span>
                                            {mfaMode === '2fa' ? 'Verifikasi & Masuk Dashboard' : 'Lanjut ke Langkah 3'}
                                        </span>
                                    )}
                                </button>

                                <div className="flex items-center justify-between border-t border-white/10 pt-4 text-xs">
                                    <span className="text-slate-400">Tidak menerima email?</span>
                                    <button
                                        type="button"
                                        onClick={handleResend}
                                        disabled={cooldownTimer > 0 || resending}
                                        className="inline-flex items-center gap-1.5 font-mono text-cyan-300 transition-colors hover:text-cyan-200 disabled:text-slate-500"
                                    >
                                        <RefreshCw className={`h-3.5 w-3.5 ${resending ? 'animate-spin' : ''}`} />
                                        <span>
                                            {cooldownTimer > 0
                                                ? `Kirim ulang (${cooldownTimer}d)`
                                                : 'Kirim Ulang OTP'}
                                        </span>
                                    </button>
                                </div>
                            </motion.form>
                        ) : (
                            <motion.form
                                key="step-factor"
                                initial={{ opacity: 0, x: 16 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -16 }}
                                transition={{ duration: 0.24 }}
                                onSubmit={submitFactor}
                                className="space-y-5"
                            >
                                <div className="rounded-2xl border border-violet-400/25 bg-violet-500/[0.06] p-4 text-center text-xs text-slate-300 space-y-1">
                                    <p className="flex items-center justify-center gap-1.5 font-semibold text-white">
                                        {useRecovery ? (
                                            <KeyRound className="h-4 w-4 text-amber-300" />
                                        ) : hasTotp ? (
                                            <Smartphone className="h-4 w-4 text-violet-300" />
                                        ) : (
                                            <KeyRound className="h-4 w-4 text-cyan-300" />
                                        )}
                                        <span>
                                            {useRecovery
                                                ? 'Verifikasi Recovery Code (Sekali Pakai)'
                                                : hasTotp
                                                  ? 'Kode Authenticator App (TOTP)'
                                                  : 'Security PIN Pribadi Admin'}
                                        </span>
                                    </p>
                                    <p className="text-[11px] text-slate-400">
                                        {useRecovery
                                            ? 'Masukkan salah satu kode pemulihan 8 karakter (format XXXX-XXXX).'
                                            : hasTotp
                                              ? 'Buka Google Authenticator / Authy lalu masukkan 6 digit kode yang sedang aktif.'
                                              : 'Masukkan 6 digit Security PIN admin Anda untuk menyelesaikan login.'}
                                    </p>
                                </div>

                                <div>
                                    <label htmlFor="mfa-factor-code" className="mb-1.5 block font-mono text-xs text-slate-400">
                                        {useRecovery
                                            ? 'Recovery Code'
                                            : hasTotp
                                              ? 'Kode Authenticator (6 Digit)'
                                              : 'Security PIN (6 Digit)'}
                                    </label>
                                    <input
                                        id="mfa-factor-code"
                                        type={useRecovery ? 'text' : 'password'}
                                        inputMode={useRecovery ? 'text' : 'numeric'}
                                        autoFocus
                                        required
                                        maxLength={useRecovery ? 12 : 6}
                                        value={factorForm.data.code}
                                        onChange={(e) => {
                                            const val = useRecovery
                                                ? e.target.value.toUpperCase()
                                                : e.target.value.replace(/\D/g, '').slice(0, 6);
                                            factorForm.setData('code', val);
                                        }}
                                        placeholder={useRecovery ? 'XXXX-XXXX' : '••••••'}
                                        className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3.5 text-center font-mono text-xl tracking-[0.28em] text-white placeholder:tracking-[0.2em] placeholder:text-slate-600 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/25"
                                    />
                                    {factorForm.errors.code && (
                                        <p className="mt-2 text-center text-xs text-rose-400" role="alert">
                                            {factorForm.errors.code}
                                        </p>
                                    )}
                                </div>

                                <button
                                    type="submit"
                                    disabled={factorForm.processing || !factorForm.data.code.trim()}
                                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 py-3 text-sm font-bold text-slate-950 transition-all hover:opacity-95 active:scale-[0.98] disabled:opacity-55"
                                >
                                    {factorForm.processing ? (
                                        <>
                                            <Loader2 className="h-4 w-4 animate-spin" />
                                            <span>Memverifikasi...</span>
                                        </>
                                    ) : (
                                        <>
                                            <ShieldCheck className="h-4 w-4" />
                                            <span>Selesaikan Login &amp; Masuk</span>
                                        </>
                                    )}
                                </button>

                                {(hasRecoveryCodes || useRecovery) && (
                                    <div className="border-t border-white/10 pt-4 text-center">
                                        <button
                                            type="button"
                                            onClick={toggleRecoveryMode}
                                            className="font-mono text-xs text-cyan-300 hover:text-cyan-200 underline-offset-4 hover:underline"
                                        >
                                            {useRecovery
                                                ? hasTotp
                                                    ? '← Kembali ke Authenticator App'
                                                    : '← Kembali ke Security PIN'
                                                : 'Gunakan Recovery Code'}
                                        </button>
                                    </div>
                                )}
                            </motion.form>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </>
    );
}
