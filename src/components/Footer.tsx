import { Link } from "react-router-dom";
import {
  CONTACT,
  COURSES_URL,
  NAV_LINKS,
  SITE_IMAGES,
  SOCIAL_LINKS,
} from "../constants/index";
import { ArrowUpRightIcon, WhatsAppIcon } from "./Icons";
import { Container } from "./ui/Container";
import { Reveal } from "./ui/Reveal";

const FooterHeading = ({ children }: { children: string }) => (
  <h3 className="text-[13px] font-medium uppercase tracking-[0.14em] text-paper/60">
    {children}
  </h3>
);

export const Footer = () => (
  <footer
    id="contato"
    aria-labelledby="contato-titulo"
    className="scroll-mt-24 bg-ink-night text-paper">
    <Container className="pb-10 pt-20 md:pt-28">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <p className="text-[13px] font-medium uppercase tracking-[0.14em] text-paper/60">
            Contato
          </p>
          <Reveal>
            <h2
              id="contato-titulo"
              className="mt-5 max-w-[14ch] font-display text-[clamp(2.75rem,6vw,5.25rem)] font-normal leading-[1] tracking-[-0.03em]">
              Quer saber mais?{" "}
              <em className="text-sun">Fale com a gente.</em>
            </h2>
          </Reveal>
          <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-paper/70">
            Dúvidas sobre cursos, editais ou parcerias? Nossa equipe
            administrativa responde pelo WhatsApp e por e-mail.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href={CONTACT.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-sun">
              <WhatsAppIcon className="h-5 w-5" />
              Conversar no WhatsApp
            </a>
            <a
              href={`mailto:${CONTACT.email}`}
              className="btn border border-paper/25 text-paper hover:border-paper/60">
              Enviar e-mail
            </a>
          </div>
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:col-span-5 lg:pt-10">
          <div className="space-y-4">
            <FooterHeading>Endereço</FooterHeading>
            <address className="not-italic leading-relaxed text-paper/80">
              {CONTACT.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
          </div>

          <div className="space-y-4">
            <FooterHeading>Atendimento</FooterHeading>
            <ul className="space-y-1.5 text-paper/80">
              <li className="tabular-nums">{CONTACT.phoneDisplay}</li>
              <li>
                <a href={`mailto:${CONTACT.email}`} className="link-line">
                  {CONTACT.emailUser}@<wbr />
                  {CONTACT.emailDomain}
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <FooterHeading>Navegação</FooterHeading>
            <ul className="space-y-1.5 text-paper/80">
              {NAV_LINKS.filter((l) => !l.href.startsWith("#")).map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="link-line">
                    {link.name}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={COURSES_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1">
                  <span className="link-line">Cursos (AVA)</span>
                  <ArrowUpRightIcon className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <FooterHeading>Redes sociais</FooterHeading>
            <ul className="space-y-1.5 text-paper/80">
              {SOCIAL_LINKS.map(({ name, href, icon: Icon }) => (
                <li key={name}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5">
                    <Icon className="h-4 w-4 opacity-70" />
                    <span className="link-line">{name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-20 flex flex-col gap-6 border-t border-paper/15 pt-8 text-sm text-paper/60 md:mt-28 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <img src={SITE_IMAGES.logoMark} alt="" width={32} height={30} className="h-8 w-auto" />
          <p>
            © {new Date().getFullYear()} Escola de Conselhos do Piauí · ECEPI/UFPI
          </p>
        </div>
        <p>Formação para a proteção e garantia de direitos.</p>
      </div>
    </Container>
  </footer>
);
