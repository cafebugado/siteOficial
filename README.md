# Café Bugado: site oficial

[![CI](https://github.com/Comunidade-Cafe-Bugado/siteOficial/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Comunidade-Cafe-Bugado/siteOficial/actions/workflows/ci.yml)
[![Licença: MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-blue.svg)](LICENSE)

Site da Café Bugado, uma comunidade brasileira de tecnologia para quem quer aprender, compartilhar e crescer junto.

**Acesse: [cafebugado.com.br](https://cafebugado.com.br)**

![Página inicial do site da Café Bugado](docs/images/site.png)

## Funcionalidades

- Próximos eventos da comunidade
- Lista e perfil dos membros, com busca e filtros
- Formulário de contato e pedido de atualização de perfil
- Temas claro e escuro

## Tecnologias

React 19, TypeScript, Vite 8, TanStack Router, Tailwind CSS 4, Zod, Supabase e Resend.

## Como rodar

Você precisa do [Node.js](https://nodejs.org/) 22.12 ou superior, da linha 22, e do [pnpm](https://pnpm.io/installation).

```bash
git clone https://github.com/Comunidade-Cafe-Bugado/siteOficial.git
cd siteOficial
pnpm install
cp .env.example .env
```

Preencha o `.env` com os valores fornecidos por um dos líderes do projeto. Depois, rode `pnpm dev` e abra http://localhost:5173

| Variável | Para que serve |
|---|---|
| `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` | Leitura dos eventos |
| `VITE_SUPABASE_COMMUNITY_URL` e `VITE_SUPABASE_COMMUNITY_ANON_KEY` | Leitura dos membros |
| `VITE_EVENTOS_BASE_URL` | Endereço da plataforma de eventos |
| `RESEND_API_KEY`, `CONTACT_TO_EMAIL` e `CONTACT_FROM_EMAIL` | Envio dos e-mails de contato |

O envio de e-mail não funciona no `pnpm dev`, porque usa uma função do Vercel. Para testá-lo, use `vercel dev`.

## Scripts

| Comando | O que faz |
|---|---|
| `pnpm dev` | Inicia o servidor de desenvolvimento |
| `pnpm build` | Verifica os tipos e gera a versão de produção em `dist/` |
| `pnpm preview` | Abre localmente a versão gerada |
| `pnpm lint` | Verifica o código com o ESLint |

## Documentação

- [STYLE_GUIDE.md](STYLE_GUIDE.md): cores, tipografia, componentes e padrões visuais
- [ROTAS.md](ROTAS.md): rotas, navegação e como adicionar uma página
- [Componentes](src/components/ui/README.md): botões, campos e modais reutilizáveis

## Contribuição

Para participar, chame um dos [líderes do projeto](https://github.com/Comunidade-Cafe-Bugado/.github/blob/main/CONTRIBUTING.md#líderes). Depois, crie sua branch a partir da `develop` e abra o pull request para ela. O passo a passo está no [guia de contribuição](https://github.com/Comunidade-Cafe-Bugado/.github/blob/main/CONTRIBUTING.md).

Para falhas de segurança, use o [relato privado](https://github.com/Comunidade-Cafe-Bugado/siteOficial/security/advisories/new).

## Publicação

O Vercel cria um Preview para cada pull request e publica a `main` em produção. Para lançar uma versão, abra um pull request da `develop` para a `main`, consiga 2 aprovações e use **Create a merge commit**.

## Licença

Distribuído sob a licença [MIT](LICENSE). Feito pela [Comunidade Café Bugado](https://cafebugado.com.br).
