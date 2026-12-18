"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bug, Code2, Headphones, Sparkles, Terminal } from "lucide-react";
import { SpotlightCard } from "@/components/SpotlightCard";
import {
  portfolioData,
  type SkillIconKey,
  type SkillItem,
} from "@/data/portfolio";

const iconMap: Record<
  SkillIconKey,
  React.ComponentType<{ className?: string }>
> = {
  bug: Bug,
  headphones: Headphones,
  code: Code2,
  sparkles: Sparkles,
};

export function Skills() {
  const { skills } = portfolioData;
  const defaultSkill = skills.categories[0]?.skills[0] ?? null;
  const [selectedSkill, setSelectedSkill] = useState<SkillItem | null>(
    defaultSkill
  );

  return (
    <section
      id="skills"
      className="relative border-t border-slate-900/80 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
            {skills.eyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-100 sm:text-4xl">
            {skills.title}
          </h2>
          <p className="mt-3 text-base text-slate-400 sm:text-lg">
            {skills.subtitle}
          </p>
        </motion.div>

        {selectedSkill && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35 }}
            className="mt-8"
          >
            <div className="rounded-2xl border border-emerald-500/30 bg-slate-900/75 p-4 backdrop-blur-md sm:px-6 sm:py-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedSkill.name}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16 }}
                  className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-start gap-3 sm:items-center">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/15 text-emerald-400 sm:mt-0">
                      <Terminal className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-slate-100">
                          {selectedSkill.name}
                        </span>
                        <span className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] text-emerald-300">
                          {selectedSkill.tag}
                        </span>
                      </div>
                      <p className="mt-0.5 text-sm text-slate-300">
                        {selectedSkill.detail}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        )}

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {skills.categories.map((category, index) => {
            const Icon = iconMap[category.icon];
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
              >
                <SpotlightCard className="h-full p-6 backdrop-blur-sm">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-100">
                        {category.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-400">
                        {category.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {category.skills.map((skill) => {
                      const isActive = selectedSkill?.name === skill.name;
                      return (
                        <button
                          key={skill.name}
                          type="button"
                          onClick={() => setSelectedSkill(skill)}
                          aria-pressed={isActive}
                          className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-sm font-medium transition-all ${
                            isActive
                              ? "border-emerald-400/70 bg-emerald-500/15 text-emerald-300 shadow-[0_0_16px_rgba(16,185,129,0.16)]"
                              : "border-slate-800 bg-slate-950/80 text-slate-200 hover:-translate-y-0.5 hover:border-emerald-500/45 hover:text-emerald-300"
                          }`}
                        >
                          <span>{skill.name}</span>
                          <span
                            className={`font-mono text-[11px] ${
                              isActive ? "text-emerald-400" : "text-slate-500"
                            }`}
                          >
                            {skill.tag}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
