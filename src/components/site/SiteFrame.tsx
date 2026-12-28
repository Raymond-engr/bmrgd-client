import { SiteFooter } from "./SiteFooter";

/** Reading type, the skip link, the main landmark and the footer. */
export function SiteFrame({
  header,
  bar,
  children,
}: {
  header: React.ReactNode;
  bar?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-white font-serif text-[19px] leading-[1.55] text-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-4 focus:z-50 focus:bg-white focus:p-3 focus:text-teal"
      >
        Skip to the content
      </a>
      {header}
      {bar}
      <main id="main" tabIndex={-1} className="grow focus:outline-none">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
