import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="mb-4 font-mono text-xs tracking-widest text-ink-muted uppercase">
        404 — Left this one alone.
      </p>
      <h1 className="mb-6 font-display text-5xl leading-[0.95] font-bold tracking-tight text-ink uppercase md:text-7xl">
        That&apos;s outside
        <br />
        off stump.
      </h1>
      <Link
        href="/"
        className="rounded-full bg-ink px-6 py-3 font-mono text-sm tracking-widest text-paper uppercase transition-colors hover:bg-data"
      >
        Back to the crease →
      </Link>
    </main>
  );
}
