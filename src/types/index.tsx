export enum LibraryItemType {
  PDF = "pdf",
  Video = "video",
}

export interface Project {
  imageUrl: string;
  title: string;
  description: string;
  externalLink: string;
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

// NewsArticle unificado — compatível com Strapi v5 E com constants legado
export interface NewsArticle {
  id: string | number; // string (legado constants) | number (Strapi)
  documentId?: string;
  slug: string;
  title: string;
  date: string;
  publishedAt?: string; // data automática do Strapi
  excerpt: string;
  content: unknown[] | string; // unknown[] (Strapi Blocks) | string (legado)
  image?: StrapiImage;
  imageUrl?: string; // compatibilidade com constants legado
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
  id: string;
  galleryId: string;
  imageUrl: string;
  caption?: string;
}

export interface PhotoGallery {
  id: string;
  slug: string;
  title: string;
  description: string;
  coverImageUrl: string;
}
