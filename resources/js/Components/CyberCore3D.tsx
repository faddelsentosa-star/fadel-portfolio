import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Box, Move, Sparkles, Wifi } from 'lucide-react';

type LightTheme = 'cyan' | 'violet' | 'emerald';

const THEME_CONFIG: Record<
    LightTheme,
    {
        label: string;
        primaryHex: number;
        secondaryHex: number;
        emissiveHex: number;
        particleHex: number;
        dotClass: string;
        badgeClass: string;
        ringClass: string;
    }
> = {
    cyan: {
        label: 'Cyan',
        primaryHex: 0x22d3ee,
        secondaryHex: 0x8b5cf6,
        emissiveHex: 0x0e7490,
        particleHex: 0x67e8f9,
        dotClass: 'bg-cyan-400',
        badgeClass: 'border-cyan-400/35 text-cyan-300',
        ringClass: 'ring-cyan-400/60',
    },
    violet: {
        label: 'Violet',
        primaryHex: 0x8b5cf6,
        secondaryHex: 0xec4899,
        emissiveHex: 0x5b21b6,
        particleHex: 0xc4b5fd,
        dotClass: 'bg-violet-400',
        badgeClass: 'border-violet-400/35 text-violet-300',
        ringClass: 'ring-violet-400/60',
    },
    emerald: {
        label: 'Emerald',
        primaryHex: 0x34d399,
        secondaryHex: 0x22d3ee,
        emissiveHex: 0x065f46,
        particleHex: 0x6ee7b7,
        dotClass: 'bg-emerald-400',
        badgeClass: 'border-emerald-400/35 text-emerald-300',
        ringClass: 'ring-emerald-400/60',
    },
};

export const CyberCore3D: React.FC = () => {
    const mountRef = useRef<HTMLDivElement>(null);
    const [wireframe, setWireframe] = useState(false);
    const [theme, setTheme] = useState<LightTheme>('cyan');
    const [webglFailed, setWebglFailed] = useState(false);

    const refs = useRef<{
        coreMat?: THREE.MeshStandardMaterial;
        wireMat?: THREE.MeshBasicMaterial;
        ring1Mat?: THREE.MeshBasicMaterial;
        ring2Mat?: THREE.MeshBasicMaterial;
        particleMat?: THREE.PointsMaterial;
        keyLight?: THREE.PointLight;
        fillLight?: THREE.PointLight;
    }>({});

    useEffect(() => {
        const container = mountRef.current;
        if (!container) return;

        let renderer: THREE.WebGLRenderer | null = null;
        let animId = 0;

        try {
            const scene = new THREE.Scene();
            const width = container.clientWidth || 440;
            const height = container.clientHeight || 440;

            const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 100);
            camera.position.set(0, 0, 6.2);

            renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
            renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
            renderer.setSize(width, height);
            renderer.domElement.style.display = 'block';
            renderer.domElement.style.width = '100%';
            renderer.domElement.style.height = '100%';
            renderer.domElement.style.cursor = 'grab';
            container.innerHTML = '';
            container.appendChild(renderer.domElement);

            scene.add(new THREE.AmbientLight(0xffffff, 0.55));
            const keyLight = new THREE.PointLight(0x22d3ee, 2.5, 22);
            keyLight.position.set(4, 3, 4);
            scene.add(keyLight);

            const fillLight = new THREE.PointLight(0x8b5cf6, 2.4, 22);
            fillLight.position.set(-4, -3, 3);
            scene.add(fillLight);

            const group = new THREE.Group();
            scene.add(group);

            const coreGeo = new THREE.IcosahedronGeometry(1.3, 1);
            const coreMat = new THREE.MeshStandardMaterial({
                color: 0x0f172a,
                emissive: 0x0e7490,
                emissiveIntensity: 0.85,
                metalness: 0.86,
                roughness: 0.18,
                flatShading: true,
                wireframe: false,
            });
            const coreMesh = new THREE.Mesh(coreGeo, coreMat);
            group.add(coreMesh);

            const wireGeo = new THREE.IcosahedronGeometry(1.62, 1);
            const wireMat = new THREE.MeshBasicMaterial({
                color: 0x22d3ee,
                wireframe: true,
                transparent: true,
                opacity: 0.48,
            });
            const wireMesh = new THREE.Mesh(wireGeo, wireMat);
            group.add(wireMesh);

            const ring1Geo = new THREE.TorusGeometry(2.15, 0.03, 16, 96);
            const ring1Mat = new THREE.MeshBasicMaterial({
                color: 0x22d3ee,
                transparent: true,
                opacity: 0.72,
            });
            const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
            ring1.rotation.x = Math.PI / 2.65;
            group.add(ring1);

            const ring2Geo = new THREE.TorusGeometry(2.48, 0.022, 16, 96);
            const ring2Mat = new THREE.MeshBasicMaterial({
                color: 0x8b5cf6,
                transparent: true,
                opacity: 0.65,
            });
            const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
            ring2.rotation.y = Math.PI / 3;
            ring2.rotation.x = -Math.PI / 4;
            group.add(ring2);

            const nodesCount = 96;
            const posArr = new Float32Array(nodesCount * 3);
            for (let i = 0; i < nodesCount; i++) {
                const radius = 2.0 + Math.random() * 1.45;
                const theta = Math.random() * Math.PI * 2;
                const phi = Math.acos(2 * Math.random() - 1);
                posArr[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
                posArr[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
                posArr[i * 3 + 2] = radius * Math.cos(phi);
            }
            const particleGeo = new THREE.BufferGeometry();
            particleGeo.setAttribute('position', new THREE.BufferAttribute(posArr, 3));
            const particleMat = new THREE.PointsMaterial({
                color: 0x67e8f9,
                size: 0.06,
                transparent: true,
                opacity: 0.85,
            });
            const particles = new THREE.Points(particleGeo, particleMat);
            group.add(particles);

            refs.current = {
                coreMat,
                wireMat,
                ring1Mat,
                ring2Mat,
                particleMat,
                keyLight,
                fillLight,
            };

            let isDragging = false;
            let prevX = 0;
            let prevY = 0;
            let velX = 0.0025;
            let velY = 0.0065;

            const onDown = (x: number, y: number) => {
                isDragging = true;
                prevX = x;
                prevY = y;
                if (renderer) renderer.domElement.style.cursor = 'grabbing';
            };
            const onMove = (x: number, y: number) => {
                if (!isDragging) return;
                const dx = x - prevX;
                const dy = y - prevY;
                velY = dx * 0.008;
                velX = dy * 0.008;
                group.rotation.y += velY;
                group.rotation.x += velX;
                prevX = x;
                prevY = y;
            };
            const onUp = () => {
                isDragging = false;
                if (renderer) renderer.domElement.style.cursor = 'grab';
            };

            const dom = renderer.domElement;
            const handleMouseDown = (e: MouseEvent) => onDown(e.clientX, e.clientY);
            const handleMouseMove = (e: MouseEvent) => onMove(e.clientX, e.clientY);
            const handleTouchStart = (e: TouchEvent) => {
                if (e.touches.length > 0) onDown(e.touches[0].clientX, e.touches[0].clientY);
            };
            const handleTouchMove = (e: TouchEvent) => {
                if (e.touches.length > 0) onMove(e.touches[0].clientX, e.touches[0].clientY);
            };

            dom.addEventListener('mousedown', handleMouseDown);
            window.addEventListener('mousemove', handleMouseMove);
            window.addEventListener('mouseup', onUp);
            dom.addEventListener('touchstart', handleTouchStart, { passive: true });
            dom.addEventListener('touchmove', handleTouchMove, { passive: true });
            window.addEventListener('touchend', onUp);

            const resizeObserver = new ResizeObserver(() => {
                if (!container || !renderer) return;
                const w = container.clientWidth;
                const h = container.clientHeight;
                if (!w || !h) return;
                camera.aspect = w / h;
                camera.updateProjectionMatrix();
                renderer.setSize(w, h);
            });
            resizeObserver.observe(container);

            const clock = new THREE.Clock();
            const animate = () => {
                animId = window.requestAnimationFrame(animate);
                const t = clock.getElapsedTime();

                if (!isDragging) {
                    velX += (0.0022 - velX) * 0.04;
                    velY += (0.006 - velY) * 0.04;
                    group.rotation.x += velX;
                    group.rotation.y += velY;
                }

                group.position.y = Math.sin(t * 1.35) * 0.14;
                wireMesh.rotation.y = -t * 0.24;
                ring1.rotation.z = t * 0.42;
                ring2.rotation.z = -t * 0.34;
                particles.rotation.y = t * 0.11;

                renderer?.render(scene, camera);
            };
            animate();

            return () => {
                window.cancelAnimationFrame(animId);
                resizeObserver.disconnect();
                dom.removeEventListener('mousedown', handleMouseDown);
                window.removeEventListener('mousemove', handleMouseMove);
                window.removeEventListener('mouseup', onUp);
                dom.removeEventListener('touchstart', handleTouchStart);
                dom.removeEventListener('touchmove', handleTouchMove);
                window.removeEventListener('touchend', onUp);

                coreGeo.dispose();
                coreMat.dispose();
                wireGeo.dispose();
                wireMat.dispose();
                ring1Geo.dispose();
                ring1Mat.dispose();
                ring2Geo.dispose();
                ring2Mat.dispose();
                particleGeo.dispose();
                particleMat.dispose();
                renderer?.dispose();
            };
        } catch {
            setWebglFailed(true);
            return undefined;
        }
    }, []);

    useEffect(() => {
        if (refs.current.coreMat) {
            refs.current.coreMat.wireframe = wireframe;
        }
        if (refs.current.wireMat) {
            refs.current.wireMat.opacity = wireframe ? 0.8 : 0.46;
        }
    }, [wireframe]);

    useEffect(() => {
        const cfg = THEME_CONFIG[theme];
        refs.current.keyLight?.color.setHex(cfg.primaryHex);
        refs.current.fillLight?.color.setHex(cfg.secondaryHex);
        refs.current.coreMat?.emissive.setHex(cfg.emissiveHex);
        refs.current.wireMat?.color.setHex(cfg.primaryHex);
        refs.current.ring1Mat?.color.setHex(cfg.primaryHex);
        refs.current.ring2Mat?.color.setHex(cfg.secondaryHex);
        refs.current.particleMat?.color.setHex(cfg.particleHex);
    }, [theme]);

    const activeCfg = THEME_CONFIG[theme];

    return (
        <div className="relative flex h-[360px] sm:h-[430px] lg:h-[480px] w-full flex-col items-center justify-center">
            {webglFailed ? (
                <div className="flex h-64 w-64 flex-col items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-500/5 text-center p-6">
                    <Sparkles className="h-8 w-8 text-cyan-400 mb-3" />
                    <p className="font-mono text-xs text-slate-300">Cyber-Core Fallback</p>
                    <p className="text-[11px] text-slate-500 mt-1">WebGL tidak aktif di browser ini.</p>
                </div>
            ) : (
                <div ref={mountRef} className="h-full w-full" aria-label="Objek 3D Cyber-Core interaktif" />
            )}

            {/* Top Floating HUD Badges */}
            <div
                className={`pointer-events-none absolute top-3 left-2 sm:left-4 flex items-center gap-2 rounded-xl border bg-[#0B101D]/80 px-3 py-1.5 font-mono text-[10px] backdrop-blur-md shadow-lg ${activeCfg.badgeClass}`}
            >
                <span className={`h-2 w-2 rounded-full animate-pulse ${activeCfg.dotClass}`} />
                <span>3D CYBER-CORE</span>
            </div>

            <div className="pointer-events-none absolute top-3 right-2 sm:right-4 hidden sm:flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#0B101D]/80 px-3 py-1.5 font-mono text-[10px] text-slate-300 backdrop-blur-md">
                <Wifi className="h-3 w-3 text-emerald-400" />
                <span>THREE.JS WEBGL</span>
            </div>

            {/* Bottom Interactive Controls */}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-white/10 bg-[#0B101D]/90 px-3 py-2 backdrop-blur-xl shadow-xl w-max max-w-[95%]">
                <button
                    type="button"
                    onClick={() => setWireframe((prev) => !prev)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-[10px] transition-colors ${
                        wireframe
                            ? 'border-cyan-400/50 bg-cyan-400/15 text-cyan-200'
                            : 'border-white/10 bg-white/[0.04] text-slate-300 hover:text-white'
                    }`}
                >
                    <Box className="h-3 w-3" />
                    <span>{wireframe ? 'Wireframe' : 'Solid'}</span>
                </button>

                <span className="h-4 w-px bg-white/10" aria-hidden="true" />

                <div className="flex items-center gap-1.5" role="group" aria-label="Pilih tema warna lampu 3D">
                    {(['cyan', 'violet', 'emerald'] as LightTheme[]).map((t) => (
                        <button
                            key={t}
                            type="button"
                            onClick={() => setTheme(t)}
                            title={`Tema lampu ${THEME_CONFIG[t].label}`}
                            aria-label={`Tema lampu ${THEME_CONFIG[t].label}`}
                            className={`h-5 w-5 rounded-full transition-transform hover:scale-110 ${
                                THEME_CONFIG[t].dotClass
                            } ${theme === t ? `ring-2 ring-offset-2 ring-offset-[#0B101D] ${THEME_CONFIG[t].ringClass}` : 'opacity-55'}`}
                        />
                    ))}
                </div>

                <span className="hidden sm:inline-flex items-center gap-1 pl-1.5 font-mono text-[10px] text-slate-400 border-l border-white/10">
                    <Move className="h-3 w-3" />
                    <span>Drag Putar</span>
                </span>
            </div>
        </div>
    );
};
