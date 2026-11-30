import { ReactNode } from "react";
import { cn } from "../../utils/cn";

export const Container = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => (
  <div className={cn("mx-auto w-full max-w-site px-5 sm:px-8 lg:px-12", className)}>
    {children}
  </div>
);
