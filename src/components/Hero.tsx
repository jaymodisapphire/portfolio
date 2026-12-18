"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  FileDown,
  Mail,
  MapPin,
  RotateCcw,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/Icons";
import { SpotlightCard } from "@/components/SpotlightCard";
import { portfolioData } from "@/data/portfolio";

interface TerminalEntry {
  id: number;
  command: string;
  output: string;
  tone?: "accent" | "default";
}

const INITIAL_ENTRIES: TerminalEntry[] = [
  {
    id: 1,
    command: "whoami",
    output: "jay_modi · QA Tester · Software Support Engineer",
    tone: "default",
  },
  {
    id: 2,
    command: "status",
    output: "Open to QA & Support roles · Gujarat, India",
    tone: "accent",
  },
];

const QUICK_COMMANDS = ["whoami", "skills", "qa-flow", "contact", "help"];

export function Hero() {
  const { personal, social, brand } = portfolioData;
  const words = personal.typingRoles;

  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const [entries, setEntries] = useState<TerminalEntry[]>(INITIAL_ENTRIES);
  const [cmdInput, setCmdInput] = useState("");
  const terminalScrollRef = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    const el = terminalScrollRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [entries]);

  const executeCommand = (rawCommand: string) => {
    const normalized = rawCommand.trim().toLowerCase();
    if (!normalized) return;

    if (normalized === "clear") {
      setEntries([]);
      setCmdInput("");
      return;
    }

    let output = "";
    let tone: "accent" | "default" = "default";

    switch (normalized) {
      case "whoami":
        output = `${personal.name} · ${personal.role} (${personal.location})`;
        break;
      case "status":
        output = `${personal.availability} — ready for manual QA & support teams`;
        tone = "accent";
        break;
      case "skills":
        output =
          "Manual Testing, Test Cases, Bug Reporting, Regression, SDLC/STLC, SQL, React.js, REST APIs";
        break;
      case "qa-flow":
        output =
          "1. Reproduce reliably -> 2. Isolate SQL/API logs -> 3. Document clear steps -> 4. Verify fix";
        tone = "accent";
        break;
      case "contact":
        output = `Email: ${personal.email} | GitHub: github.com/jaymodi993`;
        tone = "accent";
        break;
      case "help":
        output =
          "Commands: whoami, status, skills, qa-flow, contact, clear";
        break;
      default:
        output = `zsh: command not found: ${normalized} (try 'help')`;
        break;
    }

    setEntries((prev) => [
      ...prev,
      { id: Date.now() + Math.random(), command: normalized, output, tone },
    ]);
    setCmdInput("");
  };

  const handleTerminalSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    executeCommand(cmdInput);
  };

  const displayedPhrase = (words[wordIndex] ?? "").slice(0, charIndex);

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-900/80 py-16 sm:py-24 lg:py-28"
    >
      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-7"
        >
          <div className="mb-6 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>{personal.availability}</span>
            <span className="text-slate-600">·</span>
            <span className="inline-flex items-center gap-1 text-slate-300">
              <MapPin
                className="h-3 w-3 text-emerald-400"
                aria-hidden="true"
              />
              {personal.location}
            </span>
          </div>

          <p className="font-mono text-sm text-emerald-400">
            {personal.greeting}
          </p>

          <h1 className="mt-2 bg-gradient-to-br from-slate-50 via-slate-100 to-slate-400 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-6xl lg:text-7xl">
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
              className="group inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/20 transition-all hover:-translate-y-0.5 hover:bg-emerald-400 hover:shadow-emerald-400/30"
            >
              <span>View Projects</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href={personal.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/80 px-6 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-emerald-500/50 hover:text-emerald-400"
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
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 text-slate-400 transition-all hover:-translate-y-0.5 hover:border-emerald-500/50 hover:text-emerald-400 hover:shadow-[0_0_16px_rgba(16,185,129,0.2)]"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 text-slate-400 transition-all hover:-translate-y-0.5 hover:border-emerald-500/50 hover:text-emerald-400 hover:shadow-[0_0_16px_rgba(16,185,129,0.2)]"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={social.email}
              aria-label="Send email to Jay Modi"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 text-slate-400 transition-all hover:-translate-y-0.5 hover:border-emerald-500/50 hover:text-emerald-400 hover:shadow-[0_0_16px_rgba(16,185,129,0.2)]"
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
          <SpotlightCard className="shadow-2xl shadow-black/60 backdrop-blur-md">
            <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
              </div>
              <span className="font-mono text-xs text-slate-400">
                {brand.handle}
              </span>
              <button
                type="button"
                onClick={() => setEntries(INITIAL_ENTRIES)}
                aria-label="Reset interactive terminal"
                title="Reset terminal"
                className="text-slate-500 transition-colors hover:text-emerald-400"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-950">
              <Image
                src={personal.avatarSrc}
                alt={personal.avatarAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 420px"
                className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"
              />
              <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between rounded-lg border border-slate-800/90 bg-slate-950/85 px-3 py-1.5 backdrop-blur-md">
                <span className="font-mono text-[11px] text-slate-300">
                  Interactive Terminal
                </span>
                <span className="font-mono text-[11px] text-emerald-400">
                  click or type below
                </span>
              </div>
            </div>

            <div className="border-t border-slate-800 bg-slate-950/90 p-4 font-mono text-xs">
              <div className="mb-3 flex flex-wrap gap-1.5">
                {QUICK_COMMANDS.map((cmd) => (
                  <button
                    key={cmd}
                    type="button"
                    onClick={() => executeCommand(cmd)}
                    className="rounded-md border border-slate-800 bg-slate-900 px-2 py-1 text-[11px] text-slate-300 transition-colors hover:border-emerald-500/50 hover:bg-emerald-500/10 hover:text-emerald-300"
                  >
                    ${" "}
                    {cmd}
                  </button>
                ))}
              </div>

              <div
                ref={terminalScrollRef}
                className="max-h-32 space-y-2 overflow-y-auto pr-1 leading-relaxed"
              >
                {entries.map((entry) => (
                  <div key={entry.id}>
                    <p className="text-slate-400">
                      <span className="font-semibold text-emerald-400">$</span>{" "}
                      {entry.command}
                    </p>
                    <p
                      className={
                        entry.tone === "accent"
                          ? "text-emerald-300"
                          : "text-slate-200"
                      }
                    >
                      {entry.output}
                    </p>
                  </div>
                ))}
              </div>

              <form
                onSubmit={handleTerminalSubmit}
                className="mt-2.5 flex items-center gap-2 border-t border-slate-800/80 pt-2.5"
              >
                <label htmlFor="hero-terminal-input" className="sr-only">
                  Terminal command input
                </label>
                <span className="font-semibold text-emerald-400">$</span>
                <input
                  id="hero-terminal-input"
                  type="text"
                  value={cmdInput}
                  onChange={(e) => setCmdInput(e.target.value)}
                  placeholder="type 'help', 'skills', 'qa-flow'..."
                  autoComplete="off"
                  spellCheck={false}
                  className="w-full bg-transparent text-xs text-slate-100 placeholder:text-slate-600 focus:outline-none"
                />
              </form>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}
