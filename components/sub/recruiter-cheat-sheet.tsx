"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaCheck,
  FaCopy,
  FaDownload,
  FaEnvelope,
  FaExternalLinkAlt,
  FaTimes,
  FaGraduationCap,
  FaBriefcase,
  FaStar,
  FaCertificate,
} from "react-icons/fa";
import { RxGithubLogo, RxLinkedinLogo } from "react-icons/rx";

interface RecruiterCheatSheetProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RecruiterCheatSheet = ({
  isOpen,
  onClose,
}: RecruiterCheatSheetProps) => {
  const [copied, setCopied] = useState(false);
  const email = "taufiqurrohman132132@gmail.com";

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const coreSkills = [
    "Kotlin",
    "Jetpack Compose",
    "Clean Architecture",
    "MVVM",
    "Paging 3",
    "Room DB",
    "Retrofit",
    "Coroutines & Flow",
    "Hilt / Dagger",
    "Unit & Espresso Tests",
    "Flutter / Dart",
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#030014]/85 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="relative w-full max-w-2xl rounded-2xl md:rounded-3xl border border-purple-500/30 bg-[#0a0a1a]/95 p-6 sm:p-8 shadow-[0_0_50px_-10px_rgba(112,66,248,0.35)] backdrop-blur-xl z-10 max-h-[90vh] overflow-y-auto custom-scrollbar"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              aria-label="Tutup modal"
              className="absolute top-5 right-5 p-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
            >
              <FaTimes className="w-5 h-5" />
            </button>

            {/* Header: Profile & Status */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 border-b border-white/10 pb-6">
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border-2 border-purple-500/50 shadow-lg shadow-purple-500/20 flex-shrink-0">
                <Image
                  src="/profile/profile.webp"
                  alt="Taufiqur Rohman"
                  fill
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col items-center sm:items-start text-center sm:text-left flex-1">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold mb-2">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                  </span>
                  Siap Bekerja (Full-time / Remote / Hybrid)
                </div>

                <h2 className="text-2xl sm:text-3xl font-bold text-white">
                  Taufiqur Rohman
                </h2>
                <p className="text-sm sm:text-base font-medium text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 mt-0.5">
                  Developer Android Native &amp; Mobile
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  📍 Indonesia • Bahasa Indonesia &amp; Inggris
                </p>
              </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-5">
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.08] flex flex-col">
                <span className="flex items-center gap-1.5 text-xs text-purple-400 font-semibold mb-1">
                  <FaGraduationCap className="w-3.5 h-3.5" /> Pendidikan
                </span>
                <span className="text-xs font-bold text-white">IDCamp Mahir</span>
                <span className="text-[11px] text-gray-400">Indosat &amp; Dicoding</span>
              </div>

              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.08] flex flex-col">
                <span className="flex items-center gap-1.5 text-xs text-cyan-400 font-semibold mb-1">
                  <FaBriefcase className="w-3.5 h-3.5" /> Magang
                </span>
                <span className="text-xs font-bold text-white">PT Tekno SD</span>
                <span className="text-[11px] text-gray-400">Android Intern</span>
              </div>

              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.08] flex flex-col">
                <span className="flex items-center gap-1.5 text-xs text-amber-400 font-semibold mb-1">
                  <FaStar className="w-3.5 h-3.5" /> Nilai Kode
                </span>
                <span className="text-xs font-bold text-white">Bintang 5</span>
                <span className="text-[11px] text-gray-400">Submission IDCamp</span>
              </div>

              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.08] flex flex-col">
                <span className="flex items-center gap-1.5 text-xs text-emerald-400 font-semibold mb-1">
                  <FaCertificate className="w-3.5 h-3.5" /> Sertifikasi
                </span>
                <span className="text-xs font-bold text-white">9+ Sertifikat</span>
                <span className="text-[11px] text-gray-400">ID Terverifikasi</span>
              </div>
            </div>

            {/* Core Tech Stack */}
            <div className="mb-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2.5">
                Tech Stack Utama
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {coreSkills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-lg text-xs font-medium text-gray-200 bg-white/5 border border-white/10"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Key Elevator Pitch Highlights */}
            <div className="mb-6">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2.5">
                Poin Unggulan (Ringkasan Rekrutmen)
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1 font-bold">✔</span>
                  <span>
                    <strong>Arsitektur Offline-First:</strong> Berpengalaman membangun aplikasi reaktif dengan <strong>Paging 3 + RemoteMediator</strong> dan cache <strong>Room DB</strong> untuk pengalaman offline yang mulus.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400 mt-1 font-bold">✔</span>
                  <span>
                    <strong>Keamanan &amp; Performa Nyata:</strong> Mengimplementasikan <strong>SSL Pinning</strong>, Firebase Remote Config, dan pemantauan latensi jaringan real-time di PT Teknologi Sunan Drajat.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-400 mt-1 font-bold">✔</span>
                  <span>
                    <strong>Terbiasa Pengujian Terstruktur:</strong> Unit Testing (JUnit) &amp; UI Automation Testing (Espresso) pada alur pengguna utama untuk menjaga stabilitas aplikasi.
                  </span>
                </li>
              </ul>
            </div>

            {/* Quick Action Toolbar */}
            <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  onClick={handleCopyEmail}
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs sm:text-sm font-semibold transition-all shadow-md shadow-purple-600/30"
                >
                  {copied ? (
                    <>
                      <FaCheck className="text-emerald-300" /> Email Disalin!
                    </>
                  ) : (
                    <>
                      <FaCopy /> Salin Email
                    </>
                  )}
                </button>

                <a
                  href="/cv-taufiqurrohman.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs sm:text-sm font-semibold transition-all"
                >
                  <FaDownload /> Lihat CV
                </a>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto justify-center sm:justify-end">
                <a
                  href="https://linkedin.com/in/taufiqurrohman132"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 hover:text-white transition-all"
                  aria-label="LinkedIn"
                  title="Visit LinkedIn"
                >
                  <RxLinkedinLogo className="w-5 h-5" />
                </a>

                <a
                  href="https://github.com/taufiqurrohman132"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 hover:text-white transition-all"
                  aria-label="GitHub"
                  title="Visit GitHub"
                >
                  <RxGithubLogo className="w-5 h-5" />
                </a>

                <a
                  href={`mailto:${email}`}
                  className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 hover:text-white transition-all"
                  aria-label="Send Email"
                  title="Send Direct Email"
                >
                  <FaEnvelope className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
