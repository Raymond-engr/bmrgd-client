import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

/** Shown in place of a list or record that could not be fetched. */
export function LoadError({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div role="alert" className="flex flex-col items-center gap-3 px-4 py-8 text-center">
      <AlertCircle className="h-8 w-8 text-red" aria-hidden />
      <p className="text-ink">{message}</p>
      <Button variant="outline" onClick={onRetry} className="border-teal text-teal">
        Try again
      </Button>
    </div>
  );
}
