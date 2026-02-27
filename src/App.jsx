import React, { useEffect } from 'react';
import { gsap } from 'gsap';
import { SplineScene } from './components/SplineScene';
import { StaggerTestimonials } from './components/ui/StaggerTestimonials';
import { LogoMarquee } from './components/ui/LogoMarquee';
import { VolumeProp } from './components/ui/VolumeProp';
import { BentoGrid } from './components/ui/BentoGrid';
import { ContactForm } from './components/ui/ContactForm';
import { Footer } from './components/ui/Footer';

// --- COMPONENTS ---
const NavLink = ({ href, children }) => {
  const handleClick = (e) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      className="group relative flex items-center gap-2 hover:text-white transition-colors py-2 px-1 text-[0.65rem] sm:text-xs"
    >
      <span className="nav-bracket font-bold text-ghost/50 group-hover:text-white">┌</span>
      {children}
      <span className="nav-bracket font-bold text-ghost/50 group-hover:text-white">┘</span>
    </a>
  );
};

// --- SECTIONS ---

const Navbar = () => {
  return (
    <div className="fixed top-0 left-0 w-full flex justify-between items-start md:items-center z-50 p-6 md:p-10 pointer-events-none mix-blend-difference pb-4 bg-gradient-to-b from-black/80 to-transparent">

      {/* Logo */}
      <div className="pointer-events-auto">
        <h1 className="font-display text-white text-xl md:text-3xl tracking-tighter mix-blend-exclusion">
          SWL<span className="text-primary opacity-80 animate-pulse">_</span>
        </h1>
      </div>

      {/* Center Links */}
      <nav className="pointer-events-auto hidden md:flex gap-8 lg:gap-14 font-mono tracking-wide uppercase">
        <NavLink href="#about">About</NavLink>
        <NavLink href="#services">Services</NavLink>
        <NavLink href="#testimonials">Testimonials</NavLink>
        <NavLink href="#contact">Contact</NavLink>
      </nav>

      {/* CTA Button */}
      <div className="pointer-events-auto hidden sm:block">
        <button onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })} className="wireframe-btn font-mono uppercase text-xs tracking-widest px-6 py-3 text-ghost hover:text-white cursor-pointer">
          Leave a note
        </button>
      </div>

    </div>
  );
}

const Hero = () => {
  useEffect(() => {
    // Entrance animation for text
    const tl = gsap.timeline();

    tl.fromTo(".hero-title span",
      { y: 50, opacity: 0, scale: 0.9 },
      { y: 0, opacity: 1, scale: 1, duration: 0.8, stagger: 0.1, ease: "back.out(1.7)", delay: 0.2 }
    );
  }, []);

  return (
    <section id="about" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4">

      {/* Giant Pixel Headline (Background) */}
      <h2 className="absolute top-[35%] left-1/2 -translate-x-1/2 -translate-y-[60%] z-0 font-display text-4xl md:text-6xl lg:text-8xl text-white text-center leading-[1.2] w-full max-w-[95vw] flex flex-wrap justify-center gap-x-8 gap-y-4 pointer-events-none opacity-90">
        <span className="hero-title inline-block pixel-shadow">Steinvens</span>
        <span className="hero-title inline-block pixel-shadow">Web Lab</span>
      </h2>

      {/* Interactive 3D Spline Embed (Foreground) */}
      <div className="absolute inset-0 z-10 pointer-events-auto cursor-grab active:cursor-grabbing">
        <SplineScene scene="https://prod.spline.design/s2njhYpM4w-KwQ5V/scene.splinecode" className="w-full h-full" />
      </div>

      {/* Bottom Description */}
      <div className="absolute bottom-10 left-0 w-full px-6 flex justify-center z-30 pointer-events-none">
        <p className="font-mono text-xs md:text-sm text-center text-white drop-shadow-lg max-w-3xl leading-relaxed tracking-wide bg-black/40 p-4 rounded-xl backdrop-blur-sm border border-white/10">
          We are proud to present Steinvens, the 'Web3 Brutalism' Lab. A truly unique project on the internet underpinned by the safest of design principles.
        </p>
      </div>

      {/* Corner UI Elements */}
      <div className="absolute bottom-6 right-6 hidden md:block z-30 pointer-events-none">
        <div className="w-0 h-0 border-l-[15px] border-l-transparent border-t-[15px] border-t-white/30 border-r-[15px] border-r-transparent opacity-50"></div>
      </div>
      <div className="absolute top-32 left-12 hidden lg:block opacity-20 z-30 pointer-events-none">
        <div className="w-0 h-0 border-l-[10px] border-l-transparent border-b-[10px] border-b-white border-r-[10px] border-r-transparent"></div>
      </div>

    </section>
  );
};

function App() {
  return (
    <>
      <div className="relative w-full min-h-screen bg-base text-ghost selection:bg-primary selection:text-white">
        <Navbar />
        <Hero />

        <LogoMarquee />

        <VolumeProp />

        <BentoGrid />

        {/* Testimonials Section */}
        <section id="testimonials" className="relative z-10 border-t border-white/20 pt-10 pb-20 bg-black">
          <StaggerTestimonials />
        </section>

        <ContactForm />

        <Footer />
      </div>
    </>
  )
}

export default App
