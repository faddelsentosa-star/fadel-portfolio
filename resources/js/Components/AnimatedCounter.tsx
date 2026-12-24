import React, { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

interface AnimatedCounterProps {
    target: number;
    prefix?: string;
    suffix?: string;
    duration?: number;
    className?: string;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
    target,
    prefix = '',
    suffix = '',
    duration = 950,
    className = '',
}) => {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true, amount: 'some' });
    const shouldReduceMotion = useReducedMotion();
    const [displayVal, setDisplayVal] = useState(() => (shouldReduceMotion ? target : 0));

    useEffect(() => {
        if (shouldReduceMotion) {
            setDisplayVal(target);
            return;
        }
        if (!inView) return;

        let rafId = 0;
        let cancelled = false;
        const start = performance.now();

        const step = (now: number) => {
            if (cancelled) return;
            const progress = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplayVal(Math.round(target * eased));
            if (progress < 1) {
                rafId = window.requestAnimationFrame(step);
            }
        };

        rafId = window.requestAnimationFrame(step);

        return () => {
            cancelled = true;
            window.cancelAnimationFrame(rafId);
        };
    }, [inView, target, duration, shouldReduceMotion]);

    return (
        <span ref={ref} className={`tabular-nums ${className}`}>
            {prefix}
            {displayVal.toLocaleString('id-ID')}
            {suffix}
        </span>
    );
};
