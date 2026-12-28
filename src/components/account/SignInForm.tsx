"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { FieldError, focusFirstError, TextField } from "@/components/form/Field";
import { button, link } from "@/components/public/styles";
import { useAuth } from "@/contexts/AuthContext";
import { cn } from "@/lib/utils";
import { accountHeading, accountIntro, wideButton } from "./AccountLayout";
import { PasswordField } from "./PasswordField";

export function SignInForm({
  title,
  intro,
  footer,
  canReset = true,
}: {
  title: string;
  intro: string;
  /** Links under the ruled line. */
  footer: React.ReactNode;
  /** Password reset is offered to authors and reviewers only. */
  canReset?: boolean;
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [missing, setMissing] = useState(false);
  const { login, isLoading, error, clearError } = useAuth();
  const form = useRef<HTMLFormElement>(null);

  const edit = (set: (value: string) => void) => (value: string) => {
    set(value);
    setMissing(false);
    clearError();
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!email.trim() || !password) {
      setMissing(true);
      focusFirstError(form.current);
      return;
    }
    try {
      await login(email.trim(), password);
      // AuthContext moves on to the dashboard.
    } catch {
      // AuthContext keeps the message and it shows above the button.
    }
  };

  return (
    <>
      <h1 className={accountHeading}>{title}</h1>
      <p className={accountIntro}>{intro}</p>

      <form ref={form} noValidate onSubmit={submit} className="mt-8 grid gap-[19px]">
        <TextField
          label="Email"
          type="email"
          autoComplete="username"
          value={email}
          onChange={edit(setEmail)}
          invalid={missing && !email.trim()}
        />
        <PasswordField
          label="Password"
          autoComplete="current-password"
          value={password}
          onChange={edit(setPassword)}
          show={show}
          onToggle={() => setShow((now) => !now)}
          invalid={missing && !password}
        />
        <div>
          <div role="alert" className="mb-3.5">
            <FieldError>{missing ? "Enter both your email and your password." : error}</FieldError>
          </div>
          <button type="submit" disabled={isLoading} className={cn(button(), wideButton)}>
            {isLoading ? "Signing in…" : "Sign in"}
          </button>
        </div>
      </form>

      {canReset && (
        <p className="mt-[22px] text-lg">
          <Link href="/forgot-password" className={link}>
            Forgotten your password?
          </Link>
        </p>
      )}
      <div className="mt-9 border-t border-ink pt-[18px]">{footer}</div>
    </>
  );
}
