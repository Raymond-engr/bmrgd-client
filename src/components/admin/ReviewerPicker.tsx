"use client";

import { Loader2, Search } from "lucide-react";
import { useState } from "react";
import type { EligibleReviewer } from "@/services/api";

/** Conflicts are notes for the editor. None of them stops an assignment. */
const notesFor = (reviewer: EligibleReviewer) =>
  [
    reviewer.coAuthor && "Co-author on this paper",
    reviewer.sameDepartment && "Same department as the author",
  ].filter(Boolean) as string[];

export function ReviewerPicker({
  reviewers,
  loading,
  selected,
  onChange,
  max = 1,
}: {
  reviewers: EligibleReviewer[];
  loading: boolean;
  selected: string[];
  onChange: (ids: string[]) => void;
  /** How many can be chosen at once. */
  max?: number;
}) {
  const [term, setTerm] = useState("");
  const shown = reviewers.filter((r) =>
    [r.name, r.email, r.faculty, r.areaOfSpecialization].some((text) => text?.toLowerCase().includes(term.toLowerCase())),
  );

  const toggle = (id: string) => {
    if (selected.includes(id)) onChange(selected.filter((other) => other !== id));
    else if (max === 1) onChange([id]);
    else if (selected.length < max) onChange([...selected, id]);
  };

  return (
    <div className="space-y-3">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-ph" />
        <input
          type="search"
          aria-label="Search reviewers"
          placeholder="Search by name, email, department or field"
          className="w-full border border-dash py-2.5 pl-10 pr-3 text-sm"
          value={term}
          onChange={(e) => setTerm(e.target.value)}
        />
      </div>
      {max > 1 && (
        <p className="text-sm text-soft">
          Choose up to {max}. {selected.length} chosen.
        </p>
      )}
      <div className="max-h-72 overflow-y-auto border border-rule">
        {loading ? (
          <div className="flex items-center justify-center py-10 text-soft">
            <Loader2 className="mr-2 h-6 w-6 animate-spin text-teal" /> Loading reviewers...
          </div>
        ) : shown.length === 0 ? (
          <p className="py-10 text-center text-soft">No reviewers found</p>
        ) : (
          shown.map((reviewer) => {
            const checked = selected.includes(reviewer._id);
            return (
              <label
                key={reviewer._id}
                className={`flex items-start gap-3 border-b border-rule p-3 last:border-b-0 ${checked ? "bg-tint" : "hover:bg-tint/50"}`}
              >
                <input
                  type={max > 1 ? "checkbox" : "radio"}
                  name="reviewer"
                  className="mt-1 h-4 w-4 accent-teal"
                  checked={checked}
                  disabled={!checked && max > 1 && selected.length >= max}
                  onChange={() => toggle(reviewer._id)}
                />
                <span className="min-w-0 flex-1 text-left">
                  <span className="block text-sm font-medium text-ink">
                    {reviewer.name}
                    {reviewer.role === "admin" && <span className="font-normal text-soft"> (editor)</span>}
                  </span>
                  <span className="block text-xs text-soft">{reviewer.email}</span>
                  <span className="block text-xs text-soft">
                    {[reviewer.faculty, reviewer.areaOfSpecialization].filter(Boolean).join(", ")}
                  </span>
                  <span className="mt-1 flex flex-wrap gap-1.5">
                    {reviewer.sameField && <span className="bg-tint px-1.5 py-0.5 text-xs text-teal">Same field</span>}
                    {notesFor(reviewer).map((note) => (
                      <span key={note} className="bg-red-wash px-1.5 py-0.5 text-xs text-red">
                        {note}
                      </span>
                    ))}
                  </span>
                </span>
              </label>
            );
          })
        )}
      </div>
    </div>
  );
}

/** Shown when there is no copy without names. The box is never ticked for them. */
export function NoNamesCheck({ checked, onChange }: { checked: boolean; onChange: (checked: boolean) => void }) {
  return (
    <div className="border border-red bg-red-wash p-3 text-left text-sm text-ink">
      <p>There is no copy without names for this paper. Reviewers would get the author&apos;s own file.</p>
      <label className="mt-2 flex items-start gap-2 font-medium">
        <input type="checkbox" className="mt-0.5 h-4 w-4 accent-red" checked={checked} onChange={(e) => onChange(e.target.checked)} />
        I have checked the file. It names no author.
      </label>
    </div>
  );
}
