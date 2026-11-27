import Link from "next/link";

export default function PublicHeader() {
  return (
    <header className="w-full bg-slate-900 border-b border-gray-800 px-6 lg:px-16 py-5">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl font-black tracking-widest text-white uppercase">
            SHIFTS<span className="text-blue-500">.</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm text-gray-300">
          <Link href="#features" className="hover:text-white transition-colors">
            Features
          </Link>
          <Link href="#pricing" className="hover:text-white transition-colors">
            Pricing
          </Link>
          <Link href="#about" className="hover:text-white transition-colors">
            About
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="rounded-lg px-4 py-2 text-sm font-medium text-white hover:text-gray-300 transition-colors"
          >
            Sign In
          </Link>
          <Link
            href="/admin"
            className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-gray-900 shadow-sm hover:bg-gray-100 transition-colors"
          >
            Register
          </Link>
        </div>
      </div>
    </header>
  );
}
