import Image from "next/image";
import Link from "next/link";
import { FaLocationArrow } from "react-icons/fa6";

import { GooglePlayColorIcon } from "@/components/sub/google-play-icon";
import { InDevProjectCard } from "@/components/sub/in-dev-project-card";
import { PinContainer } from "@/components/ui/3d-pin";
import { RECENT_PROJECTS } from "@/constants";

const MONTHS = ["jan", "feb", "mar", "apr", "mei", "jun", "jul", "agu", "sep", "okt", "nov", "des"];

/** Parse tanggal mulai dari label periode, mis. "Jul 2026 – Des 2026" → nilai sortable. */
const startOf = (period?: string) => {
  const m = period?.match(/([A-Za-z]{3})?\s*(\d{4})/);
  if (!m) return 0;
  const month = Math.max(MONTHS.indexOf((m[1] ?? "").toLowerCase()), 0);
  return Number(m[2]) * 12 + month;
};

export const RecentProjects = () => {
  const deployedProjects = RECENT_PROJECTS.filter(
    (project) => project.status !== "in-development"
  ).sort((a, b) => startOf(b.year) - startOf(a.year));
  const inDevProjects = RECENT_PROJECTS.filter(
    (project) => project.status === "in-development"
  );

  return (
    <section id="projects" className="py-20">
      <h1 className="heading text-slate-900 dark:text-white">
        Kumpulan{" "}
        <span className="uppercase font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600 dark:from-purple-400 dark:to-blue-400">projek pilihan</span>
      </h1>

      {/* gap-y-2 + wrapper setinggi card (calc vh + konten) supaya jarak antar card rapat & konstan di semua ukuran layar */}
      <div className=" flex flex-wrap items-center justify-center gap-x-24 gap-y-2 p-4 ">
        {deployedProjects.map(({ id, des, iconLists, img, storeUrl, title, thumbnailPhones, year }) => (
            <div
              key={id}
              className="flex h-[calc(30vh_+_14rem)] w-[90vw] items-center justify-center sm:h-[calc(40vh_+_14rem)] sm:w-[570px] lg:h-[calc(40vh_+_19rem)]"
            >
              <PinContainer
                title="Lihat Detail"
                href={`/projects/${id}`}
                external={false}
              >
                <Link
                  href={`/projects/${id}`}
                  className="block"
                  aria-label={`Lihat detail ${title}`}
                >
                  <div className="relative mb-10 flex h-[30vh] w-[80vw] items-center justify-center overflow-hidden rounded-[22px] bg-[#070a1c] sm:h-[40vh] sm:w-[570px] lg:rounded-[26px]">
                    {/* Shared project thumbnail background */}
                    <Image
                      src="/projects/background-thumbnail/Blue Background.jpg"
                      alt=""
                      fill
                      sizes="(max-width: 640px) 80vw, 570px"
                      className="object-cover"
                    />

                    {storeUrl && (
                      <span className="absolute left-3 top-3 z-20 inline-flex items-center gap-1.5 rounded-full border border-blue-400/60 bg-blue-600/95 px-3.5 py-1.5 text-xs font-semibold text-white shadow-lg shadow-blue-600/30 backdrop-blur-sm sm:text-[13px]">
                        <GooglePlayColorIcon className="h-3.5 w-3.5" />
                        Published · Play Store
                      </span>
                    )}

                    {year && (
                      <span className="absolute right-3 top-3 z-20 rounded-full border border-purple-400/40 bg-black/60 px-4 py-1.5 text-sm font-semibold text-purple-100 backdrop-blur-sm sm:text-[15px]">
                        {year}
                      </span>
                    )}

                    {/* Centered dual phone mockups when provided, otherwise a centered tilted preview */}
                    {thumbnailPhones && thumbnailPhones.length > 0 ? (
                      <div className="relative z-10 flex h-full w-full items-end justify-center px-4">
                        {thumbnailPhones[0] && (
                          <div className="relative -mr-10 h-[94%] w-[46%] sm:-mr-14 sm:w-[44%]">
                            <Image
                              src={thumbnailPhones[0]}
                              alt={`${title} preview 1`}
                              fill
                              sizes="(max-width: 640px) 180px, 260px"
                              className="object-contain object-bottom drop-shadow-[0_18px_36px_rgba(0,0,0,0.75)]"
                            />
                          </div>
                        )}
                        {thumbnailPhones[1] && (
                          <div className="relative z-10 h-[98%] w-[48%] sm:w-[46%]">
                            <Image
                              src={thumbnailPhones[1]}
                              alt={`${title} preview 2`}
                              fill
                              sizes="(max-width: 640px) 190px, 280px"
                              className="object-contain object-bottom drop-shadow-[0_20px_40px_rgba(0,0,0,0.8)]"
                            />
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="relative z-10 flex h-full w-full items-center justify-center px-6 sm:px-10">
                        <div className="relative aspect-[16/10] w-[84%] -rotate-2 overflow-hidden rounded-xl border border-white/20 bg-[#0c0a1f] shadow-[0_20px_45px_rgba(0,0,0,0.7)] transition-transform duration-300 group-hover/pin:rotate-0">
                          <Image
                            src={img}
                            alt={title}
                            fill
                            sizes="(max-width: 640px) 260px, 460px"
                            className="object-cover object-top"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  <div>
                    <h1 className="line-clamp-1 text-base font-bold text-slate-900 dark:text-white md:text-xl lg:text-2xl">
                      {title}
                    </h1>

                    <p className="mt-1.5 line-clamp-2 text-sm font-light text-slate-600 dark:text-[#BEC1DD] lg:text-xl lg:font-normal">
                      {des}
                    </p>
                  </div>
                </Link>

                <div className="mb-3 mt-7 flex items-center justify-between">
                  <div className="flex items-center">
                    {iconLists.map((icon, i) => (
                      <div
                        key={icon}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-purple-200/80 bg-slate-900 dark:border-white/[0.2] dark:bg-black lg:h-10 lg:w-10"
                        style={{
                          transform: `translateX(-${5 * i * 2}px)`,
                        }}
                      >
                        <Image
                          height={40}
                          width={40}
                          src={icon}
                          alt={icon}
                          className="p-2"
                        />
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-center">
                    <Link
                      href={`/projects/${id}`}
                      className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600 dark:from-purple-400 dark:to-blue-400 md:text-xs lg:text-xl"
                    >
                      Lihat Detail
                    </Link>

                    <FaLocationArrow className="ms-3 " color="hsl(264, 100%, 50%)" />
                  </div>
                </div>
              </PinContainer>
            </div>
          ))}
      </div>

      {/* Currently in Development — dashed-border cards matching the purple/cyan theme */}
      {inDevProjects.length > 0 && (
        <div className="mx-auto mt-20 max-w-6xl px-4 md:px-10">
          <div className="mb-10 flex flex-col items-center text-center">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white md:text-3xl">
              Sedang dalam{" "}
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 dark:from-purple-400 dark:to-blue-400 bg-clip-text text-transparent">
                Pengembangan
              </span>
            </h2>
            <p className="mt-2 max-w-xl text-sm text-slate-600 dark:text-white/55">
              Projek yang sedang dibangun dan disempurnakan sebelum rilis.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {inDevProjects.map((project) => (
              <InDevProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
};
