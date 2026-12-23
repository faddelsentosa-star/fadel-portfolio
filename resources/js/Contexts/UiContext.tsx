import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import type { ToastItem } from '@/types/portfolio';

interface UiContextValue {
    aiOpen: boolean;
    pendingAiPrompt: string | null;
    openAiChat: (initialPrompt?: string) => void;
    closeAiChat: () => void;
    toggleAiChat: () => void;
    clearPendingAiPrompt: () => void;

    cvOpen: boolean;
    openCvModal: () => void;
    closeCvModal: () => void;

    commandOpen: boolean;
    openCommandPalette: () => void;
    closeCommandPalette: () => void;
    toggleCommandPalette: () => void;

    splashKey: number;
    replaySplash: () => void;

    toasts: ToastItem[];
    pushToast: (message: string, type?: ToastItem['type']) => void;
    dismissToast: (id: string) => void;
}

const UiContext = createContext<UiContextValue | null>(null);

export const UiProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [aiOpen, setAiOpen] = useState(false);
    const [pendingAiPrompt, setPendingAiPrompt] = useState<string | null>(null);
    const [cvOpen, setCvOpen] = useState(false);
    const [commandOpen, setCommandOpen] = useState(false);
    const [splashKey, setSplashKey] = useState(0);
    const [toasts, setToasts] = useState<ToastItem[]>([]);

    const dismissToast = useCallback((id: string) => {
        setToasts((prev) => prev.filter((item) => item.id !== id));
    }, []);

    const pushToast = useCallback(
        (message: string, type: ToastItem['type'] = 'success') => {
            const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
            setToasts((prev) => [...prev.slice(-3), { id, message, type }]);
            window.setTimeout(() => {
                setToasts((prev) => prev.filter((item) => item.id !== id));
            }, 3400);
        },
        []
    );

    const openAiChat = useCallback((initialPrompt?: string) => {
        setAiOpen(true);
        if (initialPrompt && initialPrompt.trim().length > 0) {
            setPendingAiPrompt(initialPrompt.trim());
        }
    }, []);

    const closeAiChat = useCallback(() => setAiOpen(false), []);
    const toggleAiChat = useCallback(() => setAiOpen((prev) => !prev), []);
    const clearPendingAiPrompt = useCallback(() => setPendingAiPrompt(null), []);

    const openCvModal = useCallback(() => setCvOpen(true), []);
    const closeCvModal = useCallback(() => setCvOpen(false), []);

    const openCommandPalette = useCallback(() => setCommandOpen(true), []);
    const closeCommandPalette = useCallback(() => setCommandOpen(false), []);
    const toggleCommandPalette = useCallback(() => setCommandOpen((prev) => !prev), []);

    const replaySplash = useCallback(() => {
        try {
            sessionStorage.removeItem('fadel_splash_seen');
        } catch {
            // ignore storage errors
        }
        setSplashKey((prev) => prev + 1);
    }, []);

    const value = useMemo<UiContextValue>(
        () => ({
            aiOpen,
            pendingAiPrompt,
            openAiChat,
            closeAiChat,
            toggleAiChat,
            clearPendingAiPrompt,
            cvOpen,
            openCvModal,
            closeCvModal,
            commandOpen,
            openCommandPalette,
            closeCommandPalette,
            toggleCommandPalette,
            splashKey,
            replaySplash,
            toasts,
            pushToast,
            dismissToast,
        }),
        [
            aiOpen,
            pendingAiPrompt,
            openAiChat,
            closeAiChat,
            toggleAiChat,
            clearPendingAiPrompt,
            cvOpen,
            openCvModal,
            closeCvModal,
            commandOpen,
            openCommandPalette,
            closeCommandPalette,
            toggleCommandPalette,
            splashKey,
            replaySplash,
            toasts,
            pushToast,
            dismissToast,
        ]
    );

    return <UiContext.Provider value={value}>{children}</UiContext.Provider>;
};

export function useUi(): UiContextValue {
    const ctx = useContext(UiContext);
    if (!ctx) {
        throw new Error('useUi must be used inside UiProvider');
    }
    return ctx;
}
