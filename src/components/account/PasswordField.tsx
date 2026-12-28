"use client";

import { Field, inputClasses } from "@/components/form/Field";
import { cn } from "@/lib/utils";

export function PasswordField({
  label,
  value,
  onChange,
  show,
  onToggle,
  error,
  invalid,
  autoComplete,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  show: boolean;
  /** Leave out on a second field that follows the first one's setting. */
  onToggle?: () => void;
  error?: string;
  invalid?: boolean;
  autoComplete: "current-password" | "new-password";
}) {
  return (
    <Field label={label} error={error} invalid={invalid}>
      {(control) => (
        <div className="relative">
          <input
            {...control}
            type={show ? "text" : "password"}
            value={value}
            autoComplete={autoComplete}
            onChange={(event) => onChange(event.target.value)}
            className={cn(inputClasses, onToggle && "pr-[84px]")}
          />
          {onToggle && (
            <button
              type="button"
              onClick={onToggle}
              aria-pressed={show}
              className="absolute right-1 bottom-[3px] min-h-11 px-3 font-sans text-[15px] font-[650] text-teal underline underline-offset-[0.25em]"
            >
              {show ? "Hide" : "Show"}
              <span className="sr-only"> password</span>
            </button>
          )}
        </div>
      )}
    </Field>
  );
}
