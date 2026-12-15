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

const categoryStyles: Record<
  ProjectCategory,
  {
    label: string;
    chipClass: string;
    stripClass: string;
  }
> = {
  "ai-ml": {
    label: "AI / ML",
    chipClass:
      "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
    stripClass: "bg-emerald-500/60",
  },
  "full-stack": {
    label: "Full-Stack",
    chipClass:
      "border-blue-500/40 bg-blue-500/10 text-blue-700 dark:text-blue-300",
    stripClass: "bg-blue-500/60",
  },
  "real-time": {
    label: "Real-Time",
    chipClass:
      "border-cyan-500/40 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300",
    stripClass: "bg-cyan-500/60",
  },
  "mlops-infra": {
    label: "MLOps / Infra",
    chipClass:
      "border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300",
    stripClass: "bg-amber-500/60",
  },
};

type CategoryFilter = "all" | ProjectCategory;

const categoryFilterLabels: Record<CategoryFilter, string> = {
  all: "All",
  "ai-ml": "AI / ML",
  "full-stack": "Full-Stack",
  "real-time": "Real-Time",
  "mlops-infra": "MLOps / Infra",
};

const INITIAL_VISIBLE_PROJECTS = 4;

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
            {(
              [
                "all",
                "ai-ml",
                "full-stack",
                "real-time",
                "mlops-infra",
              ] as const
            ).map((category) => {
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
                  className={`rounded-full border px-3 py-1.5 text-xs font-semibold uppercase tracking-wide transition-colors ${
                    isActive
                      ? "border-zen-subtext bg-zen-paper text-zen-text"
                      : "border-zen-surface text-zen-subtext hover:bg-zen-paper"
                  }`}
                >
                  {categoryFilterLabels[category]}
                </button>
              );
            })}
          </div>

          <p className="text-xs font-medium uppercase tracking-widest text-zen-subtext">
            Showing {visibleProjects.length} of {filteredProjects.length}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {visibleProjects.map((project) => {
            const style = categoryStyles[project.category];

            return (
              <motion.div
                layoutId={`card-${project.name}`}
                key={project.name}
                onClick={() => setSelectedProject(project)}
                className="hover:border-zen-subtext/30 group relative cursor-pointer overflow-hidden rounded-2xl border border-zen-surface bg-zen-paper p-5 shadow-sm transition-all duration-300 hover:shadow-md md:p-6"
              >
                <span
                  className={`absolute inset-y-0 left-0 w-1 ${style.stripClass}`}
                  aria-hidden="true"
                />

                <div className="mb-4 flex flex-col items-start justify-between gap-3 md:flex-row md:items-start">
                  <div className="space-y-1.5">
                    <motion.h3
                      layoutId={`title-${project.name}`}
                      className="font-heading text-lg font-bold text-zen-text transition-colors group-hover:text-zen-accent md:text-xl"
                    >
                      {project.name}
                    </motion.h3>
                    <span
                      className={`inline-flex rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest ${style.chipClass}`}
                    >
                      {style.label}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    {project.tech.slice(0, 3).map((t) => (
                      <span
                        key={t}
                        className="rounded border border-zen-surface bg-zen-paper px-2.5 py-1 text-[10px] font-medium text-zen-subtext sm:text-xs"
                      >
                        {t}
                      </span>
                    ))}
                    {project.tech.length > 3 && (
                      <span className="text-zen-subtext/70 rounded border border-transparent px-1 py-1 text-[10px] font-medium sm:text-xs">
                        +{project.tech.length - 3}
                      </span>
                    )}
                  </div>
                </div>

                <motion.p
                  layoutId={`desc-${project.name}`}
                  className="border-l-2 border-zen-surface pl-4 text-sm leading-relaxed text-zen-text md:text-base"
                >
                  {project.description}
                </motion.p>

                <div className="pt-4">
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                    <p className="flex items-center gap-2 text-xs font-medium text-zen-subtext md:text-sm">
                      <span className="h-1 w-1 rounded-full bg-zen-accent"></span>
                      <span className="line-clamp-1 max-w-[200px] italic md:max-w-xs xl:max-w-sm">
                        Key learning: {project.learning}
                      </span>
                    </p>
                    {/* Real button for keyboard/screen-reader users; the
                        click bubbles to the card's onClick to open the modal. */}
                    <button
                      type="button"
                      aria-haspopup="dialog"
                      aria-label={`View details for ${project.name}`}
                      className="inline-flex shrink-0 items-center rounded-sm border-b border-transparent pb-0.5 text-xs font-bold text-zen-subtext transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zen-accent focus-visible:ring-offset-4 focus-visible:ring-offset-zen-paper group-hover:border-zen-accent group-hover:text-zen-accent md:text-sm"
                    >
                      View Details <ArrowUpRight size={16} className="ml-1" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {filteredProjects.length > INITIAL_VISIBLE_PROJECTS && (
          <div className="flex justify-center pt-2">
            <button
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-full border border-zen-surface px-4 py-2 text-xs font-bold uppercase tracking-wider text-zen-subtext transition-colors hover:bg-zen-paper hover:text-zen-text"
            >
              {showAll ? "Show less" : "Show more"}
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
              className="absolute inset-0 bg-stone-100/60 backdrop-blur-md dark:bg-black/60"
            />
            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-dialog-title"
              layoutId={`card-${selectedProject.name}`}
              className="border-zen-surface/50 relative z-10 flex max-h-[85vh] w-full max-w-2xl flex-col rounded-2xl border bg-zen-bg shadow-2xl shadow-stone-200 dark:shadow-black"
            >
              <button
                ref={closeButtonRef}
                type="button"
                aria-label="Close project details"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedProject(null);
                }}
                className="bg-zen-surface/50 absolute right-4 top-4 z-20 rounded-full p-1.5 text-zen-text backdrop-blur-md transition-colors duration-200 hover:scale-110 hover:bg-zen-paper"
              >
                <X size={20} />
              </button>

              {/* Image Section - Top */}
              <div className="border-zen-surface/50 relative flex h-48 shrink-0 items-center justify-center overflow-hidden rounded-t-2xl border-b bg-zen-surface sm:h-56">
                {selectedProject.image ? (
                  <>
                    <Image
                      src={selectedProject.image}
                      alt=""
                      fill
                      className="object-cover opacity-30 blur-md"
                    />
                    <Image
                      src={selectedProject.image}
                      alt={selectedProject.name}
                      fill
                      className="z-10 object-contain p-4 transition-transform duration-500 hover:scale-105"
                    />
                  </>
                ) : (
                  <div className="text-4xl opacity-20">🖼️</div>
                )}
              </div>

              {/* Content Section - Bottom */}
              {/* data-lenis-prevent lets this panel scroll natively instead
                  of Lenis hijacking the wheel and scrolling the page behind. */}
              <div
                data-lenis-prevent
                className="custom-scrollbar flex flex-col overflow-y-auto p-6 md:p-8"
              >
                <motion.div
                  layoutId={`title-${selectedProject.name}`}
                  className="mb-4"
                >
                  <h3
                    id="project-dialog-title"
                    className="mb-3 font-heading text-2xl font-bold leading-tight text-zen-text"
                  >
                    {selectedProject.name}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tech.map((t) => (
                      <span
                        key={t}
                        className="border-zen-subtext/20 rounded-full border px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-zen-subtext"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.div>

                <div className="text-zen-text/90 space-y-4 text-sm">
                  <motion.p
                    layoutId={`desc-${selectedProject.name}`}
                    className="leading-relaxed"
                  >
                    {selectedProject.description}
                  </motion.p>

                  <div className="border-zen-surface/50 bg-zen-paper/50 rounded-lg border p-3">
                    <p className="mb-1 text-xs font-bold uppercase tracking-widest text-zen-subtext">
                      Key Insight
                    </p>
                    <p className="text-zen-text/80 font-medium italic">
                      &quot;{selectedProject.learning}&quot;
                    </p>
                  </div>

                  <div className="pt-2">
                    <div className="flex flex-col gap-3 sm:flex-row">
                      {selectedProject.liveUrl && (
                        <a
                          href={selectedProject.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-zen-text py-3 text-sm font-bold text-zen-bg transition-all hover:bg-zen-accent"
                        >
                          Visit Live Site <ArrowUpRight size={16} />
                        </a>
                      )}
                      {selectedProject.githubUrl && (
                        <a
                          href={selectedProject.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-zen-surface bg-zen-paper py-3 text-sm font-bold text-zen-text transition-all hover:bg-zen-surface hover:text-zen-accent"
                        >
                          View Source <Github size={16} />
                        </a>
                      )}
                    </div>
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
