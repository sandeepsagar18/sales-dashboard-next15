import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 py-12 text-white">
      <section className="w-full max-w-3xl rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur md:p-12">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-sky-300">
          SalesPulse
        </p>
        <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
          Sales analytics, kept simple.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 md:text-lg">
          A Next.js 15 + TypeScript + Tailwind dashboard demonstrating Atomic Design,
          responsive charts, filtering, and reusable UI components.
        </p>
        <Link
          href="/dashboard"
          className="mt-8 inline-flex rounded-xl bg-white px-5 py-3 font-semibold text-slate-950 transition hover:bg-slate-200"
        >
          Open dashboard →
        </Link>
      </section>
    </main>
  );
}
