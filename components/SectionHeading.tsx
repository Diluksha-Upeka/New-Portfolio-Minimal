import type { ReactNode } from "react";

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  action?: ReactNode;
}

/** Numbered section header: "01 —— DEMOS" eyebrow above the title. */
export default function SectionHeading({
  index,
  eyebrow,
  title,
  action,
}: SectionHeadingProps) {
  return (
    <div className="mb-8 flex items-end justify-between gap-4 md:mb-10">
      <div className="space-y-3">
        <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-zen-subtext">
          <span className="text-zen-accent">{index}</span>
          <span aria-hidden="true" className="h-px w-8 bg-zen-surface" />
          {eyebrow}
        </p>
        <h2 className="font-heading text-2xl font-bold tracking-tight text-zen-text md:text-3xl">
          {title}
        </h2>
      </div>
      {action}
    </div>
  );
}
