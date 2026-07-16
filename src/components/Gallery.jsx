import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Maximize2, X } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function Gallery() {
  const containerRef = useRef(null);
  const galleryGridRef = useRef(null);
  const [activeImage, setActiveImage] = useState(null);

  const images = [
    {
      src: "/images/tourbillon_side_profile.png",
      title: "Monocoque Profile",
      category: "Exterior",
      aspect: "aspect-[16/10]",
    },
    {
      src: "/images/tourbillon_interior_gauge.png",
      title: "Mechanical Chronograph",
      category: "Interior",
      aspect: "aspect-[1/1]",
    },
    {
      src: "/images/tourbillon_front_grill.png",
      title: "Horseshoe Intake",
      category: "Aerodynamics",
      aspect: "aspect-[16/11]",
    },
    {
      src: "/images/tourbillon_rear_view.png",
      title: "Crystalline LED Lightbar",
      category: "Rear Wing",
      aspect: "aspect-[4/3]",
    },
    {
      src: "/images/tourbillon_design_bg.png",
      title: "Sculpted for Speed",
      category: "Design",
      aspect: "aspect-[16/9]",
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Fade in gallery items sequentially
      gsap.fromTo(
        galleryGridRef.current.children,
        {
          opacity: 0,
          y: 60,
          filter: "blur(10px)",
        },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 1.5,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: galleryGridRef.current,
            start: "top 80%",
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Subtle Mouse Tilt Effect
  const handleMouseMove = (e, index) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left; // x coordinate within client
    const y = e.clientY - rect.top;  // y coordinate within client
    
    const xPercent = (x / rect.width - 0.5) * 10; // -5 to 5
    const yPercent = (y / rect.height - 0.5) * -10; // -5 to 5 (invert for tilt feel)

    gsap.to(card, {
      transform: `perspective(1000px) rotateX(${yPercent}deg) rotateY(${xPercent}deg) scale3d(1.02, 1.02, 1.02)`,
      duration: 0.5,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = (e) => {
    const card = e.currentTarget;
    gsap.to(card, {
      transform: "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
      duration: 0.8,
      ease: "power3.out",
    });
  };

  return (
    <section
      id="gallery"
      ref={containerRef}
      className="relative min-h-screen bg-black py-24 px-6 md:px-12 lg:px-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full space-y-20 relative z-10">
        
        {/* Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <h4 className="text-sm tracking-[0.4em] text-bugatti-blue-glow uppercase font-medium">
            Art Exhibition
          </h4>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white uppercase font-display">
            Aesthetic Exhibition
          </h2>
          <p className="text-white/60 text-sm md:text-base leading-relaxed font-light">
            An intersection of mathematical precision and sculptural design. Observe the details of Bugatti Tourbillon's exterior carbon structures, horological clusters, and active wings.
          </p>
        </div>

        {/* 3D Printing Stream Video Section */}
        <div className="w-full max-w-6xl mx-auto glass-panel p-2 rounded-[2.5rem] relative overflow-hidden group border border-white/5">
          <div className="absolute inset-0 z-10 pointer-events-none select-none">
            {/* Edge fade masks using gradients to blend video into black background */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/80" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-black/80" />
          </div>
          
          <div className="relative rounded-[2.3rem] overflow-hidden aspect-[21/9]">
            <video
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover opacity-90 scale-100 group-hover:scale-[1.02] transition-transform duration-1000 ease-out"
              src="/videos/3d printing stream.mp4"
            />
            {/* Centered label */}
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20 text-center pointer-events-none">
              <span className="text-[10px] tracking-[0.45em] text-white/50 uppercase font-medium block">
                Manufacturing Artistry
              </span>
              <span className="text-xs tracking-[0.2em] text-bugatti-blue-glow uppercase font-bold mt-1 block">
                3D PRINTING PROCESS
              </span>
            </div>
          </div>
        </div>

        {/* Masonry Layout Gallery Grid */}
        <div
          ref={galleryGridRef}
          className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6 w-full pt-10"
        >
          {images.map((img, index) => (
            <div
              key={index}
              className={`masonry-item relative w-full ${img.aspect} rounded-3xl overflow-hidden glass-panel border border-white/5 hover:border-white/20 transition-all duration-500 cursor-pointer group`}
              onMouseMove={(e) => handleMouseMove(e, index)}
              onMouseLeave={handleMouseLeave}
              onClick={() => setActiveImage(img.src)}
            >
              {/* Overlay with info */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/40 z-10 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-between p-8">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] tracking-widest text-bugatti-blue-glow font-medium uppercase bg-bugatti-blue/10 px-3 py-1 rounded-full border border-bugatti-blue/20">
                    {img.category}
                  </span>
                  <div className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
                    <Maximize2 size={16} className="text-white" />
                  </div>
                </div>
                
                <div className="space-y-1">
                  <h4 className="text-lg font-bold tracking-wide text-white uppercase font-display">
                    {img.title}
                  </h4>
                  <span className="text-xs text-white/50 tracking-widest uppercase">
                    Bugatti Tourbillon Detail
                  </span>
                </div>
              </div>

              {/* Main Image */}
              <img
                src={img.src}
                alt={img.title}
                className="w-full h-full object-cover scale-100 group-hover:scale-[1.03] transition-transform duration-700 select-none pointer-events-none"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeImage && (
        <div className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4 backdrop-blur-md">
          <button
            className="absolute top-6 right-6 p-3 bg-white/5 border border-white/10 hover:border-white/30 text-white rounded-full transition-colors"
            onClick={() => setActiveImage(null)}
          >
            <X size={24} />
          </button>
          
          <div className="max-w-6xl w-full max-h-[85vh] flex items-center justify-center overflow-hidden rounded-2xl glass-panel p-2">
            <img
              src={activeImage}
              alt="Bugatti Tourbillon Cinematic Detail"
              className="max-w-full max-h-[80vh] object-contain rounded-xl select-none"
            />
          </div>
        </div>
      )}
    </section>
  );
}
