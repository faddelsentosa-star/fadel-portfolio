import React, { useEffect, useRef } from 'react';
import {
    Atom,
    Box,
    Braces,
    Code2,
    Coffee,
    Cpu,
    Database,
    FileCode2,
    Flame,
    GitBranch,
    Hand,
    LayoutGrid,
    Server,
    Sparkles,
    Terminal,
    Wind,
    Workflow,
} from 'lucide-react';

export interface MarqueeTech {
    name: string;
    icon: React.ComponentType<{ className?: string }>;
    color: string;
}

export const TECH_MARQUEE_ITEMS: MarqueeTech[] = [
    { name: 'PHP', icon: Code2, color: 'text-indigo-400' },
    { name: 'Laravel', icon: Flame, color: 'text-rose-400' },
    { name: 'React', icon: Atom, color: 'text-cyan-400' },
    { name: 'TypeScript', icon: FileCode2, color: 'text-blue-400' },
    { name: 'JavaScript', icon: Braces, color: 'text-amber-300' },
    { name: 'Tailwind CSS', icon: Wind, color: 'text-sky-400' },
    { name: 'Bootstrap', icon: LayoutGrid, color: 'text-purple-400' },
    { name: 'Three.js', icon: Sparkles, color: 'text-cyan-300' },
    { name: 'MySQL', icon: Database, color: 'text-teal-300' },
    { name: 'Python', icon: Terminal, color: 'text-yellow-300' },
    { name: 'C++', icon: Cpu, color: 'text-blue-300' },
    { name: 'Java', icon: Coffee, color: 'text-red-400' },
    { name: 'Blender 3D', icon: Box, color: 'text-orange-400' },
    { name: 'Apps Script', icon: FileCode2, color: 'text-emerald-400' },
    { name: 'Git', icon: GitBranch, color: 'text-orange-500' },
    { name: 'n8n', icon: Workflow, color: 'text-pink-400' },
    { name: 'TrueNAS', icon: Server, color: 'text-sky-300' },
];

export const TechMarquee: React.FC = () => {
    const viewportRef = useRef<HTMLDivElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const viewport = viewportRef.current;
        const track = trackRef.current;
        if (!viewport || !track) return;

        let offsetX = 0;
        let isDragging = false;
        let lastX = 0;
        let velocity = 0;
        let animId = 0;
        const autoSpeed = 0.62;

        const onDown = (clientX: number) => {
            isDragging = true;
            lastX = clientX;
            velocity = 0;
            viewport.style.cursor = 'grabbing';
        };
        const onMove = (clientX: number) => {
            if (!isDragging) return;
            const delta = clientX - lastX;
            offsetX += delta;
            velocity = delta;
            lastX = clientX;
        };
        const onUp = () => {
            if (!isDragging) return;
            isDragging = false;
            viewport.style.cursor = 'grab';
        };

        const handleMouseDown = (e: MouseEvent) => onDown(e.clientX);
        const handleMouseMove = (e: MouseEvent) => onMove(e.clientX);
        const handleTouchStart = (e: TouchEvent) => {
            if (e.touches.length > 0) onDown(e.touches[0].clientX);
        };
        const handleTouchMove = (e: TouchEvent) => {
            if (e.touches.length > 0) onMove(e.touches[0].clientX);
        };

        viewport.addEventListener('mousedown', handleMouseDown);
        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseup', onUp);
        viewport.addEventListener('touchstart', handleTouchStart, { passive: true });
        viewport.addEventListener('touchmove', handleTouchMove, { passive: true });
        window.addEventListener('touchend', onUp);

        const tick = () => {
            const halfWidth = track.scrollWidth / 2;
            if (!isDragging) {
                offsetX -= autoSpeed;
                offsetX += velocity;
                velocity *= 0.94;
            }
            if (halfWidth > 0) {
                if (offsetX <= -halfWidth) offsetX += halfWidth;
                if (offsetX > 0) offsetX -= halfWidth;
            }
            track.style.transform = `translate3d(${offsetX}px, 0, 0)`;
            animId = window.requestAnimationFrame(tick);
        };
        tick();

        return () => {
            window.cancelAnimationFrame(animId);
            viewport.removeEventListener('mousedown', handleMouseDown);
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', onUp);
            viewport.removeEventListener('touchstart', handleTouchStart);
            viewport.removeEventListener('touchmove', handleTouchMove);
            window.removeEventListener('touchend', onUp);
        };
    }, []);

    const duplicated = [...TECH_MARQUEE_ITEMS, ...TECH_MARQUEE_ITEMS];

    return (
        <section className="border-y border-white/[0.07] bg-white/[0.015] py-8">
            <div className="mx-auto mb-4 flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400">
                    Tech Stack &amp; Ecosystem
                </p>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-cyan-400/80">
                    <Hand className="h-3.5 w-3.5" />
                    <span>Geser kiri / kanan (drag only)</span>
                </span>
            </div>

            <div
                ref={viewportRef}
                className="marquee-mask w-full overflow-hidden py-2 cursor-grab select-none touch-pan-y"
                aria-label="Daftar teknologi yang bisa digeser"
            >
                <div ref={trackRef} className="flex w-max items-center gap-3.5 will-change-transform">
                    {duplicated.map((tech, idx) => {
                        const Icon = tech.icon;
                        return (
                            <div
                                key={`${tech.name}-${idx}`}
                                aria-hidden={idx >= TECH_MARQUEE_ITEMS.length}
                                className="marquee-pill flex shrink-0 items-center gap-2.5 rounded-2xl border border-white/10 bg-[#0B101D]/85 px-5 py-3 shadow-md"
                            >
                                <Icon className={`h-4 w-4 ${tech.color}`} />
                                <span className="whitespace-nowrap font-mono text-xs sm:text-sm text-slate-200">
                                    {tech.name}
                                </span>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};
