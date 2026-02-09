import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ChevronLeftIcon } from "../components/Icons";
import { GALLERIES_DATA, PHOTOS_DATA } from "../constants/index";
import { Photo } from "../types/index"; // Importando o tipo para o TypeScript

/**
 * Componente de Cartão de Foto
 * Adicionamos 'onClick' para disparar a abertura do Lightbox
 */
const PhotoCard = ({
  photo,
  onClick,
}: {
  photo: Photo;
  onClick: () => void;
}) => {

  const { slug } = useParams<{ slug: string }>();

  const gallery = useMemo(
    () => GALLERIES_DATA.find((g) => g.slug === slug),
    [slug],
  );

  // Adiciona este useEffect aqui:
  useEffect(() => {
    if (gallery) {
      document.title = `${gallery.title} | Galeria`;
    }
  }, [gallery]);

  return (
    <div
      className="group relative overflow-hidden rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer aspect-square bg-gray-200"
      onClick={onClick}>
      <img
        src={photo.imageUrl}
        alt={photo.caption || "Imagem da galeria"}
        loading="lazy"
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      {/* Overlay de legenda apenas no hover */}
      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
        <p className="text-white text-xs font-medium line-clamp-2">
          {photo.caption}
        </p>
      </div>
    </div>
  );
};

export const GalleryDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();

  // Estado para armazenar a foto que deve ser exibida no Lightbox
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

  const gallery = useMemo(
    () => GALLERIES_DATA.find((g) => g.slug === slug),
    [slug],
  );

  const photos = useMemo(() => {
    if (!gallery) return [];
    return PHOTOS_DATA.filter((p) => p.galleryId === gallery.id);
  }, [gallery]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  // Função para fechar o Lightbox ao pressionar a tecla 'Esc'
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedPhoto(null);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  if (!gallery) {
    return (
      <section className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
        <h1 className="text-3xl font-bold text-gray-800">
          Galeria não encontrada
        </h1>
        <Link
          to="/galeria"
          className="mt-6 px-6 py-2 bg-primary text-white rounded-full hover:bg-primary-dark transition-colors">
          Voltar para todas as galerias
        </Link>
      </section>
    );
  }

  return (
    <main className="py-12 md:py-20 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-8">
          <Link
            to="/galeria"
            className="inline-flex items-center gap-2 text-primary hover:text-primary-dark transition-colors font-semibold group">
            <ChevronLeftIcon className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
            Voltar para Galerias
          </Link>
        </nav>

        <header className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
            {gallery.title}
          </h1>
          {gallery.description && (
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              {gallery.description}
            </p>
          )}
          <div className="mt-6 w-24 h-1 bg-primary mx-auto rounded-full" />
        </header>

        {photos.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
            {photos.map((photo) => (
              <PhotoCard
                key={photo.id}
                photo={photo}
                onClick={() => setSelectedPhoto(photo)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-xl shadow-sm">
            <p className="text-gray-500">
              Esta galeria ainda não possui fotos.
            </p>
          </div>
        )}

        {/* --- ESTRUTURA DO LIGHTBOX (MODAL) --- */}
        {selectedPhoto && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 md:p-10 animate-in fade-in duration-200"
            onClick={() => setSelectedPhoto(null)}>
            {/* Botão de Fechar */}
            <button
              className="absolute top-5 right-5 text-white/70 hover:text-white text-5xl font-light z-[110]"
              onClick={() => setSelectedPhoto(null)}>
              &times;
            </button>

            <div
              className="relative max-w-full max-h-full flex flex-col items-center"
              onClick={(e) => e.stopPropagation()} // Impede que o clique na imagem feche o modal
            >
              <img
                src={selectedPhoto.imageUrl}
                alt={selectedPhoto.caption || "Imagem em destaque"}
                className="max-h-[85vh] md:max-h-[90vh] w-auto object-contain rounded shadow-2xl transition-all duration-300"
              />
              {selectedPhoto.caption && (
                <div className="mt-4 bg-black/60 backdrop-blur-md px-6 py-2 rounded-full">
                  <p className="text-white text-center text-sm md:text-base">
                    {selectedPhoto.caption}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </main>
  );
};
