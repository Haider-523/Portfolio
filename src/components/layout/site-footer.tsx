import Link from "next/link";
import {
  FacebookIcon,
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
  XIcon,
} from "@/components/icons";
import {
  availabilityNote,
  navLinks,
  profile,
} from "@/data/portfolio";
import { HoverLetters } from "@/components/motion/hover-letters";

/**
 * Site footer — redesigned (voice-note feedback, 23 Nov 2026: the
 * old footer "has no design at all — change the whole footer").
 * A deep forest green band, clearly separate from the page: brand +
 * the availability line, a Navigate column, and a Connect column
 * with labelled links (not bare icons). The bottom bar keeps the
 * copyright and the last-updated date. A server component — it
 * needs no interactivity, so it ships zero client JavaScript.
 * Colours use the navy/on-navy roles (the deep forest green from
 * the palette), so the band stays a distinct, readable band. The
 * lime accent marks the availability dot and the link hovers. The
 * year is computed once and cached ("use cache") because Next 16
 * forbids `new Date()` while prerendering; the site is rebuilt
 * on deploy, so the cached year stays correct.
 */
async function getYear(): Promise<number> {
  "use cache";
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const year = await getYear();
  const marqueeItems = [
    "OPEN TO WORK",
    ".NET BACKEND",
    "ASP.NET CORE",
    "C#",
    "SQL SERVER",
    "MULTAN, PAKISTAN",
  ];
  return (
    <footer className="bg-navy text-on-navy">
      {/* Marquee — slow repeating strip across the top of the
          footer band (Agentware-inspired). The track holds the
          items twice so the -50% loop is seamless. */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-b border-on-navy/10 py-2.5"
      >
        <div className="marquee-track flex w-max items-center gap-6 font-mono text-xs font-medium tracking-[0.2em] text-lime/80">
          {[0, 1].map((copy) => (
            <span key={copy} className="flex items-center gap-6">
              {marqueeItems.map((item) => (
                <span key={`${copy}-${item}`} className="flex items-center gap-6">
                  <span>{item}</span>
                  <span className="text-on-navy/40">✦</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
      <div className="mx-auto grid max-w-5xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="text-lg font-bold tracking-tight">Haider Zaman</p>
          <p className="mt-1 text-sm text-on-navy/70">
            {profile.title} — {profile.location}
          </p>
          <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-border bg-background/5 px-3 py-1 text-xs font-medium text-on-navy">
            <span
              aria-hidden="true"
              className="inline-block size-1.5 rounded-full bg-lime"
            />
            {availabilityNote}
          </p>
          <p className="mt-4 text-sm">
            <a
              href={`mailto:${profile.email}`}
              className="font-medium text-on-navy underline decoration-on-navy/40 underline-offset-4 transition-colors hover:decoration-on-navy"
            >
              {profile.email}
            </a>
          </p>
          {/* Terminal line — hacker touch, static text. */}
          <p className="mt-4 font-mono text-xs text-on-navy/60">
            <span className="text-lime">$</span> whoami — haider-zaman
          </p>
        </div>
        <nav aria-label="Footer">
          <p className="text-xs font-semibold uppercase tracking-wide text-on-navy/60">
            Navigate
          </p>
          <ul className="mt-4 space-y-2.5">
            {navLinks.map((link) => (
              <li key={link.id}>
                <Link
                  href={link.href}
                  className="text-sm text-on-navy/80 transition-colors hover:text-on-navy"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/blog"
                className="text-sm text-on-navy/80 transition-colors hover:text-on-navy"
              >
                Blog
              </Link>
            </li>
          </ul>
        </nav>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-on-navy/60">
            Connect
          </p>
          <ul className="mt-4 space-y-2.5">
            <li>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-on-navy/80 transition-colors hover:text-lime"
              >
                <GithubIcon className="size-4" />
                github.com/Haider-523
              </a>
            </li>
            <li>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-on-navy/80 transition-colors hover:text-lime"
              >
                <LinkedinIcon className="size-4" />
                linkedin.com/in/haiderzaman-dev
              </a>
            </li>
            <li>
              <a
                href={profile.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-on-navy/80 transition-colors hover:text-lime"
              >
                <InstagramIcon className="size-4" />
                instagram.com/haiderzaman5123
              </a>
            </li>
            <li>
              <a
                href={profile.x}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-on-navy/80 transition-colors hover:text-lime"
              >
                <XIcon className="size-4" />
                x.com/HaiderZama5123
              </a>
            </li>
            <li>
              <a
                href={profile.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm break-all text-on-navy/80 transition-colors hover:text-lime"
              >
                <FacebookIcon className="size-4 shrink-0" />
                facebook.com/profile.php?id=61563041495123
              </a>
            </li>
            <li>
              <a
                href={`tel:${profile.phone.replace(/-/g, "")}`}
                className="text-sm text-on-navy/80 transition-colors hover:text-lime"
              >
                {profile.phone}
              </a>
            </li>
          </ul>
        </div>
      </div>
      {/* Big faded wordmark — signature presence above the bottom
          bar, deliberately low-contrast so it stays a backdrop.
          Per-letter hover (30 Nov 2026, Haider's word, from the
          Agentware wordmark): the letter under the cursor tilts,
          turns lime, and lifts up — the faded letters light up
          one at a time. */}
      <p
        aria-hidden="true"
        className="mx-auto max-w-5xl px-4 text-center text-[13vw] leading-none font-bold tracking-tight text-on-navy/10 select-none sm:px-6 md:text-8xl"
      >
        <HoverLetters text="HAIDER ZAMAN" />
      </p>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-4 py-4 text-xs text-on-navy/60 sm:px-6">
          <p>© {year} Haider Zaman. All rights reserved.</p>
          <p className="flex flex-wrap items-center gap-4">
            <span className="font-mono">
              STATUS <span className="text-lime">●</span> AVAILABLE — .NET
              BACKEND — MULTAN, PAKISTAN
            </span>
            <a
              href="#top"
              className="font-mono font-medium text-on-navy/80 transition-colors hover:text-lime"
            >
              BACK TO TOP ↑
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
