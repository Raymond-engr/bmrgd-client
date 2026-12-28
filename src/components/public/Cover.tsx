import Link from "next/link";
import { coverInk } from "@/lib/covers";
import type { IssueMeta } from "@/lib/paper";
import { cn } from "@/lib/utils";

interface CoverProps {
  issue: Pick<IssueMeta, "year" | "volumeNumber" | "number" | "label">;
  /** Leave out for a cover that is not a link. */
  href?: string;
  /** Sets width and height. The lettering scales with the width. */
  className?: string;
}

/** An issue cover, drawn from its number, month and year. */
export function Cover({ issue, href, className }: CoverProps) {
  const classes = cn(
    "@container flex h-[272px] w-[200px] shrink-0 flex-col px-[13px] py-[15px] text-cream no-underline",
    "shadow-[inset_8px_0_0_rgba(10,30,38,0.28),0_12px_20px_rgba(15,55,67,0.26)]",
    href && "transition-transform duration-200 ease-settle hover:-translate-y-1.5 hover:text-white",
    className,
  );
  const style = { backgroundColor: coverInk(issue.year, issue.volumeNumber, issue.number) };
  const face = (
    <>
      <b className="pl-[9px] font-sans text-[12cqw] font-black uppercase leading-[0.98]">
        Biomedical Journal
      </b>
      <em className="mt-auto mb-[9cqw] pl-1 font-sans text-[86cqw] font-black not-italic leading-[0.74] tracking-[-0.04em] [font-stretch:112%]">
        {issue.number}
      </em>
      <span className="border-t-2 border-cream pt-2 pl-[9px] font-sans text-[max(11px,8cqw)] leading-tight">
        {issue.label}
      </span>
    </>
  );

  return href ? (
    <Link href={href} className={classes} style={style} aria-label={`${issue.label} issue`}>
      {face}
    </Link>
  ) : (
    <div className={classes} style={style} role="img" aria-label={`Cover of the ${issue.label} issue`}>
      {face}
    </div>
  );
}
