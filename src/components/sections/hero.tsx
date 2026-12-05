import Link from "next/link";
import { ArrowRight, Download, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import Image from "next/image";
import { HoverBrackets } from "@/components/motion/hover-brackets";
import { HoverLetters } from "@/components/motion/hover-letters";
import { heroIntro, profile } from "@/data/portfolio";
import { StatsGrid } from "@/components/sections/stats";
import { Button } from "@/components/ui/button";

/**
 * Hero — built for a recruiter's 6-second scan (offer first, name
 * second, proof third): eyebrow states the exact target role, the
 * headline states the offer, a credibility line follows, then 2–3
 * CTAs and the photo. Proof strip answers "can this person finish
 * real work?" — 300+ problems, 9+ competitions, CGPA 3.44, 64/64
 * tests passing on the real client system. No skill percentage bars,
 * no "passionate developer" fluff.
 *
 * Entrance animation is CSS-only (hero-enter keyframes in
 * globals.css, staggered by inline delay), so this stays a server
 * component with no JavaScript cost — the blocks rise and fade in
 * on load. Added 26 Nov at Haider's request for visible,
 * professional animation; reduced motion collapses it globally.
 */
export function Hero() {
  return (
    <section className="mx-auto max-w-5xl px-4 pb-16 pt-12 sm:px-6 sm:pt-16">
      <div className="grid items-start gap-10 md:grid-cols-[1fr_400px]">
        <div>
          {/* The "Seeking opportunities" pill used to sit here; it
              was removed 27 Nov 2026 on Haider's word (voice note)
              — the line stays in the footer only, so the hero opens
              straight on the name and the offer. */}
          <div className="hero-enter" style={{ animationDelay: "0.08s" }}>
            <p className="mt-4 flex items-center gap-2 text-sm font-semibold tracking-wide text-navy uppercase">
              <span aria-hidden="true" className="inline-block size-2 bg-lime" />
              {profile.roleLine}
            </p>
            <h1 className="mt-3 text-6xl font-extrabold leading-[1.02] tracking-tight text-navy sm:text-7xl">
              {/* Per-letter hover (30 Nov 2026, Haider's word, from
                  the Agentware wordmark): the letter under the
                  cursor tilts, turns lime, and lifts up. */}
              <HoverLetters text="Haider Zaman" />
            </h1>
          </div>
          <div className="hero-enter" style={{ animationDelay: "0.16s" }}>
            <p className="mt-4 max-w-xl text-xl font-medium leading-snug text-navy sm:text-2xl">
              Production code for real clients.
            </p>
            <p className="mt-3 max-w-xl text-lg leading-relaxed text-muted">
              {heroIntro}
            </p>
          </div>

          <div
            className="hero-enter mt-8 flex flex-wrap items-center gap-3"
            style={{ animationDelay: "0.24s" }}
          >
            <Button size="lg" asChild>
              <a
                href="/documents/HZ-Resume.pdf"
                download="Haider-Zaman-Resume.pdf"
              >
                <Download />
                Download Resume
              </a>
            </Button>
            <Button size="lg" variant="secondary" asChild>
              <Link href="/projects">
                View Projects
                <ArrowRight />
              </Link>
            </Button>
            <Button size="lg" variant="secondary" asChild>
              <a href={`mailto:${profile.email}`}>
                <Mail />
                Contact
              </a>
            </Button>
          </div>

          <div
            className="hero-enter mt-8 flex items-center gap-2"
            style={{ animationDelay: "0.32s" }}
          >
            <Button
              variant="ghost"
              size="icon"
              asChild
              aria-label="GitHub"
              className="hover:text-accent"
            >
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <GithubIcon className="size-5" />
              </a>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              asChild
              aria-label="LinkedIn"
              className="hover:text-accent"
            >
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                <LinkedinIcon className="size-5" />
              </a>
            </Button>
            <a
              href={`mailto:${profile.email}`}
              className="ml-2 text-sm text-muted transition-colors hover:text-accent"
            >
              {profile.email}
            </a>
          </div>

          {/* Core stack as two accent cards (design upgrade, 24 Nov
              2026, inspired by the coloured stack cards on Humais
              Nawazish's portfolio): the stack grouped by area, in
              the palette's own two colour blocks — mint for backend,
              navy for desktop — instead of a flat row of chips, so
              the hero has the same visual energy. Same tech, no new
              claim. Hover language added 27 Nov 2026 on Haider's
              word (voice note) — the cards were static; now they
              share the site's brackets + tilt + lift. */}
          <div
            className="hero-enter mt-8 grid gap-3 sm:grid-cols-2"
            style={{ animationDelay: "0.4s" }}
          >
            <div className="group relative rounded-xl border border-accent/30 bg-mint p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/60 hover:shadow-md hover:[transform:perspective(1000px)_rotateX(2deg)_rotateY(-2deg)]">
              <HoverBrackets />
              <p className="text-sm font-bold tracking-wide text-navy uppercase">
                Backend &amp; APIs
              </p>
              <ul
                aria-label="Backend stack"
                className="mt-3 flex flex-wrap gap-2"
              >
                {["C#", "ASP.NET Core", "EF Core", "SQL Server", "REST APIs"].map(
                  (tech) => (
                    <li
                      key={tech}
                      className="rounded-md border border-accent/30 bg-accent/10 px-2.5 py-1 text-xs font-semibold text-accent"
                    >
                      {tech}
                    </li>
                  ),
                )}
              </ul>
            </div>
            <div className="group relative rounded-xl bg-navy p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:[transform:perspective(1000px)_rotateX(2deg)_rotateY(-2deg)]">
              <HoverBrackets light />
              <p className="text-sm font-bold tracking-wide text-on-navy uppercase">
                Desktop &amp; Data
              </p>
              <ul
                aria-label="Desktop stack"
                className="mt-3 flex flex-wrap gap-2"
              >
                {["WPF", "XAML", "SQLite"].map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md border border-on-navy/25 bg-on-navy/10 px-2.5 py-1 text-xs font-semibold text-on-navy"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div
          className="hero-enter mx-auto w-full max-w-[400px]"
          style={{ animationDelay: "0.16s" }}
        >
          {/* No card frame: the photo is a background-free cutout
              that floats on the cream page, lifted by a soft
              drop-shadow (photo-shadow) — no border, no box.
              Enlarged 27 Nov 2026 (280px -> 320px) and again
              30 Nov 2026 (320px -> 400px, plus a tighter crop:
              the person now fills ~83% of the frame instead of
              ~73%) — Haider's word both times, it still read as
              too small relative to the page. Plain photo again
              from 5 Dec 2026 (Haider's word): the eye-tracking
              pupils + tilt were removed — the pupils looked like
              something stuck ON the photo, the photo looked
              spoiled. EyeTrackingPhoto is kept in the tree
              (unused) in case it is wanted back. */}
          <div className="photo-shadow relative aspect-[4/5] w-full transition-transform duration-300 hover:scale-[1.02]">
            <Image
              src="/images/haider-zaman.png"
              alt="Haider Zaman — .NET Backend Developer, Multan, Pakistan"
              width={560}
              height={700}
              priority
              quality={70}
              sizes="(max-width: 768px) 400px, 400px"
              className="h-full w-full object-cover object-top"
            />
          </div>
          <p className="mt-3 text-center text-sm font-medium text-navy">
            {profile.location} · Remote
          </p>
        </div>
      </div>

      <div
        className="hero-enter mt-14 overflow-hidden rounded-xl border border-border bg-mint shadow-sm"
        style={{ animationDelay: "0.48s" }}
      >
        <span aria-hidden="true" className="block h-1 w-full bg-accent" />
        <StatsGrid />
      </div>
    </section>
  );
}
