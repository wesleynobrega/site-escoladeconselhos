import { Link } from "react-router-dom";
import { getNewsImageUrl, handleImageError } from "../hooks/useNews";
import { NewsArticle } from "../types";
import { cn } from "../utils/cn";
import { getBestDate } from "../utils/formatDate";

interface NewsCardProps {
  article: NewsArticle;
  /** feature: destaque grande · compact: linha sem imagem grande · default: card de grade */
  layout?: "feature" | "compact" | "default";
  className?: string;
}

export const NewsCard = ({ article, layout = "default", className }: NewsCardProps) => {
  const date = getBestDate(article.date, article.createdAt);
  const alt = article.image?.alternativeText || "";

  if (layout === "compact") {
    return (
      <Link
        to={`/noticias/${article.slug}`}
        className={cn("group grid grid-cols-[1fr_auto] gap-6 border-t border-ink/15 py-7", className)}>
        <div>
          <p className="text-sm tabular-nums text-ink-soft">{date}</p>
          <h3 className="mt-2 font-display text-[1.45rem] font-normal leading-[1.2] tracking-[-0.015em]">
            <span className="link-line">{article.title}</span>
          </h3>
          <p className="mt-3 line-clamp-2 text-ink-soft">{article.excerpt}</p>
        </div>
        <div className="h-20 w-24 shrink-0 overflow-hidden rounded-[4px] bg-paper-deep sm:h-24 sm:w-32">
          <img
            src={getNewsImageUrl(article)}
            alt={alt}
            loading="lazy"
            onError={handleImageError}
            className="zoom-img h-full w-full object-cover"
          />
        </div>
      </Link>
    );
  }

  const isFeature = layout === "feature";

  return (
    <Link to={`/noticias/${article.slug}`} className={cn("group block", className)}>
      <div className="overflow-hidden rounded-[6px] bg-paper-deep">
        <img
          src={getNewsImageUrl(article)}
          alt={alt}
          loading="lazy"
          onError={handleImageError}
          className={cn(
            "zoom-img w-full object-cover",
            isFeature ? "aspect-[16/10]" : "aspect-[3/2]",
          )}
        />
      </div>
      <p className="mt-5 text-sm tabular-nums text-ink-soft">{date}</p>
      <h3
        className={cn(
          "mt-2 font-display font-normal tracking-[-0.02em]",
          isFeature
            ? "text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.1]"
            : "text-[1.45rem] leading-[1.2]",
        )}>
        <span className="link-line">{article.title}</span>
      </h3>
      <p className={cn("mt-3 text-ink-soft", isFeature ? "max-w-[58ch] text-lg" : "line-clamp-3")}>
        {article.excerpt}
      </p>
    </Link>
  );
};

export const NewsCardSkeleton = ({ feature = false }: { feature?: boolean }) => (
  <div className="animate-pulse" aria-hidden="true">
    <div className={cn("rounded-[6px] bg-ink/[0.06]", feature ? "aspect-[16/10]" : "aspect-[3/2]")} />
    <div className="mt-5 h-3 w-24 rounded bg-ink/[0.06]" />
    <div className="mt-3 h-6 w-4/5 rounded bg-ink/[0.06]" />
  </div>
);
