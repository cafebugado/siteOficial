# Rotas do site — Café Bugado

Rotas, navegação e links externos do site oficial. O roteamento usa o **TanStack Router v1** com rotas definidas em código, em [src/main.tsx](src/main.tsx).

## Rotas

| Rota | Componente | O que mostra |
|---|---|---|
| `/` | [Home](src/pages/Home.tsx) | Hero (com o modal de canais) e "O que você encontra no Café Bugado" |
| `/eventos` | [EventsPage](src/pages/EventsPage.tsx) → [Events](src/components/home/Events.tsx) | Próximos eventos, lidos do Supabase |
| `/comunidade` | [CommunityPage](src/pages/CommunityPage.tsx) | Membros cadastrados, busca e filtros (a partir de 50 membros), modal "Atualizar meu perfil" |
| `/comunidade/$id` | [MemberProfile](src/pages/MemberProfile.tsx) | Perfil de um membro |
| `/contato` | [ContactPage](src/pages/ContactPage.tsx) → [Contact](src/components/home/Contact.tsx) | Canais de contato e formulário |
| qualquer outra | [NotFound](src/pages/NotFound.tsx) | Página 404 |

Todas as rotas, inclusive a 404, aparecem dentro do layout raiz (`RootLayout`), com header, rodapé e a barra inferior no celular.

### Estados de cada página

| Página | Estados |
|---|---|
| `/eventos` | carregando, erro, vazio, lista (até 9 eventos) e "Ver mais eventos" quando há mais |
| `/comunidade` | carregando, erro com "Tentar novamente", vazio ou sem resultado na busca, lista |
| `/comunidade/$id` | carregando, membro não encontrado, perfil |
| `/contato` | formulário, erros por campo, enviando; o resultado do envio aparece num toast |

## Como funciona

```tsx
// src/main.tsx (resumo)
const rootRoute = createRootRoute({ component: RootLayout });

const indexRoute = createRoute({ getParentRoute: () => rootRoute, path: '/', component: Home });
const eventosRoute = createRoute({ getParentRoute: () => rootRoute, path: '/eventos', component: EventsPage });
// ... contato, comunidade, comunidade/$id

// 404: rota "splat" — no TanStack Router v1 é `$`, não `*`
const notFoundRoute = createRoute({ getParentRoute: () => rootRoute, path: '$', component: NotFound });

const routeTree = rootRoute.addChildren([indexRoute, contatoRoute, eventosRoute, comunidadeRoute, membroRoute, notFoundRoute]);
const router = createRouter({ routeTree });
```

- **404:** a rota `$` captura qualquer caminho que nenhuma outra rota atendeu, inclusive caminhos com várias partes (`/a/b/c`, `/comunidade/abc/extra`). Rotas estáticas e com parâmetro têm prioridade sobre ela. Não troque `$` por `*`: o TanStack trata `*` como texto literal e cai no "Not Found" padrão.
- **Rolagem:** o componente `ScrollToTop` volta ao topo a cada mudança de rota.
- **Item ativo no menu:** `/` só fica ativo na página inicial. As outras rotas ficam ativas também nas subpáginas, então "Comunidade" continua destacado em `/comunidade/$id`.
- **Vercel:** o [vercel.json](vercel.json) entrega o `index.html` para qualquer caminho que não seja um arquivo, e o roteador resolve a rota no navegador:

```json
{
  "routes": [
    { "handle": "filesystem" },
    { "src": "/.*", "dest": "/index.html" }
  ]
}
```

## Navegação

Os itens vêm do array `navItems` em [Header.tsx](src/components/layout/Header.tsx).

| Item | Destino | Situação |
|---|---|---|
| Início | `/` | ativo |
| Eventos | `/eventos` | ativo |
| Desafios | — | "Em breve" |
| Blog | — | "Em breve" |
| Comunidade | `/comunidade` | ativo |
| Contato | `/contato` | ativo |

- **Desktop:** menu no header fixo. Os itens "Em breve" ficam em cinza com cadeado, têm `aria-disabled="true"`, não navegam e mostram a dica "Em breve" no hover ou no foco.
- **Celular:** barra flutuante na parte de baixo da tela, com ícone e nome de cada item. Os itens "Em breve" mostram a dica por 2 segundos ao toque.

### Rodapé

[Footer.tsx](src/components/layout/Footer.tsx), visível só no desktop (no celular aparecem apenas as redes e o ano):

- **Navegação:** Início, Eventos, Comunidade e Contato com link; Sobre e Blog como "Em breve".
- **Recursos:** Podcast (link externo); Artigos, Tutoriais, Newsletter e Vagas como "Em breve".
- **Contato:** o botão "Enviar mensagem" abre o modal de contato. Em `/contato`, ele rola até o formulário da página.

## Links externos

| Onde | Destino |
|---|---|
| Hero → "Entrar na Comunidade" | Modal com Discord, WhatsApp e Telegram |
| Hero → "Ver projetos da comunidade" | `https://eventos.cafebugado.com.br/` |
| Card de evento → "Ver evento" | `VITE_EVENTOS_BASE_URL` + `/eventos/{id}` |
| `/eventos` → "Ver mais eventos" | `VITE_EVENTOS_BASE_URL` + `/eventos` |
| `/comunidade` → "Quero fazer parte da comunidade" | `https://talentos.cafebugado.com.br/` |
| Rodapé e `/contato` | Redes sociais, e-mail e WhatsApp da comunidade |

## Adicionando uma rota

1. Crie a página em `src/pages/NomeDaPagina.tsx`. Siga o padrão de página do [STYLE_GUIDE.md](STYLE_GUIDE.md#cabeçalho-de-página): contêiner `max-w-site`, cabeçalho com `cursor-mark` e respiros `pt-28 md:pt-32 pb-20 md:pb-24`.
2. Em [src/main.tsx](src/main.tsx), crie a rota e inclua-a em `rootRoute.addChildren([...])`:

```tsx
import Desafios from './pages/Desafios.tsx';

const desafiosRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/desafios',
  component: Desafios,
});

const routeTree = rootRoute.addChildren([
  indexRoute, contatoRoute, eventosRoute, comunidadeRoute, membroRoute, desafiosRoute, notFoundRoute,
]);
```

3. No `navItems` do [Header.tsx](src/components/layout/Header.tsx), troque o `href` do item para a nova rota e remova o `badge: 'Em breve'`:

```tsx
{ name: 'Desafios', href: '/desafios', icon: Zap },
```

4. Se o item também aparece no rodapé como "Em breve", troque `href: null` pela rota em [Footer.tsx](src/components/layout/Footer.tsx).

## Arquivos fora das rotas

Estes arquivos existem, mas não estão ligados a nenhuma rota e usam os tokens visuais antigos: [App.tsx](src/App.tsx), [pages/Blog.tsx](src/pages/Blog.tsx), [pages/Challenges.tsx](src/pages/Challenges.tsx), [pages/Community.tsx](src/pages/Community.tsx), [pages/Events.tsx](src/pages/Events.tsx), [pages/ContactForm.tsx](src/pages/ContactForm.tsx), [components/home/Blog.tsx](src/components/home/Blog.tsx) e [components/home/Community.tsx](src/components/home/Community.tsx). Ao ativar um deles, migre o visual para os tokens atuais.

---

**Última atualização:** 2026-11-29
