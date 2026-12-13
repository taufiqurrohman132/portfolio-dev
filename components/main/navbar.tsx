'use client';
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { NAV_LINKS, SOCIALS } from "@/constants";

export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="navbar-glass fixed top-0 z-50 h-[65px] w-full px-4 md:px-10 shadow-lg shadow-[#2A0E61]/50">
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
          <div className="hidden sm:flex font-bold ml-[10px] text-gray-200 text-sm md:text-base">
            Taufiq R
          </div>
        </Link>

        {/* Web Navbar Links */}
        <div className="hidden md:flex items-center justify-center">
          <div className="flex items-center gap-6 border border-[#7042f861] bg-[#0300145e] px-6 py-2 rounded-full text-gray-200 text-sm backdrop-blur-md">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.title}
                href={link.link}
                className="cursor-pointer hover:text-purple-400 transition"
              >
                {link.title}
              </Link>
            ))}
          </div>
        </div>

        {/* Right Action: Social Icons */}
        <div className="flex items-center gap-4">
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
                className="text-gray-300 hover:text-white transition-colors"
              >
                <Icon className="h-5 w-5" />
              </Link>
            ))}
          </div>

          {/* Hamburger Menu (Mobile) */}
          <button
            aria-label="Toggle Mobile Menu"
            className="md:hidden text-white focus:outline-none text-2xl p-1"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-[65px] left-0 w-full bg-[#030014]/95 backdrop-blur-xl border-b border-white/10 p-5 flex flex-col items-center text-gray-300 md:hidden shadow-2xl">
          {/* Links */}
          <div className="flex flex-col items-center gap-4 w-full">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.title}
                href={link.link}
                className="cursor-pointer hover:text-purple-400 transition text-center py-1 text-sm font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.title}
              </Link>
            ))}
          </div>

          {/* Social Icons */}
          <div className="flex justify-center gap-6 mt-5 pt-4 border-t border-white/10 w-full max-w-xs">
            {SOCIALS.map(({ link, name, icon: Icon }) => (
              <Link
                href={link}
                target="_blank"
                rel="noreferrer noopener"
                key={name}
                aria-label={name}
                className="text-gray-300 hover:text-white transition-colors"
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
