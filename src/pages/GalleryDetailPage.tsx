import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowRightIcon, ChevronLeftIcon, ChevronRightIcon } from "../components/Icons";
import { Button } from "../components/ui/Button";
import { Container } from "../components/ui/Container";
import { PageHeader } from "../components/ui/PageHeader";
import { GALLERIES_DATA, PHOTOS_DATA } from "../constants/index";
import { Photo } from "../types/index";
import { cn } from "../utils/cn";
import { formatDate } from "../utils/formatDate";

/**
 * Lightbox sempre montado depois da primeira abertura, para a saída também ser
 * uma transição (interrompível). Trocar de foto pelo teclado é instantâneo:
 * ação repetida, sem animação.
 */
const Lightbox = ({
  photos,
  index,
  open,
  onClose,
  onNavigate,
}: {
  photos: Photo[];
  index: number;
  open: boolean;
  onClose: () => void;
  onNavigate: (index: number) => void;
}) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const photo = photos[index];
  const total = photos.length;

  // Estado visual atrasa dois frames na abertura: garante um estado inicial
  // para a transição de entrada mesmo quando o lightbox acabou de montar.
  const [shown, setShown] = useState(false);
  useEffect(() => {
    if (!open) {
      setShown(false);
      return;
    }
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => setShown(true));
    });
    return () => cancelAnimationFrame(frame);
  }, [open]);

  const prev = useCallback(() => onNavigate((index - 1 + total) % total), [index, total, onNavigate]);
  const next = useCallback(() => onNavigate((index + 1) % total), [index, total, onNavigate]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!open) {
      dialog.setAttribute("inert", "");
      return;
    }
    dialog.removeAttribute("inert");
    closeRef.current?.focus();
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") prev();
      if (event.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose, prev, next]);

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Foto ampliada"
      aria-hidden={!open}
      onClick={onClose}
      className={cn(
        "fixed inset-0 z-[100] flex flex-col bg-ink-night text-paper",
        shown ? "opacity-100" : "opacity-0",
        !open && "pointer-events-none",
      )}
      style={{
        transition: shown ? "opacity 300ms var(--ease-out)" : "opacity 200ms var(--ease-out)",
      }}>
      <div className="flex items-center justify-between px-5 py-4 text-sm sm:px-8" onClick={(e) => e.stopPropagation()}>
        <span className="tabular-nums text-paper/70">
          {index + 1} / {total}
        </span>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="btn border border-paper/25 !px-4 !py-2.5 text-[14px] text-paper">
          Fechar
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-6 sm:px-20">
        {photo && (
          <figure
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-full flex-col items-center"
            style={{
              transform: shown ? "scale(1)" : "scale(0.96)",
              transition: shown ? "transform 300ms var(--ease-out)" : "transform 200ms var(--ease-out)",
            }}>
            <img
              src={photo.imageUrl}
              alt={photo.caption || "Foto da galeria"}
              className="max-h-[calc(100dvh-9rem)] w-auto rounded-[4px] object-contain"
            />
            {photo.caption && (
              <figcaption className="mt-3 text-center text-sm text-paper/70">{photo.caption}</figcaption>
            )}
          </figure>
        )}

        {total > 1 && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label="Foto anterior"
              className="btn absolute left-3 top-1/2 h-12 w-12 -translate-y-1/2 border border-paper/25 !p-0 text-paper sm:left-6">
              <ChevronLeftIcon className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              aria-label="Próxima foto"
              className="btn absolute right-3 top-1/2 h-12 w-12 -translate-y-1/2 border border-paper/25 !p-0 text-paper sm:right-6">
              <ChevronRightIcon className="h-5 w-5" />
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export const GalleryDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const [lightbox, setLightbox] = useState<{ index: number; open: boolean } | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const gallery = useMemo(() => GALLERIES_DATA.find((g) => g.slug === slug), [slug]);

  const photos = useMemo(
    () => (gallery ? PHOTOS_DATA.filter((p) => p.galleryId === gallery.id) : []),
    [gallery],
  );

  useEffect(() => {
    document.title = gallery
      ? `${gallery.title} | Galeria`
      : "Galeria não encontrada | Escola de Conselhos do Piauí";
  }, [gallery]);

  const openAt = (index: number, trigger: HTMLElement) => {
    triggerRef.current = trigger;
    setLightbox({ index, open: true });
  };

  const close = useCallback(() => {
    setLightbox((state) => (state ? { ...state, open: false } : state));
    triggerRef.current?.focus();
  }, []);

  const navigate = useCallback((index: number) => {
    setLightbox((state) => (state ? { ...state, index } : state));
  }, []);

  if (!gallery) {
    return (
      <Container className="flex min-h-[60vh] flex-col items-start justify-center py-24">
        <p className="eyebrow">Galeria</p>
        <h1 className="mt-5 font-display text-[clamp(2.25rem,5vw,4rem)] font-normal leading-[1.05] tracking-[-0.03em]">
          Galeria não encontrada.
        </h1>
        <Button href="/galeria" className="mt-10">
          Ver todas as galerias
        </Button>
      </Container>
    );
  }

  return (
    <>
      <PageHeader
        label={`Galeria${gallery.date ? ` · ${formatDate(gallery.date)}` : ""}`}
        title={gallery.title}
        intro={[gallery.description, gallery.location].filter(Boolean).join(" ")}>
        <Link
          to="/galeria"
          className="btn mb-12 !p-0 text-[15px] font-medium text-ink-soft hover:text-ink">
          <ArrowRightIcon className="h-4 w-4 rotate-180" />
          <span className="link-line">Todas as galerias</span>
        </Link>
      </PageHeader>

      <Container className="pb-24 md:pb-32">
        {photos.length > 0 ? (
          <ul className="columns-1 gap-5 sm:columns-2 lg:columns-3">
            {photos.map((photo, index) => (
              <li key={photo.id} className="mb-5 break-inside-avoid">
                <button
                  type="button"
                  onClick={(e) => openAt(index, e.currentTarget)}
                  aria-label={`Ampliar: ${photo.caption ?? `foto ${index + 1}`}`}
                  className="group block w-full overflow-hidden rounded-[6px] bg-paper-deep">
                  <img
                    src={photo.imageUrl}
                    alt={photo.caption || ""}
                    loading="lazy"
                    className="zoom-img w-full"
                  />
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-lg text-ink-soft">Esta galeria ainda não possui fotos.</p>
        )}
      </Container>

      {lightbox && (
        <Lightbox
          photos={photos}
          index={lightbox.index}
          open={lightbox.open}
          onClose={close}
          onNavigate={navigate}
        />
      )}
    </>
  );
};
