import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Design() {
  const sectionRef = useRef(null);
  const bgRef = useRef(null);
  const quoteRef = useRef(null);
  const panelRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Background Parallax Zoom and Translate
      gsap.fromTo(
        bgRef.current,
        { scale: 1.15, yPercent: -5 },
        {
          scale: 1,
          yPercent: 5,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );

      // Quote Fade In & Reveal
      gsap.fromTo(
        quoteRef.current,
        { opacity: 0, y: 50, filter: "blur(10px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 1.5,
          ease: "power3.out",
          scrollTrigger: {
            trigger: quoteRef.current,
            start: "top 80%",
          },
        }
      );

      // Glass panels slide-in reveal
      gsap.fromTo(
        panelRef.current,
        { x: 100, opacity: 0, scale: 0.95 },
        {
          x: 0,
          opacity: 1,
          scale: 1,
          duration: 1.5,
          ease: "power4.out",
          scrollTrigger: {
            trigger: panelRef.current,
            start: "top 75%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="design"
      ref={sectionRef}
      className="relative min-h-screen bg-black overflow-hidden flex flex-col justify-center py-24 px-6 md:px-12 lg:px-24"
    >
      {/* Background Parallax Image */}
      <div className="absolute inset-0 z-0">
        <img
          ref={bgRef}
          src="/images/tourbillon_design_bg.png"
          alt="Bugatti Tourbillon Design"
          className="w-full h-full object-cover opacity-50 select-none pointer-events-none"
        />
        {/* Subtle Dark Gradients for Vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-black/80 pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative z-10">
        {/* Left Section: Quote */}
        <div className="lg:col-span-7 space-y-12">
          <h4 className="text-sm tracking-[0.4em] text-bugatti-blue-glow uppercase font-medium">
            Design Philosophy
          </h4>
          <div ref={quoteRef} className="space-y-6">
            <span className="text-6xl md:text-8xl font-serif text-bugatti-blue/30 leading-none">“</span>
            <blockquote className="text-4xl md:text-6xl lg:text-7xl font-light tracking-tight text-white font-display leading-[1.1] uppercase">
              If comparable, it is no longer Bugatti.
            </blockquote>
            <cite className="block text-sm md:text-base tracking-[0.2em] text-white/50 uppercase font-medium not-italic mt-4">
              — Ettore Bugatti
            </cite>
          </div>
        </div>

        {/* Right Section: Floating Glass Panel */}
        <div className="lg:col-span-5 flex justify-end">
          <div
            ref={panelRef}
            className="glass-panel p-8 md:p-12 rounded-3xl max-w-md w-full relative overflow-hidden group hover:border-white/10 transition-all duration-500"
          >
            {/* Blue indicator stripe */}
            <div className="absolute top-0 right-0 w-0 h-[3px] bg-gradient-to-r from-bugatti-blue to-bugatti-blue-glow group-hover:w-full transition-all duration-700" />
            <h3 className="text-xl md:text-2xl font-bold tracking-wide text-white uppercase font-display mb-6">
              Aesthetics of Aerodynamics
            </h3>
            <p className="text-white/60 leading-relaxed text-sm md:text-base font-light mb-8">
              Every curve of the Tourbillon is shaped by speed. From the iconic Bugatti line defining the cabin structure, 
              to the active rear spoiler and floor venturi tunnels. It is a sculpture formed by the wind, achieving extreme high-speed stability without compromising its timeless silhouette.
            </p>
            <ul className="space-y-4 text-xs tracking-widest text-white/80 uppercase">
              <li className="flex justify-between items-center border-b border-white/5 pb-2">
                <span>Horseshoe Grille</span>
                <span className="text-bugatti-blue-glow font-medium">Optimized Intake</span>
              </li>
              <li className="flex justify-between items-center border-b border-white/5 pb-2">
                <span>Active Aerodynamics</span>
                <span className="text-bugatti-blue-glow font-medium">Rear Wing & Diffuser</span>
              </li>
              <li className="flex justify-between items-center">
                <span>Cabin Proportion</span>
                <span className="text-bugatti-blue-glow font-medium">Low Drag Ratio</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
