# My Portfolio

Monorepo com Turborepo e pnpm.

## Estrutura

- `apps/web`: aplicacao React + TypeScript + Vite
- `apps/api`: API NestJS

## Scripts

```bash
pnpm dev
pnpm build
pnpm lint
```

Para rodar apenas um app:

```bash
pnpm dev:web
pnpm dev:api
```

O deploy web gera os arquivos em `apps/web/dist`.

## Notas

O pacote raiz apenas orquestra os workspaces. Dependencias da web ficam em `apps/web/package.json`; dependencias da API ficam em `apps/api/package.json`.
