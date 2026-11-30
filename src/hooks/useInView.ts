import { RefObject, useEffect, useState } from "react";

/**
 * Retorna true quando o elemento entra na viewport — uma única vez.
 * Usado para revelações ao rolar; nunca reverte (sem animação repetida).
 */
export function useInView<T extends Element>(
  ref: RefObject<T>,
  rootMargin = "0px 0px -12% 0px",
): boolean {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || inView) return;

    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [ref, rootMargin, inView]);

  return inView;
}
