import React from 'react';
import ParallaxLayer from './ParallaxLayer';

export default function FishSchool({
    className = '',
    direction = 'right',
    speed = 0.28,
    color = '#38BDF8',
    count = 11,
}) {
    const fishOffsets = [
        { x: 0, y: 18, s: 0.9 },
        { x: 18, y: 8, s: 1.05 },
        { x: 24, y: 26, s: 0.85 },
        { x: 42, y: 14, s: 1.1 },
        { x: 48, y: 32, s: 0.95 },
        { x: 64, y: 6, s: 0.8 },
        { x: 68, y: 22, s: 1.15 },
        { x: 86, y: 15, s: 1.0 },
        { x: 92, y: 30, s: 0.85 },
        { x: 110, y: 20, s: 0.95 },
        { x: 124, y: 12, s: 0.75 },
    ].slice(0, count);

    return (
        <ParallaxLayer
            speed={speed}
            horizontal={direction === 'right' ? 0.65 : -0.65}
            className={`pointer-events-none select-none ${className}`}
        >
            <svg
                viewBox="0 0 160 50"
                className={`w-36 sm:w-48 md:w-56 h-auto opacity-80 drop-shadow-[0_4px_12px_rgba(14,165,233,0.35)] ${
                    direction === 'left' ? '-scale-x-100' : ''
                }`}
                aria-hidden="true"
            >
                <defs>
                    <linearGradient id="fishGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#7DD3FC" />
                        <stop offset="60%" stopColor={color} />
                        <stop offset="100%" stopColor="#1D4ED8" />
                    </linearGradient>
                </defs>
                {fishOffsets.map((f, i) => (
                    <g
                        key={i}
                        transform={`translate(${f.x}, ${f.y}) scale(${f.s})`}
                    >
                        <path
                            d="M0,5 L-5,1 L-4,5 L-5,9 Z"
                            fill="#1E3A8A"
                            opacity="0.85"
                        />
                        <ellipse cx="7" cy="5" rx="8" ry="3.4" fill="url(#fishGrad)" />
                        <circle cx="12" cy="4.3" r="0.8" fill="#E0F2FE" />
                    </g>
                ))}
            </svg>
        </ParallaxLayer>
    );
}