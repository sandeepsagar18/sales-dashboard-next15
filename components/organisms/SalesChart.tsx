"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { SalesPoint } from "@/lib/sales-data";

export type ChartType = "bar" | "line" | "pie";

type SalesChartProps = {
  data: SalesPoint[];
  type: ChartType;
};

const pieColors = ["#0f172a", "#0284c7", "#14b8a6", "#f59e0b", "#8b5cf6", "#e11d48"];

const formatCurrency = (value: number) => `$${(value / 1000).toFixed(0)}k`;

export function SalesChart({ data, type }: SalesChartProps) {
  if (data.length === 0) {
    return (
      <div className="flex h-[360px] items-center justify-center rounded-xl bg-slate-50 text-sm text-slate-500">
        No months meet the selected threshold.
      </div>
    );
  }

  if (type === "pie") {
    return (
      <div className="h-[360px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} dataKey="sales" nameKey="month" cx="50%" cy="50%" outerRadius={120} label>
              {data.map((entry, index) => (
                <Cell key={`${entry.month}-${index}`} fill={pieColors[index % pieColors.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(value: number) => `$${value.toLocaleString()}`} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    );
  }

  if (type === "line") {
    return (
      <div className="h-[360px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
            <XAxis dataKey="month" tickLine={false} axisLine={false} />
            <YAxis tickFormatter={formatCurrency} tickLine={false} axisLine={false} width={55} />
            <Tooltip formatter={(value: number) => `$${value.toLocaleString()}`} />
            <Legend />
            <Line type="monotone" dataKey="sales" stroke="#0284c7" strokeWidth={3} dot={{ r: 4 }} name="Sales" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    );
  }

  return (
    <div className="h-[360px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
          <XAxis dataKey="month" tickLine={false} axisLine={false} />
          <YAxis tickFormatter={formatCurrency} tickLine={false} axisLine={false} width={55} />
          <Tooltip formatter={(value: number) => `$${value.toLocaleString()}`} />
          <Legend />
          <Bar dataKey="sales" fill="#0284c7" radius={[6, 6, 0, 0]} name="Sales" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
