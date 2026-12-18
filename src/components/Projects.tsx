"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  ExternalLink,
  Maximize2,
  X,
} from "lucide-react";
import { GitHubIcon } from "@/components/Icons";
import { SpotlightCard } from "@/components/SpotlightCard";
import {
  portfolioData,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";

const FILTER_OPTIONS: ProjectCategory[] = [
  "All",
  "QA & Systems",
  "Frontend",
  "Full-Stack",
];

export function Projects() {
  const { projects } = portfolioData;
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const filteredProjects =
    activeFilter === "All"
      ? projects.items
      : projects.items.filter((item) => item.category === activeFilter);

  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject]);

  return (
    <section
      id="projects"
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
              {projects.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-100 sm:text-4xl">
              {projects.title}
            </h2>
            <p className="mt-3 text-base text-slate-400 sm:text-lg">
              {projects.subtitle}
            </p>
          </motion.div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap gap-1.5 rounded-xl border border-slate-800 bg-slate-900/60 p-1.5 backdrop-blur-sm"
          >
            {FILTER_OPTIONS.map((category) => {
              const isSelected = activeFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(category)}
                  className={`relative rounded-lg px-3.5 py-1.5 font-mono text-xs font-medium transition-colors ${
                    isSelected
                      ? "text-emerald-300"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="projectFilterPill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 -z-10 rounded-lg border border-emerald-500/40 bg-emerald-500/15"
                    />
                  )}
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                className="flex"
              >
                <SpotlightCard className="flex w-full flex-col backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1">
                  <div className="flex h-full flex-col">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      aria-label={`Inspect ${project.title} details`}
                      className="relative aspect-video w-full overflow-hidden border-b border-slate-800 bg-slate-950 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                    >
                      <Image
                        src={project.image}
                        alt={project.imageAlt}
                        fill
                        unoptimized={project.image.endsWith(".svg")}
                        sizes="(max-width: 768px) 100vw, 560px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute top-3 left-3 rounded-md border border-slate-700/80 bg-slate-950/90 px-2.5 py-1 font-mono text-xs font-semibold text-emerald-400 backdrop-blur-sm">
                        {project.number} · {project.category}
                      </span>
                      <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-md border border-slate-700/80 bg-slate-950/85 px-2.5 py-1 font-mono text-[11px] text-slate-200 opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                        <Maximize2 className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                        <span>Inspect</span>
                      </span>
                    </button>

                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="text-xl font-bold text-slate-100 transition-colors group-hover:text-emerald-400">
                        {project.title}
                      </h3>

                      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-400 sm:text-base">
                        {project.description}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-slate-800 bg-slate-950/80 px-2.5 py-1 font-mono text-xs text-emerald-400"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800/80 pt-4">
                        <div className="flex items-center gap-4">
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-400 transition-colors hover:text-emerald-300"
                          >
                            <ExternalLink className="h-4 w-4" aria-hidden="true" />
                            <span>Live Demo</span>
                          </a>

                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 transition-colors hover:text-slate-100"
                          >
                            <GitHubIcon className="h-4 w-4" />
                            <span>Source Code</span>
                          </a>
                        </div>

                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="font-mono text-xs text-slate-400 transition-colors hover:text-emerald-400"
                        >
                          Details →
                        </button>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-800 bg-slate-900 shadow-2xl shadow-black/80"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-950/90 text-slate-300 transition-colors hover:border-emerald-500/50 hover:text-emerald-400"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="relative aspect-video w-full border-b border-slate-800 bg-slate-950">
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.imageAlt}
                  fill
                  unoptimized={selectedProject.image.endsWith(".svg")}
                  sizes="(max-width: 768px) 100vw, 672px"
                  className="object-cover"
                />
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-1 font-mono text-xs text-emerald-400">
                    {selectedProject.number} · {selectedProject.category}
                  </span>
                  <span className="font-mono text-xs text-slate-400">
                    {selectedProject.roleSummary}
                  </span>
                </div>

                <h3
                  id="project-modal-title"
                  className="mt-3 text-2xl font-bold text-slate-100"
                >
                  {selectedProject.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {selectedProject.description}
                </p>

                <div className="mt-6">
                  <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                    Key Highlights
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {selectedProject.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {selectedProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-800 bg-slate-950 px-2.5 py-1 font-mono text-xs text-emerald-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-slate-800 pt-5">
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-emerald-400"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span>Live Demo</span>
                  </a>
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-950 px-5 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:border-emerald-500/50 hover:text-emerald-400"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>Source Code</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
