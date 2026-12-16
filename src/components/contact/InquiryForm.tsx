"use client";

import { type FormEvent, useState } from "react";
import { ArrowUpRight, LoaderCircle } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { trackClarityEvent } from "@/lib/clarity";

const interests = {
  direction: "Business & technology consulting",
  "project-management": "Technical project management",
  workflow: "Systems & workflow improvement",
  implementation: "Software implementation",
  "new-product": "Custom software development",
  "improve-existing": "Improve an existing system",
  website: "Website development or optimization",
  partnership: "Ongoing technology partnership",
  other: "Not sure yet / something else",
};

const pathLabels: Record<string, string> = {
  clarify: "Find the right direction",
  improve: "Improve what exists",
  build: "Build something new",
};

const focusLabels: Record<string, string> = {
  technology: "Technology or software choices",
  idea: "An idea",
  process: "Business & technology assessment",
  "project-management": "Technical project management",
  partnership: "Ongoing technology partnership",
  workflow: "Manual work or disconnected systems",
  "existing-software": "Existing software",
  website: "Website development or optimization",
  implementation: "New software implementation",
  "business-app": "Custom application or internal tool",
  "internal-tool": "An internal tool",
  "not-sure": "Not sure yet",
};

function getInterest(path: string, focus: string) {
  if (["website", "workflow", "implementation", "project-management", "partnership"].includes(focus)) return focus;
  if (path === "clarify") return "direction";
  if (path === "improve") return "improve-existing";
  if (path === "build" && focus !== "not-sure") return "new-product";
  return "other";
}

const initialData = { name: "", email: "", company: "", phone: "", budget: "", message: "" };
const fieldClass = "mt-2 w-full rounded-md border border-white/20 bg-[#090f19] px-3 py-3 text-base text-white placeholder:text-white/40 focus:border-blue-400 focus:ring-1 focus:ring-blue-400";
const labelClass = "block text-sm font-semibold text-white/85";

export function InquiryForm() {
  const router = useRouter();
  const params = useSearchParams();
  const path = params.get("path") ?? "";
  const focus = params.get("focus") ?? "";
  const hasContext = Object.hasOwn(pathLabels, path) && Object.hasOwn(focusLabels, focus);
  const defaultInterest = hasContext ? getInterest(path, focus) : "";
  // A new journey link updates the defaults, while edits remain intact for the same journey.
  const contextKey = `${path}:${focus}`;
  const [interestOverride, setInterestOverride] = useState<{ key: string; value: string } | null>(null);
  const interest = interestOverride?.key === contextKey ? interestOverride.value : defaultInterest;
  const [data, setData] = useState(initialData);
  const [status, setStatus] = useState<"idle" | "submitting" | "error">("idle");
  const [error, setError] = useState("");

  function update(field: keyof typeof initialData, value: string) {
    setData((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;
    setStatus("submitting");
    setError("");

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          projectType: interest || "other",
          journeyPath: hasContext ? pathLabels[path] : "",
          journeyFocus: hasContext ? focusLabels[focus] : "",
        }),
      });
      const result = await response.json() as { message?: string };
      if (!response.ok) throw new Error(result.message || "Your inquiry could not be submitted.");
      trackClarityEvent("inquiry_submitted");
      router.push("/thank-you");
    } catch (error) {
      setStatus("error");
      trackClarityEvent("inquiry_error");
      setError(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-xl border border-white/12 bg-[#101827] p-5 sm:p-8">
      {hasContext && (
        <div className="mb-6 rounded-lg border border-blue-400/25 bg-blue-400/8 px-4 py-3 text-sm leading-6 text-blue-100">
          <strong>Your starting point:</strong> {pathLabels[path]} · {focusLabels[focus]}
        </div>
      )}
      <div className="grid gap-5 sm:grid-cols-2">
        <label className={labelClass}>Name *
          <input required maxLength={120} name="name" autoComplete="name" value={data.name} onChange={(e) => update("name", e.target.value)} className={fieldClass} />
        </label>
        <label className={labelClass}>Email *
          <input required maxLength={254} name="email" type="email" autoComplete="email" value={data.email} onChange={(e) => update("email", e.target.value)} className={fieldClass} />
        </label>
        <label className={`${labelClass} sm:col-span-2`}>Company (optional)
          <input maxLength={160} name="company" autoComplete="organization" value={data.company} onChange={(e) => update("company", e.target.value)} className={fieldClass} />
        </label>
        <label className={`${labelClass} sm:col-span-2`}>How can MES help? (optional)
          <select name="projectType" value={interest} onChange={(e) => setInterestOverride({ key: contextKey, value: e.target.value })} className={fieldClass}>
            <option value="">Select an area of interest</option>
            {Object.entries(interests).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </label>
        <label className={`${labelClass} sm:col-span-2`}>What would you like to accomplish? *
          <textarea required maxLength={6000} name="message" rows={4} value={data.message} onChange={(e) => update("message", e.target.value)} placeholder="Tell me a little about the challenge or opportunity." className={`${fieldClass} resize-y`} />
        </label>
      </div>
      <details className="mt-5 border-t border-white/10 pt-4">
        <summary className="cursor-pointer text-sm font-medium text-blue-200 hover:text-white">Add phone or estimated budget (optional)</summary>
        <div className="mt-4 grid gap-5 sm:grid-cols-2">
          <label className={labelClass}>Phone
            <input maxLength={50} type="tel" name="phone" autoComplete="tel" value={data.phone} onChange={(e) => update("phone", e.target.value)} className={fieldClass} />
          </label>
          <label className={labelClass}>Project range
            <select name="budget" value={data.budget} onChange={(e) => update("budget", e.target.value)} className={fieldClass}>
              <option value="">Not sure yet</option>
              <option value="under-2500">Under $2,500</option>
              <option value="2500-5000">$2,500–$5,000</option>
              <option value="5000-10000">$5,000–$10,000</option>
              <option value="10000-25000">$10,000–$25,000</option>
              <option value="25000-plus">$25,000+</option>
            </select>
          </label>
        </div>
      </details>
      {status === "error" && <p role="alert" className="mt-5 text-sm leading-6 text-red-300">{error}</p>}
      <div className="mt-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xs text-xs leading-5 text-white/65">A conversation, not a commitment.</p>
        <button type="submit" disabled={status === "submitting"} className="mes-button mes-button-primary w-full disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto">
          {status === "submitting" ? <><LoaderCircle aria-hidden="true" className="h-4 w-4 animate-spin" /> Sending</> : <>Send inquiry <ArrowUpRight aria-hidden="true" className="h-4 w-4" /></>}
        </button>
      </div>
    </form>
  );
}
