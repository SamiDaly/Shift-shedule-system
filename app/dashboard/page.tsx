import { redirect } from "next/navigation";
import { getSession } from "@/app/lib/auth/session"; // kontrollera att sökvägen matchar din mapp

export const instant = false;

export default async function DashboardPage() {
  const session = await getSession();

  if (!session) {
    redirect("/login");
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Översikt, Hi</h1>
          <p className="text-xs text-slate-500">Här är läget just nu</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-violet-200/70 bg-white p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-violet-700">Anställda</span>
            <span className="rounded-full bg-violet-50 px-2 py-0.5 text-xs font-medium text-violet-700">
              Aktivt team
            </span>
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900">12</p>
          <p className="mt-1 text-xs text-slate-500">Schemalagda och klara för veckan</p>
        </div>

        <div className="rounded-xl border border-violet-200/70 bg-white p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-violet-700">
              Schemalagda pass denna vecka
            </span>
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900">34</p>
          <p className="mt-1 text-xs text-slate-500">Fördelade över veckans dagar</p>
        </div>

        <div className="rounded-xl border border-violet-200/70 bg-white p-4">
          <span className="text-xs font-semibold uppercase tracking-wide text-violet-700">Obemannade pass</span>
          <p className="mt-2 text-2xl font-bold text-slate-900">2</p>
          <p className="mt-1 text-xs text-slate-500">Behöver tilldelas en person</p>
        </div>

        <div className="rounded-xl border border-violet-200/70 bg-white p-4">
          <span className="text-xs font-semibold uppercase tracking-wide text-violet-700">Väntande förfrågningar</span>
          <p className="mt-2 text-2xl font-bold text-slate-900">3</p>
          <p className="mt-1 text-xs text-slate-500">Väntar på godkännande</p>
        </div>
      </div>
    </div>
  );
}
