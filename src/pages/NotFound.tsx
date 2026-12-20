import { Home, ArrowLeft } from 'lucide-react';
import { LinkButton } from '../components/ui';
import { useDocumentTitle } from '../lib/useDocumentTitle';

export default function NotFound() {
  useDocumentTitle('Página não encontrada');

  return (
    <section className="flex min-h-svh items-center justify-center px-4 pt-24 pb-28 md:pb-24">
      <div className="w-full max-w-xl text-center animate-rise">
        {/* 404 */}
        <p className="select-none font-mono text-[96px] font-medium leading-none tracking-[-0.04em] text-fg sm:text-[144px]" aria-hidden="true">
          404
        </p>

        {/* Badge */}
        <p className="mt-6 font-mono text-meta text-fg-3">
          Página não encontrada
        </p>

        {/* Título */}
        <h1 className="mx-auto mt-3 max-w-lg text-h2 text-fg sm:text-[32px] sm:leading-[40px]">
          Parece que esse link tomou um bug no café
          <span className="cursor-mark" aria-hidden="true" />
        </h1>

        {/* Descrição */}
        <p className="mx-auto mt-4 max-w-md text-body text-fg-2 sm:text-large">
          A página que você está procurando não existe ou foi movida. Mas não se preocupe, a comunidade ainda está aqui pra você.
        </p>

        {/* Botões */}
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <LinkButton href="/" variant="primary" className="w-full sm:w-auto">
            <Home className="h-4 w-4" strokeWidth={1.75} />
            Voltar ao início
          </LinkButton>
          <LinkButton
            href="/"
            variant="outline"
            className="w-full sm:w-auto"
            onClick={(e) => {
              e.preventDefault();
              window.history.back();
            }}
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
            Página anterior
          </LinkButton>
        </div>

        {/* Terminal decorativo */}
        <div className="mx-auto mt-12 max-w-sm overflow-hidden rounded-card border border-espresso-line bg-espresso text-left shadow-float dark:shadow-none" aria-hidden="true">
          <div className="flex h-9 items-center gap-3 border-b border-espresso-line bg-espresso-bar px-4">
            <div className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-espresso-red/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-espresso-amber/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-espresso-green/80" />
            </div>
            <span className="font-mono text-meta text-espresso-muted">cafebugado.terminal</span>
          </div>
          <div className="space-y-1.5 p-4 font-mono text-[13px] leading-5">
            <div className="text-espresso-red">ERROR 404: page not found</div>
            <div className="text-espresso-muted">
              <span className="mr-2 text-espresso-amber">WARN</span>rota inexistente detectada
            </div>
            <div className="text-espresso-muted">
              <span className="mr-2 text-espresso-violet">INFO</span>redirecionando para o café...
            </div>
            <div className="pt-1">
              <span className="inline-block h-4 w-2 bg-espresso-violet" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
