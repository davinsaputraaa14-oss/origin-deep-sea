import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useParallax({ speed = 0.2, horizontal = 0, enabled = true } = {}) {
    const elementRef = useRef(null);

    useEffect(() => {
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (!enabled || prefersReducedMotion || !elementRef.current) return;

        const isMobile = window.innerWidth < 768;
        const factor = isMobile ? 0.35 : 1;

        const ctx = gsap.context(() => {
            gsap.to(elementRef.current, {
                y: () => -120 * speed * factor,
                x: () => horizontal * 80 * factor,
                ease: 'none',
                scrollTrigger: {
                    trigger: elementRef.current,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true,
                },
            });
        }, elementRef);

        return () => ctx.revert();
    }, [speed, horizontal, enabled]);

    return elementRef;
}