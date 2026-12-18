"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, Terminal, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const manualTargetRef = useRef<{ href: string; until: number } | null>(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const sections = portfolioData.nav
      .map((item) => ({
        href: item.href,
        el: document.getElementById(item.href.slice(1)),
      }))
      .filter(
        (item): item is { href: string; el: HTMLElement } => item.el !== null
      );

    if (sections.length === 0) return;

    let frameId = 0;

    const updateActiveSection = () => {
      const lock = manualTargetRef.current;
      if (lock && Date.now() < lock.until) {
        const target = sections.find((s) => s.href === lock.href);
        const top = target?.el.getBoundingClientRect().top;
        if (top === undefined || Math.abs(top - 88) > 24) {
          return;
        }
        manualTargetRef.current = null;
      }

      if (window.scrollY < 140) {
        setActiveSection("");
        return;
      }

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24;
      if (nearBottom) {
        setActiveSection(sections[sections.length - 1].href);
        return;
      }

      const triggerY = 160;
      let current = "";
      for (const section of sections) {
        if (section.el.getBoundingClientRect().top <= triggerY) {
          current = section.href;
        }
      }
      setActiveSection(current);
    };

    const handleScroll = () => {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(updateActiveSection);
    };

    const clearLock = () => {
      manualTargetRef.current = null;
    };

    const handleHashChange = () => {
      const hash = window.location.hash;
      if (sections.some((s) => s.href === hash)) {
        manualTargetRef.current = { href: hash, until: Date.now() + 900 };
        setActiveSection(hash);
      } else if (hash === "#top") {
        manualTargetRef.current = null;
        setActiveSection("");
      }
    };

    frameId = requestAnimationFrame(() => {
      const hash = window.location.hash;
      if (sections.some((s) => s.href === hash)) {
        manualTargetRef.current = { href: hash, until: Date.now() + 900 };
        setActiveSection(hash);
      } else {
        updateActiveSection();
      }
    });

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    window.addEventListener("hashchange", handleHashChange);
    window.addEventListener("wheel", clearLock, { passive: true });
    window.addEventListener("touchstart", clearLock, { passive: true });

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      window.removeEventListener("hashchange", handleHashChange);
      window.removeEventListener("wheel", clearLock);
      window.removeEventListener("touchstart", clearLock);
    };
  }, []);

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    if (href === "#top") {
      manualTargetRef.current = null;
      setActiveSection("");
      return;
    }
    manualTargetRef.current = { href, until: Date.now() + 900 };
    setActiveSection(href);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/75 backdrop-blur-xl">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8"
      >
        <a
          href="#top"
          onClick={() => handleNavClick("#top")}
          className="group inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-slate-100 transition-colors hover:text-emerald-400"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-emerald-400 transition-all group-hover:border-emerald-500/50 group-hover:shadow-[0_0_16px_rgba(16,185,129,0.25)]">
            <Terminal className="h-4 w-4" aria-hidden="true" />
          </span>
          <span>
            {portfolioData.brand.first}
            <span className="text-emerald-400">.</span>
            {portfolioData.brand.last}
          </span>
        </a>

        <ul className="hidden items-center gap-1.5 rounded-full border border-slate-800/80 bg-slate-900/50 p-1 md:flex">
          {portfolioData.nav.map((item) => {
            const isActive = activeSection === item.href;
            return (
              <li key={item.href} className="relative">
                <a
                  href={item.href}
                  onClick={() => handleNavClick(item.href)}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative z-10 block rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "text-emerald-300"
                      : "text-slate-400 hover:text-slate-100"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 -z-10 rounded-full border border-emerald-400/50 bg-emerald-500/20 shadow-[0_0_14px_rgba(16,185,129,0.2)]"
                    />
                  )}
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="hidden md:block">
          <a
            href="#contact"
            onClick={() => handleNavClick("#contact")}
            className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-400 transition-all hover:-translate-y-0.5 hover:border-emerald-400/70 hover:bg-emerald-500/20 hover:shadow-[0_0_20px_rgba(16,185,129,0.2)]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span>Hire Me</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-200 transition-colors hover:border-emerald-500/50 hover:text-emerald-400 md:hidden"
        >
          {isOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-slate-800/80 bg-slate-950/95 md:hidden"
          >
            <ul className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6">
              {portfolioData.nav.map((item) => {
                const isActive = activeSection === item.href;
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => handleNavClick(item.href)}
                      aria-current={isActive ? "location" : undefined}
                      className={`block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-emerald-500/15 text-emerald-400"
                          : "text-slate-300 hover:bg-slate-900 hover:text-emerald-400"
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
              <li className="pt-2">
                <a
                  href="#contact"
                  onClick={() => handleNavClick("#contact")}
                  className="block rounded-lg border border-emerald-500/40 bg-emerald-500/15 px-3 py-2.5 text-center text-sm font-semibold text-emerald-400 transition-colors hover:bg-emerald-500/25"
                >
                  Get in Touch
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        style={{ scaleX }}
        className="h-[2px] origin-left bg-gradient-to-r from-emerald-500 via-emerald-400 to-teal-300"
      />
    </header>
  );
}
