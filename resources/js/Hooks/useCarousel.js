import { useState, useCallback, useEffect } from 'react';

export function useCarousel(totalItems) {
    const [activeIndex, setActiveIndex] = useState(1); // Mulai di kartu tengah (02 Exploration)

    const next = useCallback(() => {
        setActiveIndex((prev) => (prev + 1) % totalItems);
    }, [totalItems]);

    const prev = useCallback(() => {
        setActiveIndex((prev) => (prev - 1 + totalItems) % totalItems);
    }, [totalItems]);

    const goTo = useCallback((index) => {
        setActiveIndex(((index % totalItems) + totalItems) % totalItems);
    }, [totalItems]);

    // Hitung offset posisi relatif (-1 = kiri, 0 = tengah/aktif, +1 = kanan)
    const getRelativePosition = useCallback(
        (index) => {
            let diff = index - activeIndex;
            if (diff > Math.floor(totalItems / 2)) diff -= totalItems;
            if (diff < -Math.floor(totalItems / 2)) diff += totalItems;
            return diff;
        },
        [activeIndex, totalItems]
    );

    // Dukungan navigasi keyboard panah kiri/kanan
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
            if (e.key === 'ArrowRight') next();
            if (e.key === 'ArrowLeft') prev();
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [next, prev]);

    return {
        activeIndex,
        next,
        prev,
        goTo,
        getRelativePosition,
    };
}