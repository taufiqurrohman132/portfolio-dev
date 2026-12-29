'use client';
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MoonIcon, SunIcon } from "@heroicons/react/24/outline";

import { NAV_LINKS, SOCIALS } from "@/constants";
import { useTheme } from "@/context/theme-context";

export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div className="navbar-glass fixed top-0 z-50 h-[65px] w-full px-4 md:px-10 shadow-sm shadow-purple-900/5 dark:shadow-lg dark:shadow-[#2A0E61]/50 transition-colors duration-300">
      {/* Navbar Container */}
      <div className="w-full h-full flex items-center justify-between m-auto px-[10px]">
        {/* Logo + Name */}
        <Link
          href="#about-me"
          className="flex items-center"
        >
          <Image
            src="/logo.png"
            alt="Logo"
            width={45}
            height={45}
            draggable={false}
            className="h-[45px] w-[45px] cursor-pointer"
          />
          <div className="hidden sm:flex font-bold ml-[10px] text-slate-900 dark:text-gray-200 text-sm md:text-base">
            Taufiq R
          </div>
        </Link>

        {/* Web Navbar Links */}
        <div className="hidden md:flex items-center justify-center">
          <div className="flex items-center gap-6 border border-purple-300/70 bg-white/80 dark:border-[#7042f861] dark:bg-[#0300145e] px-6 py-2 rounded-full text-slate-700 dark:text-gray-200 text-sm backdrop-blur-md transition-colors">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.title}
                href={link.link}
                className="cursor-pointer hover:text-purple-600 dark:hover:text-purple-400 transition"
              >
                {link.title}
              </Link>
            ))}
          </div>
        </div>

        {/* Right Action: Social Icons + Theme Toggle */}
        <div className="flex items-center gap-3 sm:gap-4">
          {/* Social Icons (Desktop only) */}
          <div className="hidden lg:flex flex-row items-center gap-4">
            {SOCIALS.map(({ link, name, icon: Icon }) => (
              <Link
                href={link}
                target="_blank"
                rel="noreferrer noopener"
                key={name}
                aria-label={name}
                title={name}
                className="text-slate-600 hover:text-slate-950 dark:text-gray-300 dark:hover:text-white transition-colors"
              >
                <Icon className="h-5 w-5" />
              </Link>
            ))}
          </div>

          {/* Theme Toggle Button */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Ganti ke mode terang" : "Ganti ke mode gelap"}
            title={isDark ? "Mode Terang" : "Mode Gelap"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-purple-300/70 bg-white/80 text-slate-700 hover:border-purple-500 hover:text-purple-700 dark:border-white/15 dark:bg-white/5 dark:text-gray-200 dark:hover:border-purple-400/60 dark:hover:text-white transition-colors"
          >
            {isDark ? (
              <SunIcon className="h-5 w-5 text-amber-300" />
            ) : (
              <MoonIcon className="h-5 w-5 text-purple-700" />
            )}
          </button>

          {/* Hamburger Menu (Mobile) */}
          <button
            aria-label="Toggle Mobile Menu"
            className="md:hidden text-slate-900 dark:text-white focus:outline-none text-2xl p-1"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-[65px] left-0 w-full bg-white/95 dark:bg-[#030014]/95 backdrop-blur-xl border-b border-slate-200 dark:border-white/10 p-5 flex flex-col items-center text-slate-700 dark:text-gray-300 md:hidden shadow-2xl">
          {/* Links */}
          <div className="flex flex-col items-center gap-4 w-full">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.title}
                href={link.link}
                className="cursor-pointer hover:text-purple-600 dark:hover:text-purple-400 transition text-center py-1 text-sm font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.title}
              </Link>
            ))}
          </div>

          {/* Social Icons */}
          <div className="flex justify-center gap-6 mt-5 pt-4 border-t border-slate-200 dark:border-white/10 w-full max-w-xs">
            {SOCIALS.map(({ link, name, icon: Icon }) => (
              <Link
                href={link}
                target="_blank"
                rel="noreferrer noopener"
                key={name}
                aria-label={name}
                className="text-slate-600 hover:text-slate-950 dark:text-gray-300 dark:hover:text-white transition-colors"
              >
                <Icon className="h-6 w-6" />
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
