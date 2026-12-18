"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  FileDown,
  Mail,
  MapPin,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/Icons";
import { portfolioData } from "@/data/portfolio";

export function Hero() {
  const { personal, social, brand } = portfolioData;
  const words = personal.typingRoles;

  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex] ?? "";
    let timeoutMs = isDeleting ? 35 : 70;

    if (!isDeleting && charIndex === currentWord.length) {
      timeoutMs = 1500;
    } else if (isDeleting && charIndex === 0) {
      timeoutMs = 250;
    }

    const timer = setTimeout(() => {
      if (!isDeleting && charIndex === currentWord.length) {
        setIsDeleting(true);
        return;
      }
      if (isDeleting && charIndex === 0) {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
        return;
      }
      setCharIndex((prev) => prev + (isDeleting ? -1 : 1));
    }, timeoutMs);

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, wordIndex, words]);

  const displayedPhrase = (words[wordIndex] ?? "").slice(0, charIndex);

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-900 py-16 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-7"
        >
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>{personal.availability}</span>
            <span className="text-slate-600">·</span>
            <span className="inline-flex items-center gap-1 text-slate-300">
              <MapPin className="h-3 w-3 text-emerald-400" aria-hidden="true" />
              {personal.location}
            </span>
          </div>

          <p className="font-mono text-sm text-emerald-400">
            {personal.greeting}
          </p>

          <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-slate-100 sm:text-6xl lg:text-7xl">
            {personal.name}
          </h1>

          <p className="mt-3 text-xl font-semibold text-slate-200 sm:text-2xl">
            {personal.role}
          </p>

          <p
            aria-live="polite"
            className="mt-2 min-h-[1.75rem] font-mono text-sm text-slate-400 sm:text-base"
          >
            <span className="text-emerald-400">&gt;</span> I {displayedPhrase}
            <span
              aria-hidden="true"
              className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-emerald-400 align-middle"
            />
          </p>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
            {personal.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/20 transition-all hover:-translate-y-0.5 hover:bg-emerald-400"
            >
              <span>View Projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={personal.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/80 px-6 py-3.5 text-sm font-semibold text-slate-100 transition-all hover:-translate-y-0.5 hover:border-emerald-500/50 hover:text-emerald-400"
            >
              <FileDown className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </div>

          <div className="mt-8 flex items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-wider text-slate-500">
              Connect
            </span>
            <span className="h-px w-8 bg-slate-800" aria-hidden="true" />
            <a
              href={social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 text-slate-400 transition-all hover:-translate-y-0.5 hover:border-emerald-500/50 hover:text-emerald-400"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 text-slate-400 transition-all hover:-translate-y-0.5 hover:border-emerald-500/50 hover:text-emerald-400"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={social.email}
              aria-label="Send email to Jay Modi"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 text-slate-400 transition-all hover:-translate-y-0.5 hover:border-emerald-500/50 hover:text-emerald-400"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="lg:col-span-5"
        >
          <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/90 shadow-2xl shadow-black/50 transition-transform duration-300 hover:-translate-y-1">
            <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
              </div>
              <span className="font-mono text-xs text-slate-400">
                {brand.handle}
              </span>
            </div>

            <div className="relative aspect-square w-full overflow-hidden bg-slate-950">
              <Image
                src={personal.avatarSrc}
                alt={personal.avatarAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 420px"
                className="object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"
              />
            </div>

            <div className="space-y-1.5 border-t border-slate-800 bg-slate-950/80 p-4 font-mono text-xs leading-relaxed text-slate-400">
              <p>
                <span className="font-semibold text-emerald-400">$</span>{" "}
                whoami
              </p>
              <p className="text-slate-200">
                jay_modi · QA tester · support engineer
              </p>
              <p>
                <span className="font-semibold text-emerald-400">$</span> cat
                location.txt
              </p>
              <p className="text-slate-300">{personal.location}</p>
              <p>
                <span className="font-semibold text-emerald-400">$</span>{" "}
                status
              </p>
              <p className="text-emerald-400">
                {personal.availability.toLowerCase()}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
