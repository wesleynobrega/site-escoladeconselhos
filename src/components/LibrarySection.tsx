import { LIBRARY_DATA } from "../constants/index";
import { LibraryItemType } from "../types/index";
import { ArrowUpRightIcon } from "./Icons";
import { Container } from "./ui/Container";
import { Reveal } from "./ui/Reveal";
import { SectionHeader } from "./ui/SectionHeader";

export const LibrarySection = () => (
  <section aria-labelledby="biblioteca-titulo" className="pb-24 pt-20 md:pb-32 md:pt-28">
    <Container>
      <SectionHeader
        id="biblioteca-titulo"
        index="06"
        label="Biblioteca"
        title="Materiais de referência para a sua atuação."
      />

      <Reveal className="mt-14 md:mt-20">
        <ul className="border-b border-ink/15">
          {LIBRARY_DATA.map((item) => {
            const isPdf = item.type === LibraryItemType.PDF;
            return (
              <li key={item.link}>
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-3 border-t border-ink/15 py-7 md:grid-cols-12 md:gap-8">
                  <span className="text-[13px] font-medium uppercase tracking-[0.14em] text-brand md:col-span-2 md:col-start-1 md:row-start-1">
                    {isPdf ? "PDF" : "Vídeo"}
                  </span>
                  <span className="col-span-2 row-start-2 md:col-span-6 md:col-start-3 md:row-start-1">
                    <span className="link-line font-display text-[1.45rem] leading-[1.2] tracking-[-0.015em] md:text-[1.75rem]">
                      {item.title}
                    </span>
                  </span>
                  <span className="hidden text-[15px] text-ink-soft md:col-span-3 md:col-start-9 md:row-start-1 md:block">
                    {item.source}
                  </span>
                  <span className="col-start-2 row-start-1 flex justify-end md:col-span-1 md:col-start-12">
                    <span className="grid h-11 w-11 place-items-center rounded-full border border-ink/20">
                      <ArrowUpRightIcon className="btn-arrow btn-arrow-diag h-4 w-4" />
                    </span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </Reveal>
    </Container>
  </section>
);
