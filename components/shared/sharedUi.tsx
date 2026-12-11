"use client";

import { ChevronLeft, Sparkles } from "lucide-react";

interface PageShellProps {
  mood?: {
    id: string;
    name: string;
    description: string;
    icon: React.ReactNode;
    color: string;
  };
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export const PageShell = ({ mood, title, subtitle, children }: PageShellProps) => (
  <main className="min-h-screen w-full bg-[#f7f4f7] pb-16 dark:bg-slate-950">
    <div className="mx-auto w-full max-w-6xl px-4 md:px-6">
      <button className="flex items-center gap-1.5 py-6 text-sm font-medium text-light-muted transition-colors hover:text-plum" onClick={() => window.history.back()}>
        <ChevronLeft className="h-5 w-5" />
        Back to moods
      </button>

      <header className="relative isolate overflow-hidden rounded-3xl border border-white/70 px-6 py-10 shadow-sm md:px-12 md:py-14" style={{ background: `linear-gradient(120deg, ${mood?.color ?? "#6B4E71"}28 0%, var(--mood-hero-surface) 62%)` }}>
        <div className="absolute -right-16 -top-20 -z-10 h-56 w-56 rounded-full opacity-20 blur-3xl" style={{ backgroundColor: mood?.color ?? "#6B4E71" }} />
        <div className="flex max-w-2xl flex-col items-start gap-5">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/75 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-plum shadow-sm">
            <Sparkles className="h-3.5 w-3.5" />
            Your mood, your next read
          </span>
          <div className="flex items-start gap-4 md:gap-6">
            {mood && <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/80 text-4xl shadow-sm md:h-20 md:w-20 md:text-5xl">{mood.icon}</span>}
            <div>
              <h1 className="font-raleway text-3xl font-extrabold leading-tight tracking-tight text-plum-dark md:text-5xl">{title}</h1>
              {subtitle && <p className="mt-3 max-w-xl text-sm leading-relaxed text-light-muted md:text-base">{subtitle}</p>}
            </div>
          </div>
        </div>
      </header>

      <div className="mt-8 rounded-3xl border border-border-light bg-white p-5 shadow-sm md:p-8">{children}</div>
    </div>
  </main>
);
