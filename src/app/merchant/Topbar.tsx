"use client";

import Link from "next/link";

export function Topbar() {
  return (
    <header className="h-16 border-b border-[var(--border-color)] bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md sticky top-0 z-40 flex items-center justify-end px-8">
      <div className="flex items-center gap-2 text-xs">
        <span className="text-[var(--text-tertiary)]">Viewing as:</span>
        <span className="font-semibold text-[var(--accent)]">Merchant</span>
        <span className="text-[var(--text-tertiary)]">·</span>
        <Link href="/developer/architecture" className="text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Switch to Developer</Link>
      </div>
    </header>
  );
}
