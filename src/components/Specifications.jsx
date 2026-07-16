import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Specifications() {
  const containerRef = useRef(null);
  const tableRef = useRef(null);

  const specs = [
    { label: "Engine", value: "8.3-Litre Naturally Aspirated V16 (Cosworth collaboration)" },
    { label: "Total Power", value: "1,800 HP (1,000 HP combustion + 800 HP electric system)" },
    { label: "Top Speed", value: "445 km/h (activated via Speed Key) / 380 km/h standard" },
    { label: "Acceleration", value: "0-100 km/h: < 2.0s | 0-200 km/h: < 5.0s | 0-300 km/h: < 10.0s" },
    { label: "Transmission", value: "8-speed dual-clutch automatic (transverse configuration)" },
    { label: "Hybrid System", value: "Tri-motor (2 on front axle, 1 on rear drivetrain)" },
    { label: "Battery Pack", value: "25 kWh structural oil-cooled battery with 800V architecture" },
    { label: "Electric Range", value: "Up to 60 km purely on electric power" },
    { label: "Curb Weight", value: "1,995 kg (lighter than Chiron despite heavy batteries)" },
    { label: "Aerodynamics", value: "Active rear wing, floor diffuser tunnels, horseshoe grille" },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Fade in spec list items sequentially
      gsap.fromTo(
        tableRef.current.children,
        {
          opacity: 0,
          x: -30,
        },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: tableRef.current,
            start: "top 80%",
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="specifications"
      ref={containerRef}
      className="relative min-h-screen bg-[#050505] py-24 px-6 md:px-12 lg:px-24 overflow-hidden flex flex-col justify-center"
    >
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-bugatti-blue/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full space-y-16 relative z-10">
        
        {/* Header */}
        <div className="space-y-4">
          <h4 className="text-sm tracking-[0.4em] text-bugatti-blue-glow uppercase font-medium">
            Technical Specs
          </h4>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white uppercase font-display">
            Specifications
          </h2>
          <div className="h-[1px] w-full bg-gradient-to-r from-bugatti-blue/50 via-white/10 to-transparent" />
        </div>

        {/* Spec List */}
        <div ref={tableRef} className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-2">
          {specs.map((spec, index) => (
            <div
              key={index}
              className="flex flex-col py-6 border-b border-white/5 group hover:border-white/20 transition-all duration-300"
            >
              <span className="text-[10px] tracking-[0.3em] text-white/40 uppercase font-medium group-hover:text-bugatti-blue-glow transition-colors duration-300">
                {spec.label}
              </span>
              <span className="text-lg md:text-xl font-light text-white tracking-wide mt-2">
                {spec.value}
              </span>
            </div>
          ))}
        </div>

        {/* Footer disclaimer */}
        <p className="text-[10px] tracking-widest text-white/30 uppercase font-light max-w-xl">
          * Technical specifications are targets based on prototype evaluations. Exact production values may fluctuate slightly. Active safety keys are required for maximum aerodynamic speed configurations.
        </p>
      </div>
    </section>
  );
}
