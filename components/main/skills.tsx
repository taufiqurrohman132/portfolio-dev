"use client";

import { useEffect, useRef, useState } from "react";

import { SkillDataProvider } from "@/components/sub/skill-data-provider";
import { SkillText } from "@/components/sub/skill-text";

import {
  BACKEND_SKILL,
  FRONTEND_SKILL,
  FULLSTACK_SKILL,
  OTHER_SKILL,
  SKILL_DATA,
} from "@/constants";

export const Skills = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Play hanya saat section terlihat, pause saat off-screen
  // (hemat ~638 KB bandwidth & CPU decode yang tadinya jalan terus dari awal)
  useEffect(() => {
    if (isMobile) return;
    const video = videoRef.current;
    if (!video) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [isMobile]);

  return (
    <section
      id="skills"
      className="flex flex-col items-center justify-center gap-3 h-full relative overflow-hidden py-20"
    >
      <div
        style={{ transform: "scale(0.9)" }}
        className="flex flex-col items-center justify-center gap-3 w-full"
      >
      <SkillText />

      <div className="flex flex-row justify-around flex-wrap mt-4 gap-5 items-center">
        {SKILL_DATA.map((skill, i) => (
          <SkillDataProvider
            key={skill.skill_name}
            src={skill.image}
            name={skill.skill_name}
            width={skill.width}
            height={skill.height}
            index={i}
          />
        ))}
      </div>

      <div className="flex flex-row justify-around flex-wrap mt-4 gap-5 items-center">
        {FRONTEND_SKILL.map((skill, i) => (
          <SkillDataProvider
            key={skill.skill_name}
            src={skill.image}
            name={skill.skill_name}
            width={skill.width}
            height={skill.height}
            index={i}
          />
        ))}
      </div>
      <div className="flex flex-row justify-around flex-wrap mt-4 gap-5 items-center">
        {/* {
        BACKEND_SKILL.map((skill, i) => (
          <SkillDataProvider
            key={skill.skill_name}
            src={skill.image}
            name={skill.skill_name}
            width={skill.width}
            height={skill.height}
            index={i}
          />
        )
        )
        } */}
      </div>
      <div className="flex flex-row justify-around flex-wrap mt-4 gap-5 items-center">
        {/* {FULLSTACK_SKILL.map((skill, i) => (
          <SkillDataProvider
            key={skill.skill_name}
            src={skill.image}
            name={skill.skill_name}
            width={skill.width}
            height={skill.height}
            index={i}
          />
        ))} */}
      </div>
      <div className="flex flex-row justify-around flex-wrap mt-4 gap-5 items-center">
        {/* {OTHER_SKILL.map((skill, i) => (
          <SkillDataProvider
            key={skill.skill_name}
            src={skill.image}
            name={skill.skill_name}
            width={skill.width}
            height={skill.height}
            index={i}
          />
        ))} */}
      </div>

      </div>

      <div className="w-full h-full absolute pointer-events-none">
        <div className="w-full h-full z-[-10] absolute flex items-center justify-center bg-cover">
          {!isMobile ? (
            <video
              ref={videoRef}
              className="w-full h-auto gpu-layer opacity-50 mix-blend-multiply [filter:brightness(0.92)_contrast(1.2)_invert(1)_hue-rotate(180deg)] dark:opacity-30 dark:mix-blend-normal dark:[filter:none]"
              preload="none"
              playsInline
              loop
              muted
            >
              <source src="/videos/skills-bg.webm" type="video/webm" />
            </video>
          ) : (
            <div className="h-full w-full bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(112,66,248,0.12),transparent_70%)] dark:bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(112,66,248,0.16),transparent_70%)]" />
          )}
        </div>
      </div>
    </section>
  );
};
