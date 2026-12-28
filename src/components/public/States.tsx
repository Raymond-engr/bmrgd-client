import { cn } from "@/lib/utils";
import { button } from "./styles";

export function LoadingState({ label = "Loading", className }: { label?: string; className?: string }) {
  return (
    <p role="status" className={cn("py-10 italic text-soft", className)}>
      {label}…
    </p>
  );
}

export function EmptyState({ title, children, className }: { title: string; children?: React.ReactNode; className?: string }) {
  return (
    <div className={cn("border-t border-ink pt-7 pb-10", className)}>
      <p className="max-w-[32em] text-[23px]">{title}</p>
      {children && <div className="mt-3.5">{children}</div>}
    </div>
  );
}

export function ErrorState({
  message = "This did not load. Check your connection and try again.",
  onRetry,
  className,
}: {
  message?: string;
  onRetry?: () => void;
  className?: string;
}) {
  return (
    <div role="alert" className={cn("border-t border-red pt-7 pb-10", className)}>
      <p className="max-w-[32em] text-[23px]">{message}</p>
      {onRetry && (
        <button type="button" onClick={onRetry} className={cn(button({ variant: "line" }), "mt-5")}>
          Try again
        </button>
      )}
    </div>
  );
}
