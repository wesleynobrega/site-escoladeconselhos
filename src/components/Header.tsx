import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { NAV_LINKS, SOCIAL_LINKS } from "../constants/index";
import { MenuIcon, XIcon } from "./Icons";

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const renderNavLinks = (isMobile = false) => {
    const baseClasses = isMobile
      ? "text-text-secondary hover:text-primary block px-4 py-3 rounded-md text-base font-semibold transition-all duration-200 border-b border-gray-100 last:border-0"
      : "px-3 py-2 rounded-md text-lg font-semibold transition-colors";

    const activeClass = isMobile ? "text-primary bg-primary/5" : "text-primary";
    const inactiveClass = isMobile
      ? "text-text-secondary"
      : "text-text-primary hover:text-primary";

    return NAV_LINKS.map((link) => {
      const isAnchor = link.href.startsWith("#");
      const isActive = location.pathname === link.href;

      // Função para fechar o menu ao clicar em qualquer link (mobile)
      const closeMenu = () => {
        if (isMobile) setIsMenuOpen(false);
      };

      if (isAnchor) {
        return (
          <li key={link.name}>
            <a
              href={link.href}
              className={`${baseClasses} ${inactiveClass}`}
              onClick={closeMenu}>
              {link.name}
            </a>
          </li>
        );
      }

      return (
        <li key={link.name}>
          <Link
            to={link.href}
            className={`${baseClasses} ${isActive ? activeClass : inactiveClass}`}
            onClick={closeMenu}>
            {link.name}
          </Link>
        </li>
      );
    });
  };

  return (
    <header className="bg-surface shadow-md sticky top-0 z-50">
      {/* Faixa Superior com Info e Redes Sociais */}
      <div className="bg-primary text-white py-2">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="text-sm md:text-base font-medium">
            Escola de Conselhos do Piauí
          </div>
          <div className="hidden md:flex items-center space-x-4">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target="_blank" // Segurança: abre em nova aba
                rel="noopener noreferrer" // Segurança: evita ataques de redirecionamento
                className="hover:text-accent transition-colors duration-300"
                title={link.name}>
                <link.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Navegação Principal */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-24 md:h-32">
          <div className="flex-shrink-0">
            <Link to="/" onClick={() => setIsMenuOpen(false)}>
              <img
                className="h-16 md:h-24 w-auto transition-transform hover:scale-105"
                src="/assets/images/banners/logo.png"
                alt="Escola de Conselhos do Piauí"
              />
            </Link>
          </div>

          {/* Menu Desktop */}
          <nav className="hidden md:block">
            <ul className="ml-10 flex items-center space-x-2">
              {renderNavLinks()}
            </ul>
          </nav>

          {/* Botão Hambúrguer Mobile */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-text-secondary hover:text-primary focus:outline-none bg-gray-100/50"
              aria-expanded={isMenuOpen}>
              <span className="sr-only">
                {isMenuOpen ? "Fechar menu" : "Abrir menu"}
              </span>
              {isMenuOpen ? (
                <XIcon className="h-7 w-7" />
              ) : (
                <MenuIcon className="h-7 w-7" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Menu Mobile Dropdown */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-xl absolute w-full left-0 animate-in slide-in-from-top duration-300">
          <ul className="px-4 pt-2 pb-6 space-y-1 sm:px-3">
            {renderNavLinks(true)}
            <div className="flex items-center justify-center space-x-6 pt-6 px-3 border-t border-gray-100 mt-4">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-secondary hover:text-primary transition-colors duration-300">
                  <link.icon className="w-7 h-7" />
                </a>
              ))}
            </div>
          </ul>
        </div>
      )}
    </header>
  );
};
