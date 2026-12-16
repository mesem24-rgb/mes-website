"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { trackClarityEvent } from "@/lib/clarity";
import { ChoiceSection } from "@/components/sections/ChoiceSection";
import type { ExperienceMode } from "@/types";

type Mode = Exclude<ExperienceMode, "idle">;

const options: Record<Mode, { heading: string; items: { id: string; label: string }[] }> = {
  clarify: {
    heading: "What would you like help deciding?",
    items: [
      { id: "technology", label: "Technology or software choices" },
      { id: "process", label: "Business and technology assessment" },
      { id: "project-management", label: "Planning a technology project" },
      { id: "not-sure", label: "Not sure yet" },
    ],
  },
  improve: {
    heading: "What is getting in the way?",
    items: [
      { id: "workflow", label: "Manual work or disconnected systems" },
      { id: "existing-software", label: "Existing software" },
      { id: "website", label: "Website visibility or performance" },
      { id: "not-sure", label: "Not sure yet" },
    ],
  },
  build: {
    heading: "What do you need to put in place?",
    items: [
      { id: "implementation", label: "New software implementation" },
      { id: "business-app", label: "Custom application or internal tool" },
      { id: "website", label: "Business website" },
      { id: "not-sure", label: "Not sure yet" },
    ],
  },
};

export function ChoiceExperience() {
  const [previewMode, setPreviewMode] = useState<ExperienceMode>("idle");
  const [selectedMode, setSelectedMode] = useState<Mode | null>(null);
  const [selectedFocus, setSelectedFocus] = useState("not-sure");

  function selectMode(mode: Mode) {
    setSelectedMode((current) => current === mode ? null : mode);
    setSelectedFocus("not-sure");
    trackClarityEvent(`journey_${mode}_selected`);
  }

  return (
    <section id="journey" aria-labelledby="choice-heading" className="mes-editorial-section relative border-t border-white/10">
      <ChoiceSection
        activeMode={previewMode === "idle" ? selectedMode ?? "idle" : previewMode}
        selectedMode={selectedMode}
        onModeChange={setPreviewMode}
        onSelectMode={selectMode}
      />
      <div className="mes-container">
        <div id="journey-follow-up" hidden={!selectedMode} className="mt-4 rounded-xl border border-blue-400/25 bg-[#101b2b] p-6 sm:p-8">
          {selectedMode && (
            <div className="grid gap-7 lg:grid-cols-[1fr_1.4fr] lg:items-center">
              <div>
                <h3 className="text-xl font-semibold text-white sm:text-2xl">{options[selectedMode].heading}</h3>
                <p className="mt-2 text-sm leading-6 text-white/70">Choose an option to carry into your inquiry, or skip straight to the conversation.</p>
              </div>
              <div>
                <fieldset>
                  <legend className="sr-only">Your starting point</legend>
                  <div className="flex flex-wrap gap-2.5">
                    {options[selectedMode].items.map((item) => (
                      <label key={item.id} className="cursor-pointer">
                        <input
                          type="radio"
                          name="journey-focus"
                          value={item.id}
                          checked={selectedFocus === item.id}
                          onChange={() => setSelectedFocus(item.id)}
                          className="peer sr-only"
                        />
                        <span className="inline-flex rounded-lg border border-white/15 px-4 py-3 text-sm font-medium text-white/80 transition-colors hover:border-blue-400/60 peer-checked:border-blue-400 peer-checked:bg-blue-400/15 peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-blue-300">{item.label}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
                <Link href={`/?path=${selectedMode}&focus=${selectedFocus}#contact`} className="mes-button mes-button-primary mt-5" onClick={() => trackClarityEvent("journey_contact_clicked")}>
                  Start a conversation <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </div>
            </div>
          )}
        </div>
        <Link href="/services" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-white/80 transition-colors hover:text-blue-300">
          Explore all solutions <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
