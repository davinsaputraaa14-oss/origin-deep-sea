import React from 'react';

export default function Button({
    children,
    variant = 'primary',
    size = 'md',
    onClick,
    className = '',
    type = 'button',
    ariaLabel,
    icon,
}) {
    const baseStyles =
        'inline-flex items-center justify-center gap-2 font-sans font-semibold tracking-wider rounded transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80 active:scale-95 select-none';

    const variants = {
        primary:
            'bg-[#F0508C] hover:bg-[#FF639D] text-white shadow-pink-glow hover:shadow-[0_14px_32px_-4px_rgba(240,80,140,0.85)] hover:-translate-y-0.5',
        outline:
            'bg-transparent border border-white/55 hover:border-[#F0508C] hover:bg-[#F0508C]/15 text-white hover:-translate-y-0.5',
        outlinePink:
            'bg-[#1D1B63]/40 border border-[#F0508C]/75 hover:bg-[#F0508C] text-white shadow-sm hover:shadow-pink-glow',
    };

    const sizes = {
        sm: 'px-4 py-2 text-xs',
        md: 'px-7 py-3 text-xs sm:text-sm',
        lg: 'px-9 py-3.5 text-sm',
    };

    return (
        <button
            type={type}
            onClick={onClick}
            aria-label={ariaLabel}
            className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
        >
            <span>{children}</span>
            {icon && <span className="text-[10px] leading-none">{icon}</span>}
        </button>
    );
}