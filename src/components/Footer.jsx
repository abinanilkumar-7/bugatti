import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const containerRef = useRef(null);
  const endingSectionRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Fade in and translate upward the ending text
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: endingSectionRef.current,
          start: "top 70%",
          end: "bottom bottom",
          toggleActions: "play none none reverse",
        },
      });

      tl.fromTo(
        titleRef.current,
        { opacity: 0, y: 80, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.5,
          ease: "power4.out",
        }
      );

      tl.fromTo(
        subtitleRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 0.5,
          y: 0,
          duration: 1,
          ease: "power2.out",
        },
        "-=0.8"
      );

      // Darken background transition on scroll trigger
      gsap.to(containerRef.current, {
        backgroundColor: "#020202",
        scrollTrigger: {
          trigger: endingSectionRef.current,
          start: "top 90%",
          end: "bottom top",
          scrub: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={containerRef}
      className="bg-[#050505] text-white overflow-hidden transition-colors duration-1000 ease-out"
    >
      {/* Ending Section (Statement) */}
      <div
        ref={endingSectionRef}
        className="min-h-[85vh] flex flex-col justify-center items-center text-center px-6 border-b border-white/5 relative"
      >
        {/* Glow detail */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-bugatti-blue/10 rounded-full blur-[160px] pointer-events-none" />

        <div className="space-y-6 relative z-10">
          <h2
            ref={titleRef}
            className="text-5xl md:text-8xl lg:text-9xl font-bold tracking-[0.2em] text-white uppercase font-display leading-none select-none"
          >
            TOURBILLON
          </h2>
          <p
            ref={subtitleRef}
            className="text-xs md:text-lg tracking-[0.45em] text-white/50 uppercase font-light"
          >
            Designed for Eternity
          </p>
        </div>

        <div className="absolute bottom-16">
          <a
            href="#hero"
            className="glow-btn px-8 py-3 border border-white/20 hover:border-bugatti-blue-glow rounded-full text-[10px] uppercase tracking-widest text-white/70 hover:text-white font-medium bg-white/5 transition-all duration-300"
          >
            Return to top
          </a>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 items-start">
          
          {/* Brand Info */}
          <div className="space-y-6 md:col-span-2">
            <div className="flex items-center gap-3">
              <svg
                className="w-10 h-10 fill-current text-white"
                viewBox="0 0 100 100"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M50 5 C25 5 5 25 5 50 C5 75 25 95 50 95 C75 95 95 75 95 50 C95 25 75 5 50 5 Z M42 75 L32 75 L32 25 L48 25 C58 25 63 30 63 36.5 C63 41 60 45 54.5 46.5 C61 48 64.5 53 64.5 59.5 C64.5 68 58 75 46 75 L42 75 Z" />
                <path d="M42 33 L45 33 C50.5 33 53 34.5 53 37.5 C53 40.5 50.5 42 45 42 L42 42 L42 33 Z M42 50 L46 50 C52 50 54.5 51.5 54.5 55.5 C54.5 59.5 52 67 46 67 L42 67 L42 50 Z" />
              </svg>
              <span className="font-display font-bold tracking-[0.2em] text-lg text-white">
                BUGATTI
              </span>
            </div>
            <p className="text-white/40 text-xs md:text-sm max-w-sm leading-relaxed font-light">
              Crafting extraordinary engineering masterpieces since 1909. The Bugatti Tourbillon represents a new era of performance and craftsmanship.
            </p>
          </div>

          {/* Site Map Navigation */}
          <div className="space-y-4">
            <h5 className="text-[10px] tracking-[0.3em] text-white/50 uppercase font-semibold">
              Explore
            </h5>
            <ul className="space-y-2 text-xs tracking-wider text-white/70 uppercase">
              <li>
                <a href="#hero" className="hover:text-bugatti-blue-glow transition-colors">Overview</a>
              </li>
              <li>
                <a href="#experience" className="hover:text-bugatti-blue-glow transition-colors">Experience</a>
              </li>
              <li>
                <a href="#performance" className="hover:text-bugatti-blue-glow transition-colors">Performance</a>
              </li>
              <li>
                <a href="#design" className="hover:text-bugatti-blue-glow transition-colors">Design</a>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div className="space-y-4">
            <h5 className="text-[10px] tracking-[0.3em] text-white/50 uppercase font-semibold">
              Connect
            </h5>
            <ul className="space-y-2 text-xs tracking-wider text-white/70 uppercase">
              <li>
                <a href="https://www.instagram.com/abin_46_7" className="hover:text-bugatti-blue-glow transition-colors">Instagram</a>
              </li>
              <li>
                <a href="https://www.instagram.com/abin_46_7" className="hover:text-bugatti-blue-glow transition-colors">YouTube</a>
              </li>
              <li>
                <a href="https://www.linkedin.com/in/abin-anilkumar-" className="hover:text-bugatti-blue-glow transition-colors">LinkedIn</a>
              </li>
              <li>
                <a href="https://www.instagram.com/abin_46_7" className="hover:text-bugatti-blue-glow transition-colors">Bugatti Club</a>
              </li>
            </ul>
          </div>

        </div>

        {/* Legal & Credits info */}
        <div className="border-t border-white/5 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] tracking-widest text-white/30 uppercase font-light">
          <span>© 2026 BUGATTI AUTOMOBILES S.A.S.</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white/60 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white/60 transition-colors">Legal Notice</a>
            <a href="#" className="hover:text-white/60 transition-colors">Cookies Settings</a>
          </div>
          <span>CINEMATIC EXPERIENCE PROJECT</span>
        </div>
      </div>
    </footer>
  );
}
