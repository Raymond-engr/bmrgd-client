import type { Metadata } from "next";
import Link from "next/link";
import { DocSection } from "@/components/public/DocSection";
import { PageHeading } from "@/components/public/PageHeading";
import { ReviewTimeline } from "@/components/public/ReviewTimeline";
import { Rows } from "@/components/public/Rows";
import { SectionNav } from "@/components/public/SectionNav";
import { button, h2, link } from "@/components/public/styles";
import { PageShell } from "@/components/site/PageShell";
import {
  ABSTRACT_WORD_LIMIT,
  capitalise,
  FAVOURABLE_REVIEWS,
  FEE_ABROAD,
  FEE_NIGERIA,
  JOURNAL_EMAIL,
  numberWord,
  REVIEWER_COUNT,
} from "@/lib/journal";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Author guidelines",
  description: "How to prepare and send a paper: parts, format, references, ethics, fees and timing.",
  alternates: { canonical: "/for-authors" },
};

const SECTIONS = [
  { id: "parts", label: "Parts of the paper" },
  { id: "format", label: "Format and figures" },
  { id: "refs", label: "References" },
  { id: "ethics", label: "Ethics" },
  { id: "fees", label: "Fees" },
  { id: "send", label: "Sending it in" },
];

const PARTS: [string, string][] = [
  ["Title page", "A short, informative title. Every author as surname, middle name, first name, with affiliations. For the corresponding author, add an email address, telephone number and ORCID if there is one."],
  ["Abstract", `${ABSTRACT_WORD_LIMIT} words at most, under five headings: Background, Aim, Methods, Results and Conclusion. No references here.`],
  ["Keywords", "Three to six."],
  ["Introduction", "The theory, principles and practice behind the subject, with the literature that matters, ending in a statement of purpose that leads to the title."],
  ["Methodology", "Recent protocols, followed strictly. If you changed one, say how. Define each abbreviation at first use and give units in SI."],
  ["Data analysis", "Name the software and the models you used."],
  ["Results", "Tables and figures numbered in order with Arabic numerals, each with an informative title. Add footnotes to tables and legends to figures where they help."],
  ["Discussion", "What the findings mean, argued in full and clear to any reader, with references where they are due."],
  ["Conclusion", "Brief, and drawn only from the results. Add recommendations if you have them."],
  ["Acknowledgements", "Everyone who helped, and every grant, donation or other financial support."],
  ["Roles of authors", "What each author did, by initials."],
];

const REFERENCE_EXAMPLES: [string, string][] = [
  ["Journal article", "Dey N, De P, Smith BR, and Leyland-Jones B (2010). Of mice and men: The evolution of animal welfare guidelines for cancer research. British Journal of Cancer. 102 (11): 1553-1554."],
  ["Textbook", "Dark GG and Abdul Razak AR (2010). Oncology. In: Davidson’s Principles and Practice of Medicine. Colledge NR, Walker BR, Ralston SH (Eds). 21st Ed, Cap 11. Elsevier, Churchill Livingstone. Pp 255-274."],
  ["Accepted, not yet out", "Aghahowa SE, Momoh BO, Osifo D, Akhigbemen A (2024). Anti-hypertensives combination toxicities following Cytochrome P450 induction/inhibition in albino rats and humans. Toxicology Reports (in press)."],
];

export default function AuthorGuidelinesPage() {
  return (
    <PageShell title="Author guidelines" current="/for-authors">
      <div className="wrap pt-14 pb-[52px]">
        <PageHeading title="Author guidelines">
          We take original research, reviews, short communications and case reports in the biomedical sciences, for
          human and veterinary health. Papers must be in English.
        </PageHeading>
        <div className="mt-[26px] flex flex-wrap gap-3">
          <Link href="/submit" className={button()}>
            Submit a manuscript
          </Link>
          {/* The editors have not supplied these two files yet. */}
          <span className={button({ variant: "soon" })}>Word template [file to come]</span>
          <span className={button({ variant: "soon" })}>Copyright form [file to come]</span>
        </div>
      </div>

      <section id="time" data-run="A decision in 4 to 9 weeks" className="bg-tint">
        <div className="wrap pt-[60px] pb-16">
          <h2 className={h2}>A decision in 4 to 9 weeks</h2>
          <p className="mt-3 max-w-[62ch]">Dark is the quickest each step takes, light is the longest. The red step is yours.</p>
          <div className="mt-[30px]">
            <ReviewTimeline />
          </div>
          <p className="mt-[26px] max-w-[66ch]">
            Reviewers never see your name, and you never see theirs. {capitalise(numberWord(FAVOURABLE_REVIEWS))}{" "}
            favourable reports out of {numberWord(REVIEWER_COUNT)} carry a paper forward.
          </p>
        </div>
      </section>

      <div className="wrap pt-16 pb-10 desk:grid desk:grid-cols-[200px_minmax(0,1fr)] desk:gap-x-14">
        <SectionNav sections={SECTIONS} />
        <div>
          <DocSection id="parts" title="Parts of the paper">
            <Rows rows={PARTS} />
          </DocSection>
          <DocSection id="format" title="Format and figures">
            <p>
              Send a Microsoft Word file (.doc or .docx) in Times New Roman 12, with 1.5 or double line spacing,
              1-inch margins on every side, and numbered pages.
            </p>
            <p>
              Send figures as JPEG, with lettering at size 10. Greyscale and black-and-white figures need at least 300
              dpi. Colour figures need at least 600 dpi.
            </p>
          </DocSection>
          <DocSection id="refs" title="References">
            <p>
              Use the Harvard style, and cite only what is essential. In the text, give the surname and year. For joint
              authors, give the first surname followed by et al. Mark several works from one year as 2007a, 2007b. List
              references alphabetically on a separate page.
            </p>
            <Rows rows={REFERENCE_EXAMPLES} className="mt-[22px]" />
          </DocSection>
          <DocSection id="ethics" title="Ethics">
            <p>Studies on people or animals need ethical approval. Authors must declare any conflict of interest.</p>
            <p>
              Every paper is screened for plagiarism before review. Similarity must be 15% or less. A paper above that
              may be returned or rejected.
            </p>
            <p>Do not send a paper that has been published, or that another journal is considering.</p>
          </DocSection>
          <DocSection id="fees" title="Fees">
            <Rows
              rows={[
                ["Nigerian authors", FEE_NIGERIA],
                ["Authors abroad", FEE_ABROAD],
              ]}
              descriptionClassName="text-2xl leading-tight"
            />
            <p className="mt-[18px]">
              You pay only after your paper is accepted. We email the payment details with the proof. Use your
              Manuscript ID as the payment reference, and reply to that email with your receipt.
            </p>
          </DocSection>
          <DocSection id="send" title="Sending it in">
            <p>
              You need two files: the manuscript, and the signed Copyright Transfer Form. You do not need an account. A
              Manuscript ID appears on screen when you finish, and we email it to you as well.
            </p>
            <p>
              If the upload fails, send both files to{" "}
              <a href={`mailto:${JOURNAL_EMAIL}`} className={cn(link, "wrap-anywhere")}>
                {JOURNAL_EMAIL}
              </a>
              .
            </p>
            <p className="mt-6">
              <Link href="/submit" className={button()}>
                Submit a manuscript
              </Link>
            </p>
          </DocSection>
        </div>
      </div>
    </PageShell>
  );
}
