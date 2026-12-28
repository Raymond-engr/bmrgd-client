import type { Metadata } from "next";
import { ReviewerLayout } from "@/components/reviewers/ReviewerLayout";
import { ReviewGuidelines } from "@/components/reviewers/ReviewGuidelines";

export const metadata: Metadata = { title: "Review guidelines" };

export default function ReviewGuidelinePage() {
  return (
    <ReviewerLayout>
      <ReviewGuidelines />
    </ReviewerLayout>
  );
}
