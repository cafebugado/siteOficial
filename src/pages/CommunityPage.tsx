import { useEffect, useState } from 'react'
import { AlertCircle, MapPin, Search, Filter, ExternalLink, MessageCircle, RotateCw, Users } from 'lucide-react'
import { Github, Linkedin } from '../components/ui/BrandIcons'
import { Link } from '@tanstack/react-router'
import { supabaseCommunity } from '../lib/supabaseCommunity'
import UpdateProfileModal from '../components/ui/UpdateProfileModal'
import { buttonClasses, fieldClasses, labelClasses } from '../components/ui/styles'

interface Member {
  id: string
  full_name: string
  city: string
  uf: string
  interest_area: string
  linkedin_url: string | null
  github_url: string | null
  portfolio_url: string | null
  whatsapp: string | null
  job_title: string | null
  experience_level: string | null
  availability: string | null
}

const INTEREST_AREAS = [
  'Todos',
  'Front-end',
  'Back-end',
  'Full Stack',
  'Mobile',
  'UI/UX',
  'DevOps',
  'QA',
  'Dados',
  'IA',
  'Segurança',
  'Outro',
]

const EXPERIENCE_LEVELS = [
  'Todos',
  'Iniciante',
  'Júnior',
  'Pleno',
  'Sênior',
  'Estudante',
  'Transição de carreira',
]

function getInitials(name: string) {
  return name
    .split(' ')
    .slice(0, 2)
    .map((n) => n[0])
    .join('')
    .toUpperCase()
}

function getGithubUsername(url: string | null): string | null {
  if (!url) return null
  try {
    const path = new URL(url).pathname.replace(/^\//, '').replace(/\/$/, '')
    const username = path.split('/')[0]
    return username || null
  } catch {
    return null
  }
}

function getGithubAvatarUrl(url: string | null): string | null {
  const username = getGithubUsername(url)
  if (!username) return null
  return `https://avatars.githubusercontent.com/${username}`
}

function getWhatsappUrl(phone: string | null): string | null {
  if (!phone) return null
  const digits = phone.replace(/\D/g, '')
  return `https://wa.me/55${digits}`
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="text-meta text-fg-3">{label}</span>
      <span className="text-sm text-fg">{value}</span>
    </div>
  )
}

function Avatar({ member }: { member: Member }) {
  const [imgError, setImgError] = useState(false)
  const avatarUrl = getGithubAvatarUrl(member.github_url)

  if (avatarUrl && !imgError) {
    return (
      <img
        src={avatarUrl}
        alt={member.full_name}
        loading="lazy"
        onError={() => setImgError(true)}
        className="h-12 w-12 shrink-0 rounded-full border border-line bg-raised object-cover"
      />
    )
  }

  return (
    <div className="grid h-12 w-12 shrink-0 select-none place-items-center rounded-full border border-line bg-raised text-base font-medium text-fg-2">
      {getInitials(member.full_name)}
    </div>
  )
}

const socialIconClass = 'grid h-8 w-8 place-items-center rounded-control text-fg-3 transition-colors hover:bg-raised hover:text-fg'

function MemberCard({ member }: { member: Member }) {
  const whatsappUrl = getWhatsappUrl(member.whatsapp)

  return (
    <article className="relative flex h-full flex-col rounded-card border border-line bg-surface p-5 shadow-soft transition-colors hover:border-line-strong dark:shadow-none">

      {/* Avatar + nome. O link do nome cobre o card inteiro (::after), sem envolver as redes. */}
      <div className="mb-5 flex items-center gap-3">
        <Avatar member={member} />
        <div className="min-w-0">
          <h3 className="truncate text-body font-medium text-fg">
            <Link
              to="/comunidade/$id"
              params={{ id: member.id }}
              className="after:absolute after:inset-0 after:rounded-card focus-visible:outline-hidden focus-visible:after:outline-solid focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-accent-ink"
            >
              {member.full_name}
            </Link>
          </h3>
          <p className="mt-0.5 flex items-center gap-1 text-meta text-fg-3">
            <MapPin className="h-3 w-3 shrink-0" strokeWidth={1.75} />
            <span className="truncate">{member.city}, {member.uf}</span>
          </p>
        </div>
      </div>

      {/* Infos */}
      <div className="mb-5 flex flex-col gap-3">
        {member.job_title && (
          <InfoRow label="Cargo atual" value={member.job_title} />
        )}
        <InfoRow label="Área de interesse" value={member.interest_area} />
        {member.experience_level && (
          <InfoRow label="Nível de experiência" value={member.experience_level} />
        )}
        {member.availability && (
          <InfoRow label="Disponibilidade" value={member.availability} />
        )}
      </div>

      {/* Links */}
      {(member.linkedin_url || member.github_url || whatsappUrl || member.portfolio_url) && (
      <div className="relative z-10 -mx-1.5 mt-auto flex flex-wrap items-center gap-1 border-t border-line pt-3">
        {member.linkedin_url && (
          <a
            href={member.linkedin_url}
            target="_blank"
            rel="noopener noreferrer"
            className={socialIconClass}
            aria-label={`LinkedIn de ${member.full_name}`}
          >
            <Linkedin className="h-[18px] w-[18px]" strokeWidth={1.75} />
          </a>
        )}
        {member.github_url && (
          <a
            href={member.github_url}
            target="_blank"
            rel="noopener noreferrer"
            className={socialIconClass}
            aria-label={`GitHub de ${member.full_name}`}
          >
            <Github className="h-[18px] w-[18px]" strokeWidth={1.75} />
          </a>
        )}
        {whatsappUrl && (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${socialIconClass} hover:text-positive!`}
            aria-label={`WhatsApp de ${member.full_name}`}
          >
            <MessageCircle className="h-[18px] w-[18px]" strokeWidth={1.75} />
          </a>
        )}
        {member.portfolio_url && (
          <a
            href={member.portfolio_url}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-auto inline-flex h-8 items-center gap-1.5 rounded-control px-2 text-meta font-medium text-fg-2 transition-colors hover:bg-raised hover:text-fg"
            aria-label={`Portfólio de ${member.full_name}`}
          >
            <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} />
            Portfólio
          </a>
        )}
      </div>
      )}
    </article>
  )
}

export default function CommunityPage() {
  const [members, setMembers] = useState<Member[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [filterArea, setFilterArea] = useState('Todos')
  const [filterLevel, setFilterLevel] = useState('Todos')
  const [showFilters, setShowFilters] = useState(false)
  const [updateModalOpen, setUpdateModalOpen] = useState(false)
  const [loadError, setLoadError] = useState(false)
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    let cancelled = false

    async function fetchMembers() {
      try {
        const { data, error } = await supabaseCommunity
          .from('community_members')
          .select(
            'id, full_name, city, uf, interest_area, linkedin_url, github_url, portfolio_url, whatsapp, job_title, experience_level, availability'
          )
          .order('created_at', { ascending: false })

        if (cancelled) return
        if (error || !data) {
          setLoadError(true)
        } else {
          setMembers(data)
        }
      } catch {
        if (!cancelled) setLoadError(true)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    fetchMembers()
    return () => { cancelled = true }
  }, [reloadKey])

  function retryLoad() {
    setLoadError(false)
    setLoading(true)
    setReloadKey((k) => k + 1)
  }

  const filtered = members.filter((m) => {
    const matchSearch =
      search === '' ||
      m.full_name.toLowerCase().includes(search.toLowerCase()) ||
      m.city.toLowerCase().includes(search.toLowerCase()) ||
      (m.job_title ?? '').toLowerCase().includes(search.toLowerCase())

    const matchArea = filterArea === 'Todos' || m.interest_area === filterArea
    const matchLevel = filterLevel === 'Todos' || m.experience_level === filterLevel

    return matchSearch && matchArea && matchLevel
  })

  const hasActiveFilters = filterArea !== 'Todos' || filterLevel !== 'Todos'

  return (
    <div className="min-h-screen pt-28 pb-20 md:pt-32 md:pb-24">
      <div className="mx-auto max-w-site px-4 md:px-8">
        {/* Header */}
        <header className="mb-10 grid gap-6 md:mb-12 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-12">
          <div className="max-w-2xl">
            <h1 className="text-h1 text-fg md:text-[44px] md:leading-[48px]">
              Nossa comunidade
              <span className="cursor-mark" aria-hidden="true" />
            </h1>
            <p className="mt-4 text-large text-fg-2">
              Conheça os membros que fazem parte do Café Bugado — desenvolvedores, designers e profissionais de tecnologia de todo o Brasil.
            </p>
            {!loading && members.length >= 50 && (
              <p className="mt-3 font-mono text-meta tabular-nums text-fg-3">
                {members.length} membros cadastrados
              </p>
            )}
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href="https://talentos.cafebugado.com.br/"
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClasses('primary', 'md')}
            >
              Quero fazer parte da comunidade
            </a>
            <button
              onClick={() => setUpdateModalOpen(true)}
              className={buttonClasses('outline', 'md')}
            >
              Atualizar meu perfil
            </button>
          </div>
        </header>

        {/* Search + Filters — só exibe com 50+ membros */}
        {members.length >= 50 && <div className="mb-8 space-y-3">
          <div className="flex gap-3">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-fg-3" strokeWidth={1.75} />
              <input
                type="text"
                placeholder="Buscar por nome, cidade, cargo..."
                aria-label="Buscar membros"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className={`${fieldClasses()} pl-10`}
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              aria-expanded={showFilters}
              className={`${buttonClasses('secondary', 'md')} ${
                showFilters || hasActiveFilters ? 'border-accent-ink/40! text-accent-ink!' : ''
              }`}
            >
              <Filter className="h-4 w-4" strokeWidth={1.75} />
              Filtros
              {hasActiveFilters && (
                <span className="h-1.5 w-1.5 rounded-full bg-accent-ink" aria-label="filtros ativos" />
              )}
            </button>
          </div>

          {showFilters && (
            <div className="flex flex-wrap gap-4 rounded-card border border-line bg-surface p-4 animate-rise">
              <div className="min-w-[200px] flex-1">
                <label htmlFor="filtro-area" className={`${labelClasses} mb-1.5 block`}>
                  Área de interesse
                </label>
                <select
                  id="filtro-area"
                  value={filterArea}
                  onChange={(e) => setFilterArea(e.target.value)}
                  className={fieldClasses()}
                >
                  {INTEREST_AREAS.map((a) => (
                    <option key={a} value={a}>{a}</option>
                  ))}
                </select>
              </div>
              <div className="min-w-[200px] flex-1">
                <label htmlFor="filtro-nivel" className={`${labelClasses} mb-1.5 block`}>
                  Nível de experiência
                </label>
                <select
                  id="filtro-nivel"
                  value={filterLevel}
                  onChange={(e) => setFilterLevel(e.target.value)}
                  className={fieldClasses()}
                >
                  {EXPERIENCE_LEVELS.map((l) => (
                    <option key={l} value={l}>{l}</option>
                  ))}
                </select>
              </div>
              {hasActiveFilters && (
                <div className="flex items-end">
                  <button
                    onClick={() => { setFilterArea('Todos'); setFilterLevel('Todos') }}
                    className={buttonClasses('ghost', 'md')}
                  >
                    Limpar filtros
                  </button>
                </div>
              )}
            </div>
          )}
        </div>}

        <UpdateProfileModal isOpen={updateModalOpen} onClose={() => setUpdateModalOpen(false)} />

        {/* Content */}
        {loading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" aria-busy="true" aria-label="Carregando membros">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="h-64 rounded-card border border-line bg-surface p-5 animate-pulse">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-raised" />
                  <div className="flex-1 space-y-2">
                    <div className="h-3.5 w-2/3 rounded-tag bg-raised" />
                    <div className="h-3 w-1/3 rounded-tag bg-raised" />
                  </div>
                </div>
                <div className="mt-6 space-y-3">
                  <div className="h-3 w-1/2 rounded-tag bg-raised" />
                  <div className="h-3 w-3/4 rounded-tag bg-raised" />
                </div>
              </div>
            ))}
          </div>
        ) : loadError ? (
          <div role="alert" className="rounded-card border border-dashed border-line-strong px-6 py-16 text-center">
            <AlertCircle className="mx-auto mb-3 h-6 w-6 text-fg-3" strokeWidth={1.5} aria-hidden="true" />
            <p className="text-body font-medium text-fg">Não foi possível carregar os membros</p>
            <p className="mt-1 text-sm text-fg-2">Verifique sua conexão e tente novamente</p>
            <button onClick={retryLoad} className={`${buttonClasses('secondary', 'sm')} mt-5`}>
              <RotateCw className="h-4 w-4" strokeWidth={1.75} />
              Tentar novamente
            </button>
          </div>
        ) : filtered.length === 0 ? (
          <div className="rounded-card border border-dashed border-line-strong px-6 py-16 text-center">
            <Users className="mx-auto mb-3 h-6 w-6 text-fg-3" strokeWidth={1.5} aria-hidden="true" />
            <p className="text-body font-medium text-fg">Nenhum membro encontrado</p>
            <p className="mt-1 text-sm text-fg-2">Tente ajustar os filtros ou a busca</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((member) => (
              <MemberCard key={member.id} member={member} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
