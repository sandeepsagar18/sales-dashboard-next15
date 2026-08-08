import { SalesDashboard } from "@/components/organisms/SalesDashboard";

export function DashboardTemplate() {
  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
        <SalesDashboard />
      </div>
    </main>
  );
}
