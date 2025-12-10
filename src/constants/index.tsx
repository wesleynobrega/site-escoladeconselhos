// Fix: Use relative paths instead of aliases to resolve module errors.
import { FacebookIcon, InstagramIcon, LinkedInIcon, YoutubeIcon } from '../components/Icons';
import { Event, LibraryItem, LibraryItemType, NewsArticle, Photo, PhotoGallery, Project, TeamMember } from '../types/index';

export const NAV_LINKS = [
  { name: 'Página Inicial', href: '/' },
  { name: 'Sobre nós', href: '/sobre-nos' },
  { name: 'Notícias', href: '/noticias' },
  { name: 'Galeria', href: '/galeria' },
  { name: 'Contate-nos', href: '#contact' },
];

export const SOCIAL_LINKS = [
    { name: 'Instagram', href: 'https://www.instagram.com/escoladeconselhospi/', icon: InstagramIcon },
    { name: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61583296533368', icon: FacebookIcon },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/in/escoladeconselhospi/', icon: LinkedInIcon },
    { name: 'YouTube', href: 'https://www.youtube.com/@EscoladeConselhosdoPiau%C3%AD', icon: YoutubeIcon },
];

export const PROJECTS_DATA: Project[] = [
  {
    imageUrl: 'https://images.unsplash.com/photo-1664382953481-141e97ad9825?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    title: 'Formação Básica para Conselheiras e Conselheiros',
    description: 'Aborda o conteúdo essencial sobre participação social no Brasil, função, tipologias e gestão dos conselhos, atuação dos conselheiros de direitos, de políticas públicas e tutelares e articulação em rede.',
  },
  {
    imageUrl: 'https://plus.unsplash.com/premium_photo-1682787494977-d013bb5a8773?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    title: 'Estatuto da Juventude e Protagonismo Juvenil',
    description: 'apresentar o Estatuto da Juventude, contextualizando sua promulgação enquanto marco histórico, social e político do desenvolvimento do Protagonismo Juvenil no Brasil, identificando os diversos contextos que tornam este protagonismo possível, bem como os desafios e perspectivas para a garantia dos direitos da juventude no atual contexto.',
  },
  {
    imageUrl: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?q=80&w=1472&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    title: 'Oficinas de tecnologias digitais',
    description: 'Apresenta ferramentas digitais e os procedimentos necessários para realização de eventos online e aborda noções sobre segurança digital.',
  },
];

export const NEWS_DATA: NewsArticle[] = [
  {
    id: 1,
    slug: 'escola-de-conselhos-aula-magna',
    imageUrl: '/Convite Banner.png',
    title: 'Escola de Conselhos do Piauí convida para a aula magna',
    date: '11 de Dezembro, 2025',
    excerpt: 'Solenidade de inauguração da Escola de Conselhos do Piauí',
    content: `A Escola de Conselhos do Piauí convida para a aula magna e solenidade de inauguração, que acontecerá no dia 11 de dezembro de 2025.
    “Nenhuma criança ou adolescente será objeto de qualquer forma de negligência, discriminação, exploração, violência, crueldade e opressão.
    "Qualquer atentado aos seus direitos fundamentais será punido na forma da lei."
    Pois, todas as crianças "gozam de todos os direitos fundamentais e lhe são asseguradas, todas as oportunidades e facilidades para que possam se desenvolver física, mental, moral, espiritual e social, em condições de liberdade e dignidade."`
  },  
];

export const TEAM_DATA: TeamMember[] = [
  { imageUrl: '/profaantonia.png', name: 'Profa. Antonia Dalva França-Carvalho', title: 'Coordenadora Geral', bio: 'Pós-Doutora em educação pela Universidade de Coimbra. Doutora em Educação pela Universidade Federal do Ceará-UFC/FACED. Mestra em Educação. Especialista em Educação Infantil; em Psicanálise e em Neuropsicopedagogia Institucional Clinica e Hospitalar e Pedagoga.' },
  { imageUrl: '/profazilda.jpeg', name: 'Profa. Zilda Tizziana Santos Araújo', title: 'Pesquisadora', bio: 'Docente na Universidade Estadual do Piauí, Doutoranda em Educação (PPGEd/UFPI), Mestra em Educação (PPGEd/UFPI), Especialista em Psicopedagogia e Docência no Ensino Superior, Licenciada em Pedagogia, membro do NIPEEPP/UFPI.' },  
  { imageUrl: '/antonio.png', name: 'Antônio José dos Santos Mendes', title: 'Secretária Executiva', bio: 'Bacharel em Direito pela Faculdade Santo Agostinho, com ampla atuação em conselhos estaduais do Piauí, incluindo Assistência Social e Combate à Pobreza. Ex-presidente por três mandatos e atual presidente do Conselho Estadual de Defesa dos Direitos da Criança e do Adolescente, além de conferencista e palestrante convidado sobre orçamento público em instituições como UFPI e Ministério Público.' },
  { imageUrl: '/agata.png', name: 'Profa. Ágata Laisa Laremberg Alves Cavalcanti', title: 'Coordenadora Pedagógica', bio: 'Doutora em Educação e Mestra em Educação (PPGEd/UFPI). Especialista em Gestão Ambiental (UESPI) e graduada em Licenciatura em Ciências Biológicas (UFPI) e Pedagogia (Uninassau). Professora Adjunta do Departamento de Métodos e Técnicas de Ensino (DMTE), do Centro de Ciências da Educação, na Universidade Federal do Piauí. Coordenadora de Gestão de Processos Educacionais do PIBID.' },
  { imageUrl: '/allison.png', name: 'Msc. Francisco Alisson de Sousa Martins', title: 'Téc. em Tecnologia da informação', bio: 'Licenciado em Biologia - UFPI, Mestre em Educação - UFPI, Professor SEMED/ Timon-MA.' },
  { imageUrl: '/vitoria.png', name: 'Ana Vitória Damasceno Amorim', title: 'Monitora', bio: 'Mestranda em Eduacação-UFPI. Membro do Núcleo Interdisciplinar de Pesquisa em Educação e Epistemologia da Prática Profissional-NIPEEPP.' },
  { imageUrl: '/eusimar.png', name: 'Esusimar Vieira', title: 'Auxiliar Técnico', bio: 'Pedagoga, especialista em Psicologia da Educação e mestranda em Educação pela UFPI. Servidora da Rede Estadual do Piauí, atua como assessora pedagógica na SEDUC-PI, com experiência em currículo, planejamento e gestão escolar..' },
  { imageUrl: '/wesley.jpg', name: 'Msc. Wesley Geraldo de Oliveira da Nóbrega', title: 'Analista de Tecnologia da Informação', bio: 'Mestre em Ciência da Computação, Especialista em Novas Tecnologias Educacionais, Graduado em Ciência da Computação.' },
];

const today = new Date();
const tomorrow = new Date(today);
tomorrow.setDate(tomorrow.getDate() + 1);
const nextWeek = new Date(today);
nextWeek.setDate(nextWeek.getDate() + 7);
const lastWeek = new Date(today);
lastWeek.setDate(lastWeek.getDate() - 7);

export const EVENTS_DATA: Event[] = [
  {
    title: 'Inauguração: Aula Magna da Escola de Conselhos do Piaui',
    date: '12/11/2025',
    time: '18:00 - 20:00',
    location: 'Auditório Afonso Sena - CCN/UFPI',
  },  
  {
    title: 'Conferência: VII Conferência Ibero-Americana Dos Direitos da Criança',
    date: '03/24/2026',
    time: '08:00',
    location: 'Superior Tribunal de Justiça/DF - Brasil',
  },  
];

export const LIBRARY_DATA: LibraryItem[] = [
    {
        type: LibraryItemType.PDF,
        title: 'Estatuto da Criança e do Adolescente (ECA)',
        link: 'https://www.gov.br/mdh/pt-br/assuntos/noticias/2021/julho/trinta-e-um-anos-do-estatuto-da-crianca-e-do-adolescente-confira-as-novas-acoes-para-fortalecer-o-eca/ECA2021_Digital.pdf',
    },
    {
        type: LibraryItemType.PDF,
        title: 'Guia de Atuação do Conselho Tutelar',
        link: 'https://www.cnmp.mp.br/portal/images/Publicacoes/documentos/2023/guia-atuacao-conselho-tutelar.pdf',
    },
    {
        type: LibraryItemType.Video,
        title: 'Palestra sobre Direitos Fundamentais',
        thumbnailUrl: 'https://picsum.photos/seed/video1/400/225',
        link: 'https://www.youtube.com/watch?v=5cEmY-atBDg',
    },
    {
        type: LibraryItemType.Video,
        title: 'Entendendo o Sistema de Garantia de Direitos',
        thumbnailUrl: 'https://picsum.photos/seed/video2/400/225',
        link: 'https://www.youtube.com/watch?v=SWDEYq_IkW4',
    },
];

export const GALLERIES_DATA: PhotoGallery[] = [
  { id: 1, slug: 'inauguracao-aula-magna', title: 'Inauguração: Aula Magna da Escola de Conselhos do Piaui', description: 'Fotos em breve.', coverImageUrl: 'https://images.unsplash.com/photo-1611658180626-aefb9ba899b8?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },  
];

export const PHOTOS_DATA: Photo[] = [
  // Gallery 1
  
];