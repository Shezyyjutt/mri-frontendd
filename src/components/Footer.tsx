import { BrainCircuit, Code, Link2, Mail } from "lucide-react";
import { Container } from "./Container";

export function Footer() {
  return (
    <footer className="border-t border-white/40 bg-white/30 backdrop-blur dark:border-slate-700 dark:bg-slate-950/55">
      <Container className="py-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-sm">
              <BrainCircuit size={18} />
            </span>
            <div>
              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Cloud-Based MRI Image Enhancement System
              </div>
              <div className="mt-1 text-xs text-slate-700 dark:text-slate-300">
                Final Year Project • Developed by :{" "}
                <span className="font-medium">Shahbaz Raza</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              className="inline-flex items-center gap-2 rounded-xl bg-white/70 px-3 py-2 text-xs font-semibold text-slate-800 ring-1 ring-slate-300 transition hover:-translate-y-0.5 hover:bg-white dark:bg-slate-900/75 dark:text-slate-100 dark:ring-slate-600 dark:hover:bg-slate-800"
              href="https://github.com/Shezyyjutt"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <Code size={16} />
              GitHub
            </a>
            <a
              className="inline-flex items-center gap-2 rounded-xl bg-white/70 px-3 py-2 text-xs font-semibold text-slate-800 ring-1 ring-slate-300 transition hover:-translate-y-0.5 hover:bg-white dark:bg-slate-900/75 dark:text-slate-100 dark:ring-slate-600 dark:hover:bg-slate-800"
              href="https://www.linkedin.com/in/shahbaz-raza-2264a72b2/"
              aria-label="LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Link2 size={16} />
              Social
            </a>
            <a
              className="inline-flex items-center gap-2 rounded-xl bg-white/70 px-3 py-2 text-xs font-semibold text-slate-800 ring-1 ring-slate-300 transition hover:-translate-y-0.5 hover:bg-white dark:bg-slate-900/75 dark:text-slate-100 dark:ring-slate-600 dark:hover:bg-slate-800"
              href="mailto:shezijutt671@gmail.com"
              aria-label="Email"
            >
              <Mail size={16} />
              Contact
            </a>
          </div>
        </div>

        <div className="mt-8 text-xs text-slate-700 dark:text-slate-300">
          © {new Date().getFullYear()} • Shahbaz Raza. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}
