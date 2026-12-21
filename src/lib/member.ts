// Tipo e funções dos dados de membro, usados no card de /comunidade e no perfil /comunidade/$id

// Colunas lidas de community_members. A lista não lê `about`; o perfil lê.
export interface Member {
  id: string
  full_name: string
  city: string
  uf: string
  interest_area: string
  about?: string | null
  linkedin_url: string | null
  github_url: string | null
  portfolio_url: string | null
  whatsapp: string | null
  job_title: string | null
  experience_level: string | null
  availability: string | null
}

export function getInitials(name: string) {
  return name
    .split(' ')
    .slice(0, 2)
    .map((n) => n[0])
    .join('')
    .toUpperCase()
}

export function getGithubUsername(url: string | null): string | null {
  if (!url) return null
  try {
    const path = new URL(url).pathname.replace(/^\//, '').replace(/\/$/, '')
    return path.split('/')[0] || null
  } catch {
    return null
  }
}

// size: lado da foto em pixels. Sem ele, o GitHub manda 460x460.
export function getGithubAvatarUrl(url: string | null, size?: number): string | null {
  const username = getGithubUsername(url)
  if (!username) return null
  return `https://avatars.githubusercontent.com/${username}${size ? `?s=${size}` : ''}`
}

export function getWhatsappUrl(phone: string | null): string | null {
  if (!phone) return null
  const digits = phone.replace(/\D/g, '')
  return `https://wa.me/55${digits}`
}
