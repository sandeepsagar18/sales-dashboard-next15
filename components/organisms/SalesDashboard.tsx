"use client";

import { useMemo, useState } from "react";
import { ChartCard } from "@/components/molecules/ChartCard";
import { FilterBar } from "@/components/molecules/FilterBar";
import { StatCard } from "@/components/molecules/StatCard";
import { SalesChart, type ChartType } from "@/components/organisms/SalesChart";
import { salesByYear } from "@/lib/sales-data";

const years = [2024, 2023, 2022] as const;
type Year = (typeof years)[number];

export function SalesDashboard() {
  const [year, setYear] = useState<Year>(2024);
  const [threshold, setThreshold] = useState(0);
  const [chartType, setChartType] = useState<ChartType>("bar");

  const yearData = salesByYear[year];
  const filteredData = useMemo(
    () => yearData.filter((item) => item.sales >= threshold),
    [yearData, threshold]
  );

  const totalSales = yearData.reduce((sum, item) => sum + item.sales, 0);
  const filteredTotal = filteredData.reduce((sum, item) => sum + item.sales, 0);
  const averageMonthly = totalSales / yearData.length;
  const peak = yearData.reduce((best, current) => (current.sales > best.sales ? current : best));

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-semibold text-sky-600">Sales overview</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-950">Revenue by year</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
            Explore monthly sales for 2022–2024. The dashboard uses a small mock dataset inspired by
            the structure of Kaggle retail/FMCG sales datasets.
          </p>
        </div>
        <div className="flex gap-2 rounded-xl bg-slate-100 p-1">
          {years.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setYear(item)}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                year === item ? "bg-white text-slate-950 shadow-sm" : "text-slate-500 hover:text-slate-900"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label={`${year} total sales`} value={`$${totalSales.toLocaleString()}`} change="Annual" />
        <StatCard label="Average / month" value={`$${Math.round(averageMonthly).toLocaleString()}`} change="12 months" />
        <StatCard label="Peak month" value={peak.month} change={`$${peak.sales.toLocaleString()}`} />
        <StatCard
          label="Filtered sales"
          value={`$${filteredTotal.toLocaleString()}`}
          change={`${filteredData.length} months`}
          positive={filteredData.length > 0}
        />
      </div>

      <FilterBar
        threshold={threshold}
        onThresholdChange={setThreshold}
        chartType={chartType}
        onChartTypeChange={setChartType}
      />

      <ChartCard
        title={`${year} monthly sales`}
        description={`Showing ${filteredData.length} of ${yearData.length} months with sales ≥ $${threshold.toLocaleString()}.`}
      >
        <SalesChart data={filteredData} type={chartType} />
      </ChartCard>
    </div>
  );
}
