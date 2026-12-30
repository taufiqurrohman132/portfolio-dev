"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useRef, type ComponentType, type MouseEvent } from "react";

type VerticalTimelineElementProps = any; // sementara (biar jalan dulu)

const VerticalTimeline = dynamic(
  () =>
    import("react-vertical-timeline-component").then(
      (mod) => mod.VerticalTimeline
    ),
  { ssr: false }
) as ComponentType<any>;

const VerticalTimelineElement = dynamic(
  () =>
    import("react-vertical-timeline-component").then(
      (mod) => mod.VerticalTimelineElement
    ),
  { ssr: false }
) as ComponentType<any>;

import { EXPERIENCES } from "@/constants";
import { SectionWrapper } from "@/src/hoc";
import { styles } from "@/src/styles";
import { textVariant } from "@/src/utils/motion";

import "react-vertical-timeline-component/style.min.css";

type ExperienceCardProps = {
  experience: (typeof EXPERIENCES)[number];
};

// Render **bold** markers as <strong>
const renderRichText = (text: string) =>
  text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-bold text-slate-900 dark:text-white">
        {part}
      </strong>
    ) : (
      part
    )
  );

// Experience Card
const ExperienceCard = ({ experience }: ExperienceCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (rafRef.current) return;
    rafRef.current = requestAnimationFrame(() => {
      const card = cardRef.current;
      if (!card) { rafRef.current = 0; return; }
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty("--mouse-x", `${x}%`);
      card.style.setProperty("--mouse-y", `${y}%`);
      rafRef.current = 0;
    });
  };

  const handleMouseLeave = () => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
  };

  return (
    <VerticalTimelineElement
      contentStyle={{ color: "#fff", borderRadius: "26px", boxShadow: "none" }}
      contentArrowStyle={{ borderRight: "7px solid rgba(168, 85, 247, 0.3)" }}
      date={
        <span className="inline-flex items-center px-3 py-1 rounded-full bg-purple-500/10 border border-purple-400/40 dark:border-purple-400/30 text-purple-700 dark:text-purple-200 text-[14px] font-medium whitespace-nowrap">
          {experience.date}
        </span>
      }
      iconStyle={{ background: experience.iconBg }}
      icon={
        <div className="flex justify-center items-center w-full h-full">
          <Image
            src={experience.icon.src}
            alt={experience.company_name}
            width={experience.icon.width}
            height={experience.icon.height}
            className="w-full h-full object-cover rounded-full"
          />
        </div>
      }
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative experience-card-content gpu-layer"
        tabIndex={0}
      >
        {/* Mouse-following spotlight */}
        <div className="spotlight-overlay" aria-hidden="true" />

        {/* Title */}
        <div className="relative z-10">
          <h3 className="text-transparent bg-clip-text bg-gradient-to-r from-purple-700 via-indigo-700 to-blue-600 dark:from-purple-300 dark:via-white dark:to-blue-400 text-[24px] font-bold">
            {experience.title}
          </h3>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-600/10 dark:bg-white/5 border border-blue-600/25 dark:border-white/10">
              <p
                className="text-blue-700 dark:text-blue-400 text-[14px] font-semibold"
                style={{ margin: 0 }}
              >
                {experience.company_name}
              </p>
            </div>
            {/* Mobile/tablet; di desktop periode ada di samping ikon timeline */}
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-purple-500/10 border border-purple-400/30 min-[1170px]:hidden">
              <p
                className="text-purple-700 dark:text-purple-200 text-[13px] font-medium"
                style={{ margin: 0 }}
              >
                {experience.date}
              </p>
            </div>
          </div>
        </div>

        {/* Experience Points */}
        <ul className="mt-5 space-y-3 relative z-10">
          {experience.points.map((point, i) => (
            <li
              key={`experience-point-${i}`}
              className="flex items-start gap-3 text-white/80 text-[14px] tracking-wider leading-relaxed"
            >
              <span className="mt-1.5 min-w-[6px] h-[6px] rounded-full bg-gradient-to-r from-purple-400 to-blue-500 flex-shrink-0" />
              <span>{renderRichText(point)}</span>
            </li>
          ))}
        </ul>
      </div>
    </VerticalTimelineElement>
  );
};

// Experience
export const Experience = () => {
  return (
    <SectionWrapper idName="work">
      <>
        {/* Title */}
        <motion.div variants={textVariant()}>
          <h1 className="heading text-white mb-20">
            Perjalanan &amp;{" "}
            <span className="uppercase font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600 dark:from-purple-400 dark:to-blue-400">Pengalaman Kerja</span>
          </h1>
        </motion.div>

        {/* Experience Card */}
        <div className="empty-20 flex flex-col">
          <VerticalTimeline>
            {EXPERIENCES.map((experience, i) => (
              <ExperienceCard key={i} experience={experience} />
            ))}
          </VerticalTimeline>
        </div>
      </>
    </SectionWrapper>
  );
};
