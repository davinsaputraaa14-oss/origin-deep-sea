import React, { useState } from 'react';
import Button from './Button';
import ParallaxLayer from './ParallaxLayer';
import FishSchool from './FishSchool';
import Bubbles from './Bubbles';

export default function OceanicPharmacy({ data }) {
    const [showPapers, setShowPapers] = useState(false);

    return (
        <section
            id="pharmacy"
            className="relative pt-24 sm:pt-32 overflow-hidden"
        >
            {/* Sekawanan ikan melintas di atas judul */}
            <FishSchool
                direction="right"
                speed={0.25}
                className="top-8 right-[10%] sm:right-[16%]"
                count={12}
            />

            {/* Konten Teks Tengah */}
            <div className="relative z-20 max-w-3xl mx-auto px-6 text-center">
                <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-wide text-white">
                    {data.title}
                </h2>
                <div className="w-12 h-[3px] bg-[#F0508C] rounded-full mx-auto mt-4 mb-7 shadow-[0_0_12px_#F0508C]" />

                <p className="text-xs sm:text-sm md:text-[15px] leading-[1.85] text-indigo-100/90">
                    {data.description}
                </p>

                <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                    <Button
                        variant="primary"
                        size="md"
                        icon="▸"
                        onClick={() => setShowPapers(true)}
                    >
                        {data.primaryCta}
                    </Button>
                    <Button
                        variant="outline"
                        size="md"
                        onClick={() => setShowPapers(true)}
                    >
                        {data.secondaryCta}
                    </Button>
                </div>
            </div>

            {/* Ilustrasi Dasar Laut Berlapis Parallax */}
            <div className="relative w-full mt-12 sm:mt-16 min-h-[340px] sm:min-h-[450px] flex items-end">
                {/* Gelembung naik terus dari kubah kaca (Bio-Dome) */}
                <Bubbles
                    count={16}
                    originBottom={true}
                    className="left-[55%] sm:left-[60%] bottom-16 w-48 h-80 z-20"
                />

                {/* Layer Belakang: Siluet Reruntuhan & Terumbu Ungu (SLOT ASET: /images/origin/seabed-bg.png) */}
                <ParallaxLayer speed={0.12} className="absolute inset-x-0 bottom-0 w-full pointer-events-none" zIndex={5}>
                    <svg
                        viewBox="0 0 1440 360"
                        preserveAspectRatio="none"
                        className="w-full h-64 sm:h-80 block opacity-75"
                        aria-hidden="true"
                    >
                        <path
                            d="M0,250 Q260,180 540,245 T1080,220 T1440,250 L1440,360 L0,360 Z"
                            fill="#231D78"
                        />
                        {/* Kuil Reruntuhan Kanan */}
                        <g transform="translate(1150, 120)" opacity="0.65">
                            <polygon points="0,40 120,0 240,40" fill="#4338CA" />
                            <rect x="25" y="40" width="18" height="140" fill="#3730A3" />
                            <rect x="75" y="40" width="18" height="140" fill="#3730A3" />
                            <rect x="125" y="40" width="18" height="140" fill="#3730A3" />
                            <rect x="175" y="40" width="18" height="140" fill="#3730A3" />
                        </g>
                    </svg>
                </ParallaxLayer>

                {/* Layer Tengah: Pilar Kuno Miring, Penyelam/Astronot, & Bio-Dome Tanaman */}
                <ParallaxLayer speed={0.24} className="relative w-full pointer-events-none" zIndex={15}>
                    {/* SLOT ASET UTAMA DASAR LAUT: /images/origin/seabed-midground.png */}
                    <svg
                        viewBox="0 0 1440 420"
                        className="w-full h-auto block overflow-visible"
                        role="img"
                        aria-label="Dasar laut dengan reruntuhan pilar kuno, penyelam laut dalam, kubah kaca berisi tanaman, dan karang bioluminesensi"
                    >
                        <defs>
                            <linearGradient id="seabedFloor" x1="0%" y1="0%" x2="0%" y2="100%">
                                <stop offset="0%" stopColor="#2A248A" />
                                <stop offset="100%" stopColor="#120E47" />
                            </linearGradient>
                            <linearGradient id="pillarGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" stopColor="#C7D2FE" />
                                <stop offset="65%" stopColor="#818CF8" />
                                <stop offset="100%" stopColor="#4338CA" />
                            </linearGradient>
                            <radialGradient id="bioDomeGlass" cx="40%" cy="30%" r="70%">
                                <stop offset="0%" stopColor="#ECFEFF" stopOpacity="0.85" />
                                <stop offset="55%" stopColor="#38BDF8" stopOpacity="0.45" />
                                <stop offset="100%" stopColor="#1E3A8A" stopOpacity="0.7" />
                            </radialGradient>
                        </defs>

                        {/* Dasar Pasir Laut Dalam */}
                        <path
                            d="M0,310 C320,275 640,335 980,295 C1180,272 1340,295 1440,310 L1440,420 L0,420 Z"
                            fill="url(#seabedFloor)"
                        />

                        {/* Reruntuhan Pilar Yunani Miring di Kiri */}
                        <g transform="translate(135, 115) rotate(-18)">
                            <rect x="0" y="0" width="96" height="18" rx="4" fill="#E0E7FF" />
                            <rect x="12" y="18" width="72" height="190" fill="url(#pillarGrad)" />
                            <line x1="30" y1="22" x2="30" y2="202" stroke="#4F46E5" strokeWidth="3" />
                            <line x1="48" y1="22" x2="48" y2="202" stroke="#4F46E5" strokeWidth="3" />
                            <line x1="66" y1="22" x2="66" y2="202" stroke="#4F46E5" strokeWidth="3" />
                        </g>

                        {/* Penyelam / Astronot Laut Dalam */}
                        <g transform="translate(505, 215)" className="animate-float-slow">
                            {/* Ransel Oksigen */}
                            <rect x="6" y="34" width="14" height="36" rx="5" fill="#94A3B8" />
                            {/* Tubuh Baju Selam */}
                            <rect x="16" y="32" width="26" height="44" rx="10" fill="#F8FAFC" />
                            {/* Kaki */}
                            <rect x="17" y="72" width="10" height="32" rx="4" fill="#E2E8F0" />
                            <rect x="31" y="72" width="10" height="32" rx="4" fill="#CBD5E1" />
                            {/* Helm Bulat & Visor */}
                            <circle cx="30" cy="18" r="17" fill="#FFFFFF" />
                            <ellipse cx="34" cy="18" rx="11" ry="9" fill="#0EA5E9" />
                            {/* Senter Sorot ke Kubah */}
                            <polygon points="48,48 165,15 165,85" fill="rgba(125, 211, 252, 0.16)" />
                        </g>

                        {/* Kubah Kaca (Bio-Dome) Berisi Tanaman Bioluminesensi */}
                        <g transform="translate(825, 165)">
                            {/* Tanaman Hijau & Pink di Dalam Kubah */}
                            <ellipse cx="115" cy="135" rx="95" ry="22" fill="#065F46" />
                            <path d="M75,135 Q65,75 88,65 Q102,95 96,135 Z" fill="#10B981" />
                            <path d="M110,135 Q115,55 135,62 Q142,95 128,135 Z" fill="#34D399" />
                            <circle cx="148" cy="105" r="16" fill="#F472B6" />
                            {/* Kubah Kaca Transparan */}
                            <path
                                d="M12,142 A104,104 0 0,1 218,142 Z"
                                fill="url(#bioDomeGlass)"
                                stroke="rgba(224, 242, 254, 0.75)"
                                strokeWidth="3"
                            />
                            {/* Base Logam Kubah */}
                            <rect x="4" y="138" width="222" height="22" rx="10" fill="#4338CA" />
                        </g>
                    </svg>
                </ParallaxLayer>

                {/* Layer Depan: Karang Warna-Warni Foreground (SLOT ASET: /images/origin/seabed-fg-corals.png) */}
                <ParallaxLayer speed={0.42} className="absolute inset-x-0 bottom-0 w-full pointer-events-none" zIndex={25}>
                    <svg
                        viewBox="0 0 1440 220"
                        className="w-full h-36 sm:h-48 block"
                        aria-hidden="true"
                    >
                        {/* Karang Kiri */}
                        <g transform="translate(40, 65)">
                            <ellipse cx="75" cy="135" rx="85" ry="30" fill="#1E1B4B" />
                            <path d="M35,130 C20,85 45,55 60,85 C70,45 100,55 92,95 C115,75 130,105 105,130 Z" fill="#38BDF8" />
                            <circle cx="135" cy="115" r="24" fill="#F0508C" />
                        </g>
                        {/* Karang Kanan */}
                        <g transform="translate(1130, 50)">
                            <path d="M30,145 C10,90 45,45 68,85 C82,30 125,40 112,95 C140,65 170,105 138,145 Z" fill="#FB7185" />
                            <ellipse cx="165" cy="135" rx="65" ry="35" fill="#F59E0B" />
                            <circle cx="45" cy="138" r="28" fill="#A855F7" />
                        </g>
                    </svg>
                </ParallaxLayer>
            </div>

            {/* Modal Publikasi Riset */}
            {showPapers && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="papers-modal-title"
                    onClick={() => setShowPapers(false)}
                    className="fixed inset-0 z-50 bg-[#0D0A36]/80 backdrop-blur-md flex items-center justify-center p-6"
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="max-w-lg w-full rounded-3xl bg-gradient-to-b from-[#2F2791] to-[#1A155E] border border-white/20 p-8 shadow-2xl"
                    >
                        <div className="flex items-center justify-between">
                            <span className="font-display text-xs tracking-widest text-[#F0508C]">
                                BIO-MEDICAL ARCHIVE
                            </span>
                            <button
                                type="button"
                                onClick={() => setShowPapers(false)}
                                aria-label="Close publications modal"
                                className="text-white/70 hover:text-white text-lg"
                            >
                                ✕
                            </button>
                        </div>
                        <h3 id="papers-modal-title" className="mt-2 font-display font-bold text-2xl text-white">
                            Oceanic Pharmacy Publications
                        </h3>
                        <ul className="mt-5 space-y-3 text-xs sm:text-sm text-indigo-100/90">
                            <li className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                                <strong className="text-white block">Abyssal GFP Variants & Live-Cell Markers</strong>
                                <span className="text-indigo-200/70">Journal of Marine Biotechnology • Vol. 18</span>
                            </li>
                            <li className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                                <strong className="text-white block">Deep-Sea Cnidaria Bioluminescent Proteins</strong>
                                <span className="text-indigo-200/70">ORIGIN Research Consortium • Whitepaper</span>
                            </li>
                        </ul>
                        <div className="mt-6 flex justify-end">
                            <Button size="sm" onClick={() => setShowPapers(false)}>
                                Close
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}