import { useEffect, useState } from 'react';
import { AlertCircle, Calendar, CalendarDays, Clock, MapPin, ExternalLink, Monitor, Users } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { buttonClasses } from '../ui';

interface Tag {
  id: string;
  nome: string;
  cor: string;
}

interface Evento {
  id: string;
  nome: string;
  descricao: string | null;
  data_evento: string;
  horario: string;
  dia_semana: string | null;
  periodo: string | null;
  link: string | null;
  imagem: string | null;
  modalidade: string | null;
  endereco: string | null;
  cidade: string | null;
  estado: string | null;
  tags: Tag[];
}

function parseEventDate(dateStr: string): Date {
  if (!dateStr) return new Date(0);
  const [day, month, year] = dateStr.split('/');
  return new Date(Number(year), Number(month) - 1, Number(day));
}

function formatDateDisplay(dateStr: string): string {
  const date = parseEventDate(dateStr);
  return date.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' });
}

function formatTime(timeStr: string): string {
  if (!timeStr) return '';
  return timeStr.slice(0, 5);
}

function getEventDateLabel(dateStr: string): string | null {
  const date = parseEventDate(dateStr);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const diff = Math.round((date.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

  if (diff === 0) return 'Hoje';
  if (diff === 1) return 'Amanhã';
  if (diff <= 6) return date.toLocaleDateString('pt-BR', { weekday: 'long' }).replace(/^\w/, (c) => c.toUpperCase());
  return null;
}

const EVENTOS_BASE_URL = import.meta.env.VITE_EVENTOS_BASE_URL as string;

const periodoLabel: Record<string, string> = {
  Matinal: 'Manhã',
  Diurno: 'Dia todo',
  Vespertino: 'Tarde',
  Noturno: 'Noite',
};

const metaIconClass = 'h-4 w-4 shrink-0 text-fg-3';

const modalidadeIcon = {
  Online: <Monitor className={metaIconClass} strokeWidth={1.75} />,
  Presencial: <Users className={metaIconClass} strokeWidth={1.75} />,
  Híbrido: <Users className={metaIconClass} strokeWidth={1.75} />,
};

function DateBadge({ label }: { label: string }) {
  return (
    <span
      className={`absolute top-3 left-3 rounded-tag px-2 py-1 text-meta font-medium ${
        label === 'Hoje'
          ? 'bg-accent text-white'
          : 'border border-line bg-surface/90 text-fg backdrop-blur-xs'
      }`}
    >
      {label}
    </span>
  );
}

// index: posição na grade. As três primeiras imagens aparecem sem rolar a página no computador,
// então não usam lazy; a primeira é a maior da tela no celular e ganha prioridade de download.
function EventCard({ event, index }: { event: Evento; index: number }) {
  const dateLabel = getEventDateLabel(event.data_evento);
  const eventoUrl = `${EVENTOS_BASE_URL}/eventos/${event.id}`;

  return (
    <a
      href={eventoUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-full flex-col overflow-hidden rounded-card border border-line bg-surface shadow-soft transition-colors hover:border-line-strong dark:shadow-none"
    >
      {/* Imagem */}
      {event.imagem ? (
        <div className="relative h-44 shrink-0 overflow-hidden border-b border-line bg-raised">
          <img
            src={event.imagem}
            alt={event.nome}
            loading={index < 3 ? 'eager' : 'lazy'}
            fetchPriority={index === 0 ? 'high' : undefined}
            decoding="async"
            className="h-full w-full object-cover"
          />
          {dateLabel && <DateBadge label={dateLabel} />}
        </div>
      ) : (
        <div className="relative flex h-44 shrink-0 items-center justify-center border-b border-line bg-raised">
          <Calendar className="h-8 w-8 text-fg-3" strokeWidth={1.5} aria-hidden="true" />
          {dateLabel && <DateBadge label={dateLabel} />}
        </div>
      )}

      {/* Conteúdo */}
      <div className="flex flex-1 flex-col gap-4 p-5">
        {/* Tags — sempre exibe ao menos "Tech" */}
        <div className="flex min-h-6 flex-wrap gap-1.5">
          {event.tags.length > 0 ? event.tags.map((tag) => (
            <span
              key={tag.id}
              className="inline-flex h-6 items-center gap-1.5 rounded-tag bg-raised px-2 text-meta text-fg-2"
            >
              <span
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-fg-3"
                style={tag.cor ? { backgroundColor: tag.cor } : undefined}
                aria-hidden="true"
              />
              {tag.nome}
            </span>
          )) : (
            <span className="inline-flex h-6 items-center gap-1.5 rounded-tag bg-raised px-2 text-meta text-fg-2">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent-ink" aria-hidden="true" />
              Tech
            </span>
          )}
        </div>

        {/* Título */}
        <h3 className="line-clamp-2 min-h-12 text-base font-medium leading-6 text-fg">
          {event.nome}
        </h3>

        {/* Metadados */}
        <div className="mt-auto flex flex-col gap-2 text-sm text-fg-2">
          <div className="flex items-center gap-2.5">
            <Calendar className={metaIconClass} strokeWidth={1.75} />
            <span>{formatDateDisplay(event.data_evento)}</span>
          </div>

          {event.dia_semana && (
            <div className="flex items-center gap-2.5">
              <CalendarDays className={metaIconClass} strokeWidth={1.75} />
              <span>{event.dia_semana}</span>
            </div>
          )}

          <div className="flex items-center gap-2.5">
            <Clock className={metaIconClass} strokeWidth={1.75} />
            <span className="tabular-nums">
              {formatTime(event.horario)}
              {event.periodo && ` · ${periodoLabel[event.periodo] ?? event.periodo}`}
            </span>
          </div>

          {event.modalidade && (
            <div className="flex items-center gap-2.5">
              {modalidadeIcon[event.modalidade as keyof typeof modalidadeIcon] ?? <Monitor className={metaIconClass} strokeWidth={1.75} />}
              <span>{event.modalidade}</span>
            </div>
          )}

          {event.cidade && (
            <div className="flex items-center gap-2.5">
              <MapPin className={metaIconClass} strokeWidth={1.75} />
              <span>{event.cidade}{event.estado ? `/${event.estado}` : ''}</span>
            </div>
          )}
        </div>

        {/* CTA */}
        <span className="inline-flex items-center gap-1.5 border-t border-line pt-4 text-sm font-medium text-accent-ink">
          Ver evento
          <ExternalLink className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" strokeWidth={1.75} />
        </span>
      </div>
    </a>
  );
}

const PAGE_SIZE = 9;

export default function Events() {
  const [events, setEvents] = useState<Evento[]>([]);
  const visible = PAGE_SIZE;
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const [eventsRes, tagsRes] = await Promise.all([
          supabase.from('eventos').select('*').order('data_evento', { ascending: true }),
          supabase.from('evento_tags').select('evento_id, tags(id, nome, cor)'),
        ]);

        if (eventsRes.error) throw eventsRes.error;
        if (tagsRes.error) throw tagsRes.error;

        const tagsMap: Record<string, Tag[]> = {};
        for (const row of tagsRes.data as unknown as { evento_id: string; tags: Tag }[]) {
          if (!tagsMap[row.evento_id]) tagsMap[row.evento_id] = [];
          tagsMap[row.evento_id].push(row.tags);
        }

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const upcoming = eventsRes.data
          .filter((e) => parseEventDate(e.data_evento) >= today)
          .sort((a, b) => parseEventDate(a.data_evento).getTime() - parseEventDate(b.data_evento).getTime())
          .map((e) => ({ ...e, tags: tagsMap[e.id] || [] }));

        setEvents(upcoming);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  return (
    <section id="eventos" className="pt-12 pb-20 md:pt-16 md:pb-24">
      <div className="mx-auto max-w-site px-4 md:px-8">
        {/* Header */}
        <header className="mb-10 max-w-2xl md:mb-12">
          <h1 className="text-h1 text-fg md:text-[44px] md:leading-[48px]">
            Próximos eventos
            <span className="cursor-mark" aria-hidden="true" />
          </h1>
          <p className="mt-4 text-large text-fg-2">
            Fique por dentro dos eventos da comunidade e não perca nenhuma novidade.
          </p>
        </header>

        {/* Estados */}
        {loading && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3" aria-busy="true" aria-label="Carregando eventos">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="overflow-hidden rounded-card border border-line bg-surface animate-pulse">
                <div className="h-44 bg-raised" />
                <div className="space-y-3 p-5">
                  <div className="h-6 w-16 rounded-tag bg-raised" />
                  <div className="h-4 w-3/4 rounded-tag bg-raised" />
                  <div className="h-3 w-full rounded-tag bg-raised" />
                  <div className="h-3 w-2/3 rounded-tag bg-raised" />
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && error && (
          <div className="rounded-card border border-dashed border-line-strong px-6 py-14 text-center">
            <AlertCircle className="mx-auto mb-3 h-6 w-6 text-fg-3" strokeWidth={1.5} aria-hidden="true" />
            <p className="text-body text-fg-2">
              Não foi possível carregar os eventos. Tente novamente mais tarde.
            </p>
          </div>
        )}

        {!loading && !error && events.length === 0 && (
          <div className="rounded-card border border-dashed border-line-strong px-6 py-14 text-center">
            <CalendarDays className="mx-auto mb-3 h-6 w-6 text-fg-3" strokeWidth={1.5} aria-hidden="true" />
            <p className="text-body text-fg-2">
              Nenhum evento disponível no momento. Fique ligado.
            </p>
          </div>
        )}

        {!loading && !error && events.length > 0 && (
          <>
            {/* Só para leitores de tela: liga o h1 da página aos h3 dos cards. */}
            <h2 className="sr-only">Lista de eventos</h2>
            <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
              {events.slice(0, visible).map((event, index) => (
                <div
                  key={event.id}
                  className="h-full animate-rise"
                  style={{ animationDelay: `${Math.min(index, 5) * 50}ms` }}
                >
                  <EventCard event={event} index={index} />
                </div>
              ))}
            </div>

            {visible < events.length && (
              <div className="mt-12 flex justify-center">
                <a
                  href={`${EVENTOS_BASE_URL}/eventos`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClasses('outline', 'md')}
                >
                  Ver mais eventos
                  <ExternalLink className="h-4 w-4" strokeWidth={1.75} />
                </a>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
