import type { Metadata } from "next";
import Link from "next/link";
import { DocSection } from "@/components/public/DocSection";
import { PageHeading } from "@/components/public/PageHeading";
import { SectionNav } from "@/components/public/SectionNav";
import { link } from "@/components/public/styles";
import { PageShell } from "@/components/site/PageShell";
import { capitalise, FAVOURABLE_REVIEWS, FEE_ABROAD, FEE_NIGERIA, LICENCE, numberWord, REVIEWER_COUNT } from "@/lib/journal";

export const metadata: Metadata = {
  title: "Policies",
  description: "How the journal treats papers, authors, reviewers and readers, including privacy and cookies.",
  alternates: { canonical: "/policies" },
};

/** Marks a policy the editors have not yet confirmed. */
function Draft() {
  return (
    <span className="ml-2 inline-block whitespace-nowrap border border-red px-2 py-[3px] align-[0.25em] font-sans text-sm font-semibold leading-tight tracking-normal text-red">
      Draft, to confirm
    </span>
  );
}

const SECTIONS = [
  { id: "open", label: "Open access" },
  { id: "review", label: "Peer review" },
  { id: "copyright", label: "Copyright" },
  { id: "ethics", label: "Research ethics" },
  { id: "plagiarism", label: "Plagiarism" },
  { id: "corrections", label: "Corrections and withdrawals" },
  { id: "appeals", label: "Complaints and appeals" },
  { id: "fees", label: "Fees" },
  { id: "adverts", label: "Advertising and opinions" },
  { id: "privacy", label: "Privacy and cookies" },
  { id: "safe", label: "Keeping papers available" },
];

export default function PoliciesPage() {
  return (
    <PageShell title="Policies">
      <div className="wrap pt-14 pb-[52px]">
        <PageHeading title="Policies">How we treat papers, authors, reviewers and readers.</PageHeading>
      </div>

      <div className="wrap pb-10 desk:grid desk:grid-cols-[200px_minmax(0,1fr)] desk:gap-x-14">
        <SectionNav sections={SECTIONS} />
        <div>
          <DocSection id="open" title="Open access">
            <p>
              Every paper is free to read and download as soon as it is published. Readers may share and adapt it for non-commercial use, as long as they credit the authors. The licence is{" "}
              <a href={LICENCE.url} className={link}>
                {LICENCE.name}
              </a>.
            </p>
          </DocSection>
          <DocSection id="review" title="Peer review">
            <p>
              {capitalise(numberWord(REVIEWER_COUNT))} independent experts review each paper. They do not see who wrote it, and the authors do not see who reviewed it. A paper goes forward when {numberWord(FAVOURABLE_REVIEWS)} of the{" "}
              {numberWord(REVIEWER_COUNT)} support it.
            </p>
            <p>
              The editors may adjust the style and length of an accepted paper. They ask the authors first when a change is major.
            </p>
          </DocSection>
          <DocSection id="copyright" title="Copyright">
            <p>
              Authors sign a Copyright Transfer Form and send it with the manuscript. We cannot start without it.
            </p>
          </DocSection>
          <DocSection id="ethics" title="Research ethics">
            <p>
              Studies on people or animals need ethical approval, and the paper must say who gave it. Authors declare any conflict of interest, and say what each of them did. Every author approves the paper before it is sent.
            </p>
          </DocSection>
          <DocSection id="plagiarism" title="Plagiarism">
            <p>
              We check each paper with plagiarism detection software before review. Similarity must be 15% or less. A paper above that may be returned or rejected.
            </p>
            <p>
              We do not take papers that are already published or that another journal is considering.
            </p>
          </DocSection>
          <DocSection id="corrections" title="Corrections and withdrawals" badge={<Draft />}>
            <p>
              If a published paper contains a mistake that matters, we publish a correction and link it to the paper. If the findings can no longer be trusted, we withdraw the paper, say why, and keep the notice in place of the paper.
            </p>
          </DocSection>
          <DocSection id="appeals" title="Complaints and appeals" badge={<Draft />}>
            <p>
              Authors who disagree with a decision may write to the Editor-in-Chief and explain why. An editor who did not handle the paper looks at it again.
            </p>
          </DocSection>
          <DocSection id="fees" title="Fees">
            <p>
              The fee is {FEE_NIGERIA} for Nigerian authors and {FEE_ABROAD} for authors abroad. Authors pay only after acceptance. There is no charge to submit a paper or to read one.
            </p>
          </DocSection>
          <DocSection id="adverts" title="Advertising and opinions">
            <p>
              An advertisement in the journal is not an endorsement. The views in a paper belong to its authors.
            </p>
          </DocSection>
          <DocSection id="privacy" title="Privacy and cookies" badge={<Draft />}>
            <p>
              When you send a paper, we keep your name, email, telephone number, institution and ORCID, along with the same details for your co-authors. We use them to handle the paper, to set up your account and to write to you about it. We publish authors&#8217; names and institutions with the paper.
            </p>
            <p>
              We do not sell your details or pass them to advertisers. You may ask us to show you, correct or delete what we hold. Published papers stay as they are.
            </p>
            <p>
              The public pages set no tracking cookies. When you sign in, one cookie keeps you signed in, and it goes when you sign out.
            </p>
          </DocSection>
          <DocSection id="safe" title="Keeping papers available" badge={<Draft />}>
            <p>
              [The preservation service, such as a national or university archive, goes here once the Prof has chosen one.]
            </p>
          </DocSection>
          <p className="border-t border-rule pt-[26px]">
            Questions about any of these?{" "}
            <Link href="/contact" className={link}>
              Write to the editors
            </Link>
            .
          </p>
        </div>
      </div>
    </PageShell>
  );
}
