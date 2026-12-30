"use client";

import { useEffect, useRef, useState } from "react";

type DemoVideoProps = {
  src: string;
  width?: number;
  height?: number;
};

/**
 * Video demo dengan:
 * - overlay tombol play/pause di tengah (gaya YouTube)
 * - auto-pause saat keluar viewport, auto-resume bila sebelumnya sedang diputar
 */
export const DemoVideo = ({ src, width = 4066, height = 2160 }: DemoVideoProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  // true bila video sedang diputar user (belum dipause manual / otomatis oleh viewport)
  const wantsPlayRef = useRef(false);
  const [playing, setPlaying] = useState(false);
  // Overlay muncul sesaat setiap kali status berubah, lalu memudar
  const [flash, setFlash] = useState(false);
  const flashTimer = useRef<ReturnType<typeof setTimeout>>();

  const showFlash = () => {
    setFlash(true);
    clearTimeout(flashTimer.current);
    flashTimer.current = setTimeout(() => setFlash(false), 700);
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          if (!video.paused) {
            wantsPlayRef.current = true;
            video.pause();
          }
        } else if (wantsPlayRef.current) {
          wantsPlayRef.current = false;
          video.play().catch(() => {});
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(video);

    return () => {
      observer.disconnect();
      clearTimeout(flashTimer.current);
    };
  }, []);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    wantsPlayRef.current = false;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  const visible = !playing || flash;

  return (
    <div className="relative">
      <video
        ref={videoRef}
        src={src}
        playsInline
        preload="metadata"
        width={width}
        height={height}
        controls
        onPlay={() => {
          setPlaying(true);
          showFlash();
        }}
        onPause={() => {
          setPlaying(false);
          showFlash();
        }}
        onEnded={() => setPlaying(false)}
        className="block h-auto w-full"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Jeda video" : "Putar video"}
        className={`absolute left-1/2 top-[45%] flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-black/35 text-white shadow-lg backdrop-blur-sm transition-all duration-300 hover:bg-black/55 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 sm:h-28 sm:w-28 ${
          visible ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        {playing ? (
          <svg viewBox="0 0 24 24" className="h-9 w-9 sm:h-14 sm:w-14" fill="currentColor" aria-hidden="true">
            <rect x="6" y="5" width="4" height="14" rx="1" />
            <rect x="14" y="5" width="4" height="14" rx="1" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" className="ml-1 h-9 w-9 sm:h-14 sm:w-14" fill="currentColor" aria-hidden="true">
            <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14z" />
          </svg>
        )}
      </button>
    </div>
  );
};
