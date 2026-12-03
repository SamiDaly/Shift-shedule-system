import { redirect } from "next/navigation";
import { getSession } from "../lib/auth/session";
import NavigationBar from "./components/Navbar";

export const instant = false;

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();

  if (!session) {
    redirect("/login");
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <NavigationBar companyName={session.companyName} userName={session.name} />

      <main className="mx-auto w-full max-w-7xl flex-1 p-6 lg:p-8">{children}</main>
    </div>
  );
}
