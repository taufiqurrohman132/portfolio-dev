"use client";

import { useEffect, useState } from "react";

export const ScrollToTop = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      aria-label="Kembali ke atas"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      style={{ right: "max(1rem, calc(50vw - 36rem - 4.5rem))" }}
      className={`group fixed bottom-8 z-50 h-14 w-14 rounded-full transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 ${
        show
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      {/* Shadow gradient */}
      <span
        aria-hidden="true"
        className="absolute inset-0 translate-y-2 rounded-full bg-gradient-to-br from-[#7042f8] to-cyan-400 opacity-60 blur-xl transition-opacity duration-300 group-hover:opacity-90"
      />
      {/* Solid gradient button */}
      <span className="relative flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-[#7042f8] to-cyan-500 text-white">
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 19V5M5 12l7-7 7 7" />
        </svg>
      </span>
    </button>
  );
};
