import { useState } from 'react';
import { BOUTIQUE_INFO, getBoutiqueLinks } from './config/boutique';
import { BoutiqueLinkIcon, SubtleArrowIcon } from './components/BoutiqueIcons';

const DELAY_CLASSES = [
  'delay-2',
  'delay-3',
  'delay-4',
  'delay-5',
] as const;

export default function App() {
  const [logoError, setLogoError] = useState(false);
  const links = getBoutiqueLinks();

  return (
    <main className="min-h-dvh w-full flex flex-col sm:items-center sm:justify-center sm:px-6 sm:py-10">
      <article
        aria-label="Cartão de visita digital da Gênesis Boutique"
        className="w-full min-h-dvh sm:min-h-0 sm:max-w-[488px] flex flex-col justify-between overflow-hidden bg-[#FFFAFC] sm:rounded-[30px] sm:border sm:border-[#F4D9E1]/85 sm:boutique-sheet"
      >
        {/* Filete superior acetinado unindo Rosa Gênesis e Rosa Chá */}
        <div
          aria-hidden="true"
          className="h-[3px] w-full shrink-0 bg-[linear-gradient(90deg,#FBE8EE_0%,#D8AABA_50%,#FBE8EE_100%)]"
        />

        {/* Conteúdo principal */}
        <div className="flex-1 flex flex-col justify-between px-6 pt-safe pb-8 sm:px-11 sm:pt-11 sm:pb-10">
          {/* Cabeçalho editorial */}
          <header className="animate-fade-rise delay-1 flex flex-col items-center text-center pt-1 pb-8 sm:pb-9">
            {!logoError ? (
              <img
                src={BOUTIQUE_INFO.logoSrc}
                alt="Logomarca original da Gênesis Boutique"
                referrerPolicy="no-referrer"
                onError={() => setLogoError(true)}
                className="block w-full max-w-[242px] sm:max-w-[268px] h-auto select-none"
              />
            ) : (
              <h1 className="font-serif text-[38px] leading-none font-medium tracking-tight text-[#634954]">
                {BOUTIQUE_INFO.name}
              </h1>
            )}

            {!logoError && <h1 className="sr-only">{BOUTIQUE_INFO.name}</h1>}

            <p className="mt-4 max-w-[290px] font-serif text-[23px] sm:text-[25px] leading-[1.18] font-normal text-[#634954] text-balance">
              {BOUTIQUE_INFO.tagline}
            </p>

            <p className="mt-2.5 text-[12px] font-normal tracking-[0.08em] text-[#8D6F7C]">
              {BOUTIQUE_INFO.location}
            </p>

            <div
              aria-hidden="true"
              className="mt-6 h-px w-16 bg-[linear-gradient(90deg,transparent_0%,#D8AABA_50%,transparent_100%)]"
            />
          </header>

          {/* Área principal — canais oficiais */}
          <nav
            aria-label="Canais oficiais da Gênesis Boutique"
            className="flex-1 flex flex-col justify-center gap-3.5"
          >
            {links.map((item, index) => {
              const isPrimary = Boolean(item.primary);
              const delayClass = DELAY_CLASSES[index] ?? 'delay-5';

              return (
                <a
                  key={item.id}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${item.label} — ${item.subtitle}`}
                  className={
                    isPrimary
                      ? `animate-fade-rise ${delayClass} boutique-btn-primary group grid grid-cols-[40px_1fr_40px] items-center min-h-[68px] rounded-[18px] border border-[#B37E91] bg-[linear-gradient(135deg,#AF788C_0%,#9B6478_100%)] px-4 py-3 text-[#FFFAFC] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[1px] hover:bg-[linear-gradient(135deg,#A56E82_0%,#905A6E_100%)] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9B6478]`
                      : `animate-fade-rise ${delayClass} boutique-btn-secondary group grid grid-cols-[40px_1fr_40px] items-center min-h-[66px] rounded-[18px] border border-[#F4D9E1] bg-white px-4 py-3 text-[#634954] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[1px] hover:border-[#D8AABA] hover:bg-[#F9F3F6] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9B6478]`
                  }
                >
                  {/* Ícone minimalista à esquerda */}
                  <span
                    className={
                      isPrimary
                        ? 'flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFFAFC]/18 text-[#FFFAFC] transition-colors duration-200 group-hover:bg-[#FFFAFC]/26'
                        : 'flex h-10 w-10 items-center justify-center rounded-xl bg-[#FBE8EE] text-[#9E687C] transition-colors duration-200 group-hover:bg-[#F4D9E1] group-hover:text-[#865467]'
                    }
                  >
                    <BoutiqueLinkIcon name={item.icon} />
                  </span>

                  {/* Título e subtexto centralizados visualmente */}
                  <span className="min-w-0 px-2 text-center flex flex-col items-center">
                    <span className="text-[15px] leading-[1.25] font-medium tracking-[0.005em] truncate max-w-full">
                      {item.label}
                    </span>
                    <span
                      className={
                        isPrimary
                          ? 'mt-0.5 text-[12px] leading-[1.3] font-normal text-[#FBE8EE] truncate max-w-full'
                          : 'mt-0.5 text-[12px] leading-[1.3] font-normal text-[#8D6F7C] truncate max-w-full'
                      }
                    >
                      {item.subtitle}
                    </span>
                  </span>

                  {/* Seta discreta à direita */}
                  <span
                    className={
                      isPrimary
                        ? 'flex items-center justify-end pr-1 text-[#FBE8EE]/85 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:text-[#FFFAFC]'
                        : 'flex items-center justify-end pr-1 text-[#D8AABA] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:text-[#9E687C]'
                    }
                  >
                    <SubtleArrowIcon />
                  </span>
                </a>
              );
            })}
          </nav>
        </div>

        {/* Rodapé minimalista em Rosa Névoa com transição suave */}
        <footer className="animate-fade-rise delay-6 border-t border-[#F4D9E1]/65 bg-[#F9F3F6]/75 px-6 pt-6 pb-safe sm:px-11 sm:py-7 flex flex-col items-center text-center">
          <p className="font-serif text-[20px] leading-[1.2] font-medium text-[#634954]">
            {BOUTIQUE_INFO.name}
          </p>

          <p className="mt-1 font-serif italic text-[16px] leading-[1.35] text-[#8D6F7C]">
            {BOUTIQUE_INFO.footerPhrase}
          </p>

          <p className="mt-2.5 text-[11px] tracking-[0.04em] text-[#9E818E]">
            {BOUTIQUE_INFO.copyright}
          </p>
        </footer>
      </article>
    </main>
  );
}
