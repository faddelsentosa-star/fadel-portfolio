import React, { useEffect, useRef } from 'react';
import { usePage } from '@inertiajs/react';
import { AnimatePresence, motion } from 'framer-motion';
import { AiChatWidget } from '@/Components/AiChatWidget';
import { CommandPalette } from '@/Components/CommandPalette';
import { CvPreviewModal } from '@/Components/CvPreviewModal';
import { Footer } from '@/Components/Footer';
import { Navbar } from '@/Components/Navbar';
import { ParticleBackground } from '@/Components/ParticleBackground';
import { SplashScreen } from '@/Components/SplashScreen';
import { ToastStack } from '@/Components/ToastStack';
import { useUi } from '@/Contexts/UiContext';
import type { SharedPageProps } from '@/types/portfolio';

export const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const { url, props } = usePage<SharedPageProps>();
    const { pushToast } = useUi();
    const lastFlashRef = useRef<string | null>(null);

    const pathname = url.split('?')[0] || '/';

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'auto' });
    }, [pathname]);

    useEffect(() => {
        const msg = props.flash?.success || props.flash?.error;
        const type = props.flash?.error ? 'error' : 'success';
        if (msg && msg !== lastFlashRef.current) {
            lastFlashRef.current = msg;
            pushToast(msg, type);
        } else if (!msg) {
            lastFlashRef.current = null;
        }
    }, [props.flash?.success, props.flash?.error, pushToast]);

    return (
        <div className="relative flex min-h-screen flex-col bg-[#05070D] text-slate-200 overflow-x-clip">
            {/* Ambient Aurora Orbs */}
            <div
                aria-hidden="true"
                className="aurora-orb -top-28 -left-24 h-[400px] w-[400px] bg-cyan-400"
            />
            <div
                aria-hidden="true"
                className="aurora-orb bottom-[8%] -right-32 h-[440px] w-[440px] bg-violet-500"
                style={{ animationDelay: '-7s' }}
            />
            <div
                aria-hidden="true"
                className="aurora-orb top-[46%] left-[38%] h-[280px] w-[280px] bg-emerald-400 opacity-10"
                style={{ animationDelay: '-12s' }}
            />

            <ParticleBackground />
            <SplashScreen />
            <Navbar />

            <main className="relative z-10 flex-1">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={pathname}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    >
                        {children}
                    </motion.div>
                </AnimatePresence>
            </main>

            <Footer />
            <AiChatWidget />
            <CommandPalette />
            <CvPreviewModal />
            <ToastStack />
        </div>
    );
};
