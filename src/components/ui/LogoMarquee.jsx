import React from 'react';
import { motion } from 'framer-motion';

const LOGOS = [
    {
        name: 'SM',
        icon: (
            <svg viewBox="0 0 100 100" className="w-8 h-8 md:w-10 md:h-10 fill-current">
                <path d="M10,20 L40,20 L40,80 L10,80 Z M60,20 L90,20 L90,80 L60,80 Z M40,20 L60,50 L40,80 Z" />
            </svg>
        )
    },
    {
        name: 'SMC',
        icon: (
            <svg viewBox="0 0 100 100" className="w-8 h-8 md:w-10 md:h-10 fill-current">
                <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="8" fill="none" />
                <path d="M30,50 L70,50 M50,30 L50,70" stroke="currentColor" strokeWidth="8" />
            </svg>
        )
    },
    {
        name: 'Ayala',
        icon: (
            <svg viewBox="0 0 100 100" className="w-8 h-8 md:w-10 md:h-10 fill-current">
                <path d="M50,10 L90,90 L10,90 Z" fill="none" stroke="currentColor" strokeWidth="8" />
                <path d="M50,40 L70,80 L30,80 Z" />
            </svg>
        )
    },
    {
        name: 'BDO',
        icon: (
            <svg viewBox="0 0 100 100" className="w-8 h-8 md:w-10 md:h-10 fill-current">
                <rect x="10" y="20" width="80" height="60" rx="10" fill="none" stroke="currentColor" strokeWidth="8" />
                <path d="M30,50 L70,50" stroke="currentColor" strokeWidth="12" />
            </svg>
        )
    },
    {
        name: 'Jollibee',
        icon: (
            <svg viewBox="0 0 100 100" className="w-8 h-8 md:w-10 md:h-10 fill-current">
                <path d="M50,90 C80,90 90,60 90,40 C90,20 70,10 50,10 C30,10 10,20 10,40 C10,60 20,90 50,90 Z" fill="none" stroke="currentColor" strokeWidth="8" />
                <circle cx="35" cy="45" r="8" />
                <circle cx="65" cy="45" r="8" />
                <path d="M30,65 Q50,80 70,65" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
            </svg>
        )
    },
    {
        name: 'Globe',
        icon: (
            <svg viewBox="0 0 100 100" className="w-8 h-8 md:w-10 md:h-10 fill-current">
                <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="8" />
                <path d="M10,50 C30,80 70,80 90,50 C70,20 30,20 10,50 Z" fill="none" stroke="currentColor" strokeWidth="4" />
                <path d="M50,10 C80,30 80,70 50,90 C20,70 20,30 50,10 Z" fill="none" stroke="currentColor" strokeWidth="4" />
            </svg>
        )
    },
];

export const LogoMarquee = () => {
    return (
        <section className="relative w-full overflow-hidden bg-black py-16 md:py-24 border-t border-b border-white/10 z-10 hidden sm:block">
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none bg-gradient-to-r from-black via-transparent to-black z-20" />

            <div className="flex w-full">
                <motion.div
                    className="flex whitespace-nowrap min-w-full"
                    animate={{ x: ["0%", "-50%"] }}
                    transition={{
                        repeat: Infinity,
                        ease: "linear",
                        duration: 20,
                    }}
                >
                    {LOGOS.concat(LOGOS).map((logo, index) => (
                        <div
                            key={index}
                            className="flex items-center gap-4 mx-12 md:mx-20 opacity-60 hover:opacity-100 transition-all duration-300 cursor-crosshair group"
                        >
                            <div className="group-hover:text-primary transition-colors duration-300 drop-shadow-[0_0_15px_rgba(230,74,25,0)] group-hover:drop-shadow-[0_0_15px_rgba(230,74,25,0.8)]">
                                {logo.icon}
                            </div>
                            <span className="font-display text-sm md:text-md uppercase tracking-widest text-ghost group-hover:text-primary transition-colors duration-300">
                                {logo.name}
                            </span>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};
