import { CSSProperties, ReactNode, useRef } from "react";
import { useInView } from "../../hooks/useInView";
import { cn } from "../../utils/cn";

interface RevealProps {
  children: ReactNode;
  /** rise: sobe 12px com fade · clip: revela de cima para baixo (imagens) */
  variant?: "rise" | "clip";
  delay?: number;
  className?: string;
}

/** Revela o conteúdo uma única vez quando entra na tela. */
export const Reveal = ({
  children,
  variant = "rise",
  delay = 0,
  className,
}: RevealProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);

  return (
    <div
      ref={ref}
      data-revealed={inView}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
      className={cn(variant === "rise" ? "reveal" : "reveal-clip", className)}>
      {children}
    </div>
  );
};
