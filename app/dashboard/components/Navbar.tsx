"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { logoutAction } from "@/app/serverAction/logoutAction";

type NavigationBarProps = {
  companyName: string;
};

export default function NavigationBar({ companyName }: NavigationBarProps) {
  const pathname = usePathname();

  const linkStyle = (href: string) =>
    `block rounded-xl px-4 py-2.5 text-sm font-medium transition ${
      pathname === href
        ? "border-l-4 border-violet-600 bg-violet-100/80 font-semibold text-violet-950"
        : "text-slate-600 hover:bg-violet-50 hover:text-violet-900"
    }`;

  return (
    <aside className="flex min-h-screen w-64 shrink-0 flex-col justify-between border-r-2 border-violet-500 bg-violet-50/40 px-4 py-6">
      {/* Övre delen: SHIFT-logga + Företagsnamn + Meny */}
      <div>
        <div className="mb-8 flex items-center gap-3 px-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-950 text-lg font-black text-white shadow-sm">
            S
          </span>
          <div>
            <span className="block text-xl font-extrabold tracking-tight text-slate-900">SHIFT</span>
            <span className="block text-xs font-medium text-violet-700">{companyName}</span>
          </div>
        </div>

        <nav aria-label="Huvudmeny">
          <ul className="space-y-1.5">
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
      </div>

      {/* Nedre delen av sidbaren: Logga ut */}
      <div className="border-t border-violet-200/70 pt-4">
        <form action={logoutAction}>
          <button
            type="submit"
            className="w-full rounded-xl border border-violet-200 bg-white px-4 py-2.5 text-left text-sm font-medium text-slate-700 transition hover:border-violet-400 hover:bg-violet-50 hover:text-violet-900"
          >
            Logga ut
          </button>
        </form>
      </div>
    </aside>
  );
}
