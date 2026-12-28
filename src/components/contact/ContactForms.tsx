"use client";

import { isAxiosError } from "axios";
import { useRef, useState } from "react";
import { Field, FieldError, focusFirstError, inputClasses, isEmail, TextField } from "@/components/form/Field";
import { button, textButton } from "@/components/public/styles";
import { JOURNAL_EMAIL } from "@/lib/journal";
import { cn } from "@/lib/utils";
import { contactApi, type ContactMessage } from "@/services/api";

type ExtraKey = "manuscriptNumber" | "paperTitle" | "field" | "institution";

interface Subject {
  topic: ContactMessage["topic"];
  heading: string;
  text: string;
  action: string;
  extras: { key: ExtraKey; label: string; placeholder?: string }[];
}

const SUBJECTS: Subject[] = [
  {
    topic: "my_paper",
    heading: "A paper you have sent us",
    text: "Give your Manuscript ID, so we can find it at once.",
    action: "Write about my paper",
    extras: [{ key: "manuscriptNumber", label: "Manuscript ID", placeholder: "BMRGD-2026-0001" }],
  },
  {
    topic: "correction",
    heading: "A paper we have published",
    text: "Tell us the title and what needs correcting.",
    action: "Report a correction",
    extras: [{ key: "paperTitle", label: "Title of the paper" }],
  },
  {
    topic: "review",
    heading: "Reviewing for us",
    text: "Tell us your field and where you work.",
    action: "Offer to review",
    extras: [
      { key: "field", label: "Your field" },
      { key: "institution", label: "Institution" },
    ],
  },
  {
    topic: "collaboration",
    heading: "Working together",
    text: "We are open to research partners and institutions.",
    action: "Propose a collaboration",
    extras: [{ key: "institution", label: "Institution" }],
  },
];

const NO_EXTRAS: Record<ExtraKey, string> = { manuscriptNumber: "", paperTitle: "", field: "", institution: "" };

function sendError(error: unknown): string {
  if (isAxiosError(error) && error.response?.status === 429) {
    return `Too many messages have been sent from here. Try again later, or email ${JOURNAL_EMAIL}.`;
  }
  return `Your message did not go. Check your connection and try again, or email ${JOURNAL_EMAIL}.`;
}

/** Four subjects, each opening a short form in place. */
export function ContactForms() {
  const [open, setOpen] = useState<string | null>(null);
  const [sent, setSent] = useState<Record<string, string>>({});
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [extras, setExtras] = useState(NO_EXTRAS);
  const [website, setWebsite] = useState("");
  const [tried, setTried] = useState(false);
  const [sending, setSending] = useState(false);
  const [failure, setFailure] = useState("");
  const form = useRef<HTMLFormElement>(null);

  const toggle = (topic: string) => {
    setOpen((now) => (now === topic ? null : topic));
    setMessage("");
    setTried(false);
    setFailure("");
  };

  const submit = async (event: React.FormEvent, subject: Subject) => {
    event.preventDefault();
    setFailure("");
    const complete =
      name.trim() && isEmail(email) && message.trim() && subject.extras.every(({ key }) => extras[key].trim());
    if (!complete) {
      setTried(true);
      focusFirstError(form.current);
      return;
    }

    setSending(true);
    try {
      await contactApi.send({
        topic: subject.topic,
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
        website,
        ...Object.fromEntries(subject.extras.map(({ key }) => [key, extras[key].trim()])),
      });
      setSent((now) => ({ ...now, [subject.topic]: email.trim() }));
      setOpen(null);
      setMessage("");
      setExtras(NO_EXTRAS);
      setTried(false);
    } catch (error) {
      setFailure(sendError(error));
    } finally {
      setSending(false);
    }
  };

  const nameError = tried && !name.trim() ? "Add your name." : undefined;
  const emailError = tried && !isEmail(email) ? "Add an email address we can reply to." : undefined;
  const messageError = tried && !message.trim() ? "Write your message." : undefined;

  return (
    <ul>
      {SUBJECTS.map((subject, i) => {
        const isOpen = open === subject.topic;
        const thanks = sent[subject.topic];
        const panel = `contact-${subject.topic}`;
        return (
          <li key={subject.topic} className={cn("grid gap-[3px] border-t pt-5 pb-3.5 tab:gap-[5px] tab:pb-[22px]", i === 0 ? "border-ink" : "border-rule")}>
            <h3 className="text-2xl font-semibold leading-[1.3]">{subject.heading}</h3>
            <p className="max-w-[58ch]">{subject.text}</p>
            {thanks && !isOpen && (
              <p role="status" className="mt-2.5 bg-tint px-[18px] py-3.5 font-semibold">
                Your message is with the editors. We will reply to {thanks}.
              </p>
            )}
            <p>
              <button type="button" className={textButton} onClick={() => toggle(subject.topic)} aria-expanded={isOpen} aria-controls={panel}>
                {isOpen ? "Close" : thanks ? "Write another message" : subject.action}
              </button>
            </p>
            <div id={panel}>
              {isOpen && (
                <form ref={form} noValidate onSubmit={(event) => submit(event, subject)} className="mt-3.5 mb-[18px] grid max-w-[640px] animate-settle gap-[22px]">
                  <div className="grid gap-x-7 gap-y-[22px] tab:grid-cols-2">
                    <TextField label="Your name" autoComplete="name" value={name} onChange={setName} error={nameError} />
                    <TextField label="Your email" type="email" autoComplete="email" value={email} onChange={setEmail} error={emailError} />
                  </div>
                  {subject.extras.map((extra) => (
                    <TextField
                      key={extra.key}
                      label={extra.label}
                      placeholder={extra.placeholder}
                      value={extras[extra.key]}
                      onChange={(value) => setExtras((now) => ({ ...now, [extra.key]: value }))}
                      error={tried && !extras[extra.key].trim() ? "Fill this in too." : undefined}
                    />
                  ))}
                  <Field label="Message" error={messageError}>
                    {(control) => (
                      <textarea
                        {...control}
                        value={message}
                        maxLength={5000}
                        onChange={(event) => setMessage(event.target.value)}
                        className={cn(inputClasses, "min-h-[150px] resize-y")}
                      />
                    )}
                  </Field>
                  {/* Honeypot: people never see or reach this field. */}
                  <div aria-hidden="true" className="absolute -left-[9999px]">
                    <label>
                      Website
                      <input type="text" name="website" tabIndex={-1} autoComplete="off" value={website} onChange={(event) => setWebsite(event.target.value)} />
                    </label>
                  </div>
                  <div>
                    <button type="submit" disabled={sending} className={button({ size: "large" })}>
                      {sending ? "Sending…" : "Send to the editors"}
                    </button>
                    <div role="alert">
                      <FieldError>{failure}</FieldError>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
