import { cn } from "@/lib/utils";
import { h1, lead } from "./styles";

export function PageHeading({
  title,
  children,
  className,
}: {
  title: string;
  /** Introduction under the heading. */
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <>
      <h1 className={cn(h1, className)}>{title}</h1>
      {children && <p className={lead}>{children}</p>}
    </>
  );
}
