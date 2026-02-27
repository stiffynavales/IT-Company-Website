import React from 'react';
import { Linkedin, Mail, ArrowUpRight } from 'lucide-react';

export const Footer = () => {
    return (
        <footer className="relative w-full border-t border-white/20 bg-black pt-16 pb-8 px-4 md:px-10 z-10">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">

                {/* Brand / Name Section */}
                <div className="flex flex-col gap-4">
                    <h2 className="font-display text-2xl md:text-3xl text-white pixel-shadow">
                        STEINVENS
                    </h2>
                    <p className="font-mono text-sm text-ghost/60 max-w-sm">
                        Building raw, unapologetic digital experiences. Steinvens Web Lab is the premier destination for Web3 brutalism.
                    </p>
                </div>

                {/* Socials / Links Section */}
                <div className="flex flex-col gap-6">
                    <h3 className="font-mono text-xs uppercase tracking-widest text-ghost/40">
                        [ Connect Parameters ]
                    </h3>
                    <div className="flex flex-col gap-4">
                        <a
                            href="https://www.linkedin.com/in/stiffy-navales-b10555179/"
                            target="_blank"
                            rel="noreferrer"
                            className="group flex items-center gap-3 font-mono text-sm text-ghost hover:text-primary transition-colors cursor-crosshair"
                        >
                            <Linkedin className="w-5 h-5 text-ghost/50 group-hover:text-primary transition-colors" />
                            <span>LinkedIn Profile</span>
                            <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </a>

                        <a
                            href="mailto:stiffy.navales1994@gmail.com"
                            className="group flex items-center gap-3 font-mono text-sm text-ghost hover:text-primary transition-colors cursor-crosshair"
                        >
                            <Mail className="w-5 h-5 text-ghost/50 group-hover:text-primary transition-colors" />
                            <span>stiffy.navales1994@gmail.com</span>
                            <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </a>
                    </div>
                </div>

            </div>

            {/* Bottom Bar: Copyright and Design By */}
            <div className="max-w-6xl mx-auto mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 font-mono text-xs text-ghost/40">
                <p>© {new Date().getFullYear()} Steinvens Web Lab. All rights reserved.</p>

                <p className="uppercase tracking-widest">
                    Designed & Developed by <span className="text-white hover:text-primary transition-colors cursor-pointer">Stiffy Navales</span>
                </p>
            </div>

            {/* Subtle Diagnostic Overlay purely for aesthetic */}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 font-mono text-[0.5rem] text-ghost/10 uppercase tracking-[0.5em] pointer-events-none">
                [ INIT_TERMINAL_SHUTDOWN ]
            </div>
        </footer>
    );
};
