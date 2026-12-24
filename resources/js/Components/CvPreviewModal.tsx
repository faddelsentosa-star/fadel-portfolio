import React from 'react';
import { usePage } from '@inertiajs/react';
import { AnimatePresence, motion } from 'framer-motion';
import { Printer, X } from 'lucide-react';
import { ProfileAvatar } from '@/Components/ProfileAvatar';
import { useUi } from '@/Contexts/UiContext';
import type { SharedPageProps } from '@/types/portfolio';

export const CvPreviewModal: React.FC = () => {
    const { cvOpen, closeCvModal } = useUi();
    const { props } = usePage<SharedPageProps>();
    const avatarUrl = props.profile?.avatar_url;

    const handlePrint = () => {
        window.print();
    };

    return (
        <AnimatePresence>
            {cvOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={closeCvModal}
                    className="fixed inset-0 z-[75] flex items-center justify-center bg-black/80 p-3 sm:p-6 backdrop-blur-md"
                    role="dialog"
                    aria-modal="true"
                    aria-label="Preview CV Muhammad Fadel Sentosa"
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.94, y: 18 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.94, y: 14 }}
                        transition={{ type: 'spring', stiffness: 360, damping: 30, mass: 0.85 }}
                        onClick={(e) => e.stopPropagation()}
                        className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-cyan-400/30 bg-[#0A0F1D] shadow-2xl"
                    >
                        {/* Modal Toolbar */}
                        <div className="no-print flex items-center justify-between gap-3 border-b border-white/10 px-5 py-3.5">
                            <div>
                                <h2 className="font-display text-sm sm:text-base font-bold text-white">
                                    Preview CV — ATS Friendly
                                </h2>
                                <p className="font-mono text-[11px] text-slate-400">
                                    Klik &ldquo;Print / Save PDF&rdquo; untuk mengunduh salinan PDF bersih.
                                </p>
                            </div>
                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    onClick={handlePrint}
                                    className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 px-3.5 py-2 text-xs font-bold text-slate-950 transition-all hover:opacity-95 active:scale-95"
                                >
                                    <Printer className="h-3.5 w-3.5" />
                                    <span>Print / Save as PDF</span>
                                </button>
                                <button
                                    type="button"
                                    onClick={closeCvModal}
                                    aria-label="Tutup Preview CV"
                                    className="rounded-xl border border-white/10 bg-white/[0.05] p-2 text-slate-300 hover:text-white"
                                >
                                    <X className="h-4 w-4" />
                                </button>
                            </div>
                        </div>

                        {/* Printable ATS Document */}
                        <div className="overflow-y-auto bg-slate-100 p-4 sm:p-6">
                            <article
                                id="cv-printable-area"
                                className="mx-auto max-w-[760px] rounded-lg bg-white p-6 sm:p-9 text-slate-900 shadow-sm space-y-5 text-[13px] leading-relaxed"
                            >
                                <header className="flex items-center justify-between gap-4 border-b-2 border-slate-900 pb-4">
                                    <div>
                                        <h1 className="text-2xl font-bold tracking-tight text-slate-950">
                                            MUHAMMAD FADEL SENTOSA
                                        </h1>
                                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-700 mt-0.5">
                                            Full-Stack Web Developer • Information Systems Student • 3D &amp; Automation Builder
                                        </p>
                                        <p className="mt-2 text-xs text-slate-600">
                                            Parung, Bogor, Jawa Barat • faddelsentosa@gmail.com • github.com/faddelsentosa-star • IG: @fdlsnts4_
                                        </p>
                                    </div>
                                    <ProfileAvatar
                                        src={avatarUrl}
                                        alt="Muhammad Fadel Sentosa"
                                        className="h-20 w-20 shrink-0 rounded-xl border border-slate-300"
                                        fallbackClassName="text-2xl"
                                    />
                                </header>

                                <section>
                                    <h2 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-slate-900 mb-2">
                                        Ringkasan Profil
                                    </h2>
                                    <p className="text-slate-700">
                                        Mahasiswa S1 Sistem Informasi Universitas Pamulang (UNPAM) dengan latar belakang operasional lapangan, penjualan, dan pengajaran Bahasa Arab yang bertransformasi ke rekayasa perangkat lunak. Berfokus pada pengembangan aplikasi web full-stack (Laravel 12, PHP, React, TypeScript, MySQL), otomasi sistem (AppSheet, Apps Script, n8n), serta visualisasi 3D (Blender 3D &amp; Three.js).
                                    </p>
                                </section>

                                <section>
                                    <h2 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-slate-900 mb-2">
                                        Pengalaman Kerja &amp; Proyek Mandiri
                                    </h2>
                                    <div className="space-y-3">
                                        <div>
                                            <div className="flex justify-between font-semibold text-slate-900">
                                                <span>Packing Team &amp; Inisiator Sistem Admin/IT — DT Furniture</span>
                                                <span className="text-xs text-slate-600">2024 – Sekarang</span>
                                            </div>
                                            <ul className="list-disc pl-5 text-slate-700 text-xs mt-1 space-y-0.5">
                                                <li>Menginisiasi dan membangun sistem inventori/WMS berbasis Laravel, MySQL, Google Apps Script, dan AppSheet.</li>
                                                <li>Mendigitalisasi pencatatan order, stok, dan laporan administrasi untuk mempercepat koordinasi tim.</li>
                                            </ul>
                                        </div>
                                        <div>
                                            <div className="flex justify-between font-semibold text-slate-900">
                                                <span>Sales Marketing &amp; Sales Executive — MyRepublic</span>
                                                <span className="text-xs text-slate-600">2023 – 2024</span>
                                            </div>
                                            <ul className="list-disc pl-5 text-slate-700 text-xs mt-1 space-y-0.5">
                                                <li>Mengelola akuisisi pelanggan internet fiber optik, presentasi layanan, negosiasi, dan pencapaian target bulanan.</li>
                                            </ul>
                                        </div>
                                        <div>
                                            <div className="flex justify-between font-semibold text-slate-900">
                                                <span>Pengajar Bahasa Arab (PPL/Guru) — MTs Madaniyah &amp; SDIT Said Yusuf</span>
                                                <span className="text-xs text-slate-600">2022 – 2023</span>
                                            </div>
                                            <ul className="list-disc pl-5 text-slate-700 text-xs mt-1 space-y-0.5">
                                                <li>Mengajar Bahasa Arab secara interaktif dan menyusun bahan ajar serta evaluasi siswa.</li>
                                            </ul>
                                        </div>
                                        <div>
                                            <div className="flex justify-between font-semibold text-slate-900">
                                                <span>Operasional Retail Mandiri &amp; Mitra Driver Online</span>
                                                <span className="text-xs text-slate-600">2021 – Sekarang</span>
                                            </div>
                                            <ul className="list-disc pl-5 text-slate-700 text-xs mt-1 space-y-0.5">
                                                <li>Mengelola stok harian, layanan pelanggan, serta pembukuan arus kas usaha secara disiplin.</li>
                                            </ul>
                                        </div>
                                    </div>
                                </section>

                                <section>
                                    <h2 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-slate-900 mb-2">
                                        Proyek Pilihan
                                    </h2>
                                    <ul className="list-disc pl-5 text-xs text-slate-700 space-y-1">
                                        <li><strong>DT Furniture Web &amp; WMS:</strong> Laravel, PHP, MySQL, Apps Script, AppSheet.</li>
                                        <li><strong>Crème &amp; Co. Patisserie:</strong> Laravel 12, CRUD, REST API, Modern UI.</li>
                                        <li><strong>Sentosa Lobster Management System:</strong> PHP, MySQL, Keuangan &amp; Grafik Insight.</li>
                                        <li><strong>Futuristic IoT Sofa 3D Showcase:</strong> Blender 3D Modeling, Cycles Render &amp; Animasi.</li>
                                        <li><strong>Self-Hosted Private Cloud Homelab:</strong> TrueNAS SCALE, Tailscale VPN, FileBrowser.</li>
                                        <li><strong>Multi-Agent AI &amp; Automation Workflow:</strong> n8n, MCP, OpenRouter.</li>
                                    </ul>
                                </section>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <section>
                                        <h2 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-slate-900 mb-2">
                                            Pendidikan
                                        </h2>
                                        <p className="font-semibold text-slate-900 text-xs">Universitas Pamulang (UNPAM)</p>
                                        <p className="text-xs text-slate-700">S1 Sistem Informasi • 2023 – Sekarang</p>
                                    </section>
                                    <section>
                                        <h2 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-slate-900 mb-2">
                                            Kemampuan Bahasa (Jujur)
                                        </h2>
                                        <ul className="text-xs text-slate-700 space-y-0.5">
                                            <li><strong>Bahasa Indonesia:</strong> 100% (Native)</li>
                                            <li><strong>Bahasa Arab:</strong> 80% (Aktif &amp; pengalaman mengajar)</li>
                                            <li><strong>Bahasa Inggris:</strong> 40% (Basic / dokumentasi teknis)</li>
                                        </ul>
                                    </section>
                                </div>

                                <section>
                                    <h2 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-slate-900 mb-2">
                                        Keahlian Teknis
                                    </h2>
                                    <p className="text-xs text-slate-700">
                                        PHP 8.2+, Laravel 12, React, TypeScript, JavaScript, Tailwind CSS, Bootstrap, Three.js, Chart.js, MySQL, Python, C++, Java, Blender 3D, Google Apps Script, AppSheet, Git/GitHub, n8n, TrueNAS SCALE, Tailscale.
                                    </p>
                                </section>
                            </article>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
