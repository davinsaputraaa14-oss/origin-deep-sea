import React from 'react';

export default function Navbar({ navigation, onNavigate }) {
    return (
        <header className="fixed top-0 inset-x-0 z-50 py-3.5 bg-[#191656]/75 backdrop-blur-md border-b border-white/10 shadow-[0_8px_30px_rgba(10,8,45,0.45)]">
            <nav
                aria-label="Primary Navigation"
                className="max-w-7xl mx-auto px-5 sm:px-10 flex items-center justify-between"
            >
                {/* Kiri */}
                <div className="flex items-center gap-5 sm:gap-10">
                    {navigation.left.map((item) => (
                        <a
                            key={item.label}
                            href={item.target}
                            onClick={(e) => {
                                e.preventDefault();
                                onNavigate(item.target);
                            }}
                            className="group relative text-xs sm:text-sm font-medium tracking-wide text-white/95 hover:text-white drop-shadow-[0_2px_6px_rgba(15,12,55,0.55)] transition-colors"
                        >
                            <span>{item.label}</span>
                            <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-[#F0508C] transition-all duration-300 group-hover:w-full" />
                        </a>
                    ))}
                </div>

                {/* Tengah: Logo ORIGIN bulat pink-merah */}
                <a
                    href="#hero"
                    onClick={(e) => {
                        e.preventDefault();
                        onNavigate('#hero');
                    }}
                    aria-label="ORIGIN Home"
                    className="group relative flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full transition-transform duration-300 hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F0508C]"
                >
                    <svg
                        viewBox="0 0 48 48"
                        className="w-full h-full drop-shadow-[0_4px_14px_rgba(240,80,140,0.65)]"
                        role="img"
                        aria-label="ORIGIN Bio-Medical Emblem"
                    >
                        <defs>
                            <linearGradient id="originLogoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="#FF75A0" />
                                <stop offset="55%" stopColor="#F0508C" />
                                <stop offset="100%" stopColor="#BE185D" />
                            </linearGradient>
                            <linearGradient id="originFacet" x1="0%" y1="100%" x2="100%" y2="0%">
                                <stop offset="0%" stopColor="#9D174D" />
                                <stop offset="100%" stopColor="#FBCFE8" />
                            </linearGradient>
                        </defs>
                        <circle cx="24" cy="24" r="22" fill="url(#originLogoGrad)" />
                        <polygon points="24,4 42,16 24,25 6,16" fill="url(#originFacet)" opacity="0.55" />
                        <polygon points="24,25 42,16 36,38 24,44" fill="#831843" opacity="0.45" />
                        <circle cx="24" cy="24" r="21" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
                    </svg>
                </a>

                {/* Kanan */}
                <div className="flex items-center gap-5 sm:gap-10">
                    {navigation.right.map((item) => (
                        <a
                            key={item.label}
                            href={item.target}
                            onClick={(e) => {
                                e.preventDefault();
                                onNavigate(item.target);
                            }}
                            className="group relative text-xs sm:text-sm font-medium tracking-wide text-white/95 hover:text-white drop-shadow-[0_2px_6px_rgba(15,12,55,0.55)] transition-colors"
                        >
                            <span>{item.label}</span>
                            <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-[#F0508C] transition-all duration-300 group-hover:w-full" />
                        </a>
                    ))}
                </div>
            </nav>
        </header>
    );
}