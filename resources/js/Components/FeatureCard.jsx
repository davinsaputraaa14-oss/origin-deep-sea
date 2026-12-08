import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Button from './Button';
import Bubbles from './Bubbles';

function CardIllustration({ type, title }) {
    if (type === 'laboratory') {
        return (
            /* SLOT ASET: /images/origin/card-laboratory.png */
            <svg
                viewBox="0 0 260 220"
                className="w-full h-full drop-shadow-[0_18px_28px_rgba(12,10,52,0.55)]"
                role="img"
                aria-label={`Ilustrasi ${title}`}
            >
                <defs>
                    <linearGradient id="flaskPink" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#FDE047" />
                        <stop offset="48%" stopColor="#FB7185" />
                        <stop offset="100%" stopColor="#EC4899" />
                    </linearGradient>
                    <linearGradient id="tubeCyan" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#67E8F9" />
                        <stop offset="100%" stopColor="#2563EB" />
                    </linearGradient>
                    <linearGradient id="tubeGreen" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#86EFAC" />
                        <stop offset="100%" stopColor="#059669" />
                    </linearGradient>
                </defs>
                {/* Erlenmeyer Flask */}
                <g transform="rotate(-14 95 120)">
                    <path
                        d="M78,22 L106,22 L106,68 L146,162 Q152,178 134,182 L50,182 Q32,178 38,162 L78,68 Z"
                        fill="rgba(255,255,255,0.22)"
                        stroke="rgba(255,255,255,0.65)"
                        strokeWidth="3"
                    />
                    <path
                        d="M62,110 L122,110 L142,160 Q146,173 132,176 L52,176 Q38,173 42,160 Z"
                        fill="url(#flaskPink)"
                    />
                    <rect x="72" y="16" width="40" height="8" rx="4" fill="#E0F2FE" />
                </g>
                {/* Tabung Reaksi Biru */}
                <g transform="rotate(16 165 130)">
                    <rect
                        x="148"
                        y="56"
                        width="28"
                        height="128"
                        rx="14"
                        fill="rgba(255,255,255,0.2)"
                        stroke="rgba(255,255,255,0.6)"
                        strokeWidth="2.5"
                    />
                    <rect x="151" y="96" width="22" height="85" rx="11" fill="url(#tubeCyan)" />
                </g>
                {/* Tabung Reaksi Hijau */}
                <g transform="rotate(34 202 145)">
                    <rect
                        x="188"
                        y="75"
                        width="26"
                        height="118"
                        rx="13"
                        fill="rgba(255,255,255,0.2)"
                        stroke="rgba(255,255,255,0.6)"
                        strokeWidth="2.5"
                    />
                    <rect x="191" y="112" width="20" height="78" rx="10" fill="url(#tubeGreen)" />
                </g>
            </svg>
        );
    }

    if (type === 'exploration') {
        return (
            /* SLOT ASET: /images/origin/card-exploration.png */
            <svg
                viewBox="0 0 260 220"
                className="w-full h-full drop-shadow-[0_18px_28px_rgba(12,10,52,0.55)]"
                role="img"
                aria-label={`Ilustrasi ${title}`}
            >
                <defs>
                    <linearGradient id="subBody" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#FDE047" />
                        <stop offset="55%" stopColor="#FB923C" />
                        <stop offset="100%" stopColor="#F43F5E" />
                    </linearGradient>
                    <linearGradient id="domeGlass" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#ECFEFF" />
                        <stop offset="60%" stopColor="#38BDF8" />
                        <stop offset="100%" stopColor="#1D4ED8" />
                    </linearGradient>
                </defs>
                {/* Kapal Selam Kuning-Oranye */}
                <g transform="rotate(14 130 95)">
                    <rect x="92" y="26" width="44" height="24" rx="8" fill="#F97316" />
                    <ellipse cx="128" cy="84" rx="78" ry="44" fill="url(#subBody)" />
                    {/* Kubah Kaca Depan */}
                    <circle cx="176" cy="86" r="27" fill="url(#domeGlass)" stroke="#FDE047" strokeWidth="4" />
                    {/* Jendela Samping */}
                    <circle cx="122" cy="82" r="11" fill="#38BDF8" stroke="#FEF08A" strokeWidth="3" />
                    <circle cx="90" cy="82" r="9" fill="#38BDF8" stroke="#FEF08A" strokeWidth="3" />
                    {/* Baling-baling */}
                    <rect x="42" y="64" width="10" height="40" rx="5" fill="#E11D48" />
                </g>
                {/* Sekawanan Ikan Biru di Bawah Kapal Selam */}
                {[
                    { x: 55, y: 145 },
                    { x: 92, y: 135 },
                    { x: 132, y: 148 },
                    { x: 75, y: 168 },
                    { x: 115, y: 166 },
                    { x: 158, y: 162 },
                    { x: 98, y: 188 },
                    { x: 142, y: 185 },
                ].map((fish, i) => (
                    <g key={i} transform={`translate(${fish.x}, ${fish.y}) rotate(-18)`}>
                        <polygon points="0,6 -8,0 -6,6 -8,12" fill="#1E3A8A" />
                        <ellipse cx="12" cy="6" rx="13" ry="5.5" fill="#38BDF8" />
                        <circle cx="20" cy="5" r="1.4" fill="#FFFFFF" />
                    </g>
                ))}
            </svg>
        );
    }

    return (
        /* SLOT ASET: /images/origin/card-organisms.png */
        <svg
            viewBox="0 0 260 220"
            className="w-full h-full drop-shadow-[0_18px_28px_rgba(12,10,52,0.55)]"
            role="img"
            aria-label={`Ilustrasi ${title}`}
        >
            <defs>
                <linearGradient id="capsuleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FDE047" />
                    <stop offset="50%" stopColor="#FB7185" />
                    <stop offset="100%" stopColor="#9333EA" />
                </linearGradient>
                <radialGradient id="blueOrganism" cx="35%" cy="35%" r="65%">
                    <stop offset="0%" stopColor="#BAE6FD" />
                    <stop offset="60%" stopColor="#2563EB" />
                    <stop offset="100%" stopColor="#1E1B4B" />
                </radialGradient>
            </defs>
            {/* Sel Hijau Kiri Atas */}
            <g transform="translate(56, 62) rotate(-25)">
                <rect x="-24" y="-34" width="48" height="68" rx="24" fill="#34D399" opacity="0.85" />
                <circle cx="-4" cy="-8" r="8" fill="#A7F3D0" />
                <circle cx="7" cy="12" r="6" fill="#059669" />
            </g>
            {/* Kapsul Utama Oranye-Pink */}
            <g transform="translate(126, 112) rotate(-28)">
                <rect x="-42" y="-76" width="84" height="152" rx="42" fill="url(#capsuleGrad)" />
                <path d="M-38,-32 Q0,-22 38,-32" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="4" />
                <path d="M-41,0 Q0,10 41,0" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="4" />
                <path d="M-38,32 Q0,42 38,32" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="4" />
            </g>
            {/* Organisme Biru Bulat Kanan */}
            <g transform="translate(192, 138)">
                <circle cx="0" cy="0" r="34" fill="url(#blueOrganism)" />
                <circle cx="-10" cy="-8" r="10" fill="#7DD3FC" opacity="0.8" />
                <circle cx="12" cy="10" r="8" fill="#38BDF8" opacity="0.75" />
            </g>
        </svg>
    );
}

export default function FeatureCard({
    card,
    position, // -1 (kiri), 0 (tengah aktif), 1 (kanan)
    onSelect,
    onLearnMore,
}) {
    const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
    const isCenter = position === 0;

    const handleMouseMove = (e) => {
        if (!isCenter) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        setTilt({
            rotateX: -y * 10,
            rotateY: x * 12,
        });
    };

    const handleMouseLeave = () => {
        setTilt({ rotateX: 0, rotateY: 0 });
    };

    // Konfigurasi layout posisi 3 kartu sekaligus (desktop & tablet)
    const variants = {
        center: {
            x: '0%',
            scale: 1,
            opacity: 1,
            zIndex: 30,
        },
        left: {
            x: '-106%',
            scale: 0.87,
            opacity: 0.68,
            zIndex: 15,
        },
        right: {
            x: '106%',
            scale: 0.87,
            opacity: 0.68,
            zIndex: 15,
        },
    };

    const currentVariant = position === 0 ? 'center' : position < 0 ? 'left' : 'right';

    return (
        <motion.article
            initial={false}
            animate={variants[currentVariant]}
            transition={{
                type: 'spring',
                stiffness: 240,
                damping: 26,
                mass: 0.9,
            }}
            onClick={() => !isCenter && onSelect()}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                transformPerspective: 1100,
            }}
            className={`absolute top-0 w-[290px] sm:w-[340px] md:w-[365px] h-[495px] sm:h-[535px] rounded-[26px] p-7 sm:p-8 flex flex-col justify-between select-none transition-shadow duration-300 ${
                isCenter
                    ? 'bg-gradient-to-b from-[#332B99]/92 via-[#282182]/95 to-[#1D1766]/96 border border-white/20 shadow-phone-active cursor-default'
                    : 'bg-gradient-to-b from-[#2C2488]/75 to-[#1A155E]/80 border border-white/10 shadow-phone-side cursor-pointer hover:opacity-85'
            }`}
        >
            {/* Wrapper Tilt 3D saat hover kartu tengah */}
            <motion.div
                animate={{
                    rotateX: isCenter ? tilt.rotateX : 0,
                    rotateY: isCenter ? tilt.rotateY : 0,
                    y: isCenter && (tilt.rotateX !== 0 || tilt.rotateY !== 0) ? -6 : 0,
                }}
                transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                className="relative w-full h-full flex flex-col justify-between"
            >
                {/* Gelembung naik di dalam kartu */}
                <Bubbles count={6} className="inset-0 rounded-[22px]" />

                {/* Header Kartu: Nomor 01 / 02 / 03 di kanan atas */}
                <div className="flex justify-end">
                    <span className="font-display font-bold text-xs sm:text-sm tracking-widest text-white/85">
                        {card.id}
                    </span>
                </div>

                {/* Ilustrasi Melayang Keluar Sedikit dari Frame Atas */}
                <div className="relative -mt-8 -mx-4 h-48 sm:h-56 flex items-center justify-center animate-float-slow pointer-events-none">
                    <CardIllustration type={card.illustrationType} title={card.title} />
                </div>

                {/* Konten Teks & Tombol */}
                <div className="relative z-10 mt-2">
                    <h3 className="font-display font-bold text-xl sm:text-2xl tracking-wide text-white">
                        {card.title}
                    </h3>
                    <div className="w-8 h-[2px] bg-white/45 rounded-full mt-2.5 mb-3.5" />

                    <p className="text-xs sm:text-[13px] leading-relaxed text-indigo-100/85 line-clamp-4">
                        {card.description}
                    </p>

                    <div className="mt-5">
                        <Button
                            variant="outlinePink"
                            size="sm"
                            icon="▸"
                            onClick={(e) => {
                                e.stopPropagation();
                                onLearnMore(card);
                            }}
                        >
                            {card.ctaText}
                        </Button>
                    </div>
                </div>
            </motion.div>
        </motion.article>
    );
}