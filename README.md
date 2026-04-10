# API Control Products

API base com Node.js + TypeScript + TypeORM para PostgreSQL e MongoDB.

## Requisitos

- Node.js 20+
- PostgreSQL
- MongoDB

## Setup

1. Instale as dependencias:

```bash
npm install
```

2. Crie o arquivo `.env` a partir de `.env.example`.

3. Rode a API:

```bash
npm run dev
```

## Scripts

- `npm run dev`: sobe a API em modo desenvolvimento com `tsx`
- `npm run build`: compila TypeScript para `dist`
- `npm run start`: executa build gerado em `dist`
- `npm run lint`: valida com ESLint
- `npm run lint:fix`: corrige problemas lintaveis
- `npm run format`: formata projeto com Prettier
- `npm run test`: executa testes com Vitest

## Pre-push

O hook de pre-push executa `npm test` antes de permitir push.
