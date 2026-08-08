type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  active?: boolean;
};

export function Button({ active = false, className = "", ...props }: ButtonProps) {
  return (
    <button
      type="button"
      className={`rounded-lg px-3 py-2 text-sm font-semibold transition ${
        active
          ? "bg-slate-900 text-white shadow-sm"
          : "bg-white text-slate-600 ring-1 ring-inset ring-slate-200 hover:bg-slate-50"
      } ${className}`}
      {...props}
    />
  );
}
