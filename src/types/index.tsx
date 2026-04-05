export enum LibraryItemType {
  PDF = "pdf",
  Video = "video",
}

export interface Project {
  imageUrl: string;
  title: string;
  description: string;
  externalLink: string; // O novo campo para o URL externo
}
export interface StrapiImageFormat {
  url: string;
  width: number;
  height: number;
}

export interface StrapiImage {
  id: number;
  url: string;
  alternativeText?: string;
  formats?: {
    thumbnail?: StrapiImageFormat;
    small?: StrapiImageFormat;
    medium?: StrapiImageFormat;
    large?: StrapiImageFormat;
  };
}

// NewsArticle agora reflete a estrutura do Strapi v5
export interface NewsArticle {
  id: number;
  documentId: string;
  slug: string;
  title: string;
  date: string; // data manual (pode manter para compatibilidade)
  publishedAt: string; // ← ADD: data automática do Strapi
  excerpt: string;
  content: unknown[];
  image?: StrapiImage;
  imageUrl?: string;
}

export interface TeamMember {
  imageUrl: string;
  name: string;
  title: string;
  bio: string;
}

export interface Event {
  title: string;
  date: string;
  time: string;
  location: string;
}

export interface LibraryItem {
  type: LibraryItemType;
  title: string;
  link: string;
  thumbnailUrl?: string;
}

export interface Photo {
  id: string; // ALTERADO: de number para string
  galleryId: string; // ALTERADO: de number para string
  imageUrl: string;
  caption?: string;
}

export interface PhotoGallery {
  id: string; // ALTERADO: de number para string
  slug: string;
  title: string;
  description: string;
  coverImageUrl: string;
}
