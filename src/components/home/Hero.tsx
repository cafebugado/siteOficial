import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, X } from 'lucide-react';
import { track } from '@vercel/analytics';
import { LinkButton, buttonClasses } from '../ui';

const comunidades = [
  {
    label: 'Discord',
    href: 'https://discord.gg/vm4DgYpz2m',
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/>
      </svg>
    ),
  },
  {
    label: 'WhatsApp',
    href: 'https://chat.whatsapp.com/C5hik5kZQuc5JoJlK2l733',
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
      </svg>
    ),
  },
  {
    label: 'Telegram',
    href: 'https://t.me/jornadati/58',
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
      </svg>
    ),
  },
];

function ComunidadeButton() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [open]);

  return (
    <>
      <button
        onClick={() => {
          track('entrar_comunidade');
          setOpen(true);
        }}
        className={`${buttonClasses('primary', 'lg')} w-full sm:w-auto`}
      >
        Entrar na Comunidade
      </button>

      {open && createPortal(
        <div
          className="fixed inset-0 z-9999 flex items-center justify-center bg-black/50 p-4 animate-fadeIn"
          onClick={() => setOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="canais-titulo"
            className="relative w-full max-w-sm rounded-panel border border-line bg-surface p-6 shadow-float animate-rise"
            onClick={e => e.stopPropagation()}
          >
            <button
              onClick={() => setOpen(false)}
              className="absolute top-4 right-4 grid h-8 w-8 place-items-center rounded-control text-fg-3 transition-colors hover:bg-raised hover:text-fg"
              aria-label="Fechar"
              autoFocus
            >
              <X className="h-[18px] w-[18px]" strokeWidth={1.75} />
            </button>

            <h2 id="canais-titulo" className="text-h3 text-fg mb-1 pr-10">
              Escolha seu canal
            </h2>
            <p className="text-body text-fg-2 mb-6">
              Entre na nossa comunidade pela plataforma que preferir.
            </p>

            <div className="flex flex-col gap-2">
              {comunidades.map(({ label, href, icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    track('entrar_comunidade_canal', { canal: label });
                    setOpen(false);
                  }}
                  className="group flex h-14 items-center gap-3 rounded-control border border-line px-3 text-fg transition-colors hover:border-line-strong hover:bg-raised"
                >
                  <span className="grid h-8 w-8 place-items-center rounded-tag bg-raised text-fg-2 transition-colors group-hover:bg-canvas group-hover:text-fg">
                    {icon}
                  </span>
                  <span className="text-body font-medium">{label}</span>
                  <ArrowRight className="ml-auto h-4 w-4 text-fg-3 transition-[color,translate] group-hover:translate-x-0.5 group-hover:text-fg" strokeWidth={1.75} />
                </a>
              ))}
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}

function Prompt({ children, delay }: { children: string; delay: string }) {
  return (
    <div className="flex gap-2.5 animate-fadeIn" style={{ animationDelay: delay }}>
      <span className="select-none text-espresso-violet" aria-hidden="true">$</span>
      <span className="animate-typing text-espresso-text" style={{ animationDelay: delay }}>
        {children}
      </span>
    </div>
  );
}

function Log({ tag, tagClass, children, delay }: { tag?: string; tagClass?: string; children: string; delay: string }) {
  return (
    <div className="text-espresso-muted animate-fadeIn" style={{ animationDelay: delay }}>
      {tag && <span className={`${tagClass} mr-2`}>{tag}</span>}
      {children}
    </div>
  );
}

export default function Hero() {
  const words = ['devs', 'iniciantes', 'ideias', 'conexões', 'projetos', 'comunidade'];

  const rotatingWord = (
    <span className="relative inline-block text-accent-ink">
      <span className="sr-only">{words[0]}</span>
      <span aria-hidden="true" className="invisible">comunidade</span>
      <span aria-hidden="true" className="word-static absolute left-0 top-0">{words[0]}</span>
      {words.map((word, index) => (
        <span
          key={word}
          aria-hidden="true"
          className="absolute left-0 top-0 whitespace-nowrap animate-wordRotate"
          style={{ animationDelay: `${index * 3}s` }}
        >
          {word}
        </span>
      ))}
    </span>
  );

  return (
    <section id="home" className="relative flex min-h-svh items-center pt-24 pb-16 md:pt-28 md:pb-24">
      <div className="mx-auto w-full max-w-site px-4 md:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <div className="animate-rise">
            <p className="mb-6 font-mono text-meta text-fg-3">
              Muito café e zero formalidade
            </p>

            <h1 className="text-[40px] leading-[1.06] sm:text-[52px] lg:text-[64px] font-medium tracking-[-0.03em] text-fg">
              <span className="block">
                Onde <span className="block sm:inline">{rotatingWord}</span>
              </span>
              <span className="block">
                se encontram
                <span className="cursor-mark" aria-hidden="true" />
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-large text-fg-2">
              Se você está dando os primeiros passos na tecnologia, este é o seu lugar. Aqui ninguém é julgado por não saber, todo mundo já foi iniciante. Troque experiências, tire dúvidas sem medo, encontre sua primeira oportunidade e cresça junto com uma comunidade que acredita que aprender em conjunto vai muito mais longe.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ComunidadeButton />
              <LinkButton href="https://eventos.cafebugado.com.br/" variant="outline" size="lg" external className="group w-full sm:w-auto">
                Ver projetos da comunidade
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={1.75} />
              </LinkButton>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg pt-10 lg:mx-0 lg:justify-self-end animate-rise" style={{ animationDelay: '120ms' }}>
            {/* Mascote apoiado na janela */}
            <img
              src="/logoElemento.webp"
              width={192}
              height={182}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute right-6 top-0 z-10 h-20 w-20 object-contain drop-shadow-[0_6px_8px_rgba(26,21,18,0.25)] sm:h-24 sm:w-24 sm:-top-2"
            />

            {/* Terminal */}
            <div className="relative overflow-hidden rounded-panel border border-espresso-line bg-espresso shadow-float dark:shadow-none">
              <div className="flex h-10 items-center gap-3 border-b border-espresso-line bg-espresso-bar px-4">
                <div className="flex gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-espresso-red/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-espresso-amber/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-espresso-green/80" />
                </div>
                <span className="font-mono text-meta text-espresso-muted">cafebugado.terminal</span>
              </div>
              <div className="h-64 space-y-2 overflow-hidden p-5 font-mono text-[13px] leading-5 sm:h-72 sm:text-sm sm:leading-6">
                <Prompt delay="200ms">cd cafe-bugado</Prompt>
                <Prompt delay="1100ms">npm install comunidade</Prompt>
                <Log delay="2000ms">Instalando pacotes...</Log>
                <Log delay="2600ms" tag="WARN" tagClass="text-espresso-amber">encontrado bug #42: café insuficiente</Log>
                <Log delay="3100ms" tag="INFO" tagClass="text-espresso-violet">preparando mais café...</Log>
                <Log delay="3600ms" tag="SUCCESS" tagClass="text-espresso-green">café reabastecido</Log>
                <Prompt delay="4200ms">npm start</Prompt>
                <div className="pt-2 text-espresso-text animate-fadeIn" style={{ animationDelay: '5000ms' }}>
                  Café Bugado rodando em <span className="text-espresso-violet">http://localhost:1337/</span>
                  <span className="ml-1 inline-block h-4 w-2 translate-y-0.5 bg-espresso-violet" aria-hidden="true" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
