import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Container } from "../components/ui/Container";
import { PageHeader } from "../components/ui/PageHeader";
import { GALLERIES_DATA, PHOTOS_DATA } from "../constants/index";
import { formatDate } from "../utils/formatDate";

export const GalleryListPage = () => {
  useEffect(() => {
    document.title = "Galeria de Fotos | Escola de Conselhos do Piauí";
  }, []);

  return (
    <>
      <PageHeader
        label="Galeria"
        title="Registros da Escola."
        intro="Navegue pelos álbuns e veja os registros de nossos eventos e atividades."
      />

      <Container className="pb-24 md:pb-32">
        <ul className="grid gap-x-8 gap-y-14 md:grid-cols-2">
          {GALLERIES_DATA.map((gallery) => {
            const count = PHOTOS_DATA.filter((p) => p.galleryId === gallery.id).length;
            return (
              <li key={gallery.id}>
                <Link to={`/galeria/${gallery.slug}`} className="group block">
                  <div className="overflow-hidden rounded-[6px] bg-paper-deep">
                    <img
                      src={gallery.coverImageUrl}
                      alt=""
                      loading="lazy"
                      className="zoom-img aspect-[3/2] w-full object-cover"
                    />
                  </div>
                  <p className="mt-5 text-sm tabular-nums text-ink-soft">
                    {gallery.date && formatDate(gallery.date)}
                    {gallery.date && " · "}
                    {count} {count === 1 ? "foto" : "fotos"}
                  </p>
                  <h2 className="mt-2 font-display text-[clamp(1.5rem,2.6vw,2.1rem)] font-normal leading-[1.15] tracking-[-0.02em]">
                    <span className="link-line">{gallery.title}</span>
                  </h2>
                  <p className="mt-3 text-ink-soft">{gallery.description}</p>
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>
    </>
  );
};
