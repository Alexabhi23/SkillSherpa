"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { useLogout, useMe } from "@/lib/hooks/use-auth";

const NAV_ITEMS = [
  { href: "/dashboard", label: "DASHBOARD" },
  { href: "/roadmap", label: "ROADMAP" },
  { href: "/careers", label: "CAREERS" },
  { href: "/quiz", label: "QUIZ" },
  { href: "/gap", label: "GAP" },
  { href: "/projects", label: "PROJECTS" },
  { href: "/interview", label: "INTERVIEW" },
  { href: "/insights", label: "INSIGHTS" },
  { href: "/onboarding", label: "ONBOARDING" },
];

export function NavShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const { data: user } = useMe();
  const logout = useLogout();

  const renderLinks = (onSelect?: () => void) => (
    <ul className="flex flex-col divide-y divide-line border-t-2 border-b-2 border-ink">
      {NAV_ITEMS.map((item) => {
        const active =
          pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={onSelect}
              className={[
                "block px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider",
                active
                  ? "bg-ink text-paper"
                  : "bg-paper text-ink hover:bg-surface",
              ].join(" ")}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-paper text-ink">
      {/* Mobile top bar */}
      <header className="md:hidden border-b-2 border-ink bg-paper">
        <div className="flex items-center justify-between px-4 py-3">
          <Link
            href="/dashboard"
            className="font-mono text-sm font-bold uppercase tracking-wider text-ink"
          >
            SKILLSHERPA
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            className="border-2 border-ink bg-paper px-3 py-1 font-mono text-xs font-bold uppercase text-ink hover:bg-ink hover:text-paper cursor-pointer"
          >
            {menuOpen ? "CLOSE" : "MENU"}
          </button>
        </div>
        {menuOpen ? (
          <nav aria-label="Mobile navigation" className="bg-paper">
            {renderLinks(() => setMenuOpen(false))}
            <div className="flex items-center justify-between px-4 py-3 bg-surface">
              <span className="font-mono text-xs text-muted truncate">
                {user?.email || "SIGNED IN"}
              </span>
              <button
                type="button"
                onClick={() => logout.mutate()}
                className="border-2 border-ink bg-paper px-3 py-1 font-mono text-xs font-bold uppercase hover:bg-ink hover:text-paper cursor-pointer"
              >
                LOG OUT
              </button>
            </div>
          </nav>
        ) : null}
      </header>

      {/* Desktop 240px left sidebar */}
      <aside className="hidden md:flex md:w-[240px] md:shrink-0 md:flex-col md:justify-between border-r-2 border-ink bg-paper">
        <div>
          <div className="border-b-2 border-ink bg-surface px-4 py-4">
            <Link
              href="/"
              className="font-mono text-sm font-bold uppercase tracking-wider text-ink block"
            >
              SKILLSHERPA
            </Link>
            <p className="font-mono text-[11px] uppercase text-muted mt-1">
              CAREER EXECUTION OS
            </p>
          </div>
          <nav aria-label="Main navigation" className="mt-4">
            {renderLinks()}
          </nav>
        </div>

        <div className="border-t-2 border-ink bg-surface p-4 space-y-3">
          <div className="font-mono text-xs text-muted truncate">
            {user?.email || "GUEST SESSION"}
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/styleguide"
              className="flex-1 border-2 border-ink bg-paper px-2 py-1.5 text-center font-mono text-[11px] font-bold uppercase text-ink hover:bg-ink hover:text-paper"
            >
              STYLEGUIDE
            </Link>
            <button
              type="button"
              onClick={() => logout.mutate()}
              className="flex-1 border-2 border-ink bg-paper px-2 py-1.5 font-mono text-[11px] font-bold uppercase text-ink hover:bg-ink hover:text-paper cursor-pointer"
            >
              LOG OUT
            </button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 min-w-0 bg-paper">
        <div className="mx-auto max-w-5xl p-4 sm:p-6 md:p-8">{children}</div>
      </main>
    </div>
  );
}
