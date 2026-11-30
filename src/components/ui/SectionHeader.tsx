import { ReactNode } from "react";
import { Reveal } from "./Reveal";

interface SectionHeaderProps {
  index: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  action?: ReactNode;
  id?: string;
}

/** Cabeçalho editorial das seções da home: "01 — Rótulo", fio fino e título serifado. */
export const SectionHeader = ({
  index,
  label,
  title,
  intro,
  action,
  id,
}: SectionHeaderProps) => (
  <header className="grid gap-y-6 border-t border-ink/15 pt-6 md:grid-cols-12 md:gap-x-8">
    <p className="eyebrow md:col-span-3">
      <span className="tabular-nums text-brand">{index}</span>
      <span aria-hidden="true"> — </span>
      {label}
    </p>
    <div className="md:col-span-9">
      <Reveal>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2
            id={id}
            className="max-w-[18ch] font-display text-[clamp(2rem,4.2vw,3.5rem)] font-normal leading-[1.05] tracking-[-0.025em]">
            {title}
          </h2>
          {action && <div className="shrink-0">{action}</div>}
        </div>
        {intro && (
          <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-ink-soft">
            {intro}
          </p>
        )}
      </Reveal>
    </div>
  </header>
);
