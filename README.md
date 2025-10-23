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
.
├── doc
│   ├── caveo.postman_collection.json
│   └── caveo.postman_environment.json
├── docker-compose.yml
├── Dockerfile
├── eslint.config.cjs
├── nodemon.json
├── package-lock.json
├── package.json
├── README.md
├── scripts
│   ├── migrate-generate.js
│   ├── migrate-revert.js
│   └── migrate-run.js
├── src
│   ├── adapter
│   │   ├── auth
│   │   │   ├── cognito-jwt-config.model.ts
│   │   │   ├── cognito-jwt-validator.adapter.ts
│   │   │   └── cognito.adapter.ts
│   │   ├── config
│   │   │   ├── app.ts
│   │   │   ├── beans.adapters.ts
│   │   │   ├── beans.controllers.ts
│   │   │   ├── beans.middlewares.ts
│   │   │   ├── beans.repositories.ts
│   │   │   ├── beans.routes.ts
│   │   │   ├── beans.usecases.ts
│   │   │   ├── data-source.ts
│   │   │   └── koa-loader.ts
│   │   ├── logger
│   │   │   └── console-logger.adapter.ts
│   │   ├── persistence
│   │   │   ├── entity
│   │   │   │   ├── enum
│   │   │   │   │   └── user-role.enum.ts
│   │   │   │   └── user.entity.ts
│   │   │   ├── mapper
│   │   │   │   └── user.mapper.repository.ts
│   │   │   ├── migration
│   │   │   │   └── 1680000000000-CreateUsersTable.ts
│   │   │   └── user.repository.adapter.ts
│   │   └── rest
│   │       ├── controllers
│   │       │   ├── auth.controller.ts
│   │       │   └── user.controller.ts
│   │       ├── decorators
│   │       │   └── validation-tips.decorator.ts
│   │       ├── mapper
│   │       │   ├── auth.mapper.rest.ts
│   │       │   └── user.mapper.rest.ts
│   │       ├── middlewares
│   │       │   ├── authentication.middleware.ts
│   │       │   ├── http-exception.middleware.ts
│   │       │   └── validate-request.middleware.ts
│   │       ├── request
│   │       │   ├── auth-signin.request.ts
│   │       │   ├── edit-account.request.ts
│   │       │   └── id.param.request.ts
│   │       ├── response
│   │       │   ├── auth.response.ts
│   │       │   ├── success.response.ts
│   │       │   └── user.response.ts
│   │       └── routes
│   │           ├── auth.routes.ts
│   │           ├── index.ts
│   │           ├── route.module.ts
│   │           └── user.routes.ts
│   ├── core
│   │   ├── application
│   │   │   └── usecases
│   │   │       ├── auth-sign-in-or-register.usecase.ts
│   │   │       ├── get-all-users.usecase.ts
│   │   │       ├── get-user-by-email.usecase.ts
│   │   │       ├── get-user-by-id.usecase.ts
│   │   │       ├── update-user-account.usecase.ts
│   │   │       └── user-create-or-get.usecase.ts
│   │   ├── domain
│   │   │   ├── auth
│   │   │   │   ├── auth-context.model.ts
│   │   │   │   └── jwt-claims.model.ts
│   │   │   ├── auth-sign-in-or-egister.model.ts
│   │   │   ├── auth.model.ts
│   │   │   ├── enums
│   │   │   │   └── user-role.enum.ts
│   │   │   └── user.model.ts
│   │   ├── error
│   │   │   ├── enum
│   │   │   │   └── error-code.enum.ts
│   │   │   ├── exception
│   │   │   │   ├── authentication.exception.ts
│   │   │   │   ├── base-detail.exception.ts
│   │   │   │   ├── base-domain.exception.ts
│   │   │   │   ├── forbidden.exception.ts
│   │   │   │   ├── internal-server-error.exception.ts
│   │   │   │   ├── not-found.exception.ts
│   │   │   │   └── unprocessable-entity.exception.ts
│   │   │   ├── factory
│   │   │   │   └── validation-exception.factory.ts
│   │   │   └── model
│   │   │       ├── domain-error.model.ts
│   │   │       └── error-detail.model.ts
│   │   ├── ports
│   │   │   ├── inbound
│   │   │   │   └── usecase
│   │   │   │       ├── auth-sign-in-or-register.usecase.port.ts
│   │   │   │       ├── get-all-users.usecase.port.ts
│   │   │   │       ├── get-user-by-email.usecase.port.ts
│   │   │   │       ├── get-user-by-id.usecase.port.ts
│   │   │   │       ├── update-user-account.usecase.port.ts
│   │   │   │       └── user-create-or-get.usecase.port.ts
│   │   │   └── outbound
│   │   │       ├── auth
│   │   │       │   ├── cognito-config.model.ts
│   │   │       │   ├── cognito.port.ts
│   │   │       │   └── jwt-validator.port.ts
│   │   │       ├── logger
│   │   │       │   └── logger.port.ts
│   │   │       └── repository
│   │   │           └── user.repository.port.ts
│   │   └── validation
│   ├── main.ts
│   └── tools
│       ├── run-migrations.ts
│       └── seed
│           └── index.ts
├── tsconfig.build.json
├── tsconfig.eslint.json
└── tsconfig.json

42 directories, 88 files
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

> Feito por Everton Robeto de Oliveira <ever.robertodeoliveira@gmail.com>
