import type { Metadata } from "next";
import Image from "next/image";
import { PageHeading } from "@/components/public/PageHeading";
import { Rows } from "@/components/public/Rows";
import { h2, link, meta } from "@/components/public/styles";
import { PageShell } from "@/components/site/PageShell";
import {
  EDITOR_IN_CHIEF,
  FEE_ABROAD,
  FEE_NIGERIA,
  ISSN_PLACEHOLDER,
  JOURNAL_NAME,
  LICENCE,
  numberWord,
  OFFICE_ADDRESS,
  PUBLISHER,
  REVIEWER_COUNT,
} from "@/lib/journal";
import { cn } from "@/lib/utils";
import editor from "../../../../public/images/people/aghahowa.jpg";
import circle from "../../../../public/images/research-group-circle.jpg";

export const metadata: Metadata = {
  title: "About the journal",
  description: `${JOURNAL_NAME} is published by the ${PUBLISHER}: aims, scope and journal facts.`,
  alternates: { canonical: "/about" },
};

const FACTS: [string, React.ReactNode][] = [
  ["Full title", JOURNAL_NAME],
  ["Publisher", PUBLISHER],
  ["Editorial office", OFFICE_ADDRESS],
  ["Editor-in-Chief", EDITOR_IN_CHIEF],
  ["ISSN", ISSN_PLACEHOLDER],
  ["First issue", "June 2026"],
  ["Appears", "Twice a year, in February and August"],
  ["Language", "English"],
  ["Peer review", `Double blind, by ${numberWord(REVIEWER_COUNT)} independent experts`],
  [
    "Licence",
    <a key="licence" href={LICENCE.url} className={link}>
      {LICENCE.name}
    </a>,
  ],
  ["Author fee", `${FEE_NIGERIA} for Nigerian authors, ${FEE_ABROAD} for authors abroad, after acceptance`],
];

const twoColumns = "grid gap-7 tab:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] tab:gap-12 desk:gap-[72px]";

export default function AboutPage() {
  return (
    <PageShell title="About the journal">
      <div className="wrap pt-14 pb-[52px]">
        <PageHeading title="About the journal">
          We publish biomedical research so that what is learned in the laboratory reaches the clinic, the classroom
          and the public.
        </PageHeading>
      </div>

      <section className="wrap pb-[84px]" data-run="A welcome from the editor">
        <div className="grid items-end gap-7 tab:grid-cols-[220px_minmax(0,1fr)] tab:gap-12 desk:grid-cols-[300px_minmax(0,1fr)] desk:gap-16">
          <Image src={editor} alt={EDITOR_IN_CHIEF} sizes="300px" className="aspect-[43/50] h-auto w-full max-w-[220px] object-cover desk:max-w-none" />
          <div>
            <h2 className={cn(h2, "mb-5")}>A welcome from the editor</h2>
            <div className="max-w-[32em] border border-dashed border-dash px-7 py-[26px] text-[21px] leading-[1.55] text-soft">
              [Professor Aghahowa&#8217;s welcome note goes here: a few short paragraphs, in his own words.]
            </div>
            <p className="mt-5 leading-[1.45]">
              <b className="font-semibold">{EDITOR_IN_CHIEF}</b>
              <br />
              <span className={meta}>Editor-in-Chief</span>
            </p>
          </div>
        </div>
      </section>

      <section data-run="What we stand for" className="bg-tint">
        <div className={cn(twoColumns, "wrap items-center pt-16 pb-[68px]")}>
          <Image
            src={circle}
            alt="Researchers holding hands in a circle around the name of the Biomedical Research Group for Development"
            sizes="400px"
            className="h-auto w-full max-w-[400px] justify-self-center mix-blend-multiply"
          />
          <div>
            <h2 className="font-sans text-[clamp(30px,3.6vw,46px)] font-extrabold leading-[1.08] tracking-[-0.015em] text-balance">
              Training, Research and Capacity Building
            </h2>
            <p className="mt-[22px] max-w-[32em] text-[21px]">
              The journal belongs to the {PUBLISHER}, an independent group of scholars based at the University of
              Benin.
            </p>
            <Rows
              className="mt-[26px] border-tint-rule [&>div]:border-tint-rule"
              rowClassName="grid-cols-[110px_minmax(0,1fr)] tab:grid-cols-[110px_minmax(0,1fr)]"
              rows={[
                ["Mission", "Building a better future through team work"],
                ["Vision", "Translating biomedical science and discoveries into practical realities"],
              ]}
            />
          </div>
        </div>
      </section>

      <section className={cn(twoColumns, "wrap py-[84px]")} data-run="Aims and scope">
        <div>
          <h2 className={h2}>Aims and scope</h2>
          <p className="mt-[18px] max-w-[30em]">
            We share findings from the biomedical field and the disciplines around it. We encourage scientists from
            different specialties to work together, because hard problems in health rarely belong to one department.
          </p>
          <p className="mt-4 max-w-[30em]">
            We publish original research, reviews, short communications and case reports, in human and veterinary
            health.
          </p>
        </div>
        <p className="max-w-[36em] text-[21px] leading-normal tab:text-[25px]">
          Molecular biology, biochemistry, cell biology, biotechnology, biological engineering, genetics,
          bioinformatics, biostatistics, neuroscience, microbiology, virology, immunology, parasitology, physiology,
          pathology, embryology, anatomy, pharmacology, toxicology, and any other work in the biomedical field.
        </p>
      </section>

      <section className="wrap pb-[88px]" id="facts" data-run="Journal facts">
        <div className="grid gap-3 border-t border-ink pt-6 desk:grid-cols-[250px_minmax(0,1fr)] desk:gap-10">
          <h2 className={h2}>Journal facts</h2>
          <Rows rows={FACTS} className="-mt-[15px] [&>div:first-child]:border-t-0" />
        </div>
      </section>
    </PageShell>
  );
}
