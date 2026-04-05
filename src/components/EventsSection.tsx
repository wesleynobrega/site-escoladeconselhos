// src/components/EventsSection.tsx
import { useStrapi } from "../hooks/useStrapi";
import { Event } from "../types/index";

// Hook específico para eventos
function useEventsList() {
  return useStrapi<Event[]>("/events", {
    "sort[0]": "date:asc", // eventos em ordem cronológica crescente
  });
}

const EventCard = ({ event }: { event: Event }) => {
  const getEventStatus = (eventDate: string) => {
    const now = new Date();
    const date = new Date(eventDate);
    now.setHours(0, 0, 0, 0);
    date.setHours(0, 0, 0, 0);
    if (date.getTime() < now.getTime()) return "past";
    if (date.getTime() === now.getTime()) return "today";
    return "future";
  };

  const status = getEventStatus(event.date);
  const isHighlighted = status === "today";

  const cardClasses = `
    bg-white p-6 rounded-lg shadow-md flex flex-col h-full
    ${isHighlighted ? "border-2 border-primary ring-4 ring-primary/20" : ""}
    ${status === "past" ? "opacity-60" : ""}
    transition-all duration-300
  `;

  return (
    <div className={cardClasses}>
      {/* Data */}
      <p className="text-sm font-semibold text-primary mb-1">
        {new Date(event.date).toLocaleDateString("pt-BR", {
          day: "2-digit",
          month: "long",
          year: "numeric",
        })}
      </p>

      {/* Título */}
      <h3 className="text-lg font-bold text-gray-800 mb-3">{event.title}</h3>

      {/* Hora */}
      <p className="text-sm text-gray-500 mb-1">🕐 {event.time}</p>

      {/* Local */}
      <p className="text-sm text-gray-500 mb-3">📍 {event.location}</p>

      {/* Link externo (se existir) */}
      {event.link && (
        <a
          href={event.link}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-block text-sm text-blue-600 hover:underline font-medium">
          Saiba mais →
        </a>
      )}

      {/* Badge de status */}
      {isHighlighted && (
        <span className="mt-2 inline-block bg-primary text-white text-xs px-2 py-1 rounded-full self-start">
          Hoje!
        </span>
      )}
      {status === "past" && (
        <span className="mt-2 inline-block bg-gray-200 text-gray-500 text-xs px-2 py-1 rounded-full self-start">
          Encerrado
        </span>
      )}
    </div>
  );
};

export const EventsSection = () => {
  const { data: events, loading, error } = useEventsList();

  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-800 mb-2 text-center">
          Agenda de Eventos
        </h2>
        <p className="text-gray-500 text-center mb-10">
          Fique por dentro dos próximos eventos:
        </p>

        {/* Skeleton */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2].map((n) => (
              <div
                key={n}
                className="animate-pulse bg-white rounded-lg h-48 shadow-md"
              />
            ))}
          </div>
        )}

        {/* Erro */}
        {!loading && error && (
          <div className="text-center py-10">
            <p className="text-red-400 text-sm">{error}</p>
          </div>
        )}

        {/* Vazio */}
        {!loading && !error && events?.length === 0 && (
          <div className="text-center py-10 text-gray-400">
            <p>Nenhum evento cadastrado ainda.</p>
          </div>
        )}

        {/* Lista de eventos */}
        {!loading && !error && events && events.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
