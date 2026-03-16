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
export interface NewsArticle {
  id: string; // ALTERADO: de number para string
  slug: string;
  imageUrl: string;
  title: string;
  date: string;
  excerpt: string;
  content: string;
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
