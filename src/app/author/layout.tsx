import type { Metadata } from "next";
import { AuthProvider } from "@/contexts/AuthContext";
import { JOURNAL_NAME } from "@/lib/journal";

export const metadata: Metadata = {
  title: { default: `Author portal | ${JOURNAL_NAME}`, template: `%s | ${JOURNAL_NAME}` },
  robots: { index: false, follow: false },
};

export default function AuthorLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <AuthProvider userType="author">{children}</AuthProvider>;
}
