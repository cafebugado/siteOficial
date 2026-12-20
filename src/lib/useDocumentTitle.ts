import { useEffect } from 'react'

export const SITE_TITLE = 'Comunidade Café Bugado'

// Título da aba por página: "Eventos — Comunidade Café Bugado". Sem argumento, só o nome do site (home).
// Muda só a aba, o histórico e o que o Google lê; a prévia de link das redes vem das tags do index.html.
export function useDocumentTitle(page?: string) {
  useEffect(() => {
    document.title = page ? `${page} — ${SITE_TITLE}` : SITE_TITLE
  }, [page])
}
