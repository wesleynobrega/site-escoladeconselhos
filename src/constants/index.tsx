// src/constants/index.tsx

import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  YoutubeIcon,
} from "../components/Icons";
import {
  Event,
  LibraryItem,
  LibraryItemType,
  NewsArticle,
  Photo,
  PhotoGallery,
  Project,
  TeamMember,
} from "../types/index";

const getImgPath = (
  folder: "team" | "news" | "banners" | "galleries",
  fileName: string,
) => `/assets/images/${folder}/${fileName}`;

export const NAV_LINKS = [
  { name: "Página Inicial", href: "/" },
  { name: "Sobre nós", href: "/sobre-nos" },
  { name: "Notícias", href: "/noticias" },
  { name: "Galeria", href: "/galeria" },
  { name: "Cursos", href: "https://ava.escoladeconselhospi.cloud/" },
  { name: "Contate-nos", href: "#contact" },
];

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

// ATUALIZADO: Adicionado campo 'href' para cada projeto
export const PROJECTS_DATA: Project[] = [
  {
    imageUrl:
      "https://images.unsplash.com/photo-1664382953481-141e97ad9825?q=80&w=1470&auto=format&fit=crop",
    title: "Formação Básica para Conselheiras e Conselheiros",
    description:
      "Aborda o conteúdo essencial sobre participação social no Brasil, função, tipologias e gestão dos conselhos, atuação dos conselheiros de direitos, de políticas públicas e tutelares e articulação em rede.",
    externalLink: "https://ava.escoladeconselhospi.cloud/course/view.php?id=3", // Link de exemplo
  },
  {
    imageUrl:
      "https://plus.unsplash.com/premium_photo-1682787494977-d013bb5a8773?q=80&w=1470&auto=format&fit=crop",
    title: "Estatuto da Juventude e Protagonismo Juvenil",
    description:
      "Apresentar o Estatuto da Juventude, contextualizando sua promulgação enquanto marco histórico, social e político do desenvolvimento do Protagonismo Juvenil no Brasil.",
    externalLink: "https://ava.escoladeconselhospi.cloud", // Link de exemplo
  },
  {
    imageUrl:
      "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?q=80&w=1472&auto=format&fit=crop",
    title: "Oficinas de tecnologias digitais",
    description:
      "Apresenta ferramentas digitais e os procedimentos necessários para realização de eventos online e aborda noções sobre segurança digital.",
    externalLink: "https://ava.escoladeconselhospi.cloud/", // Link de exemplo
  },
];

// REORGANIZADO: Ordem decrescente de data
export const NEWS_DATA: NewsArticle[] = [
  {
    id: "1",
    slug: "edital01-turmas",
    imageUrl: getImgPath("news", "turmas.png"),
    title: "Edital Nº 01 – ECP/UFPI: Turmas Formadas",
    date: "23 de Março, 2026",
    excerpt:
      "A Universidade Federal do Piauí torna público as turmas formadas no processo seletivo referente ao Edital 01/2026",
    content: ` A Universidade Federal do Piauí (UFPI) por meio da Escola de Conselhos do Piauí apoiada pelo Ministério dos Direitos Humanos e da Cidadania e pelo Conselho Nacional dos Direitos da Criança e do Adolescente (CONANDA), torna público as turmas formadas do Curso de Formação para Conselheiros Tutelares e Conselheiros de Direitos da Criança e Adolescente e profissionais que atuam no SGDCA.
    <br/>
    <a href="/assets/docs/TURMA 1- ECP.pdf" target="_blank" class="download-link" style="color: #007bff; text-decoration: underline; font-weight: bold;">
     Turma 01 (PDF)
    </a>
    <br/>
    <a href="/assets/docs/TURMA 2- ECP.pdf" target="_blank" class="download-link" style="color: #007bff; text-decoration: underline; font-weight: bold;">
     Turma 02 (PDF)
    </a>
    <br/>
    <a href="/assets/docs/TURMA 3- ECP.pdf" target="_blank" class="download-link" style="color: #007bff; text-decoration: underline; font-weight: bold;">
     Turma 03 (PDF)
    </a>
    <br/>
    <a href="/assets/docs/TURMA 4- ECP.pdf" target="_blank" class="download-link" style="color: #007bff; text-decoration: underline; font-weight: bold;">
     Turma 04 (PDF)
    </a>
    <br/>
    <a href="/assets/docs/TURMA 5- ECP.pdf" target="_blank" class="download-link" style="color: #007bff; text-decoration: underline; font-weight: bold;">
     Turma 05 (PDF)
    </a>
    <br/>
    <a href="/assets/docs/TURMA 6- ECP.pdf" target="_blank" class="download-link" style="color: #007bff; text-decoration: underline; font-weight: bold;">
     Turma 06 (PDF)
    </a>
    `,
  },
  {
    id: "2",
    slug: "edital01-reabertura",
    imageUrl: getImgPath("news", "reabertura.png"),
    title: "Edital Nº 01 – ECP/UFPI: Reabertura das Inscrições",
    date: "17 de Março, 2026",
    excerpt:
      "A Universidade Federal do Piauí torna público a reabertura do processo seletivo referente ao Edital 01/2026",
    content: ` A Universidade Federal do Piauí (UFPI) por meio da Escola de Conselhos do Piauí apoiada pelo Ministério dos Direitos Humanos e da Cidadania e pelo Conselho Nacional dos Direitos da Criança e do Adolescente (CONANDA), torna público a REABERTURA do Edital 01/2026 - ECP para seleção de cursistas para o Curso de Formação para Conselheiros Tutelares e Conselheiros de Direitos da Criança e Adolescente e profissionais que atuam no SGDCA.
    <br/><br/>
    <a href="/assets/docs/edital012026-reabertura.pdf" target="_blank" class="download-link" style="color: #007bff; text-decoration: underline; font-weight: bold;">
     Clique aqui para baixar o Documento (PDF)
    </a>
    <a href="https://forms.gle/jpJexXZh5Ju4MnV66" target="_blank" class="download-link" style="color: #007bff; text-decoration: underline; font-weight: bold;">
     Clique aqui para fazer a sua inscrição.
    </a>`,
  },
  {
    id: "3",
    slug: "edital-selecao-formacao-conselheiros-primeira-turma-2026",
    imageUrl: getImgPath("news", "primeira-turma.png"),
    title: "Edital Nº 01 – ECP/UFPI: Relação de Cursistas da 1ª Turma",
    date: "10 de Março, 2026",
    excerpt:
      "A Universidade Federal do Piauí torna público a lista cursistas da 1ª Turma referente ao processo seletivo Edital 01/2026",
    content: ` A Universidade Federal do Piauí (UFPI) por meio da Escola de Conselhos do Piauí apoiada pelo Ministério dos Direitos Humanos e da Cidadania e pelo Conselho Nacional dos Direitos da Criança e do Adolescente (CONANDA), torna público a relação dos cursistas da 1ª Turma do Curso de Formação para Conselheiros Tutelares e Conselheiros de Direitos da Criança e Adolescente e profissionais que atuam no SGDCA.
    <br/><br/>
    <a href="/assets/docs/primeira-turma.pdf" target="_blank" class="download-link" style="color: #007bff; text-decoration: underline; font-weight: bold;">
     Clique aqui para baixar o Documento (PDF)
    </a>`,
  },
  {
    id: "4",
    slug: "edital-selecao-formacao-conselheiros-deferimento-2026",
    imageUrl: getImgPath("news", "edital0126-deferimento.png"),
    title: "Edital Nº 01 – ECP/UFPI: Deferimento das Inscrições",
    date: "10 de Março, 2026",
    excerpt:
      "A Universidade Federal do Piauí torna público o resultado preliminar da homologação das inscrições referente ao processo seletivo Edital 01/2026",
    content: `A Universidade Federal do Piauí (UFPI), por meio da Escola de Conselhos do Piauí e em parceria com órgãos nacionais, divulga o resultado preliminar da homologação das inscrições referentes ao processo seletivo...
    <br/><br/>
    <a href="/assets/docs/edital012026-deferimentos.pdf" target="_blank" class="download-link" style="color: #007bff; text-decoration: underline; font-weight: bold;">
     Clique aqui para baixar o Documento (PDF)
    </a>`,
  },
  {
    id: "5",
    slug: "edital-selecao-formacao-conselheiros-primeira-turma-2026",
    imageUrl: getImgPath("news", "edital0126.png"),
    title: "Edital Nº 01 – ECP/UFPI: Seleção para Curso de Formação",
    date: "13 de Fevereiro, 2026",
    excerpt:
      "Abertas 700 vagas para curso gratuito a distância voltado a Conselheiros e profissionais do SGDCA.",
    content: `A UFPI, por meio da Escola de Conselhos do Piauí, abriu seleção de conselheiros... 
    <br/><br/>
    <a href="/assets/docs/edital012026.pdf" target="_blank" class="download-link" style="color: #007bff; text-decoration: underline; font-weight: bold;">
     Clique aqui para baixar o Edital Nº 01 (PDF)
    </a>`,
  },
  {
    id: "6",
    slug: "escola-de-conselhos-aula-magna",
    imageUrl: getImgPath("news", "Convite Banner.png"),
    title: "Escola de Conselhos do Piauí convida para a aula magna",
    date: "11 de Dezembro, 2025",
    excerpt: "Solenidade de inauguração da Escola de Conselhos do Piauí",
    content: `A Escola de Conselhos do Piauí convida para a aula magna e solenidade de inauguração...`,
  },
];

export const TEAM_DATA: TeamMember[] = [
  {
    imageUrl: getImgPath("team", "profaantonia.png"),
    name: "Profa. Antonia Dalva França-Carvalho",
    title: "Coordenadora Geral",
    bio: "Pós-Doutora em educação pela Universidade de Coimbra. Doutora em Educação pela UFC.",
  },
  {
    imageUrl: getImgPath("team", "profazilda.jpeg"),
    name: "Profa. Zilda Tizziana Santos Araújo",
    title: "Pesquisadora",
    bio: "Docente na UESPI, Doutoranda em Educação (PPGEd/UFPI).",
  },
  {
    imageUrl: getImgPath("team", "antonio.png"),
    name: "Antônio José dos Santos Mendes",
    title: "Secretaria Executiva",
    bio: "Bacharel em Direito pela Faculdade Santo Agostinho.",
  },
  {
    imageUrl: getImgPath("team", "agata.png"),
    name: "Profa. Ágata Laisa Laremberg Alves Cavalcanti",
    title: "Coordenadora Pedagógica",
    bio: "Doutora em Educação e Professora Adjunta do DMTE/UFPI.",
  },
  {
    imageUrl: getImgPath("team", "allison.png"),
    name: "Msc. Francisco Alisson de Sousa Martins",
    title: "Téc. em Tecnologia da informação",
    bio: "Mestre em Educação - UFPI, Professor SEMED/ Timon-MA.",
  },
  {
    imageUrl: getImgPath("team", "vitoria.png"),
    name: "Ana Vitória Damasceno Amorim",
    title: "Monitora",
    bio: "Mestranda em Educação-UFPI.",
  },
  {
    imageUrl: getImgPath("team", "eusimar.png"),
    name: "Esusimar Vieira",
    title: "Auxiliar Técnico",
    bio: "Pedagoga, especialista em Psicologia da Educação.",
  },
  {
    imageUrl: getImgPath("team", "wesley.jpg"),
    name: "Wesley Geraldo de Oliveira da Nóbrega",
    title: "Analista de Tecnologia da Informação",
    bio: "Mestre em Ciência da Computação.",
  },
];

export const EVENTS_DATA: Event[] = [
  {
    title: "Inauguração: Aula Magna da Escola de Conselhos do Piaui",
    date: "12/11/2025",
    time: "18:00 - 20:00",
    location: "Auditório Afonso Sena - CCN/UFPI",
  },
  {
    title:
      "Conferência: VII Conferência Ibero-Americana Dos Direitos da Criança",
    date: "03/24/2026",
    time: "08:00",
    location: "Superior Tribunal de Justiça/DF - Brasil",
  },
];

export const LIBRARY_DATA: LibraryItem[] = [
  {
    type: LibraryItemType.PDF,
    title: "Estatuto da Criança e do Adolescente (ECA)",
    link: "https://www.gov.br/mdh/pt-br/assuntos/noticias/2021/julho/trinta-e-um-anos-do-estatuto-da-crianca-e-do-adolescente-confira-as-novas-acoes-para-fortalecer-o-eca/ECA2021_Digital.pdf",
  },
  {
    type: LibraryItemType.Video,
    title: "Palestra sobre Direitos Fundamentais",
    thumbnailUrl: "https://picsum.photos/seed/video1/400/225",
    link: "https://www.youtube.com/watch?v=5cEmY-atBDg",
  },
];

export const GALLERIES_DATA: PhotoGallery[] = [
  {
    id: "1",
    slug: "inauguracao-aula-magna",
    title: "Inauguração: Aula Magna da Escola de Conselhos do Piaui",
    description: "Fotos da aula inaugural e solenidade de abertura.",
    coverImageUrl: getImgPath("banners", "Banner_Geral.png"),
  },
];

const inaugurationPhotos: Photo[] = Array.from({ length: 8 }, (_, index) => {
  const photoNumber = String(index + 1).padStart(2, "0");
  return {
    id: `inauguracao-${photoNumber}`,
    galleryId: "1",
    imageUrl: `/assets/images/galleries/inauguracao/${photoNumber}.jpeg`,
    caption: `Registro da Aula Magna - Foto ${photoNumber}`,
  };
});

export const PHOTOS_DATA: Photo[] = [...inaugurationPhotos];
