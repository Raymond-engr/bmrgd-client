import type { Metadata } from "next";
import { AccountLayout } from "@/components/account/AccountLayout";
import { ForgotPasswordForm } from "@/components/account/ForgotPasswordForm";
import { PageShell } from "@/components/site/PageShell";

export const metadata: Metadata = { title: "Forgotten your password", robots: { index: false } };

export default function ForgotPasswordPage() {
  return (
    <PageShell title="Choose a new password">
      <AccountLayout
        asideTitle="What happens next"
        asideItems={["We email you a link", "The link works once, for one hour", "You choose a new password and sign in"]}
      >
        <ForgotPasswordForm />
      </AccountLayout>
    </PageShell>
  );
}
