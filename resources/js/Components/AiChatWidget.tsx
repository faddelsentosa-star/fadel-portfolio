import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
    Bot,
    Mic,
    MicOff,
    RotateCcw,
    Send,
    Sparkles,
    Square,
    Volume2,
    VolumeX,
    X,
} from 'lucide-react';
import { useUi } from '@/Contexts/UiContext';
import type { ChatMessage } from '@/types/portfolio';
import {
    cleanTextForSpeech,
    getSpeechRecognitionConstructor,
    isTtsSupported,
    pickIndonesianVoice,
    type SpeechRecognitionLike,
} from '@/utils/speechUtils';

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

const VoiceEqualizer: React.FC = () => (
    <span className="inline-flex h-3.5 items-end gap-[2px]" aria-hidden="true">
        {[0, 1, 2, 3].map((i) => (
            <motion.span
                key={i}
                className="w-[2.5px] rounded-full bg-cyan-300"
                animate={{ height: ['25%', '100%', '40%', '85%', '25%'] }}
                transition={{
                    duration: 0.78,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: i * 0.12,
                }}
            />
        ))}
    </span>
);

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

    // Voice TTS & STT states
    const [ttsSupported, setTtsSupported] = useState(false);
    const [sttSupported, setSttSupported] = useState(false);
    const [autoSpeak, setAutoSpeak] = useState(false);
    const [speakingId, setSpeakingId] = useState<string | null>(null);
    const [listening, setListening] = useState(false);

    const messagesEndRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const voicesRef = useRef<SpeechSynthesisVoice[]>([]);
    const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
    const autoSpeakRef = useRef(autoSpeak);
    const baseInputRef = useRef('');

    useEffect(() => {
        autoSpeakRef.current = autoSpeak;
    }, [autoSpeak]);

    // Initialize Web Speech capability & voices cleanly
    useEffect(() => {
        const hasTts = isTtsSupported();
        const hasStt = getSpeechRecognitionConstructor() !== null;
        setTtsSupported(hasTts);
        setSttSupported(hasStt);

        if (!hasTts) return;

        const syncVoices = () => {
            try {
                voicesRef.current = window.speechSynthesis.getVoices() || [];
            } catch {
                voicesRef.current = [];
            }
        };

        syncVoices();
        window.speechSynthesis.addEventListener?.('voiceschanged', syncVoices);

        return () => {
            window.speechSynthesis.removeEventListener?.('voiceschanged', syncVoices);
            try {
                window.speechSynthesis.cancel();
            } catch {
                // Ignore
            }
        };
    }, []);

    const stopSpeaking = useCallback(() => {
        if (isTtsSupported()) {
            try {
                window.speechSynthesis.cancel();
            } catch {
                // Ignore
            }
        }
        setSpeakingId(null);
    }, []);

    const stopListening = useCallback(() => {
        if (recognitionRef.current) {
            try {
                recognitionRef.current.abort();
            } catch {
                // Ignore
            }
            recognitionRef.current = null;
        }
        setListening(false);
    }, []);

    const speakMessage = useCallback(
        (id: string, rawText: string) => {
            if (!isTtsSupported()) {
                pushToast('Fitur suara belum didukung di browser ini.', 'info');
                return;
            }

            if (speakingId === id) {
                stopSpeaking();
                return;
            }

            const cleaned = cleanTextForSpeech(rawText);
            if (!cleaned) return;

            stopSpeaking();

            try {
                const utterance = new SpeechSynthesisUtterance(cleaned);
                const voices = voicesRef.current.length
                    ? voicesRef.current
                    : window.speechSynthesis.getVoices() || [];
                const chosenVoice = pickIndonesianVoice(voices);

                if (chosenVoice) {
                    utterance.voice = chosenVoice;
                    utterance.lang = chosenVoice.lang || 'id-ID';
                } else {
                    utterance.lang = 'id-ID';
                }

                utterance.rate = 1.02;
                utterance.pitch = 1;

                utterance.onstart = () => setSpeakingId(id);
                utterance.onend = () => setSpeakingId((curr) => (curr === id ? null : curr));
                utterance.onerror = () => setSpeakingId((curr) => (curr === id ? null : curr));

                window.speechSynthesis.speak(utterance);
            } catch {
                setSpeakingId(null);
            }
        },
        [speakingId, stopSpeaking, pushToast]
    );

    const toggleListening = useCallback(() => {
        const RecognitionCtor = getSpeechRecognitionConstructor();
        if (!RecognitionCtor) {
            pushToast('Input suara belum didukung di browser ini.', 'info');
            return;
        }

        if (listening) {
            stopListening();
            return;
        }

        stopSpeaking();
        baseInputRef.current = input.trim();

        try {
            const recognition = new RecognitionCtor();
            recognition.lang = 'id-ID';
            recognition.interimResults = true;
            recognition.continuous = false;

            recognition.onstart = () => {
                setListening(true);
            };

            recognition.onresult = (event) => {
                let transcript = '';
                for (let i = 0; i < event.results.length; i++) {
                    transcript += event.results[i][0]?.transcript || '';
                }
                const prefix = baseInputRef.current ? `${baseInputRef.current} ` : '';
                setInput(`${prefix}${transcript}`.trimStart());
            };

            recognition.onerror = (event) => {
                setListening(false);
                recognitionRef.current = null;
                if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
                    pushToast('Izin mikrofon ditolak. Aktifkan izin mikrofon di browser.', 'error');
                }
            };

            recognition.onend = () => {
                setListening(false);
                recognitionRef.current = null;
            };

            recognitionRef.current = recognition;
            recognition.start();
        } catch {
            setListening(false);
            recognitionRef.current = null;
        }
    }, [listening, input, pushToast, stopListening, stopSpeaking]);

    // Cancel voice & mic when widget closes or unmounts
    useEffect(() => {
        if (!aiOpen) {
            stopSpeaking();
            stopListening();
        } else {
            window.setTimeout(() => inputRef.current?.focus(), 180);
        }
    }, [aiOpen, stopSpeaking, stopListening]);

    useEffect(() => {
        return () => {
            stopSpeaking();
            stopListening();
        };
    }, [stopSpeaking, stopListening]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, loading]);

    const sendMessage = useCallback(
        async (text: string) => {
            const clean = text.trim();
            if (!clean || loading) return;

            stopSpeaking();
            stopListening();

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
                const replyId = `m-${Date.now()}`;

                setMessages((prev) => [
                    ...prev,
                    {
                        id: replyId,
                        role: 'model',
                        text: replyText,
                        source: data.source,
                    },
                ]);

                if (autoSpeakRef.current && isTtsSupported()) {
                    window.setTimeout(() => speakMessage(replyId, replyText), 120);
                }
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
        [loading, messages, stopSpeaking, stopListening, speakMessage]
    );

    useEffect(() => {
        if (aiOpen && pendingAiPrompt) {
            const prompt = pendingAiPrompt;
            clearPendingAiPrompt();
            void sendMessage(prompt);
        }
    }, [aiOpen, pendingAiPrompt, clearPendingAiPrompt, sendMessage]);

    const handleReset = () => {
        stopSpeaking();
        stopListening();
        setMessages([INITIAL_MESSAGE]);
        pushToast('Percakapan AI telah direset.', 'info');
    };

    const handleToggleAutoSpeak = () => {
        if (!ttsSupported) {
            pushToast('Text-to-Speech belum didukung di browser ini.', 'info');
            return;
        }
        setAutoSpeak((prev) => {
            const next = !prev;
            if (!next) stopSpeaking();
            pushToast(
                next ? 'Auto-Suara AI diaktifkan.' : 'Auto-Suara AI dimatikan.',
                'info'
            );
            return next;
        });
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
                whileTap={{ scale: 0.94 }}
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
                        initial={{ opacity: 0, y: 20, scale: 0.92 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 18, scale: 0.94 }}
                        transition={{ type: 'spring', stiffness: 360, damping: 30, mass: 0.85 }}
                        className="fixed right-4 bottom-20 sm:right-6 z-50 flex h-[520px] max-h-[75vh] w-[calc(100vw-2rem)] sm:w-[400px] flex-col overflow-hidden rounded-3xl border border-cyan-400/30 bg-[#090E1B]/95 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.92),0_0_32px_-12px_rgba(34,211,238,0.3)] backdrop-blur-2xl"
                        role="dialog"
                        aria-label="Fadel AI Assistant"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-gradient-to-r from-cyan-500/15 via-slate-900/60 to-violet-500/15 px-4 py-3.5">
                            <div className="flex items-center gap-2.5 min-w-0">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-cyan-400/40 bg-[#090E1B] text-cyan-300 shadow-[0_0_14px_rgba(34,211,238,0.3)]">
                                    {speakingId ? <VoiceEqualizer /> : <Bot className="h-4 w-4" />}
                                </div>
                                <div className="min-w-0">
                                    <h3 className="truncate font-display text-sm font-bold text-white">
                                        Fadel AI Assistant
                                    </h3>
                                    <p className="flex items-center gap-1.5 font-mono text-[10px] text-emerald-300">
                                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                        <span>
                                            {speakingId
                                                ? 'Sedang berbicara...'
                                                : listening
                                                  ? 'Mendengarkan suara...'
                                                  : 'Voice & Gemini Ready'}
                                        </span>
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-center gap-1 shrink-0">
                                {ttsSupported && (
                                    <button
                                        type="button"
                                        onClick={handleToggleAutoSpeak}
                                        title={autoSpeak ? 'Matikan Auto-Suara' : 'Aktifkan Auto-Suara'}
                                        aria-label={autoSpeak ? 'Matikan Auto-Suara' : 'Aktifkan Auto-Suara'}
                                        aria-pressed={autoSpeak}
                                        className={`rounded-lg p-1.5 transition-colors ${
                                            autoSpeak
                                                ? 'border border-cyan-400/40 bg-cyan-500/20 text-cyan-300'
                                                : 'text-slate-400 hover:bg-white/[0.06] hover:text-cyan-300'
                                        }`}
                                    >
                                        {autoSpeak ? (
                                            <Volume2 className="h-4 w-4" />
                                        ) : (
                                            <VolumeX className="h-4 w-4" />
                                        )}
                                    </button>
                                )}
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
                                    <motion.div
                                        key={msg.id}
                                        initial={{ opacity: 0, y: 8 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.2 }}
                                        className="flex justify-end"
                                    >
                                        <div className="max-w-[82%] rounded-2xl rounded-tr-sm border border-cyan-400/35 bg-gradient-to-r from-cyan-500/25 to-violet-500/25 px-3.5 py-2.5 text-white">
                                            {msg.text}
                                        </div>
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        key={msg.id}
                                        initial={{ opacity: 0, y: 8 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.22 }}
                                        className="flex items-start gap-2.5"
                                    >
                                        <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/15 text-cyan-300">
                                            <Sparkles className="h-3.5 w-3.5" />
                                        </div>
                                        <div className="max-w-[84%] space-y-2 rounded-2xl rounded-tl-sm border border-white/10 bg-white/[0.05] px-3.5 py-2.5 text-slate-200">
                                            <div>{renderSafeFormattedText(msg.text)}</div>
                                            {ttsSupported && (
                                                <div className="flex items-center justify-between border-t border-white/[0.08] pt-1.5">
                                                    <button
                                                        type="button"
                                                        onClick={() => speakMessage(msg.id, msg.text)}
                                                        aria-label={
                                                            speakingId === msg.id
                                                                ? 'Hentikan suara balasan'
                                                                : 'Putar suara balasan'
                                                        }
                                                        className="inline-flex items-center gap-1.5 font-mono text-[10px] text-cyan-300 transition-colors hover:text-cyan-200"
                                                    >
                                                        {speakingId === msg.id ? (
                                                            <>
                                                                <Square className="h-2.5 w-2.5 fill-current text-rose-400" />
                                                                <VoiceEqualizer />
                                                                <span className="text-rose-300">Hentikan</span>
                                                            </>
                                                        ) : (
                                                            <>
                                                                <Volume2 className="h-3 w-3" />
                                                                <span>Putar Suara</span>
                                                            </>
                                                        )}
                                                    </button>
                                                    {msg.source && (
                                                        <span className="font-mono text-[9px] uppercase text-slate-500">
                                                            {msg.source === 'gemini' ? 'Gemini AI' : 'Smart Local'}
                                                        </span>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    </motion.div>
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
                                <motion.button
                                    key={chip.label}
                                    type="button"
                                    whileTap={{ scale: 0.94 }}
                                    onClick={() => void sendMessage(chip.query)}
                                    disabled={loading}
                                    className="shrink-0 rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 font-mono text-[10px] text-slate-300 transition-colors hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-cyan-200 disabled:opacity-50"
                                >
                                    {chip.label}
                                </motion.button>
                            ))}
                        </div>

                        {/* Input Bar with Voice Input (STT) */}
                        <form
                            onSubmit={handleSubmit}
                            className="flex items-center gap-2 border-t border-white/10 bg-[#060913]/95 p-3"
                        >
                            <button
                                type="button"
                                onClick={toggleListening}
                                disabled={!sttSupported || loading}
                                title={
                                    !sttSupported
                                        ? 'Input suara belum didukung di browser ini'
                                        : listening
                                          ? 'Hentikan rekam suara'
                                          : 'Bicara dengan mikrofon (id-ID)'
                                }
                                aria-label={listening ? 'Hentikan input suara' : 'Mulai input suara'}
                                className={`relative shrink-0 rounded-2xl border p-2.5 transition-all disabled:cursor-not-allowed disabled:opacity-40 ${
                                    listening
                                        ? 'border-rose-400 bg-rose-500/25 text-rose-300 shadow-[0_0_16px_rgba(244,63,94,0.45)]'
                                        : 'border-white/10 bg-white/[0.05] text-slate-300 hover:border-cyan-400/40 hover:text-cyan-300'
                                }`}
                            >
                                {listening && (
                                    <span className="absolute inset-0 rounded-2xl border border-rose-400 animate-ping opacity-70" />
                                )}
                                {sttSupported ? (
                                    <Mic className="relative h-4 w-4" />
                                ) : (
                                    <MicOff className="relative h-4 w-4" />
                                )}
                            </button>

                            <input
                                ref={inputRef}
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder={
                                    listening
                                        ? 'Mendengarkan... silakan bicara'
                                        : 'Tanya apa saja tentang Fadel...'
                                }
                                className="flex-1 min-w-0 rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-2 text-xs text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                            />
                            <motion.button
                                type="submit"
                                whileTap={{ scale: 0.92 }}
                                disabled={loading || input.trim().length === 0}
                                aria-label="Kirim pesan AI"
                                className="shrink-0 rounded-2xl bg-gradient-to-r from-cyan-400 to-violet-500 p-2.5 text-slate-950 transition-opacity hover:opacity-95 disabled:opacity-45"
                            >
                                <Send className="h-4 w-4" />
                            </motion.button>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};
