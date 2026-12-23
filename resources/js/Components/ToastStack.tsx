import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { useUi } from '@/Contexts/UiContext';

export const ToastStack: React.FC = () => {
    const { toasts, dismissToast } = useUi();

    return (
        <div
            aria-live="polite"
            className="no-print fixed bottom-6 left-1/2 z-[80] flex -translate-x-1/2 flex-col items-center gap-2 px-4 pointer-events-none"
        >
            <AnimatePresence>
                {toasts.map((toast) => {
                    const icon =
                        toast.type === 'error' ? (
                            <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
                        ) : toast.type === 'info' ? (
                            <Info className="h-4 w-4 shrink-0 text-cyan-400" />
                        ) : (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                        );

                    const border =
                        toast.type === 'error'
                            ? 'border-rose-400/40'
                            : toast.type === 'info'
                              ? 'border-cyan-400/40'
                              : 'border-emerald-400/40';

                    return (
                        <motion.div
                            key={toast.id}
                            initial={{ opacity: 0, y: 18, scale: 0.96 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 12, scale: 0.96 }}
                            className={`pointer-events-auto flex items-center gap-2.5 rounded-2xl border ${border} bg-[#0B101D]/95 px-4 py-2.5 text-xs font-medium text-white shadow-[0_14px_40px_rgba(0,0,0,0.75)] backdrop-blur-xl`}
                        >
                            {icon}
                            <span>{toast.message}</span>
                            <button
                                type="button"
                                onClick={() => dismissToast(toast.id)}
                                aria-label="Tutup notifikasi"
                                className="ml-1 text-slate-400 hover:text-white"
                            >
                                <X className="h-3.5 w-3.5" />
                            </button>
                        </motion.div>
                    );
                })}
            </AnimatePresence>
        </div>
    );
};
