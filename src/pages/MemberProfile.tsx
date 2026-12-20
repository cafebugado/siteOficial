import { useEffect, useState } from 'react'
import { useParams, Link } from '@tanstack/react-router'
import {
  Globe,
  MapPin,
  Briefcase,
  MessageCircle,
  ArrowLeft,
  ExternalLink,
  UserX,
} from 'lucide-react'
import { Github, Linkedin } from '../components/ui/BrandIcons'
import { supabaseCommunity } from '../lib/supabaseCommunity'
import { buttonClasses } from '../components/ui/styles'

interface Member {
  id: string
  full_name: string
  city: string
  uf: string
  interest_area: string
  about: string | null
  linkedin_url: string | null
  github_url: string | null
  portfolio_url: string | null
  whatsapp: string | null
  job_title: string | null
  experience_level: string | null
  availability: string | null
}

function getGithubUsername(url: string | null): string | null {
  if (!url) return null
  try {
    const path = new URL(url).pathname.replace(/^\//, '').replace(/\/$/, '')
    return path.split('/')[0] || null
  } catch {
    return null
  }
}

function getGithubAvatarUrl(url: string | null): string | null {
  const username = getGithubUsername(url)
  return username ? `https://avatars.githubusercontent.com/${username}` : null
}

function getWhatsappUrl(phone: string | null): string | null {
  if (!phone) return null
  const digits = phone.replace(/\D/g, '')
  return `https://wa.me/55${digits}`
}

function availabilityStyle(availability: string | null) {
  if (availability === 'Disponível para trabalho')
    return 'bg-positive/10 text-positive'
  if (availability === 'Aberto a oportunidades')
    return 'bg-warning/10 text-warning'
  return 'bg-raised text-fg-2'
}

function Avatar({ member }: { member: Member }) {
  const [imgError, setImgError] = useState(false)
  const avatarUrl = getGithubAvatarUrl(member.github_url)

  if (avatarUrl && !imgError) {
    return (
      <img
        src={avatarUrl}
        alt={member.full_name}
        onError={() => setImgError(true)}
        className="relative h-24 w-24 rounded-full border-4 border-surface bg-raised object-cover"
      />
    )
  }

  const initials = member.full_name
    .split(' ')
    .slice(0, 2)
    .map((n) => n[0])
    .join('')
    .toUpperCase()

  return (
    <div className="grid h-24 w-24 select-none place-items-center rounded-full border-4 border-surface bg-raised text-2xl font-medium text-fg-2">
      {initials}
    </div>
  )
}

function InfoCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1 rounded-control border border-line bg-canvas p-4">
      <span className="text-meta text-fg-3">{label}</span>
      <span className="text-body font-medium text-fg">{value}</span>
    </div>
  )
}

const backLinkClass =
  'inline-flex h-9 items-center gap-2 rounded-control text-sm text-fg-2 transition-colors hover:text-fg'

export default function MemberProfile() {
  const { id } = useParams({ strict: false }) as { id: string }
  const [member, setMember] = useState<Member | null>(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    async function fetchMember() {
      const { data, error } = await supabaseCommunity
        .from('community_members')
        .select(
          'id, full_name, city, uf, interest_area, about, linkedin_url, github_url, portfolio_url, whatsapp, job_title, experience_level, availability'
        )
        .eq('id', id)
        .single()

      if (error || !data) {
        setNotFound(true)
      } else {
        setMember(data)
      }
      setLoading(false)
    }

    if (id) fetchMember()
  }, [id])

  if (loading) {
    return (
      <div className="min-h-screen pt-28 pb-20 md:pt-32 md:pb-24">
        <div className="mx-auto max-w-3xl space-y-6 px-4 md:px-8" aria-busy="true" aria-label="Carregando perfil">
          <div className="h-9 w-48 rounded-control bg-raised animate-pulse" />
          <div className="h-64 rounded-panel border border-line bg-surface animate-pulse" />
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-[74px] rounded-control border border-line bg-surface animate-pulse" />
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (notFound || !member) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 pt-28 pb-20 text-center">
        <UserX className="h-8 w-8 text-fg-3" strokeWidth={1.5} aria-hidden="true" />
        <p className="text-h3 text-fg">Membro não encontrado</p>
        <Link to="/comunidade" className={buttonClasses('outline', 'md')}>
          <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
          Voltar para a comunidade
        </Link>
      </div>
    )
  }

  const whatsappUrl = getWhatsappUrl(member.whatsapp)
  const socialButtonClass = buttonClasses('secondary', 'sm')

  return (
    <div className="min-h-screen pt-24 pb-20 md:pt-28 md:pb-24">
      <div className="mx-auto max-w-3xl px-4 md:px-8">

        {/* Voltar */}
        <Link to="/comunidade" className={`${backLinkClass} mb-6`}>
          <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
          Voltar para a comunidade
        </Link>

        {/* Hero do perfil */}
        <div className="relative mb-6 overflow-hidden rounded-panel border border-line bg-surface shadow-soft dark:shadow-none animate-rise">
          {/* Faixa superior */}
          <div className="h-24 border-b border-line bg-raised" />

          {/* Avatar sobreposto */}
          <div className="px-6 pb-6">
            <div className="-mt-12 mb-4">
              <Avatar member={member} />
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0">
                <h1 className="text-h2 text-fg md:text-[32px] md:leading-[40px]">
                  {member.full_name}
                  <span className="cursor-mark" aria-hidden="true" />
                </h1>
                {member.job_title && (
                  <p className="mt-2 flex items-center gap-2 text-body text-fg-2">
                    <Briefcase className="h-4 w-4 shrink-0 text-fg-3" strokeWidth={1.75} />
                    {member.job_title}
                  </p>
                )}
                <p className="mt-1 flex items-center gap-2 text-body text-fg-2">
                  <MapPin className="h-4 w-4 shrink-0 text-fg-3" strokeWidth={1.75} />
                  {member.city}, {member.uf}
                </p>
              </div>

              {/* Disponibilidade */}
              {member.availability && (
                <span className={`self-start whitespace-nowrap rounded-tag px-2.5 py-1 text-sm font-medium ${availabilityStyle(member.availability)}`}>
                  {member.availability}
                </span>
              )}
            </div>

            {/* Links sociais */}
            {(member.linkedin_url || member.github_url || whatsappUrl || member.portfolio_url) && (
              <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-line pt-6">
                {member.linkedin_url && (
                  <a href={member.linkedin_url} target="_blank" rel="noopener noreferrer" className={socialButtonClass}>
                    <Linkedin className="h-4 w-4" strokeWidth={1.75} />
                    LinkedIn
                  </a>
                )}
                {member.github_url && (
                  <a href={member.github_url} target="_blank" rel="noopener noreferrer" className={socialButtonClass}>
                    <Github className="h-4 w-4" strokeWidth={1.75} />
                    GitHub
                  </a>
                )}
                {whatsappUrl && (
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={socialButtonClass}>
                    <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
                    WhatsApp
                  </a>
                )}
                {member.portfolio_url && (
                  <a href={member.portfolio_url} target="_blank" rel="noopener noreferrer" className={socialButtonClass}>
                    <Globe className="h-4 w-4" strokeWidth={1.75} />
                    Portfólio
                    <ExternalLink className="h-3.5 w-3.5 text-fg-3" strokeWidth={1.75} />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Sobre */}
        {member.about && (
          <section className="mb-6 rounded-card border border-line bg-surface p-6 shadow-soft dark:shadow-none">
            <h2 className="mb-3 text-sm font-medium text-fg-3">
              Sobre
            </h2>
            <p className="whitespace-pre-line text-body leading-7 text-fg">
              {member.about}
            </p>
          </section>
        )}

        {/* Informações profissionais */}
        <section className="rounded-card border border-line bg-surface p-6 shadow-soft dark:shadow-none">
          <h2 className="mb-4 text-sm font-medium text-fg-3">
            Informações profissionais
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <InfoCard label="Área de interesse" value={member.interest_area} />
            {member.experience_level && (
              <InfoCard label="Nível de experiência" value={member.experience_level} />
            )}
            {member.job_title && (
              <InfoCard label="Cargo atual" value={member.job_title} />
            )}
            <InfoCard label="Localização" value={`${member.city}, ${member.uf}`} />
            {member.availability && (
              <InfoCard label="Disponibilidade" value={member.availability} />
            )}
          </div>
        </section>

      </div>
    </div>
  )
}
