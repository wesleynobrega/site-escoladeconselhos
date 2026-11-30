import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { COURSES_URL, NAV_LINKS, SITE_IMAGES, SOCIAL_LINKS } from "../constants/index";
import { cn } from "../utils/cn";
import { ArrowUpRightIcon } from "./Icons";
import { Container } from "./ui/Container";

const Brand = () => (
  <Link
    to="/"
    className="flex items-center gap-3"
    aria-label="Escola de Conselhos do Piauí — Página inicial">
    <img
      src={SITE_IMAGES.logoMark}
      alt=""
      width={44}
      height={41}
      className="h-10 w-auto shrink-0 md:h-11"
    />
    <span className="font-display text-[17px] leading-[1.1] tracking-[-0.01em] md:text-[18px]">
      Escola de Conselhos
      <span className="block text-ink-soft">do Piauí</span>
    </span>
  </Link>
);

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Fio e fundo aparecem quando a página sai do topo
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Fecha o menu ao navegar
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname, location.hash]);

  // Menu aberto: trava a rolagem, fecha com Esc e controla o foco
  useEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;

    if (!isMenuOpen) {
      menu.setAttribute("inert", "");
      return;
    }

    menu.removeAttribute("inert");
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    menu.querySelector<HTMLElement>("a")?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [isMenuOpen]);

  const isActive = (href: string) =>
    href !== "/" && location.pathname.startsWith(href);

  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-paper">
        Pular para o conteúdo
      </a>

      <header
        className={cn(
          "sticky top-0 z-50 border-b",
          isScrolled || isMenuOpen
            ? "border-ink/10 bg-paper/90 backdrop-blur-md"
            : "border-transparent bg-paper/0",
        )}
        style={{
          transition:
            "background-color 200ms ease, border-color 200ms ease",
        }}>
        <Container className="flex h-[76px] items-center justify-between md:h-[88px]">
          <Brand />

          <nav aria-label="Principal" className="hidden md:block">
            <ul className="flex items-center gap-9">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  {link.href.startsWith("#") ? (
                    <a href={link.href} className="link-line text-[15px] font-medium">
                      {link.name}
                    </a>
                  ) : (
                    <Link
                      to={link.href}
                      aria-current={isActive(link.href) ? "page" : undefined}
                      className="link-line text-[15px] font-medium">
                      {link.name}
                    </Link>
                  )}
                </li>
              ))}
              <li>
                <a
                  href={COURSES_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary !px-5 !py-3 text-[14px]">
                  Cursos
                  <ArrowUpRightIcon className="btn-arrow btn-arrow-diag h-4 w-4" />
                </a>
              </li>
            </ul>
          </nav>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-expanded={isMenuOpen}
            aria-controls="menu-mobile"
            className="btn btn-secondary !px-4 !py-2.5 text-[14px] md:hidden">
            {isMenuOpen ? "Fechar" : "Menu"}
          </button>
        </Container>
      </header>

      {/* Menu mobile: sempre montado para a saída ser interrompível (transição, não keyframe) */}
      <div
        id="menu-mobile"
        ref={menuRef}
        aria-hidden={!isMenuOpen}
        className={cn(
          "fixed inset-0 z-40 bg-paper pt-[76px] md:hidden",
          isMenuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0",
        )}
        style={{
          transition: isMenuOpen
            ? "opacity 300ms var(--ease-out)"
            : "opacity 200ms var(--ease-out)",
        }}>
        <Container className="flex h-full flex-col justify-between pb-10 pt-8">
          <nav aria-label="Menu mobile">
            <ul
              className="flex flex-col"
              style={{
                transform: isMenuOpen ? "translateY(0)" : "translateY(-12px)",
                transition: isMenuOpen
                  ? "transform 400ms var(--ease-drawer)"
                  : "transform 200ms var(--ease-out)",
              }}>
              {[{ name: "Página inicial", href: "/" }, ...NAV_LINKS].map((link) => (
                <li key={link.href} className="border-b border-ink/10">
                  {link.href.startsWith("#") ? (
                    <a
                      href={link.href}
                      onClick={() => setIsMenuOpen(false)}
                      className="block py-4 font-display text-[2rem] leading-tight tracking-[-0.02em]">
                      {link.name}
                    </a>
                  ) : (
                    <Link
                      to={link.href}
                      aria-current={
                        location.pathname === link.href ? "page" : undefined
                      }
                      className="block py-4 font-display text-[2rem] leading-tight tracking-[-0.02em] aria-[current=page]:text-brand">
                      {link.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-6">
            <a
              href={COURSES_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary w-full">
              Acessar cursos
              <ArrowUpRightIcon className="btn-arrow h-4 w-4" />
            </a>
            <ul className="flex gap-5 text-ink-soft">
              {SOCIAL_LINKS.map(({ name, href, icon: Icon }) => (
                <li key={name}>
                  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={name}>
                    <Icon className="h-5 w-5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </div>
    </>
  );
};
