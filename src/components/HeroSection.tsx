export const HeroSection = () => {
  return (
    <section id="home" className="relative overflow-hidden bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 md:py-8">
        <div className="relative grid md:grid-cols-2 gap-10 lg:gap-16 items-center min-h-[420px]">          

          {/* <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-text-primary leading-tight">
              Bem-vindo(a) à <br />
              <span className="text-primary">Escola de Conselhos do Piauí</span>
            </h1> */}

          <div className="mt-8 max-w-2xl border-l-4 border-primary pl-5">
            <p className="text-xl/9 md:text-2xl/10 text-slate-700 font-medium">
              A escola de Conselhos do Estado do Piauí - ECEPI, tem como escopo
              promover a formação permanente, com qualidade técnica e ética
              profissional, de Conselheiros Tutelares, Conselheiros de Direitos
              da Criança e do Adolescente e profissionais que atuam no Sistema
              de Garantia de Direitos da Criança e do Adolescente (SGDCA).
            </p>
          </div>

          <div className="relative z-10 w-full h-72 md:h-96 rounded-2xl overflow-hidden shadow-lg border border-gray-200 bg-white">
            <img
              src="/assets/images/banners/banner_hero.png"
              alt="Profissionais em treinamento"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
