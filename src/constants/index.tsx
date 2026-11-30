// src/constants/index.tsx

import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  YoutubeIcon,
} from "../components/Icons";
import {
  LibraryItem,
  LibraryItemType,
  Photo,
  PhotoGallery,
  Project,
  TeamMember,
} from "../types/index";

const IMG = "/assets/images";

export const COURSES_URL = "https://ava.escoladeconselhospi.cloud/";

export const SITE_IMAGES = {
  logoMark: `${IMG}/site/logo-mark.webp`,
  hero: `${IMG}/site/hero-aula-magna.webp`,
  community: `${IMG}/site/escola-cursistas.webp`,
  course: `${IMG}/site/curso-formacao.webp`,
  newsFallback: `${IMG}/site/escola-plateia.webp`,
};

export const NAV_LINKS = [
  { name: "Sobre nós", href: "/sobre-nos" },
  { name: "Notícias", href: "/noticias" },
  { name: "Galeria", href: "/galeria" },
  { name: "Contato", href: "#contato" },
];

export const CONTACT = {
  phoneDisplay: "(86) 99812-6826",
  whatsapp: "https://wa.me/5586998126826",
  email: "escoladeconselhospi@ufpi.edu.br",
  emailUser: "escoladeconselhospi",
  emailDomain: "ufpi.edu.br",
  addressLines: [
    "UFPI — Campus Ministro Petrônio Portela, Ininga",
    "Teresina, PI",
    "CEP 64049-550",
  ],
};

export const SOCIAL_LINKS = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/escoladeconselhospi/",
    icon: InstagramIcon,
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61583296533368",
    icon: FacebookIcon,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/escoladeconselhospi/",
    icon: LinkedInIcon,
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@EscoladeConselhosdoPiau%C3%AD",
    icon: YoutubeIcon,
  },
];

export const PARTNERS = [
  { role: "Realização", name: "Universidade Federal do Piauí" },
  { role: "Apoio", name: "Ministério dos Direitos Humanos e da Cidadania" },
  { role: "Apoio", name: "CONANDA" },
];

export const FACTS = [
  { value: "700", label: "vagas no Edital Nº 01/2026" },
  { value: "6", label: "turmas formadas no primeiro ciclo" },
  { value: "EaD", label: "curso gratuito e a distância" },
];

export const AUDIENCES = [
  "Conselheiros Tutelares",
  "Conselheiros de Direitos da Criança e do Adolescente",
  "Profissionais do Sistema de Garantia de Direitos (SGDCA)",
];

export const PROJECTS_DATA: Project[] = [
  {
    imageUrl: SITE_IMAGES.course,
    title: "Formação Básica para Conselheiras e Conselheiros",
    description:
      "Formação para Conselheiros Municipais dos Direitos de crianças e adolescentes, Conselheiros Tutelares e profissionais que atuam no Sistema de Garantia de Direitos da Criança e do Adolescente (SGDCA). Sua finalidade é o fortalecimento e a instrumentalização dos Conselhos dos Direitos da Criança e do Adolescente e dos Conselhos Tutelares visando o cumprimento do ECA na garantia da proteção integral de meninos e meninas como uma das formas de colaborar com a proteção social e de prevenção e redução de violações de seus direitos, seus agravamentos ou reincidências.",
    externalLink: COURSES_URL,
  },
];

export const TEAM_DATA: TeamMember[] = [
  {
    imageUrl: `${IMG}/team/profaantonia.webp`,
    name: "Profa. Dra. Antonia Dalva França-Carvalho",
    title: "Coordenadora Geral",
    bio: "Pós-Doutora em educação pela Universidade de Coimbra. Doutora em Educação pela UFC.",
  },
  {
    imageUrl: `${IMG}/team/profazilda.webp`,
    name: "Profa. Dra. Zilda Tizziana Santos Araújo",
    title: "Pesquisadora",
    bio: "Docente na UESPI, Doutoranda em Educação (PPGEd/UFPI).",
  },
  {
    imageUrl: `${IMG}/team/antonio.webp`,
    name: "Prof. Antônio José dos Santos Mendes",
    title: "Secretaria Executiva",
    bio: "Bacharel em Direito pela Faculdade Santo Agostinho.",
  },
  {
    imageUrl: `${IMG}/team/agata.webp`,
    name: "Profa. Dra. Ágata Laisa Laremberg Alves Cavalcanti",
    title: "Coordenadora Pedagógica",
    bio: "Doutora em Educação e Professora Adjunta do DMTE/UFPI.",
  },
  {
    imageUrl: `${IMG}/team/mario.webp`,
    name: "Prof. Me. Mário Gomes dos Santos",
    title: "Secretaria Administrativa",
    bio: "",
  },
  {
    imageUrl: `${IMG}/team/vitoria.webp`,
    name: "Ana Vitória Damasceno Amorim",
    title: "Monitora",
    bio: "Mestranda em Educação-UFPI.",
  },
  {
    imageUrl: `${IMG}/team/ingrid.webp`,
    name: "Ingrid Emanuelle de Sousa Lima",
    title: "Acadêmica, Auxiliar Administrativa",
    bio: "",
  },
  {
    imageUrl: `${IMG}/team/wesley.webp`,
    name: "Wesley Geraldo de Oliveira da Nóbrega",
    title: "Analista de Tecnologia da Informação",
    bio: "Mestre em Ciência da Computação.",
  },
];

export const LIBRARY_DATA: LibraryItem[] = [
  {
    type: LibraryItemType.PDF,
    title: "Estatuto da Criança e do Adolescente (ECA)",
    source: "gov.br — Ministério dos Direitos Humanos",
    link: "https://www.gov.br/mdh/pt-br/assuntos/noticias/2021/julho/trinta-e-um-anos-do-estatuto-da-crianca-e-do-adolescente-confira-as-novas-acoes-para-fortalecer-o-eca/ECA2021_Digital.pdf",
  },
  {
    type: LibraryItemType.Video,
    title: "Palestra sobre Direitos Fundamentais",
    source: "YouTube",
    link: "https://www.youtube.com/watch?v=5cEmY-atBDg",
  },
];

export const GALLERIES_DATA: PhotoGallery[] = [
  {
    id: "1",
    slug: "inauguracao-aula-magna",
    title: "Inauguração: Aula Magna da Escola de Conselhos do Piauí",
    description: "Fotos da aula inaugural e solenidade de abertura.",
    coverImageUrl: `${IMG}/galleries/inauguracao/06.webp`,
    date: "2025-12-11",
    location: "Auditório Afonso Sena — CCN/UFPI",
  },
];

const inaugurationPhotos: Photo[] = Array.from({ length: 8 }, (_, index) => {
  const photoNumber = String(index + 1).padStart(2, "0");
  return {
    id: `inauguracao-${photoNumber}`,
    galleryId: "1",
    imageUrl: `${IMG}/galleries/inauguracao/${photoNumber}.webp`,
    caption: `Registro da Aula Magna — Foto ${photoNumber}`,
  };
});

export const PHOTOS_DATA: Photo[] = [...inaugurationPhotos];
