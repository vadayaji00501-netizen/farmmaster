import { Sidebar } from "@/components/layout/sidebar";
import { DashboardStats } from "@/components/dashboard/dashboard-stats";
import { YieldChart } from "@/components/dashboard/yield-chart";

export default function HomePage() {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <main className="flex-1 overflow-auto p-8">
        <h1 className="text-3xl font-bold mb-8">Dashboard</h1>
        <div className="grid gap-6">
          <DashboardStats />
          <div className="grid gap-6 md:grid-cols-2">
            <YieldChart />
            {/* Add more charts/stats as needed */}
          </div>
        </div>
      </main>
    </div>
  );
}
