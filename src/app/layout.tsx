import type { Metadata, Viewport } from "next";
import { Toaster } from "sonner";
import { SITE_URL } from "@/lib/env";
import { archivo, archivoExt, stix, stixExt } from "@/lib/fonts";
import { JOURNAL_NAME, TAGLINE } from "@/lib/journal";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: JOURNAL_NAME, template: `%s | ${JOURNAL_NAME}` },
  description: `${TAGLINE}. Peer reviewed, and open for anyone to read.`,
  applicationName: JOURNAL_NAME,
  openGraph: { siteName: JOURNAL_NAME, type: "website", locale: "en_GB" },
};

export const viewport: Viewport = { themeColor: "#164a58" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${archivo.variable} ${archivoExt.variable} ${stix.variable} ${stixExt.variable}`} data-scroll-behavior="smooth">
      <body>
        {children}
        <Toaster position="top-right" />
      </body>
    </html>
  );
}
