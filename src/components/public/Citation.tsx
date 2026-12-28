import { citationParts, type Paper } from "@/lib/paper";
import { cn } from "@/lib/utils";
import { PaperText } from "./PaperText";

/** The paper's Harvard reference. */
export function Citation({ paper, className }: { paper: Paper; className?: string }) {
  const c = citationParts(paper);
  return (
    <p className={cn("mt-1 max-w-[66ch] select-all bg-tint px-4 py-3.5 text-base leading-normal", className)}>
      {c.authors} ({c.year}) &#8216;<PaperText>{c.title}</PaperText>&#8217;, <i>{c.journal}</i>
      {c.issue && `, ${c.issue}`}
      {c.pages && (
        <>
          , <span className="whitespace-nowrap">{c.pages}</span>
        </>
      )}
      .
    </p>
  );
}
