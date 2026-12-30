"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

import { LaptopFrame } from "@/components/ui/device-frame";
import { getScreenshots, type Project } from "@/constants";
import { cn } from "@/lib/utils";

type ProjectCarouselProps = {
  project: Project;
};

/** Signed shortest distance from current index, wrapping around the list. */
const wrappedDistance = (i: number, current: number, count: number) => {
  let d = (i - current) % count;
  if (d > count / 2) d -= count;
  if (d < -count / 2) d += count;
  return d;
};

export const ProjectCarousel = ({ project }: ProjectCarouselProps) => {
  const screenshots = getScreenshots(project);
  const count = screenshots.length;

  const [index, setIndex] = useState(0);
  const current = ((index % count) + count) % count;

  const step = useCallback(
    (dir: number) => setIndex((i) => i + dir),
    []
  );

  const goTo = useCallback(
    (i: number) => setIndex(((i % count) + count) % count),
    [count]
  );

  const showControls = count > 1;
  /** Frame mengikuti platform project: web → laptop, mobile → coverflow HP. */
  const isWeb = (project.platform ?? "mobile") === "web";

  const altFor = (i: number) =>
    count > 1
      ? `${project.title} screenshot ${i + 1} of ${count}`
      : project.title;

  return (
    <section
      aria-label="Project screenshots"
      className="mt-10 flex flex-col items-stretch"
    >
      {/* -------- Mobile project: coverflow of 5 phones (no extra frame) -------- */}
      {!isWeb && (
      <motion.div
        className="relative -mx-6 h-[460px] overflow-hidden sm:h-[540px] md:-mx-10 md:h-[600px]"
        drag={showControls ? "x" : false}
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.12}
        dragMomentum={false}
        onDragEnd={(_, info) => {
          if (info.offset.x < -60) step(1);
          else if (info.offset.x > 60) step(-1);
        }}
      >
        {screenshots.map((src, i) => {
          const d = wrappedDistance(i, current, count);
          const absD = Math.abs(d);
          const visible = absD <= 2;
          const isCurrent = d === 0;

          const xOffset =
            d === 0
              ? "0%"
              : d === -1
                ? "-72%"
                : d === 1
                  ? "72%"
                  : d < 0
                    ? "-132%"
                    : "132%";
          const scale = isCurrent ? 1 : absD === 1 ? 0.8 : 0.62;
          const opacity = !visible ? 0 : isCurrent ? 1 : absD === 1 ? 0.72 : 0.4;
          const zIndex = isCurrent ? 30 : absD === 1 ? 20 : absD === 2 ? 10 : 0;

          return (
            <div
              key={`${src}-${i}`}
              style={{ zIndex }}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            >
              <motion.div
                initial={false}
                animate={{
                  x: xOffset,
                  scale,
                  opacity,
                }}
                transition={{ type: "spring", stiffness: 240, damping: 30 }}
                style={{
                  pointerEvents: visible && !isCurrent ? "auto" : "none",
                }}
                className={cn(!isCurrent && "cursor-pointer")}
                onClick={() => {
                  if (!isCurrent) step(d);
                }}
                aria-hidden={!visible}
              >
                <div className="relative h-[400px] w-[200px] sm:h-[490px] sm:w-[245px] md:h-[550px] md:w-[275px]">
                  <Image
                    src={src}
                    alt={altFor(i)}
                    fill
                    sizes="(max-width: 640px) 200px, (max-width: 768px) 245px, 275px"
                    className={cn(
                      "object-contain",
                      isCurrent && "drop-shadow-[0_20px_40px_rgba(0,0,0,0.65)]"
                    )}
                    priority={isCurrent}
                  />
                </div>
              </motion.div>
            </div>
          );
        })}
      </motion.div>
      )}

      {/* -------- Web project: coverflow of laptop frames (3 visible) -------- */}
      {isWeb && (
        <motion.div
          className="relative -mx-6 h-[300px] overflow-hidden sm:h-[440px] md:-mx-10 md:h-[530px]"
          drag={showControls ? "x" : false}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.12}
          dragMomentum={false}
          onDragEnd={(_, info) => {
            if (info.offset.x < -60) step(1);
            else if (info.offset.x > 60) step(-1);
          }}
        >
          {screenshots.map((src, i) => {
            const d = wrappedDistance(i, current, count);
            const visible = Math.abs(d) <= 1;
            const isCurrent = d === 0;

            return (
              <div
                key={`${src}-${i}`}
                style={{ zIndex: isCurrent ? 20 : 10 }}
                className="absolute left-1/2 top-1/2 w-[86%] max-w-3xl -translate-x-1/2 -translate-y-1/2"
              >
                {/* Slide: tengah besar, samping menyusut & menggeser keluar */}
                <motion.div
                  initial={false}
                  animate={{
                    x: isCurrent ? "0%" : d < 0 ? "-88%" : "88%",
                    scale: isCurrent ? 1 : 0.7,
                    opacity: visible ? (isCurrent ? 1 : 0.5) : 0,
                  }}
                  transition={{ type: "spring", stiffness: 240, damping: 30 }}
                  style={{
                    pointerEvents: visible && !isCurrent ? "auto" : "none",
                  }}
                  className={cn(!isCurrent && "cursor-pointer")}
                  onClick={() => {
                    if (!isCurrent) step(d);
                  }}
                  aria-hidden={!visible}
                >
                  <LaptopFrame>
                    <Image
                      src={src}
                      alt={altFor(i)}
                      fill
                      sizes="(max-width: 1152px) 86vw, 768px"
                      className="object-contain"
                      priority={isCurrent}
                    />
                  </LaptopFrame>
                </motion.div>
              </div>
            );
          })}
        </motion.div>
      )}

      {/* Controls — touch-friendly di mobile; dot penuh tetap digunakan di desktop. */}
      {showControls && (
        <div className="mt-5 flex w-full items-center justify-between gap-2.5 sm:mt-6 sm:w-auto sm:flex-none sm:justify-center sm:gap-4">
          <button
            type="button"
            aria-label="Previous screenshot"
            onClick={() => step(-1)}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:border-purple-500/50 hover:bg-purple-500/10 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-600 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f8f7ff] dark:border-white/10 dark:bg-white/5 dark:text-white/60 dark:hover:bg-purple-500/15 dark:hover:text-white dark:focus-visible:ring-purple-400 dark:focus-visible:ring-offset-[#030014]"
          >
            <FaArrowLeft className="h-5 w-5" />
          </button>

          {/* Mobile: indikator ringkas agar jumlah screenshot banyak tidak membungkus/overflow. */}
          <div className="flex min-w-0 flex-1 flex-col items-center gap-2 sm:hidden">
            {count <= 5 ? (
              <div className="flex max-w-full items-center justify-center gap-1.5">
                {screenshots.map((src, i) => (
                  <button
                    key={`${src}-mobile-dot-${i}`}
                    type="button"
                    aria-label={`Go to screenshot ${i + 1}`}
                    aria-current={i === current}
                    onClick={() => goTo(i)}
                    className={cn(
                      "h-2 touch-manipulation rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-600 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f8f7ff] dark:focus-visible:ring-purple-400 dark:focus-visible:ring-offset-[#030014]",
                      i === current
                        ? "w-5 bg-gradient-to-r from-purple-500 to-blue-600"
                        : "w-2 bg-slate-300 hover:bg-slate-400 dark:bg-white/20 dark:hover:bg-white/40"
                    )}
                  />
                ))}
              </div>
            ) : (
              <div
                role="progressbar"
                aria-label="Carousel progress"
                aria-valuemin={1}
                aria-valuemax={count}
                aria-valuenow={current + 1}
                aria-valuetext={`${current + 1} of ${count}`}
                className="h-1.5 w-full max-w-40 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10"
              >
                <span
                  className="block h-full rounded-full bg-gradient-to-r from-purple-500 to-blue-600 transition-[width] duration-300"
                  style={{ width: `max(8px, ${((current + 1) / count) * 100}%)` }}
                />
              </div>
            )}

            <span
              aria-live="polite"
              className="text-[11px] font-medium tabular-nums text-slate-500 dark:text-white/40"
            >
              <span className="text-slate-900 dark:text-white/80">{String(current + 1).padStart(2, "0")}</span>
              <span className="mx-1 text-slate-300 dark:text-white/20">/</span>
              {String(count).padStart(2, "0")}
            </span>
          </div>

          {/* Desktop: semua dot tetap bisa dipilih langsung; counter di bawah seperti mobile. */}
          <div className="hidden min-w-0 flex-col items-center gap-2 sm:flex">
            <div className="flex items-center justify-center gap-2">
              {screenshots.map((src, i) => (
                <button
                  key={`${src}-desktop-dot-${i}`}
                  type="button"
                  aria-label={`Go to screenshot ${i + 1}`}
                  aria-current={i === current}
                  onClick={() => goTo(i)}
                  className={cn(
                    "h-2 touch-manipulation rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-600 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f8f7ff] dark:focus-visible:ring-purple-400 dark:focus-visible:ring-offset-[#030014]",
                    i === current
                      ? "w-6 bg-gradient-to-r from-purple-500 to-blue-600"
                      : "w-2 bg-slate-300 hover:bg-slate-400 dark:bg-white/20 dark:hover:bg-white/40"
                  )}
                />
              ))}
            </div>

            <span className="text-[11px] font-medium tabular-nums text-slate-500 dark:text-white/40">
              <span className="text-slate-900 dark:text-white/80">
                {String(current + 1).padStart(2, "0")}
              </span>
              <span className="mx-1 text-slate-300 dark:text-white/20">/</span>
              {String(count).padStart(2, "0")}
            </span>
          </div>

          <button
            type="button"
            aria-label="Next screenshot"
            onClick={() => step(1)}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:border-blue-600/50 hover:bg-blue-600/10 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f8f7ff] dark:border-white/10 dark:bg-white/5 dark:text-white/60 dark:hover:bg-blue-600/15 dark:hover:text-white dark:focus-visible:ring-blue-400 dark:focus-visible:ring-offset-[#030014]"
          >
            <FaArrowRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </section>
  );
};
