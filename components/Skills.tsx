import { SKILL_GROUPS } from "@/lib/data";

/** Skills grouped by area: a label column and a row of quiet tags. */
export default function Skills() {
  return (
    <div className="divide-y divide-zen-surface border-y border-zen-surface">
      {SKILL_GROUPS.map((group) => (
        <div
          key={group.title}
          className="grid gap-4 py-7 md:grid-cols-[minmax(0,200px)_1fr] md:gap-10"
        >
          <div>
            <h3 className="font-heading text-base font-semibold text-zen-text">
              {group.title}
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-zen-subtext">
              {group.summary}
            </p>
          </div>
          <ul className="flex flex-wrap content-start gap-2">
            {group.skills.map((skill) => (
              <li
                key={skill}
                className="rounded-full border border-zen-surface bg-zen-paper/60 px-3 py-1 text-[13px] text-zen-text transition-colors duration-300 hover:border-zen-accent/40 hover:text-zen-accent"
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
