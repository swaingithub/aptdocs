"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Paintbrush, 
  Settings, 
  Rocket, 
  BookOpen,
  Grid3x3,
  Database,
  Variable,
  Layers
} from "lucide-react";

const navItems = [
  { 
    section: "Getting started", 
    items: [
      { href: "/merchant/getting-started", label: "Overview", icon: BookOpen },
      { href: "/merchant/editor-layout", label: "Editor Layout", icon: LayoutDashboard },
    ] 
  },
  {
    section: "Builder",
    items: [
      { href: "/merchant/page-builder", label: "Page Builder", icon: Paintbrush },
      { href: "/merchant/blocks", label: "Blocks Reference", icon: Grid3x3 },
      { href: "/merchant/templates", label: "Templates", icon: Layers },
    ],
  },
  {
    section: "Data",
    items: [
      { href: "/merchant/collections", label: "Data Collections", icon: Database },
      { href: "/merchant/state-variables", label: "State Variables", icon: Variable },
    ],
  },
  {
    section: "Publish",
    items: [
      { href: "/merchant/theme-settings", label: "Theme & Settings", icon: Settings },
      { href: "/merchant/publishing", label: "Publishing", icon: Rocket },
    ],
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sidebar">
      <div className="logo-area">
        <Link href="/">
          <div className="w-6 h-6 rounded-md bg-white flex items-center justify-center mr-1">
            <div className="w-3 h-3 rounded-full bg-black" />
          </div>
          <h1>Apt</h1>
          <p>Merchant</p>
        </Link>
      </div>
      <nav style={{ padding: "8px 0", paddingBottom: "40px" }}>
        {navItems.map((group) => (
          <div key={group.section}>
            <div className="sidebar-section">{group.section}</div>
            {group.items.map((item) => {
              const active = pathname === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="sidebar-link"
                  data-active={active}
                >
                  <Icon size={16} strokeWidth={active ? 2.5 : 2} className={active ? "text-indigo-400" : "text-zinc-500"} />
                  {item.label}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>
    </aside>
  );
}
