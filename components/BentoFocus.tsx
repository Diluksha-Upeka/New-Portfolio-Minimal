import { Terminal, Lightbulb, Target, ArrowUpRight } from "lucide-react";
import { HERO_DATA } from "@/lib/data";

const cardClass =
  "relative flex flex-col overflow-hidden rounded-2xl border border-zen-surface bg-zen-paper/60 p-6 transition-colors duration-300 hover:border-zen-subtext/40";

const labelClass =
  "font-mono text-[11px] uppercase tracking-[0.18em] text-zen-subtext";

const LEARNING_TOPICS = ["System prompts", "Structured outputs", "LLM evals"];

export default function BentoFocus() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:grid-rows-2">
      {/* Building: large card */}
      <div className={`${cardClass} md:col-span-2 md:row-span-2 md:p-8`}>
        <div className="flex items-center justify-between">
          <Terminal className="h-6 w-6 text-zen-subtext" />
          <span className="inline-flex items-center gap-2 rounded-full border border-zen-accent/25 bg-zen-accent/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-zen-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-zen-accent" />
            Active
          </span>
        </div>

        {/* Decorative code window */}
        <div
          aria-hidden="true"
          className="my-8 overflow-hidden rounded-xl border border-zen-surface bg-zen-bg/70 font-mono text-xs md:text-[13px]"
        >
          <div className="flex items-center gap-1.5 border-b border-zen-surface px-3 py-2">
            <span className="h-2 w-2 rounded-full bg-zen-surface" />
            <span className="h-2 w-2 rounded-full bg-zen-surface" />
            <span className="h-2 w-2 rounded-full bg-zen-surface" />
            <span className="ml-2 text-[10px] text-zen-subtext">agent.py</span>
          </div>
          <div className="space-y-0.5 p-4 leading-relaxed text-zen-subtext">
            <p>
              <span className="text-zen-accent">from</span> langchain.agents{" "}
              <span className="text-zen-accent">import</span>{" "}
              <span className="text-zen-text">AgentExecutor</span>
            </p>
            <p className="pt-2">
              <span className="text-zen-accent">async def</span>{" "}
              <span className="text-zen-text">run_inference</span>(payload):
            </p>
            <p className="pl-4 opacity-60"># Orchestrating LLM workflow</p>
            <p className="pl-4">engine = AgentExecutor(</p>
            <p className="pl-8">llm=model,</p>
            <p className="pl-8">tools=[rag_search, web_fetch],</p>
            <p className="pl-4">)</p>
            <p className="pl-4">
              <span className="text-zen-accent">return await</span>{" "}
              engine.ainvoke(payload)
              <span className="ml-0.5 inline-block h-3.5 w-1.5 translate-y-0.5 bg-zen-accent/70 motion-safe:animate-pulse" />
            </p>
          </div>
        </div>

        <div className="mt-auto">
          <p className={`${labelClass} mb-2`}>Building</p>
          <p className="text-balance text-lg font-medium leading-relaxed text-zen-text md:text-2xl">
            Production-grade AI apps with clean APIs, observability, and
            predictable outputs.
          </p>
        </div>
      </div>

      {/* Learning */}
      <div className={cardClass}>
        <Lightbulb className="mb-6 h-5 w-5 text-zen-subtext" />
        <div className="mt-auto">
          <p className={`${labelClass} mb-2`}>Learning</p>
          <p className="text-sm leading-relaxed text-zen-text">
            Making LLM output reliable enough to build on.
          </p>
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {LEARNING_TOPICS.map((topic) => (
              <li
                key={topic}
                className="rounded-full border border-zen-surface px-2 py-0.5 text-[11px] text-zen-subtext"
              >
                {topic}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Open to */}
      <div className={cardClass}>
        <Target className="mb-6 h-5 w-5 text-zen-subtext" />
        <div className="mt-auto">
          <p className={`${labelClass} mb-2`}>Open to</p>
          <p className="text-sm leading-relaxed text-zen-text">
            AI/ML engineering, backend systems, and impactful product
            collaborations.
          </p>
          <a
            href={`mailto:${HERO_DATA.email}`}
            className="group mt-4 inline-flex items-center gap-1 text-sm font-medium text-zen-accent"
          >
            Get in touch
            <ArrowUpRight
              size={14}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </div>
      </div>
    </div>
  );
}
