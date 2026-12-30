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
      className="group relative flex flex-col justify-between overflow-hidden rounded-[28px] border-2 border-dashed border-purple-400/60 bg-white/90 p-6 shadow-[0_10px_30px_rgba(15,23,42,0.06)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-blue-600/80 hover:shadow-[0_14px_38px_rgba(112,66,248,0.14)] dark:border-purple-400/50 dark:bg-[#13102b]/80 dark:shadow-none dark:hover:border-blue-500/75 dark:hover:shadow-[0_12px_36px_rgba(112,66,248,0.18)] md:p-7"
    >
      <div>
        {/* Header: simple status pill + target release */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-full border border-purple-400/50 bg-purple-500/10 px-3.5 py-1 text-xs font-medium text-purple-700 dark:border-[#7042f88b] dark:bg-[#7042f81a] dark:text-[#b49bff]">
            Dalam Pengembangan
          </span>

          {project.targetRelease && (
            <span className="rounded-full border border-slate-200 bg-slate-100/80 px-3 py-1 text-xs font-medium text-slate-600 dark:border-white/15 dark:bg-white/[0.04] dark:text-white/65">
              Target: {project.targetRelease}
            </span>
          )}
        </div>

        {/* Title & description */}
        <h3 className="mt-4 text-lg font-bold text-slate-900 transition-colors group-hover:text-purple-700 dark:text-white dark:group-hover:text-blue-500 md:text-xl">
          {project.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm font-light leading-relaxed text-slate-600 dark:text-white/65">
          {project.des}
        </p>

        {/* Current Focus */}
        {project.currentFocus && (
          <div className="mt-4 rounded-2xl border border-purple-200/80 bg-purple-50/70 px-4 py-3 dark:border-white/[0.08] dark:bg-[#0c0a1f]/70">
            <span className="block text-[11px] font-semibold uppercase tracking-wider text-purple-700 dark:text-purple-300/80">
              Fokus Saat Ini
            </span>
            <p className="mt-1 text-xs text-slate-700 dark:text-white/75">
              {project.currentFocus}
            </p>
          </div>
        )}

        {/* Progress bar */}
        <div className="mt-4">
          <div className="mb-1.5 flex items-center justify-between text-xs">
            <span className="text-slate-500 dark:text-white/55">Progres</span>
            <span className="font-semibold text-purple-700 dark:text-[#b49bff]">{progress}%</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-purple-500 to-blue-600 transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Footer: tech icons + View Details */}
      <div className="mt-6 flex items-center justify-between border-t border-slate-200/80 dark:border-white/[0.08] pt-4">
        <div className="flex items-center">
          {project.iconLists.map((icon, i) => (
            <div
              key={icon}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-purple-200/80 bg-slate-900 dark:border-white/[0.2] dark:bg-black"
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

        <span className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500 to-blue-600 bg-clip-text text-xs font-semibold text-transparent md:text-sm">
          Lihat Detail
          <FaArrowRight className="h-3 w-3 text-blue-500 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
};
