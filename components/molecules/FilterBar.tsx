"use client";

import { Input } from "@/components/atoms/Input";
import { Button } from "@/components/atoms/Button";

type ChartType = "bar" | "line" | "pie";

type FilterBarProps = {
  threshold: number;
  onThresholdChange: (value: number) => void;
  chartType: ChartType;
  onChartTypeChange: (value: ChartType) => void;
};

export function FilterBar({
  threshold,
  onThresholdChange,
  chartType,
  onChartTypeChange,
}: FilterBarProps) {
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-soft lg:flex-row lg:items-end lg:justify-between">
      <div className="w-full max-w-sm">
        <label htmlFor="threshold" className="mb-2 block text-sm font-semibold text-slate-700">
          Minimum monthly sales
        </label>
        <Input
          id="threshold"
          type="number"
          min={0}
          step={1000}
          value={threshold}
          onChange={(event) => onThresholdChange(Number(event.target.value) || 0)}
          placeholder="e.g. 100000"
        />
      </div>

      <div>
        <p className="mb-2 text-sm font-semibold text-slate-700">Chart type</p>
        <div className="flex gap-2">
          {(["bar", "line", "pie"] as ChartType[]).map((type) => (
            <Button key={type} active={chartType === type} onClick={() => onChartTypeChange(type)}>
              {type[0].toUpperCase() + type.slice(1)}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}
