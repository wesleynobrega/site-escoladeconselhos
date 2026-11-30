import { useEffect } from "react";
import { TeamGrid } from "../components/TeamGrid";
import { Container } from "../components/ui/Container";
import { PageHeader } from "../components/ui/PageHeader";

export const AboutUsPage = () => {
  useEffect(() => {
    document.title = "Nossa Equipe | Escola de Conselhos do Piauí";
  }, []);

  return (
    <>
      <PageHeader
        label="Sobre nós"
        title="Nossa equipe."
        intro="Conheça os profissionais dedicados que fazem a Escola de Conselhos do Piauí ser uma referência em formação."
      />
      <Container className="pb-24 md:pb-32">
        <TeamGrid showBio />
      </Container>
    </>
  );
};
