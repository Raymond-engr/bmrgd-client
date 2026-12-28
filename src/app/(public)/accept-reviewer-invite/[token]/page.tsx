import type { Metadata } from "next";
import { InviteForm } from "@/components/invite/InviteForm";
import { PageShell } from "@/components/site/PageShell";

export const metadata: Metadata = { title: "Reviewer invitation", robots: { index: false }, referrer: "no-referrer" };

export default async function AcceptReviewerInvitePage({ params }: PageProps<"/accept-reviewer-invite/[token]">) {
  const { token } = await params;
  return (
    <PageShell title="Reviewer invitation">
      <InviteForm role="reviewer" token={token} />
    </PageShell>
  );
}
