"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/utils";
import { actionLink as action } from "./styles";

interface PaperActionsProps {
  /** Links that sit between the abstract toggle and the Cite button. */
  children: React.ReactNode;
  /** When given, a toggle opens it in place. */
  abstract?: React.ReactNode;
  citation: React.ReactNode;
  citationText: string;
}

/** The row of actions under a paper in a list. */
export function PaperActions({ children, abstract, citation, citationText }: PaperActionsProps) {
  const [abstractOpen, setAbstractOpen] = useState(false);
  const [citeOpen, setCiteOpen] = useState(false);
  const [citeLabel, setCiteLabel] = useState("Cite");
  const id = useId();

  const cite = async () => {
    if (citeOpen) {
      setCiteOpen(false);
      setCiteLabel("Cite");
      return;
    }
    setCiteOpen(true);
    setCiteLabel("Citation shown below");
    try {
      await navigator.clipboard.writeText(citationText);
      setCiteLabel("Citation copied");
    } catch {
      // The reference is on screen and can be selected by hand.
    }
  };

  return (
    <>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-1 font-sans text-[15px]">
        {abstract && (
          <button
            type="button"
            className={action}
            onClick={() => setAbstractOpen((open) => !open)}
            aria-expanded={abstractOpen}
            aria-controls={`${id}-abstract`}
          >
            {abstractOpen ? "Close the abstract" : "Read the abstract"}
          </button>
        )}
        {children}
        <button type="button" className={action} onClick={cite} aria-expanded={citeOpen} aria-controls={`${id}-cite`}>
          <span aria-live="polite">{citeLabel}</span>
        </button>
      </div>
      {abstract && (
        <div id={`${id}-abstract`} className={cn("mt-1.5 bg-tint px-5 py-[18px] text-lg", !abstractOpen && "hidden")}>
          {abstract}
        </div>
      )}
      <div id={`${id}-cite`} hidden={!citeOpen}>
        {citation}
      </div>
    </>
  );
}
