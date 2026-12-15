"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, X, Github } from "lucide-react";
import {
  FEATURED_PROJECTS,
  type Project,
  type ProjectCategory,
} from "@/lib/data";

type CategoryFilter = "all" | ProjectCategory;

const categoryLabels: Record<CategoryFilter, string> = {
  all: "All",
  "ai-ml": "AI / ML",
  "full-stack": "Full-Stack",
  "real-time": "Real-Time",
  "mlops-infra": "MLOps / Infra",
};

const FILTERS: CategoryFilter[] = [
  "all",
  "ai-ml",
  "full-stack",
  "real-time",
  "mlops-infra",
];

const INITIAL_VISIBLE_PROJECTS = 6;

/** Cover art for projects without a screenshot: dot grid, glow, monogram. */
function ProjectArt({ project }: { project: Project }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-zen-paper">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(rgb(var(--zen-subtext)/0.28)_1px,transparent_1px)] [background-size:14px_14px] [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-zen-accent/25 blur-3xl"
      />
      <div className="relative flex h-full flex-col justify-between p-5">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-zen-surface bg-zen-bg/80 font-mono text-xs font-semibold text-zen-accent backdrop-blur-sm">
          {project.logo}
        </span>
        <p className="line-clamp-2 max-w-[85%] font-heading text-2xl font-bold leading-tight tracking-tight text-zen-text/80">
          {project.name}
        </p>
      </div>
    </div>
  );
}

export default function FeaturedProjects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("all");
  const [showAll, setShowAll] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Modal keyboard support: focus the close button on open, close on
  // Escape, keep Tab inside the dialog, and restore focus on close.
  useEffect(() => {
    if (!selectedProject) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
        return;
      }
      if (e.key !== "Tab" || !dialogRef.current) return;

      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      previouslyFocused?.focus();
    };
  }, [selectedProject]);

  const filteredProjects =
    activeCategory === "all"
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter(
          (project) => project.category === activeCategory
        );

  const visibleProjects = showAll
    ? filteredProjects
    : filteredProjects.slice(0, INITIAL_VISIBLE_PROJECTS);

  return (
    <>
      <div className="space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((category) => {
              const isActive = activeCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => {
                    setActiveCategory(category);
                    setShowAll(false);
                  }}
                  className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                    isActive
                      ? "border-zen-text bg-zen-text text-zen-bg"
                      : "border-zen-surface text-zen-subtext hover:border-zen-subtext/40 hover:text-zen-text"
                  }`}
                >
                  {categoryLabels[category]}
                </button>
              );
            })}
          </div>

          <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-zen-subtext">
            {visibleProjects.length} / {filteredProjects.length}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {visibleProjects.map((project) => (
            <motion.article
              layoutId={`card-${project.name}`}
              key={project.name}
              onClick={() => setSelectedProject(project)}
              className="group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-zen-surface bg-zen-paper/60 transition-colors duration-300 hover:border-zen-subtext/40"
            >
              <div className="relative aspect-video overflow-hidden border-b border-zen-surface bg-zen-surface/40">
                {project.image ? (
                  <Image
                    src={project.image}
                    alt=""
                    fill
                    sizes="(min-width: 640px) 360px, 100vw"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                ) : (
                  <ProjectArt project={project} />
                )}
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="mb-2 flex items-center justify-between gap-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-zen-subtext">
                    {categoryLabels[project.category]}
                  </span>
                  {project.liveUrl && (
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-zen-accent">
                      <span className="h-1.5 w-1.5 rounded-full bg-zen-accent" />
                      Live
                    </span>
                  )}
                </div>

                <motion.h3
                  layoutId={`title-${project.name}`}
                  className="font-heading text-lg font-bold leading-snug text-zen-text"
                >
                  {project.name}
                </motion.h3>

                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-zen-subtext">
                  {project.description}
                </p>

                <div className="mt-auto flex items-end justify-between gap-3 pt-5">
                  <ul className="flex flex-wrap gap-1.5">
                    {project.tech.slice(0, 3).map((t) => (
                      <li
                        key={t}
                        className="rounded-full border border-zen-surface px-2 py-0.5 text-[11px] text-zen-subtext"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                  {/* Real button for keyboard/screen-reader users; the
                      click bubbles to the card's onClick to open the modal. */}
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    aria-label={`View details for ${project.name}`}
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-zen-surface text-zen-subtext transition-colors group-hover:border-zen-accent/50 group-hover:text-zen-accent"
                  >
                    <ArrowUpRight
                      size={15}
                      className="transition-transform duration-300 group-hover:-translate-y-px group-hover:translate-x-px"
                    />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {filteredProjects.length > INITIAL_VISIBLE_PROJECTS && (
          <div className="flex justify-center pt-2">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex h-10 items-center rounded-full border border-zen-surface px-5 text-sm font-medium text-zen-subtext transition-colors hover:border-zen-subtext/40 hover:text-zen-text"
            >
              {showAll
                ? "Show fewer"
                : `Show all ${filteredProjects.length} projects`}
            </button>
          </div>
        )}
      </div>

      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              aria-hidden="true"
              className="absolute inset-0 bg-zen-bg/70 backdrop-blur-md"
            />
            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-dialog-title"
              layoutId={`card-${selectedProject.name}`}
              className="relative z-10 flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-zen-surface bg-zen-bg shadow-2xl shadow-black/10 dark:shadow-black/60"
            >
              <button
                ref={closeButtonRef}
                type="button"
                aria-label="Close project details"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedProject(null);
                }}
                className="absolute right-4 top-4 z-20 rounded-full border border-zen-surface bg-zen-bg/80 p-1.5 text-zen-text backdrop-blur-md transition-colors hover:text-zen-accent"
              >
                <X size={18} />
              </button>

              {/* Image Section - Top */}
              <div className="relative flex h-48 shrink-0 items-center justify-center overflow-hidden border-b border-zen-surface bg-zen-paper sm:h-60">
                {selectedProject.image ? (
                  <>
                    <Image
                      src={selectedProject.image}
                      alt=""
                      fill
                      sizes="672px"
                      className="object-cover opacity-30 blur-md"
                    />
                    <Image
                      src={selectedProject.image}
                      alt={selectedProject.name}
                      fill
                      sizes="672px"
                      className="z-10 object-contain p-4"
                    />
                  </>
                ) : (
                  <ProjectArt project={selectedProject} />
                )}
              </div>

              {/* data-lenis-prevent lets this panel scroll natively instead
                  of Lenis hijacking the wheel and scrolling the page behind. */}
              <div
                data-lenis-prevent
                className="custom-scrollbar flex flex-col overflow-y-auto p-6 md:p-8"
              >
                <motion.div
                  layoutId={`title-${selectedProject.name}`}
                  className="mb-5"
                >
                  <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-zen-subtext">
                    {categoryLabels[selectedProject.category]}
                  </p>
                  <h3
                    id="project-dialog-title"
                    className="mb-3 font-heading text-2xl font-bold leading-tight text-zen-text"
                  >
                    {selectedProject.name}
                  </h3>
                  <ul className="flex flex-wrap gap-1.5">
                    {selectedProject.tech.map((t) => (
                      <li
                        key={t}
                        className="rounded-full border border-zen-surface px-2.5 py-0.5 text-[11px] text-zen-subtext"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </motion.div>

                <div className="space-y-5 text-sm">
                  <p className="leading-relaxed text-zen-text">
                    {selectedProject.description}
                  </p>

                  <div className="rounded-xl border border-zen-surface bg-zen-paper/60 p-4">
                    <p className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-zen-accent">
                      Key learning
                    </p>
                    <p className="leading-relaxed text-zen-text">
                      {selectedProject.learning}
                    </p>
                  </div>

                  <div className="flex flex-col gap-3 pt-1 sm:flex-row">
                    {selectedProject.liveUrl && (
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-zen-text text-sm font-medium text-zen-bg transition-colors hover:bg-zen-accent"
                      >
                        Visit live site <ArrowUpRight size={16} />
                      </a>
                    )}
                    {selectedProject.githubUrl && (
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full border border-zen-surface text-sm font-medium text-zen-text transition-colors hover:border-zen-subtext/40 hover:bg-zen-paper"
                      >
                        View source <Github size={16} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
