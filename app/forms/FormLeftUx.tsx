"use client";
import Link from "next/link";

export default function FormLeftUx() {
  return (
    <section className="flex flex-col justify-between bg-[#111827] p-8 text-white md:p-12">
      <div>
        <Link href="/" className="text-3xl font-bold tracking-tight">
          SHIFTS<span className="text-blue-400">.</span>
        </Link>
      </div>

      <div className="my-12 max-w-md">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">Workforce management</p>

        <h2 className="text-4xl font-bold leading-tight md:text-5xl bg-gradient-to-r from-indigo-400 via-sky-400 to-emerald-400 bg-clip-text text-transparent">
          Manage your team.
          <br />
          Simplify your shifts.
        </h2>

        <p className="mt-6 text-lg leading-relaxed text-gray-400">
          Schedule smarter, manage availability and keep track of working hours — all in one place.
        </p>
      </div>

      <div>
        <p className="mb-4 text-sm text-gray-400">Get started with SHIFTS</p>

        <div className="flex gap-3">
          <Link href="/login" className="rounded-lg px-6 py-3 font-medium transition">
            Sign In
          </Link>
          <Link href="/admin" className="rounded-lg px-6 py-3 font-medium transition">
            Register
          </Link>
        </div>
      </div>
    </section>
  );
}
