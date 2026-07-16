import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
  const containerRef = useRef(null);
  const stickyRef = useRef(null);
  const videoRef = useRef(null);

  // References for overlay text elements
  const text1Ref = useRef(null);
  const text2Ref = useRef(null);
  const text3Ref = useRef(null);
  const text4Ref = useRef(null);
  const text5Ref = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    const sticky = stickyRef.current;

    if (!video || !container || !sticky) return;

    let mainTl;

    const initTimeline = () => {
      const videoDuration = video.duration;
      if (!videoDuration || isNaN(videoDuration)) return;

      // Ensure video is paused
      video.currentTime = 0;
      video.pause();

      // Create a master GSAP Timeline synced with ScrollTrigger
      mainTl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: "bottom bottom",
          scrub: 1, // Smooth scrubbing
          pin: sticky, // Pin the sticky container
          pinSpacing: false, // ScrollTrigger handles layout
          invalidateOnRefresh: true,
        },
      });

      // 1. Animate video currentTime over the duration of scroll
      mainTl.to(
        video,
        {
          currentTime: videoDuration - 0.05,
          ease: "none",
          duration: 10,
        },
        0
      );

      // Helper function to add blur-in and blur-out text animations
      const addTextAnimation = (timeline, element, startPercent, durationPercent) => {
        if (!element) return;
        // Fade & Blur In
        timeline.fromTo(
          element,
          { opacity: 0, filter: "blur(12px)", scale: 0.95 },
          {
            opacity: 1,
            filter: "blur(0px)",
            scale: 1,
            ease: "power2.out",
            duration: durationPercent * 0.4,
          },
          startPercent
        );
        // Fade & Blur Out
        timeline.to(
          element,
          {
            opacity: 0,
            filter: "blur(12px)",
            scale: 1.05,
            ease: "power2.in",
            duration: durationPercent * 0.4,
          },
          startPercent + durationPercent * 0.6
        );
      };

      // 2. Synchronize texts with video scroll progress
      // Texts:
      // 1: "The impossible becomes real."
      // 2: "The naturally aspirated V16 returns."
      // 3: "Electric precision."
      // 4: "1800 Horsepower."
      // 5: "Built beyond time."
      addTextAnimation(mainTl, text1Ref.current, 0.5, 1.5);
      addTextAnimation(mainTl, text2Ref.current, 2.5, 1.5);
      addTextAnimation(mainTl, text3Ref.current, 4.5, 1.5);
      addTextAnimation(mainTl, text4Ref.current, 6.5, 1.5);
      addTextAnimation(mainTl, text5Ref.current, 8.5, 1.5);
    };

    // Initialize when metadata is loaded
    if (video.readyState >= 1) {
      initTimeline();
    } else {
      video.addEventListener("loadedmetadata", initTimeline);
    }

    // Fallback if metadata fails to load
    const timeoutId = setTimeout(() => {
      if (!mainTl && video.duration) {
        initTimeline();
      }
    }, 2000);

    return () => {
      clearTimeout(timeoutId);
      if (video) {
        video.removeEventListener("loadedmetadata", initTimeline);
      }
      if (mainTl) {
        mainTl.kill();
      }
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.trigger === container) {
          trigger.kill();
        }
      });
    };
  }, []);

  return (
    <section
      id="experience"
      ref={containerRef}
      className="relative w-full h-[400vh] bg-black"
    >
      {/* Sticky container that is pinned */}
      <div
        ref={stickyRef}
        className="sticky top-0 left-0 w-full h-screen overflow-hidden flex items-center justify-center bg-black"
      >
        {/* Scroll Controlled Video */}
        <video
          ref={videoRef}
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover select-none pointer-events-none"
          src="/videos/scrollvideo.mp4"
        />

        {/* Cinematic dark mask overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-black/80 pointer-events-none z-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/90 pointer-events-none z-10" />

        {/* Floating Text Overlays */}
        <div className="absolute inset-0 z-20 flex flex-col justify-center items-center px-6 md:px-12 text-center pointer-events-none">
          {/* Text Box 1 */}
          <div
            ref={text1Ref}
            className="absolute max-w-4xl opacity-0 transform"
          >
            <h3 className="text-sm md:text-lg tracking-[0.4em] text-bugatti-blue-glow font-medium uppercase mb-4">
              Visionary Concept
            </h3>
            <h2 className="text-3xl md:text-6xl lg:text-7xl font-bold tracking-wider text-white uppercase font-display">
              The impossible <br className="md:hidden" /> becomes real.
            </h2>
          </div>

          {/* Text Box 2 */}
          <div
            ref={text2Ref}
            className="absolute max-w-4xl opacity-0 transform"
          >
            <h3 className="text-sm md:text-lg tracking-[0.4em] text-bugatti-blue-glow font-medium uppercase mb-4">
              Heart of the Beast
            </h3>
            <h2 className="text-3xl md:text-6xl lg:text-7xl font-bold tracking-wider text-white uppercase font-display">
              The naturally <br /> aspirated V16 returns.
            </h2>
          </div>

          {/* Text Box 3 */}
          <div
            ref={text3Ref}
            className="absolute max-w-4xl opacity-0 transform"
          >
            <h3 className="text-sm md:text-lg tracking-[0.4em] text-bugatti-blue-glow font-medium uppercase mb-4">
              E-Performance
            </h3>
            <h2 className="text-3xl md:text-6xl lg:text-7xl font-bold tracking-wider text-white uppercase font-display">
              Electric <br className="md:hidden" /> precision.
            </h2>
          </div>

          {/* Text Box 4 */}
          <div
            ref={text4Ref}
            className="absolute max-w-4xl opacity-0 transform"
          >
            <h3 className="text-sm md:text-lg tracking-[0.4em] text-bugatti-blue-glow font-medium uppercase mb-4">
              Raw Power
            </h3>
            <h2 className="text-4xl md:text-7xl lg:text-8xl font-bold tracking-wider text-white uppercase font-display">
              1800 Horsepower.
            </h2>
          </div>

          {/* Text Box 5 */}
          <div
            ref={text5Ref}
            className="absolute max-w-4xl opacity-0 transform"
          >
            <h3 className="text-sm md:text-lg tracking-[0.4em] text-bugatti-blue-glow font-medium uppercase mb-4">
              Legacy of Speed
            </h3>
            <h2 className="text-3xl md:text-6xl lg:text-7xl font-bold tracking-wider text-white uppercase font-display">
              Built beyond time.
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
}
