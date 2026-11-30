// src/components/EventsSection.tsx
import { useMemo } from "react";
import { useStrapi } from "../hooks/useStrapi";
import { Event } from "../types/index";
import { cn } from "../utils/cn";
import { formatDate, parseDate } from "../utils/formatDate";
import { ArrowUpRightIcon } from "./Icons";
import { Container } from "./ui/Container";
import { Reveal } from "./ui/Reveal";
import { SectionHeader } from "./ui/SectionHeader";

const MAX_PAST_EVENTS = 3;

type Status = "past" | "today" | "future";

function getStatus(eventDate: string): Status {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const date = parseDate(eventDate);
  date.setHours(0, 0, 0, 0);
  if (date.getTime() < today.getTime()) return "past";
  if (date.getTime() === today.getTime()) return "today";
  return "future";
}

const EventRow = ({ event, status }: { event: Event; status: Status }) => {
  const date = parseDate(event.date);
  const day = String(date.getDate()).padStart(2, "0");
  const month = formatDate(event.date, { month: "short" }).replace(".", "");
  const monthYear = `${month} ${date.getFullYear()}`;

  return (
    <li
      className={cn(
        "grid grid-cols-[4.5rem_1fr] gap-x-6 gap-y-3 border-t border-ink/15 py-7 md:grid-cols-12 md:items-baseline md:gap-x-8",
        status === "past" && "text-ink/50",
      )}>
      <p className="row-span-2 md:col-span-2 md:row-span-1">
        <time dateTime={event.date} className="block">
          <span className="block font-display text-[2.75rem] font-light leading-none tracking-[-0.03em] tabular-nums">
            {day}
          </span>
          <span className="mt-1 block text-sm">{monthYear}</span>
        </time>
      </p>

      <div className="md:col-span-6">
        <h3 className="font-display text-[1.45rem] font-normal leading-[1.2] tracking-[-0.015em]">
          {event.link ? (
            <a href={event.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-baseline gap-1.5">
              <span className="link-line">{event.title}</span>
              <ArrowUpRightIcon className="h-4 w-4 shrink-0" />
            </a>
          ) : (
            event.title
          )}
        </h3>
      </div>

      <p className={cn("text-[15px] md:col-span-3", status !== "past" && "text-ink-soft")}>
        <span className="tabular-nums">{event.time}</span>
        <span className="block">{event.location}</span>
      </p>

      <p className="col-start-2 md:col-span-1 md:col-start-auto md:text-right">
        {status === "today" && (
          <span className="inline-block rounded-full bg-sun px-3 py-1 text-[13px] font-medium text-ink">
            Hoje
          </span>
        )}
        {status === "future" && (
          <span className="inline-block rounded-full border border-brand/40 px-3 py-1 text-[13px] font-medium text-brand">
            Em breve
          </span>
        )}
        {status === "past" && <span className="text-[13px]">Encerrado</span>}
      </p>
    </li>
  );
};

export const EventsSection = () => {
  const { data: events, loading, error } = useStrapi<Event[]>("/events", {
    "sort[0]": "date:asc",
  });

  // Próximos primeiro (mais perto no topo), depois os encerrados mais recentes
  const ordered = useMemo(() => {
    const withStatus = (events ?? []).map((event) => ({
      event,
      status: getStatus(event.date),
    }));
    const upcoming = withStatus.filter((e) => e.status !== "past");
    const past = withStatus
      .filter((e) => e.status === "past")
      .reverse()
      .slice(0, MAX_PAST_EVENTS);
    return [...upcoming, ...past];
  }, [events]);

  return (
    <section aria-labelledby="agenda-titulo" className="bg-paper-deep py-20 md:py-28">
      <Container>
        <SectionHeader
          id="agenda-titulo"
          index="04"
          label="Agenda"
          title="Encontros, aulas e conferências."
        />

        <div className="mt-14 md:mt-20">
          {loading && (
            <div className="space-y-px" aria-hidden="true">
              {[1, 2].map((n) => (
                <div key={n} className="h-28 animate-pulse border-t border-ink/15 bg-ink/[0.03]" />
              ))}
            </div>
          )}

          {!loading && error && (
            <p className="border-t border-ink/15 pt-6 text-ink-soft">
              Não foi possível carregar a agenda agora.
            </p>
          )}

          {!loading && !error && ordered.length === 0 && (
            <p className="border-t border-ink/15 pt-6 text-ink-soft">
              Nenhum evento cadastrado ainda.
            </p>
          )}

          {!loading && !error && ordered.length > 0 && (
            <Reveal>
              <ul className="border-b border-ink/15">
                {ordered.map(({ event, status }) => (
                  <EventRow key={event.id ?? event.title} event={event} status={status} />
                ))}
              </ul>
            </Reveal>
          )}
        </div>
      </Container>
    </section>
  );
};
