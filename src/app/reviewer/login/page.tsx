import type { Metadata } from "next";
import Link from "next/link";
import { AccountLayout } from "@/components/account/AccountLayout";
import { SignInForm } from "@/components/account/SignInForm";
import { link } from "@/components/public/styles";
import { PageShell } from "@/components/site/PageShell";

export const metadata: Metadata = { title: "Reviewer sign in", robots: { index: false } };

export default function ReviewerLoginPage() {
  return (
    <PageShell title="Reviewer sign in">
      <AccountLayout
        asideTitle="Once you are in"
        asideItems={["Read the papers assigned to you", "Send your report to the editors", "See the reviews you have finished"]}
      >
        <SignInForm
          title="Reviewer sign in"
          intro="Use the details we emailed you when you accepted our invitation to review."
          footer={
            <>
              Here about your own paper?{" "}
              <Link href="/author/login" className={link}>
                Go to author sign in
              </Link>
            </>
          }
        />
      </AccountLayout>
    </PageShell>
  );
}
