"use client";

import { useState } from "react";
import { button } from "@/components/public/styles";
import { useCopy } from "./useCopy";

/** Download, cite and share, under the article's title. */
export function ArticleActions({
  pdf,
  citation,
  citationText,
}: {
  pdf?: { href: string; label: string };
  citation: React.ReactNode;
  citationText: string;
}) {
  const [citeOpen, setCiteOpen] = useState(false);
  const cite = useCopy("Cite", "Citation copied", "Citation shown below");
  const share = useCopy("Share", "Link copied", "Copy the address from your browser");

  const toggleCite = () => {
    if (citeOpen) {
      setCiteOpen(false);
      cite.reset();
      return;
    }
    setCiteOpen(true);
    void cite.copy(citationText);
  };

  return (
    <>
      <div className="mt-[26px] flex flex-wrap gap-3">
        {pdf && (
          <a href={pdf.href} className={button()}>
            {pdf.label}
          </a>
        )}
        <button type="button" className={button({ variant: "line" })} onClick={toggleCite} aria-expanded={citeOpen} aria-controls="quick-cite">
          <span aria-live="polite">{cite.label}</span>
        </button>
        <button type="button" className={button({ variant: "line" })} onClick={() => share.copy(window.location.href)}>
          <span aria-live="polite">{share.label}</span>
        </button>
      </div>
      <div id="quick-cite" hidden={!citeOpen} className="mt-3">
        {citation}
      </div>
    </>
  );
}
