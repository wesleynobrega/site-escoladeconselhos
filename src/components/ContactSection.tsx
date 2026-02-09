import { WhatsAppIcon } from "./Icons";

export const ContactSection = () => {
  return (
    <footer
      id="contact"
      className="bg-text-primary text-white py-16 md:py-24 border-t border-white/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho do Rodapé */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white">
            Quer Saber Mais?
          </h2>
          <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Estamos aqui para ajudar! Se você tem dúvidas ou sugestões, entre em
            contato com nossa equipe administrativa.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Coluna 1: Identidade e Localização */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-10">
            <div className="flex-shrink-0">
              <a
                href="/"
                className="inline-block transition-transform hover:scale-105">
                <img
                  className="h-32 md:h-40 w-auto" // REMOVIDO: brightness-0 invert
                  src="/assets/images/banners/logo.png"
                  alt="Logo da Escola de Conselhos do Piauí"
                  onError={(e) => {
                    // Tenta carregar SVG se o PNG falhar
                    (e.target as HTMLImageElement).src =
                      "/assets/images/banners/logo.svg";
                  }}
                />
              </a>
            </div>

            <div className="space-y-6">
              <div>
                {/* Alterado de text-primary para text-green-400 para melhor contraste */}
                <h4 className="font-bold text-xl mb-3 text-green-400">
                  Endereço
                </h4>
                <p className="text-gray-400 leading-relaxed italic">
                  UFPI - Campus Ministro Petrônio Portela, Ininga
                  <br />
                  Teresina, PI — CEP 64049-550
                </p>
              </div>

              <div>
                <h4 className="font-bold text-xl mb-3 text-green-400">
                  Canais de Atendimento
                </h4>
                <div className="space-y-2">
                  <p className="text-gray-300">
                    Telefone:{" "}
                    <span className="text-white font-medium">
                      (86) 99812-6826
                    </span>
                  </p>
                  <p className="text-gray-300">
                    E-mail:{" "}
                    <a
                      href="mailto:escoladeconselhospi@ufpi.edu.br"
                      className="text-green-400 hover:text-white transition-colors underline underline-offset-4 decoration-green-400/30">
                      escoladeconselhospi@ufpi.edu.br
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Coluna 2: Card de Ação Rápida (WhatsApp) */}
          <div className="relative group w-full max-w-md mx-auto md:mx-0">
            <div className="absolute -inset-1 bg-gradient-to-r from-green-400 to-green-600 rounded-3xl blur opacity-10 group-hover:opacity-20 transition duration-1000"></div>
            <div className="relative flex flex-col items-center justify-center p-8 md:p-12 bg-white/5 border border-white/10 rounded-3xl backdrop-blur-sm text-center">
              <h3 className="text-2xl font-bold mb-4 text-white">
                Atendimento Instantâneo
              </h3>
              <p className="text-gray-400 mb-8 leading-relaxed">
                Clique no botão abaixo para iniciar uma conversa diretamente
                conosco pelo WhatsApp.
              </p>
              <a
                href="https://wa.me/5586998126826"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-4 bg-green-600 text-white font-bold py-5 px-10 rounded-2xl text-xl hover:bg-green-500 transition-all duration-300 shadow-xl shadow-green-900/20 hover:-translate-y-1">
                <WhatsAppIcon className="w-8 h-8 group-hover:animate-pulse" />
                <span>Conversar agora</span>
              </a>
            </div>
          </div>
        </div>

        {/* Linha Final: Direitos e Copyright */}
        <div className="border-t border-white/10 mt-20 pt-10 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Escola de Conselhos do Piauí.</p>
          <p className="font-medium">
            Desenvolvido com foco na garantia de direitos.
          </p>
        </div>
      </div>
    </footer>
  );
};
