import { useId } from "react";
import { cn } from "@/lib/utils";

export const inputClasses =
  "mt-2 block min-h-[50px] w-full border border-ink bg-white px-3.5 py-2.5 font-serif text-[19px] leading-[1.45] font-normal text-ink placeholder:text-[#5d7078] aria-invalid:border-red aria-invalid:border-2";

export const labelClasses = "block font-sans text-base font-[650] leading-[1.3]";

export function FieldError({ id, children }: { id?: string; children?: React.ReactNode }) {
  if (!children) return null;
  return (
    <p id={id} className="mt-[7px] font-serif text-[17px] font-semibold leading-[1.4] text-red">
      {children}
    </p>
  );
}

interface ControlProps {
  id: string;
  "aria-invalid": boolean;
  "aria-describedby": string | undefined;
}

interface FieldProps {
  label: React.ReactNode;
  hint?: React.ReactNode;
  error?: string;
  /** Marks the control as wrong when the message is shown elsewhere. */
  invalid?: boolean;
  className?: string;
  /** Receives the id and ARIA attributes the control needs. */
  children: (props: ControlProps) => React.ReactNode;
}

/** A labelled control with an optional hint and an error underneath. */
export function Field({ label, hint, error, invalid, className, children }: FieldProps) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;

  return (
    <div className={className}>
      <label htmlFor={id} className={labelClasses}>
        {label}
      </label>
      {hint && (
        <p id={hintId} className="mt-[3px] text-[17px] leading-[1.45] text-soft">
          {hint}
        </p>
      )}
      {children({
        id,
        "aria-invalid": Boolean(error) || Boolean(invalid),
        "aria-describedby": [hintId, errorId].filter(Boolean).join(" ") || undefined,
      })}
      {/* The empty spacer keeps the form from jumping when a message appears. */}
      {error ? <FieldError id={errorId}>{error}</FieldError> : <div className="h-[7px]" />}
    </div>
  );
}

type InputProps = Omit<React.ComponentProps<"input">, "onChange" | "id"> & {
  label: React.ReactNode;
  hint?: React.ReactNode;
  error?: string;
  invalid?: boolean;
  wrapperClassName?: string;
  onChange: (value: string) => void;
};

export function TextField({ label, hint, error, invalid, wrapperClassName, onChange, className, type = "text", ...props }: InputProps) {
  return (
    <Field label={label} hint={hint} error={error} invalid={invalid} className={wrapperClassName}>
      {(control) => (
        <input
          {...props}
          {...control}
          type={type}
          className={cn(inputClasses, className)}
          onChange={(event) => onChange(event.target.value)}
        />
      )}
    </Field>
  );
}

/** Moves focus to the first field marked as wrong, after the page repaints. */
export function focusFirstError(container: HTMLElement | null) {
  requestAnimationFrame(() => {
    container?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  });
}

export const isEmail = (value: string): boolean => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
