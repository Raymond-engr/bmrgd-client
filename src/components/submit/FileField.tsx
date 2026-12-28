"use client";

import { useId } from "react";
import { FieldError, labelClasses } from "@/components/form/Field";
import { button } from "@/components/public/styles";
import { cn } from "@/lib/utils";

/** A file chooser with its own button and the chosen name beside it. */
export function FileField({
  label,
  hint,
  accept,
  file,
  error,
  onChange,
}: {
  label: string;
  hint: React.ReactNode;
  accept: string;
  file: File | null;
  error?: string;
  onChange: (file: File | null) => void;
}) {
  const id = useId();

  return (
    <div>
      <p id={`${id}-label`} className={labelClasses}>
        {label}
      </p>
      <p id={`${id}-hint`} className="mt-[3px] mb-2.5 text-[17px] leading-[1.45] text-soft">
        {hint}
      </p>
      <div
        className={cn(
          "relative flex flex-col items-start gap-x-5 gap-y-2 border border-ink px-5 py-[18px] tab:flex-row tab:items-center tab:justify-between",
          "has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-red",
          error && "border-2 border-red",
        )}
      >
        <p aria-live="polite" className="font-semibold wrap-anywhere">
          {file?.name ?? "No file chosen"}
        </p>
        <input
          id={id}
          type="file"
          accept={accept}
          aria-labelledby={`${id}-label ${id}-button`}
          aria-describedby={error ? `${id}-hint ${id}-error` : `${id}-hint`}
          aria-invalid={Boolean(error)}
          onChange={(event) => onChange(event.target.files?.[0] ?? null)}
          className="peer absolute bottom-4 left-5 size-px opacity-0"
        />
        <label id={`${id}-button`} htmlFor={id} className={cn(button({ variant: "line" }), "shrink-0 cursor-pointer")}>
          Choose file
        </label>
      </div>
      <FieldError id={`${id}-error`}>{error}</FieldError>
    </div>
  );
}
