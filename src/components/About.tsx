"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { SpotlightCard } from "@/components/SpotlightCard";
import { portfolioData } from "@/data/portfolio";

function AnimatedCounter({
  target,
  suffix = "",
}: {
  target: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(
    target > 100 ? target - 30 : 0
  );

  useEffect(() => {
    if (!isInView || prefersReducedMotion) return;

    const start = target > 100 ? target - 30 : 0;
    const duration = 800;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(start + (target - start) * eased));

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, prefersReducedMotion, target]);

  const shownValue = prefersReducedMotion ? target : displayValue;

  return (
    <span ref={ref}>
      {shownValue}
      {suffix}
    </span>
  );
}

export function About() {
  const { about } = portfolioData;
  const [activeStepId, setActiveStepId] = useState(
    about.workflowSteps[0]?.id ?? "reproduce"
  );

  const activeStep =
    about.workflowSteps.find((s) => s.id === activeStepId) ??
    about.workflowSteps[0];

  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
            {about.eyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-100 sm:text-4xl">
            {about.title}
          </h2>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="space-y-5 lg:col-span-7"
          >
            {about.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base leading-relaxed text-slate-400 sm:text-lg"
              >
                {paragraph}
              </p>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="grid gap-4 lg:col-span-5"
          >
            {about.stats.map((stat) => (
              <SpotlightCard key={stat.label} className="p-6 backdrop-blur-sm">
                <p className="text-3xl font-extrabold tracking-tight text-emerald-400 sm:text-4xl">
                  <AnimatedCounter
                    target={stat.numericValue}
                    suffix={stat.suffix}
                  />
                </p>
                <p className="mt-1.5 text-sm text-slate-400">{stat.label}</p>
              </SpotlightCard>
            ))}
          </motion.div>
        </div>

        {/* Interactive QA & Support Workflow Switcher */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.12 }}
          className="mt-12"
        >
          <SpotlightCard className="p-6 sm:p-8 backdrop-blur-sm">
            <div className="flex flex-col justify-between gap-4 border-b border-slate-800/80 pb-5 sm:flex-row sm:items-center">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-emerald-400">
                  Interactive Process
                </p>
                <h3 className="mt-1 text-xl font-bold text-slate-100">
                  {about.workflowTitle}
                </h3>
              </div>

              <div
                role="tablist"
                aria-label="Quality and support process steps"
                className="flex flex-wrap gap-2"
              >
                {about.workflowSteps.map((step) => {
                  const isSelected = step.id === activeStep?.id;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActiveStepId(step.id)}
                      className={`relative rounded-xl px-3.5 py-2 font-mono text-xs font-medium transition-colors ${
                        isSelected
                          ? "text-emerald-300"
                          : "border border-slate-800 bg-slate-950/60 text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="workflowTab"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 30,
                          }}
                          className="absolute inset-0 -z-10 rounded-xl border border-emerald-500/40 bg-emerald-500/15"
                        />
                      )}
                      {step.step} · {step.title}
                    </button>
                  );
                })}
              </div>
            </div>

            {activeStep && (
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12"
                >
                  <div className="lg:col-span-5">
                    <span className="font-mono text-xs text-emerald-400">
                      Step {activeStep.step}
                    </span>
                    <h4 className="mt-1 text-lg font-bold text-slate-100">
                      {activeStep.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {activeStep.summary}
                    </p>
                  </div>

                  <ul className="grid gap-3 sm:grid-cols-1 lg:col-span-7">
                    {activeStep.checklist.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 rounded-xl border border-slate-800/80 bg-slate-950/60 px-4 py-3 text-sm text-slate-300"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            )}
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}
