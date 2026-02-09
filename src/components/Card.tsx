import React from "react";

interface CardProps {
  imageUrl: string;
  title: string;
  children: React.ReactNode;
  imageAlt?: string;
}

export const Card: React.FC<CardProps> = ({
  imageUrl,
  title,
  children,
  imageAlt = "Card Image",
}) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transition-transform duration-300 hover:scale-105 h-full flex flex-col">
      <div className="aspect-video overflow-hidden bg-gray-100">
        <img
          className="w-full h-full object-cover" // object-cover garante que a capa da notícia preencha o espaço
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
      </div>
    </div>
  );
};
