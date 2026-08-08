import { Badge } from "@/components/atoms/Badge";
import { StatValue } from "@/components/atoms/StatValue";

type StatCardProps = {
  label: string;
  value: string;
  change: string;
  positive?: boolean;
};

export function StatCard({ label, value, change, positive = true }: StatCardProps) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft">
      <div className="flex items-start justify-between gap-4">
        <StatValue label={label} value={value} />
        <Badge tone={positive ? "positive" : "negative"}>{change}</Badge>
      </div>
    </article>
  );
}
