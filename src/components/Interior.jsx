import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Interior() {
  const containerRef = useRef(null);
  const scrollRef = useRef(null);

  const slides = [
    {
      type: "intro",
      title: "ANALOG SANCTUARY",
      subtitle: "The Cabin",
      desc: "In an era of screen saturation, the Tourbillon returns to raw mechanical artistry. Every detail is tactile, enduring, and crafted to last generations.",
    },
    {
      type: "image",
      title: "Watchmaker Gauges",
      subtitle: "Swiss Precision Instrument",
      desc: "Milled by Swiss horologists, the titanium dials contain over 600 parts, including rubies and sapphire glass, remaining perfectly static as the steering wheel rotates around it.",
      img: "/images/tourbillon_interior_gauge.png",
    },
    {
      type: "image",
      title: "Structural Monocoque",
      subtitle: "Carbon Cockpit Core",
      desc: "The seats are anchored directly to the carbon monocoque to lower weight and seating height, while the steering wheel and pedal box adjust electrically to the driver.",
      img: "/images/tourbillon_side_profile.png",
    },
    {
      type: "image",
      title: "Crystalline Console",
      subtitle: "Mechanical Tactility",
      desc: "The slim center console is sculpted from solid aluminum and thin crystal glass, featuring physical dials and the mechanical start lever pulled to fire the V16.",
      img: "/images/tourbillon_front_grill.png",
    },
  ];

  useEffect(() => {
    const scrollEl = scrollRef.current;
    const containerEl = containerRef.current;

    if (!scrollEl || !containerEl) return;

    let pinTrigger;

    const initHorizontalScroll = () => {
      // Calculate total scroll distance
      const scrollWidth = scrollEl.scrollWidth - window.innerWidth;
      if (scrollWidth <= 0) return;

      pinTrigger = gsap.to(scrollEl, {
        x: -scrollWidth,
        ease: "none",
        scrollTrigger: {
          trigger: containerEl,
          pin: true,
          scrub: 1.2, // Smooth scrubbing
          start: "top top",
          end: () => `+=${scrollWidth}`,
          invalidateOnRefresh: true,
        },
      });
    };

    // Delay initialization slightly to ensure accurate layout calculation
    const timeoutId = setTimeout(() => {
      initHorizontalScroll();
    }, 100);

    return () => {
      clearTimeout(timeoutId);
      if (pinTrigger) {
        pinTrigger.scrollTrigger?.kill();
        pinTrigger.kill();
      }
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.trigger === containerEl) {
          trigger.kill();
        }
      });
    };
  }, []);

  return (
    <section
      id="interior"
      ref={containerRef}
      className="relative w-full overflow-hidden bg-black"
    >
      {/* Horizontal Scroll Wrapper */}
      <div
        ref={scrollRef}
        className="flex w-fit h-screen flex-row items-center relative"
      >
        {slides.map((slide, index) => {
          if (slide.type === "intro") {
            return (
              <div
                key={index}
                className="w-screen h-screen flex flex-col justify-center px-12 md:px-24 bg-gradient-to-r from-black via-black to-[#08080a] relative flex-shrink-0"
              >
                {/* Background visual detail */}
                <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-bugatti-blue/5 rounded-full blur-[160px] pointer-events-none" />
                
                <div className="max-w-4xl space-y-8 relative z-10">
                  <h4 className="text-sm tracking-[0.4em] text-bugatti-blue-glow uppercase font-medium">
                    {slide.subtitle}
                  </h4>
                  <h2 className="text-5xl md:text-8xl font-bold tracking-tight text-white uppercase font-display leading-none">
                    {slide.title}
                  </h2>
                  <p className="text-white/60 text-lg md:text-2xl leading-relaxed font-light max-w-2xl">
                    {slide.desc}
                  </p>
                  <div className="flex items-center gap-4 text-xs tracking-[0.3em] text-white/40 uppercase font-medium">
                    <span>Swipe or Scroll down</span>
                    <span className="animate-pulse">→</span>
                  </div>
                </div>
              </div>
            );
          }

          return (
            <div
              key={index}
              className="w-screen h-screen flex items-center justify-center flex-shrink-0 relative bg-[#050505] overflow-hidden px-6 md:px-12"
            >
              <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10">
                {/* Left panel: Info */}
                <div className="lg:col-span-5 space-y-6">
                  <h4 className="text-xs tracking-[0.3em] text-bugatti-blue-glow uppercase font-medium">
                    {slide.subtitle}
                  </h4>
                  <h3 className="text-3xl md:text-5xl font-bold tracking-tight text-white uppercase font-display">
                    {slide.title}
                  </h3>
                  <p className="text-white/60 text-sm md:text-base leading-relaxed font-light">
                    {slide.desc}
                  </p>
                </div>

                {/* Right panel: Full screen depth image */}
                <div className="lg:col-span-7 relative h-[50vh] md:h-[65vh] w-full rounded-3xl overflow-hidden glass-panel group border border-white/5 hover:border-white/15 transition-all duration-500">
                  {/* Subtle hover gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <img
                    src={slide.img}
                    alt={slide.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 select-none pointer-events-none"
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
