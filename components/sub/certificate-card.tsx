"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { FaExternalLinkAlt } from "react-icons/fa";
import { useRef, useState } from "react";

import { CERTIFICATES } from "@/constants";

type CertType = (typeof CERTIFICATES)[number];

interface CertificateCardProps {
  cert: CertType;
  index: number;
}

export const CertificateCard = ({ cert, index }: CertificateCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);
  const [transform, setTransform] = useState("");

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (rafRef.current) return;
    rafRef.current = requestAnimationFrame(() => {
      const card = cardRef.current;
      if (!card) { rafRef.current = 0; return; }
      const rect = card.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const mouseX = e.clientX - centerX;
      const mouseY = e.clientY - centerY;
      const rotateXVal = (mouseY / (rect.height / 2)) * -5;
      const rotateYVal = (mouseX / (rect.width / 2)) * 5;
      setTransform(`perspective(1000px) rotateX(${rotateXVal}deg) rotateY(${rotateYVal}deg) scale3d(1.02, 1.02, 1.02)`);

      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty("--mouse-x", `${x}%`);
      card.style.setProperty("--mouse-y", `${y}%`);
      rafRef.current = 0;
    });
  };

  const handleMouseLeave = () => {
    setTransform("");
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
  };

  return (
    <motion.a
      href={cert.link}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        ease: "easeOut",
      }}
      className="group relative block gpu-layer"
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ transform: transform || "perspective(1000px)", transition: "transform 0.15s ease-out" }}
        className="relative"
      >
        <div className="absolute -inset-[1.5px] rounded-[28px] overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0">
          <div
            className="absolute inset-[-100%] rounded-[28px]"
            style={{
              background: "conic-gradient(from 0deg, #a855f7, #2563eb, #a855f7, #2563eb, #a855f7)",
              animation: "rotate-border 4s linear infinite",
            }}
          />
        </div>

        <div className="relative overflow-hidden rounded-[26px] bg-white border border-slate-200/90 shadow-[0_10px_30px_rgba(15,23,42,0.06)] dark:bg-[#13102b] dark:bg-gradient-to-br dark:from-[#1a1635] dark:via-[#13102b] dark:to-[#0c0a1f] dark:border-white/[0.08] dark:shadow-none group-hover:border-transparent transition-all duration-500 h-full z-10">
          <div className="pointer-events-none absolute inset-0 rounded-[26px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" style={{ background: "radial-gradient(400px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(168, 85, 247, 0.1), transparent 50%)" }} />
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-purple-500/90 to-transparent opacity-80 z-30" />

          <div className="relative z-10 p-5 pb-0">
            <div className="relative w-full">
              <div className="relative bg-purple-50/80 dark:bg-[#16122e] dark:bg-gradient-to-b dark:from-[#1e113a] dark:to-[#16122e] rounded-2xl p-2 border border-purple-200/70 dark:border-white/[0.08] group-hover:border-purple-500/30 transition-all duration-500 shadow-[0_0_20px_rgba(168,85,247,0.08)] group-hover:shadow-[0_0_30px_rgba(168,85,247,0.15)]">
                <div className="relative h-[180px] w-full overflow-hidden rounded-xl bg-slate-100 dark:bg-[#0c0a1f]">
                  <Image src={cert.image} alt={cert.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(max-width: 768px) 90vw, 300px" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent dark:from-[#0c0a1f]/60 dark:via-transparent dark:to-[#0c0a1f]/20" />
                </div>
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 dark:bg-[#1b1436] dark:bg-gradient-to-r dark:from-purple-500/20 dark:to-blue-600/20 border border-purple-400/30 dark:border-purple-400/20 shadow-lg">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400" />
                  <span className="text-[9px] font-bold text-purple-700 dark:text-purple-200 uppercase tracking-widest">Terverifikasi</span>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute top-40 -right-20 w-40 h-40 rounded-full bg-purple-500/8 blur-[60px] group-hover:bg-purple-500/15 transition-all duration-500 pointer-events-none" />
          <div className="absolute bottom-20 -left-20 w-40 h-40 rounded-full bg-blue-600/8 blur-[60px] group-hover:bg-blue-600/15 transition-all duration-500 pointer-events-none" />

          <div className="relative z-10 p-5 pt-7 flex flex-col flex-1">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="relative w-7 h-7 rounded-full overflow-hidden border border-purple-500/40">
                <Image src={cert.icon} alt={cert.issuer} fill className="object-cover" sizes="28px" />
              </div>
              <p className="text-purple-700 dark:text-purple-300/90 text-sm font-bold tracking-wide">{cert.issuer}</p>
              <span className="ml-auto text-slate-400 dark:text-white/45 text-[10px] font-medium">{cert.date}</span>
            </div>

            <h3 className="text-slate-900 dark:text-white font-bold text-[15px] leading-snug mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-700 group-hover:via-indigo-600 group-hover:to-blue-600 dark:group-hover:from-purple-300 dark:group-hover:via-white dark:group-hover:to-blue-400 transition-all duration-500">
              {cert.title}
            </h3>

            <div className="flex items-center gap-2 mb-4">
              <div className="h-px flex-1 bg-gradient-to-r from-purple-500/25 to-transparent" />
              <p className="text-slate-400 dark:text-white/40 text-[10px] font-mono tracking-[0.2em] uppercase">ID {cert.credentialId}</p>
              <div className="h-px flex-1 bg-gradient-to-l from-blue-600/25 to-transparent" />
            </div>

            <div className="flex flex-wrap gap-2 mt-auto">
              {cert.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-[5px] rounded-lg text-[11px] font-bold bg-blue-50/90 border border-blue-200/80 text-blue-700 group-hover:bg-purple-50 group-hover:border-purple-300 group-hover:text-purple-700 dark:bg-white/[0.03] dark:border-white/[0.08] dark:text-blue-400 dark:group-hover:bg-purple-500/15 dark:group-hover:border-purple-500/30 dark:group-hover:text-purple-300 transition-colors duration-300"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-4 flex items-center justify-between">
              <div className="flex items-center gap-2 text-purple-600/0 group-hover:text-purple-700 dark:text-purple-400/0 dark:group-hover:text-purple-400/80 transition-all duration-500">
                <span className="text-xs font-bold tracking-wide uppercase">Verifikasi</span>
                <FaExternalLinkAlt className="w-3 h-3 group-hover:translate-x-1 transition-transform duration-300" />
              </div>
              <div className="flex gap-1 opacity-0 group-hover:opacity-40 transition-opacity duration-500">
                <div className="w-1 h-1 rounded-full bg-purple-400" />
                <div className="w-1 h-1 rounded-full bg-blue-500" />
                <div className="w-1 h-1 rounded-full bg-purple-400" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.a>
  );
};
