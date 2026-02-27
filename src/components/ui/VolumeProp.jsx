import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX, Maximize, Zap, BarChart } from 'lucide-react';

export const VolumeProp = () => {
    const [level, setLevel] = useState(3);
    const maxLevel = 11;

    const handleCrank = () => {
        setLevel(prev => (prev < maxLevel ? prev + 1 : 1));
    };

    return (
        <section className="relative w-full min-h-[70vh] bg-black py-20 flex flex-col items-center justify-center border-b border-white/10 z-10 overflow-hidden">

            {/* Background Graphic */}
            <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
                <span className="font-display text-[20vw] text-white">VOL</span>
            </div>

            <div className="max-w-4xl w-full px-6 flex flex-col md:flex-row gap-12 items-center justify-between z-10">

                {/* Left Side: Text */}
                <div className="flex-1 flex flex-col gap-6 text-center md:text-left">
                    <h3 className="font-display text-2xl md:text-4xl text-ghost leading-tight pixel-shadow">
                        DOMINATE <br />
                        <span className="text-primary text-glow">THE NOISE</span>
                    </h3>
                    <p className="font-mono text-sm md:text-base text-white leading-relaxed max-w-md" style={{ color: '#ffffff' }}>
                        The internet is saturated with soft corners and pastel gradients. We build raw, brutalist web experiences that cut through the algorithm and demand attention.
                    </p>
                    <div className="font-mono text-xs text-primary/80 uppercase tracking-widest mt-4">
                        [ Warning: High Impact Output ]
                    </div>
                </div>

                {/* Right Side: Interactive Dial/Gauge */}
                <div className="flex-1 flex flex-col items-center gap-8 relative">

                    <div className="relative w-48 h-48 md:w-64 md:h-64 flex items-center justify-center">
                        {/* Outer Ring */}
                        <div className="absolute inset-0 border-2 border-white/20 rounded-full border-dashed animate-[spin_20s_linear_infinite]" />

                        {/* Level Bars */}
                        <div className="absolute inset-2 flex items-center justify-center">
                            {Array.from({ length: maxLevel }).map((_, i) => {
                                const rotation = (i / maxLevel) * 270 - 135;
                                const isActive = i < level;
                                return (
                                    <motion.div
                                        key={i}
                                        className="absolute w-2 h-full py-2 origin-center"
                                        style={{ transform: `rotate(${rotation}deg)` }}
                                        animate={{ opacity: isActive ? 1 : 0.2 }}
                                    >
                                        <div
                                            className={`w-full h-4 ${isActive ? 'bg-primary' : 'bg-white/20'}`}
                                            style={{ boxShadow: isActive ? '0 0 10px rgba(230,74,25,0.8)' : 'none' }}
                                        />
                                    </motion.div>
                                );
                            })}
                        </div>

                        {/* Center Button */}
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={handleCrank}
                            className="absolute w-24 h-24 md:w-32 md:h-32 bg-surface border border-white/30 rounded-full flex flex-col items-center justify-center gap-2 hover:border-primary hover:text-primary transition-colors cursor-pointer group shadow-[0_0_30px_rgba(0,0,0,0.8)] z-10"
                        >
                            <span className="font-display text-2xl md:text-3xl">{level}</span>
                            <span className="font-mono text-[0.65rem] uppercase tracking-widest text-ghost/50 group-hover:text-primary/70">
                                {level === maxLevel ? 'MAXIMUM' : 'CRANK'}
                            </span>
                        </motion.button>
                    </div>

                    {/* Metrics that update based on level */}
                    <div className="flex gap-8 mt-4">
                        <div className="flex flex-col items-center">
                            <Zap className={`w-5 h-5 mb-2 ${level > 5 ? 'text-primary' : 'text-white/50'}`} />
                            <span className="font-mono text-xs text-white/70" style={{ color: '#ffffff' }}>POWER</span>
                            <motion.span className="font-mono text-lg" animate={{ color: level > 5 ? '#E64A19' : '#ffffff' }}>
                                {level * 9}%
                            </motion.span>
                        </div>
                        <div className="flex flex-col items-center">
                            <BarChart className={`w-5 h-5 mb-2 ${level > 8 ? 'text-primary' : 'text-white/50'}`} />
                            <span className="font-mono text-xs text-white/70" style={{ color: '#ffffff' }}>TRAFFIC</span>
                            <motion.span className="font-mono text-lg" animate={{ color: level > 8 ? '#E64A19' : '#ffffff' }}>
                                {level * 90}K
                            </motion.span>
                        </div>
                        <div className="flex flex-col items-center">
                            {level === maxLevel ? (
                                <Maximize className="w-5 h-5 mb-2 text-primary" />
                            ) : (
                                <VolumeX className="w-5 h-5 mb-2 text-white/50" />
                            )}
                            <span className="font-mono text-xs text-white/70" style={{ color: '#ffffff' }}>NOISE</span>
                            <motion.span className="font-mono text-lg" animate={{ color: level === maxLevel ? '#E64A19' : '#ffffff' }}>
                                {level === maxLevel ? 'ON' : 'OFF'}
                            </motion.span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
