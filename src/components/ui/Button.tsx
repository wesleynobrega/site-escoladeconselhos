import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { cn } from "../../utils/cn";
import { ArrowRightIcon, ArrowUpRightIcon } from "../Icons";

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "sun";
  className?: string;
}

const isExternal = (href: string) => /^(https?:|mailto:|tel:)/.test(href);

/** Botão-link: interno usa o Router, externo abre em nova aba com seta diagonal. */
export const Button = ({
  href,
  children,
  variant = "primary",
  className,
}: ButtonProps) => {
  const classes = cn("btn", `btn-${variant}`, className);

  if (isExternal(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
        <ArrowUpRightIcon className="btn-arrow btn-arrow-diag h-4 w-4" />
      </a>
    );
  }

  if (href.startsWith("#")) {
    return (
      <a href={href} className={classes}>
        {children}
        <ArrowRightIcon className="btn-arrow h-4 w-4" />
      </a>
    );
  }

  return (
    <Link to={href} className={classes}>
      {children}
      <ArrowRightIcon className="btn-arrow h-4 w-4" />
    </Link>
  );
};

/** Link de texto com seta, para "ver todas" e afins. */
export const TextLink = ({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) => {
  const classes = cn(
    "btn !p-0 !rounded-none text-[15px] font-medium text-brand",
    className,
  );
  const label = <span className="link-line">{children}</span>;

  return isExternal(href) ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
      {label}
      <ArrowUpRightIcon className="btn-arrow btn-arrow-diag h-4 w-4" />
    </a>
  ) : (
    <Link to={href} className={classes}>
      {label}
      <ArrowRightIcon className="btn-arrow h-4 w-4" />
    </Link>
  );
};
