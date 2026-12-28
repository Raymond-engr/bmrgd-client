import Image from "next/image";
import { JOURNAL_NAME } from "@/lib/journal";
import { cn } from "@/lib/utils";

/** The journal's figure and name, for the dashboard sidebars and headers. */
export function Brand({ onWhite = false }: { onWhite?: boolean }) {
  return (
    <div className="flex min-w-0 items-center gap-2.5">
      <span className={cn("flex size-10 shrink-0 items-center justify-center", onWhite && "size-9 bg-teal")}>
        <Image src="/images/journal-figure.webp" alt="" width={645} height={688} sizes="40px" className="h-auto w-8" />
      </span>
      <span className={cn("font-sans text-sm font-extrabold uppercase leading-[1.05]", onWhite ? "text-teal" : "text-cream")}>
        {onWhite ? "BMRGD" : JOURNAL_NAME.replace("-", "- ")}
      </span>
    </div>
  );
}
