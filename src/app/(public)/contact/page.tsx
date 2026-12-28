import type { Metadata } from "next";
import Image from "next/image";
import { ContactForms } from "@/components/contact/ContactForms";
import { CopyAddress } from "@/components/contact/CopyAddress";
import { PageHeading } from "@/components/public/PageHeading";
import { h2, link } from "@/components/public/styles";
import { PageShell } from "@/components/site/PageShell";
import { JOURNAL_EMAIL, PHONES } from "@/lib/journal";
import { cn } from "@/lib/utils";
import circle from "../../../../public/images/research-group-circle.jpg";

export const metadata: Metadata = {
  title: "Contact",
  description: "Write to or call the editors about a paper, a correction, reviewing or working together.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <PageShell title="Contact">
      <div className="wrap pt-14 pb-16">
        <PageHeading title="Contact" />
        <p className="mt-[18px] text-[23px] leading-[1.45]">
          Choose a subject below and write to us here, or use your own email.
        </p>
        <p className="mt-[26px]">
          <a href={`mailto:${JOURNAL_EMAIL}`} className={cn(link, "text-[clamp(19px,3.4vw,40px)] font-medium leading-tight tracking-[-0.01em] wrap-anywhere")}>
            {JOURNAL_EMAIL}
          </a>
        </p>
        <p>
          <CopyAddress address={JOURNAL_EMAIL} />
        </p>
      </div>

      <section className="wrap grid items-start gap-12 pb-[84px] desk:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] desk:gap-20">
        <div>
          <h2 className={cn(h2, "mb-[22px]")}>What is it about?</h2>
          <ContactForms />
        </div>
        <div>
          <h2 className={cn(h2, "mb-3.5")}>Call us</h2>
          <ul>
            {PHONES.map((phone) => (
              <li key={phone.href}>
                <a href={phone.href} className={cn(link, "inline-flex min-h-[46px] items-center text-[23px] lining-nums tabular-nums")}>
                  {phone.label}
                </a>
              </li>
            ))}
          </ul>
          <h2 className={cn(h2, "mt-10 mb-3")}>Find us</h2>
          <p className="text-[21px] leading-normal">
            Editorial Office
            <br />
            Department of Pharmacology and Toxicology
            <br />
            University of Benin
            <br />
            Benin City, Nigeria
          </p>
          <Image
            src={circle}
            alt="Researchers holding hands in a circle around the name of the Biomedical Research Group for Development"
            sizes="250px"
            className="mt-10 h-auto w-[250px]"
          />
        </div>
      </section>
    </PageShell>
  );
}
