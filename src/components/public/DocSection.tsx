/** A titled section of a long document page. Also feeds the running head. */
export function DocSection({
  id,
  title,
  run = title,
  badge,
  children,
}: {
  id: string;
  title: string;
  run?: string;
  badge?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section id={id} data-run={run} className="pb-10 tab:pb-[52px]">
      <h2 className="mb-3.5 font-sans text-[28px] font-extrabold leading-[1.12] tracking-[-0.015em] text-balance">
        {title}
        {badge}
      </h2>
      <div className="[&>p]:max-w-[66ch] [&>p+p]:mt-3.5">{children}</div>
    </section>
  );
}
