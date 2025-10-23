# Backend Caveo

Backend API construída com Node.js, KoaJS e TypeScript, seguindo princípios de Arquitetura Hexagonal. A aplicação gerencia autenticação e autorização via AWS Cognito, utiliza PostgreSQL com TypeORM e oferece um ambiente de desenvolvimento containerizado com Docker Compose.

## ✨ Descrição

Este projeto é uma API robusta para autenticação, autorização e gestão de usuários, com escopos de permissão (admin/usuário), integração com AWS Cognito, banco de dados PostgreSQL e arquitetura hexagonal para máxima escalabilidade e testabilidade.

## 🚀 Tecnologias Utilizadas
- Node.js 18+
- TypeScript
- KoaJS
- TypeORM
- PostgreSQL
- AWS Cognito
- Docker & Docker Compose
- ESLint

## 📁 Estrutura de Pastas

```
backend-caveo/
├── docker-compose.yml
├── package.json
├── tsconfig.json
├── .env
├── src/
│   ├── adapter/
│   │   ├── config/
│   │   ├── logger/
│   │   ├── persistence/
│   │   ├── auth/
│   │   └── rest/
│   ├── core/
│   │   ├── domain/
│   │   ├── application/
│   │   ├── error/
│   │   ├── ports/
│   │   └── validation/
│   └── tools/
└── main.ts
```

## ⚙️ Como rodar o projeto

Pré-requisitos:
- Node.js 18+
- Docker e Docker Compose (para executar em container)
- Configurar o arquivo de ambiente

Ambiente (.env):
- Edite o arquivo `.env.bak` com seus valores e depois copie/renomeie para `.env`:
  - `cp .env.bak .env`
- Principais variáveis (exemplo mínimo):
  - Banco: `DB_NAME`, `DB_USER`, `DB_PASS`, `DB_HOST` (local: `localhost`, container: `db`)
  - App: `PORT`, `JWT_SECRET`
  - Seed Admin: `SEED_ADMIN_EMAIL`, `SEED_ADMIN_NAME`
  - Cognito: `COGNITO_USER_POOL_ID`, `COGNITO_CLIENT_ID`, `COGNITO_CLIENT_SECRET`, `COGNITO_REGION`, `COGNITO_DEFAULT_PASSWORD`, `COGNITO_DEFAULT_GROUP`
  - AWS: `AWS_REGION`, `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`

### Executar local com hot reload
- Com o `.env` configurado:
  - `npm install`
  - `npm run dev:hot`
- Esse modo usa `nodemon` + `ts-node` para recarregar automaticamente mudanças em `src/`.

### Executar local sem hot reload
- Com o `.env` configurado:
  - `npm install`
  - `npm run dev` (executa via `ts-node`)
- Ou compilado:
  - `npm run build && npm start`

### Executar em container (Docker)
- Edite `.env.bak` com seus valores e copie para `.env`.
- Suba os serviços:
  - `docker compose up -d`
- O serviço `api` usa o script `start:container` que:
  - Aguarda o PostgreSQL ficar pronto
  - Executa migrações
  - Executa o seed para garantir o usuário admin no banco e no Cognito
  - Inicia o servidor em `http://localhost:3000`
- Ver logs:
  - `docker compose logs -n 200 api`


## 🛠️ Scripts
- `npm run dev:hot` — Desenvolvimento com hot reload (nodemon + ts-node)
- `npm run dev` — Desenvolvimento sem hot (ts-node)
- `npm run build` — Compila TypeScript para `dist/`
- `npm start` — Executa o projeto compilado (`dist/main.js`)
- `npm run start:container` — Em container: aguarda DB, migrações, seed e inicia servidor

## 🧩 Funcionalidades
- Autenticação e autorização com AWS Cognito
- Controle de escopos (admin/usuário)
- Rotas protegidas por JWT
- CRUD de usuários
- Arquitetura hexagonal
- Banco de dados PostgreSQL
- Ambiente Docker

## 📚 Documentação
- Postman (arquivos na pasta `doc/` na raiz do projeto):
  - `doc/caveo.postman_environment.json` — Ambiente com variáveis da collection (ex.: `baseUrl`, `idToken`, `email`, `name`). Importe este arquivo em Postman em Environments.
  - `doc/caveo.postman_collection.json` — Collection "caveo" com solicitações para `Auth` e `Users`. Importe este arquivo em Postman em Collections.
- Após importar, ajuste `{{baseUrl}}` conforme seu ambiente (local ou container) e autentique em `POST /auth` para preencher `{{idToken}}`.

## 💡 Diferenciais
- Arquitetura Hexagonal, separando domínios (`core`) de interfaces/adapters (`src/adapter`)
- Boas práticas: ESLint, Prettier, TypeScript estrito, validações (`class-validator`), logs estruturados
- Padrões de código (camelCase, imports organizados)
- Variáveis de ambiente seguras e externalizadas
- Pronto para deploy em nuvem

---

> Feito por Everton Robeto de Oliveira
