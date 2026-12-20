# Componentes de UI — Café Bugado

Componentes e classes reutilizáveis da interface. As regras visuais completas (cores, tipografia, espaçamento, estados) estão no [STYLE_GUIDE.md](../../../STYLE_GUIDE.md).

## Importação

O projeto não tem alias `@/` para componentes (só existe `@/tokens`). Importe pelo caminho relativo:

```tsx
// em src/pages/
import { Button, LinkButton, buttonClasses } from '../components/ui';

// em src/components/home/ ou src/components/layout/
import { LinkButton, buttonClasses } from '../ui';

// o modal de perfil não está no index; importe direto
import UpdateProfileModal from '../components/ui/UpdateProfileModal';
```

## O que existe aqui

| Arquivo | Exporta | Para quê |
|---|---|---|
| [styles.ts](styles.ts) | `buttonClasses`, `fieldClasses`, `labelClasses`, `fieldErrorClasses` | Classes de botão e de campo usadas em todas as telas |
| [Button.tsx](Button.tsx) | `Button` | Botão com variantes, tamanhos e estado de carregamento |
| [LinkButton.tsx](LinkButton.tsx) | `LinkButton` | Link `<a>` com aparência de botão |
| [ContactModal.tsx](ContactModal.tsx) | `ContactModal` | Formulário de contato em modal (aberto pelo rodapé) |
| [UpdateProfileModal.tsx](UpdateProfileModal.tsx) | `UpdateProfileModal` (default) | Pedido de atualização de perfil em três passos (página da comunidade) |
| [index.ts](index.ts) | tudo acima, menos `UpdateProfileModal` | Ponto de importação |

## Classes compartilhadas (`styles.ts`)

Use estas funções sempre que um elemento precisar parecer botão ou campo, mesmo quando ele não for o componente `Button`: um `<a>`, um `Link` do TanStack, um `<label>`. Assim todas as telas têm as mesmas medidas.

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
- Todo campo precisa de um rótulo visível ligado por `htmlFor`/`id`.

## `Button`

```tsx
<Button variant="primary" isLoading={isSaving} onClick={save}>
  Salvar
</Button>

<Button variant="outline" size="sm" fullWidth>
  Ver mais
</Button>
```

| Prop | Tipo | Padrão |
|---|---|---|
| `variant` | `'primary' \| 'secondary' \| 'outline' \| 'ghost' \| 'danger'` | `'primary'` |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` |
| `fullWidth` | `boolean` | `false` |
| `isLoading` | `boolean` — mostra o spinner e "Carregando..." e desativa o botão | `false` |
| demais | todas as props nativas de `<button>` | — |

## `LinkButton`

```tsx
<LinkButton href="https://eventos.cafebugado.com.br/" variant="outline" size="lg" external>
  Ver projetos da comunidade
  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
</LinkButton>
```

| Prop | Tipo | Padrão |
|---|---|---|
| `variant` | igual ao `Button` | `'primary'` |
| `size` | igual ao `Button` | `'md'` |
| `fullWidth` | `boolean` | `false` |
| `external` | `boolean` — acrescenta `target="_blank"` e `rel="noopener noreferrer"` | `false` |
| demais | todas as props nativas de `<a>` | — |

`LinkButton` gera um `<a>` comum, que recarrega a página. Para navegar entre rotas internas sem recarregar, use o `Link` do TanStack Router com `buttonClasses`.

## `ContactModal`

```tsx
const [open, setOpen] = useState(false);

<ContactModal isOpen={open} onClose={() => setOpen(false)} />
```

Formulário com nome, email, assunto e mensagem, validado com Zod e enviado para `/api/contact` (Resend). Depois do envio, mostra uma tela de agradecimento, que fecha sozinha após 6 segundos. Fecha com Esc ou com clique fora e trava a rolagem da página enquanto está aberto.

## `UpdateProfileModal`

```tsx
<UpdateProfileModal isOpen={open} onClose={() => setOpen(false)} />
```

Três passos: identificação (nome e email), escolha dos campos e novos valores. A solicitação é enviada por `/api/contact`, e depois aparece uma tela de confirmação. Fecha com Esc ou com clique fora; ao fechar, o formulário volta ao primeiro passo.

## Personalização

- Classes passadas em `className` são somadas ao final. Use para largura, margem e alinhamento (`w-full sm:w-auto`, `mt-2`).
- Não sobrescreva cor, raio ou altura com `!important`. Se uma tela precisa de outra aparência, verifique se uma variante existente atende. Se não atender, crie a variante em `styles.ts`, para que ela valha no site todo.
- Use os tokens do style guide (`bg-surface`, `text-fg-2`, `border-line`...), não `gray-*` nem cores hexadecimais.

## Adicionando um componente

1. Use as classes de `styles.ts` e os tokens do [STYLE_GUIDE.md](../../../STYLE_GUIDE.md). Os tokens já funcionam nos temas claro e escuro, sem `dark:`.
2. Tipe as props com TypeScript e aceite `className`.
3. Para modais, siga o padrão existente: `role="dialog"`, `aria-modal="true"`, rótulo, fechamento com Esc e clique fora.
4. Exporte em [index.ts](index.ts).
5. Documente aqui e, se for um padrão novo, no style guide.
