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
      <div className="absolute -top-32 -left-40 h-[520px] w-[520px] rounded-full bg-sky opacity-70 blur-3xl" />
      <div className="absolute top-[22%] -right-40 h-[460px] w-[460px] rounded-full bg-blush opacity-70 blur-3xl" />
      <div className="absolute bottom-[14%] left-[18%] h-[380px] w-[520px] rounded-full bg-energy/20 blur-3xl" />
    </div>
  );
}
