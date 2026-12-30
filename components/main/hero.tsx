"use client";

import { useEffect, useRef, useState } from "react";
import { HeroContent } from "@/components/sub/hero-content";

export const Hero = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Pause video when offscreen to save GPU
  useEffect(() => {
    if (isMobile) return; // No video on mobile
    const video = videoRef.current;
    const section = sectionRef.current;
    if (!video || !section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [isMobile]);

  return (
    <div ref={sectionRef} className="relative flex flex-col h-full w-full">
      {/* Desktop: video background (real blackhole in both light & dark) | Mobile: lightweight gradient */}
      {!isMobile ? (
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="metadata"
          className="absolute top-[-300px] left-0 w-full h-full object-cover -z-20 gpu-layer opacity-80 mix-blend-multiply [filter:brightness(0.92)_contrast(1.2)_invert(1)_hue-rotate(180deg)] dark:opacity-100 dark:mix-blend-normal dark:[filter:none]"
          style={{
            transform: "scaleY(-1)",
          }}
        >
          <source src="/videos/blackhole.webm" type="video/webm" />
        </video>
      ) : (
        <div className="absolute inset-0 -z-20 bg-gradient-to-b from-purple-100/70 via-[#f8f7ff] to-[#f8f7ff] dark:from-[#0a0a1a] dark:via-[#030014] dark:to-[#030014]" />
      )}

      <HeroContent isMobile={isMobile} />
    </div>
  );
};
