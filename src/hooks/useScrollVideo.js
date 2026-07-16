import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function useScrollVideo(containerRef, videoRef) {
  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;

    if (!video || !container) return;

    let tl;
    let scrollTriggerInstance;

    const initScrollVideo = () => {
      const duration = video.duration;
      if (!duration || isNaN(duration)) return;

      // Reset and pause video
      video.currentTime = 0;
      video.pause();

      // GSAP timeline that scrub-controls currentTime
      tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.8, // Smoothing scrub lag for Apple-like smoothness
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        }
      });

      tl.to(video, {
        currentTime: duration - 0.02, // Avoid overflow buffer errors
        ease: "none",
      });

      scrollTriggerInstance = tl.scrollTrigger;
    };

    // If metadata is already loaded, initialize immediately
    if (video.readyState >= 1) {
      initScrollVideo();
    } else {
      video.addEventListener('loadedmetadata', initScrollVideo);
    }

    // Fallback if video fails to report metadata quickly
    const timeoutId = setTimeout(() => {
      if (!tl && video.duration) {
        initScrollVideo();
      }
    }, 1500);

    return () => {
      clearTimeout(timeoutId);
      if (video) {
        video.removeEventListener('loadedmetadata', initScrollVideo);
      }
      if (scrollTriggerInstance) {
        scrollTriggerInstance.kill();
      }
      if (tl) {
        tl.kill();
      }
    };
  }, [containerRef, videoRef]);
}
