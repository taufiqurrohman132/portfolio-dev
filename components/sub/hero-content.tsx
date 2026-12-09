"use client";

import { SparklesIcon } from "@heroicons/react/24/solid";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { FaLocationArrow } from "react-icons/fa6";

import {
  slideInFromLeft,
  slideInFromRight,
  slideInFromTop,
} from "@/lib/motion";
import { MagicButton } from "../ui/magic-button";
import { useRecruiterModal } from "@/context/recruiter-modal-context";

interface HeroContentProps {
  isMobile?: boolean;
}

export const HeroContent = ({ isMobile = false }: HeroContentProps) => {
  const { openModal } = useRecruiterModal();

  // Stagger delays: wider spacing to reduce simultaneous animations
  const delayTop = isMobile ? 0.1 : 0.3;
  const delayHeading = isMobile ? 0.25 : 0.6;
  const delayCta = isMobile ? 0.4 : 0.9;
  const delayImage = isMobile ? 0 : 1.1;

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      className="flex flex-col md:flex-row items-center justify-center px-6 md:px-20 mt-28 md:mt-40 w-full z-[20]"
    >
      <div className="h-full w-full flex flex-col gap-5 justify-center m-auto text-start">
        {/* Welcome Box */}
        <motion.div
          variants={slideInFromTop}
          className="Welcome-box py-[8px] px-[12px] border border-[#7042f88b] opacity-[0.9] inline-flex items-center"
          style={{ willChange: "transform, opacity" }}
        >
          <SparklesIcon className="text-[#b49bff] mr-[10px] h-5 w-5" />
          <h1 className="Welcome-text text-[13px]">
            Developer Android Native &amp; Mobile
          </h1>
        </motion.div>

        {/* Heading */}
        <motion.div
          variants={slideInFromLeft(delayHeading)}
          className="flex flex-col gap-3 mt-4 text-3xl md:text-5xl lg:text-6xl font-bold text-white max-w-[650px] w-auto h-auto"
          style={{ willChange: "transform, opacity" }}
        >
          <span className="text-sm md:text-base font-normal text-gray-300">
            👋 Halo, saya Taufiqur Rohman
          </span>
          <span>
            Membangun{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
              aplikasi Android
            </span>{" "}
            skalabel dengan arsitektur modern.
          </span>
        </motion.div>

        {/* Dual CTAs: Lihat karya saya + Ringkasan Rekruter */}
        <motion.div
          variants={slideInFromLeft(delayCta)}
          className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mt-4 md:mt-8"
          style={{ willChange: "transform, opacity" }}
        >
          <Link href="#projects" className="inline-block">
            <MagicButton
              title="Lihat karya saya"
              icon={<FaLocationArrow />}
              position="right"
              asChild
            />
          </Link>

          <button
            onClick={openModal}
            className="group relative inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-purple-500/40 bg-[#0a0a1a]/80 px-6 text-sm font-semibold text-white shadow-lg shadow-purple-500/10 backdrop-blur-md transition-all duration-300 hover:border-cyan-400 hover:bg-[#0a0a1a] hover:shadow-cyan-500/20 active:scale-95"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span>⚡ Ringkasan Rekruter (15 dtk)</span>
          </button>
        </motion.div>
      </div>

      {/* Desktop only: illustration with lazy loading */}
      {!isMobile && (
        <motion.div
          variants={slideInFromRight(delayImage)}
          className="w-full h-full hidden md:flex justify-center items-center"
          style={{ willChange: "transform, opacity" }}
        >
          <Image
            src="/hero-bg-new.png"
            alt="tech stack icons"
            height={681}
            width={650}
            draggable={false}
            className="select-none"
            priority
          />
        </motion.div>
      )}
    </motion.div>
  );
};
