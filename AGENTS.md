# AGENTS.md

Este arquivo dá contexto aos agentes de IA que trabalham neste repositório.

## Sobre o projeto

Clone do [TabNews](https://tabnews.com.br) feito para o curso [curso.dev](https://curso.dev), construído com a ajuda de agentes de IA.

## Stack

- **Next.js 16** com **App Router** (diretório `app/`)
- **React 19**
- **JavaScript** puro (sem TypeScript)

## Comandos

- `npm run dev` — sobe o servidor de desenvolvimento
- `npm run lint` — roda o ESLint (config em `eslint.config.mjs`)
- `npm run format` — formata os arquivos com o Prettier
- `npm run format:check` — verifica a formatação sem alterar arquivos
- `npm test` — sobe o Postgres, faz o build, sobe o servidor e roda os testes do Vitest
- `npm run services:up` — sobe o Postgres local no Docker (`infra/compose.yaml`, credenciais em `.env.development`)
- `npm run services:stop` — para o container do Postgres
- `npm run services:down` — remove o container do Postgres (os dados são apagados)

## Convenções

- Idioma do conteúdo e da interface: português (pt-BR)

## Testes

- **Toda rota precisa de um teste E2E.** Ao criar ou alterar uma página ou rota de API, crie ou atualize o teste correspondente.
- Os testes E2E acessam o **servidor de verdade** (via `fetch` no servidor iniciado pelo `npm test`) e o **banco de dados de verdade** (o Postgres do Docker). Não use mocks do servidor nem do banco.
- Os testes ficam em `tests/integration/`, espelhando o caminho da rota. Exemplo: `GET /api/v1/status` → `tests/integration/api/v1/status/get.test.js`.
- Use `inject("baseUrl")` do Vitest para obter o endereço do servidor.
