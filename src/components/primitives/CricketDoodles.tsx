import { cn } from "@/lib/cn";

/** Soft colour washes behind the hero. */
export function CricketDoodles({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute top-0 -bottom-56 left-1/2 -z-10 w-screen -translate-x-1/2 overflow-hidden",
        "[mask-image:linear-gradient(to_bottom,black_0%,black_55%,transparent_100%)]",
        className,
      )}
    >
      <div className="absolute -top-48 -left-56 h-[680px] w-[680px] bg-[radial-gradient(closest-side,var(--color-sky)_35%,transparent)] opacity-70" />
      <div className="absolute top-[calc(22%-70px)] -right-[230px] h-[600px] w-[600px] bg-[radial-gradient(closest-side,var(--color-blush)_35%,transparent)] opacity-70" />
      <div className="absolute bottom-[calc(14%-70px)] left-[calc(18%-70px)] h-[520px] w-[660px] bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-energy)_20%,transparent)_30%,transparent)]" />
    </div>
  );
}
