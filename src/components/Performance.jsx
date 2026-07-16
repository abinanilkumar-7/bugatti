import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Performance() {
  const containerRef = useRef(null);
  const cardGridRef = useRef(null);

  // Refs for count-up elements
  const hpRef = useRef(null);
  const speedRef = useRef(null);
  const cylindersRef = useRef(null);
  const motorsRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Reveal cards stagger animation
      gsap.fromTo(
        cardGridRef.current.children,
        {
          opacity: 0,
          y: 60,
          scale: 0.95,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.2,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: cardGridRef.current,
            start: "top 80%",
          },
        }
      );

      // Helper function to animate numbers
      const animateNumber = (ref, targetValue, duration = 2.5) => {
        const obj = { val: 0 };
        gsap.to(obj, {
          val: targetValue,
          duration: duration,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 85%",
          },
          onUpdate: () => {
            if (ref.current) {
              ref.current.innerText = Math.floor(obj.val);
            }
          },
        });
      };

      animateNumber(hpRef, 1800);
      animateNumber(speedRef, 445);
      animateNumber(cylindersRef, 16);
      animateNumber(motorsRef, 3);
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="performance"
      ref={containerRef}
      className="relative min-h-screen bg-[#050505] flex flex-col justify-center py-24 px-6 md:px-12 lg:px-24 overflow-hidden"
    >
      {/* Visual background details */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-bugatti-blue/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-bugatti-blue-glow/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        {/* Left column: Text */}
        <div className="lg:col-span-5 space-y-8">
          <h4 className="text-sm tracking-[0.4em] text-bugatti-blue-glow uppercase font-medium">
            Extreme Performance
          </h4>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white uppercase font-display leading-tight">
            Engineering <br />
            the impossible
          </h2>
          <p className="text-white/60 text-base md:text-lg leading-relaxed font-light">
            The Bugatti Tourbillon blends raw combustion force with high-voltage electrification. 
            An all-new, naturally aspirated 8.3L V16 engine is joined by three electric motors, 
            delivering unprecedented linear acceleration and direct control. It represents the absolute zenith of hypercar engineering.
          </p>
          <div className="pt-4">
            <a
              href="#specifications"
              className="glow-btn inline-block px-8 py-3 border border-white/20 hover:border-bugatti-blue-glow rounded-full text-xs uppercase tracking-widest text-white bg-white/5 transition-all duration-300"
            >
              Explore specifications
            </a>
          </div>
        </div>

        {/* Right column: Animated Stats Grid */}
        <div
          ref={cardGridRef}
          className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6 w-full"
        >
          {/* Card 1 */}
          <div className="glass-panel p-8 md:p-12 rounded-3xl relative overflow-hidden flex flex-col justify-between h-64 hover:border-white/10 transition-all duration-500 group">
            <div className="absolute top-0 left-0 w-[2px] h-0 bg-bugatti-blue-glow group-hover:h-full transition-all duration-700" />
            <span className="text-sm tracking-[0.3em] text-white/40 uppercase font-medium">
              Peak Power Output
            </span>
            <div className="flex items-baseline gap-1 mt-6">
              <span
                ref={hpRef}
                className="text-6xl md:text-7xl font-bold tracking-tighter text-white"
              >
                0
              </span>
              <span className="text-2xl md:text-3xl font-display font-medium text-bugatti-blue-glow tracking-wide ml-1">
                HP
              </span>
            </div>
            <p className="text-white/50 text-xs tracking-wider mt-4">
              Naturally Aspirated V16 + Tri-Motor Hybrid System
            </p>
          </div>

          {/* Card 2 */}
          <div className="glass-panel p-8 md:p-12 rounded-3xl relative overflow-hidden flex flex-col justify-between h-64 hover:border-white/10 transition-all duration-500 group">
            <div className="absolute top-0 left-0 w-[2px] h-0 bg-bugatti-blue-glow group-hover:h-full transition-all duration-700" />
            <span className="text-sm tracking-[0.3em] text-white/40 uppercase font-medium">
              Maximum Velocity
            </span>
            <div className="flex items-baseline gap-1 mt-6">
              <span
                ref={speedRef}
                className="text-6xl md:text-7xl font-bold tracking-tighter text-white"
              >
                0
              </span>
              <span className="text-2xl md:text-3xl font-display font-medium text-bugatti-blue-glow tracking-wide ml-1">
                KM/H
              </span>
            </div>
            <p className="text-white/50 text-xs tracking-wider mt-4">
              Electronically limited with Speed Key configuration
            </p>
          </div>

          {/* Card 3 */}
          <div className="glass-panel p-8 md:p-12 rounded-3xl relative overflow-hidden flex flex-col justify-between h-64 hover:border-white/10 transition-all duration-500 group">
            <div className="absolute top-0 left-0 w-[2px] h-0 bg-bugatti-blue-glow group-hover:h-full transition-all duration-700" />
            <span className="text-sm tracking-[0.3em] text-white/40 uppercase font-medium">
              Engine Configuration
            </span>
            <div className="flex items-baseline gap-1 mt-6">
              <span className="text-2xl md:text-3xl font-display font-medium text-bugatti-blue-glow tracking-wide mr-1">
                V
              </span>
              <span
                ref={cylindersRef}
                className="text-6xl md:text-7xl font-bold tracking-tighter text-white"
              >
                0
              </span>
            </div>
            <p className="text-white/50 text-xs tracking-wider mt-4">
              9,000 RPM redline naturally aspirated masterpiece
            </p>
          </div>

          {/* Card 4 */}
          <div className="glass-panel p-8 md:p-12 rounded-3xl relative overflow-hidden flex flex-col justify-between h-64 hover:border-white/10 transition-all duration-500 group">
            <div className="absolute top-0 left-0 w-[2px] h-0 bg-bugatti-blue-glow group-hover:h-full transition-all duration-700" />
            <span className="text-sm tracking-[0.3em] text-white/40 uppercase font-medium">
              Electric Motors
            </span>
            <div className="flex items-baseline gap-1 mt-6">
              <span
                ref={motorsRef}
                className="text-6xl md:text-7xl font-bold tracking-tighter text-white"
              >
                0
              </span>
              <span className="text-2xl md:text-3xl font-display font-medium text-bugatti-blue-glow tracking-wide ml-2">
                E-MOTORS
              </span>
            </div>
            <p className="text-white/50 text-xs tracking-wider mt-4">
              Two on front axle, one powering the rear wheels
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
