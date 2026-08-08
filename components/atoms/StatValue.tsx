type StatValueProps = {
  label: string;
  value: string;
  hint?: string;
};

export function StatValue({ label, value, hint }: StatValueProps) {
  return (
    <div>
      <p className="text-sm font-medium text-slate-500">{label}</p>
      <p className="mt-2 text-2xl font-bold tracking-tight text-slate-950">{value}</p>
      {hint ? <p className="mt-1 text-xs text-slate-400">{hint}</p> : null}
    </div>
  );
}
