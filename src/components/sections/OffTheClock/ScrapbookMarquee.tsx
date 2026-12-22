import Image from "next/image";
import { PauseOffscreen } from "@/components/primitives/PauseOffscreen";
import { cn } from "@/lib/cn";
import { scrapbook } from "@/content/scrapbook";

/** Classic album photo corner — the little paper pocket a print slides into. */
function PhotoCorner({ className }: { className: string }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute h-5 w-5 bg-ink/85 [clip-path:polygon(0_0,100%_0,0_100%)] ${className}`}
    />
  );
}

/** Every print is the same height, and 1.272 (the root of the golden ratio) across or upright. The scrapbook strip: prints mounted on cream album card with photo corners, captions in an italic serif… */
export function ScrapbookMarquee() {
  return (
    <PauseOffscreen className="relative left-1/2 w-screen -translate-x-1/2 overflow-hidden py-8 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
      <div className="group flex w-max items-center gap-6 animate-[marquee_70s_linear_infinite] hover:[animation-play-state:paused] motion-reduce:animate-none sm:gap-10">
        {[0, 1].map((set) => (
          <div key={set} className="flex items-center gap-6 pr-6 sm:gap-10 sm:pr-10" aria-hidden={set === 1}>
            {scrapbook.map((item, i) => (
              <figure
                key={i}
                style={{ transform: `rotate(${item.rotate * 0.6}deg)` }}
                className="relative w-fit shrink-0 bg-cream p-3 pb-4 shadow-[0_1px_0_rgba(13,23,48,0.06),0_14px_30px_-18px_rgba(13,23,48,0.45)] ring-1 ring-ink/5 transition-transform duration-300 hover:z-10 hover:rotate-0! hover:scale-[1.04] sm:p-4 sm:pb-5"
              >
                <div className="relative">
                  <Image
                    src={item.src}
                    alt={item.caption}
                    placeholder="blur"
                    sizes={item.src.width > item.src.height ? "296px" : "183px"}
                    className={cn("h-[233px] bg-mist object-cover", item.src.width > item.src.height ? "w-[296px]" : "w-[183px]")}
                  />
                  <PhotoCorner className="-top-1.5 -left-1.5" />
                  <PhotoCorner className="-top-1.5 -right-1.5 rotate-90" />
                  <PhotoCorner className="-right-1.5 -bottom-1.5 rotate-180" />
                  <PhotoCorner className="-bottom-1.5 -left-1.5 -rotate-90" />
                </div>
                <figcaption className="mt-f13 w-0 min-w-full font-serif text-lg leading-tight text-ink/80 sm:text-xl">
                  {item.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        ))}
      </div>
    </PauseOffscreen>
  );
}
