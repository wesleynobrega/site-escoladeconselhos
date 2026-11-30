import { TEAM_DATA } from "../constants/index";

/** Grade de retratos da equipe — todos no mesmo recorte vertical. */
export const TeamGrid = ({ showBio = false }: { showBio?: boolean }) => (
  <ul className="grid grid-cols-2 gap-x-5 gap-y-12 sm:gap-x-8 md:grid-cols-3 lg:grid-cols-4">
    {TEAM_DATA.map((member) => (
      <li key={member.name}>
        <div className="overflow-hidden rounded-[6px] bg-paper-deep">
          <img
            src={member.imageUrl}
            alt={`Retrato de ${member.name}`}
            width={640}
            height={800}
            loading="lazy"
            className="aspect-[4/5] w-full object-cover"
          />
        </div>
        <h3 className="mt-4 font-display text-[1.2rem] font-normal leading-[1.2] tracking-[-0.01em] md:text-[1.35rem]">
          {member.name}
        </h3>
        <p className="mt-1.5 text-sm font-medium text-brand">{member.title}</p>
        {showBio && member.bio.trim() && (
          <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">
            {member.bio}
          </p>
        )}
      </li>
    ))}
  </ul>
);
