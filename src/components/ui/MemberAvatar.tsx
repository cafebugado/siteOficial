import { useState } from 'react'
import { getGithubAvatarUrl, getInitials } from '../../lib/member'

// sm: 48px, no card de /comunidade. lg: 96px, no perfil, sobre a faixa do topo.
const sizes = {
  sm: {
    img: 'h-12 w-12 shrink-0 rounded-full border border-line bg-raised object-cover',
    fallback:
      'grid h-12 w-12 shrink-0 select-none place-items-center rounded-full border border-line bg-raised text-base font-medium text-fg-2',
    loading: 'lazy' as const,
  },
  lg: {
    img: 'relative h-24 w-24 rounded-full border-4 border-surface bg-raised object-cover',
    fallback:
      'grid h-24 w-24 select-none place-items-center rounded-full border-4 border-surface bg-raised text-2xl font-medium text-fg-2',
    loading: undefined,
  },
}

interface MemberAvatarProps {
  name: string
  githubUrl: string | null
  size?: keyof typeof sizes
}

// Foto do GitHub do membro; sem GitHub ou se a imagem falhar, as iniciais.
export default function MemberAvatar({ name, githubUrl, size = 'sm' }: MemberAvatarProps) {
  const [imgError, setImgError] = useState(false)
  const avatarUrl = getGithubAvatarUrl(githubUrl)
  const s = sizes[size]

  if (avatarUrl && !imgError) {
    return (
      <img
        src={avatarUrl}
        alt={name}
        loading={s.loading}
        onError={() => setImgError(true)}
        className={s.img}
      />
    )
  }

  return <div className={s.fallback}>{getInitials(name)}</div>
}
