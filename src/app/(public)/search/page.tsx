import type { Metadata } from "next";
import { PageHeading } from "@/components/public/PageHeading";
import { SearchPanel } from "@/components/search/SearchPanel";
import { PageShell } from "@/components/site/PageShell";
import { getIssues, getSearchIndex } from "@/lib/publicData";

export const metadata: Metadata = {
  title: "Search",
  description: "Search every paper in the journal by title, author or keyword.",
  alternates: { canonical: "/search" },
};

export default async function SearchPage({ searchParams }: PageProps<"/search">) {
  const { q } = await searchParams;
  const issues = await getIssues();

  return (
    <PageShell title="Search">
      <div className="wrap pt-14 pb-[88px]">
        <PageHeading title="Search" className="mb-[26px]" />
        <SearchPanel index={getSearchIndex()} issues={issues} initialQuery={typeof q === "string" ? q : ""} />
      </div>
    </PageShell>
  );
}
