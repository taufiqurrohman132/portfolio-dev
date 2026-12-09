"use client";

import { useCallback, useEffect, useRef } from "react";

import { cn } from "@/lib/utils";

type AccentColor = "purple" | "cyan" | "amber" | "emerald" | "none";

type SpatialGlassCardProps = {
  children: React.ReactNode;
  className?: string;
  accent?: AccentColor;
  /** Enables interactive 3D CSS perspective tilt on fine-pointer devices. */
  tilt?: boolean;
  /** Enables subtle cursor-tracking radial glass spotlight. */
  spotlight?: boolean;
  as?: "div" | "section" | "aside";
};

const ACCENT_LINE: Record<AccentColor, string> = {
  purple: "via-purple-400/80",
  cyan: "via-cyan-400/80",
  amber: "via-amber-400/75",
  emerald: "via-emerald-400/75",
  none: "via-white/20",
};

/**
 * Modular weightless glassmorphism card with optional 3D CSS perspective tilt
 * and cursor-tracking specular spotlight. Respects reduced-motion preferences
 * and avoids React re-renders during pointer movement.
 */
export const SpatialGlassCard = ({
  children,
  className,
  accent = "purple",
  tilt = false,
  spotlight = true,
  as: Tag = "div",
}: SpatialGlassCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const canAnimateRef = useRef(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    canAnimateRef.current = !reduced && finePointer;
  }, []);

  const handlePointerEnter = useCallback(() => {
    if (!canAnimateRef.current || !cardRef.current) return;
    if (tilt) {
      cardRef.current.style.willChange = "transform";
    }
    if (spotlight && glowRef.current) {
      glowRef.current.style.opacity = "1";
    }
  }, [tilt, spotlight]);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!canAnimateRef.current || !cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      if (spotlight && glowRef.current) {
        glowRef.current.style.background = `radial-gradient(320px circle at ${x}px ${y}px, rgba(168, 85, 247, 0.14), rgba(34, 211, 238, 0.06) 45%, transparent 75%)`;
      }

      if (tilt) {
        const px = (x / rect.width - 0.5) * 2;
        const py = (y / rect.height - 0.5) * 2;
        const rotateY = px * 4.5;
        const rotateX = -py * 4.5;
        cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(0, -3px, 0)`;
      }
    },
    [tilt, spotlight]
  );

  const handlePointerLeave = useCallback(() => {
    if (spotlight && glowRef.current) {
      glowRef.current.style.opacity = "0";
    }
    if (tilt && cardRef.current) {
      cardRef.current.style.transform =
        "perspective(1000px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)";
      cardRef.current.style.willChange = "auto";
    }
  }, [tilt, spotlight]);

  return (
    <Tag
      ref={cardRef}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn(
        "relative overflow-hidden rounded-[26px] border border-white/[0.1] bg-gradient-to-br from-[#191436]/75 via-[#110d27]/70 to-[#0a081b]/80 backdrop-blur-xl",
        "shadow-[0_24px_60px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.08)]",
        tilt && "transition-transform duration-200 ease-out",
        className
      )}
    >
      {/* Specular top edge highlight */}
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent to-transparent",
          ACCENT_LINE[accent]
        )}
      />

      {/* Cursor-tracking glass spotlight */}
      {spotlight && (
        <div
          ref={glowRef}
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
        />
      )}

      <div className="relative z-10">{children}</div>
    </Tag>
  );
};
