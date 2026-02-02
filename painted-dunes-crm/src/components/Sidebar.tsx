"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Building2,
  Send,
  Music2,
} from "lucide-react";

const nav = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/contacts", label: "Contacts", icon: Users },
  { href: "/venues", label: "Venues", icon: Building2 },
  { href: "/outreach", label: "Outreach", icon: Send },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 shrink-0 border-r border-dune-800 bg-dune-950/80 flex flex-col">
      <div className="p-6 border-b border-dune-800">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-dune-500 to-dune-700 flex items-center justify-center">
            <Music2 className="w-5 h-5 text-dune-100" />
          </div>
          <span className="font-display font-semibold text-lg text-dune-100">
            Painted Dunes
          </span>
        </Link>
        <p className="text-xs text-dune-500 mt-1 ml-11">Outreach CRM</p>
      </div>
      <nav className="p-3 flex-1">
        <ul className="space-y-0.5">
          {nav.map(({ href, label, icon: Icon }) => {
            const active = pathname === href || (href !== "/" && pathname.startsWith(href));
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    active
                      ? "bg-dune-800/80 text-dune-100"
                      : "text-dune-400 hover:bg-dune-800/50 hover:text-dune-200"
                  }`}
                >
                  <Icon className="w-5 h-5 shrink-0" />
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
