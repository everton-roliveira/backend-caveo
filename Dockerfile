# Multi-stage Dockerfile para construir e executar a API

# Stage 1: build
FROM node:18-alpine AS builder
WORKDIR /app

# Dependências
COPY package*.json ./
RUN npm ci

# Configurações de TypeScript
COPY tsconfig*.json ./

# Código fonte e scripts
COPY src ./src
COPY scripts ./scripts

# Build para dist/
RUN npm run build

# Stage 2: produção
FROM node:18-alpine AS production
WORKDIR /app
ENV NODE_ENV=production
ENV NPM_CONFIG_LEGACY_PEER_DEPS=true

# Instala apenas deps de produção
COPY package*.json ./
RUN npm ci --omit=dev --no-audit --no-fund

# Copia artefatos de build
COPY --from=builder /app/dist ./dist

# Porta padrão
EXPOSE 3000

# Comando de inicialização
CMD ["npm", "run", "start"]