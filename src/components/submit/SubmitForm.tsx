"use client";

import { isAxiosError } from "axios";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Field, FieldError, focusFirstError, inputClasses, labelClasses, TextField } from "@/components/form/Field";
import { PageHeading } from "@/components/public/PageHeading";
import { SectionNav } from "@/components/public/SectionNav";
import { button, link } from "@/components/public/styles";
import {
  ABSTRACT_WORD_LIMIT,
  ARTICLE_TYPES,
  capitalise,
  FEE_ABROAD,
  FEE_NIGERIA,
  JOURNAL_EMAIL,
  MAX_UPLOAD_MB,
  numberWord,
  type ArticleType,
} from "@/lib/journal";
import {
  checkSubmission,
  COPYRIGHT_TYPES,
  countWords,
  EMPTY_DRAFT,
  MANUSCRIPT_TYPES,
  splitKeywords,
  toFormData,
  type CoAuthorDraft,
  type SubmissionDraft,
} from "@/lib/submission";
import { cn } from "@/lib/utils";
import { manuscriptApi } from "@/services/api";
import { FileField } from "./FileField";
import { SentNotice } from "./SentNotice";

const SECTIONS = [
  { id: "paper", label: "The paper" },
  { id: "people", label: "The authors" },
  { id: "files", label: "The files" },
  { id: "send", label: "Send it" },
];

function sendError(error: unknown): string {
  if (isAxiosError(error)) {
    const message = (error.response?.data as { message?: string } | undefined)?.message;
    if (message && error.response && error.response.status < 500) return message;
  }
  return "Your paper did not go. Check your connection and try again. Nothing you typed has been lost.";
}

function Part({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} data-run={title} aria-labelledby={`${id}-title`} className="pb-[60px] last:pb-5">
      <h2 id={`${id}-title`} className="mb-[22px] font-sans text-[28px] font-extrabold tracking-[-0.015em]">
        {title}
      </h2>
      <div className="grid gap-[26px]">{children}</div>
    </section>
  );
}

export function SubmitForm() {
  const [draft, setDraft] = useState<SubmissionDraft>(EMPTY_DRAFT);
  const [tried, setTried] = useState(false);
  const [sending, setSending] = useState(false);
  const [failure, setFailure] = useState("");
  const [sent, setSent] = useState<string | null>(null);
  const form = useRef<HTMLFormElement>(null);
  const nextKey = useRef(1);

  const errors = tried ? checkSubmission(draft) : {};
  const wrong = Object.keys(errors).length;
  const words = countWords(draft.abstract);
  const keywords = splitKeywords(draft.keywords).length;

  const set = <K extends keyof SubmissionDraft>(key: K) => (value: SubmissionDraft[K]) =>
    setDraft((now) => ({ ...now, [key]: value }));

  const setCoAuthor = (key: number, field: keyof CoAuthorDraft) => (value: string) =>
    setDraft((now) => ({
      ...now,
      coAuthors: now.coAuthors.map((author) => (author.key === key ? { ...author, [field]: value } : author)),
    }));

  useEffect(() => {
    if (sent === null) return;
    window.scrollTo(0, 0);
    document.getElementById("sent-heading")?.focus({ preventScroll: true });
  }, [sent]);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setFailure("");
    if (Object.keys(checkSubmission(draft)).length) {
      setTried(true);
      focusFirstError(form.current);
      return;
    }

    setSending(true);
    try {
      const response = await manuscriptApi.submitManuscript(toFormData(draft));
      if (response.success) {
        setSent(response.data?.manuscriptNumber ?? "");
      } else {
        setFailure(response.message || sendError(null));
      }
    } catch (error) {
      setFailure(sendError(error));
    } finally {
      setSending(false);
    }
  };

  if (sent !== null) return <SentNotice manuscriptNumber={sent} />;

  const counter = "mt-[7px] flex justify-between gap-4 font-sans text-[15px] text-soft";

  return (
    <>
      <div className="wrap pt-14 pb-[52px]">
        <PageHeading title="Submit a manuscript">
          You need two files, the paper and the signed copyright form. You do not need an account.
        </PageHeading>
      </div>

      <div className="wrap grid items-start gap-x-14 pb-14 desk:grid-cols-[200px_minmax(0,1fr)_280px]">
        <div className="hidden self-stretch desk:block">
          <SectionNav sections={SECTIONS} />
        </div>

        <form ref={form} noValidate onSubmit={submit} className="min-w-0 max-desk:order-2">
          <Part id="paper" title="The paper">
            <Field label="Type of paper" error={errors.articleType}>
              {(control) => (
                <select
                  {...control}
                  value={draft.articleType}
                  onChange={(event) => set("articleType")(event.target.value as ArticleType | "")}
                  className={inputClasses}
                >
                  <option value="">Choose one</option>
                  {ARTICLE_TYPES.map((type) => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
              )}
            </Field>
            <TextField label="Title" value={draft.title} onChange={set("title")} error={errors.title} />
            <Field label="Abstract" hint="Background, Aim, Methods, Results and Conclusion." error={errors.abstract}>
              {(control) => (
                <>
                  <textarea
                    {...control}
                    value={draft.abstract}
                    onChange={(event) => set("abstract")(event.target.value)}
                    className={cn(inputClasses, "min-h-[210px] resize-y")}
                  />
                  <p className={counter}>
                    <span className={cn(words > ABSTRACT_WORD_LIMIT && "font-[650] text-red")}>
                      {words === 1 ? "1 word" : `${words} words`}
                    </span>
                    <span>{ABSTRACT_WORD_LIMIT} at most</span>
                  </p>
                </>
              )}
            </Field>
            <Field label="Keywords" hint="Three to six, with a comma between each." error={errors.keywords}>
              {(control) => (
                <>
                  <input {...control} type="text" value={draft.keywords} onChange={(event) => set("keywords")(event.target.value)} className={inputClasses} />
                  <p className={counter}>
                    <span>{keywords === 1 ? "1 keyword" : `${keywords} keywords`}</span>
                  </p>
                </>
              )}
            </Field>
          </Part>

          <Part id="people" title="The authors">
            <p className="-mt-3.5 max-w-[56ch] text-[17px] leading-[1.45] text-soft">
              Start with the corresponding author. We write to this person about the paper.
            </p>
            <TextField label="Full name" hint="As it should appear in print." autoComplete="name" value={draft.name} onChange={set("name")} error={errors.name} />
            <div className="grid gap-x-7 gap-y-[26px] tab:grid-cols-2">
              <TextField label="Email" type="email" autoComplete="email" value={draft.email} onChange={set("email")} error={errors.email} />
              <TextField label="Telephone" type="tel" autoComplete="tel" value={draft.phoneNumber} onChange={set("phoneNumber")} error={errors.phoneNumber} />
            </div>
            <div className="grid gap-x-7 gap-y-[26px] tab:grid-cols-2">
              <TextField label="Department" value={draft.department} onChange={set("department")} error={errors.department} />
              <TextField label="Institution" autoComplete="organization" value={draft.institution} onChange={set("institution")} error={errors.institution} />
            </div>
            <TextField label="ORCID (optional)" hint="Sixteen digits, such as 0000-0001-2345-6789." value={draft.orcid} onChange={set("orcid")} error={errors.orcid} />

            {draft.coAuthors.map((author, i) => (
              <fieldset key={author.key} className="mt-0.5 min-w-0 border-t border-rule pt-6">
                <legend className="sr-only">Co-author {i + 1}</legend>
                <div className="grid gap-[26px]">
                  <div className="flex items-center justify-between gap-4">
                    <p aria-hidden="true" className={labelClasses}>
                      Co-author {i + 1}
                    </p>
                    <button
                      type="button"
                      onClick={() => setDraft((now) => ({ ...now, coAuthors: now.coAuthors.filter((other) => other.key !== author.key) }))}
                      className="min-h-11 font-sans text-base font-semibold text-red underline underline-offset-[0.25em]"
                    >
                      Remove<span className="sr-only"> co-author {i + 1}</span>
                    </button>
                  </div>
                  <div className="grid gap-x-7 gap-y-[26px] tab:grid-cols-2">
                    <TextField label="Full name" value={author.name} onChange={setCoAuthor(author.key, "name")} error={errors[`coName-${author.key}`]} />
                    <TextField label="Email" type="email" value={author.email} onChange={setCoAuthor(author.key, "email")} error={errors[`coEmail-${author.key}`]} />
                  </div>
                  <div className="grid gap-x-7 gap-y-[26px] tab:grid-cols-2">
                    <TextField label="Department" value={author.department} onChange={setCoAuthor(author.key, "department")} error={errors[`coDepartment-${author.key}`]} />
                    <TextField label="Institution" value={author.institution} onChange={setCoAuthor(author.key, "institution")} error={errors[`coInstitution-${author.key}`]} />
                  </div>
                </div>
              </fieldset>
            ))}

            <div>
              <button
                type="button"
                className={button({ variant: "line" })}
                onClick={() => {
                  const key = nextKey.current++;
                  setDraft((now) => ({ ...now, coAuthors: [...now.coAuthors, { key, name: "", email: "", department: "", institution: "" }] }));
                }}
              >
                Add a co-author
              </button>
              <p className="mt-2.5 text-[17px] leading-[1.45] text-soft">Add them in the order they should be printed.</p>
            </div>
          </Part>

          <Part id="files" title="The files">
            <FileField
              label="Manuscript"
              hint={`Microsoft Word, up to ${MAX_UPLOAD_MB} MB. Leave the authors’ names in; the editors remove them before review.`}
              accept={MANUSCRIPT_TYPES.join(",")}
              file={draft.manuscriptFile}
              onChange={set("manuscriptFile")}
              error={errors.manuscriptFile}
            />
            <FileField
              label="Copyright Transfer Form"
              hint="Signed by the authors. A blank form will be here to download [file to come]."
              accept={COPYRIGHT_TYPES.join(",")}
              file={draft.copyrightForm}
              onChange={set("copyrightForm")}
              error={errors.copyrightForm}
            />
          </Part>

          <Part id="send" title="Send it">
            <div>
              <label className="grid grid-cols-[26px_1fr] gap-3.5 leading-[1.45]">
                <input
                  type="checkbox"
                  checked={draft.agreed}
                  onChange={(event) => set("agreed")(event.target.checked)}
                  aria-invalid={Boolean(errors.agreed)}
                  aria-describedby={errors.agreed ? "agreed-error" : undefined}
                  className="mt-0.5 size-6 accent-red"
                />
                <span>This paper is not published, or under review, anywhere else.</span>
              </label>
              <FieldError id="agreed-error">{errors.agreed}</FieldError>
            </div>
            <div>
              <button type="submit" disabled={sending} className={cn(button(), "min-h-14 px-8 text-lg")}>
                {sending ? "Sending…" : "Send to the editors"}
              </button>
              <div role="status" className="mt-3.5">
                <FieldError>
                  {wrong === 1
                    ? "One thing still needs your attention, marked above."
                    : wrong > 1
                      ? `${capitalise(numberWord(wrong))} things still need your attention, marked above.`
                      : ""}
                </FieldError>
              </div>
              <div role="alert">
                <FieldError>{failure}</FieldError>
              </div>
              <p className="mt-3.5 text-[17px] leading-[1.45] text-soft">
                Is the form giving you trouble? Email both files to{" "}
                <a href={`mailto:${JOURNAL_EMAIL}`} className={cn(link, "wrap-anywhere")}>
                  {JOURNAL_EMAIL}
                </a>
                .
              </p>
            </div>
          </Part>
        </form>

        <aside className="border-t border-ink pt-4 text-lg leading-normal max-desk:order-1 max-desk:mb-11 desk:sticky desk:top-24 [&>p+p]:mt-3">
          <p>Expect a decision in 4 to 9 weeks.</p>
          <p>
            The fee is {FEE_NIGERIA} for Nigerian authors and {FEE_ABROAD} for authors abroad. You pay only after your
            paper is accepted.
          </p>
          <p>
            <Link href="/for-authors" className={link}>
              Read the author guidelines
            </Link>
          </p>
        </aside>
      </div>
    </>
  );
}
