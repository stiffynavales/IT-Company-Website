import React from 'react';
import { motion } from 'framer-motion';
import { Code, Layout, Blocks, Terminal } from 'lucide-react';

const BENTO_ITEMS = [
    {
        title: "Brutalist Architecture",
        description: "Raw HTML/CSS structures mapped directly onto modern DOM. No unnecessary abstractions.",
        icon: <Layout className="w-6 h-6" />,
        colSpan: "col-span-1 md:col-span-2",
        rowSpan: "row-span-1 md:row-span-2",
        delay: 0.1,
        bgClass: "bg-surface",
        image: "/brutal_arch.png"
    },
    {
        title: "Web3 Integration",
        description: "Seamless dApp connectivity and smart contract interfaces.",
        icon: <Blocks className="w-6 h-6" />,
        colSpan: "col-span-1 md:col-span-1",
        rowSpan: "row-span-1 md:row-span-1",
        delay: 0.2,
        bgClass: "bg-primary/10 border-primary/30",
        image: "/web3_nodes.png"
    },
    {
        title: "Optimized Engines",
        description: "Lighthouse scores hitting 100 via React server components.",
        icon: <Terminal className="w-6 h-6" />,
        colSpan: "col-span-1 md:col-span-1",
        rowSpan: "row-span-1 md:row-span-1",
        delay: 0.3,
        bgClass: "bg-surface",
        image: "/opt_engines.png"
    },
    {
        title: "Custom 3D Implementations",
        description: "Embedded WebGL and Three.js experiences. Hardware accelerated visually impactful scenes.",
        icon: <Code className="w-6 h-6" />,
        colSpan: "col-span-1 md:col-span-2",
        rowSpan: "row-span-1",
        delay: 0.4,
        bgClass: "bg-surface",
        image: "/custom_3d.png"
    }
];

export const BentoGrid = () => {
    return (
        <section id="services" className="relative w-full py-24 px-4 md:px-10 bg-black z-10">

            <div className="max-w-6xl mx-auto">
                <div className="mb-16">
                    <h2 className="font-display text-2xl md:text-3xl text-white mb-4 pixel-shadow uppercase">
                        Core <span className="text-primary">Capabilities</span>
                    </h2>
                    <p className="font-mono text-ghost/60 max-w-xl text-sm leading-relaxed">
                        We don't just build websites; we engineer digital monoliths designed to convert, perform, and visually stun.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[200px]">
                    {BENTO_ITEMS.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.5, delay: item.delay, ease: "easeOut" }}
                            whileHover={{ y: -5, scale: 0.98 }}
                            className={`
                relative p-8 border border-white/20 group overflow-hidden flex flex-col justify-between
                ${item.colSpan} ${item.rowSpan} ${item.bgClass}
                hover:border-primary/80 transition-all duration-300
              `}
                        >
                            {/* Corner Accents */}
                            <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-white/50 group-hover:border-primary transition-colors" />
                            <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-white/50 group-hover:border-primary transition-colors" />
                            <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-white/50 group-hover:border-primary transition-colors" />
                            <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-white/50 group-hover:border-primary transition-colors" />

                            <div className="text-ghost/50 group-hover:text-primary transition-colors duration-300 z-10">
                                {item.icon}
                            </div>

                            <div className="z-10 mt-auto">
                                <h3 className="font-mono font-bold text-lg text-white mb-3 uppercase tracking-wide group-hover:text-primary transition-colors">
                                    {item.title}
                                </h3>
                                <p className="font-mono text-sm text-ghost/60 leading-relaxed group-hover:text-ghost/90 transition-colors">
                                    {item.description}
                                </p>
                            </div>

                            {/* Background image container for hover effect */}
                            <div className="absolute inset-0 z-0 overflow-hidden opacity-30 group-hover:opacity-60 transition-opacity duration-500">
                                <img src={item.image} alt={item.title} className="w-full h-full object-cover object-center transform group-hover:scale-110 transition-transform duration-700 ease-out mix-blend-luminosity hover:mix-blend-normal" />
                            </div>

                            {/* Background gradient on hover */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent z-0 pointer-events-none" />
                            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0 pointer-events-none" />

                            {/* Glitch Overlay Effect */}
                            <div className="absolute inset-0 opacity-0 group-hover:opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIiAvPgo8cmVjdCB3aWR0aD0iMSIgaGVpZ2h0PSIxIiBmaWxsPSIjMDAwIiAvPgo8L3N2Zz4=')] transition-opacity duration-200 pointer-events-none mix-blend-overlay" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
