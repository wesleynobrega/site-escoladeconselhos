import { TeamGrid } from "./TeamGrid";
import { TextLink } from "./ui/Button";
import { Container } from "./ui/Container";
import { Reveal } from "./ui/Reveal";
import { SectionHeader } from "./ui/SectionHeader";

export const TeamSection = () => (
  <section aria-labelledby="equipe-titulo" className="py-20 md:py-28">
    <Container>
      <SectionHeader
        id="equipe-titulo"
        index="05"
        label="Equipe"
        title="Quem faz a Escola acontecer."
        intro="Pesquisadoras, docentes e técnicos que trabalham para promover os direitos de crianças e adolescentes e construir uma rede mais justa e inclusiva."
        action={<TextLink href="/sobre-nos">Conheça a equipe</TextLink>}
      />
      <Reveal className="mt-14 md:mt-20">
        <TeamGrid />
      </Reveal>
    </Container>
  </section>
);
