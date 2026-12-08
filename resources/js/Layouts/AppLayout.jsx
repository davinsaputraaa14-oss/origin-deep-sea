import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLenis } from '../Hooks/useLenis';
import Navbar from '../Components/Navbar';

gsap.registerPlugin(ScrollTrigger);

export default function AppLayout({ children, navigation }) {
    const { scrollTo } = useLenis();
    const worldContainerRef = useRef(null);
    const depthOverlayRef = useRef(null);
    const planktonRef = useRef(null);

    useEffect(() => {
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReducedMotion) return;

        const ctx = gsap.context(() => {
            // Efek Kedalaman Global: Overlay gelap & kepadatan plankton meningkat seiring kedalaman
            gsap.fromTo(
                depthOverlayRef.current,
                { opacity: 0.02 },
                {
                    opacity: 0.45,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: worldContainerRef.current,
                        start: '15% top',
                        end: 'bottom bottom',
                        scrub: true,
                    },
                }
            );

            gsap.fromTo(
                planktonRef.current,
                { opacity: 0.1, y: 0 },
                {
                    opacity: 0.75,
                    y: -140,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: worldContainerRef.current,
                        start: '12% top',
                        end: 'bottom bottom',
                        scrub: true,
                    },
                }
            );
        }, worldContainerRef);

        return () => ctx.revert();
    }, []);

    return (
        <div
            ref={worldContainerRef}
            className="relative min-h-screen w-full text-white overflow-x-hidden"
            style={{
                // Satu kanvas gradient vertikal berkesinambungan dari air dangkal ke dasar laut
                background:
                    'linear-gradient(180deg, #1E78C8 0%, #1F68C4 28%, #284BB8 52%, #312FA3 76%, #1B1763 100%)',
            }}
        >
            <Navbar navigation={navigation} onNavigate={scrollTo} />

            {/* Overlay Tekanan Kedalaman Laut */}
            <div
                ref={depthOverlayRef}
                aria-hidden="true"
                className="fixed inset-0 pointer-events-none z-10 bg-gradient-to-b from-transparent via-[#14104A]/40 to-[#090729]/85 opacity-0"
            />

            {/* Partikel Plankton & Bio-specks */}
            <div
                ref={planktonRef}
                aria-hidden="true"
                className="fixed inset-0 pointer-events-none z-10 opacity-15"
                style={{
                    backgroundImage:
                        'radial-gradient(circle at 18% 24%, rgba(125,211,252,0.55) 1.5px, transparent 2px), radial-gradient(circle at 76% 42%, rgba(244,114,182,0.45) 1.5px, transparent 2px), radial-gradient(circle at 44% 68%, rgba(255,255,255,0.45) 1px, transparent 2px), radial-gradient(circle at 84% 81%, rgba(103,232,249,0.5) 2px, transparent 2.5px)',
                    backgroundSize: '340px 340px',
                }}
            />

            <main className="relative z-20">
                {typeof children === 'function' ? children({ scrollTo }) : children}
            </main>
        </div>
    );
}