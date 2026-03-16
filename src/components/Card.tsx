import React from "react";

interface CardProps {
  imageUrl: string;
  title: string;
  children: React.ReactNode;
  imageAlt?: string;
  href?: string; // Novo campo opcional
}

export const Card: React.FC<CardProps> = ({
  imageUrl,
  title,
  children,
  imageAlt = "Card Image",
  href,
}) => {
  // Definimos a tag base: se houver link, vira um 'a', senão continua 'div'
  const CardTag = href ? "a" : "div";

  return (
    <CardTag
      href={href}
      target={href ? "_blank" : undefined}
      rel={href ? "noopener noreferrer" : undefined}
      className={`bg-white rounded-lg shadow-lg overflow-hidden transition-all duration-300 hover:scale-105 h-full flex flex-col ${
        href ? "cursor-pointer hover:shadow-2xl" : ""
      }`}>
      <div className="aspect-video overflow-hidden bg-gray-100">
        <img
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
          src={imageUrl}
          alt={imageAlt}
          loading="lazy"
        />
      </div>
      <div className="p-6 flex-grow flex flex-col">
        <h3 className="text-xl font-bold text-text-primary mb-2 line-clamp-2">
          {title}
        </h3>
        <div className="text-text-secondary flex-grow">{children}</div>

        {/* Indicador visual apenas se for um link */}
        {href && (
          <div className="mt-4 text-primary font-semibold text-sm flex items-center border-t pt-4">
            Saiba mais
            <svg
              className="w-4 h-4 ml-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </div>
        )}
      </div>
    </CardTag>
  );
};
