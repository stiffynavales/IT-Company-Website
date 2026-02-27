import React, { useState } from 'react';

export const ContactForm = () => {
    const [status, setStatus] = useState('idle'); // idle, sending, sent

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus('sending');
        // Simulate network request
        setTimeout(() => {
            setStatus('sent');
            setTimeout(() => setStatus('idle'), 3000);
        }, 1500);
    };

    return (
        <section id="contact" className="relative w-full py-24 px-4 md:px-10 bg-black z-10">

            <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-16">

                {/* Contact Info */}
                <div className="flex-1">
                    <h2 className="font-display text-2xl md:text-4xl text-white mb-6 pixel-shadow uppercase">
                        Initiate <br />
                        <span className="text-primary">Sequence</span>
                    </h2>
                    <p className="font-mono text-ghost/60 mb-12 text-sm leading-relaxed max-w-sm">
                        Ready to override the system? Secure a connection line and transmit your project parameters.
                    </p>

                    <div className="font-mono text-sm space-y-4">
                        <div className="flex flex-col">
                            <span className="text-ghost/40 uppercase text-xs mb-1">Terminal</span>
                            <a href="mailto:hello@steinvens.com" className="text-white hover:text-primary transition-colors underline decoration-white/20 underline-offset-4">
                                hello@steinvens.com
                            </a>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-ghost/40 uppercase text-xs mb-1">Coordinates</span>
                            <span className="text-white">Remote / Decentralized</span>
                        </div>
                    </div>
                </div>

                {/* The Form */}
                <div className="flex-[1.5]">
                    <form onSubmit={handleSubmit} className="flex flex-col gap-6">

                        <div className="flex flex-col md:flex-row gap-6">
                            <div className="flex flex-col flex-1 gap-2">
                                <label htmlFor="name" className="font-mono text-xs uppercase tracking-widest text-ghost/50">
                                    [ ID_DESIGNATION ]
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    required
                                    className="bg-transparent border border-white/20 p-4 font-mono text-white focus:outline-none focus:border-primary transition-colors placeholder:text-white/10"
                                    placeholder="Enter Name"
                                />
                            </div>
                            <div className="flex flex-col flex-1 gap-2">
                                <label htmlFor="email" className="font-mono text-xs uppercase tracking-widest text-ghost/50">
                                    [ COMMS_LINK ]
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    required
                                    className="bg-transparent border border-white/20 p-4 font-mono text-white focus:outline-none focus:border-primary transition-colors placeholder:text-white/10"
                                    placeholder="Enter Email"
                                />
                            </div>
                        </div>

                        <div className="flex flex-col gap-2">
                            <label htmlFor="message" className="font-mono text-xs uppercase tracking-widest text-ghost/50">
                                [ TRANSMIT_PAYLOAD ]
                            </label>
                            <textarea
                                id="message"
                                required
                                rows={5}
                                className="bg-transparent border border-white/20 p-4 font-mono text-white focus:outline-none focus:border-primary transition-colors placeholder:text-white/10 resize-none"
                                placeholder="Describe project parameters..."
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={status !== 'idle'}
                            className="mt-4 relative group overflow-hidden bg-primary text-white font-mono uppercase tracking-widest text-sm py-5 px-8 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <span className="relative z-10 mix-blend-difference font-bold">
                                {status === 'idle' && 'Execute Command'}
                                {status === 'sending' && 'Transmitting...'}
                                {status === 'sent' && 'Payload Delivered'}
                            </span>

                            {/* Hover effect background */}
                            <div className="absolute inset-0 bg-white transform -translate-x-[101%] group-hover:translate-x-0 transition-transform duration-300 ease-out" />
                        </button>

                    </form>
                </div>
            </div>

        </section>
    );
};
