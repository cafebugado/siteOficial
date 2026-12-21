# Rotas do site — Café Bugado

Rotas, navegação e links externos do site oficial. O roteamento usa o **TanStack Router v1** com rotas definidas em código, em [src/main.tsx](src/main.tsx).

## Rotas

| Rota | Componente | O que mostra | Título da aba |
|---|---|---|---|
| `/` | [Home](src/pages/Home.tsx) | Hero (com o modal de canais) e "O que você encontra no Café Bugado" | Comunidade Café Bugado |
| `/eventos` | [EventsPage](src/pages/EventsPage.tsx) → [Events](src/components/home/Events.tsx) | Próximos eventos, lidos do Supabase | Eventos — Comunidade Café Bugado |
| `/comunidade` | [CommunityPage](src/pages/CommunityPage.tsx) | Membros cadastrados, busca e filtros (a partir de 50 membros), modal "Atualizar meu perfil" | Comunidade — Comunidade Café Bugado |
| `/comunidade/$id` | [MemberProfile](src/pages/MemberProfile.tsx) | Perfil de um membro | {nome do membro} — Comunidade Café Bugado ("Perfil" enquanto carrega; "Membro não encontrado" se não existir) |
| `/contato` | [ContactPage](src/pages/ContactPage.tsx) → [Contact](src/components/home/Contact.tsx) | Canais de contato e formulário | Contato — Comunidade Café Bugado |
| qualquer outra | [NotFound](src/pages/NotFound.tsx) | Página 404 | Página não encontrada — Comunidade Café Bugado |

Todas as rotas, inclusive a 404, aparecem dentro do layout raiz ([RootLayout](src/components/layout/RootLayout.tsx)), com header, rodapé e a barra inferior no celular.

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

// A home entra no JS principal
const indexRoute = createRoute({ getParentRoute: () => rootRoute, path: '/', component: Home });

// As outras páginas são baixadas só quando a rota é aberta
const eventosRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/eventos',
  component: lazyRouteComponent(() => import('./pages/EventsPage.tsx')),
});
// ... contato, comunidade, comunidade/$id

// 404: rota "splat" — no TanStack Router v1 é `$`, não `*`
const notFoundRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '$',
  component: lazyRouteComponent(() => import('./pages/NotFound.tsx')),
});

const routeTree = rootRoute.addChildren([indexRoute, contatoRoute, eventosRoute, comunidadeRoute, membroRoute, notFoundRoute]);
const router = createRouter({ routeTree, defaultPreload: 'intent' });
```

- **JS por rota:** só a home está no JS principal. Cada outra página é um arquivo separado (`lazyRouteComponent`), baixado quando a rota é aberta. Com `defaultPreload: 'intent'`, o `<Link>` do TanStack já baixa a página quando o mouse passa por cima ou o link recebe toque ou foco, então a navegação não espera. Abrir a rota direto pelo endereço baixa o arquivo dela no primeiro carregamento.
- **Supabase e Zod fora do JS principal:** o Supabase só é usado por `/eventos`, `/comunidade` e `/comunidade/$id`, e o Zod pelos formulários, então os dois só são baixados nessas páginas. O modal de contato do rodapé também é carregado só quando alguém vai abri-lo (ao passar o mouse, focar ou clicar em "Enviar mensagem").
- **Título da aba:** cada página chama `useDocumentTitle('Nome')`, de [src/lib/useDocumentTitle.ts](src/lib/useDocumentTitle.ts), que monta "Nome — Comunidade Café Bugado"; a home chama sem argumento e fica só com "Comunidade Café Bugado". O título muda também na navegação pelo menu e no botão de voltar do navegador.
- **Prévia de link:** as tags `og:*` e `twitter:*` ficam no [index.html](index.html) e valem para todas as rotas, porque WhatsApp, Discord, LinkedIn e X leem o HTML sem rodar o JS. A imagem é [public/og-image.jpg](public/og-image.jpg) (1200×630, o logo completo sobre fundo branco). O título por página não aparece na prévia; para isso seria preciso gerar o HTML de cada rota no servidor.
- **404:** a rota `$` captura qualquer caminho que nenhuma outra rota atendeu, inclusive caminhos com várias partes (`/a/b/c`, `/comunidade/abc/extra`). Rotas estáticas e com parâmetro têm prioridade sobre ela. Não troque `$` por `*`: o TanStack trata `*` como texto literal e cai no "Not Found" padrão.
- **Rolagem:** o componente `ScrollToTop`, dentro do `RootLayout`, volta ao topo a cada mudança de rota.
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

## Página da comunidade

Duas rotas leem a tabela `community_members` pelo cliente `supabaseCommunity` ([src/lib/supabaseCommunity.ts](src/lib/supabaseCommunity.ts)), que usa as variáveis `VITE_SUPABASE_COMMUNITY_URL` e `VITE_SUPABASE_COMMUNITY_ANON_KEY`. As duas só leem; nada é gravado no banco pelo site.

### `/comunidade` — lista de membros

[CommunityPage.tsx](src/pages/CommunityPage.tsx)

- **Dados:** todos os membros, do cadastro mais recente para o mais antigo. Campos lidos: `id`, `full_name`, `city`, `uf`, `interest_area`, `job_title`, `experience_level`, `availability`, `linkedin_url`, `github_url`, `portfolio_url` e `whatsapp`.
- **Cabeçalho:** título "Nossa comunidade" e dois botões:
  - "Quero fazer parte da comunidade" abre `https://talentos.cafebugado.com.br/` em nova aba;
  - "Atualizar meu perfil" abre o [UpdateProfileModal](src/components/ui/UpdateProfileModal.tsx).
- **Busca e filtros:** só aparecem a partir de **50 membros**, junto com o contador "N membros cadastrados".
  - A busca procura em nome, cidade e cargo, sem diferenciar maiúsculas.
  - O filtro de área usa a lista `INTEREST_AREAS` (Front-end, Back-end, Full Stack, Mobile, UI/UX, DevOps, QA, Dados, IA, Segurança, Outro).
  - O filtro de nível usa `EXPERIENCE_LEVELS` (Iniciante, Júnior, Pleno, Sênior, Estudante, Transição de carreira).
  - Um ponto roxo no botão "Filtros" indica que há filtro ativo.
- **Card do membro:** clicar ou tocar em qualquer ponto do card abre `/comunidade/$id`. O único link para o perfil é o nome, esticado sobre o card; as redes ficam acima dele (veja o [card de membro](src/components/ui/README.md#card-de-membro-membercard)).
  - O avatar é o [MemberAvatar](src/components/ui/MemberAvatar.tsx) em 48px: a foto do GitHub (`avatars.githubusercontent.com/{usuário}`, tirado de `github_url`); sem GitHub, ou se a imagem falhar, as iniciais do nome.
  - A linha de links (LinkedIn, GitHub, WhatsApp, portfólio) só aparece quando o membro tem pelo menos um. O WhatsApp vira `https://wa.me/55{números}`, montado por `getWhatsappUrl` de [src/lib/member.ts](src/lib/member.ts).
- **Estados:**

| Estado | Quando | O que aparece |
|---|---|---|
| Carregando | enquanto a consulta não volta | 8 cards de esqueleto (`aria-busy`) |
| Erro | o Supabase devolve erro ou a rede falha | "Não foi possível carregar os membros" e o botão "Tentar novamente", que repete a consulta (`role="alert"`) |
| Vazio | a lista vem vazia ou a busca e os filtros não encontram ninguém | "Nenhum membro encontrado" |
| Lista | há membros | grade de 1 a 4 colunas, conforme a largura da tela |

Com a rede fora do ar, o erro leva alguns segundos para aparecer, porque o cliente do Supabase tenta de novo antes de desistir. Não trate falha de carregamento como lista vazia: são estados diferentes.

### `/comunidade/$id` — perfil do membro

[MemberProfile.tsx](src/pages/MemberProfile.tsx)

- **Dados:** um membro pelo `id` da URL (`.eq('id', id).single()`), com os mesmos campos da lista e mais o `about`.
- **Conteúdo:**
  - link "Voltar para a comunidade";
  - avatar ([MemberAvatar](src/components/ui/MemberAvatar.tsx) em 96px, `size="lg"`), nome, cargo, cidade e UF;
  - selo de disponibilidade: verde para "Disponível para trabalho", âmbar para "Aberto a oportunidades", neutro para os demais valores;
  - botões de LinkedIn, GitHub, WhatsApp e portfólio, quando existem (o WhatsApp usa o mesmo `getWhatsappUrl` da lista);
  - seção "Sobre", só quando há `about`;
  - "Informações profissionais": área de interesse, nível, cargo, localização e disponibilidade.
- **Estados:** carregando (esqueleto); membro não encontrado, com o botão "Voltar para a comunidade"; perfil. Um `id` inexistente e uma falha na consulta caem no mesmo estado de "não encontrado".
- **Menu:** "Comunidade" continua destacado nesta rota.
- **404:** `/comunidade/abc/extra` (mais de um nível) não é perfil; vai para a página 404.

### Modal "Atualizar meu perfil"

[UpdateProfileModal.tsx](src/components/ui/UpdateProfileModal.tsx) não altera o banco. Ele monta um pedido de atualização e o envia por e-mail pela rota `/api/contact` (Resend), com o assunto "[Contato] Atualizar perfil de {nome}". A equipe aplica a mudança manualmente.

1. **Identificação:** nome e e-mail, validados com Zod.
2. **Seleção:** quais campos mudar (nome, cidade, UF, cargo, área, nível, disponibilidade, LinkedIn, GitHub, portfólio, WhatsApp). Pelo menos um é obrigatório.
3. **Novos valores:** um campo para cada item escolhido; todos precisam estar preenchidos.
4. **Concluído:** tela de confirmação. Erros de envio aparecem num toast.

Como `/api/contact` é uma função da Vercel, o envio não funciona no `pnpm dev`; para testar localmente, use `vercel dev`.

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

## Rotas em produção

O caminho de `dev` até `prod` (PR, aprovação e merge commit) está no README, em [Subida para produção](README.md#subida-para-produção). O que muda para as rotas:

- **`dev` e `prod` usam a mesma configuração.** As duas branches têm o mesmo `vercel.json`. Uma rota que funciona no preview de `dev` funciona igual em `cafebugado.com.br`.
- **Toda rota responde HTTP 200.** O `vercel.json` entrega o `index.html` para qualquer caminho que não seja arquivo, inclusive os que caem na 404. A página "não encontrada" é desenhada pelo roteador no navegador, sem status 404 do servidor.
- **`/api/contact` é exceção.** É a função serverless do formulário de contato ([api/contact.js](api/contact.js)). A Vercel a atende no passo `"handle": "filesystem"`, antes da regra que manda tudo para o `index.html`, então ela não passa pelo roteador. Só aceita `POST`.
- **Arquivo inexistente também recebe o `index.html`.** Um caminho como `/assets/arquivo-antigo.js` responde HTML com status 200, e não 404.
- **Cache longo nos arquivos estáticos.** As primeiras regras do `vercel.json` só acrescentam o cabeçalho `cache-control` (`"continue": true`) e não mudam o roteamento:
  - `/assets/*` e `/fonts/*`: `max-age` de 1 ano com `immutable`. O navegador nem pergunta de novo ao servidor. Os arquivos de `/assets` têm hash no nome, gerado pelo Vite; os de `/fonts` não têm, então **ao trocar uma fonte, mude o nome do arquivo**, senão quem já visitou o site continua com a antiga por até 1 ano.
  - Logos, favicon e `og-image.jpg`: 1 dia, com mais 7 dias de `stale-while-revalidate`. Ao trocar uma dessas imagens, quem já visitou pode ver a antiga por até 1 dia.
  - `index.html`, rotas, `robots.txt`, `sitemap.xml` e `/api/contact` continuam com o padrão da Vercel (`max-age=0`), para cada deploy aparecer na hora.
  - Um arquivo antigo de `/assets` que não existe mais também leva o cache de 1 ano junto com o HTML da regra acima. Não faz diferença na prática: o `index.html` novo sempre aponta para nomes novos.
- **`robots.txt` e `sitemap.xml`:** ficam em [public/robots.txt](public/robots.txt) e [public/sitemap.xml](public/sitemap.xml) e são servidos como arquivos, antes da regra do `index.html`. O `robots.txt` libera o site inteiro para buscadores, bloqueia `/api/` e aponta para o sitemap. O sitemap lista só as páginas fixas (`/`, `/eventos`, `/comunidade` e `/contato`). Os perfis de membro (`/comunidade/$id`) ficam de fora de propósito: listá-los incentivaria a indexação de dados pessoais, e os buscadores ainda podem encontrá-los pelos links de `/comunidade`. A 404 também não entra.

Depois de cada subida, abra direto pelo endereço (sem navegar pelo menu) as rotas que mudaram em https://cafebugado.com.br, incluindo uma de membro (`/comunidade/{id}`) e um caminho inexistente, para conferir a 404.

## Adicionando uma rota

1. Crie a página em `src/pages/NomeDaPagina.tsx`. Siga o padrão de página do [STYLE_GUIDE.md](STYLE_GUIDE.md#cabeçalho-de-página): contêiner `max-w-site`, cabeçalho com `cursor-mark` e respiros `pt-28 md:pt-32 pb-20 md:pb-24`. Use as classes e os tokens do Tailwind 4: não existe `tailwind.config.js`, e um token novo (cor, raio, sombra) entra no `@theme` de [src/index.css](src/index.css), como explica a seção [Tailwind 4](STYLE_GUIDE.md#tailwind-4) do STYLE_GUIDE.
2. Em [src/main.tsx](src/main.tsx), crie a rota com `lazyRouteComponent`, para a página ficar num arquivo separado, e inclua-a em `rootRoute.addChildren([...])`. Não importe a página no topo do `main.tsx`: isso a colocaria de volta no JS principal.

```tsx
const desafiosRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/desafios',
  component: lazyRouteComponent(() => import('./pages/Desafios.tsx')),
});

const routeTree = rootRoute.addChildren([
  indexRoute, contatoRoute, eventosRoute, comunidadeRoute, membroRoute, desafiosRoute, notFoundRoute,
]);
```

3. Na página, chame `useDocumentTitle('Desafios')` no começo do componente, antes de qualquer `return`, e acrescente a linha na tabela de [Rotas](#rotas) com o título.
4. No `navItems` do [Header.tsx](src/components/layout/Header.tsx), troque o `href` do item para a nova rota e remova o `badge: 'Em breve'`:

```tsx
{ name: 'Desafios', href: '/desafios', icon: Zap },
```

5. Se o item também aparece no rodapé como "Em breve", troque `href: null` pela rota em [Footer.tsx](src/components/layout/Footer.tsx).
6. Se a rota for uma página fixa, acrescente um `<url><loc>https://cafebugado.com.br/desafios</loc></url>` em [public/sitemap.xml](public/sitemap.xml).
7. Atualize a tabela de [Rotas](#rotas) deste arquivo. No preview do PR, abra a rota nova direto pelo endereço e recarregue a página: ela deve abrir, e não cair na 404. Depois da subida para `prod`, repita em https://cafebugado.com.br.

---

**Última atualização:** 2026-12-20
