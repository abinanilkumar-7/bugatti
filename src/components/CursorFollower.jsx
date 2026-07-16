import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function CursorFollower() {
  const mainCursorRef = useRef(null);
  const dotCursorRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const main = mainCursorRef.current;
    const dot = dotCursorRef.current;

    if (!main || !dot) return;

    // quickTo is highly optimized for repetitive styling animations like cursors
    const mainXTo = gsap.quickTo(main, "x", { duration: 0.35, ease: "power3.out" });
    const mainYTo = gsap.quickTo(main, "y", { duration: 0.35, ease: "power3.out" });

    const dotXTo = gsap.quickTo(dot, "x", { duration: 0.1, ease: "power2.out" });
    const dotYTo = gsap.quickTo(dot, "y", { duration: 0.1, ease: "power2.out" });

    // Set initial position out of view
    gsap.set([main, dot], { xPercent: -50, yPercent: -50 });

    const handleMouseMove = (e) => {
      if (!isVisible) setIsVisible(true);
      
      mainXTo(e.clientX);
      mainYTo(e.clientY);

      dotXTo(e.clientX);
      dotYTo(e.clientY);
    };

    const handleMouseLeaveWindow = () => {
      setIsVisible(false);
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      if (!target) return;

      const isInteractive =
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest("a") ||
        target.closest("button") ||
        target.closest(".masonry-item") ||
        target.closest(".glass-panel") ||
        target.classList.contains("glow-btn");

      setIsHovered(!!isInteractive);
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeaveWindow);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeaveWindow);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [isVisible]);

  return (
    <>
      {/* Outer Follower Circle */}
      <div
        ref={mainCursorRef}
        className={`custom-cursor fixed top-0 left-0 w-10 h-10 border border-white/30 rounded-full pointer-events-none z-50 transition-all duration-300 mix-blend-difference flex items-center justify-center ${
          isVisible ? "opacity-100" : "opacity-0"
        } ${isHovered ? "w-16 h-16 border-bugatti-blue-glow/60 bg-bugatti-blue-glow/10" : ""}`}
      />
      {/* Inner Pinpoint Dot */}
      <div
        ref={dotCursorRef}
        className={`custom-cursor fixed top-0 left-0 w-1.5 h-1.5 bg-white rounded-full pointer-events-none z-50 transition-all duration-300 ${
          isVisible ? "opacity-100" : "opacity-0"
        } ${isHovered ? "scale-0" : "scale-100"}`}
      />
    </>
  );
}
