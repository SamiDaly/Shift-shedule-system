import Link from "next/link";
import Footer from "./Footer";

export default function Features() {
  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col justify-between selection:bg-indigo-500 selection:text-slate-900">
      {/* 1. HERO SECTION */}
      <section className="relative px-6 pt-24 pb-20 md:pt-36 md:pb-32 text-center max-w-5xl mx-auto flex flex-col items-center">
        <span className="inline-block px-4 py-1.5 mb-6 text-xs font-semibold tracking-wider text-indigo-400 uppercase bg-indigo-500/10 border border-indigo-500/20 rounded-full">
          WorkForce management
        </span>

        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-6 leading-[1.1]">
          Simplify your workflow, <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-indigo-400 via-sky-400 to-emerald-400 bg-clip-text text-transparent">
            manage your team.
          </span>
        </h1>

        <h3 className="text-lg sm:text-xl text-slate-500 max-w-2xl font-normal leading-relaxed mb-10">
          Schedule smarter, manage availability and keep track of working hours — all in one place.
        </h3>

        <div>
          <Link
            href="/admin"
            className="px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-xl shadow-lg shadow-indigo-500/25 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
          >
            Get started for free
          </Link>
        </div>
      </section>

      {/* 2. AUTOMATISK TEXT SLIDER (MARQUEE) */}
      <section className="w-full bg-indigo-600/10 border-y border-indigo-500/20 py-6 overflow-hidden">
        <div className="flex w-[200%] animate-[marquee_20s_linear_infinite] whitespace-nowrap">
          <span className="text-2xl sm:text-4xl font-black uppercase tracking-wider text-indigo-400/80 mx-8">
            • Smart Scheduling • Availability Management • Time Tracking • Team Management • Workflow Optimization
          </span>
          <span className="text-2xl sm:text-4xl font-black uppercase tracking-wider text-indigo-400/80 mx-8">
            • Smart Scheduling • Availability Management • Time Tracking • Team Management • Workflow Optimization
          </span>
        </div>
      </section>

      {/* 3. FEATURE CARDS (Fixad dimma och kontrast) */}
      <section className="max-w-7xl mx-auto px-6 py-24 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-8 bg-slate-50 border border-slate-200 rounded-2xl hover:bg-white hover:border-indigo-400 hover:shadow-xl hover:shadow-indigo-500/10 transition-all duration-300 hover:-translate-y-1 group">
            <button className="w-full text-left font-bold text-lg text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors flex items-center justify-between">
              Smart Scheduling
              <span className="inline-block transition-transform group-hover:translate-x-1">&rarr;</span>
            </button>
            <p className="text-sm text-slate-600 leading-relaxed font-normal">
              Create and publish weekly employee schedules effortlessly.
            </p>
          </div>

          <div className="p-8 bg-slate-50 border border-slate-200 rounded-2xl hover:bg-white hover:border-indigo-400 hover:shadow-xl hover:shadow-indigo-500/10 transition-all duration-300 hover:-translate-y-1 group">
            <button className="w-full text-left font-bold text-lg text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors flex items-center justify-between">
              Availability Management
              <span className="inline-block transition-transform group-hover:translate-x-1">&rarr;</span>
            </button>
            <p className="text-sm text-slate-600 leading-relaxed font-normal">
              Let employees submit their availability directly into the platform.
            </p>
          </div>

          <div className="p-8 bg-slate-50 border border-slate-200 rounded-2xl hover:bg-white hover:border-indigo-400 hover:shadow-xl hover:shadow-indigo-500/10 transition-all duration-300 hover:-translate-y-1 group">
            <button className="w-full text-left font-bold text-lg text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors flex items-center justify-between">
              Time Tracking
              <span className="inline-block transition-transform group-hover:translate-x-1">&rarr;</span>
            </button>
            <p className="text-sm text-slate-600 leading-relaxed font-normal">
              Track working hours with personal check-in and check-out tools.
            </p>
          </div>

          <div className="p-8 bg-slate-50 border border-slate-200 rounded-2xl hover:bg-white hover:border-indigo-400 hover:shadow-xl hover:shadow-indigo-500/10 transition-all duration-300 hover:-translate-y-1 group">
            <button className="w-full text-left font-bold text-lg text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors flex items-center justify-between">
              Team Management
              <span className="inline-block transition-transform group-hover:translate-x-1">&rarr;</span>
            </button>
            <p className="text-sm text-slate-600 leading-relaxed font-normal">
              Manage employees and workplace information seamlessly.
            </p>
          </div>
        </div>
      </section>

      {/* 4. CTA SECTION */}
      <section className="max-w-5xl mx-auto px-6 pb-24 text-center">
        <div className="p-10 rounded-3xl bg-gradient-to-b from-slate-900 to-slate-900/40 border border-slate-800">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">Redo att ta kontroll över ert schema?</h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm mb-6">
            Starta din kostnadsfria provperiod idag och effektivisera hela teamets arbetsflöde.
          </p>
          <button className="px-6 py-3 bg-white text-slate-950 font-semibold rounded-lg hover:bg-slate-200 transition-colors">
            Kom igång nu
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}
