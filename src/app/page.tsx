import Link from "next/link";

export default function Landing() {
  return (
    <div className="min-h-screen flex flex-col">

      {/* Nav */}
      <nav className="sticky top-0 z-50 border-b" style={{background: "var(--bg-main)", borderColor: "var(--border-color)"}}>
        <div className="mx-auto flex items-center justify-between" style={{maxWidth: 1024, padding: "0 24px", height: 56}}>
          <Link href="/" className="flex items-center gap-2.5 no-underline">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{background: "var(--accent)"}}>
              <div className="w-2.5 h-2.5 rounded-full bg-white" />
            </div>
            <span className="font-bold text-base" style={{color: "var(--text-primary)"}}>Apt</span>
          </Link>
          <div className="flex items-center gap-6 text-sm">
            <Link href="/merchant/getting-started" style={{color: "var(--text-secondary)"}} className="hover:text-[var(--text-primary)] transition-colors">Merchant</Link>
            <Link href="/developer/architecture" style={{color: "var(--text-secondary)"}} className="hover:text-[var(--text-primary)] transition-colors">Developer</Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <header className="relative overflow-hidden border-b" style={{borderColor: "var(--border-color)", background: "var(--bg-muted)"}}>
        <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full opacity-10" style={{background: "radial-gradient(circle, #6366f1 0%, transparent 70%)"}} />
          <div className="absolute -bottom-32 -left-32 w-80 h-80 rounded-full opacity-10" style={{background: "radial-gradient(circle, #22c55e 0%, transparent 70%)"}} />
        </div>
        <div className="relative mx-auto" style={{ maxWidth: 1024, padding: "100px 24px 72px" }}>
          <div className="flex items-center gap-3 text-sm mb-10 font-medium" style={{ color: "var(--text-tertiary)" }}>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-wide" style={{background: "var(--accent-soft)", color: "var(--accent)"}}>
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
              v2.0 &mdash; Open Source
            </span>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold tracking-tight leading-[1.08]" style={{color: "var(--text-primary)"}}>
                Build mobile apps.
                <br />
                <span className="bg-gradient-to-r from-[#6366f1] to-[#22c55e] bg-clip-text text-transparent">No code required.</span>
              </h1>
              <p className="mt-6 text-lg leading-relaxed" style={{ color: "var(--text-secondary)", maxWidth: 480 }}>
                Full-stack drag-and-drop mobile app builder. Visual page editor,
                AI-powered generation, collaborative preview, and one-click publishing
                to app stores.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link href="/merchant/getting-started" className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all" style={{background: "linear-gradient(135deg, #6366f1, #4f46e5)"}}>
                  Merchant Docs
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                </Link>
                <Link href="/developer/architecture" className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold border-2 transition-all hover:-translate-y-0.5" style={{borderColor: "var(--border-color)", color: "var(--text-primary)"}}>
                  Developer Docs
                </Link>
              </div>
            </div>

            {/* Phone mockup */}
            <div className="hidden lg:flex justify-center">
              <div className="relative w-[280px]">
                <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-b from-zinc-800 to-zinc-900 shadow-2xl shadow-zinc-900/30" />
                <div className="relative mx-auto w-[260px] rounded-[2.5rem] border-4 border-zinc-700 overflow-hidden" style={{background: "#0f172a", aspectRatio: "9/19"}}>
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-6 bg-zinc-900 rounded-b-2xl z-10" />
                  <div className="p-4 pt-8 space-y-3">
                    <div className="h-4 w-24 rounded-full" style={{background: "#6366f1"}} />
                    <div className="h-3 w-full rounded-full bg-zinc-800" />
                    <div className="h-3 w-3/4 rounded-full bg-zinc-800" />
                    <div className="grid grid-cols-2 gap-2 pt-2">
                      {[0,1].map(i => (
                        <div key={i} className="h-20 rounded-xl bg-zinc-800/60" style={{boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.05)"}}>
                          <div className="p-2 space-y-1.5">
                            <div className="h-8 rounded-lg bg-zinc-700/50" />
                            <div className="h-2 w-16 rounded-full bg-zinc-700/30" />
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {[0,1,2].map(i => (
                        <div key={i} className="h-12 rounded-lg bg-zinc-800/60" style={{boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.05)"}} />
                      ))}
                    </div>
                    <div className="h-2 w-full rounded-full bg-zinc-800" />
                    <div className="h-2 w-5/6 rounded-full bg-zinc-800" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Stats */}
      <section className="border-b" style={{borderColor: "var(--border-color)", background: "var(--bg-elevated)"}}>
        <div className="mx-auto" style={{maxWidth: 1024, padding: "48px 24px"}}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "20+", label: "Block Types" },
              { value: "5", label: "AI Providers" },
              { value: "50+", label: "API Endpoints" },
              { value: "3", label: "Platform Targets" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-3xl font-bold tracking-tight" style={{background: "linear-gradient(135deg, #6366f1, #22c55e)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"}}>
                  {s.value}
                </div>
                <div className="mt-1 text-sm font-medium" style={{color: "var(--text-tertiary)"}}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Perspective cards */}
      <section className="border-b" style={{borderColor: "var(--border-color)", background: "var(--bg-muted)"}}>
        <div className="mx-auto" style={{maxWidth: 1024, padding: "80px 24px"}}>
          <div className="text-center mb-12">
            <div className="text-xs font-semibold uppercase tracking-widest mb-3" style={{color: "var(--text-tertiary)"}}>Documentation</div>
            <h2 className="text-3xl font-bold tracking-tight" style={{color: "var(--text-primary)"}}>Choose your perspective</h2>
            <p className="mt-3 text-base" style={{color: "var(--text-secondary)"}}>Tailored docs for how you use Apt.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <Link href="/merchant/getting-started" className="group relative overflow-hidden rounded-2xl border-2 bg-white transition-all hover:shadow-lg hover:-translate-y-0.5" style={{borderColor: "var(--border-color)", background: "var(--bg-elevated)"}}>
              <div className="absolute inset-0 opacity-[0.03] bg-gradient-to-br from-indigo-500 to-transparent" />
              <div className="relative p-8">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 shadow-sm" style={{background: "#eef2ff", color: "#6366f1"}}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="14" x="3" y="3" rx="2"/><path d="M4 21h16"/><path d="M10 21V3"/><path d="M14 21V3"/></svg>
                </div>
                <h3 className="text-xl font-bold mb-2" style={{color: "var(--text-primary)"}}>Merchant Docs</h3>
                <p className="text-sm leading-relaxed" style={{color: "var(--text-secondary)"}}>
                  For app creators. Use the page builder, manage blocks, configure navigation,
                  generate pages with AI, and publish to stores.
                </p>
                <div className="mt-6 flex items-center gap-1 text-sm font-semibold group-hover:gap-3 transition-all" style={{color: "#6366f1"}}>
                  Get started
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                </div>
              </div>
            </Link>
            <Link href="/developer/architecture" className="group relative overflow-hidden rounded-2xl border-2 transition-all hover:shadow-lg hover:-translate-y-0.5" style={{borderColor: "var(--border-color)", background: "var(--bg-elevated)"}}>
              <div className="absolute inset-0 opacity-[0.03] bg-gradient-to-br from-emerald-500 to-transparent" />
              <div className="relative p-8">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 shadow-sm" style={{background: "#f0fdf4", color: "#22c55e"}}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
                </div>
                <h3 className="text-xl font-bold mb-2" style={{color: "var(--text-primary)"}}>Developer Docs</h3>
                <p className="text-sm leading-relaxed" style={{color: "var(--text-secondary)"}}>
                  For contributors and integrators. Architecture, Rust API modules, database
                  schema, frontend internals, and deployment config.
                </p>
                <div className="mt-6 flex items-center gap-1 text-sm font-semibold group-hover:gap-3 transition-all" style={{color: "#22c55e"}}>
                  Read the docs
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-b" style={{borderColor: "var(--border-color)", background: "var(--bg-elevated)"}}>
        <div className="mx-auto" style={{maxWidth: 1024, padding: "80px 24px"}}>
          <div className="text-center mb-12">
            <div className="text-xs font-semibold uppercase tracking-widest mb-3" style={{color: "var(--text-tertiary)"}}>Features</div>
            <h2 className="text-3xl font-bold tracking-tight" style={{color: "var(--text-primary)"}}>Everything you need to ship a mobile app</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { title: "Visual Page Builder", desc: "Drag-and-drop canvas with 20+ block types. Style, nest, and configure actions visually.", icon: "M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" },
              { title: "AI Page Generation", desc: "Describe your app in plain English. AI generates pages with blocks, settings, and realistic content.", icon: "M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" },
              { title: "Collaborative Preview", desc: "Real-time WebSocket preview with collaborator cursors. See changes as they happen, together.", icon: "M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 7a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" },
              { title: "Multi-Provider AI", desc: "Works with OpenAI, Groq, Gemini, OpenRouter, and local Ollama. Automatic fallback if one provider fails.", icon: "M12 2a10 10 0 0110 10c0 2.76-2 5-4 5h-3.5a2.5 2.5 0 000 5H16v2H8v-2h1.5a2.5 2.5 0 000-5H6c-2 0-4-2.24-4-5A10 10 0 0112 2z" },
              { title: "One-Click Publish", desc: "Versioned config snapshots with 60s cache. Mobile clients update automatically without app store review.", icon: "M5 12h14M12 5l7 7-7 7" },
              { title: "EAS Builds & OTA", desc: "Trigger Expo builds from the dashboard. Push over-the-air updates to published apps instantly.", icon: "M13 2L3 14h9l-1 8 10-12h-9l1-8z" },
            ].map((f) => (
              <div key={f.title} className="group rounded-xl p-6 border transition-all hover:shadow-md" style={{borderColor: "var(--border-color)", background: "var(--bg-elevated)", boxShadow: "var(--shadow-sm)"}}>
                <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-4 transition-colors" style={{background: "var(--accent-soft)", color: "var(--accent)"}}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d={f.icon} />
                  </svg>
                </div>
                <h3 className="font-semibold text-base mb-2" style={{color: "var(--text-primary)"}}>{f.title}</h3>
                <p className="text-sm leading-relaxed" style={{color: "var(--text-secondary)"}}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech stack */}
      <section className="border-b" style={{borderColor: "var(--border-color)", background: "var(--bg-muted)"}}>
        <div className="mx-auto" style={{maxWidth: 1024, padding: "80px 24px"}}>
          <div className="text-center mb-12">
            <div className="text-xs font-semibold uppercase tracking-widest mb-3" style={{color: "var(--text-tertiary)"}}>Tech Stack</div>
            <h2 className="text-3xl font-bold tracking-tight" style={{color: "var(--text-primary)"}}>Built with modern tools</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { layer: "Backend", tech: ["Rust", "Actix-web 4", "SQLite", "JWT", "WebSocket"], color: "#6366f1" },
              { layer: "AI", tech: ["OpenAI", "Groq", "Gemini", "OpenRouter", "Ollama"], color: "#22c55e" },
              { layer: "Frontend", tech: ["React 19", "Redux Toolkit", "TypeScript 6", "Vite 8"], color: "#f59e0b" },
              { layer: "Mobile", tech: ["Expo SDK 54", "RN 0.81", "AsyncStorage"], color: "#ec4899" },
            ].map((s) => (
              <div key={s.layer} className="rounded-xl p-6 border transition-all hover:shadow-md" style={{borderColor: "var(--border-color)", background: "var(--bg-elevated)", boxShadow: "var(--shadow-sm)"}}>
                <div className="text-xs font-semibold uppercase tracking-wider mb-4" style={{color: s.color}}>{s.layer}</div>
                <ul className="space-y-2">
                  {s.tech.map((t) => (
                    <li key={t} className="flex items-center gap-2.5 text-sm" style={{color: "var(--text-secondary)"}}>
                      <span className="inline-block w-1.5 h-1.5 rounded-full" style={{background: s.color}} />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{background: "var(--bg-elevated)"}}>
        <div className="mx-auto text-center" style={{maxWidth: 640, padding: "80px 24px 64px"}}>
          <h2 className="text-3xl font-bold tracking-tight mb-4" style={{color: "var(--text-primary)"}}>Ready to build?</h2>
          <p className="text-base leading-relaxed mb-8" style={{color: "var(--text-secondary)"}}>
            Start with the quick start commands, or dive into the docs for your role.
          </p>
          <pre className="p-5 rounded-xl text-sm leading-relaxed text-left !mb-0" style={{background: "#0f172a", color: "#94a3b8"}}>
{`# Start building
cargo run                 → :8080
npm install && npm run dev → :5173
cd mobile-expo && npx expo start`}
          </pre>
        </div>
      </section>

      <footer className="border-t" style={{borderColor: "var(--border-color)", background: "var(--bg-muted)"}}>
        <div className="mx-auto" style={{maxWidth: 1024, padding: "24px"}}>
          <div className="flex flex-wrap items-center justify-between gap-4 text-sm" style={{color: "var(--text-secondary)"}}>
            <div className="flex items-center gap-3">
              <span className="font-semibold" style={{color: "var(--text-primary)"}}>Apt</span>
              <span className="text-xs" style={{color: "var(--text-tertiary)"}}>Open source mobile app builder</span>
            </div>
            <nav className="flex gap-6">
              <Link href="/merchant/getting-started" className="hover:text-[var(--accent)] transition-colors">Merchant Docs</Link>
              <Link href="/developer/architecture" className="hover:text-[var(--accent)] transition-colors">Developer Docs</Link>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  );
}
