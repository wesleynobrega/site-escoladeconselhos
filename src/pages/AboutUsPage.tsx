import { useEffect } from "react";
import { TEAM_DATA } from "../constants/index";

export const AboutUsPage = () => {
  useEffect(() => {
    document.title = "Nossa Equipe | Escola de Conselhos do Piauí";
  }, []);
  return (
    <main className="bg-gray-50 py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <header className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-text-primary tracking-tight">
            Nossa Equipe
          </h1>
          <p className="mt-4 text-lg text-text-secondary max-w-3xl mx-auto leading-relaxed">
            Conheça os profissionais dedicados que fazem a Escola de Conselhos
            do Piauí ser uma referência em formação.
          </p>
          <div className="mt-6 w-24 h-1 bg-primary mx-auto rounded-full" />
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {TEAM_DATA.map((member) => (
            <div
              key={member.name}
              className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 p-8 text-center group border border-gray-100">
              <div className="relative inline-block mb-6">
                {/* Círculo de fundo para destaque */}
                <div className="absolute inset-0 bg-primary/10 rounded-full scale-110 group-hover:scale-125 transition-transform duration-500" />
                <img
                  className="w-40 h-40 rounded-full mx-auto object-cover border-4 border-white shadow-lg relative z-10"
                  src={member.imageUrl}
                  alt={`Foto de ${member.name}`}
                  loading="lazy"
                />
              </div>

              <h2 className="text-2xl font-bold text-text-primary mb-1">
                {member.name}
              </h2>
              <h3 className="text-primary font-semibold text-sm uppercase tracking-wider mb-4">
                {member.title}
              </h3>
              <p className="text-text-secondary leading-relaxed text-sm italic">
                "{member.bio}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};
