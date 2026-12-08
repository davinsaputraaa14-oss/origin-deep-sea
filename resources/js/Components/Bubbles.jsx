import React, { useMemo } from 'react';

export default function Bubbles({ count = 14, className = '', originBottom = false }) {
    const bubbles = useMemo(() => {
        return Array.from({ length: count }, (_, idx) => ({
            id: idx,
            left: `${(idx * 7.3 + 5) % 94}%`,
            bottom: originBottom ? `${(idx * 4) % 18}%` : `${(idx * 13 + 8) % 85}%`,
            size: 4 + (idx % 4) * 3.5,
            duration: 3.8 + (idx % 5) * 1.1,
            delay: (idx * 0.45) % 4,
            sway: idx % 2 === 0 ? '14px' : '-14px',
        }));
    }, [count, originBottom]);

    return (
        <div className={`pointer-events-none overflow-hidden ${className}`} aria-hidden="true">
            {bubbles.map((b) => (
                <span
                    key={b.id}
                    style={{
                        left: b.left,
                        bottom: b.bottom,
                        width: `${b.size}px`,
                        height: `${b.size}px`,
                        '--sway': b.sway,
                        animation: `bubbleRise ${b.duration}s ease-in infinite ${b.delay}s`,
                    }}
                    className="absolute rounded-full bg-gradient-to-tr from-cyan-300/20 via-white/40 to-white/80 border border-white/40 shadow-[0_0_8px_rgba(125,211,252,0.4)]"
                />
            ))}
        </div>
    );
}