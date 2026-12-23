import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bot, RotateCcw, Send, Sparkles, X } from 'lucide-react';
import { useUi } from '@/Contexts/UiContext';
import type { ChatMessage } from '@/types/portfolio';

const INITIAL_MESSAGE: ChatMessage = {
    id: 'welcome',
    role: 'model',
    text: 'Halo! Saya **Fadel AI Assistant**. Tanyakan apa saja tentang **profil, proyek, pengalaman, skill & bahasa**, atau cara menghubungi **Muhammad Fadel Sentosa**.',
};

const QUICK_PROMPTS = [
    { label: 'Siapa Fadel?', query: 'Siapa Muhammad Fadel Sentosa?' },
    { label: 'Proyek Terbaik', query: 'Apa saja proyek terbaik Fadel?' },
    { label: 'Skill & Bahasa', query: 'Skill teknis dan kemampuan bahasa apa saja yang Fadel kuasai?' },
    { label: 'Kontak & Hire', query: 'Bagaimana cara menghubungi atau merekrut Fadel?' },
];

function renderSafeFormattedText(raw: string): React.ReactNode {
    const lines = raw.split('\n');
    return lines.map((line, lineIdx) => {
        const isBullet = /^\s*[-•*]\s+/.test(line);
        const cleanLine = isBullet ? line.replace(/^\s*[-•*]\s+/, '') : line;
        const segments = cleanLine.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);

        const rendered = segments.map((seg, i) => {
            if (seg.startsWith('**') && seg.endsWith('**')) {
                return (
                    <strong key={i} className="font-semibold text-white">
                        {seg.slice(2, -2)}
                    </strong>
                );
            }
            if (seg.startsWith('`') && seg.endsWith('`')) {
                return (
                    <code
                        key={i}
                        className="rounded bg-cyan-500/15 px-1.5 py-0.5 font-mono text-[11px] text-cyan-300"
                    >
                        {seg.slice(1, -1)}
                    </code>
                );
            }
            return <React.Fragment key={i}>{seg}</React.Fragment>;
        });

        if (isBullet) {
            return (
                <div key={lineIdx} className="mt-1 flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                    <span>{rendered}</span>
                </div>
            );
        }

        return (
            <p key={lineIdx} className={lineIdx > 0 && cleanLine.trim() !== '' ? 'mt-1.5' : ''}>
                {rendered}
            </p>
        );
    });
}

export const AiChatWidget: React.FC = () => {
    const {
        aiOpen,
        pendingAiPrompt,
        toggleAiChat,
        closeAiChat,
        clearPendingAiPrompt,
        pushToast,
    } = useUi();

    const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, loading]);

    useEffect(() => {
        if (aiOpen) {
            window.setTimeout(() => inputRef.current?.focus(), 180);
        }
    }, [aiOpen]);

    const sendMessage = useCallback(
        async (text: string) => {
            const clean = text.trim();
            if (!clean || loading) return;

            const userMsg: ChatMessage = {
                id: `u-${Date.now()}`,
                role: 'user',
                text: clean,
            };

            const historyPayload = messages
                .filter((m) => m.id !== 'welcome')
                .slice(-10)
                .map((m) => ({ role: m.role, text: m.text }));

            setMessages((prev) => [...prev, userMsg]);
            setInput('');
            setLoading(true);

            try {
                const response = await fetch('/api/ai-chat', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        Accept: 'application/json',
                    },
                    body: JSON.stringify({
                        message: clean,
                        history: historyPayload,
                    }),
                });

                const data = (await response.json().catch(() => ({}))) as {
                    reply?: string;
                    source?: 'gemini' | 'fallback';
                };

                const replyText =
                    data.reply ||
                    'Maaf, terjadi kendala saat memproses jawaban. Silakan tanyakan kembali atau hubungi `faddelsentosa@gmail.com`.';

                setMessages((prev) => [
                    ...prev,
                    {
                        id: `m-${Date.now()}`,
                        role: 'model',
                        text: replyText,
                        source: data.source,
                    },
                ]);
            } catch {
                setMessages((prev) => [
                    ...prev,
                    {
                        id: `m-${Date.now()}`,
                        role: 'model',
                        text: 'Koneksi ke backend `/api/ai-chat` sedang terganggu. Coba beberapa detik lagi atau gunakan halaman `/kontak`.',
                        source: 'fallback',
                    },
                ]);
            } finally {
                setLoading(false);
            }
        },
        [loading, messages]
    );

    useEffect(() => {
        if (aiOpen && pendingAiPrompt) {
            const prompt = pendingAiPrompt;
            clearPendingAiPrompt();
            void sendMessage(prompt);
        }
    }, [aiOpen, pendingAiPrompt, clearPendingAiPrompt, sendMessage]);

    const handleReset = () => {
        setMessages([INITIAL_MESSAGE]);
        pushToast('Percakapan AI telah direset.', 'info');
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        void sendMessage(input);
    };

    return (
        <div className="no-print">
            {/* Floating Action Button */}
            <motion.button
                type="button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={toggleAiChat}
                aria-label="Toggle Fadel AI Assistant"
                className="fixed right-5 bottom-6 z-50 flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-500 py-3 pl-3.5 pr-4 text-xs font-bold text-slate-950 shadow-[0_0_28px_rgba(34,211,238,0.4)] transition-shadow hover:shadow-[0_0_36px_rgba(139,92,246,0.6)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
                <span className="relative flex h-5 w-5 items-center justify-center rounded-full bg-slate-950/15">
                    <Sparkles className="h-3.5 w-3.5 text-slate-950" />
                    <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full border border-slate-950 bg-emerald-400" />
                </span>
                <span className="font-display tracking-wide">Fadel AI</span>
            </motion.button>

            {/* Chat Panel */}
            <AnimatePresence>
                {aiOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 18, scale: 0.94 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 18, scale: 0.94 }}
                        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                        className="fixed right-4 bottom-20 sm:right-6 z-50 flex h-[500px] max-h-[74vh] w-[calc(100vw-2rem)] sm:w-[390px] flex-col overflow-hidden rounded-3xl border border-cyan-400/30 bg-[#090E1B]/95 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.92),0_0_32px_-12px_rgba(34,211,238,0.3)] backdrop-blur-2xl"
                        role="dialog"
                        aria-label="Fadel AI Assistant"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-gradient-to-r from-cyan-500/15 via-slate-900/60 to-violet-500/15 px-5 py-3.5">
                            <div className="flex items-center gap-3 min-w-0">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-cyan-400/40 bg-[#090E1B] text-cyan-300 shadow-[0_0_14px_rgba(34,211,238,0.3)]">
                                    <Bot className="h-4 w-4" />
                                </div>
                                <div className="min-w-0">
                                    <h3 className="truncate font-display text-sm font-bold text-white">
                                        Fadel AI Assistant
                                    </h3>
                                    <p className="flex items-center gap-1.5 font-mono text-[10px] text-emerald-300">
                                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                        <span>Online • Gemini / Smart Fallback</span>
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-center gap-1">
                                <button
                                    type="button"
                                    onClick={handleReset}
                                    title="Reset Chat"
                                    aria-label="Reset percakapan"
                                    className="rounded-lg p-1.5 text-slate-400 hover:bg-white/[0.06] hover:text-cyan-300"
                                >
                                    <RotateCcw className="h-4 w-4" />
                                </button>
                                <button
                                    type="button"
                                    onClick={closeAiChat}
                                    title="Tutup"
                                    aria-label="Tutup chat AI"
                                    className="rounded-lg p-1.5 text-slate-400 hover:bg-white/[0.06] hover:text-white"
                                >
                                    <X className="h-4 w-4" />
                                </button>
                            </div>
                        </div>

                        {/* Message Stream */}
                        <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4 text-xs sm:text-[13px] leading-relaxed">
                            {messages.map((msg) =>
                                msg.role === 'user' ? (
                                    <div key={msg.id} className="flex justify-end">
                                        <div className="max-w-[82%] rounded-2xl rounded-tr-sm border border-cyan-400/35 bg-gradient-to-r from-cyan-500/25 to-violet-500/25 px-3.5 py-2.5 text-white">
                                            {msg.text}
                                        </div>
                                    </div>
                                ) : (
                                    <div key={msg.id} className="flex items-start gap-2.5">
                                        <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/15 text-cyan-300">
                                            <Sparkles className="h-3.5 w-3.5" />
                                        </div>
                                        <div className="max-w-[84%] rounded-2xl rounded-tl-sm border border-white/10 bg-white/[0.05] px-3.5 py-2.5 text-slate-200">
                                            {renderSafeFormattedText(msg.text)}
                                        </div>
                                    </div>
                                )
                            )}

                            {loading && (
                                <div className="flex items-start gap-2.5">
                                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/15 text-cyan-300">
                                        <Sparkles className="h-3.5 w-3.5" />
                                    </div>
                                    <div className="flex items-center gap-1.5 rounded-2xl rounded-tl-sm border border-white/10 bg-white/[0.05] px-4 py-3">
                                        <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-bounce" />
                                        <span
                                            className="h-1.5 w-1.5 rounded-full bg-sky-400 animate-bounce"
                                            style={{ animationDelay: '0.12s' }}
                                        />
                                        <span
                                            className="h-1.5 w-1.5 rounded-full bg-violet-400 animate-bounce"
                                            style={{ animationDelay: '0.24s' }}
                                        />
                                    </div>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Quick Prompt Chips */}
                        <div className="flex flex-wrap items-center gap-1.5 px-4 pb-2.5">
                            {QUICK_PROMPTS.map((chip) => (
                                <button
                                    key={chip.label}
                                    type="button"
                                    onClick={() => void sendMessage(chip.query)}
                                    disabled={loading}
                                    className="shrink-0 rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 font-mono text-[10px] text-slate-300 transition-colors hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-cyan-200 disabled:opacity-50"
                                >
                                    {chip.label}
                                </button>
                            ))}
                        </div>

                        {/* Input Bar */}
                        <form
                            onSubmit={handleSubmit}
                            className="flex items-center gap-2 border-t border-white/10 bg-[#060913]/95 p-3"
                        >
                            <input
                                ref={inputRef}
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Tanya apa saja tentang Fadel..."
                                className="flex-1 rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-2 text-xs text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                            />
                            <button
                                type="submit"
                                disabled={loading || input.trim().length === 0}
                                aria-label="Kirim pesan AI"
                                className="rounded-2xl bg-gradient-to-r from-cyan-400 to-violet-500 p-2.5 text-slate-950 transition-opacity hover:opacity-95 disabled:opacity-45"
                            >
                                <Send className="h-4 w-4" />
                            </button>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};
