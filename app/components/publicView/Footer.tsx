import React from "react";

export default function Footer() {
  return (
    <footer className="w-full bg-slate-900 text-slate-300 pt-16 pb-12 px-6 border-t border-slate-800 shadow-inner">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Varumärke / Namn */}
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-bold tracking-tight text-white">MittFöretag</h2>
          <p className="text-sm text-slate-400 mt-1">Skapar moderna lösningar för framtiden.</p>
        </div>

        {/* Länkar / Navigering */}
        <div className="flex flex-wrap justify-center gap-8 text-sm font-medium">
          <a href="#" className="hover:text-white transition-colors">
            Tjänster
          </a>
          <a href="#" className="hover:text-white transition-colors">
            Om oss
          </a>
          <a href="#" className="hover:text-white transition-colors">
            Kontakt
          </a>
          <a href="#" className="hover:text-white transition-colors">
            Integritetspolicy
          </a>
        </div>
      </div>

      {/* Avskiljare & Copyright */}
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-slate-800/60 text-center text-xs text-slate-500">
        <p>&copy MittFöretag. Alla rättigheter förbehållna.</p>
      </div>
    </footer>
  );
}
