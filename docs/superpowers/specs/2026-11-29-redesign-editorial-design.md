# Redesign editorial — Escola de Conselhos do Piauí

Aprovado em 29/11/2026. Referência de motion: emilkowalski/skills (emil-design-eng, animate, choreograph).

## Identidade
- Paleta: papel `#F6F3EC`, papel-escuro `#ECE6D8`, tinta `#14201A`, tinta-suave `#4A564F`,
  verde institucional `#0B6B3A` (escuro `#08502B`), rodapé `#0F2A1D`, acento laranja-sol `#E8711C` (uso pontual).
- Tipografia: Fraunces Variable (títulos, tracking negativo) + Inter Variable (texto). Fontes locais via @fontsource.
- Grid de 12 colunas, container 1320px, seções numeradas "01 — Nome" com fio fino.
- Só fotos reais (Aula Magna), servidas em WebP. Ilustração de IA, clip-art e picsum saem.

## Home
Header fixo (fio ao rolar, CTA "Cursos", menu mobile tela cheia) → Hero (título do logo, parágrafo ECEPI,
CTAs, parceiros, faixa larga com foto do auditório) → Fatos (700 vagas, 6 turmas, gratuito e EaD) →
01 A Escola → 02 Cursos → 03 Notícias (destaque + 2) → 04 Agenda (próximos primeiro, encerrados esmaecidos) →
05 Equipe (grade, sem carrossel) → 06 Biblioteca (lista) → Rodapé escuro com contato, WhatsApp e redes
(a seção separada de redes sociais é removida).

## Páginas internas
Cabeçalho padrão (rótulo + título serifado + fio). Notícias em grade com paginação; notícia em layout de leitura
(68ch, prose tipográfica); galeria em colunas com proporção original e lightbox navegável por setas; equipe; 404.

## Movimento
- Hero: entrada única por visita (título 0ms, texto 160ms, CTAs 220ms; rise 12px 700ms ease-out; foto com clip-path 1100ms ease-in-out).
- Seções: revelação única ao rolar (título rise; imagens clip-path). Uma entrada por bloco; sem cascata de cards.
- Header: fundo/fio 200ms. Links: sublinhado scaleX 250ms. Imagens: zoom 1.03 só com mouse. Botões: scale(0.97) 160ms.
- Menu mobile e lightbox: transições interrompíveis (entrada 400/300ms, saída mais curta). Troca de foto por teclado sem animação.
- Sem animação na troca de rota. Curvas: --ease-out (0.23,1,0.32,1), --ease-in-out (0.77,0,0.175,1), --ease-drawer (0.32,0.72,0,1).
- Só transform/opacity/clip-path. prefers-reduced-motion: apenas fade. Hover gated por (hover: hover) and (pointer: fine).
- Sem biblioteca de animação: CSS + hook IntersectionObserver.

## Código
Rotas, hooks Strapi e dados mantidos. Novos: `ui/Container`, `ui/SectionHeader`, `ui/PageHeader`, `ui/Button`, `ui/Reveal`,
`hooks/useInView`. Header/Footer/seções reescritos. Removidos: Card, ContactSection, SocialsSection, AboutUsSection,
ProjectsSection, NEWS_DATA/EVENTS_DATA (código morto).

## Verificação
tsc + build; capturas desktop/mobile contra o Strapi de produção; contraste, foco por teclado, reduced motion.
