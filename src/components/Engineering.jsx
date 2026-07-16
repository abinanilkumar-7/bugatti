import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Cpu, Zap, Activity, Shield, Hammer, Feather } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function Engineering() {
  const containerRef = useRef(null);
  const gridRef = useRef(null);

  const features = [
    {
      icon: <Activity className="w-8 h-8 text-bugatti-blue-glow" />,
      title: "V16 Engine",
      detail: "8.3-Litre Naturally Aspirated",
      desc: "Developed in collaboration with Cosworth. The masterpiece produces 1,000 HP alone, redlining at 9,000 RPM with an exhaust note that evokes classic Grand Prix racers.",
    },
    {
      icon: <Cpu className="w-8 h-8 text-bugatti-blue-glow" />,
      title: "Electric Motors",
      detail: "Tri-Motor E-Performance",
      desc: "Three high-performance electric motors (two on the front axle, one at the rear) add an extra 800 HP, providing instantaneous torque vectoring and all-wheel drive stability.",
    },
    {
      icon: <Zap className="w-8 h-8 text-bugatti-blue-glow" />,
      title: "800V Battery",
      detail: "25 kWh Liquid Cooled Pack",
      desc: "A structural high-voltage battery located in the central tunnel. Integrates 800V architecture for ultra-fast charging, enabling a pure electric range of up to 60 km.",
    },
    {
      icon: <Shield className="w-8 h-8 text-bugatti-blue-glow" />,
      title: "Carbon Monocoque",
      detail: "Next-Gen Composite Chassis",
      desc: "The chassis uses carbon fiber of aeronautical grade. The crash structure is fully integrated, lowering weight, maximizing torsional rigidity, and increasing cabin space.",
    },
    {
      icon: <Hammer className="w-8 h-8 text-bugatti-blue-glow" />,
      title: "3D Suspension",
      detail: "3D-Printed Aluminum Wishbones",
      desc: "Double-wishbone suspension featuring organic-shaped, 3D-printed aluminum components. Reduces unsprung weight by 45% to deliver razor-sharp handling.",
    },
    {
      icon: <Feather className="w-8 h-8 text-bugatti-blue-glow" />,
      title: "Lightweight Build",
      detail: "Sub-Chiron Mass Target",
      desc: "Despite adding a complex battery and electric motors, the Tourbillon weighs less than its predecessor, a testament to revolutionary structural optimization.",
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        gridRef.current.children,
        {
          opacity: 0,
          y: 50,
          scale: 0.95,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.2,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 80%",
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="engineering"
      ref={containerRef}
      className="relative min-h-screen bg-[#050505] py-24 px-6 md:px-12 lg:px-24 overflow-hidden"
    >
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-bugatti-blue/5 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full space-y-16 relative z-10">
        {/* Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <h4 className="text-sm tracking-[0.4em] text-bugatti-blue-glow uppercase font-medium">
            Technical Artistry
          </h4>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white uppercase font-display">
            The Anatomy of Speed
          </h2>
          <p className="text-white/60 text-sm md:text-base leading-relaxed font-light">
            Every component of the Tourbillon is re-imagined. It is not just an evolution of Chiron; 
            it is a complete technical overhaul combining organic structures, extreme materials, and hybrid excellence.
          </p>
        </div>

        {/* Staggered Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full"
        >
          {features.map((feat, index) => (
            <div
              key={index}
              className="glass-panel p-8 rounded-3xl relative overflow-hidden group hover:border-white/10 transition-all duration-500 flex flex-col justify-between min-h-[320px] hover:translate-y-[-4px]"
            >
              {/* Subtle top indicator hover lines */}
              <div className="absolute top-0 left-0 w-[2px] h-0 bg-bugatti-blue group-hover:h-full transition-all duration-500" />
              
              <div className="space-y-6">
                {/* Icon & Detail */}
                <div className="flex justify-between items-start">
                  <div className="p-3 bg-white/5 rounded-2xl border border-white/5 group-hover:border-bugatti-blue-glow/30 transition-all duration-500">
                    {feat.icon}
                  </div>
                  <span className="text-[10px] tracking-widest text-bugatti-blue-glow font-medium uppercase bg-bugatti-blue/10 px-3 py-1 rounded-full border border-bugatti-blue/20">
                    Tourbillon Tech
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-2xl font-bold tracking-wide text-white uppercase font-display">
                    {feat.title}
                  </h3>
                  <h5 className="text-xs tracking-wider text-white/50 font-light uppercase">
                    {feat.detail}
                  </h5>
                </div>

                <p className="text-white/60 text-sm leading-relaxed font-light">
                  {feat.desc}
                </p>
              </div>

              {/* Card Footer Detail */}
              <div className="pt-6 border-t border-white/5 flex items-center justify-between text-[10px] tracking-[0.2em] text-white/40 uppercase font-medium group-hover:text-white transition-colors">
                <span>Explore Tech</span>
                <span className="transform translate-x-0 group-hover:translate-x-2 transition-transform duration-300">→</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
