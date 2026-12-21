import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="mb-4 font-pixel text-2xl text-pitch">
        404 — Left this one alone.
      </p>
      <h1 className="mb-6 font-display text-5xl leading-none font-semibold tracking-[-0.05em] text-ink md:text-7xl">
        That&apos;s outside
        <br />
        off stump.
      </h1>
      <Link
        href="/"
        className="rounded-full bg-ink px-6 py-3 font-body text-[15px] font-semibold text-paper transition-colors hover:bg-data"
      >
        Back to the crease →
      </Link>
    </main>
  );
}
