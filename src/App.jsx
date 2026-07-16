import { useEffect, useState, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Import components
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Experience from "./components/Experience";
import Performance from "./components/Performance";
import Design from "./components/Design";
import Engineering from "./components/Engineering";
import Interior from "./components/Interior";
import Gallery from "./components/Gallery";
import Specifications from "./components/Specifications";
import Footer from "./components/Footer";
import CursorFollower from "./components/CursorFollower";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const loaderRef = useRef(null);

  // 1. Initialize Lenis Smooth Scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    // Synchronize ScrollTrigger with Lenis
    lenis.on("scroll", ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(lenis.raf);
    };
  }, []);

  // 2. Loading Screen Percentage and Exit Animation
  useEffect(() => {
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += Math.floor(Math.random() * 15) + 5;
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(interval);
        
        // Trigger Exit Animation for loader
        setTimeout(() => {
          gsap.to(loaderRef.current, {
            yPercent: -100,
            duration: 1.2,
            ease: "power4.inOut",
            onComplete: () => {
              setIsLoading(false);
            },
          });
        }, 300);
      }
      setProgress(currentProgress);
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* Interactive Cursor Follower */}
      <CursorFollower />

      {/* Luxury Cinematic Loader */}
      {isLoading && (
        <div
          ref={loaderRef}
          className="fixed inset-0 w-full h-full bg-[#050505] z-[9999] flex flex-col justify-center items-center select-none"
        >
          {/* Subtle background glow */}
          <div className="absolute w-[400px] h-[400px] bg-bugatti-blue/10 rounded-full blur-[100px] pointer-events-none" />
          
          <div className="space-y-6 text-center z-10">
            {/* Bugatti Monogram in loader */}
            <svg
              className="w-16 h-16 fill-current text-white mx-auto animate-pulse-slow"
              viewBox="0 0 100 100"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M50 5 C25 5 5 25 5 50 C5 75 25 95 50 95 C75 95 95 75 95 50 C95 25 75 5 50 5 Z M42 75 L32 75 L32 25 L48 25 C58 25 63 30 63 36.5 C63 41 60 45 54.5 46.5 C61 48 64.5 53 64.5 59.5 C64.5 68 58 75 46 75 L42 75 Z" />
              <path d="M42 33 L45 33 C50.5 33 53 34.5 53 37.5 C53 40.5 50.5 42 45 42 L42 42 L42 33 Z M42 50 L46 50 C52 50 54.5 51.5 54.5 55.5 C54.5 59.5 52 67 46 67 L42 67 L42 50 Z" />
            </svg>
            
            <h2 className="text-2xl font-bold tracking-[0.3em] text-white uppercase font-display">
              BUGATTI
            </h2>
            
            {/* Loading Progress */}
            <div className="w-48 h-[1px] bg-white/10 mx-auto relative rounded overflow-hidden">
              <div
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-bugatti-blue to-bugatti-blue-glow transition-all duration-100 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="text-[10px] tracking-[0.3em] text-white/40 uppercase block">
              Loading {progress}%
            </span>
          </div>
        </div>
      )}

      {/* Main Website Structure */}
      <div className="relative min-h-screen bg-bugatti-dark">
        <Navbar />
        <Hero />
        <Experience />
        <Performance />
        <Design />
        <Engineering />
        <Interior />
        <Gallery />
        <Specifications />
        <Footer />
      </div>
    </>
  );
}
