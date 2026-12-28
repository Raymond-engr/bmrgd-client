import type { Metadata } from "next";
import { ResetPassword } from "@/components/account/ResetPassword";
import { PageShell } from "@/components/site/PageShell";

export const metadata: Metadata = {
  title: "Choose a new password",
  robots: { index: false },
  referrer: "no-referrer",
};

export default async function ResetPasswordPage({ params }: PageProps<"/reset-password/[token]">) {
  const { token } = await params;
  return (
    <PageShell title="Choose a new password">
      <ResetPassword token={token} />
    </PageShell>
  );
}
