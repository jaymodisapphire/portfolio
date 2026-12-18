import { ArrowUp } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-900 bg-slate-950 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-sm text-slate-400 sm:flex-row sm:px-6 lg:px-8">
        <p>
          © {currentYear} {portfolioData.footer.copyrightName} ·{" "}
          <span className="text-slate-500">
            {portfolioData.footer.locationNote}
          </span>
        </p>

        <a
          href="#top"
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/70 px-3.5 py-2 font-mono text-xs text-slate-300 transition-colors hover:border-emerald-500/50 hover:text-emerald-400"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
