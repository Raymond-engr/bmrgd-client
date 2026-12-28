import type { Metadata } from "next";
import { AuthProvider } from "@/contexts/AuthContext";
import { JOURNAL_NAME } from "@/lib/journal";

export const metadata: Metadata = {
  title: { default: `Admin portal | ${JOURNAL_NAME}`, template: `%s | ${JOURNAL_NAME}` },
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <AuthProvider userType="admin">{children}</AuthProvider>;
}
