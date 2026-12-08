import React from 'react';
import { useParallax } from '../Hooks/useParallax';

export default function ParallaxLayer({
    children,
    speed = 0.2,
    horizontal = 0,
    className = '',
    zIndex = 10,
}) {
    const ref = useParallax({ speed, horizontal });

    return (
        <div
            ref={ref}
            style={{ zIndex }}
            className={`will-change-transform ${className}`}
        >
            {children}
        </div>
    );
}