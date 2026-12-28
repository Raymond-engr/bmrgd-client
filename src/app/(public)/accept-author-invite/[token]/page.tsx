import type { Metadata } from "next";
import { InviteForm } from "@/components/invite/InviteForm";
import { PageShell } from "@/components/site/PageShell";

export const metadata: Metadata = { title: "Author invitation", robots: { index: false }, referrer: "no-referrer" };

export default async function AcceptAuthorInvitePage({ params }: PageProps<"/accept-author-invite/[token]">) {
  const { token } = await params;
  return (
    <PageShell title="Author invitation">
      <InviteForm role="author" token={token} />
    </PageShell>
  );
}
