"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { FieldError, focusFirstError, isEmail, TextField } from "@/components/form/Field";
import { button, link } from "@/components/public/styles";
import { cn } from "@/lib/utils";
import { authApi } from "@/services/api";
import { accountHeading, accountIntro, wideButton } from "./AccountLayout";

export function SignInLinks() {
  return (
    <div className="mt-9 border-t border-ink pt-[18px]">
      <Link href="/author/login" className={link}>
        Author sign in
      </Link>
      <br />
      <Link href="/reviewer/login" className={link}>
        Reviewer sign in
      </Link>
    </div>
  );
}

export function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [failure, setFailure] = useState("");
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const form = useRef<HTMLFormElement>(null);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setFailure("");
    if (!isEmail(email)) {
      setError("Enter the email address you sign in with.");
      focusFirstError(form.current);
      return;
    }
    setSending(true);
    try {
      await authApi.forgotPassword(email.trim());
      setDone(true);
    } catch {
      setFailure("That did not go through. Check your connection and try again.");
    } finally {
      setSending(false);
    }
  };

  if (done) {
    return (
      <>
        <h1 className={accountHeading} role="status">
          Check your email
        </h1>
        <p className={accountIntro}>
          If <b className="font-semibold wrap-anywhere">{email.trim()}</b> has an account with us, the link is on its
          way.
        </p>
        <p className="mt-4">Nothing after a few minutes? Look in your spam folder, or check the address.</p>
        <p className="mt-5">
          <button type="button" className={button({ variant: "line" })} onClick={() => setDone(false)}>
            Try another address
          </button>
        </p>
        <SignInLinks />
      </>
    );
  }

  return (
    <>
      <h1 className={accountHeading}>Forgotten your password?</h1>
      <p className={accountIntro}>Enter the email address you sign in with. We will email you a link to choose a new password.</p>
      <form ref={form} noValidate onSubmit={submit} className="mt-8 grid gap-[26px]">
        <TextField
          label="Email"
          type="email"
          autoComplete="username"
          value={email}
          onChange={(value) => {
            setEmail(value);
            setError("");
          }}
          error={error}
        />
        <div>
          <div role="alert">
            <FieldError>{failure}</FieldError>
          </div>
          <button type="submit" disabled={sending} className={cn(button(), wideButton)}>
            {sending ? "Sending…" : "Email me the link"}
          </button>
        </div>
      </form>
      <SignInLinks />
    </>
  );
}
