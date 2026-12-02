// About and Contribute sections: on desktop the heading sits in a narrow left
// column and the text in the right one, over a hairline.
export function ReadingSection({
  title,
  id,
  children,
}: {
  title: string;
  /** Anchor for links into the section, e.g. "how-entries-are-checked". */
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 grid gap-x-10 gap-y-4 border-t border-border pt-6 md:grid-cols-[11rem_minmax(0,1fr)]">
      <h2 className="text-[1.375rem] leading-tight text-foreground">{title}</h2>
      <div className="min-w-0 max-w-[65ch]">{children}</div>
    </section>
  );
}

export function ReadingHeader({ title, lede }: { title: string; lede: React.ReactNode }) {
  return (
    <header className="pb-16 pt-14 md:pb-20 md:pt-24">
      <h1 className="text-[clamp(2.5rem,6vw,3.5rem)] leading-[1.02] tracking-[-0.025em] text-foreground">
        {title}
      </h1>
      <p className="mt-5 max-w-[60ch] text-lg text-muted-foreground">{lede}</p>
    </header>
  );
}
