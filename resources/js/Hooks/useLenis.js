import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useLenis() {
    const lenisRef = useRef(null);

    useEffect(() => {
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReducedMotion) return;

        const lenis = new Lenis({
            duration: 1.25,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true,
            wheelMultiplier: 0.95,
            touchMultiplier: 1.5,
        });

        lenisRef.current = lenis;

        // Sinkronisasi Lenis dengan GSAP ScrollTrigger
        lenis.on('scroll', ScrollTrigger.update);

        const updateTicker = (time) => {
            lenis.raf(time * 1000);
        };

        gsap.ticker.add(updateTicker);
        gsap.ticker.lagSmoothing(0);

        return () => {
            gsap.ticker.remove(updateTicker);
            lenis.destroy();
            lenisRef.current = null;
        };
    }, []);

    const scrollTo = (target) => {
        if (!target) return;
        const element = typeof target === 'string' ? document.querySelector(target) : target;
        if (!element) return;

        if (lenisRef.current) {
            lenisRef.current.scrollTo(element, { offset: 0, duration: 1.5 });
        } else {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return { lenis: lenisRef, scrollTo };
}