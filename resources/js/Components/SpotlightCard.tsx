import React, { useCallback, useRef, useState } from 'react';
import type { AccentColor } from '@/types/portfolio';

interface SpotlightCardProps {
    children: React.ReactNode;
    className?: string;
    accent?: AccentColor;
    onClick?: () => void;
    role?: string;
    tabIndex?: number;
    onKeyDown?: (e: React.KeyboardEvent<HTMLDivElement>) => void;
}

const glowMap: Record<AccentColor, string> = {
    cyan: 'rgba(34, 211, 238, 0.16)',
    violet: 'rgba(139, 92, 246, 0.17)',
    emerald: 'rgba(52, 211, 153, 0.16)',
    amber: 'rgba(251, 191, 36, 0.15)',
};

const borderHoverMap: Record<AccentColor, string> = {
    cyan: 'hover:border-cyan-400/40',
    violet: 'hover:border-violet-400/40',
    emerald: 'hover:border-emerald-400/40',
    amber: 'hover:border-amber-400/40',
};

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
    children,
    className = '',
    accent = 'cyan',
    onClick,
    role,
    tabIndex,
    onKeyDown,
}) => {
    const ref = useRef<HTMLDivElement>(null);
    const [pos, setPos] = useState({ x: 0, y: 0, active: false });

    const handleMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
        const el = ref.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        setPos({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
            active: true,
        });
    }, []);

    const handleLeave = useCallback(() => {
        setPos((prev) => ({ ...prev, active: false }));
    }, []);

    return (
        <div
            ref={ref}
            onMouseMove={handleMove}
            onMouseLeave={handleLeave}
            onClick={onClick}
            role={role}
            tabIndex={tabIndex}
            onKeyDown={onKeyDown}
            className={`glass-panel relative rounded-2xl overflow-hidden transition-all duration-300 ${borderHoverMap[accent]} hover:shadow-[0_20px_50px_-24px_rgba(0,0,0,0.85)] ${className}`}
        >
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                style={{
                    opacity: pos.active ? 1 : 0,
                    background: `radial-gradient(380px circle at ${pos.x}px ${pos.y}px, ${glowMap[accent]}, transparent 62%)`,
                }}
            />
            <div className="relative z-10 h-full">{children}</div>
        </div>
    );
};
