# Café Bugado — Style Guide

Referência visual do site oficial. Os valores aqui são os que estão no código: tokens no bloco `@theme` de [src/index.css](src/index.css) (Tailwind 4), e classes de controles em [src/components/ui/styles.ts](src/components/ui/styles.ts). Se um valor mudar no código, atualize este guia junto.

## Índice

1. [Direção](#direção)
2. [Tailwind 4](#tailwind-4)
3. [Cores](#cores)
4. [Tipografia](#tipografia)
5. [Espaçamento e layout](#espaçamento-e-layout)
6. [Raio e profundidade](#raio-e-profundidade)
7. [Ícones](#ícones)
8. [Componentes](#componentes)
9. [Estados de tela](#estados-de-tela)
10. [Página da comunidade](#página-da-comunidade)
11. [Movimento](#movimento)
12. [Acessibilidade](#acessibilidade)
13. [Texto da interface](#texto-da-interface)
14. [Responsividade](#responsividade)
15. [Evite](#evite)
16. [Revisão visual e publicação](#revisão-visual-e-publicação)

---

## Direção

- **Produto:** a comunidade brasileira de tecnologia que acolhe iniciantes, com eventos, membros e canais para entrar.
- **Caráter:** acolhedor, informal e com cara de terminal.
- **Universo:** a mesa do dev de madrugada, com xícara de café, papel e um terminal aberto. Neutros em tom de café com leite e espresso, e o roxo do mascote como único destaque.
- **Momentos de destaque:** o terminal do Hero (com o mascote apoiado na janela), as imagens reais dos eventos e os avatares dos membros. A riqueza visual fica nesses pontos; o resto da interface é discreto.
- **Assinatura:** o cursor de terminal `▋` roxo e estático no fim do título principal de cada página (classe `cursor-mark`). Só ali.

## Tailwind 4

O projeto usa o **Tailwind CSS 4** pelo plugin `@tailwindcss/vite` (em [vite.config.ts](vite.config.ts)). Não há `tailwind.config.js` nem PostCSS: toda a configuração fica em [src/index.css](src/index.css).

### Onde ficam os tokens

`src/index.css` tem três partes, nesta ordem:

1. **`@theme inline { ... }`:** os tokens do Tailwind. Cada variável vira um grupo de classes:

| Prefixo da variável | Gera | Exemplo |
|---|---|---|
| `--color-*` | `bg-*`, `text-*`, `border-*`, `ring-*`, `fill-*`... | `--color-surface` → `bg-surface` |
| `--font-*` | `font-*` | `--font-mono` → `font-mono` |
| `--text-*` (com `--line-height`, `--font-weight`, `--letter-spacing`) | `text-*` | `--text-h1` → `text-h1` |
| `--radius-*` | `rounded-*` | `--radius-card` → `rounded-card` |
| `--shadow-*` | `shadow-*` | `--shadow-float` → `shadow-float` |
| `--container-*` | `max-w-*` | `--container-site` → `max-w-site` |
| `--default-transition-duration` e `--default-transition-timing-function` | padrão de todo `transition-*` | 150ms e a curva do projeto |

2. **`:root` e `.dark`:** os valores que mudam com o tema, em canais RGB sem `rgb()` (`--canvas: 247 244 238;`). As cores do `@theme` apontam para eles (`--color-canvas: rgb(var(--canvas));`).
3. **Estilos globais e classes próprias:** `@layer base`, animações e `cursor-mark`.

O `inline` do `@theme` faz cada classe usar `rgb(var(--canvas))` diretamente. Por isso, ela acompanha a troca de `:root` para `.dark` sem precisar de `dark:`. Sem o `inline`, a cor seria resolvida uma vez só, na raiz.

### Adicionando um token

Uma cor que muda com o tema precisa de duas linhas:

```css
@theme inline {
  --color-info: rgb(var(--info));      /* gera bg-info, text-info, border-info... */
}

:root { --info: 37 99 235; }           /* tema claro */
.dark { --info: 96 165 250; }          /* tema escuro */
```

Uma cor fixa, como as do terminal, vai direto no `@theme`: `--color-espresso: #1a1512;`. Prefira sempre um token a um valor solto no JSX (`text-[#2563EB]`).

### Opacidade

O modificador `/N` funciona em qualquer token, inclusive nos que vêm de variáveis: `bg-accent/5`, `border-accent-ink/40`, `bg-canvas/85`. No v4, ele é calculado com `color-mix()`. Os valores são os mesmos de antes, mas o navegador os mostra em `oklab`.

### Tema escuro

A variante `dark:` vem de `@custom-variant dark (&:is(.dark *));` e segue a classe `.dark` que o `ThemeContext` põe no `<html>`. Como os tokens já mudam sozinhos, `dark:` só é necessária para exceções, como `dark:shadow-none` nos cards.

### Camadas e CSS próprio

No v4, as classes do Tailwind ficam em camadas CSS (`@layer`), e **CSS fora de camada vence qualquer classe**, seja qual for a especificidade.

- **Estilos globais** (seletores de elemento, `:focus-visible`, `::selection`) vão em `@layer base`. Assim, uma classe como `focus-visible:outline-hidden` ainda consegue sobrescrevê-los.
- **Classes próprias** (`animate-rise`, `cursor-mark`...) ficam fora de camada de propósito: elas devem vencer as utilitárias no mesmo elemento.
- **Compatibilidade com o v3:** o `@layer base` também mantém a cor de borda padrão do v3 (em vez de `currentcolor`) e o cursor de mão em botões, que o v4 deixou de aplicar.

### Diferenças do v3 que afetam o código

| No v3 | No v4 | Observação |
|---|---|---|
| `outline-none` | `outline-hidden` | `outline-none` agora remove o contorno até no modo de alto contraste |
| `outline` | `outline-solid` | |
| `!border-accent` | `border-accent!` | O `!` de importância vai no fim |
| `shadow-sm`, `blur-sm`, `rounded-sm` | `shadow-xs`, `blur-xs`, `rounded-xs` | A escala desceu um degrau; prefira os tokens do projeto (`shadow-soft`, `rounded-control`) |
| `ring` (3px) | `ring-3` | `ring` sozinho agora tem 1px; aqui usamos sempre `ring-2` |
| `z-[9999]`, `min-h-[100svh]` | `z-9999`, `min-h-svh` | Valores que viraram classe |
| `transition-[opacity,transform]` com `translate-*`, `scale-*` ou `rotate-*` | `transition-[opacity,translate]` (ou `scale`, `rotate`) | No v4, essas classes usam as propriedades CSS `translate`, `scale` e `rotate`, não `transform`. `transition-transform` cobre as quatro |
| `hover:` em qualquer dispositivo | `hover:` só onde há mouse | No celular, o hover não "gruda" depois do toque |

### Navegadores

O v4 usa `@layer`, `@property` e `color-mix()`. O site exige **Safari 16.4+, Chrome 111+ ou Firefox 128+**.

## Cores

As cores neutras mudam com o tema por variáveis CSS em `src/index.css` (`:root` para o claro, `.dark` para o escuro). Use sempre as classes semânticas abaixo; elas já funcionam nos dois temas, sem precisar de `dark:`.

### Neutros

| Classe Tailwind | Variável | Claro | Escuro | Uso |
|---|---|---|---|---|
| `bg-canvas` | `--canvas` | `#F7F4EE` | `#161513` | Fundo da página |
| `bg-deep` | `--deep` | `#F0EBE2` | `#12110F` | Faixas de seção alternadas e rodapé |
| `bg-surface` | `--surface` | `#FDFBF7` | `#1C1A18` | Cards, modais, campos |
| `bg-raised` | `--raised` | `#EFE9DF` | `#262421` | Item ativo, hover, tags, skeletons |
| `text-fg` | `--fg` | `#1F1B16` | `#EFE9DE` | Texto principal e títulos |
| `text-fg-2` | `--fg-2` | `#5E554A` | `#AAA398` | Texto secundário, parágrafos de apoio |
| `text-fg-3` | `--fg-3` | `#6E665B` | `#958F85` | Metadados, legendas, ícones |
| `border-line` | — | `fg` a 8% | `fg` a 8% | Bordas finas (padrão) |
| `border-line-strong` | — | `fg` a 16% | `fg` a 16% | Bordas de campos, botão outline, estados vazios |

Três papéis de texto, e só eles. `text-fg-3` é para metadados e legendas, nunca para parágrafos.

### Destaque (roxo do mascote)

| Classe | Claro | Escuro | Uso |
|---|---|---|---|
| `bg-accent` | `#6D28D9` | `#6D28D9` | Preenchimento do botão principal, selo "Hoje" |
| `bg-accent-hover` | `#5B21B6` | `#7C3AED` | Hover do botão principal |
| `text-accent-ink` | `#6D28D9` | `#A78BFA` | Texto e ícones em destaque, links de ação, palavra do Hero, `cursor-mark` |

- Branco sobre `bg-accent` tem contraste de 7:1.
- O destaque cobre poucos pontos por tela: a ação principal, o item selecionado e um ou dois detalhes. Navegação, ícones e bordas ficam neutros.
- Use `bg-accent` para preencher e `text-accent-ink` para texto. Nunca use `bg-accent` como cor de texto no tema escuro: o contraste não é suficiente.

### Semânticas

| Classe | Claro | Escuro | Uso |
|---|---|---|---|
| `text-positive` / `bg-positive/10` | `#16A34A` | `#4CC38A` | Sucesso, "Disponível para trabalho" |
| `text-warning` / `bg-warning/10` | `#B45309` | `#D9A066` | Aviso, "Aberto a oportunidades" |
| `text-negative` / `border-negative` | `#DC2626` | `#E5484D` | Erros de formulário |

Cores semânticas só carregam significado. Não use verde ou vermelho como decoração.

### Terminal (espresso)

O terminal do Hero e o da página 404 são sempre escuros, nos dois temas. Use a família `espresso-*` só dentro deles.

| Classe | Valor | Uso |
|---|---|---|
| `bg-espresso` | `#1A1512` | Corpo da janela |
| `bg-espresso-bar` | `#221C18` | Barra de título |
| `border-espresso-line` | `#2E2621` | Bordas internas |
| `text-espresso-text` | `#E8DFD3` | Comandos |
| `text-espresso-muted` | `#9C8F80` | Saída de log, título da janela |
| `text-espresso-violet` | `#B9A2FB` | Prompt `$`, `INFO`, URL, cursor |
| `text-espresso-green` | `#7FD1A0` | `SUCCESS` |
| `text-espresso-amber` | `#E0A96D` | `WARN` |
| `text-espresso-red` | `#F08A80` | `ERROR` |

### Tags de eventos

As tags mostram um pontinho na cor `cor` que vem do banco; o fundo da tag é sempre `bg-raised`. Sem `cor`, o ponto fica `bg-fg-3`. A tag automática "Tech" usa ponto `bg-accent-ink`.

## Tipografia

### Famílias

| Família | Classe | Uso |
|---|---|---|
| Inter | `font-sans` (padrão) | Toda a interface |
| JetBrains Mono | `font-mono` | Terminal, metadados curtos, ano do rodapé, contagens, o número da 404 |

As duas fontes são servidas pelo próprio site, em `public/fonts/`: a Inter nos pesos 400, 500 e 600 (arquivos estáticos do `rsms.me`, que têm os recursos `cv11` e `ss01` ligados no `body`; a versão do Google Fonts não tem) e a JetBrains Mono variável do Google Fonts, separada em latino e latino estendido. Os `@font-face` ficam no topo de `src/index.css`, com `font-display: swap`: o texto aparece na fonte do sistema e troca quando a fonte chega. Não use `preload` nelas (os arquivos da Inter têm 110 KB cada e disputam a banda com o JS no celular) nem volte a carregá-las de outro domínio, porque as duas coisas atrasam a primeira exibição da página. O `vercel.json` serve `/fonts/*` com cache de 1 ano (`immutable`): ao trocar um arquivo de fonte, mude o nome dele e o `@font-face`.

### Escala

| Classe | Tamanho / altura de linha | Peso | Uso |
|---|---|---|---|
| — (Hero) | 40 / 52 / 64px, `leading-[1.06]`, `tracking-[-0.03em]` | 500 | Título do Hero (celular / sm / lg) |
| `text-h1` + `md:text-[44px] md:leading-[48px]` | 36/42 → 44/48px | 500 | Título principal das páginas |
| `text-h2` | 28/36px | 500 | Títulos de seção, nome no perfil, título da 404 |
| `text-h3` | 20/28px | 500 | Título de modal, título do formulário de contato |
| `text-h4` | 18/26px | 500 | Cabeçalho de modal com passos |
| `text-large` | 17/28px | 400 | Subtítulo de página e de seção |
| `text-body` | 15/24px | 400 | Corpo, valores, nomes em cards |
| `text-sm` | 14/20px | 400 | Texto de apoio em cards, links do rodapé |
| `text-label` | 13/20px | 500 | Rótulos de campo |
| `text-meta` | 12/16px | 400 | Metadados, legendas, tooltips |

`text-h1` e `text-h2` já trazem letter-spacing negativo leve. Abaixo de 16px, o espaçamento entre letras é sempre 0.

### Regras

- Pesos 400, 500 e, raramente, 600 (só o nome no logo). Nada de 700 ou mais.
- A hierarquia vem do tamanho e da cor, não do peso.
- Primeira letra maiúscula e o resto em minúsculas, inclusive em rótulos: "Informações profissionais", não "INFORMAÇÕES PROFISSIONAIS". Sem `uppercase` + `tracking-wider`.
- Texto alinhado à esquerda. Sem `text-justify`.
- Números em `tabular-nums` (horários, contagens, ano).
- Nada de itálico para ênfase e nada de texto com gradiente.

## Espaçamento e layout

### Grade

Todo espaçamento é múltiplo de 4px (escala do Tailwind). `0.5`, `1.5` e `2.5` (2, 6 e 10px) são aceitos só dentro de controles pequenos. Itens iguais têm o mesmo tamanho: cards irmãos com o mesmo padding, linhas de uma lista com a mesma altura.

### Contêiner

```tsx
<div className="mx-auto max-w-site px-4 md:px-8">
```

`max-w-site` = 1200px. Use esse contêiner em todas as páginas, no header e no rodapé. Exceção: o perfil de membro usa `max-w-3xl`, por ser uma coluna de leitura.

### Alturas e respiros

| Elemento | Valor |
|---|---|
| Header | `h-16` (64px), fixo |
| Topo das páginas internas | 112px no celular, 128px no desktop, contando o header (`pt-28 md:pt-32`, ou `pt-16` no wrapper + `pt-12 md:pt-16` na seção) |
| Base das páginas | `pb-20 md:pb-24` |
| Seções da home | `py-16 md:py-24` |
| Cabeçalho de página → conteúdo | `mb-10 md:mb-12` |
| Grades de cards | `gap-6` |
| Padding de card | `p-5` (cards de lista) ou `p-6`/`md:p-8` (painéis de conteúdo e formulário) |
| Campos dentro de formulário | `gap-4`; rótulo → campo `gap-1.5` |

### Cabeçalho de página

Todas as páginas internas abrem do mesmo jeito: título alinhado à esquerda com o cursor, subtítulo em `text-large`. Uma linha mono opcional acima do título (como em Contato).

```tsx
<header className="mb-10 max-w-2xl md:mb-12">
  <p className="mb-4 font-mono text-meta text-fg-3">Fale com a gente</p>
  <h1 className="text-h1 text-fg md:text-[44px] md:leading-[48px]">
    Contato
    <span className="cursor-mark" aria-hidden="true" />
  </h1>
  <p className="mt-4 text-large text-fg-2">Você conta sua ideia, dúvida ou sugestão e vamos conversar.</p>
</header>
```

Quando a página tem ações (Comunidade), o cabeçalho vira uma grade `lg:grid-cols-[1fr_auto] lg:items-end` com os botões à direita.

Cabeçalhos de seção na home ficam em duas colunas no desktop (título à esquerda, subtítulo à direita, `lg:grid-cols-[3fr_2fr]`), e não centralizados.

## Raio e profundidade

| Classe | Raio | Uso |
|---|---|---|
| `rounded-tag` | 6px | Tags, selos, tooltips, caixas de ícone pequenas |
| `rounded-control` | 10px | Botões, campos, itens de navegação, linhas clicáveis |
| `rounded-card` | 16px | Cards, painéis de estado, barra inferior do celular |
| `rounded-panel` | 20px | Modais, janela do terminal, cartão do perfil |
| `rounded-full` | — | Avatares, pontos de status |

Raio interno = raio externo − padding, nunca menor que 4px.

Profundidade:

- `shadow-soft` (`0 1px 2px`) em cards no tema claro; no escuro, `dark:shadow-none`. A profundidade no escuro vem dos degraus de superfície e das bordas.
- `shadow-float` (`0 8px 24px`) só em elementos que flutuam: modais, tooltips, barra inferior, botão de voltar ao topo, terminal.
- `shadow-inset-top` (realce de 1px no topo) já vem no botão principal.
- Sem sombras coloridas e sem brilhos.

## Ícones

- Um só conjunto: **Lucide React**. A versão 1 do Lucide não tem ícones de marca: GitHub, LinkedIn e Instagram ficam em [BrandIcons.tsx](src/components/ui/BrandIcons.tsx), com o desenho do Lucide antigo e as mesmas props; Discord, WhatsApp e Telegram são SVGs com `fill="currentColor"`.
- Tamanhos: `h-4 w-4` (16px) dentro de botões e metadados; `h-[18px] w-[18px]` em navegação, redes sociais e cabeçalhos de modal; `h-6 w-6` só nos estados vazios e de erro.
- Traço `strokeWidth={1.75}` (`1.5` nos ícones grandes de estado).
- Cor do papel de texto, quase sempre `text-fg-3` ou `text-fg-2`. Ícones não ganham cor própria; o roxo só aparece no item ativo.
- Sem caixas coloridas atrás de ícones.
- Ícones decorativos levam `aria-hidden="true"`.

## Componentes

### Botões

Todo botão e link com cara de botão usa `buttonClasses(variant, size)`, de `src/components/ui/styles.ts`, diretamente ou pelo componente `LinkButton`.

```tsx
// caminho relativo ao arquivo, ex.: em src/pages/
import { LinkButton, buttonClasses } from '../components/ui';

<button type="submit" className={buttonClasses('primary', 'md')}>Enviar</button>
<LinkButton href="https://..." variant="outline" external>Ver projetos</LinkButton>
<a href="..." className={buttonClasses('secondary', 'sm')}>LinkedIn</a>
```

| Variante | Aparência | Uso |
|---|---|---|
| `primary` | `bg-accent`, texto branco | Uma ação principal por tela ou seção |
| `secondary` | `bg-raised`, borda fina | Ações de apoio, links sociais no perfil, "Fechar" |
| `outline` | transparente, `border-line-strong` | Ação secundária ao lado da principal |
| `ghost` | sem fundo, `text-fg-2` | Ações discretas ("Limpar filtros") |
| `danger` | `bg-negative`, texto branco | Ações destrutivas |

| Tamanho | Altura | Uso |
|---|---|---|
| `sm` | 36px (`h-9`) | Dentro de cards, rodapé, modais |
| `md` | 44px (`h-11`) | Padrão, formulários |
| `lg` | 48px (`h-12`) | Ações do Hero |

Regras:
- No máximo uma ação principal e uma secundária lado a lado.
- No celular, os botões de topo de página ocupam a largura toda (`w-full sm:w-auto`).
- Botões de envio, enquanto enviam, ficam `disabled` e mostram o [Spinner](src/components/ui/Spinner.tsx) (16px, `animate-spin`) com o próprio texto de envio ("Enviando..."), como no formulário de [Contact.tsx](src/components/home/Contact.tsx).
- Hover muda a cor; pressionar reduz para `scale-[0.98]`. Nada de levantar o botão no hover.

### Campos de formulário

```tsx
import { fieldClasses, labelClasses, fieldErrorClasses } from '../components/ui';

<div className="flex flex-col gap-1.5">
  <label htmlFor="contato-email" className={labelClasses}>Email</label>
  <input
    id="contato-email"
    type="email"
    placeholder="Seu email"
    aria-invalid={!!errors.email}
    className={fieldClasses(!!errors.email)}
  />
  {errors.email && <span className={fieldErrorClasses}>{errors.email}</span>}
</div>
```

- Altura 44px, `rounded-control`, `bg-surface`, borda `line-strong`. No foco, borda `accent-ink` com anel suave.
- Com erro, borda e anel em `negative`, e a mensagem logo abaixo em `text-meta text-negative`.
- Todo campo tem rótulo visível ligado por `htmlFor`/`id`. O placeholder é exemplo, não rótulo.
- `textarea`: some `h-auto resize-none py-3` às classes do campo.
- `select`: as mesmas classes de campo.

### Cards

```tsx
<div className="rounded-card border border-line bg-surface p-5 shadow-soft dark:shadow-none transition-colors hover:border-line-strong">
```

- Hover só muda a borda. Sem deslocamento, sem zoom na imagem, sem brilho.
- Divisória interna: `border-t border-line pt-3` (ou `pt-4`).
- Card de evento: imagem `h-44` com `border-b`, tags, título `text-base font-medium` com `line-clamp-2`, metadados em `text-sm text-fg-2` com ícones de 16px `text-fg-3` alinhados numa coluna, CTA "Ver evento" em `text-accent-ink`.
- Card de membro: veja [Página da comunidade](#página-da-comunidade).

### Tags e selos

```tsx
// Tag com cor do banco
<span className="inline-flex h-6 items-center gap-1.5 rounded-tag bg-raised px-2 text-meta text-fg-2">
  <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: tag.cor }} />
  {tag.nome}
</span>

// Selo de data sobre imagem
<span className="rounded-tag border border-line bg-surface/90 px-2 py-1 text-meta font-medium text-fg">Amanhã</span>
// "Hoje" é o único selo em destaque, e é estático
<span className="rounded-tag bg-accent px-2 py-1 text-meta font-medium text-white">Hoje</span>

// Disponibilidade no perfil
<span className="rounded-tag bg-positive/10 px-2.5 py-1 text-sm font-medium text-positive">Disponível para trabalho</span>
```

Nada de pílulas brilhantes nem selos em roxo sólido para categorias.

### Modais

- Fundo `bg-black/50` com `animate-fadeIn`; painel `rounded-panel border border-line bg-surface shadow-float animate-rise`.
- Cabeçalho fixo (`sticky top-0`) com título `text-h4` ou `text-h3`, subtítulo `text-meta text-fg-3` e botão de fechar 32px (`rounded-control text-fg-3 hover:bg-raised`).
- `role="dialog"`, `aria-modal="true"` e um rótulo (`aria-label` ou `aria-labelledby`). Fecha com Esc e com clique fora.
- Tela de sucesso: ícone `CheckCircle` em `text-positive` sobre `bg-positive/10`, título `text-h3`, texto `text-sm text-fg-2` e botão `secondary sm` "Fechar".
- Passos (Atualizar perfil): três barras `h-1` — atual `bg-accent-ink`, concluídas `bg-accent-ink/40`, futuras `bg-raised`.

### Navegação

**Desktop (header):** fixo, transparente no topo e `bg-canvas/85 backdrop-blur-md border-b border-line` depois de rolar. Itens com `h-9 px-3 rounded-control text-sm font-medium`:
- ativo: `text-fg bg-raised` e `aria-current="page"`;
- inativo: `text-fg-2 hover:text-fg`;
- "Em breve": `text-fg-3`, cadeado de 12px, `aria-disabled="true"` e tooltip abaixo no hover ou foco.

"Comunidade" também fica ativo em `/comunidade/$id`.

**Celular (barra inferior):** `fixed bottom-3`, `rounded-card border border-line bg-surface/95 shadow-float`. Cada item é ícone de 18px + rótulo `text-[11px]` sem cortar; os itens usam `flex-auto` para caber os seis. O ativo fica com `bg-raised text-accent-ink`. Os itens "Em breve" têm cadeado no canto e mostram "Em breve" por 2s ao toque. O rodapé usa `pb-28` no celular para não ficar sob a barra.

**Logo:** `logoElemento-64.webp` em 32px + "Café Bugado" em `text-[17px] font-semibold text-fg`. Sem gradiente no nome. O mascote do Hero usa `logoElemento.webp` (192×182, para até 96px). As duas versões saem do `logoElemento.png`, que fica como original; gere sempre com o dobro do tamanho exibido.

### Rodapé

`bg-deep border-t border-line`. No desktop: marca e redes, Navegação, Recursos e Contato, com títulos `text-sm font-medium text-fg` e links `text-sm text-fg-2`. No celular: só as redes, o ano (`font-mono`) e "Feito com ♥ bugs e café". Itens sem página levam cadeado e "Em breve" no hover.

### Terminal

Janela `rounded-panel border-espresso-line bg-espresso`, barra de título `h-10` com três pontos (`espresso-red/amber/green` a 80%) e `cafebugado.terminal` em mono. Prompt `$` em `espresso-violet`, saída em `espresso-muted`, etiquetas de log coloridas pelo significado. O cursor final é um bloco estático `bg-espresso-violet`. No Hero, o mascote fica apoiado no canto superior direito da janela.

## Estados de tela

| Estado | Padrão |
|---|---|
| Carregando | Skeletons no formato real do conteúdo: `bg-surface border-line` com blocos `bg-raised rounded-tag` e `animate-pulse`. O contêiner leva `aria-busy="true"`. |
| Vazio | `rounded-card border border-dashed border-line-strong px-6 py-14` (ou `py-16`) centralizado, ícone de 24px `text-fg-3`, texto `text-body`. |
| Erro | Mesma caixa do vazio, com `role="alert"`, ícone `AlertCircle`, título `text-body font-medium text-fg`, orientação `text-sm text-fg-2` e, quando der para repetir, botão `secondary sm` "Tentar novamente" com ícone `RotateCw`. |
| Não encontrado | Ícone de 32px, título `text-h3` e um botão `outline` de volta (perfil de membro); ou a página 404 completa. |
| Erro de campo | Borda `negative` e mensagem `text-meta text-negative` abaixo do campo, mais o toast do Sonner. |

Falha de carregamento e lista vazia são estados diferentes. Nunca mostre "Nenhum membro encontrado" quando a consulta falhou.

## Página da comunidade

Padrões visuais de `/comunidade` ([CommunityPage.tsx](src/pages/CommunityPage.tsx)) e `/comunidade/$id` ([MemberProfile.tsx](src/pages/MemberProfile.tsx)). Dados, regras e estados estão no [ROTAS.md](ROTAS.md#página-da-comunidade).

Aqui, a riqueza visual vem dos avatares reais dos membros. Não há ilustração, gradiente nem cor por área ou nível: todos os membros têm o mesmo peso na tela.

### Lista (`/comunidade`)

**Cabeçalho:** segue o [cabeçalho de página](#cabeçalho-de-página) na versão com ações.
- Título "Nossa comunidade" com `cursor-mark` e descrição em `text-large text-fg-2`.
- Contador "N membros cadastrados" em `font-mono text-meta tabular-nums text-fg-3`, só a partir de 50 membros.
- À direita, dois botões `md`: "Quero fazer parte da comunidade" (`primary`, link externo) e "Atualizar meu perfil" (`outline`, abre o modal). No celular ficam empilhados; a partir de `sm`, lado a lado.

**Busca e filtros** (só a partir de 50 membros), em `mb-8 space-y-3`:

```tsx
// Busca com ícone dentro do campo
<div className="relative flex-1">
  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-fg-3" strokeWidth={1.75} />
  <input aria-label="Buscar membros" className={`${fieldClasses()} pl-10`} />
</div>

// Botão "Filtros": secondary md; aberto ou com filtro ativo, borda e texto em accent-ink
<button aria-expanded={showFilters} className={`${buttonClasses('secondary', 'md')} ${ativo ? 'border-accent-ink/40! text-accent-ink!' : ''}`}>
  <Filter className="h-4 w-4" strokeWidth={1.75} />
  Filtros
  {temFiltro && <span className="h-1.5 w-1.5 rounded-full bg-accent-ink" aria-label="filtros ativos" />}
</button>
```

- O painel de filtros é um card `rounded-card border border-line bg-surface p-4 animate-rise` com dois `select` (`min-w-[200px] flex-1`), cada um com rótulo visível (`labelClasses`, `htmlFor`).
- "Limpar filtros" aparece no fim do painel como botão `ghost md`, só quando há filtro ativo.

**Grade:** `grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4`. O esqueleto de carregamento usa a mesma grade, com 8 cards `h-64`.

**Card do membro:**

```tsx
<article className="relative flex h-full flex-col rounded-card border border-line bg-surface p-5 shadow-soft transition-colors hover:border-line-strong dark:shadow-none">
  {/* avatar 48px + nome + local text-meta text-fg-3 com MapPin 12px */}
  <h3 className="truncate text-body font-medium text-fg">
    <Link
      to="/comunidade/$id"
      params={{ id: member.id }}
      className="after:absolute after:inset-0 after:rounded-card focus-visible:outline-hidden focus-visible:after:outline-solid focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-accent-ink"
    >
      {member.full_name}
    </Link>
  </h3>
  {/* pares rótulo/valor: text-meta text-fg-3 sobre text-sm text-fg, em flex-col gap-3 */}
  <div className="relative z-10 -mx-1.5 mt-auto flex flex-wrap items-center gap-1 border-t border-line pt-3">
    {/* redes */}
  </div>
</article>
```

- **Link esticado:** o card é um `article`, não um link. O único link para o perfil é o nome, e o `::after` dele (`after:absolute after:inset-0`) cobre o card inteiro, então clicar ou tocar em qualquer ponto abre o perfil. Não envolva o card num `<Link>`: as redes ficariam como links dentro de outro link, o que o HTML não permite e confunde leitores de tela.
- **Camadas:** a linha de redes usa `relative z-10` para ficar acima da camada do link. Qualquer outro elemento clicável que entrar no card precisa do mesmo.
- **Foco:** o contorno de foco é desenhado no `::after`, então envolve o card inteiro quando o nome recebe foco pelo teclado. O leitor de tela anuncia só o nome do membro.

- **Ordem dos dados:** cargo atual, área de interesse, nível de experiência, disponibilidade. Os campos vazios não aparecem; não mostre "—" nem rótulo sem valor.
- **Redes:** botões só de ícone, 32px (`h-8 w-8 rounded-control text-fg-3 hover:bg-raised hover:text-fg`), ícones de 18px, cada um com `aria-label` ("LinkedIn de {nome}"). A linha inteira só existe quando o membro tem pelo menos uma rede, e o `mt-auto` a prende no pé do card para alinhar os cards da mesma linha.
- **Hover:** só a borda muda, como nos outros cards.

**Avatar:** componente [MemberAvatar](src/components/ui/MemberAvatar.tsx), o mesmo no card (`size="sm"`) e no perfil (`size="lg"`).

| Onde | Tamanho | Classes |
|---|---|---|
| Card | 48px | `h-12 w-12 rounded-full border border-line bg-raised object-cover` |
| Perfil | 96px | `h-24 w-24 rounded-full border-4 border-surface bg-raised object-cover` |

- A foto vem do GitHub. Sem GitHub, ou se a imagem falhar (`onError`), aparecem as iniciais (até 2 letras) em `text-fg-2 font-medium` sobre o mesmo círculo `bg-raised`, com `text-base` no card e `text-2xl` no perfil.
- Sem cor por pessoa, sem gradiente, sem anel colorido. O `alt` é o nome do membro.

### Perfil (`/comunidade/$id`)

Coluna de leitura `max-w-3xl`, com respiro `pt-24 md:pt-28 pb-20 md:pb-24`. De cima para baixo:

1. **Voltar:** link "Voltar para a comunidade" com `ArrowLeft` de 16px, `h-9 text-sm text-fg-2 hover:text-fg`, `mb-6`.
2. **Painel do perfil:** `rounded-panel border border-line bg-surface shadow-soft dark:shadow-none animate-rise overflow-hidden`.
   - Faixa superior `h-24 border-b border-line bg-raised`, lisa: sem imagem nem gradiente.
   - Avatar de 96px subindo sobre a faixa (`-mt-12`), com `border-4 border-surface` para "recortar" a faixa.
   - Nome em `text-h2 md:text-[32px] md:leading-[40px]` com `cursor-mark`. Cargo e local em `text-body text-fg-2`, com ícones de 16px `text-fg-3` (`Briefcase`, `MapPin`).
   - Selo de disponibilidade à direita a partir de `sm` (embaixo do nome no celular).
   - Redes como botões `secondary sm` com ícone e nome ("LinkedIn", "GitHub", "WhatsApp", "Portfólio" + `ExternalLink` de 14px), em `mt-6 border-t border-line pt-6`.
3. **Sobre:** card `rounded-card p-6`, título `text-sm font-medium text-fg-3`, texto `text-body leading-7 text-fg` com `whitespace-pre-line` para respeitar as quebras do membro. Só aparece quando há texto.
4. **Informações profissionais:** card `rounded-card p-6` com grade `grid-cols-1 gap-3 sm:grid-cols-2` de blocos `rounded-control border border-line bg-canvas p-4`: rótulo `text-meta text-fg-3` sobre valor `text-body font-medium text-fg`.

**Selo de disponibilidade:** a única cor do perfil fora do roxo, e sempre semântica.

| Valor | Classes |
|---|---|
| Disponível para trabalho | `bg-positive/10 text-positive` |
| Aberto a oportunidades | `bg-warning/10 text-warning` |
| Qualquer outro | `bg-raised text-fg-2` |

Base: `rounded-tag px-2.5 py-1 text-sm font-medium whitespace-nowrap`.

**Estados:**
- Carregando: esqueleto no formato da página (barra `h-9` do voltar, painel `h-64 rounded-panel`, quatro blocos `h-[74px]`), com `aria-busy="true"`.
- Não encontrado: centralizado, ícone `UserX` de 32px `text-fg-3`, "Membro não encontrado" em `text-h3` e botão `outline md` "Voltar para a comunidade".

### Modal "Atualizar meu perfil"

Segue o padrão de [modais](#modais), com três passos indicados por barras `h-1` (atual `bg-accent-ink`, concluídas `bg-accent-ink/40`, futuras `bg-raised`).
- O subtítulo muda a cada passo: "Informe seus dados de contato", "Escolha o que deseja alterar", "Informe os novos valores".
- A partir do segundo passo, há um botão de voltar no cabeçalho.
- Os campos usam `fieldClasses` e `labelClasses`. Erros aparecem em `fieldErrorClasses` e no toast.
- O botão de avanço mostra quantos campos foram escolhidos ("Continuar (2 campos)").

## Movimento

Uma curva para tudo: `cubic-bezier(0.22, 1, 0.36, 1)`. Ela é o easing padrão das transições do Tailwind neste projeto (`--default-transition-timing-function` no `@theme`; classe `ease-out` ou nenhuma), e `--ease` nas animações do CSS.

| Uso | Duração |
|---|---|
| Hover, foco, troca de cor | 150ms (padrão do `transition-*`, em `--default-transition-duration`) |
| Tooltips, troca de ícone do tema | 200ms |
| Entrada de conteúdo (`animate-rise`, `animate-fadeIn`) | 400ms |
| Escalonamento entre cards | 50ms, no máximo 6 itens |

Classes disponíveis em `src/index.css`:
- `animate-rise`: aparece subindo 8px. Para o conteúdo principal ao carregar e para modais.
- `animate-fadeIn`: só opacidade. Para fundos de modal e linhas do terminal.
- `animate-typing`: revela o comando do terminal uma vez, sem animar largura.
- `animate-wordRotate`: a palavra que troca no Hero.

Regras:
- Anime só `color`, `background-color`, `border-color`, `opacity` e movimento (`translate`, `scale`, `rotate`). Nomeie as propriedades (`transition-colors`, `transition-[opacity,translate]`, `transition-transform`). No Tailwind 4, `transition-[...,transform]` não anima as classes `translate-*`, `scale-*` e `rotate-*` (veja [Tailwind 4](#tailwind-4)). Nada de `transition-all`.
- Sem loops: nada de flutuar, pulsar (exceto skeletons de carregamento), brilhar ou piscar.
- Sem `hover:scale` e sem `hover:-translate-y`. A seta de um link pode andar 2px (`group-hover:translate-x-0.5`).
- `prefers-reduced-motion` desliga todas as animações: a palavra do Hero fica fixa em "devs" (`.word-static`) e a rolagem suave é desativada.

## Acessibilidade

- O foco visível vem do CSS global (`:focus-visible`, contorno 2px em `accent-ink`). Não use `focus:outline-hidden` sem colocar um substituto. A regra global fica em `@layer base`, então as classes do Tailwind conseguem sobrescrevê-la; CSS novo e global também deve ir para `@layer base`, senão ele vence as classes (veja [Camadas e CSS próprio](#camadas-e-css-próprio)).
- Contraste: os três papéis de texto passam de 4,5:1 em todos os fundos (`canvas`, `deep`, `surface` e `raised`) nos dois temas. `text-fg-3` continua só para metadados.
- Ícones só de imagem levam `aria-label` (redes sociais, fechar, voltar ao topo).
- Itens indisponíveis levam `aria-disabled="true"`; a página atual leva `aria-current="page"`.
- Rótulos e textos de acessibilidade em português.
- Todo campo tem rótulo; erros usam `aria-invalid`.

## Texto da interface

- Títulos dizem o que a tela é, com as palavras do Café Bugado.
- Sem exclamações em títulos, subtítulos, rótulos e botões. Toasts e telas de sucesso mantêm o tom atual.
- Sem ponto final em títulos, rótulos, botões e legendas curtas. Parágrafos com mais de uma frase mantêm os pontos.
- Sem palavras de hype ("revolução", "incrível", "mágico").
- Sem emoji na interface.
- Rótulos curtos e diretos.
- Título da aba: "{Página} — Comunidade Café Bugado", com o nome que aparece no menu ("Eventos", "Contato") ou o nome do membro no perfil. A home fica só com "Comunidade Café Bugado". Veja [ROTAS.md](ROTAS.md#rotas).

## Responsividade

| Contexto | Celular | Desktop |
|---|---|---|
| Navegação | Barra inferior flutuante | Menu no header |
| Hero | Texto empilhado, terminal depois dos botões | Texto e terminal lado a lado (`lg:grid-cols-[1.05fr_1fr]`) |
| Título do Hero | 40px, "Onde / palavra / se encontram" em três linhas | 52–64px, duas linhas |
| Título de página | 36px | 44px |
| Botões de topo | Largura total, empilhados | Lado a lado |
| Grades | 1 coluna | 2–4 colunas, conforme a tela |
| Rodapé | Redes, ano e assinatura curta | Quatro colunas completas |
| Margem lateral | 16px (`px-4`) | 32px (`md:px-8`) |

Nenhum texto abaixo de 11px. Conteúdo denso fica mais simples no celular, em vez de ser só reduzido.

## Evite

- Gradientes entre cores em fundos, botões, avatares ou banners. Texto com gradiente.
- Bolhas, manchas desfocadas, grades de fundo, brilhos que seguem o mouse, elementos flutuantes.
- `gray-*` do Tailwind e cores hexadecimais soltas no JSX. Use os tokens.
- O roxo em todo ícone, link e borda.
- Pesos 700+, `uppercase` com espaçamento largo, `text-justify`.
- Pílulas para tudo. Use o raio pelo tamanho do elemento.
- Cards com caixa de ícone colorida + título em negrito + frase vaga, repetidos em grade.
- `transition-all`, `hover:scale`, `hover:-translate-y`, `animate-pulse` em algo que não está carregando.
- Valores arbitrários fora da grade de 4px (`mt-[13px]`).

## Revisão visual e publicação

O fluxo de branches, aprovação e merge até `prod` está no README, em [Subida para produção](README.md#subida-para-produção). Aqui fica só o que conferir no visual em cada etapa.

| Etapa | O que conferir |
|---|---|
| Antes de abrir o PR para `dev` | `pnpm lint` e `pnpm build` sem erros. No `pnpm dev`, as telas alteradas nos temas claro e escuro, no celular (390px) e no desktop (1440px), com os [estados de tela](#estados-de-tela) que se aplicam (carregando, erro, vazio). Navegação por teclado com o foco visível, e o sistema com "reduzir movimento" ligado |
| No PR para `dev` | O deploy de preview da Vercel (link no check "Vercel" do PR) é onde a revisão visual acontece. Se o PR muda um token, uma classe de `styles.ts` ou um padrão, atualize este guia no mesmo PR |
| No PR de `dev` para `prod` | Abra o preview de `dev` nas páginas que mudaram desde a última subida. Na descrição, liste as mudanças visuais e qualquer mudança nos [navegadores suportados](#navegadores) |
| Depois do merge em `prod` | Abra https://cafebugado.com.br nas páginas que mudaram, nos dois temas e no celular, e confira se não há erros no console |
