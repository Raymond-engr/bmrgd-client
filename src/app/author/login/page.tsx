import type { Metadata } from "next";
import Link from "next/link";
import { AccountLayout } from "@/components/account/AccountLayout";
import { SignInForm } from "@/components/account/SignInForm";
import { link } from "@/components/public/styles";
import { PageShell } from "@/components/site/PageShell";

export const metadata: Metadata = { title: "Author sign in", robots: { index: false } };

export default function AuthorLoginPage() {
  return (
    <PageShell title="Author sign in">
      <AccountLayout
        asideTitle="Once you are in"
        asideItems={["Follow your paper through review", "Read what the reviewers said", "Send a corrected version"]}
      >
        <SignInForm
          title="Author sign in"
          intro="We make your account for you after you send your first paper. Your sign-in details arrive by email."
          footer={
            <>
              Reviewing for us?{" "}
              <Link href="/reviewer/login" className={link}>
                Go to reviewer sign in
              </Link>
              <br />
              Nothing sent yet?{" "}
              <Link href="/submit" className={link}>
                Submit a manuscript
              </Link>
            </>
          }
        />
      </AccountLayout>
    </PageShell>
  );
}
