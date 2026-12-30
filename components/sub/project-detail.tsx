"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  FaArrowLeft,
  FaArrowRight,
  FaChartLine,
  FaClock,
  FaCode,
  FaDatabase,
  FaDownload,
  FaExternalLinkAlt,
  FaLayerGroup,
  FaNetworkWired,
  FaShieldAlt,
  FaTachometerAlt,
  FaWallet,
} from "react-icons/fa";
import { RxGithubLogo } from "react-icons/rx";

import { ActionButton } from "@/components/sub/action-button";
import { GooglePlayColorIcon } from "@/components/sub/google-play-icon";
import { ProjectCarousel } from "@/components/sub/project-carousel";
import { DemoVideo } from "@/components/sub/demo-video";
import { ScrollToTop } from "@/components/sub/scroll-to-top";
import { TabletFrame } from "@/components/ui/device-frame";
import { RECENT_PROJECTS, type Project } from "@/constants";
import { formatCount, timeAgo } from "@/lib/format";
import type { RepoData } from "@/lib/github";
import { textVariant } from "@/src/utils/motion";

type ProjectDetailProps = {
  project: Project;
  repo: RepoData | null;
};

/* ---------------------------------- bits --------------------------------- */

const PROBLEM_ICONS = {
  wallet: FaWallet,
  chart: FaChartLine,
  clock: FaClock,
  shield: FaShieldAlt,
} as const;

const ArchitectureDiagram = ({
  isWeb,
  flow,
  dataSources: customSources,
}: {
  isWeb: boolean;
  flow?: { name: string; sub: string }[];
  dataSources?: { name: string; sub: string }[];
}) => {
  const defaultLayers = isWeb
    ? [
        { name: "UI / Pages", sub: "Komponen & Interaksi Pengguna" },
        { name: "State & Hooks", sub: "Manajemen State Reaktif" },
        { name: "Domain / UseCase", sub: "Aturan & Logika Bisnis" },
        { name: "Repository", sub: "Abstraksi Sumber Data" },
      ]
    : [
        { name: "UI Layer", sub: "Jetpack Compose / View" },
        { name: "ViewModel", sub: "StateFlow & UI State" },
        { name: "Domain / UseCase", sub: "Logika Bisnis Terisolasi" },
        { name: "Repository", sub: "Single Source of Truth" },
      ];

  const layers = flow && flow.length > 0 ? flow : defaultLayers;

  const defaultSources = isWeb
    ? [
        { name: "Database / Cache", sub: "Persistensi Lokal" },
        { name: "REST / GraphQL API", sub: "Layanan Jaringan" },
      ]
    : [
        { name: "Room Database", sub: "Local SQLite Offline" },
        { name: "Retrofit / API", sub: "Coroutines Async" },
      ];

  const dataSources =
    customSources && customSources.length > 0 ? customSources : defaultSources;

  return (
    <div className="rounded-3xl border border-purple-200/80 bg-white/95 p-6 shadow-[0_14px_40px_rgba(15,23,42,0.08)] dark:border-[#7042f8]/35 dark:bg-gradient-to-br dark:from-[#1b1140]/90 dark:via-[#0e0924]/95 dark:to-[#061826]/90 dark:shadow-[0_24px_70px_rgba(0,0,0,0.6),0_0_50px_rgba(112,66,248,0.18)] backdrop-blur-md sm:p-8">
      <div className="mb-6 flex items-center justify-between">
        <span className="text-xs font-medium uppercase tracking-wider text-blue-700 dark:text-blue-500">
          Alur Data & Layer
        </span>
        <span className="rounded-full border border-purple-300 bg-purple-100/80 px-3 py-0.5 text-[11px] font-medium text-purple-800 dark:border-[#7042f88b] dark:bg-[#7042f829] dark:text-purple-200">
          {flow && flow.length > 0 ? "Layered Architecture" : "Clean Architecture"}
        </span>
      </div>

      <div className="flex flex-col items-center">
        {layers.map((layer) => (
          <div key={layer.name} className="flex w-full flex-col items-center">
            <div className="w-full rounded-2xl border border-slate-200 bg-slate-50/90 px-4 py-3 text-center transition-colors hover:border-purple-400 dark:border-white/15 dark:bg-white/[0.05] dark:hover:border-[#7042f88b]">
              <p className="text-sm font-semibold text-slate-900 dark:text-white">{layer.name}</p>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-zinc-400">{layer.sub}</p>
            </div>
            <div className="flex flex-col items-center py-1">
              <div className="h-4 w-px bg-gradient-to-b from-[#7042f8] to-blue-600 dark:to-blue-500" />
              <span className="text-[10px] leading-none text-blue-600 dark:text-blue-500">▼</span>
            </div>
          </div>
        ))}

        {/* Split connector to Data Sources */}
        <div className="grid w-full grid-cols-2 gap-3">
          {dataSources.map((src) => (
            <div
              key={src.name}
              className="rounded-2xl border border-blue-600/30 bg-blue-50/80 px-3 py-3 text-center dark:border-blue-500/25 dark:bg-blue-600/[0.06]"
            >
              <p className="text-xs font-semibold text-blue-800 dark:text-blue-200 sm:text-sm">
                {src.name}
              </p>
              <p className="mt-0.5 text-[11px] text-slate-500 dark:text-zinc-400">{src.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* -------------------------------- component ------------------------------- */

export const ProjectDetail = ({ project, repo }: ProjectDetailProps) => {
  const rootRef = useRef<HTMLElement>(null);

  const index = RECENT_PROJECTS.findIndex((p) => p.id === project.id);
  const prev = index > 0 ? RECENT_PROJECTS[index - 1] : null;
  const next =
    index >= 0 && index < RECENT_PROJECTS.length - 1
      ? RECENT_PROJECTS[index + 1]
      : null;

  const hasSource = Boolean(project.sourceCode);
  const rawDemoLink = project.link ?? repo?.homepage ?? null;
  const demoLink =
    rawDemoLink && rawDemoLink !== project.sourceCode ? rawDemoLink : null;

  const topics =
    repo && repo.topics.length > 0 ? repo.topics : (project.tags ?? []);

  const hasLive = repo !== null;
  const isWeb = (project.platform ?? "mobile") === "web";
  // Optional fields: add them to your Project type / constants when ready.
  const extra = project as Project & { appIcon?: string; platformLabel?: string };
  const platformLabel = extra.platformLabel ?? (isWeb ? "Web App" : "Mobile App");
  const challenge = (project.biggestChallenge ?? {}) as NonNullable<
    Project["biggestChallenge"]
  > & { result?: string; cause?: string };

  const archItems = project.architecture
    ? [
        {
          icon: <FaLayerGroup className="h-5 w-5" />,
          title: project.architecture.labels?.[0] ?? "Arsitektur Kode",
          description: project.architecture.codePattern,
        },
        {
          icon: <FaDatabase className="h-5 w-5" />,
          title: project.architecture.labels?.[1] ?? "Local Storage & Offline",
          description: project.architecture.localStorage,
        },
        {
          icon: <FaNetworkWired className="h-5 w-5" />,
          title: project.architecture.labels?.[2] ?? "Networking & API",
          description: project.architecture.networking,
        },
        {
          icon: <FaTachometerAlt className="h-5 w-5" />,
          title: project.architecture.labels?.[3] ?? "Optimasi & Memori",
          description: project.architecture.optimization,
        },
      ]
    : [];

  const repoStats = [
    ...(hasLive && repo.stars > 0 ? [`${formatCount(repo.stars)} stars`] : []),
    ...(hasLive && repo.forks > 0 ? [`${formatCount(repo.forks)} forks`] : []),
    ...(hasLive && repo.language ? [repo.language] : []),
    ...(hasLive && repo.license ? [repo.license] : []),
    ...(hasLive ? [`Diperbarui ${timeAgo(repo.lastPush)}`] : []),
  ];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>(".js-case-section").forEach((section) => {
          gsap.from(section, {
            y: 32,
            opacity: 0,
            duration: 0.7,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: section,
              start: "top 86%",
              once: true,
            },
          });
        });

        gsap.utils.toArray<HTMLElement>(".js-stagger-grid").forEach((grid) => {
          const items = grid.querySelectorAll(".js-stagger-item");
          if (items.length === 0) return;
          gsap.from(items, {
            y: 22,
            opacity: 0,
            duration: 0.55,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: grid,
              start: "top 86%",
              once: true,
            },
          });
        });
      }, rootRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [project.id]);

  return (
    <main ref={rootRef} className="relative w-full overflow-x-clip pb-24 pt-28">
      {/* ------------------------------------------------------------------ */}
      {/* TOP: Back + Header + Carousel + Action Buttons (KEPT INTACT)        */}
      {/* ------------------------------------------------------------------ */}
      <div className="mx-auto w-full max-w-6xl px-6 md:px-10">
        {/* Back */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Link
            href="/#projects"
            className="group -ml-2 inline-flex items-center gap-2 rounded-lg px-2 py-1 text-sm text-slate-600 transition hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-600 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f8f7ff] dark:text-white/60 dark:hover:text-white dark:focus-visible:ring-purple-400 dark:focus-visible:ring-offset-[#030014]"
          >
            <FaArrowLeft className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
            Kembali ke projek
          </Link>
        </motion.div>

        {/* Header */}
        <motion.div
          variants={textVariant(0.1)}
          initial="hidden"
          animate="show"
          className="mt-8 text-center"
        >
          {project.status === "in-development" && (
            <div className="mb-5 flex justify-center">
              <span className="inline-flex items-center rounded-full border border-purple-300 bg-purple-100/80 px-4 py-1.5 text-xs font-medium text-purple-800 dark:border-[#7042f88b] dark:bg-[#7042f81a] dark:text-blue-400">
                Dalam Pengembangan
                {typeof project.progress === "number" &&
                  ` · ${project.progress}%`}
              </span>
            </div>
          )}

          {project.storeUrl && (
            <div className="mb-5 flex justify-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-600/40 bg-blue-600/10 px-4 py-1.5 text-xs font-semibold text-blue-700 dark:border-blue-400/50 dark:bg-blue-500/15 dark:text-blue-300">
                <GooglePlayColorIcon className="h-3.5 w-3.5" />
                Published · Play Store
              </span>
            </div>
          )}

          {extra.appIcon && (
            <div className="mb-5 flex justify-center">
              <Image
                src={extra.appIcon}
                alt={`Ikon ${project.title}`}
                width={72}
                height={72}
                className="rounded-2xl"
              />
            </div>
          )}

          <h1 className="text-center text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl md:text-5xl">
            {project.title}
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm text-slate-600 dark:text-white/60 lg:text-lg">
            {project.des}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            {project.iconLists.map((icon) => (
              <div
                key={icon}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-purple-200/80 bg-slate-900 dark:border-white/[0.2] dark:bg-black lg:h-12 lg:w-12"
              >
                <Image
                  src={icon}
                  alt={icon}
                  width={48}
                  height={48}
                  className="p-2"
                />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Screenshot carousel */}
        <ProjectCarousel project={project} />

        {/* Hero Action Bar + Metadata strip */}
        <section
          aria-label="Akses langsung dan metadata"
          className="mt-8 flex flex-col items-center gap-5"
        >
          <div className="flex flex-wrap items-center justify-center gap-3">
            {project.storeUrl && (
              <ActionButton
                title="Google Play"
                href={project.storeUrl}
                variant="playstore"
                icon={<GooglePlayColorIcon className="h-4 w-4" />}
              />
            )}
            {hasSource && (
              <ActionButton
                title="GitHub Repo"
                href={project.sourceCode}
                icon={<FaCode className="h-4 w-4" />}
              />
            )}
            {project.apkUrl && (
              <ActionButton
                title="Download APK / TestFlight"
                href={project.apkUrl}
                icon={<FaDownload className="h-3.5 w-3.5" />}
              />
            )}
            {demoLink && (
              <ActionButton
                title="Demo Langsung"
                href={demoLink}
                icon={<FaExternalLinkAlt className="h-3.5 w-3.5" />}
              />
            )}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-600 dark:text-white/55">
            {project.role && (
              <span>
                Peran: <strong className="text-slate-900 dark:text-white/85">{project.role}</strong>
              </span>
            )}
            {project.year && (
              <span>
                Tahun: <strong className="text-slate-900 dark:text-white/85">{project.year}</strong>
              </span>
            )}
            <span>
              Platform:{" "}
              <strong className="text-slate-900 dark:text-white/85">
                {platformLabel}
              </strong>
            </span>
            {!hasSource && (
              <span className="text-amber-700 dark:text-amber-300/80">· Repositori Privat</span>
            )}
          </div>
        </section>

        {/* Demo video */}
        {project.demoVideo && (
          <section
            aria-label={`Demo ${project.title}`}
            className="mt-14"
          >
            <TabletFrame>
              {project.demoVideo.endsWith(".gif") ? (
                <Image
                  src={project.demoVideo}
                  alt={`Demo ${project.title}`}
                  width={4066}
                  height={2160}
                  unoptimized
                  className="block h-auto w-full object-cover"
                />
              ) : (
                <DemoVideo src={project.demoVideo} />
              )}
            </TabletFrame>
          </section>
        )}

        {/* Problem solving bisnis & aplikasi (2 kartu) */}
        {project.problemSolving && project.problemSolving.length > 0 && (
          <section
            aria-label="Problem solving bisnis dan aplikasi"
            className="js-case-section mt-24 border-t border-slate-200/80 pt-16 dark:border-white/10"
          >
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <p className="text-sm font-medium text-blue-600 dark:text-blue-500">
                Problem Solving
              </p>
              <h2 className="mt-2 text-3xl font-bold leading-[1.1] tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-5xl">
                Masalah nyata yang diselesaikan aplikasi.
              </h2>
            </div>

            <div
              className={`js-stagger-grid grid gap-6 md:grid-cols-2 ${
                project.problemSolving.length >= 3 ? "lg:grid-cols-3" : ""
              }`}
            >
              {project.problemSolving.slice(0, 3).map((item) => {
                const Icon = PROBLEM_ICONS[item.icon ?? "wallet"];
                return (
                  <article
                    key={item.title}
                    className="js-stagger-item flex flex-col rounded-3xl border border-slate-200/90 bg-white p-7 shadow-[0_14px_36px_rgba(15,23,42,0.06)] backdrop-blur-md transition-colors hover:border-blue-500/50 dark:border-white/15 dark:bg-[#0c081d] dark:bg-gradient-to-b dark:from-[#130d2e]/85 dark:via-[#0c081d]/90 dark:to-[#080514]/95 dark:shadow-[0_20px_60px_rgba(0,0,0,0.55)] dark:hover:border-[#7042f8]/50 sm:p-8"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#ff4d6d]/35 bg-[#ff4d6d]/15 text-[#ff4d6d]">
                      <Icon className="h-5 w-5" />
                    </div>

                    <h3 className="mt-5 text-xl font-semibold tracking-tight text-[#e11d48] dark:text-[#ff4d6d]">
                      {item.title}
                    </h3>
                    {item.problem && (
                      <>
                        <p className="mt-2.5 text-[15px] leading-relaxed text-slate-600 dark:text-zinc-300">
                          {item.problem}
                        </p>

                        <div className="my-6 border-t border-slate-200 dark:border-white/15" />
                      </>
                    )}

                    <p className={`text-sm font-semibold text-blue-600 dark:text-blue-500 ${item.problem ? "" : "mt-4"}`}>
                      Solusi di Aplikasi
                    </p>
                    <p className="mt-2 text-[15px] leading-relaxed text-slate-800 dark:text-zinc-100">
                      {item.solution}
                    </p>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* Pendekatan Teknis & Arsitektur */}
        {archItems.length > 0 && (
          <section
            aria-label="Pendekatan Teknis & Arsitektur"
            className="js-case-section mt-24 border-t border-slate-200/80 pt-16 dark:border-white/10"
          >
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <p className="text-sm font-medium text-blue-600 dark:text-blue-500">
                Pendekatan Teknis &amp; Arsitektur
              </p>
              <h2 className="mt-2 text-3xl font-bold leading-[1.1] tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-5xl">
                Dirancang modular, responsif, dan ringan di memori.
              </h2>
            </div>

            <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start lg:gap-14">
              {/* Sisi Kiri: Diagram Arsitektur */}
              <ArchitectureDiagram
                isWeb={isWeb}
                flow={project.architecture?.flow}
                dataSources={project.architecture?.dataSources}
              />

              {/* Sisi Kanan: Stepper Bernomor dengan Garis Vertikal */}
              <ol className="js-stagger-grid flex flex-col">
                {archItems.map((item, idx) => {
                  const isLast = idx === archItems.length - 1;
                  return (
                    <li
                      key={item.title}
                      className="js-stagger-item flex gap-5"
                    >
                      <div className="flex flex-col items-center">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-purple-300 bg-purple-100/80 text-sm font-semibold text-purple-700 shadow-[0_0_20px_rgba(112,66,248,0.18)] dark:border-[#7042f88b] dark:bg-[#7042f81a] dark:text-blue-400 dark:shadow-[0_0_20px_rgba(112,66,248,0.25)]">
                          {idx + 1}
                        </span>
                        {!isLast && (
                          <span
                            aria-hidden="true"
                            className="my-2 w-0.5 flex-1 rounded-full bg-gradient-to-b from-[#7042f8] via-blue-500/60 to-[#7042f8]/20"
                          />
                        )}
                      </div>

                      <div className={isLast ? "pb-0 pt-1" : "pb-8 pt-1"}>
                        <h3 className="flex items-center gap-2.5 text-base font-semibold text-slate-900 dark:text-white sm:text-lg">
                          <span className="text-blue-600 dark:text-blue-500">{item.icon}</span>
                          {item.title}
                        </h3>
                        <p className="mt-2 text-[15px] leading-relaxed text-slate-600 dark:text-zinc-400">
                          {item.description}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </section>
        )}

        {/* Tantangan Terbesar & Solusi (3-Stage Horizontal Flow Card) */}
        {project.biggestChallenge && (
          <section
            aria-label="Tantangan Terbesar dan Solusi"
            className="js-case-section mt-24 border-t border-slate-200/80 pt-16 dark:border-white/10"
          >
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <p className="text-sm font-medium text-blue-600 dark:text-blue-500">
                Tantangan Terbesar &amp; Solusi
              </p>
              <h2 className="mt-2 text-3xl font-bold leading-[1.1] tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-5xl">
                Menelusuri akar masalah hingga solusi teknis.
              </h2>
            </div>

            <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_14px_36px_rgba(15,23,42,0.06)] backdrop-blur-md dark:border-white/15 dark:bg-[#0c081d] dark:bg-gradient-to-b dark:from-[#130d2e]/85 dark:via-[#0c081d]/90 dark:to-[#080514]/95 dark:shadow-[0_20px_60px_rgba(0,0,0,0.55)] sm:p-8">
              <div
                className={`js-stagger-grid grid gap-6 ${
                  challenge.cause ? "lg:grid-cols-3" : "lg:grid-cols-2"
                }`}
              >
                {/* 01. Kendala */}
                <div className="js-stagger-item flex flex-col rounded-2xl border border-slate-200 bg-slate-50/90 p-6 dark:border-white/15 dark:bg-white/[0.04]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-full border border-rose-500/30 bg-rose-500/10 px-3 py-1 text-xs font-semibold text-rose-700 dark:border-rose-400/25 dark:bg-rose-500/15 dark:text-rose-300">
                      01 · Kendala
                    </span>
                    <FaArrowRight
                      aria-hidden="true"
                      className="hidden h-3.5 w-3.5 text-slate-400 dark:text-white/30 lg:block"
                    />
                  </div>
                  <p className="mt-4 text-[15px] leading-relaxed text-slate-700 dark:text-zinc-200">
                    {project.biggestChallenge.problem}
                  </p>
                </div>

                {/* 02. Penyebab (opsional) */}
                {challenge.cause && (
                  <div className="js-stagger-item flex flex-col rounded-2xl border border-slate-200 bg-slate-50/90 p-6 dark:border-white/15 dark:bg-white/[0.04]">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-700 dark:border-amber-400/25 dark:bg-amber-500/15 dark:text-amber-300">
                        02 · Penyebab
                      </span>
                      <FaArrowRight
                        aria-hidden="true"
                        className="hidden h-3.5 w-3.5 text-slate-400 dark:text-white/30 lg:block"
                      />
                    </div>
                    <p className="mt-4 text-[15px] leading-relaxed text-slate-700 dark:text-zinc-200">
                      {challenge.cause}
                    </p>
                  </div>
                )}

                {/* 03. Solusi */}
                <div className="js-stagger-item flex flex-col rounded-2xl border border-blue-500/35 bg-gradient-to-b from-blue-50/90 to-purple-50/70 p-6 shadow-[0_8px_24px_rgba(37,99,235,0.08)] dark:border-[#7042f88b] dark:bg-gradient-to-b dark:from-[#7042f8]/20 dark:to-blue-600/[0.08] dark:shadow-[0_0_30px_rgba(112,66,248,0.18)]">
                  <span className="inline-flex w-fit items-center rounded-full border border-blue-600/35 bg-blue-600/10 px-3 py-1 text-xs font-semibold text-blue-700 dark:border-blue-500/30 dark:bg-blue-600/15 dark:text-blue-400">
                    {challenge.cause ? "03 · Solusi" : "02 · Solusi"}
                  </span>
                  <p className="mt-4 text-[15px] font-medium leading-relaxed text-slate-900 dark:text-white">
                    {project.biggestChallenge.solution}
                  </p>
                </div>
              </div>

              {challenge.result && (
                <div className="mt-6 border-t border-slate-200 pt-5 dark:border-white/15">
                  <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-500">
                    Hasil
                  </p>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-slate-700 dark:text-zinc-200">
                    {challenge.result}
                  </p>
                </div>
              )}
            </div>
          </section>
        )}
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Editorial rows: Hasil & Pembelajaran + Closing                     */}
      {/* ------------------------------------------------------------------ */}
      <div className="mx-auto mt-24 w-full max-w-6xl px-6 md:px-10">
        {project.results && (
          <section
            aria-label="Hasil dan pembelajaran"
            className="js-case-section border-t border-slate-200/80 py-16 dark:border-white/10 md:py-24"
          >
            <div className="mx-auto mb-14 max-w-3xl text-center">
              <p className="text-sm font-medium text-blue-600 dark:text-blue-500">
                Hasil &amp; Pembelajaran
              </p>
              <h2 className="mt-2 text-3xl font-bold leading-[1.1] tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-5xl">
                Dampak performa, efisiensi, dan hal baru yang dipelajari.
              </h2>
            </div>

            <div className="space-y-14">
              {/* Baris Atas: Display Numbers + Visual Proportion Bar (tanpa kartu) */}
              <div className="js-stagger-grid grid gap-12 border-t border-slate-200/80 pt-10 dark:border-white/10 md:grid-cols-2 md:gap-14">
                {/* Stabilitas */}
                <div
                  className={`js-stagger-item ${
                    project.results.performance ? "md:order-2" : ""
                  }`}
                >
                  <p className="text-sm font-medium text-slate-500 dark:text-zinc-400">
                    {project.results.stabilityLabel ?? "Stabilitas"}
                  </p>
                  <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                    {project.results.stabilityTag ?? "Teruji & Stabil"}
                  </p>
                  <p className="mt-3 text-[15px] leading-relaxed text-slate-600 dark:text-zinc-400">
                    {project.results.stability}
                  </p>
                </div>

                {/* 01 / Performa (menggantikan slot ukuran bila tersedia) */}
                {project.results.performance && (
                  <div className="js-stagger-item md:order-1">
                    <p className="text-sm font-medium text-slate-500 dark:text-zinc-400">
                      Performa · {project.results.performance.label}
                    </p>
                    <div className="mt-3 flex flex-wrap items-baseline gap-3">
                      <span className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                        {project.results.performance.after}
                      </span>
                      <span className="font-mono text-sm text-slate-400 line-through dark:text-zinc-500">
                        {project.results.performance.before}
                      </span>
                    </div>
                    <div className="mt-4">
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#7042f8] to-blue-600 dark:to-blue-500"
                          style={{
                            width: `${project.results.performance.ratioPercent}%`,
                          }}
                        />
                      </div>
                    </div>
                    <p className="mt-3 text-[15px] leading-relaxed text-slate-600 dark:text-zinc-400">
                      {project.results.performance.note}
                    </p>
                  </div>
                )}

                {/* 02 / Cakupan (menggantikan slot ukuran bila tersedia) */}
                {project.results.scope && !project.results.performance && (
                  <div className="js-stagger-item">
                    <p className="text-sm font-medium text-slate-500 dark:text-zinc-400">
                      {project.results.scope.label}
                    </p>
                    <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                      {project.results.scope.tag}
                    </p>
                    <p className="mt-3 text-[15px] leading-relaxed text-slate-600 dark:text-zinc-400">
                      {project.results.scope.note}
                    </p>
                  </div>
                )}

                {/* 02 / Ukuran & Efisiensi */}
                {!project.results.performance && !project.results.scope && (
                <div className="js-stagger-item">
                  <p className="text-sm font-medium text-slate-500 dark:text-zinc-400">
                    Ukuran &amp; Efisiensi
                  </p>
                  <div className="mt-3 flex flex-wrap items-baseline gap-3">
                    <span className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                      {project.results.sizeAfterLabel ?? "Ringkas"}
                    </span>
                    {project.results.sizeBeforeLabel && (
                      <span className="font-mono text-sm text-slate-400 line-through dark:text-zinc-500">
                        {project.results.sizeBeforeLabel}
                      </span>
                    )}
                  </div>

                  {/* Visual Proportion Bar */}
                  <div className="mt-4">
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#7042f8] to-blue-600 dark:to-blue-500"
                        style={{
                          width: `${project.results.sizeRatioPercent ?? 45}%`,
                        }}
                      />
                    </div>
                  </div>

                  <p className="mt-3 text-[15px] leading-relaxed text-slate-600 dark:text-zinc-400">
                    {project.results.appSize}
                  </p>
                </div>
                )}
              </div>

              {/* Baris Tengah: Editorial Pull-Quote untuk Pembelajaran Baru */}
              <blockquote className="border-l-2 border-blue-600/70 dark:border-blue-500/70 py-1 pl-6 sm:pl-8">
                <p className="text-sm font-medium text-blue-600 dark:text-blue-500">
                  Yang saya pelajari
                </p>
                <p className="mt-3 max-w-3xl text-xl font-medium leading-[1.45] tracking-tight text-slate-900 dark:text-white/95 sm:text-2xl">
                  &ldquo;{project.results.learnings}&rdquo;
                </p>
              </blockquote>

              {/* Strip info GitHub Repo (non-clickable) */}
              {hasSource && (
                <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-y border-slate-200/80 py-5 dark:border-white/10">
                  <span className="flex items-center gap-3 text-sm font-medium text-slate-900 dark:text-white">
                    <RxGithubLogo className="h-5 w-5 text-slate-500 dark:text-zinc-400" />
                    {hasLive && repo.fullName ? repo.fullName : "Repositori GitHub"}
                  </span>
                  <span className="font-mono text-xs text-slate-600 dark:text-zinc-400">
                    {repoStats.join("  ·  ")}
                  </span>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Closing */}
        <section className="js-case-section border-t border-slate-200/80 py-20 text-center dark:border-white/10 md:py-32">
          <h2 className="mx-auto max-w-4xl text-4xl font-bold leading-[1.05] tracking-tight text-slate-900 dark:text-white sm:text-6xl lg:text-7xl">
            Mau melihat kodenya atau mencoba langsung?
          </h2>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            {project.storeUrl && (
              <ActionButton
                title="Google Play"
                href={project.storeUrl}
                variant="playstore"
                icon={<GooglePlayColorIcon className="h-4 w-4" />}
              />
            )}
            {hasSource && (
              <ActionButton
                title="Buka GitHub Repo"
                href={project.sourceCode}
                icon={<RxGithubLogo className="h-4 w-4" />}
              />
            )}
            {project.apkUrl && (
              <ActionButton
                title="Download APK / TestFlight"
                href={project.apkUrl}
                icon={<FaDownload className="h-3.5 w-3.5" />}
              />
            )}
            {demoLink && (
              <ActionButton
                title="Demo Langsung"
                href={demoLink}
                icon={<FaExternalLinkAlt className="h-3.5 w-3.5" />}
              />
            )}
          </div>
          {topics.length > 0 && (
            <p className="mx-auto mt-8 max-w-2xl text-sm leading-relaxed text-slate-500 dark:text-zinc-500">
              {topics.slice(0, 8).map((t) => `#${t}`).join("   ")}
            </p>
          )}
        </section>

        {/* Prev / next */}
        {(prev || next) && (
          <nav
            aria-label="Projek lainnya"
            className="grid border-t border-slate-200/80 dark:border-white/10 sm:grid-cols-2 sm:divide-x sm:divide-slate-200/80 dark:sm:divide-white/10"
          >
            {prev ? (
              <Link
                href={`/projects/${prev.id}`}
                className="group rounded-xl py-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-purple-600 dark:focus-visible:ring-purple-400 sm:px-6 sm:pr-8"
              >
                <span className="flex items-center gap-2 text-sm text-slate-500 dark:text-zinc-500">
                  <FaArrowLeft className="h-3 w-3 transition-transform duration-300 group-hover:-translate-x-1" />
                  Sebelumnya
                </span>
                <span className="mt-2 block text-2xl font-semibold tracking-tight text-slate-700 transition-colors group-hover:text-slate-950 dark:text-zinc-300 dark:group-hover:text-white sm:text-3xl">
                  {prev.title}
                </span>
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link
                href={`/projects/${next.id}`}
                className="group rounded-xl border-t border-slate-200/80 py-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-purple-600 dark:border-white/10 dark:focus-visible:ring-purple-400 sm:border-t-0 sm:px-6 sm:pl-8 sm:text-right"
              >
                <span className="flex items-center gap-2 text-sm text-slate-500 dark:text-zinc-500 sm:justify-end">
                  Berikutnya
                  <FaArrowRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
                <span className="mt-2 block text-2xl font-semibold tracking-tight text-slate-700 transition-colors group-hover:text-slate-950 dark:text-zinc-300 dark:group-hover:text-white sm:text-3xl">
                  {next.title}
                </span>
              </Link>
            )}
          </nav>
        )}
      </div>
      <ScrollToTop />
    </main>
  );
};