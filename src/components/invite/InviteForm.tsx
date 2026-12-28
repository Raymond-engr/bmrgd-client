"use client";

import { isAxiosError } from "axios";
import Link from "next/link";
import { useRef, useState } from "react";
import { FieldError, focusFirstError, TextField } from "@/components/form/Field";
import { button, h1 } from "@/components/public/styles";
import { cn } from "@/lib/utils";
import { completeAuthorProfile, completeReviewerProfile } from "@/services/api";

const EMPTY = { name: "", department: "", institution: "", specialisation: "", phoneNumber: "", orcid: "" };
type Values = typeof EMPTY;

function check(role: "reviewer" | "author", values: Values): Partial<Values> {
  const errors: Partial<Values> = {};
  if (values.name.trim().length < 2) errors.name = "Add your name.";
  if (!values.department.trim()) errors.department = "Add your department.";
  if (!values.institution.trim()) errors.institution = "Add your institution.";
  if (role === "author") {
    if (!values.orcid.trim()) errors.orcid = "Add your ORCID.";
    else if (!/^(\d{4}-){3}\d{3}[\dX]$/.test(values.orcid.trim()))
      errors.orcid = "Check the ORCID. It has four groups of four, with hyphens.";
  }
  return errors;
}

const COPY = {
  reviewer: {
    title: "Will you review for us?",
    intro: "The editors have invited you to join our reviewers. Tell us a little about yourself, and we will email your sign-in details.",
    after: "Your sign-in details are on their way by email. We will write to you when there is a paper in your field.",
    login: "/reviewer/login",
    loginLabel: "Go to reviewer sign in",
  },
  author: {
    title: "Join us as an author",
    intro: "The editors have invited you to set up an author account. Tell us a little about yourself, and we will email your sign-in details.",
    after: "Your sign-in details are on their way by email. You can then follow your papers online.",
    login: "/author/login",
    loginLabel: "Go to author sign in",
  },
};

/** The page an invitation email links to. */
export function InviteForm({ role, token }: { role: "reviewer" | "author"; token: string }) {
  const [values, setValues] = useState(EMPTY);
  const [tried, setTried] = useState(false);
  const [sending, setSending] = useState(false);
  const [failure, setFailure] = useState("");
  const [joined, setJoined] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const copy = COPY[role];
  const errors = tried ? check(role, values) : {};

  const set = (key: keyof Values) => (value: string) => setValues((now) => ({ ...now, [key]: value }));

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setFailure("");
    if (Object.keys(check(role, values)).length) {
      setTried(true);
      focusFirstError(form.current);
      return;
    }
    setSending(true);
    const common = {
      name: values.name.trim(),
      faculty: values.department.trim(),
      affiliation: values.institution.trim(),
    };
    try {
      if (role === "reviewer") {
        await completeReviewerProfile(token, {
          ...common,
          phoneNumber: values.phoneNumber.trim(),
          areaOfSpecialization: values.specialisation.trim(),
        });
      } else {
        await completeAuthorProfile(token, { ...common, orcid: values.orcid.trim() });
      }
      setJoined(true);
      window.scrollTo(0, 0);
    } catch (error) {
      const message = isAxiosError(error) ? (error.response?.data as { message?: string })?.message : undefined;
      setFailure(message ?? "That did not go through. Check your connection and try again.");
    } finally {
      setSending(false);
    }
  };

  if (joined) {
    return (
      <div className="wrap pt-16 pb-[120px]">
        <h1 className={h1} role="status">
          Thank you for joining us
        </h1>
        <p className="mt-[18px] max-w-[31em] text-[23px] leading-[1.45]">{copy.after}</p>
        <p className="mt-7">
          <Link href={copy.login} className={button()}>
            {copy.loginLabel}
          </Link>
        </p>
      </div>
    );
  }

  return (
    <div className="wrap pt-14 pb-[84px]">
      <h1 className={h1}>{copy.title}</h1>
      <p className="mt-[18px] max-w-[33em] text-[23px] leading-[1.45]">{copy.intro}</p>
      <form ref={form} noValidate onSubmit={submit} className="mt-10 grid max-w-[640px] gap-[26px]">
        <TextField label="Full name" autoComplete="name" value={values.name} onChange={set("name")} error={errors.name} />
        <div className="grid gap-x-7 gap-y-[26px] tab:grid-cols-2">
          <TextField label="Department" value={values.department} onChange={set("department")} error={errors.department} />
          <TextField label="Institution" autoComplete="organization" value={values.institution} onChange={set("institution")} error={errors.institution} />
        </div>
        {role === "reviewer" ? (
          <>
            <TextField
              label="Area of specialisation (optional)"
              hint="This helps us send you the right papers."
              value={values.specialisation}
              onChange={set("specialisation")}
            />
            <TextField label="Telephone (optional)" type="tel" autoComplete="tel" value={values.phoneNumber} onChange={set("phoneNumber")} />
          </>
        ) : (
          <TextField label="ORCID" hint="Sixteen digits, such as 0000-0001-2345-6789." value={values.orcid} onChange={set("orcid")} error={errors.orcid} />
        )}
        <div>
          <div role="alert">
            <FieldError>{failure}</FieldError>
          </div>
          <button type="submit" disabled={sending} className={cn(button(), "min-h-14 px-[30px] text-lg")}>
            {sending ? "Sending…" : "Accept the invitation"}
          </button>
          <p className="mt-3.5 text-[17px] leading-[1.45] text-soft">If you would rather not, you can close this page.</p>
        </div>
      </form>
    </div>
  );
}
