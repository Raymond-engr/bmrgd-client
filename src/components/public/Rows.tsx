import { cn } from "@/lib/utils";

/** A ruled list of terms and their descriptions. */
export function Rows({
  rows,
  className,
  rowClassName,
  descriptionClassName,
}: {
  rows: [string, React.ReactNode][];
  className?: string;
  rowClassName?: string;
  descriptionClassName?: string;
}) {
  return (
    <dl className={cn("border-b border-rule", className)}>
      {rows.map(([term, description]) => (
        <div
          key={term}
          className={cn("grid gap-[3px] border-t border-rule py-[13px] tab:grid-cols-[190px_minmax(0,1fr)] tab:gap-7 tab:py-[15px]", rowClassName)}
        >
          <dt className="font-sans text-[17px] font-bold leading-[1.45]">{term}</dt>
          <dd className={cn("max-w-[60ch]", descriptionClassName)}>{description}</dd>
        </div>
      ))}
    </dl>
  );
}
