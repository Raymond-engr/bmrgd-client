import Image from "next/image";
import Link from "next/link";
import { Rows } from "@/components/public/Rows";
import { button, h1 } from "@/components/public/styles";
import { capitalise, numberWord, REVIEWER_COUNT } from "@/lib/journal";
import figure from "../../../public/images/journal-figure.webp";

/** Shown in place of the form once the paper has gone. */
export function SentNotice({ manuscriptNumber }: { manuscriptNumber: string }) {
  return (
    <div className="wrap grid items-end gap-x-16 gap-y-10 pt-11 pb-[88px] desk:pt-16 desk:grid-cols-[minmax(0,1fr)_260px]">
      <div>
        <h1 className={h1} tabIndex={-1} id="sent-heading">
          We have your paper
        </h1>
        <p className="mt-[18px] max-w-[31em] text-[23px] leading-[1.45]">
          Thank you. Keep this number. You will need it when you write to us, and as your payment reference if the
          paper is accepted.
        </p>
        {manuscriptNumber ? (
          <p className="mt-[34px] font-sans text-[clamp(28px,4.6vw,56px)] font-[850] leading-none tracking-[-0.02em] tabular-nums text-teal [font-stretch:108%]">
            {manuscriptNumber}
          </p>
        ) : (
          <p className="mt-[34px] max-w-[34em] font-semibold">Your Manuscript ID is in the email we have sent you.</p>
        )}
        <p className="mt-[26px] max-w-[34em]">
          We have emailed it to you as well. If the email is not there in a few minutes, look in your spam folder.
        </p>
        <h2 className="mt-[52px] font-sans text-[26px] font-extrabold leading-tight">What happens now</h2>
        <Rows
          className="mt-4 max-w-[680px]"
          rows={[
            ["First checks", "The editors read your paper and check it for plagiarism. This takes 5 to 14 days."],
            ["Review", `${capitalise(numberWord(REVIEWER_COUNT))} experts review it without seeing your name. This takes 2 to 4 weeks.`],
            ["Your account", "The editors set up your account and email your sign-in details. You can then follow the paper online."],
          ]}
        />
        <div className="mt-[34px] flex flex-wrap gap-3">
          <Link href="/" className={button()}>
            Back to the journal
          </Link>
          <Link href="/current-issue" className={button({ variant: "line" })}>
            Read the current issue
          </Link>
        </div>
      </div>
      <Image src={figure} alt="" sizes="240px" className="h-auto w-[150px] desk:w-[240px]" />
    </div>
  );
}
