"use client";

import { isAxiosError } from "axios";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { FieldError, focusFirstError } from "@/components/form/Field";
import { ErrorState, LoadingState } from "@/components/public/States";
import { button, link } from "@/components/public/styles";
import { cn } from "@/lib/utils";
import { authApi } from "@/services/api";
import { AccountLayout, accountHeading, accountIntro, wideButton } from "./AccountLayout";
import { SignInLinks } from "./ForgotPasswordForm";
import { PasswordField } from "./PasswordField";

type Status = "checking" | "ready" | "expired" | "failed" | "done";

const isGone = (error: unknown) => isAxiosError(error) && error.response?.status === 410;

/** Checks the emailed link, then takes the new password. */
export function ResetPassword({ token }: { token: string }) {
  const [status, setStatus] = useState<Status>("checking");
  const [password, setPassword] = useState("");
  const [again, setAgain] = useState("");
  const [show, setShow] = useState(false);
  const [tried, setTried] = useState(false);
  const [saving, setSaving] = useState(false);
  const [failure, setFailure] = useState("");
  const form = useRef<HTMLFormElement>(null);

  const check = useCallback(
    () =>
      authApi.checkResetToken(token).then(
        () => setStatus("ready"),
        (error) => setStatus(isGone(error) ? "expired" : "failed"),
      ),
    [token],
  );

  useEffect(() => {
    void check();
  }, [check]);

  const short = password.length < 8;
  const differs = password !== again;

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setFailure("");
    if (short || differs) {
      setTried(true);
      focusFirstError(form.current);
      return;
    }
    setSaving(true);
    try {
      await authApi.resetPassword(token, password);
      setStatus("done");
    } catch (error) {
      if (isGone(error)) setStatus("expired");
      else setFailure("The new password was not saved. Check your connection and try again.");
    } finally {
      setSaving(false);
    }
  };

  if (status === "expired") {
    return (
      <AccountLayout
        asideTitle="If it keeps happening"
        asideItems={[
          "Use the newest email. Older links stop working",
          "Copy the whole link if your email app has split it",
          <>
            <Link key="contact" href="/contact" className={link}>
              Write to the editors
            </Link>{" "}
            and we will help
          </>,
        ]}
      >
        <h1 className={accountHeading}>This link no longer works</h1>
        <p className={accountIntro}>Each link works once, for one hour. Ask for a new one and use the latest email.</p>
        <p className="mt-7">
          <Link href="/forgot-password" className={cn(button({ size: "large" }))}>
            Get a new link
          </Link>
        </p>
        <SignInLinks />
      </AccountLayout>
    );
  }

  return (
    <AccountLayout
      asideTitle="A password that holds"
      asideItems={[
        "Eight characters or more",
        "Not one you use anywhere else",
        "Three or four odd words are easy to remember and hard to guess",
      ]}
    >
      {status === "checking" && (
        <>
          <h1 className={accountHeading}>Choose a new password</h1>
          <LoadingState label="Checking your link" />
        </>
      )}

      {status === "failed" && (
        <>
          <h1 className={accountHeading}>Choose a new password</h1>
          <ErrorState
            className="mt-8"
            message="We could not check your link. Check your connection and try again."
            onRetry={() => {
              setStatus("checking");
              void check();
            }}
          />
        </>
      )}

      {status === "ready" && (
        <>
          <h1 className={accountHeading}>Choose a new password</h1>
          <p className={accountIntro}>You will use it the next time you sign in.</p>
          <form ref={form} noValidate onSubmit={submit} className="mt-8 grid gap-[26px]">
            <PasswordField
              label="New password"
              autoComplete="new-password"
              value={password}
              onChange={setPassword}
              show={show}
              onToggle={() => setShow((now) => !now)}
              error={tried && short ? "Use eight characters or more." : undefined}
            />
            <PasswordField
              label="Type it again"
              autoComplete="new-password"
              value={again}
              onChange={setAgain}
              show={show}
              error={tried && differs ? "The two passwords are not the same." : undefined}
            />
            <div>
              <div role="alert">
                <FieldError>{failure}</FieldError>
              </div>
              <button type="submit" disabled={saving} className={cn(button(), wideButton)}>
                {saving ? "Saving…" : "Save the new password"}
              </button>
            </div>
          </form>
        </>
      )}

      {status === "done" && (
        <>
          <h1 className={accountHeading} role="status">
            Your password is changed
          </h1>
          <p className={accountIntro}>We have signed you out everywhere else, so nobody can stay in with the old one.</p>
          <p className="mt-7 flex flex-wrap gap-3">
            <Link href="/author/login" className={button()}>
              Author sign in
            </Link>
            <Link href="/reviewer/login" className={button({ variant: "line" })}>
              Reviewer sign in
            </Link>
          </p>
        </>
      )}
    </AccountLayout>
  );
}
