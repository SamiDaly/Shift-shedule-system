"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { logoutAction } from "@/app/serverAction/logoutAction";

type NavigationBarProps = {
  companyName: string;
  userName: string;
};

export default function NavigationBar({ companyName, userName }: NavigationBarProps) {
  const pathname = usePathname();

  const linkStyle = (href: string) =>
    `whitespace-nowrap rounded-xl px-3.5 py-2 text-sm font-medium transition ${
      pathname === href
        ? "bg-violet-100/90 font-semibold text-violet-950 ring-1 ring-violet-500/40"
        : "text-slate-600 hover:bg-violet-50 hover:text-violet-900"
    }`;

  return (
    <header className="sticky top-0 z-20 border-b-2 border-violet-500/80 bg-white/95 backdrop-blur">
      <div className="mx-auto flex min-h-16 max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-2.5">
        {/* Vänster: SHIFT-logga + Företagsnamn */}
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-950 text-base font-black text-white shadow-sm">
            S
          </span>
          <div className="leading-tight">
            <span className="block text-lg font-extrabold tracking-tight text-slate-900">SHIFT</span>
            <span className="block text-xs font-medium text-violet-700">{companyName}</span>
          </div>
        </div>

        {/* Mitten: Meny-länkar */}
        <nav aria-label="Huvudmeny" className="overflow-x-auto">
          <ul className="flex items-center gap-1">
            <li>
              <Link href="/dashboard" className={linkStyle("/dashboard")}>
                Översikt
              </Link>
            </li>
            <li>
              <Link href="/dashboard/schedule" className={linkStyle("/dashboard/schedule")}>
                Schemaläggning
              </Link>
            </li>
            <li>
              <Link href="/dashboard/employees" className={linkStyle("/dashboard/employees")}>
                Personal
              </Link>
            </li>
            <li>
              <Link href="/dashboard/time-reports" className={linkStyle("/dashboard/time-reports")}>
                Tidrapportering
              </Link>
            </li>
            <li>
              <Link href="/dashboard/time-clock" className={linkStyle("/dashboard/time-clock")}>
                Stämpelklocka
              </Link>
            </li>
            <li>
              <Link href="/dashboard/settings" className={linkStyle("/dashboard/settings")}>
                Inställningar
              </Link>
            </li>
          </ul>
        </nav>

        {/* Höger: Användare + Logga ut */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-violet-600 text-xs font-bold text-white">
              {userName.charAt(0).toUpperCase()}
            </div>
            <span className="text-sm font-semibold text-slate-800">{userName}</span>
          </div>

          <form action={logoutAction}>
            <button
              type="submit"
              className="rounded-xl border border-violet-200 bg-white px-3.5 py-1.5 text-sm font-medium text-slate-700 transition hover:border-violet-400 hover:bg-violet-50 hover:text-violet-900"
            >
              Logga ut
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}
