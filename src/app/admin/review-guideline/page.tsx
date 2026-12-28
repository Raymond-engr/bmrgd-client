import type { Metadata } from "next";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { ReviewGuidelines } from "@/components/reviewers/ReviewGuidelines";

export const metadata: Metadata = { title: "Review guidelines" };

export default function ReviewGuidelinePage() {
  return (
    <AdminLayout>
      <ReviewGuidelines />
    </AdminLayout>
  );
}
