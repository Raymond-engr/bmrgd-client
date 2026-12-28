import type { Metadata } from "next";
import Link from "next/link";
import { AccountLayout } from "@/components/account/AccountLayout";
import { SignInForm } from "@/components/account/SignInForm";
import { link } from "@/components/public/styles";
import { PageShell } from "@/components/site/PageShell";

export const metadata: Metadata = { title: "Admin sign in", robots: { index: false } };

export default function AdminLoginPage() {
  return (
    <PageShell title="Admin sign in">
      <AccountLayout
        asideTitle="Once you are in"
        asideItems={["Handle each manuscript from first check to decision", "Assign reviewers and read their reports", "Publish issues and write to authors"]}
      >
        <SignInForm
          title="Admin sign in"
          intro="For the editors and staff of the journal."
          canReset={false}
          footer={
            <>
              Not one of the editors?{" "}
              <Link href="/" className={link}>
                Back to the journal
              </Link>
            </>
          }
        />
      </AccountLayout>
    </PageShell>
  );
}
