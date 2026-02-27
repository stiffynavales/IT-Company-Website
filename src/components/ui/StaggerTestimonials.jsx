import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../../lib/utils';

const SQRT_5000 = Math.sqrt(5000);

const testimonials = [
    { tempId: 0, testimonial: "My favorite solution in the market. We work 5x faster with COMPANY.", by: "Alex, CEO at TechCorp", imgSrc: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=150&auto=format&fit=crop" },
    { tempId: 1, testimonial: "I'm confident my data is safe with COMPANY. I can't say that about other providers.", by: "Dan, CTO at SecureNet", imgSrc: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=150&auto=format&fit=crop" },
    { tempId: 2, testimonial: "I know it's cliche, but we were lost before we found COMPANY. Can't thank you guys enough!", by: "Stephanie, COO at InnovateCo", imgSrc: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=150&auto=format&fit=crop" },
    { tempId: 3, testimonial: "COMPANY's products make planning for the future seamless. Can't recommend them enough!", by: "Marie, CFO at FuturePlanning", imgSrc: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?q=80&w=150&auto=format&fit=crop" },
    { tempId: 4, testimonial: "If I could give 11 stars, I'd give 12.", by: "Andre, Head of Design at CreativeSolutions", imgSrc: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop" },
    { tempId: 5, testimonial: "SO SO SO HAPPY WE FOUND YOU GUYS!!!! I'd bet you've saved me 100 hours so far.", by: "Jeremy, Product Manager at TimeWise", imgSrc: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop" },
    { tempId: 6, testimonial: "Took some convincing, but now that we're on COMPANY, we're never going back.", by: "Pam, Marketing Director at BrandBuilders", imgSrc: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop" },
    { tempId: 7, testimonial: "I would be lost without COMPANY's in-depth analytics. The ROI is EASILY 100X for us.", by: "Daniel, Data Scientist at AnalyticsPro", imgSrc: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150&auto=format&fit=crop" },
    { tempId: 8, testimonial: "It's just the best. Period.", by: "Fernando, UX Designer at UserFirst", imgSrc: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=150&auto=format&fit=crop" },
    { tempId: 9, testimonial: "I switched 5 years ago and never looked back.", by: "Andy, DevOps Engineer at CloudMasters", imgSrc: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=150&auto=format&fit=crop" }
];

const TestimonialCard = ({ position, testimonial, handleMove, cardSize }) => {
    const isCenter = position === 0;

    return (
        <div
            onClick={() => handleMove(position)}
            className={cn(
                "absolute left-1/2 top-1/2 cursor-pointer border-2 p-8 transition-all duration-500 ease-in-out font-mono",
                isCenter
                    ? "z-10 bg-ghost text-black border-primary"
                    : "z-0 bg-surface text-ghost border-white/20 hover:border-ghost/50"
            )}
            style={{
                width: cardSize,
                height: cardSize,
                clipPath: `polygon(50px 0%, calc(100% - 50px) 0%, 100% 50px, 100% 100%, calc(100% - 50px) 100%, 50px 100%, 0 100%, 0 0)`,
                transform: `
          translate(-50%, -50%) 
          translateX(${(cardSize / 1.5) * position}px)
          translateY(${isCenter ? -65 : position % 2 ? 15 : -15}px)
          rotate(${isCenter ? 0 : position % 2 ? 2.5 : -2.5}deg)
        `,
                boxShadow: isCenter ? "0px 8px 0px 4px var(--color-primary)" : "0px 0px 0px 0px transparent"
            }}
        >
            <span
                className="absolute block origin-top-right rotate-45 bg-white/20"
                style={{ right: -2, top: 48, width: SQRT_5000, height: 2 }}
            />
            <img
                src={testimonial.imgSrc}
                alt={`${testimonial.by.split(',')[0]}`}
                className={cn(
                    "mb-4 h-14 w-12 object-cover object-top grayscale",
                    isCenter ? "filter-none border border-black shadow-[3px_3px_0px_#000]" : "opacity-70 shadow-[3px_3px_0px_#fff]"
                )}
            />
            <h3 className={cn("text-base sm:text-lg font-medium tracking-tight leading-snug", isCenter ? "text-black" : "text-ghost")}>
                "{testimonial.testimonial}"
            </h3>
            <p className={cn("absolute bottom-8 left-8 right-8 mt-2 text-xs opacity-70", isCenter ? "text-black" : "text-ghost/60")}>
                - {testimonial.by}
            </p>
        </div>
    );
};

export const StaggerTestimonials = () => {
    const [cardSize, setCardSize] = useState(365);
    const [testimonialsList, setTestimonialsList] = useState(testimonials);

    const handleMove = (steps) => {
        const newList = [...testimonialsList];
        if (steps > 0) {
            for (let i = steps; i > 0; i--) {
                const item = newList.shift();
                if (!item) return;
                newList.push({ ...item, tempId: Math.random() });
            }
        } else {
            for (let i = steps; i < 0; i++) {
                const item = newList.pop();
                if (!item) return;
                newList.unshift({ ...item, tempId: Math.random() });
            }
        }
        setTestimonialsList(newList);
    };

    useEffect(() => {
        const updateSize = () => {
            const { matches } = window.matchMedia("(min-width: 640px)");
            setCardSize(matches ? 365 : 290);
        };

        updateSize();
        window.addEventListener("resize", updateSize);
        return () => window.removeEventListener("resize", updateSize);
    }, []);

    return (
        <div className="relative w-full overflow-hidden bg-black pt-40 pb-20" style={{ height: 800 }}>
            <div className="absolute top-14 left-0 w-full text-center z-20">
                <h3 className="font-display text-2xl md:text-5xl text-white tracking-widest pixel-shadow uppercase">
                    [ Testimonials ]
                </h3>
            </div>

            {testimonialsList.map((testimonial, index) => {
                const position = testimonialsList.length % 2
                    ? index - (testimonialsList.length + 1) / 2
                    : index - testimonialsList.length / 2;
                return (
                    <TestimonialCard
                        key={testimonial.tempId}
                        testimonial={testimonial}
                        handleMove={handleMove}
                        position={position}
                        cardSize={cardSize}
                    />
                );
            })}

            <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-4">
                <button
                    onClick={() => handleMove(-1)}
                    className="flex h-12 w-12 items-center justify-center text-xl transition-all bg-black border-2 border-white/20 text-white hover:bg-ghost hover:text-black hover:border-ghost wireframe-btn"
                    aria-label="Previous testimonial"
                >
                    <ChevronLeft />
                </button>
                <button
                    onClick={() => handleMove(1)}
                    className="flex h-12 w-12 items-center justify-center text-xl transition-all bg-black border-2 border-white/20 text-white hover:bg-ghost hover:text-black hover:border-ghost wireframe-btn"
                    aria-label="Next testimonial"
                >
                    <ChevronRight />
                </button>
            </div>
        </div>
    );
};
