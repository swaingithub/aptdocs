"use client";

import { Sun, Moon } from "lucide-react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function Topbar() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  return (
    <header className="h-16 border-b border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md sticky top-0 z-40 flex items-center justify-end px-8 transition-colors">
      <div className="flex items-center gap-2 text-xs">
        <span className="text-[var(--text-tertiary)]">Viewing as:</span>
        <span className="font-semibold text-[var(--accent)]">Developer</span>
        <span className="text-[var(--text-tertiary)]">·</span>
        <Link href="/merchant/getting-started" className="text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Switch to Merchant</Link>
      </div>
      <div className="flex items-center gap-3 ml-6">
        <button 
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors"
        >
          {mounted && theme === "dark" ? <Moon size={18} /> : <Sun size={18} />}
        </button>
      </div>
    </header>
  );
}
