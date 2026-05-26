"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Layers, 
  Server, 
  Smartphone, 
  Terminal, 
  Rocket, 
  Component
} from "lucide-react";

const navItems = [
  { 
    section: "Getting started", 
    items: [
      { href: "/developer/architecture", label: "Architecture", icon: Layers }
    ] 
  },
  {
    section: "Core",
    items: [
      { href: "/developer/backend", label: "Backend API", icon: Server },
      { href: "/developer/frontend", label: "Frontend App", icon: Component },
      { href: "/developer/mobile", label: "Mobile Runtime", icon: Smartphone },
    ],
  },
  {
    section: "Reference",
    items: [
      { href: "/developer/api", label: "API Reference", icon: Terminal },
      { href: "/developer/deployment", label: "Deployment", icon: Rocket },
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
          <p>Docs</p>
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
