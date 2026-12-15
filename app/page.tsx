import { ArrowUpRight, Mail, Download, Github, Linkedin } from "lucide-react";
import Image from "next/image";
import ScrollProgress from "@/components/ScrollProgress";
import FeaturedProjects from "@/components/FeaturedProjects";
import VideoCarousel from "@/components/VideoCarousel";
import BentoFocus from "@/components/BentoFocus";
import Skills from "@/components/Skills";
import SectionHeading from "@/components/SectionHeading";
import { HERO_DATA, PROOF_BAR_DATA, JOURNAL_PROJECTS } from "@/lib/data";

const iconLinkClass =
  "inline-flex h-11 w-11 items-center justify-center rounded-full border border-zen-surface text-zen-subtext transition-colors hover:border-zen-accent/40 hover:text-zen-accent";

export default function Home() {
  const roles = HERO_DATA.status.split(" • ");

  return (
    <>
      <ScrollProgress />

      <div className="relative">
        {/* Single soft accent glow behind the hero */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[420px] w-[min(640px,100vw)] -translate-x-1/2 rounded-full bg-zen-accent/10 blur-[120px]"
        />

        {/* ───────────── Hero ───────────── */}
        <section id="home" className="scroll-mt-32">
          <div className="flex items-center justify-between gap-6">
            <div className="min-w-0 space-y-3">
              <p className="font-heading text-lg font-semibold text-zen-text md:text-xl">
                {HERO_DATA.name}
              </p>
              <p className="max-w-sm text-sm leading-relaxed text-zen-subtext">
                {HERO_DATA.subtitle}
              </p>
              <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-zen-accent/25 bg-zen-accent/10 px-3 py-1 text-xs font-medium text-zen-accent">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-zen-accent opacity-60 motion-safe:animate-ping" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-zen-accent" />
                </span>
                {HERO_DATA.availability}
              </span>
            </div>

            {/* Portrait with a slow orbiting accent dot */}
            <div className="relative mr-3 shrink-0">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-full border border-dashed border-zen-surface motion-safe:animate-[spin_40s_linear_infinite]"
              >
                <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-zen-accent shadow-[0_0_12px_rgb(var(--zen-accent)/0.7)]" />
              </div>
              <div className="relative h-20 w-20 overflow-hidden rounded-full border border-zen-surface sm:h-28 sm:w-28 md:h-32 md:w-32">
                <Image
                  src={HERO_DATA.image}
                  alt={HERO_DATA.name}
                  fill
                  sizes="128px"
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>

          <h1 className="mt-12 text-balance font-heading text-[2.125rem] font-bold leading-[1.05] tracking-tight text-zen-text sm:text-5xl md:text-[3.5rem]">
            {HERO_DATA.title}
            <span className="text-zen-subtext">{HERO_DATA.titleHighlight}</span>
          </h1>

          <ul className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs uppercase tracking-widest text-zen-subtext">
            {roles.map((role, i) => (
              <li key={role} className="flex items-center gap-3">
                {i > 0 && (
                  <span
                    aria-hidden="true"
                    className="h-1 w-1 rounded-full bg-zen-accent/70"
                  />
                )}
                {role}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${HERO_DATA.email}`}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-zen-text px-5 text-sm font-medium text-zen-bg transition-colors hover:bg-zen-accent"
            >
              <Mail size={16} /> Contact me
            </a>
            <a
              href={HERO_DATA.cv}
              download
              className="inline-flex h-11 items-center gap-2 rounded-full border border-zen-surface px-5 text-sm font-medium text-zen-text transition-colors hover:border-zen-subtext/40 hover:bg-zen-paper"
            >
              <Download size={16} /> Download CV
            </a>
            <span
              aria-hidden="true"
              className="mx-1 hidden h-6 w-px bg-zen-surface sm:block"
            />
            <a
              href={HERO_DATA.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className={iconLinkClass}
            >
              <Github size={18} />
            </a>
            <a
              href={HERO_DATA.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className={iconLinkClass}
            >
              <Linkedin size={18} />
            </a>
          </div>

          {/* Proof bar */}
          <div className="mt-16 grid gap-6 border-t border-zen-surface pt-8 sm:grid-cols-3">
            {PROOF_BAR_DATA.map((item) => (
              <div key={item.text} className="space-y-3">
                <span
                  aria-hidden="true"
                  className="block h-px w-6 bg-zen-accent"
                />
                <p className="text-sm leading-relaxed text-zen-subtext">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-24 space-y-24 md:mt-32 md:space-y-28">
          {/* ───────────── Projects ───────────── */}
          <section id="projects" className="scroll-mt-32">
            <SectionHeading
              index="01"
              eyebrow="Selected work"
              title="Featured Projects"
              action={
                <a
                  href={`${HERO_DATA.github}?tab=repositories`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group hidden items-center gap-1 text-sm font-medium text-zen-subtext transition-colors hover:text-zen-accent sm:flex"
                >
                  All repositories
                  <ArrowUpRight
                    size={14}
                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              }
            />

            <FeaturedProjects />

            {/* Learning in public */}
            <div className="mt-16">
              <h3 className="mb-4 font-heading text-lg font-semibold text-zen-text">
                Engineering Journal & Open Source
              </h3>
              <div className="divide-y divide-zen-surface overflow-hidden rounded-2xl border border-zen-surface">
                {JOURNAL_PROJECTS.map((journal) => (
                  <a
                    key={journal.title}
                    href={journal.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col gap-3 p-5 transition-colors hover:bg-zen-paper md:flex-row md:items-center md:justify-between md:gap-6"
                  >
                    <div>
                      <h4 className="flex items-center gap-1.5 font-semibold text-zen-text transition-colors group-hover:text-zen-accent">
                        {journal.title}
                        <ArrowUpRight
                          size={14}
                          className="opacity-0 transition-opacity group-hover:opacity-100"
                        />
                      </h4>
                      <p className="mt-1 text-sm text-zen-subtext">
                        {journal.description}
                      </p>
                    </div>
                    <span className="shrink-0 self-start rounded-full border border-zen-surface px-2.5 py-0.5 font-mono text-[11px] text-zen-subtext md:self-center">
                      {journal.tags}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </section>

          {/* ───────────── Showcase ───────────── */}
          <section id="showcase" className="scroll-mt-32">
            <SectionHeading
              index="02"
              eyebrow="Demos"
              title="Product Showcase"
            />
            <VideoCarousel />
          </section>

          {/* ───────────── Experience ───────────── */}
          <section id="work" className="scroll-mt-32">
            <SectionHeading
              index="03"
              eyebrow="Experience"
              title="Work Experience"
            />

            <article className="rounded-2xl border border-zen-surface bg-zen-paper/60 p-6 md:p-8">
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div>
                  <h3 className="font-heading text-xl font-bold text-zen-text">
                    Software Engineering Intern
                  </h3>
                  <p className="mt-1 text-sm text-zen-subtext">
                    Capricon Solution Pvt Ltd · 6 months
                  </p>
                </div>
                <ul className="flex flex-wrap gap-1.5">
                  {["PHP", "Laravel", "MySQL", "Enterprise Arch"].map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-zen-surface px-2.5 py-0.5 text-xs text-zen-subtext"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-6 border-l-2 border-zen-accent/40 pl-4 leading-relaxed text-zen-text">
                Developed and maintained enterprise-level solutions,
                specifically focusing on a robust Point of Sale (POS) system.
                Handled backend logic for inventory management, sales tracking,
                and reporting modules to support business operations.
              </p>

              <div className="mt-6 grid gap-3 md:grid-cols-2">
                {[
                  {
                    title: "Business Logic",
                    desc: "Translated complex business requirements into clean, maintainable code within the MVC architecture.",
                  },
                  {
                    title: "Database Design",
                    desc: "Managed relational databases (MySQL) for high-transaction environments (sales/inventory data).",
                  },
                ].map((h) => (
                  <div
                    key={h.title}
                    className="rounded-xl border border-zen-surface/70 bg-zen-bg/60 p-4"
                  >
                    <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-zen-subtext">
                      {h.title}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-zen-text">
                      {h.desc}
                    </p>
                  </div>
                ))}
              </div>
            </article>
          </section>

          {/* ───────────── Skills ───────────── */}
          <section id="tech" className="scroll-mt-32">
            <SectionHeading
              index="04"
              eyebrow="Toolkit"
              title="Technical Arsenal"
            />
            <Skills />
          </section>

          {/* ───────────── Now ───────────── */}
          <section id="focus" className="scroll-mt-32">
            <SectionHeading index="05" eyebrow="Now" title="Current Focus" />
            <BentoFocus />
          </section>

          {/* ───────────── Contact ───────────── */}
          <section
            id="contact"
            className="relative scroll-mt-32 overflow-hidden rounded-3xl border border-zen-surface bg-zen-paper/60 px-6 py-14 text-center md:px-12"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-32 left-1/2 h-64 w-[28rem] -translate-x-1/2 rounded-full bg-zen-accent/15 blur-3xl"
            />
            <p className="relative font-mono text-[11px] uppercase tracking-[0.2em] text-zen-accent">
              Say hello
            </p>
            <h2 className="relative mt-3 text-balance font-heading text-3xl font-bold tracking-tight text-zen-text md:text-4xl">
              Open to conversations
            </h2>
            <p className="relative mx-auto mt-3 max-w-md text-balance text-zen-subtext">
              Always open to discussing AI systems, backend scaling, or new
              opportunities.
            </p>
            <div className="relative mt-8 flex flex-wrap justify-center gap-3">
              <a
                href={`mailto:${HERO_DATA.email}`}
                className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-full bg-zen-text px-6 text-sm font-medium text-zen-bg transition-colors hover:bg-zen-accent"
              >
                <Mail size={16} /> Email me
              </a>
              <a
                href={HERO_DATA.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-full border border-zen-surface bg-zen-bg/60 px-6 text-sm font-medium text-zen-text transition-colors hover:border-zen-subtext/40"
              >
                <Linkedin size={16} /> Connect on LinkedIn
              </a>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
