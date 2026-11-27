import { getSession } from "@/app/lib/auth/session";

export default async function TopBar() {
  const session = await getSession();

  if (!session) return null;

  return (
    <header className="flex h-16 items-center justify-end border-b border-slate-200 bg-white px-8">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-600 text-sm font-bold text-white">
          {session.name.charAt(0).toUpperCase()}
        </div>
        <span className="text-sm font-semibold text-slate-800">{session.name}</span>
      </div>
    </header>
  );
}
