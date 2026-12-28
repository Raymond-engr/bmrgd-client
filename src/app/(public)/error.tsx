"use client";

import { ErrorState } from "@/components/public/States";
import { InnerHeader } from "@/components/site/InnerHeader";
import { SiteFrame } from "@/components/site/SiteFrame";

export default function PublicError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <SiteFrame header={<InnerHeader />}>
      <div className="wrap py-14">
        <h1 className="mb-7 font-sans text-[clamp(38px,5vw,62px)] font-[850] leading-[1.02] tracking-[-0.03em]">
          This page did not load
        </h1>
        <ErrorState message="Check your connection and try again. If it keeps happening, the journal’s server may be down." onRetry={reset} />
      </div>
    </SiteFrame>
  );
}
