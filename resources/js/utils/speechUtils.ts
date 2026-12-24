export interface SpeechRecognitionAlternativeLike {
    transcript: string;
    confidence: number;
}

export interface SpeechRecognitionResultLike {
    isFinal: boolean;
    length: number;
    [index: number]: SpeechRecognitionAlternativeLike;
}

export interface SpeechRecognitionEventLike {
    resultIndex: number;
    results: ArrayLike<SpeechRecognitionResultLike>;
}

export interface SpeechRecognitionErrorEventLike {
    error: string;
    message?: string;
}

export interface SpeechRecognitionLike {
    lang: string;
    continuous: boolean;
    interimResults: boolean;
    onstart: (() => void) | null;
    onend: (() => void) | null;
    onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
    onresult: ((event: SpeechRecognitionEventLike) => void) | null;
    start: () => void;
    stop: () => void;
    abort: () => void;
}

export type SpeechRecognitionConstructor = new () => SpeechRecognitionLike;

export function getSpeechRecognitionConstructor(): SpeechRecognitionConstructor | null {
    if (typeof window === 'undefined') return null;
    const win = window as unknown as {
        SpeechRecognition?: SpeechRecognitionConstructor;
        webkitSpeechRecognition?: SpeechRecognitionConstructor;
    };
    return win.SpeechRecognition || win.webkitSpeechRecognition || null;
}

export function isTtsSupported(): boolean {
    return typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
}

/**
 * Strip markdown syntax, code fences, bullet markers, excessive emojis, and long URLs
 * so Web Speech Synthesis sounds natural in Indonesian.
 */
export function cleanTextForSpeech(raw: string): string {
    return raw
        // Remove fenced code blocks
        .replace(/```[\s\S]*?```/g, ' blok kode. ')
        // Convert markdown links [label](url) -> label
        .replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, '$1')
        // Strip raw URLs
        .replace(/https?:\/\/\S+/g, ' tautan. ')
        // Strip headings
        .replace(/^#{1,6}\s+/gm, '')
        // Strip bullet prefixes
        .replace(/^\s*[-•*]\s+/gm, '')
        // Strip markdown emphasis and inline code backticks
        .replace(/\*\*([^*]+)\*\*/g, '$1')
        .replace(/\*([^*]+)\*/g, '$1')
        .replace(/__([^_]+)__/g, '$1')
        .replace(/`([^`]+)`/g, '$1')
        // Strip common emoji/symbol ranges without hurting Indonesian letters/punctuation
        .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '')
        // Replace newlines with pause-friendly punctuation
        .replace(/\n{2,}/g, '. ')
        .replace(/\n/g, ', ')
        // Normalize stray punctuation & whitespace
        .replace(/\s{2,}/g, ' ')
        .replace(/,\s*\./g, '.')
        .replace(/\.\s*\./g, '.')
        .trim();
}

export function pickIndonesianVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
    if (!voices.length) return null;

    const exactId = voices.filter((v) => v.lang.toLowerCase() === 'id-id');
    if (exactId.length > 0) {
        const preferred = exactId.find((v) => /google|microsoft|natural|gadis|ardi/i.test(v.name));
        return preferred || exactId[0];
    }

    const prefixId = voices.find((v) => v.lang.toLowerCase().startsWith('id'));
    if (prefixId) return prefixId;

    return voices[0] || null;
}
