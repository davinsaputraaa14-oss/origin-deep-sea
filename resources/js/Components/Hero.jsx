import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Button from './Button';

gsap.registerPlugin(ScrollTrigger);

export default function Hero({ data, onExplore }) {
    const sectionRef = useRef(null);
    const titleGroupRef = useRef(null);
    const surfaceWorldRef = useRef(null);
    const waterlineRef = useRef(null);

    useEffect(() => {
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReducedMotion) return;

        const ctx = gsap.context(() => {
            // 1. Teks Hero naik & memudar saat pengguna mulai menyelam
            gsap.to(titleGroupRef.current, {
                y: -150,
                opacity: 0,
                scale: 0.94,
                ease: 'none',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top top',
                    end: '55% top',
                    scrub: true,
                },
            });

            // 2. Dunia permukaan (kapal layar, mercusuar, tebing) naik ke atas saat kamera turun menyelam
            gsap.to(surfaceWorldRef.current, {
                yPercent: -24,
                ease: 'none',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top top',
                    end: 'bottom top',
                    scrub: true,
                },
            });

            // 3. Garis permukaan air terangkat melewati kamera
            gsap.to(waterlineRef.current, {
                yPercent: -35,
                ease: 'none',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: '10% top',
                    end: 'bottom top',
                    scrub: true,
                },
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            id="hero"
            ref={sectionRef}
            className="relative min-h-[115vh] w-full overflow-hidden flex flex-col justify-between pt-28"
        >
            {/* Layer 1: Langit Gradient Ungu ke Biru + Sinar Matahari & Lens Flare */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background:
                        'linear-gradient(180deg, #6D4AFF 0%, #5B63FF 36%, #4A7BFF 64%, #1FB5C9 76%, #1B68B8 100%)',
                }}
            >
                {/* Sunbeams / God Rays dari kiri atas */}
                <div
                    className="absolute -top-24 -left-24 w-[75vw] h-[75vh] opacity-35"
                    style={{
                        background:
                            'conic-gradient(from 115deg at 10% 10%, rgba(255,255,255,0.55) 0deg, transparent 22deg, rgba(255,255,255,0.4) 38deg, transparent 62deg, rgba(255,255,255,0.3) 80deg, transparent 110deg)',
                    }}
                />
                {/* Lens flare halus */}
                <div className="absolute top-[22%] left-[12%] w-6 h-6 rounded-full bg-white/50 blur-[2px]" />
                <div className="absolute top-[27%] left-[17%] w-3 h-3 rounded-full bg-cyan-200/60 blur-[1px]" />
            </div>

            {/* Layer 2: Awan PNG dengan Masking Halus agar Menyatu dengan Langit */}
            <div
                className="absolute inset-x-0 top-4 h-[52vh] pointer-events-none animate-cloud-drift"
                style={{
                    WebkitMaskImage: 'linear-gradient(180deg, rgba(0,0,0,1) 60%, rgba(0,0,0,0) 100%)',
                    maskImage: 'linear-gradient(180deg, rgba(0,0,0,1) 60%, rgba(0,0,0,0) 100%)',
                }}
            >
                <img
                    src="/images/origin/hero-clouds.png"
                    alt="Awan di langit permukaan laut"
                    className="w-full h-full object-cover opacity-90 select-none"
                />
            </div>

            {/* Layer 3: Tipografi Utama ORIGIN */}
            <div
                ref={titleGroupRef}
                className="relative z-20 max-w-5xl mx-auto px-6 text-center mt-8 sm:mt-14 will-change-transform"
            >
                <h1 className="font-display font-extrabold uppercase text-white text-5xl sm:text-7xl md:text-[6.2rem] tracking-[0.14em] leading-none drop-shadow-[0_10px_28px_rgba(32,20,96,0.35)]">
                    {data.title}
                </h1>
                <p className="mt-3 sm:mt-4 text-base sm:text-xl md:text-2xl font-normal tracking-wide text-white/95 drop-shadow-[0_4px_14px_rgba(24,18,78,0.4)]">
                    {data.subtitle}
                </p>
                <div className="mt-7 sm:mt-9">
                    <Button
                        variant="primary"
                        size="lg"
                        onClick={() => onExplore(data.ctaTarget)}
                    >
                        {data.ctaText}
                    </Button>
                </div>
            </div>

            {/* Layer 4: Adegan Utama Permukaan Laut (Kapal Layar Merah, Mercusuar, Tebing & Laut) */}
            <div
                ref={surfaceWorldRef}
                className="relative z-20 w-full mt-auto -mt-12 sm:-mt-20 pointer-events-none will-change-transform"
                style={{
                    WebkitMaskImage: 'linear-gradient(180deg, rgba(0,0,0,1) 82%, rgba(0,0,0,0) 100%)',
                    maskImage: 'linear-gradient(180deg, rgba(0,0,0,1) 82%, rgba(0,0,0,0) 100%)',
                }}
            >
                <img
                    src="/images/origin/hero-sailboat.png"
                    alt="Kapal layar penelitian ORIGIN berlayar di dekat tebing dan mercusuar"
                    className="w-full h-auto block object-cover select-none"
                />
            </div>

            {/* Layer 5: Garis Permukaan Air & Ombak Berlapis (Transisi Menyelam) */}
            <div
                ref={waterlineRef}
                className="relative z-30 w-full -mt-20 sm:-mt-28 pointer-events-none will-change-transform"
            >
                <svg
                    viewBox="0 0 1440 240"
                    preserveAspectRatio="none"
                    className="w-full h-36 sm:h-52 block animate-wave-shift"
                    aria-hidden="true"
                >
                    <defs>
                        <linearGradient id="surfaceTopWave" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="#38E2F2" stopOpacity="0.95" />
                            <stop offset="45%" stopColor="#1D9BF0" stopOpacity="0.92" />
                            <stop offset="100%" stopColor="#1B55B5" stopOpacity="0" />
                        </linearGradient>
                        <linearGradient id="subsurfaceUnderside" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="#67E8F9" stopOpacity="0.65" />
                            <stop offset="100%" stopColor="#1E3A8A" stopOpacity="0" />
                        </linearGradient>
                    </defs>
                    {/* Permukaan air dilihat dari bawah saat kamera menyelam */}
                    <path
                        d="M0,70 C220,25 420,105 680,60 C940,15 1180,95 1440,55 L1440,240 L0,240 Z"
                        fill="url(#surfaceTopWave)"
                    />
                    <path
                        d="M0,92 C280,130 520,45 820,88 C1080,125 1290,65 1440,85 L1440,125 C1240,95 1020,145 760,108 C480,68 240,145 0,112 Z"
                        fill="url(#subsurfaceUnderside)"
                    />
                </svg>
            </div>
        </section>
    );
}