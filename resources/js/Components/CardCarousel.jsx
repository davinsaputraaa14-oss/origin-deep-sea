import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useCarousel } from '../Hooks/useCarousel';
import FeatureCard from './FeatureCard';
import Button from './Button';

export default function CardCarousel({ cards }) {
    const { activeIndex, next, prev, goTo, getRelativePosition } = useCarousel(cards.length);
    const [selectedCard, setSelectedCard] = useState(null);

    const handleDragEnd = (_, info) => {
        const swipeThreshold = 45;
        if (info.offset.x < -swipeThreshold) {
            next();
        } else if (info.offset.x > swipeThreshold) {
            prev();
        }
    };

    return (
        <section
            id="research"
            aria-label="Research Focus Carousel"
            className="relative py-16 sm:py-24 overflow-hidden"
        >
            {/* Stage 3 Kartu Horizontal (Kartu Samping Sebagian Terpotong di Tepi Layar) */}
            <motion.div
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.18}
                onDragEnd={handleDragEnd}
                className="relative mx-auto w-full max-w-[1440px] h-[520px] sm:h-[565px] flex items-center justify-center touch-pan-y"
            >
                {cards.map((card, index) => {
                    const position = getRelativePosition(index);
                    return (
                        <FeatureCard
                            key={card.id}
                            card={card}
                            position={position}
                            onSelect={() => goTo(index)}
                            onLearnMore={(item) => setSelectedCard(item)}
                        />
                    );
                })}
            </motion.div>

            {/* Kontrol Bawah: Previous (Kiri), 3 Indikator Progress (Tengah), Next (Kanan) */}
            <div className="relative z-30 max-w-4xl mx-auto px-6 mt-8 sm:mt-12 flex items-center justify-between gap-4">
                <Button
                    variant="primary"
                    size="md"
                    onClick={prev}
                    ariaLabel="Previous research card"
                    className="min-w-[115px] sm:min-w-[145px]"
                >
                    Previous
                </Button>

                {/* 3 Indikator Garis Horizontal */}
                <div
                    role="tablist"
                    aria-label="Slide indicators"
                    className="flex items-center gap-2.5 sm:gap-3.5"
                >
                    {cards.map((card, idx) => {
                        const active = idx === activeIndex;
                        return (
                            <button
                                key={card.id}
                                type="button"
                                role="tab"
                                aria-selected={active}
                                aria-label={`Go to ${card.title}`}
                                onClick={() => goTo(idx)}
                                className={`h-1 rounded-full transition-all duration-300 ${
                                    active
                                        ? 'w-9 sm:w-12 bg-[#F0508C] shadow-[0_0_10px_#F0508C]'
                                        : 'w-6 sm:w-8 bg-white/30 hover:bg-white/60'
                                }`}
                            />
                        );
                    })}
                </div>

                <Button
                    variant="primary"
                    size="md"
                    onClick={next}
                    ariaLabel="Next research card"
                    className="min-w-[115px] sm:min-w-[145px]"
                >
                    Next
                </Button>
            </div>

            {/* Modal Ringkas saat "Learn More" diklik */}
            {selectedCard && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="modal-card-title"
                    onClick={() => setSelectedCard(null)}
                    className="fixed inset-0 z-50 bg-[#0D0A36]/80 backdrop-blur-md flex items-center justify-center p-6"
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="max-w-md w-full rounded-3xl bg-gradient-to-b from-[#2F2791] to-[#1A155E] border border-white/20 p-8 shadow-2xl"
                    >
                        <div className="flex items-center justify-between">
                            <span className="font-display text-xs tracking-widest text-[#F0508C]">
                                DIVISION {selectedCard.id}
                            </span>
                            <button
                                type="button"
                                onClick={() => setSelectedCard(null)}
                                aria-label="Close modal"
                                className="text-white/70 hover:text-white text-lg leading-none"
                            >
                                ✕
                            </button>
                        </div>
                        <h4
                            id="modal-card-title"
                            className="mt-2 font-display font-bold text-2xl text-white"
                        >
                            {selectedCard.title}
                        </h4>
                        <p className="mt-4 text-sm leading-relaxed text-indigo-100/90">
                            {selectedCard.description}
                        </p>
                        <div className="mt-6 flex justify-end">
                            <Button size="sm" onClick={() => setSelectedCard(null)}>
                                Close
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}