"use client";

import { useState } from "react";
import { actionLink } from "@/components/public/styles";
import { useCopy } from "./useCopy";

const RIS_IDLE = "Save for Zotero, Mendeley or EndNote";

/** Copy the reference, or save it for a reference manager. */
export function CitationTools({ citationText, ris }: { citationText: string; ris: string }) {
  const copy = useCopy("Copy", "Copied", "Select the reference above to copy it");
  const [risLabel, setRisLabel] = useState(RIS_IDLE);

  const save = () => {
    const url = URL.createObjectURL(new Blob([ris], { type: "application/x-research-info-systems" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "bmrgd-citation.ris";
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    setRisLabel("Citation file saved");
  };

  return (
    <div className="mt-1.5 flex flex-wrap items-center gap-x-6 gap-y-1 font-sans text-[15px]">
      <button type="button" className={actionLink} onClick={() => copy.copy(citationText)}>
        <span aria-live="polite">{copy.label}</span>
      </button>
      <button type="button" className={actionLink} onClick={save}>
        <span aria-live="polite">{risLabel}</span>
      </button>
    </div>
  );
}
