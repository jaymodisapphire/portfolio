"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Briefcase, GraduationCap, MapPin } from "lucide-react";
import { SpotlightCard } from "@/components/SpotlightCard";
import { portfolioData } from "@/data/portfolio";

type ExperienceFilter = "all" | "experience" | "education";

const FILTERS: Array<{ id: ExperienceFilter; label: string }> = [
  { id: "all", label: "All Milestones" },
  { id: "experience", label: "Work & QA" },
  { id: "education", label: "Education" },
];

export function Experience() {
  const { experience } = portfolioData;
  const [filter, setFilter] = useState<ExperienceFilter>("all");

  const visibleItems =
    filter === "all"
      ? experience.items
      : experience.items.filter((item) => item.category === filter);

  return (
    <section
      id="experience"
      className="relative border-t border-slate-900/80 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="max-w-2xl"
          >
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
              {experience.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-100 sm:text-4xl">
              {experience.title}
            </h2>
            <p className="mt-3 text-base text-slate-400 sm:text-lg">
              {experience.subtitle}
            </p>
          </motion.div>

          <div
            role="tablist"
            aria-label="Filter experience timeline"
            className="inline-flex flex-wrap gap-1.5 rounded-xl border border-slate-800 bg-slate-900/60 p-1.5 backdrop-blur-sm"
          >
            {FILTERS.map((option) => {
              const isSelected = filter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setFilter(option.id)}
                  className={`relative rounded-lg px-3.5 py-1.5 font-mono text-xs font-medium transition-colors ${
                    isSelected
                      ? "text-emerald-300"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="expFilterPill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 -z-10 rounded-lg border border-emerald-500/40 bg-emerald-500/15"
                    />
                  )}
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative mt-12 ml-3 border-l border-slate-800 pl-8 sm:ml-4 sm:pl-10">
          <div className="space-y-8">
            <AnimatePresence mode="popLayout">
              {visibleItems.map((item, index) => {
                const isWork = item.category === "experience";
                return (
                  <motion.article
                    layout
                    key={item.id}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.35, delay: index * 0.04 }}
                    className="relative"
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[45px] top-6 z-20 flex h-7 w-7 items-center justify-center rounded-full border sm:-left-[53px] ${
                        isWork
                          ? "border-emerald-500/50 bg-slate-950 text-emerald-400 shadow-[0_0_0_4px_rgba(16,185,129,0.14)]"
                          : "border-slate-700 bg-slate-950 text-slate-400 shadow-[0_0_0_4px_rgba(30,41,59,0.55)]"
                      }`}
                    >
                      {isWork ? (
                        <Briefcase className="h-3.5 w-3.5" />
                      ) : (
                        <GraduationCap className="h-3.5 w-3.5" />
                      )}
                    </span>

                    <SpotlightCard className="p-6 backdrop-blur-sm">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-mono text-xs font-medium text-emerald-400">
                            {item.period}
                          </span>
                          {item.isCurrent && (
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                              Current
                            </span>
                          )}
                        </div>
                        <span className="inline-flex items-center gap-1 rounded-full border border-slate-800 bg-slate-950/90 px-2.5 py-0.5 font-mono text-[11px] text-slate-400">
                          <MapPin
                            className="h-3 w-3 text-emerald-400"
                            aria-hidden="true"
                          />
                          {item.location}
                        </span>
                      </div>

                      <h3 className="mt-2 text-xl font-bold text-slate-100">
                        {item.role}
                      </h3>
                      <p className="text-sm font-medium text-slate-300">
                        {item.company}
                      </p>

                      <ul className="mt-4 space-y-2">
                        {item.highlights.map((point, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-400"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </SpotlightCard>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
