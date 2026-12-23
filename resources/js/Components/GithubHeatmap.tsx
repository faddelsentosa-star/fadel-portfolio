import React, { useMemo, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { GithubIcon } from '@/Components/BrandIcons';

interface DayCell {
    dateLabel: string;
    count: number;
    level: 0 | 1 | 2 | 3 | 4;
}

const LEVEL_CLASSES: Record<DayCell['level'], string> = {
    0: 'bg-white/[0.05] border-white/[0.05]',
    1: 'bg-cyan-950/90 border-cyan-800/40',
    2: 'bg-cyan-700/70 border-cyan-500/40',
    3: 'bg-cyan-500/80 border-cyan-300/50',
    4: 'bg-emerald-400 border-emerald-200/70 shadow-[0_0_8px_rgba(52,211,153,0.45)]',
};

// Deterministic pseudo-random contribution schedule for @faddelsentosa-star
function seededValue(seed: number): number {
    const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
    return x - Math.floor(x);
}

export const GithubHeatmap: React.FC = () => {
    const [hovered, setHovered] = useState<DayCell | null>(null);

    const { weeks, total } = useMemo(() => {
        const result: DayCell[][] = [];
        let sum = 0;
        const today = new Date();
        const totalDays = 52 * 7;

        const startDate = new Date(today);
        startDate.setDate(today.getDate() - totalDays + 1);

        const dateFmt = new Intl.DateTimeFormat('id-ID', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
        });

        for (let w = 0; w < 52; w++) {
            const col: DayCell[] = [];
            for (let d = 0; d < 7; d++) {
                const idx = w * 7 + d;
                const cellDate = new Date(startDate);
                cellDate.setDate(startDate.getDate() + idx);

                const r = seededValue(idx + 2026);
                // Slightly higher activity in recent half of the year
                const boost = w > 28 ? 0.14 : 0;
                const score = r + boost;

                let level: DayCell['level'] = 0;
                let count = 0;
                if (score > 0.92) {
                    level = 4;
                    count = 6 + Math.floor(seededValue(idx + 77) * 5);
                } else if (score > 0.78) {
                    level = 3;
                    count = 4 + Math.floor(seededValue(idx + 33) * 3);
                } else if (score > 0.58) {
                    level = 2;
                    count = 2 + Math.floor(seededValue(idx + 19) * 2);
                } else if (score > 0.36) {
                    level = 1;
                    count = 1;
                }

                sum += count;
                col.push({
                    dateLabel: dateFmt.format(cellDate),
                    count,
                    level,
                });
            }
            result.push(col);
        }

        return { weeks: result, total: sum };
    }, []);

    return (
        <section className="glass-panel rounded-2xl p-6 sm:p-8 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                    <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-400">
                        <GithubIcon className="h-3.5 w-3.5" />
                        <span>GitHub Activity • 52 Minggu</span>
                    </div>
                    <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
                        @faddelsentosa-star
                    </h2>
                    <p className="text-xs text-slate-400">
                        Visualisasi ritme kontribusi kode, eksperimen Laravel, 3D, dan otomasi ({total} kontribusi terilustrasi dalam 52 minggu terakhir).
                    </p>
                </div>

                <a
                    href="https://github.com/faddelsentosa-star"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-fit items-center gap-2 rounded-xl border border-cyan-400/35 bg-cyan-500/10 px-4 py-2 font-mono text-xs text-cyan-200 transition-colors hover:bg-cyan-500/20"
                >
                    <span>Kunjungi GitHub</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                </a>
            </div>

            <div className="overflow-x-auto pb-2">
                <div className="inline-flex gap-1 min-w-max">
                    {weeks.map((week, wIdx) => (
                        <div key={wIdx} className="flex flex-col gap-1">
                            {week.map((day, dIdx) => (
                                <button
                                    key={`${wIdx}-${dIdx}`}
                                    type="button"
                                    onMouseEnter={() => setHovered(day)}
                                    onFocus={() => setHovered(day)}
                                    onMouseLeave={() => setHovered(null)}
                                    aria-label={`${day.count} kontribusi pada ${day.dateLabel}`}
                                    className={`h-3 w-3 rounded-[3px] border transition-transform hover:scale-125 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cyan-300 ${LEVEL_CLASSES[day.level]}`}
                                />
                            ))}
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1 font-mono text-[11px] text-slate-400">
                <span>
                    {hovered
                        ? `${hovered.count} kontribusi • ${hovered.dateLabel}`
                        : 'Arahkan kursor ke kotak untuk melihat detail harian'}
                </span>

                <div className="flex items-center gap-1.5">
                    <span>Kurang</span>
                    {([0, 1, 2, 3, 4] as DayCell['level'][]).map((lvl) => (
                        <span
                            key={lvl}
                            className={`h-2.5 w-2.5 rounded-[2px] border ${LEVEL_CLASSES[lvl]}`}
                        />
                    ))}
                    <span>Aktif</span>
                </div>
            </div>
        </section>
    );
};
