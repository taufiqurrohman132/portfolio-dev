import Image from "next/image";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa6";

import type { Project } from "@/constants";

type InDevProjectCardProps = {
  project: Project;
};

/**
 * Card for projects currently in development.
 * Uses the same purple/cyan cosmic palette with a thick dashed border and rounded-3xl shape
 * to distinguish WIP builds from completed 3D-Pin cards.
 */
export const InDevProjectCard = ({ project }: InDevProjectCardProps) => {
  const progress = Math.min(100, Math.max(0, project.progress ?? 0));

  return (
    <Link
      href={`/projects/${project.id}`}
      aria-label={`Lihat detail ${project.title}`}
      className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border-2 border-dashed border-purple-400/50 bg-[#13102b]/80 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/75 hover:shadow-[0_12px_36px_rgba(112,66,248,0.18)] md:p-7"
    >
      <div>
        {/* Header: simple status pill + target release */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-full border border-[#7042f88b] bg-[#7042f81a] px-3.5 py-1 text-xs font-medium text-[#b49bff]">
            Dalam Pengembangan
          </span>

          {project.targetRelease && (
            <span className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-xs font-medium text-white/65">
              Target: {project.targetRelease}
            </span>
          )}
        </div>

        {/* Title & description */}
        <h3 className="mt-4 text-lg font-bold text-white transition-colors group-hover:text-cyan-300 md:text-xl">
          {project.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm font-light leading-relaxed text-white/65">
          {project.des}
        </p>

        {/* Current Focus */}
        {project.currentFocus && (
          <div className="mt-4 rounded-2xl border border-white/[0.08] bg-[#0c0a1f]/70 px-4 py-3">
            <span className="block text-[11px] font-semibold uppercase tracking-wider text-purple-300/80">
              Fokus Saat Ini
            </span>
            <p className="mt-1 text-xs text-white/75">
              {project.currentFocus}
            </p>
          </div>
        )}

        {/* Progress bar */}
        <div className="mt-4">
          <div className="mb-1.5 flex items-center justify-between text-xs">
            <span className="text-white/55">Progres</span>
            <span className="font-semibold text-[#b49bff]">{progress}%</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Footer: tech icons + View Details */}
      <div className="mt-6 flex items-center justify-between border-t border-white/[0.08] pt-4">
        <div className="flex items-center">
          {project.iconLists.map((icon, i) => (
            <div
              key={icon}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.2] bg-black"
              style={{
                transform: `translateX(-${5 * i * 2}px)`,
              }}
            >
              <Image
                height={32}
                width={32}
                src={icon}
                alt={icon}
                className="p-1.5"
              />
            </div>
          ))}
        </div>

        <span className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500 to-cyan-500 bg-clip-text text-xs font-semibold text-transparent md:text-sm">
          Lihat Detail
          <FaArrowRight className="h-3 w-3 text-cyan-400 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
};
