# Apt Docs

Documentation site for [Apt](https://github.com/swaingithub/apt) — a visual no-code mobile app builder.

Built with Next.js 16 and hosted on the Apt API server.

## About Apt

Apt lets you build mobile apps visually. Use the drag-and-drop page builder to design screens, configure navigation, manage data collections, wire up actions, and publish — all without writing code.

- **Visual Page Builder** — 22 block types: Layout, Content, Forms, and Data
- **Data Collections** — Structured tables with CRUD, bound to dynamic Table/List blocks
- **State Variables** — Global state with text interpolation and action wiring
- **E-Commerce Presets** — 15 pre-built blocks (product grid, cart, checkout, etc.)
- **Standalone Export** — Publish as a self-contained HTML file with full runtime
- **Rust API Backend** — Actix-web 4 server with SQLite, JWT auth, and EAS build integration
- **Expo Mobile Runtime** — React Native app that fetches and renders published configs

## Docs Sections

| Path | Audience | Content |
|------|----------|---------|
| `/merchant/*` | App creators | Building apps visually: editor tour, page builder, blocks, collections, state, templates, publishing |
| `/developer/*` | Contributors/integrators | Architecture, Rust API modules, frontend internals, mobile runtime, API reference, deployment |

## Local Development

```bash
npm install
npm run dev    # → http://localhost:3000
npm run build  # Static export → out/
```

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **Styling:** Tailwind CSS 4 + CSS custom properties
- **Icons:** Lucide React
- **Theme:** next-themes (light/dark mode)
- **Font:** Geist (Sans + Mono) via next/font
