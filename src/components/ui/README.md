# Componentes de UI — Café Bugado

Componentes e classes reutilizáveis da interface. As regras visuais completas (cores, tipografia, espaçamento, estados) estão no [STYLE_GUIDE.md](../../../STYLE_GUIDE.md).

## Importação

O projeto não tem alias `@/`. Importe pelo caminho relativo:

```tsx
// em src/pages/
import { LinkButton, buttonClasses } from '../components/ui';

// em src/components/home/ ou src/components/layout/
import { LinkButton, Spinner, buttonClasses } from '../ui';

// fora do index; importe direto do arquivo
import UpdateProfileModal from '../components/ui/UpdateProfileModal';
const ContactModal = lazy(() => import('../ui/ContactModal')); // carregado sob demanda, como no rodapé
import MemberAvatar from '../components/ui/MemberAvatar';
import { Github, Linkedin } from '../components/ui/BrandIcons';
```

## O que existe aqui

| Arquivo | Exporta | Para quê |
|---|---|---|
| [styles.ts](styles.ts) | `buttonClasses`, `fieldClasses`, `labelClasses`, `fieldErrorClasses` | Classes de botão e de campo usadas em todas as telas |
| [LinkButton.tsx](LinkButton.tsx) | `LinkButton` | Link `<a>` com aparência de botão |
| [BrandIcons.tsx](BrandIcons.tsx) | `Github`, `Linkedin`, `Instagram` | Ícones de marca que a lucide-react 1 removeu; mesmo desenho e mesmas props dos ícones do Lucide. Importe direto do arquivo |
| [Spinner.tsx](Spinner.tsx) | `Spinner` | Spinner de 16px dos botões de envio; herda a cor do texto do botão |
| [ContactForm.tsx](ContactForm.tsx) | `ContactForm` (default) | Campos do formulário de contato, usados na página `/contato` e no modal |
| [ContactModal.tsx](ContactModal.tsx) | `ContactModal` | Formulário de contato em modal (aberto pelo rodapé) |
| [UpdateProfileModal.tsx](UpdateProfileModal.tsx) | `UpdateProfileModal` (default) | Pedido de atualização de perfil em três passos (página da comunidade) |
| [MemberAvatar.tsx](MemberAvatar.tsx) | `MemberAvatar` (default) | Foto do GitHub do membro ou as iniciais, em 48px (card) ou 96px (perfil) |
| [index.ts](index.ts) | tudo acima, menos `BrandIcons`, `ContactForm`, `ContactModal`, `UpdateProfileModal` e `MemberAvatar` | Ponto de importação |

Fora desta pasta, o [card de membro](#card-de-membro-membercard) é um componente local da página da comunidade.

## Classes compartilhadas (`styles.ts`)

Use estas funções sempre que um elemento precisar parecer botão ou campo, seja um `<button>`, um `<a>`, um `Link` do TanStack, um `<label>`. Assim todas as telas têm as mesmas medidas.

### `buttonClasses(variant?, size?)`

```tsx
<a href="https://talentos.cafebugado.com.br/" className={buttonClasses('primary', 'md')}>
  Quero fazer parte da comunidade
</a>

<Link to="/comunidade" className={buttonClasses('outline', 'md')}>
  Voltar para a comunidade
</Link>

// classes extras vão depois
<button className={`${buttonClasses('primary', 'md')} mt-2 w-full`}>Continuar</button>
```

| Variante | Aparência | Quando usar |
|---|---|---|
| `primary` (padrão) | roxo sólido, texto branco | Uma ação principal por tela ou seção |
| `secondary` | superfície elevada com borda fina | Ações de apoio, "Fechar", links sociais |
| `outline` | transparente com borda | Ação secundária ao lado da principal |
| `ghost` | sem fundo | Ações discretas, como "Limpar filtros" |
| `danger` | vermelho, texto branco | Ações destrutivas |

| Tamanho | Altura |
|---|---|
| `sm` | 36px |
| `md` (padrão) | 44px |
| `lg` | 48px |

Todas as variantes já trazem raio de 10px, hover por cor, redução leve ao pressionar e estilo de `disabled`.

- **Transição:** a base usa `transition-[background-color,border-color,color,scale]`. No Tailwind 4, `active:scale-[0.98]` mexe na propriedade CSS `scale`, não em `transform`, por isso ela aparece na lista. Ao criar uma variante com `translate-*` ou `rotate-*`, acrescente `translate` ou `rotate` à transição.
- **Hover:** no Tailwind 4, `hover:` só vale em dispositivos com mouse. No celular, a cor de hover não fica presa depois do toque; o retorno ao toque vem do `active:scale`.

### `fieldClasses(hasError?)`, `labelClasses`, `fieldErrorClasses`

```tsx
<div className="flex flex-col gap-1.5">
  <label htmlFor="contato-name" className={labelClasses}>Nome</label>
  <input
    id="contato-name"
    name="name"
    placeholder="Seu nome"
    aria-invalid={!!errors.name}
    className={fieldClasses(!!errors.name)}
  />
  {errors.name && <span className={fieldErrorClasses}>{errors.name}</span>}
</div>
```

- `fieldClasses` serve para `input`, `select` e `textarea`. No `textarea`, acrescente `h-auto resize-none py-3`.
- Com `hasError = true`, a borda e o anel de foco ficam vermelhos.
- O foco é mostrado pelo anel (`focus:ring-2`) e pela borda. O contorno global de `:focus-visible` é desligado com `focus:outline-hidden focus-visible:outline-hidden`; no Tailwind 4, `outline-none` é outra coisa (ver [Personalização](#personalização)).
- Todo campo precisa de um rótulo visível ligado por `htmlFor`/`id`.

## `LinkButton`

```tsx
<LinkButton href="https://eventos.cafebugado.com.br/" variant="outline" size="lg" external>
  Ver projetos da comunidade
  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
</LinkButton>
```

| Prop | Tipo | Padrão |
|---|---|---|
| `variant` | `'primary' \| 'secondary' \| 'outline' \| 'ghost' \| 'danger'` | `'primary'` |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` |
| `fullWidth` | `boolean` | `false` |
| `external` | `boolean` — acrescenta `target="_blank"` e `rel="noopener noreferrer"` | `false` |
| demais | todas as props nativas de `<a>` | — |

`LinkButton` gera um `<a>` comum, que recarrega a página. Para navegar entre rotas internas sem recarregar, use o `Link` do TanStack Router com `buttonClasses`.

## `ContactForm`

```tsx
import ContactForm from '../ui/ContactForm';
import { useContactForm } from '../../lib/useContactForm';

const contactForm = useContactForm(() => toast.success('Mensagem enviada com sucesso! Retornaremos em breve.'));

<ContactForm state={contactForm} idPrefix="contato" messageRows={5} />
```

O mesmo formulário (nome, email, assunto e mensagem) da página [/contato](../home/Contact.tsx) e do `ContactModal`. A lógica fica no hook [useContactForm](../../lib/useContactForm.ts): validação com Zod, envio para `/api/contact` (Resend) e erros em toast. Depois de um envio aceito, o hook limpa o formulário e chama a função passada; cada tela decide o que mostrar (a página, um toast; o modal, a tela de agradecimento).

| Prop | Tipo | Para quê |
|---|---|---|
| `state` | retorno de `useContactForm` | Valores, erros e envio |
| `idPrefix` | `string` | Prefixo dos ids dos campos (`contato-name`, `modal-name`…), para não repetir ids quando a página e o modal estão abertos juntos |
| `messageRows` | `number` | Altura inicial da mensagem: 5 na página, 4 no modal |

O hook é chamado pelo componente que mostra o formulário, não dentro dele. Assim o modal, que continua montado quando fecha, guarda o texto digitado até a próxima abertura.

## `ContactModal`

```tsx
// Footer.tsx: o modal (e o Zod) só é baixado quando alguém vai abri-lo
const loadContactModal = () => import('../ui/ContactModal');
const ContactModal = lazy(loadContactModal);

const [open, setOpen] = useState(false);
const [requested, setRequested] = useState(false);

<button onPointerEnter={loadContactModal} onFocus={loadContactModal} onClick={() => { setRequested(true); setOpen(true); }}>
  Enviar mensagem
</button>

{requested && (
  <Suspense fallback={null}>
    <ContactModal isOpen={open} onClose={() => setOpen(false)} />
  </Suspense>
)}
```

O `ContactModal` não é exportado pelo `index.ts`: se fosse, quem importa do `index` levaria o modal e o Zod para o JS principal. Ele é carregado sob demanda com `lazy`; passar o mouse ou focar o botão já começa o download.

Mostra o [`ContactForm`](#contactform). Depois do envio, mostra uma tela de agradecimento, que fecha sozinha após 6 segundos. Fecha com Esc ou com clique fora e trava a rolagem da página enquanto está aberto.

## `UpdateProfileModal`

```tsx
<UpdateProfileModal isOpen={open} onClose={() => setOpen(false)} />
```

Três passos: identificação (nome e email), escolha dos campos e novos valores. A solicitação é enviada por `/api/contact`, e depois aparece uma tela de confirmação. Fecha com Esc ou com clique fora; ao fechar, o formulário volta ao primeiro passo.

## Card de membro (`MemberCard`)

O `MemberCard` não fica nesta pasta e não é exportado. É uma função local de [CommunityPage.tsx](../../pages/CommunityPage.tsx), usada só na grade de `/comunidade`. O visual completo está no [STYLE_GUIDE.md](../../../STYLE_GUIDE.md#página-da-comunidade).

```tsx
<div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
  {filtered.map((member) => (
    <MemberCard key={member.id} member={member} />
  ))}
</div>
```

| Prop | Tipo |
|---|---|
| `member` | `Member`, a interface local com as colunas lidas de `community_members` (`id`, `full_name`, `city`, `uf`, `interest_area`, `job_title`, `experience_level`, `availability`, `linkedin_url`, `github_url`, `portfolio_url`, `whatsapp`) |

### Estrutura

```tsx
<article className="relative flex h-full flex-col rounded-card border border-line bg-surface p-5 ...">
  <MemberAvatar name={member.full_name} githubUrl={member.github_url} /> {/* 48px */}
  <h3>
    <Link to="/comunidade/$id" params={{ id: member.id }} className="after:absolute after:inset-0 ...">
      {member.full_name}
    </Link>
  </h3>
  <InfoRow label="Cargo atual" value={...} /> {/* só os campos preenchidos */}
  <div className="relative z-10 mt-auto ..."> {/* redes, só se houver alguma */}
    <a href={member.linkedin_url} target="_blank" aria-label="LinkedIn de {nome}">...</a>
  </div>
</article>
```

- **Link esticado:** o card é um `article`, não um link. O único link para o perfil é o nome, e o `::after` dele cobre o card inteiro, então clicar ou tocar em qualquer ponto abre `/comunidade/$id`. O contorno de foco também é desenhado no `::after` e envolve o card: o link usa `focus-visible:outline-hidden` e o `::after` recebe `focus-visible:after:outline-solid focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-accent-ink`.
- **Não envolva o card num `<Link>`.** As redes ficariam como links dentro de outro link, o que o HTML não permite e confunde leitores de tela.
- **Camadas:** a linha de redes usa `relative z-10` para ficar acima da camada do link. Qualquer outro elemento clicável que entrar no card precisa do mesmo; não use `stopPropagation` para isso.
- **Redes:** LinkedIn, GitHub e WhatsApp são botões só de ícone (32px, com `aria-label` "{Rede} de {nome}"). Portfólio é um botão com texto, alinhado à direita. Todas abrem em nova aba.
- **Ordem dos dados:** cargo atual, área de interesse, nível de experiência e disponibilidade. Campos vazios não aparecem.
- **Altura:** o card usa `h-full` e a linha de redes usa `mt-auto`, para os cards da mesma linha terminarem alinhados.

### `MemberAvatar`

Compartilhado entre o card e o perfil ([MemberProfile.tsx](../../pages/MemberProfile.tsx)). Mostra a foto de `avatars.githubusercontent.com/{usuário}` e, se não houver GitHub ou a imagem falhar (`onError`), as iniciais. A foto é pedida com o dobro do tamanho exibido (`?s=96` no `sm`, `?s=192` no `lg`), para ficar nítida em telas de alta densidade sem baixar os 460×460 padrão, e a `<img>` leva `width` e `height` para o navegador reservar o espaço.

```tsx
import MemberAvatar from '../components/ui/MemberAvatar'

<MemberAvatar name={member.full_name} githubUrl={member.github_url} />            {/* card */}
<MemberAvatar name={member.full_name} githubUrl={member.github_url} size="lg" /> {/* perfil */}
```

| `size` | Medida | Detalhes |
|---|---|---|
| `sm` (padrão) | 48px | Borda `border-line`; a foto carrega com `loading="lazy"`, porque a grade pode ter muitos membros |
| `lg` | 96px | Borda `border-4 border-surface`, que "recorta" a faixa do topo do perfil |

### Funções dos dados de membro ([src/lib/member.ts](../../lib/member.ts))

Usadas pelo `MemberAvatar` e pelas duas páginas. Importe daqui em vez de copiar.

| Função | O que faz |
|---|---|
| `getGithubUsername(url)` | Extrai o usuário de `github_url`; devolve `null` se não houver URL ou ela for inválida |
| `getGithubAvatarUrl(url, size?)` | Monta o endereço da foto do GitHub a partir de `github_url`, ou `null`. Com `size`, pede a foto nesse tamanho (`?s=`) em vez dos 460×460 padrão |
| `getInitials(name)` | Até duas iniciais, em maiúsculas |
| `getWhatsappUrl(phone)` | Mantém só os dígitos e monta `https://wa.me/55{dígitos}` |

### Funções locais do card

| Função | O que faz |
|---|---|
| `InfoRow` | Par rótulo/valor (`text-meta text-fg-3` sobre `text-sm text-fg`) |

Se o card for usado em outra tela, mova-o para esta pasta e importe nas duas, em vez de criar uma cópia.

## Personalização

- Classes passadas em `className` são somadas ao final. Use para largura, margem e alinhamento (`w-full sm:w-auto`, `mt-2`).
- Ficar no fim da string **não** faz a classe vencer. O projeto não usa `tailwind-merge`, e quem decide entre duas classes da mesma propriedade (`h-11` da base e um `h-14` extra) é a ordem em que o Tailwind 4 gera o CSS, não a ordem no `className`. Por isso, não passe classes que disputem com as de `styles.ts`.
- Não sobrescreva cor, raio ou altura com `!important` (no Tailwind 4, o `!` vai no fim: `h-14!`). Se uma tela precisa de outra aparência, verifique se uma variante existente atende. Se não atender, crie a variante em `styles.ts`, para que ela valha no site todo.
- Use os tokens do style guide (`bg-surface`, `text-fg-2`, `border-line`...), não `gray-*` nem cores hexadecimais.
- Nomes que mudaram no Tailwind 4 e já estão em uso: `outline-hidden` (no lugar de `outline-none`, em `styles.ts`), `outline-solid` (no lugar de `outline`, no card de membro) e `backdrop-blur-xs` (no lugar de `backdrop-blur-sm`, nos cards de evento). A lista completa está no [STYLE_GUIDE](../../../STYLE_GUIDE.md#diferenças-do-v3-que-afetam-o-código).

## Adicionando um componente

1. Use as classes de `styles.ts` e os tokens do [STYLE_GUIDE.md](../../../STYLE_GUIDE.md). Os tokens já funcionam nos temas claro e escuro, sem `dark:`. O projeto usa Tailwind 4, sem `tailwind.config.js`: um token novo entra no `@theme` de [src/index.css](../../index.css) (ver [Tailwind 4](../../../STYLE_GUIDE.md#tailwind-4)).
2. Tipe as props com TypeScript e aceite `className`.
3. Para modais, siga o padrão existente: `role="dialog"`, `aria-modal="true"`, rótulo, fechamento com Esc e clique fora.
   Para cards clicáveis que têm outros links dentro, use o link esticado do [card de membro](#card-de-membro-membercard).
4. Exporte em [index.ts](index.ts).
5. Documente aqui e, se for um padrão novo, no style guide.

## Revisão e publicação

O caminho de `dev` até `prod` (PR, aprovação e merge commit) está no README, em [Subida para produção](../../../README.md#subida-para-produção), e o que conferir no visual está no [STYLE_GUIDE](../../../STYLE_GUIDE.md#revisão-visual-e-publicação). O que muda para os componentes: uma alteração aqui aparece em várias telas de uma vez. No preview do PR, e de novo em https://cafebugado.com.br depois da subida, confira todas as telas que usam o que mudou:

| Se mudar | Confira |
|---|---|
| `buttonClasses` | `/` (Hero), `/eventos` (cards), `/contato`, `/comunidade`, `/comunidade/$id`, o rodapé e os dois modais |
| `fieldClasses`, `labelClasses` | `/contato` (formulário), `/comunidade` (busca e filtros), o modal de contato e o modal "Atualizar meu perfil" |
| `fieldErrorClasses` | Os erros de validação de `/contato`, do modal de contato e do modal "Atualizar meu perfil" |
| `LinkButton` | `/` (botões do Hero) e a página 404 |
| `ContactModal` | Botão "Enviar mensagem" do rodapé, no desktop, em qualquer página |
| `UpdateProfileModal` | `/comunidade`, botão "Atualizar meu perfil" |
| `Spinner` | O estado de envio de `/contato`, do modal de contato e do modal "Atualizar meu perfil" |
| Card de membro | `/comunidade`, com e sem redes preenchidas |
| `MemberAvatar` ou `src/lib/member.ts` | `/comunidade` e `/comunidade/$id`, com membros com e sem GitHub (foto e iniciais) e com e sem WhatsApp |

Abra cada tela nos temas claro e escuro, no celular e no desktop, e passe pelos estados de hover, foco, `disabled` e erro que o componente tem.
