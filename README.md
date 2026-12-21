# Café Bugado — Site Oficial

Site oficial da comunidade **Café Bugado**, um espaço para desenvolvedores, designers e entusiastas de tecnologia que querem aprender, compartilhar e crescer juntos — com muito café e zero formalidade.

---

## Tecnologias

| Camada | Tecnologia |
|---|---|
| Framework | React 19 + TypeScript 6 |
| Build | Vite 8 |
| Roteamento | TanStack Router v1 |
| Estilização | Tailwind CSS v4 (plugin `@tailwindcss/vite`, tokens no `@theme` de `src/index.css`) |
| Ícones | Lucide React 1 (ícones de marca em `src/components/ui/BrandIcons.tsx`) |
| Banco de dados | Supabase (eventos e membros da comunidade, somente leitura) |
| E-mail | Resend (função serverless em `api/contact.js`) |
| Notificações | Sonner |
| Validação | Zod |
| Deploy | Vercel |
| Gerenciador de pacotes | pnpm |

---

## Documentação do projeto

| Documento | Conteúdo |
|---|---|
| [STYLE_GUIDE.md](STYLE_GUIDE.md) | Direção visual, tokens de cor, tipografia, espaçamento, componentes, estados de tela e movimento |
| [ROTAS.md](ROTAS.md) | Rotas, navegação, links externos e como adicionar uma rota |
| [src/components/ui/README.md](src/components/ui/README.md) | Botões, classes de campo, modais, spinner e avatar de membro reutilizáveis, e o que revisar antes da produção |

---

## Estrutura do projeto

```
api/
└── contact.js                 # Envio de e-mail pelo Resend (formulário de contato e pedido de atualização de perfil)
src/
├── components/
│   ├── home/
│   │   ├── Hero.tsx           # Hero com terminal, mascote e modal de canais
│   │   ├── Features.tsx       # "O que você encontra no Café Bugado"
│   │   ├── Events.tsx         # Lista de eventos via Supabase (usada em /eventos)
│   │   └── Contact.tsx        # Canais de contato e formulário (usado em /contato)
│   ├── layout/
│   │   ├── RootLayout.tsx     # Layout de todas as rotas (header, rodapé, volta ao topo)
│   │   ├── Header.tsx         # Navegação desktop + barra inferior no celular
│   │   ├── Footer.tsx         # Rodapé, modal de contato e botão de voltar ao topo
│   │   └── ThemeToggle.tsx    # Alternância entre tema claro e escuro
│   └── ui/
│       ├── styles.ts          # Classes compartilhadas de botão e campo
│       ├── BrandIcons.tsx     # Ícones de GitHub, LinkedIn e Instagram (fora da lucide-react 1)
│       ├── LinkButton.tsx
│       ├── ContactForm.tsx    # Campos do formulário de contato (página /contato e modal)
│       ├── ContactModal.tsx
│       ├── UpdateProfileModal.tsx
│       ├── MemberAvatar.tsx   # Foto do GitHub ou iniciais do membro (card e perfil)
│       ├── Spinner.tsx        # Spinner dos botões de envio
│       └── index.ts
├── context/
│   ├── ThemeContext.tsx       # ThemeProvider: tema claro/escuro (salvo no localStorage)
│   └── theme.ts               # Contexto do tema e hook useTheme
├── lib/
│   ├── member.ts              # Funções dos dados de membro (avatar do GitHub, iniciais, WhatsApp)
│   ├── useDocumentTitle.ts    # Título da aba por página
│   ├── useContactForm.ts      # Estado, validação (Zod) e envio do formulário de contato
│   ├── supabase.ts            # Cliente Supabase — eventos
│   └── supabaseCommunity.ts   # Cliente Supabase — membros da comunidade
├── pages/
│   ├── Home.tsx               # /
│   ├── EventsPage.tsx         # /eventos
│   ├── CommunityPage.tsx      # /comunidade
│   ├── MemberProfile.tsx      # /comunidade/$id
│   ├── ContactPage.tsx        # /contato
│   └── NotFound.tsx           # 404
├── index.css                  # Tokens do Tailwind (@theme), variáveis de tema, foco e animações
└── main.tsx                   # Entry point + definição das rotas (só a home no JS principal; as outras páginas são carregadas por rota)
```

---

## Rotas

| Rota | Componente | Descrição |
|---|---|---|
| `/` | `Home` | Hero e "O que você encontra no Café Bugado" |
| `/eventos` | `EventsPage` | Próximos eventos da comunidade |
| `/comunidade` | `CommunityPage` | Membros cadastrados, com busca e filtros a partir de 50 membros |
| `/comunidade/$id` | `MemberProfile` | Perfil de um membro |
| `/contato` | `ContactPage` | Canais de contato e formulário |
| qualquer outra | `NotFound` | Página 404 (rota `$` do TanStack Router) |

Detalhes de navegação e links externos em [ROTAS.md](ROTAS.md).

---

## Visual

Neutros quentes em tom de café, nos temas claro e escuro, com o roxo do mascote como único destaque. O terminal do Hero e o cursor `▋` no fim dos títulos são a assinatura do site. As cores vêm de variáveis CSS em `src/index.css`, expostas como classes Tailwind pelo bloco `@theme` do mesmo arquivo (`bg-canvas`, `bg-surface`, `text-fg`, `text-fg-2`, `text-accent-ink`, `border-line`...), que já funcionam nos dois temas.

O Tailwind 4 usa recursos de CSS modernos, então o site exige Safari 16.4+, Chrome 111+ ou Firefox 128+.

Antes de criar ou alterar telas, leia o [STYLE_GUIDE.md](STYLE_GUIDE.md).

---

## Variáveis de ambiente

Copie o arquivo de exemplo e preencha os valores:

```bash
cp .env.example .env
```

```env
# Resend — envio de e-mails do formulário de contato
RESEND_API_KEY=sua_chave_aqui
CONTACT_TO_EMAIL=seu_email@gmail.com
CONTACT_FROM_EMAIL=Nome do Projeto <onboarding@resend.dev>

# Supabase — projeto agendas_eventos (somente leitura)
VITE_SUPABASE_URL=sua_url_aqui
VITE_SUPABASE_ANON_KEY=sua_chave_anon_aqui

# Supabase — projeto community_members (somente leitura)
VITE_SUPABASE_COMMUNITY_URL=sua_url_aqui
VITE_SUPABASE_COMMUNITY_ANON_KEY=sua_chave_anon_aqui

# URL base da plataforma de eventos
VITE_EVENTOS_BASE_URL=https://eventos.cafebugado.com.br
```

> Nunca commite o arquivo `.env`. Ele já está no `.gitignore`. As credenciais do Supabase são fornecidas pelo administrador do projeto.

---

## Integração de eventos (Supabase)

Os eventos são lidos do projeto **agendas_eventos** com a `anon key` (somente leitura). Nenhuma escrita é feita por esta aplicação.

### Tabelas consumidas

| Tabela | Descrição |
|---|---|
| `eventos` | Dados do evento: nome, data, horário, imagem, modalidade, cidade etc. |
| `tags` | Categorias dos eventos (nome e cor) |
| `evento_tags` | Relação N:N entre eventos e tags |

### Comportamento na página `/eventos`

- Exibe apenas eventos **futuros** (a partir de hoje), ordenados pela data mais próxima
- Mostra **9 eventos** por vez
- Selo na imagem do card: **Hoje** (em destaque) / **Amanhã** / **dia da semana** (para eventos em até 6 dias)
- Cada tag mostra um ponto com a cor cadastrada no banco
- Eventos sem tags recebem automaticamente a tag **Tech**
- Cada card abre `VITE_EVENTOS_BASE_URL/eventos/{id}`
- O botão "Ver mais eventos" abre `VITE_EVENTOS_BASE_URL/eventos`
- Estados de carregamento, erro e lista vazia

---

## Integração da comunidade (Supabase)

Os membros são lidos da tabela `community_members` do projeto **community_members**, também com a `anon key` e sem escrita.

- `/comunidade` lista os membros do mais recente para o mais antigo. Busca (nome, cidade, cargo) e filtros (área de interesse, nível) aparecem a partir de 50 membros.
- Se a leitura falhar, a página mostra um estado de erro com "Tentar novamente", separado do estado de lista vazia.
- O avatar vem do GitHub do membro. Sem GitHub, ou se a imagem falhar, aparecem as iniciais.
- "Quero fazer parte da comunidade" leva ao cadastro em `talentos.cafebugado.com.br`.
- "Atualizar meu perfil" não altera o banco: envia um pedido por e-mail via `/api/contact`, que a equipe aplica manualmente.

---

## Como rodar localmente

### Pré-requisitos

- Node.js 20.19+ (o CI usa Node 22)
- pnpm

### Instalação

```bash
pnpm install
```

### Desenvolvimento

```bash
pnpm dev
```

Acesse em `http://localhost:5173`.

> O envio de e-mail (`/api/contact`) é uma função serverless da Vercel e não roda no `pnpm dev`. Para testar o formulário localmente, use `vercel dev`.

### Build de produção

```bash
pnpm build
```

O build vai para `dist/`, que não é versionada (está no `.gitignore`); a Vercel gera o próprio build a cada deploy. O JS é dividido por rota: a home fica no arquivo principal, e cada outra página, o Supabase e o Zod ficam em arquivos separados. Se o build voltar a avisar de arquivo acima de 500 kB, procure um import no topo do `main.tsx` ou do layout que puxou uma página ou biblioteca pesada para o JS principal.

### Pré-visualização do build

```bash
pnpm preview
```

### Lint

```bash
pnpm lint
```

---

## CI/CD e fluxo de desenvolvimento

### Branches

| Branch | Finalidade |
|---|---|
| `prod` | Produção (deploy automático na Vercel) |
| `dev` | Desenvolvimento / homologação (preview na Vercel) |

### Fluxo de uma feature

```bash
# Partir sempre de dev atualizado
git checkout dev && git pull
git checkout -b feature/minha-feature

# Após desenvolver, validar localmente
pnpm lint && pnpm build

# Subir a branch e abrir PR para dev
git push -u origin feature/minha-feature
```

- PR para `dev` → gera preview na Vercel. Pode ser mesclado com squash.
- PR de `dev` para `prod` → deploy em produção. Veja [Subida para produção](#subida-para-produção).

### Subida para produção

Regras da branch `prod` no GitHub:

| Regra | Efeito |
|---|---|
| Pull request obrigatório | Ninguém faz push direto em `prod` |
| 1 aprovação | O autor não pode aprovar o próprio PR; precisa ser outra conta com acesso de escrita. Um push novo no PR derruba a aprovação |
| Métodos permitidos: merge commit e squash | Use **merge commit** (veja o passo 5) |
| Sem push forçado e sem apagar a branch | — |

Passo a passo:

```bash
# 1. Conferir que dev está verde (CI e Deploy do último commit)
git checkout dev && git pull
gh run list --branch dev --limit 2

# 2. Abrir o PR de dev para prod, listando na descrição o que entra
gh pr create --base prod --head dev --title "chore(release): leva dev para produção"

# 3. Esperar o CI e o deploy de preview do PR
gh pr checks <número> --watch

# 4. Pedir a aprovação a outra pessoa do time

# 5. Mesclar com merge commit
gh pr merge <número> --merge

# 6. Acompanhar o deploy de produção
gh run list --branch prod --limit 2
```

- **Por que merge commit:** ele leva os commits de `dev` para o histórico de `prod`. Com squash, `prod` recebe um commit novo que `dev` não conhece, e a subida seguinte aparece com conflitos falsos em vários arquivos, mesmo com o conteúdo igual.
- **Depois do merge:** o push em `prod` dispara o `deploy.yml` com `--prod`, e a Vercel aponta `cafebugado.com.br` para o novo deploy. Abra o site e confira as páginas principais.
- **Se alguém usar squash por engano:** antes da próxima subida, registre `prod` no histórico de `dev` sem mudar nenhum arquivo, e mescle esse PR em `dev` com merge commit:

```bash
git checkout -b chore/sincroniza-prod-em-dev origin/dev
git merge -s ours origin/prod -m "chore: sincroniza o histórico de prod em dev"
git push -u origin chore/sincroniza-prod-em-dev
gh pr create --base dev --title "chore: sincroniza o histórico de prod em dev"
gh pr merge <número> --merge
```

### Hotfix

```bash
git checkout prod && git pull
git checkout -b hotfix/descricao
# Corrigir e abrir PR para prod (mesmas regras: 1 aprovação, merge commit)
# Depois do merge, levar a correção para dev:
gh pr create --base dev --head prod --title "chore: leva o hotfix de prod para dev"
gh pr merge <número> --merge
```

### Workflows GitHub Actions

| Workflow | Gatilho | O que faz |
|---|---|---|
| `ci.yml` | Push/PR em `dev` e `prod` | `pnpm install`, lint, build |
| `deploy.yml` | Push em `dev` ou `prod` | Deploy na Vercel (preview ou produção) |

### Secrets obrigatórias (GitHub → Settings → Secrets)

- `VERCEL_TOKEN`
- `VERCEL_ORG_ID`
- `VERCEL_PROJECT_ID`

---

## Comunidade

Entre pelo canal que preferir:

- [Discord](https://discord.gg/vm4DgYpz2m)
- [WhatsApp](https://chat.whatsapp.com/C5hik5kZQuc5JoJlK2l733)
- [Instagram](https://www.instagram.com/comunidadecafebugado/)
- [Telegram](https://t.me/jornadati/58)
- [LinkedIn](https://www.linkedin.com/company/cafebugado)
- [GitHub](https://github.com/cafebugado)
- [E-mail](mailto:comunidade.cafebugado@gmail.com)
