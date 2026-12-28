import type { Metadata } from "next";
import { AuthProvider } from "@/contexts/AuthContext";
import { JOURNAL_NAME } from "@/lib/journal";

export const metadata: Metadata = {
  title: { default: `Reviewer portal | ${JOURNAL_NAME}`, template: `%s | ${JOURNAL_NAME}` },
  robots: { index: false, follow: false },
};

export default function ReviewerLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <AuthProvider userType="reviewer">{children}</AuthProvider>;
}
