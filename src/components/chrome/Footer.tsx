import Link from "next/link";
import { AnimatedIcon, IconHoverGroup } from "@/components/icons/AnimatedIcon";
import { BackToTop } from "@/components/chrome/BackToTop";
import { site } from "@/content/site";
import { toolLogos } from "@/content/toolLogos";
import { navSections } from "@/lib/sections";

function BrandMark({ d, size = 16 }: { d: string; size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

/** One job: how to reach him. The email is the action; everything else is quiet. */
export function Footer() {
  const year = new Date().getFullYear();

  const socials = [
    { label: "LinkedIn", href: site.linkedin, d: toolLogos.linkedin.d },
    { label: "GitHub", href: site.github, d: toolLogos.github.d },
  ];

  return (
    <footer id="contact" className="relative scroll-mt-24 bg-ink text-paper">
      <div className="mx-auto max-w-[1200px] px-5 pt-f89 pb-f34 sm:px-8 md:px-16">
        <div className="grid grid-cols-1 gap-f34 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-f55">
          <div>
            <h2 className="font-display text-[clamp(2.75rem,8vw,5rem)] leading-[0.95] font-semibold tracking-[-0.055em]">
              Still <span className="text-energy">curious?</span>
            </h2>
            <p className="mt-6 max-w-md font-body text-base leading-relaxed text-paper/65 sm:text-lg">
              If you&apos;re working on something involving data, ML, education, or sports, I&apos;d
              love to hear about it.
            </p>
          </div>

          <div className="flex flex-col gap-5 lg:items-end">
            <IconHoverGroup
              as="a"
              href={`mailto:${site.email}`}
              className="group inline-flex items-center gap-3 self-start rounded-full bg-energy py-2.5 pr-2.5 pl-6 font-body text-[15px] font-semibold text-ink transition-[translate,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_-16px_rgba(255,143,31,0.75)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-energy lg:self-end"
            >
              {site.email}
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-energy transition-transform duration-300 group-hover:-rotate-45">
                <AnimatedIcon icon="arrow-right" size={16} playOnView={false} />
              </span>
            </IconHoverGroup>

            <ul className="flex gap-2 lg:justify-end">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full px-4 py-2 font-body text-sm text-paper/75 ring-1 ring-paper/15 transition-colors duration-300 hover:bg-paper hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-energy"
                  >
                    <BrandMark d={s.d} />
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-f55 flex flex-col gap-5 border-t border-paper/10 pt-7 font-body text-sm text-paper/50 md:mt-f89 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {site.name} · {site.location}
          </p>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {navSections.filter((s) => s.id !== "contact").map((s) => (
                <li key={s.id}>
                  <a href={`/#${s.id}`} className="transition-colors hover:text-paper">
                    {s.navLabel}
                  </a>
                </li>
              ))}
              <li>
                <Link href="/works" className="transition-colors hover:text-paper">
                  All works
                </Link>
              </li>
            </ul>
          </nav>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
