import { LoadingState } from "@/components/public/States";
import { InnerHeader } from "@/components/site/InnerHeader";

export default function Loading() {
  return (
    <div className="min-h-screen font-serif text-[19px] leading-[1.55] text-ink">
      <InnerHeader />
      <main className="wrap">
        <LoadingState label="Loading the page" />
      </main>
    </div>
  );
}
