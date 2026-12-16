"use client";

import { ArrowRight, Blocks, Compass, RefreshCw } from "lucide-react";
import type { ExperienceMode } from "@/types";

type Mode = Exclude<ExperienceMode, "idle">;
type ChoiceSectionProps = {
  activeMode: ExperienceMode;
  selectedMode: Mode | null;
  onModeChange: (mode: ExperienceMode) => void;
  onSelectMode: (mode: Mode) => void;
};

const choices = [
  {
    mode: "clarify",
    title: "Find the right direction",
    description: "Evaluate your options and invest in the right technology with a clear plan.",
    icon: Compass,
  },
  {
    mode: "improve",
    title: "Improve what exists",
    description: "Connect systems, simplify workflows, and make your existing tools more effective.",
    icon: RefreshCw,
  },
  {
    mode: "build",
    title: "Build something new",
    description: "Implement software, build custom business tools, or create a stronger digital presence.",
    icon: Blocks,
  },
] as const;

export function ChoiceSection({ activeMode, selectedMode, onModeChange, onSelectMode }: ChoiceSectionProps) {
  return (
    <div className="mes-container">
      <div className="grid items-end gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
        <h2 id="choice-heading" className="mes-editorial-heading max-w-[16ch]">
          The right path starts with your reality.
        </h2>
        <p className="max-w-lg text-base leading-7 text-white/70 lg:pb-1">
          You don&apos;t need to know the technical answer. Choose the situation that best describes your business.
        </p>
      </div>
      <div className="relative mt-10 grid gap-px overflow-hidden rounded-xl border border-white/12 bg-white/10 md:grid-cols-3" onMouseLeave={() => onModeChange("idle")}>
        {choices.map(({ mode, title, description, icon: Icon }) => {
          const selected = selectedMode === mode;
          const active = activeMode === mode || selected;
          return (
            <button
              key={mode}
              type="button"
              aria-label={title}
              aria-describedby={`journey-description-${mode}`}
              aria-expanded={selected}
              aria-controls="journey-follow-up"
              onMouseEnter={() => onModeChange(mode)}
              onFocus={() => onModeChange(mode)}
              onBlur={() => onModeChange("idle")}
              onClick={() => onSelectMode(mode)}
              className={`group relative flex min-h-[13rem] flex-col items-start text-left p-6 sm:p-8 focus-visible:z-10 focus-visible:outline-offset-[-3px] md:min-h-[18rem] ${active ? "bg-[#11223a]" : "bg-[#0b111c] hover:bg-[#101d30]"} transition-colors duration-300`}
            >
              <span className="flex w-full items-center justify-between">
                <Icon aria-hidden="true" className={`h-7 w-7 ${active ? "text-blue-300" : "text-white/65"}`} />
                <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full border ${active ? "border-blue-300 bg-blue-400 shadow-[0_0_14px_rgba(96,165,250,.7)]" : "border-white/30"}`} />
              </span>
              <span className="mt-7 max-w-[15ch] text-2xl font-semibold leading-tight tracking-[-0.035em] text-white lg:text-3xl">{title}</span>
              <span id={`journey-description-${mode}`} className="mt-3 max-w-sm text-sm leading-6 text-white/72">{description}</span>
              <span className="mt-auto flex items-center gap-2 pt-7 text-sm font-semibold text-blue-300">
                {selected ? "Selected" : "Choose this path"}
                <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
              <span aria-hidden="true" className={`absolute inset-x-0 bottom-0 h-0.5 bg-blue-400 transition-opacity ${active ? "opacity-100" : "opacity-0"}`} />
            </button>
          );
        })}
      </div>
    </div>
  );
}
