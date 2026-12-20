// Funções dos dados de membro, usadas no card de /comunidade e no perfil /comunidade/$id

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

export function getGithubAvatarUrl(url: string | null): string | null {
  const username = getGithubUsername(url)
  return username ? `https://avatars.githubusercontent.com/${username}` : null
}

export function getWhatsappUrl(phone: string | null): string | null {
  if (!phone) return null
  const digits = phone.replace(/\D/g, '')
  return `https://wa.me/55${digits}`
}
