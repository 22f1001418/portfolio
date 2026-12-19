import { AnimatedIcon, IconHoverGroup } from "@/components/icons/AnimatedIcon";
import { CricketBall } from "@/components/animate-ui/icons/cricket";
import { BackToTop } from "@/components/chrome/BackToTop";
import { site } from "@/content/site";
import { toolLogos } from "@/content/toolLogos";
import { navSections } from "@/lib/sections";

function BrandMark({ d, size = 20 }: { d: string; size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  const channels = [
    {
      label: "Email",
      href: `mailto:${site.email}`,
      icon: <AnimatedIcon icon="mail" size={20} playOnView={false} />,
      primary: true,
    },
    {
      label: "LinkedIn",
      href: site.linkedin,
      icon: <BrandMark d={toolLogos.linkedin.d} />,
      primary: false,
    },
    {
      label: "GitHub",
      href: site.github,
      icon: <BrandMark d={toolLogos.github.d} />,
      primary: false,
    },
  ];

  return (
    <footer id="contact" className="relative scroll-mt-24 overflow-hidden bg-ink text-paper">
      {/* A ball left in the corner of the ground. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -right-16 text-paper/[0.05] md:-top-24 md:-right-10"
      >
        <span className="block animate-[spin_40s_linear_infinite] motion-reduce:animate-none">
          <CricketBall size={360} />
        </span>
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,var(--color-energy),transparent)] opacity-60"
      />

      <div className="relative mx-auto max-w-[1200px] px-5 pt-20 pb-14 sm:px-8 md:px-16 md:pt-28 md:pb-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end">
          <div>
            <h2 className="font-display text-[clamp(2.75rem,8vw,5.25rem)] leading-[0.9] font-bold tracking-tight uppercase">
              Still <span className="text-energy">curious?</span>
            </h2>
            <p className="mt-6 max-w-md font-body text-base leading-relaxed text-paper/70 sm:text-lg">
              If you&apos;re working on something involving data, ML, education, or sports, I&apos;d
              love to hear about it.
            </p>
          </div>

          {/* Every way to reach him, once. */}
          <ul className="flex flex-col gap-3">
            {channels.map((c) => (
              <li key={c.label}>
                <IconHoverGroup
                  as="a"
                  href={c.href}
                  {...(c.primary ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                  className={
                    "group flex items-center gap-4 rounded-2xl px-4 py-3.5 transition-[background-color,transform,box-shadow] duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-energy sm:px-5 " +
                    (c.primary
                      ? "bg-energy text-ink shadow-[0_14px_40px_-18px_rgba(255,143,31,0.7)]"
                      : "bg-paper/[0.04] ring-1 ring-paper/10 hover:bg-paper/[0.08]")
                  }
                >
                  <span
                    className={
                      "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl " +
                      (c.primary ? "bg-ink text-energy" : "bg-paper/10 text-paper")
                    }
                  >
                    {c.icon}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-lg leading-tight font-bold">
                      {c.label}
                    </span>
                  </span>
                  <span className="shrink-0 transition-transform duration-300 group-hover:translate-x-1">
                    <AnimatedIcon icon="arrow-right" size={18} playOnView={false} />
                  </span>
                </IconHoverGroup>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Name, sections, back to top */}
      <div className="relative border-t border-paper/10">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-5 py-8 sm:px-8 md:flex-row md:items-center md:justify-between md:px-16">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-paper font-display text-sm font-bold text-ink">
              K<span className="ml-px h-1.5 w-1.5 rounded-full bg-energy" />
            </span>
            <span>
              <span className="block font-display text-base font-bold">{site.name}</span>
              <span className="block font-body text-sm text-paper/55">{site.location}</span>
            </span>
          </div>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-3 font-body text-sm text-paper/70">
              {navSections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="transition-colors hover:text-energy">
                    {s.navLabel}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <BackToTop />
        </div>
      </div>

      <div className="relative border-t border-paper/10">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-2 px-5 py-6 font-body text-xs text-paper/45 sm:px-8 md:flex-row md:items-start md:justify-between md:px-16">
          <span>
            © {year} {site.name}
          </span>
          <span className="max-w-xl md:text-right">
            Built with Next.js, caffeine, Stack Overflow tabs I definitely closed, and an
            unreasonable amount of cricket in the background.
            <span className="mt-1 block text-paper/30">
              No models were overfit during the making of this portfolio.
            </span>
          </span>
        </div>
      </div>
    </footer>
  );
}
