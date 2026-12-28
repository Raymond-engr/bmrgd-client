import type { Metadata } from "next";
import { PageShell } from "@/components/site/PageShell";
import { SubmitForm } from "@/components/submit/SubmitForm";

export const metadata: Metadata = {
  title: "Submit a manuscript",
  description: "Send your paper and the signed Copyright Transfer Form to the editors. No account is needed.",
  alternates: { canonical: "/submit" },
};

export default function SubmitPage() {
  return (
    <PageShell title="Submit a manuscript">
      <SubmitForm />
    </PageShell>
  );
}
