import { redirect } from "next/navigation";
import { getSession } from "../lib/auth/session";
import NavigationBar from "./components/Navbar";
import TopBar from "./components/TopBar";

export const instant = false;

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();

  if (!session) {
    redirect("/login");
  }

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      <NavigationBar companyName={session.companyName} />

      <div className="flex flex-1 flex-col">
        <TopBar />
        <main className="flex-1 p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
