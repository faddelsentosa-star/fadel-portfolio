import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useUi } from '@/Contexts/UiContext';

export const SplashScreen: React.FC = () => {
    const { splashKey } = useUi();
    const [visible, setVisible] = useState(false);
    const [progress, setProgress] = useState(0);
    const rafRef = useRef<number>(0);
    const finishTimerRef = useRef<number>(0);
    const initialCheckDoneRef = useRef(false);

    const dismiss = useCallback(() => {
        window.cancelAnimationFrame(rafRef.current);
        window.clearTimeout(finishTimerRef.current);
        try {
            sessionStorage.setItem('fadel_splash_seen', '1');
        } catch {
            // ignore storage errors
        }
        setVisible(false);
    }, []);

    useEffect(() => {
        const isManualReplay = splashKey > 0;
        let shouldShow = isManualReplay;

        if (!isManualReplay && !initialCheckDoneRef.current) {
            initialCheckDoneRef.current = true;
            try {
                const navEntries = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
                const isReload = navEntries.length > 0 && navEntries[0].type === 'reload';
                const seen = sessionStorage.getItem('fadel_splash_seen') === '1';
                shouldShow = !seen || isReload;
            } catch {
                shouldShow = true;
            }
        }

        if (!shouldShow) return;

        setVisible(true);
        setProgress(0);

        const durationMs = 2200;
        const startedAt = performance.now();
        let cancelled = false;

        const tick = (now: number) => {
            if (cancelled) return;
            const elapsed = now - startedAt;
            const ratio = Math.min(1, elapsed / durationMs);
            const eased = 1 - Math.pow(1 - ratio, 2.2);
            setProgress(Math.round(eased * 100));

            if (ratio < 1) {
                rafRef.current = window.requestAnimationFrame(tick);
            } else {
                finishTimerRef.current = window.setTimeout(() => {
                    if (!cancelled) dismiss();
                }, 140);
            }
        };

        rafRef.current = window.requestAnimationFrame(tick);

        return () => {
            cancelled = true;
            window.cancelAnimationFrame(rafRef.current);
            window.clearTimeout(finishTimerRef.current);
        };
    }, [splashKey, dismiss]);

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    key={`splash-${splashKey}`}
                    initial={{ y: '0%', opacity: 1 }}
                    exit={{ y: '-100%', opacity: 0.98 }}
                    transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
                    className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#05070D] overflow-hidden select-none"
                    role="dialog"
                    aria-label="FADEL.DEV Intro Splash Screen"
                >
                    {/* Ambient radial glows */}
                    <div className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-cyan-500/20 blur-[120px]" />
                    <div className="pointer-events-none absolute -bottom-24 right-1/4 h-96 w-96 rounded-full bg-violet-500/20 blur-[120px]" />
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 opacity-[0.04]"
                        style={{
                            backgroundImage:
                                'linear-gradient(to right, #22D3EE 1px, transparent 1px), linear-gradient(to bottom, #22D3EE 1px, transparent 1px)',
                            backgroundSize: '48px 48px',
                        }}
                    />

                    {/* Skip Button */}
                    <button
                        type="button"
                        onClick={dismiss}
                        className="absolute top-6 right-6 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 font-mono text-xs text-slate-300 backdrop-blur-md transition-all hover:border-cyan-400/50 hover:text-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                    >
                        <span>Skip</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                    </button>

                    {/* Center Brand Animation */}
                    <div className="relative z-10 flex flex-col items-center gap-7 px-6">
                        <motion.div
                            initial={{ scale: 0.3, rotate: -18, opacity: 0 }}
                            animate={{ scale: 1, rotate: 0, opacity: 1 }}
                            transition={{
                                type: 'spring',
                                stiffness: 260,
                                damping: 14,
                                mass: 0.9,
                            }}
                            className="splash-shimmer relative flex h-28 w-28 sm:h-32 sm:w-32 items-center justify-center overflow-hidden rounded-[2rem] shadow-[0_0_55px_rgba(34,211,238,0.28)]"
                        >
                            <svg
                                viewBox="0 0 120 120"
                                className="h-full w-full drop-shadow-[0_0_18px_rgba(34,211,238,0.35)]"
                                aria-hidden="true"
                            >
                                <defs>
                                    <linearGradient id="fsHexGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                        <stop offset="0%" stopColor="#22D3EE" />
                                        <stop offset="55%" stopColor="#38BDF8" />
                                        <stop offset="100%" stopColor="#8B5CF6" />
                                    </linearGradient>
                                    <linearGradient id="fsHexFill" x1="0%" y1="0%" x2="100%" y2="100%">
                                        <stop offset="0%" stopColor="#0C1426" />
                                        <stop offset="100%" stopColor="#070B16" />
                                    </linearGradient>
                                </defs>
                                <polygon
                                    points="60,6 108,33 108,87 60,114 12,87 12,33"
                                    fill="url(#fsHexFill)"
                                    stroke="url(#fsHexGrad)"
                                    strokeWidth="3.5"
                                />
                                <polygon
                                    points="60,16 99,38 99,82 60,104 21,82 21,38"
                                    fill="none"
                                    stroke="rgba(34,211,238,0.22)"
                                    strokeWidth="1.2"
                                />
                                <text
                                    x="60"
                                    y="71"
                                    textAnchor="middle"
                                    fill="url(#fsHexGrad)"
                                    style={{
                                        fontFamily: "'Space Grotesk', sans-serif",
                                        fontWeight: 700,
                                        fontSize: '40px',
                                        letterSpacing: '-1px',
                                    }}
                                >
                                    FS
                                </text>
                            </svg>
                        </motion.div>

                        <div className="text-center space-y-2">
                            <motion.div
                                initial={{ opacity: 0, letterSpacing: '0.6em', y: 12 }}
                                animate={{ opacity: 1, letterSpacing: '0.24em', y: 0 }}
                                transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                                className="font-display text-3xl sm:text-4xl font-bold text-white pl-[0.24em]"
                            >
                                FADEL<span className="text-cyan-400">.DEV</span>
                            </motion.div>
                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.6, delay: 0.5 }}
                                className="font-mono text-[11px] uppercase tracking-[0.28em] text-slate-400"
                            >
                                Muhammad Fadel Sentosa • Digital Space
                            </motion.p>
                        </div>

                        <motion.div
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.45, delay: 0.3 }}
                            className="w-60 sm:w-72 space-y-2.5 pt-2"
                        >
                            <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.08]">
                                <div
                                    className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-500 shadow-[0_0_16px_rgba(34,211,238,0.65)] transition-[width] duration-75"
                                    style={{ width: `${progress}%` }}
                                />
                            </div>
                            <div className="flex items-center justify-between font-mono text-[11px] text-slate-400">
                                <span>{progress < 100 ? 'Initializing workspace...' : 'Ready'}</span>
                                <span className="text-cyan-300 tabular-nums">{progress}%</span>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
