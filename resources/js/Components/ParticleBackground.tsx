import React, { useEffect, useRef } from 'react';

export const ParticleBackground: React.FC = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let width = 0;
        let height = 0;
        let animId = 0;

        interface Dot {
            x: number;
            y: number;
            vx: number;
            vy: number;
            r: number;
        }

        let dots: Dot[] = [];

        const setup = () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
            const count = Math.min(48, Math.max(20, Math.floor((width * height) / 34000)));
            dots = Array.from({ length: count }, () => ({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.28,
                vy: (Math.random() - 0.5) * 0.28,
                r: Math.random() * 1.4 + 0.6,
            }));
        };

        const render = () => {
            ctx.clearRect(0, 0, width, height);

            for (let i = 0; i < dots.length; i++) {
                const p = dots[i];
                if (!prefersReduced) {
                    p.x += p.vx;
                    p.y += p.vy;
                    if (p.x < 0 || p.x > width) p.vx *= -1;
                    if (p.y < 0 || p.y > height) p.vy *= -1;
                }

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(34, 211, 238, 0.38)';
                ctx.fill();

                for (let j = i + 1; j < dots.length; j++) {
                    const q = dots[j];
                    const dist = Math.hypot(p.x - q.x, p.y - q.y);
                    if (dist < 130) {
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(q.x, q.y);
                        ctx.strokeStyle = `rgba(139, 92, 246, ${(1 - dist / 130) * 0.14})`;
                        ctx.lineWidth = 0.7;
                        ctx.stroke();
                    }
                }
            }

            if (!prefersReduced) {
                animId = window.requestAnimationFrame(render);
            }
        };

        setup();
        render();
        window.addEventListener('resize', setup);

        return () => {
            window.cancelAnimationFrame(animId);
            window.removeEventListener('resize', setup);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="fixed inset-0 h-full w-full pointer-events-none z-[1]"
        />
    );
};
