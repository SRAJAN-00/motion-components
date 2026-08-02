"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

type Project = {
  title: string;
  discipline: string;
  description: string;
  year: string;
  metric: string;
  metricLabel: string;
};

const projects: Project[] = [
  {
    title: "Northbound",
    discipline: "Campaign",
    description:
      "A launch system built around one sharp message and a direct path to conversion.",
    year: "2026",
    metric: "38%",
    metricLabel: "more signups",
  },
  {
    title: "Form & Field",
    discipline: "Portfolio",
    description:
      "A quiet editorial portfolio that gives the work room to speak for itself.",
    year: "2025",
    metric: "2.4x",
    metricLabel: "longer visits",
  },
  {
    title: "Signal",
    discipline: "Product",
    description:
      "A focused analytics workspace for finding the number that matters, quickly.",
    year: "2026",
    metric: "41h",
    metricLabel: "saved monthly",
  },
  {
    title: "Common Goods",
    discipline: "Commerce",
    description:
      "A product story shaped by useful details, honest photography, and clear choices.",
    year: "2025",
    metric: "18%",
    metricLabel: "higher AOV",
  },
  {
    title: "Sunday Paper",
    discipline: "Editorial",
    description:
      "A digital publication with a measured reading rhythm and simple discovery.",
    year: "2026",
    metric: "64%",
    metricLabel: "reader return",
  },
];

const DEFAULT_PROJECT = 2;

export default function Hovercards() {
  const [activeIndex, setActiveIndex] = useState(DEFAULT_PROJECT);
  const [isCompact, setIsCompact] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const media = window.matchMedia("(max-width: 720px)");
    const updateSize = () => setIsCompact(media.matches);

    updateSize();
    media.addEventListener("change", updateSize);
    return () => media.removeEventListener("change", updateSize);
  }, []);

  const activeWidth = isCompact ? 276 : 366;
  const restingWidth = isCompact ? 78 : 126;

  return (
    <section
      aria-label="Selected projects"
      className="relative z-10 mx-auto w-full max-w-[1120px] px-5 py-10 sm:px-8"
    >
      <motion.header
        initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="mb-9 flex items-end justify-between gap-6 border-b border-[#171714]/20 pb-5"
      >
        <div>
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#e54b2a]">
            Selected work / 2025–26
          </p>
          <h1 className="font-serif text-[clamp(2.5rem,6vw,5.25rem)] leading-[0.88] tracking-[-0.045em] text-[#171714]">
            Things we made.
          </h1>
        </div>
        <p className="hidden max-w-48 text-right text-sm leading-5 text-[#66655f] sm:block">
          Hover a project to bring its story forward.
        </p>
      </motion.header>

      <div
        className="scrollbar-none flex min-h-[432px] gap-2 overflow-x-auto pb-3"
        onMouseLeave={() => setActiveIndex(DEFAULT_PROJECT)}
      >
        {projects.map((project, index) => {
          const isActive = activeIndex === index;
          const number = String(index + 1).padStart(2, "0");

          return (
            <motion.button
              key={project.title}
              type="button"
              aria-expanded={isActive}
              onHoverStart={() => setActiveIndex(index)}
              onFocus={() => setActiveIndex(index)}
              onClick={() => setActiveIndex(index)}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 36 }}
              animate={{
                opacity: 1,
                y: 0,
                width: isActive ? activeWidth : restingWidth,
              }}
              transition={{
                opacity: { delay: index * 0.06, duration: 0.36 },
                y: {
                  delay: index * 0.06,
                  duration: 0.55,
                  ease: [0.22, 1, 0.36, 1],
                },
                width: shouldReduceMotion
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 280, damping: 30, mass: 0.8 },
              }}
              className="group relative h-[420px] shrink-0 overflow-hidden rounded-[2px] bg-[#171714] text-left text-[#f3efe5] outline-none ring-[#e54b2a] ring-offset-2 ring-offset-[#ebe8df] focus-visible:ring-2"
            >
              <div
                className={`absolute inset-x-0 top-0 h-1 transition-colors duration-300 ${
                  isActive ? "bg-[#e54b2a]" : "bg-[#f3efe5]/20"
                }`}
              />

              <motion.div
                animate={{ opacity: isActive ? 1 : 0 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.2,
                  delay: isActive && !shouldReduceMotion ? 0.12 : 0,
                }}
                className="absolute inset-0 min-w-[276px] p-6 sm:min-w-[366px] sm:p-8"
              >
                <div className="flex items-start justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#e54b2a]">
                    {project.discipline}
                  </span>
                  <span className="font-mono text-xs text-[#f3efe5]/45">
                    {project.year}
                  </span>
                </div>

                <div className="absolute left-6 right-6 top-[7.2rem] sm:left-8 sm:right-8">
                  <span className="block font-serif text-[5.75rem] leading-none tracking-[-0.08em] text-[#f3efe5]/[0.08]">
                    {number}
                  </span>
                  <h2 className="-mt-11 max-w-[270px] font-serif text-[2.7rem] leading-[0.92] tracking-[-0.04em]">
                    {project.title}
                  </h2>
                </div>

                <p className="absolute bottom-[6.5rem] left-6 right-6 max-w-[290px] text-sm leading-[1.55] text-[#f3efe5]/65 sm:left-8 sm:right-8">
                  {project.description}
                </p>

                <div className="absolute bottom-0 left-0 right-0 flex h-[5rem] items-center justify-between border-t border-[#f3efe5]/15 px-6 sm:px-8">
                  <div>
                    <span className="block font-serif text-2xl leading-none">
                      {project.metric}
                    </span>
                    <span className="mt-1 block text-[10px] uppercase tracking-[0.16em] text-[#f3efe5]/45">
                      {project.metricLabel}
                    </span>
                  </div>
                  <span className="grid size-10 place-items-center rounded-full border border-[#f3efe5]/25 text-xl transition-colors duration-200 group-hover:border-[#e54b2a] group-hover:bg-[#e54b2a]">
                    ↗
                  </span>
                </div>
              </motion.div>

              <motion.div
                animate={{ opacity: isActive ? 0 : 1 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.14 }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <span className="absolute top-6 font-mono text-[10px] text-[#f3efe5]/35">
                  {number}
                </span>
                <span className="-rotate-90 whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.2em] text-[#f3efe5]/70">
                  {project.title}
                </span>
                <span className="absolute bottom-6 size-1.5 rounded-full bg-[#e54b2a]" />
              </motion.div>
            </motion.button>
          );
        })}
      </div>

      <div className="mt-3 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.18em] text-[#77736a]">
        <span>Design &amp; direction</span>
        <span>{String(activeIndex + 1).padStart(2, "0")} / 05</span>
      </div>
    </section>
  );
}
