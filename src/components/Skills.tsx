"use client";

import { motion } from "framer-motion";
import { Bug, Code2, Headphones, Sparkles } from "lucide-react";
import { portfolioData, type SkillIconKey } from "@/data/portfolio";

const iconMap: Record<SkillIconKey, React.ComponentType<{ className?: string }>> = {
  bug: Bug,
  headphones: Headphones,
  code: Code2,
  sparkles: Sparkles,
};

export function Skills() {
  const { skills } = portfolioData;

  return (
    <section
      id="skills"
      className="border-t border-slate-900 py-20 sm:py-24"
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

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {skills.categories.map((category, index) => {
            const Icon = iconMap[category.icon];
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 transition-colors duration-300 hover:border-emerald-500/50"
              >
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
                  {category.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-950/80 px-3 py-1.5 text-sm font-medium text-slate-200 transition-colors hover:border-emerald-500/40 hover:text-emerald-300"
                    >
                      <span>{skill.name}</span>
                      <span className="font-mono text-[11px] text-slate-500">
                        {skill.tag}
                      </span>
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
