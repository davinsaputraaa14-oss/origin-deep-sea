import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import FishSchool from './FishSchool';
import Bubbles from './Bubbles';

gsap.registerPlugin(ScrollTrigger);

export default function MissionSection({ data, onNavigate }) {
    const sectionRef = useRef(null);
    const linesRef = useRef([]);

    const lines = [
        'The exploration of the ocean depths will',
        'benefit humankind. Our story is a voyage of',
        <>
            discovery, starting with{' '}
            <span className="text-[#F0508C] drop-shadow-[0_0_20px_rgba(240,80,140,0.45)]">
                {data.highlight}
            </span>
        </>,
        'and their application in Bio-Medical research.',
    ];

    useEffect(() => {
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReducedMotion) return;

        const ctx = gsap.context(() => {
            gsap.fromTo(
                linesRef.current,
                { y: 46, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.9,
                    stagger: 0.14,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 72%',
                        toggleActions: 'play none none reverse',
                    },
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            id="mission"
            ref={sectionRef}
            className="relative py-28 sm:py-36 md:py-44 px-6 overflow-hidden"
        >
            {/* Cahaya menembus zona air dangkal */}
            <div
                className="absolute inset-x-0 top-0 h-64 pointer-events-none opacity-25"
                style={{
                    background:
                        'radial-gradient(ellipse at 50% 0%, rgba(103, 232, 249, 0.55) 0%, transparent 70%)',
                }}
                aria-hidden="true"
            />

            {/* Sekawanan ikan berenang melintas dengan parallax */}
            <FishSchool
                direction="right"
                speed={0.32}
                className="top-6 right-[8%] sm:right-[14%]"
                count={11}
            />
            <FishSchool
                direction="left"
                speed={0.22}
                className="bottom-10 left-[6%] sm:left-[12%] opacity-60 scale-75"
                count={8}
            />

            <Bubbles count={10} className="inset-0" />

            <div className="relative z-10 max-w-5xl mx-auto text-center">
                <h2 className="sr-only">Our Mission</h2>
                <div className="font-display font-bold text-xl sm:text-3xl md:text-[2.15rem] leading-[1.42] tracking-wide text-white">
                    {lines.map((line, index) => (
                        <div key={index} className="overflow-hidden py-1">
                            <div
                                ref={(el) => (linesRef.current[index] = el)}
                                className="will-change-transform"
                            >
                                {line}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-10 sm:mt-12">
                    <a
                        href={data.moreTarget}
                        onClick={(e) => {
                            e.preventDefault();
                            onNavigate(data.moreTarget);
                        }}
                        className="inline-flex items-center gap-1.5 font-display text-xs sm:text-sm tracking-[0.22em] uppercase text-white/90 hover:text-[#F0508C] transition-colors duration-300"
                    >
                        <span>{data.moreLabel}</span>
                    </a>
                </div>
            </div>
        </section>
    );
}