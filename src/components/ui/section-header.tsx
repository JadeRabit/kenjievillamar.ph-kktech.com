import type { ReactNode } from "react";

type SectionHeaderProps = {
  index: string;
  label: string;
  title: ReactNode;
  description?: ReactNode;
};

export function SectionHeader({
  index,
  label,
  title,
  description,
}: SectionHeaderProps) {
  return (
    <div className="mb-14 grid gap-8 md:mb-20 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-7">
        <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
          <span className="text-accent">{index}</span>
          <span aria-hidden="true" className="h-px w-8 bg-border" />
          <span>{label}</span>
        </div>
        <h2 className="mt-6 font-display text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-balance text-foreground md:text-5xl lg:text-6xl">
          {title}
        </h2>
      </div>
      {description ? (
        <p className="max-w-md text-base leading-relaxed text-muted-foreground lg:col-span-4 lg:col-start-9">
          {description}
        </p>
      ) : null}
    </div>
  );
}
