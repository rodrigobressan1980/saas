# EmpresaPro - Tutorial Completo de Instalação e Deploy

## 📋 Índice

1. [Visão Geral](#visão-geral)
2. [Pré-requisitos](#pré-requisitos)
3. [Estrutura do Projeto](#estrutura-do-projeto)
4. [Instalação Local](#instalação-local)
5. [Instalação com Docker](#instalação-com-docker)
6. [Configuração do Banco de Dados](#configuração-do-banco-de-dados)
7. [Variáveis de Ambiente](#variáveis-de-ambiente)
8. [Testando a Aplicação](#testando-a-aplicação)
9. [Deploy no GitHub](#deploy-no-github)
10. [Deploy em Produção](#deploy-em-produção)
11. [Troubleshooting](#troubleshooting)

---

## Visão Geral

**EmpresaPro** é um sistema SaaS completo de gestão empresarial com:

- **Backend:** Node.js + Express + tRPC + PostgreSQL
- **Frontend:** React 18 + Next.js 14 + Tailwind CSS
- **Arquitetura:** Multi-tenant com isolamento de dados
- **Autenticação:** JWT com RBAC (6 roles)
- **Módulos:** CRM, Vendas, Financeiro, Catálogo, Dashboard

---

## Pré-requisitos

### Instalação Local

Você precisa ter instalado:

- **Node.js 20+** - [Download](https://nodejs.org/)
- **PostgreSQL 15+** - [Download](https://www.postgresql.org/)
- **pnpm 9+** - `npm install -g pnpm`
- **Git** - [Download](https://git-scm.com/)

### Com Docker

- **Docker** - [Download](https://www.docker.com/)
- **Docker Compose** - Incluído no Docker Desktop

---

## Estrutura do Projeto

```
empresapro/
├── backend/                    # API Backend
│   ├── server/
│   │   ├── _core/              # Núcleo da aplicação
│   │   │   ├── index.ts         # Entrada principal
│   │   │   ├── trpc.ts          # Configuração tRPC
│   │   │   ├── auth.ts          # Autenticação
│   │   │   ├── context.ts       # Contexto
│   │   │   └── ...
│   │   ├── db.ts                # Funções de BD
│   │   ├── routers.ts           # Rotas tRPC
│   │   └── storage.ts           # Armazenamento
│   ├── drizzle/
│   │   ├── schema.ts            # Definição das tabelas
│   │   ├── relations.ts         # Relacionamentos
│   │   └── migrations/          # Migrações SQL
│   ├── shared/
│   │   ├── types.ts             # Tipos TypeScript
│   │   └── const.ts             # Constantes
│   ├── package.json
│   ├── tsconfig.json
│   ├── docker-compose.yml
│   └── Dockerfile.backend
│
├── frontend/                   # Interface Web
│   ├── app/
│   │   ├── auth/                # Login/Signup
│   │   ├── dashboard/           # Dashboard
│   │   ├── clientes/            # CRM
│   │   ├── produtos/            # Catálogo
│   │   ├── pedidos/             # Vendas
│   │   ├── orcamentos/          # Orçamentos
│   │   ├── financeiro/          # Financeiro
│   │   ├── configuracoes/       # Configurações
│   │   ├── components/          # Componentes
│   │   ├── lib/                 # Utilitários
│   │   └── layout.tsx
│   ├── public/                  # Assets estáticos
│   ├── package.json
│   ├── tsconfig.json
│   ├── tailwind.config.ts
│   ├── next.config.js
│   └── Dockerfile
│
└── docs/                       # Documentação
    ├── TUTORIAL_COMPLETO.md    # Este arquivo
    ├── API_REFERENCE.md        # Referência da API
    └── DEPLOYMENT.md           # Guia de deploy
```

---

## Instalação Local

### 1. Clonar o Repositório

```bash
git clone https://github.com/seu-usuario/empresapro.git
cd empresapro
```

### 2. Instalar Backend

```bash
cd backend

# Instalar dependências
pnpm install

# Criar arquivo .env
cat > .env << EOF
# Database
DATABASE_URL=postgresql://empresapro:empresapro123@localhost:5432/empresapro

# JWT
JWT_SECRET=sua-chave-secreta-muito-segura-aqui

# API
PORT=3000
NODE_ENV=development

# CORS
ALLOWED_ORIGINS=http://localhost:3001,http://localhost:3000

# Email (opcional)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=seu-email@gmail.com
SMTP_PASS=sua-senha-app

# AWS S3 (opcional)
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=sua-chave
AWS_SECRET_ACCESS_KEY=sua-chave-secreta
EOF

# Executar migrações do banco
pnpm db:push

# Iniciar servidor
pnpm dev
```

O backend estará disponível em `http://localhost:3000`

### 3. Instalar Frontend

Em outro terminal:

```bash
cd frontend

# Instalar dependências
pnpm install

# Criar arquivo .env.local
cat > .env.local << EOF
NEXT_PUBLIC_API_URL=http://localhost:3000
EOF

# Iniciar servidor
pnpm dev
```

O frontend estará disponível em `http://localhost:3001`

### 4. Acessar a Aplicação

1. Abrir http://localhost:3001
2. Clicar em "Cadastrar"
3. Preencher dados da empresa:
   - Nome da Empresa
   - CNPJ
   - Email
   - Senha
4. Fazer login
5. Acessar o Dashboard

---

## Instalação com Docker

### 1. Clonar o Repositório

```bash
git clone https://github.com/seu-usuario/empresapro.git
cd empresapro
```

### 2. Configurar Variáveis de Ambiente

```bash
cd backend

# Criar arquivo .env
cat > .env << EOF
DATABASE_URL=postgresql://empresapro:empresapro123@postgres:5432/empresapro
JWT_SECRET=sua-chave-secreta-muito-segura-aqui
PORT=3000
NODE_ENV=production
ALLOWED_ORIGINS=http://localhost:3001,http://localhost:3000
EOF
```

### 3. Iniciar com Docker Compose

```bash
# Na raiz do projeto (onde está docker-compose.yml)
docker-compose up -d

# Verificar status
docker-compose ps
```

**Serviços iniciados:**
- Frontend: http://localhost:3001
- Backend: http://localhost:3000
- Database: localhost:5432

### 4. Parar os Containers

```bash
docker-compose down

# Com limpeza de volumes
docker-compose down -v
```

---

## Configuração do Banco de Dados

### Instalação Local do PostgreSQL

#### Windows
1. Baixar instalador de https://www.postgresql.org/download/windows/
2. Executar instalador
3. Configurar senha do usuário `postgres`
4. Selecionar porta padrão (5432)

#### macOS
```bash
# Com Homebrew
brew install postgresql@15
brew services start postgresql@15
```

#### Linux (Ubuntu/Debian)
```bash
sudo apt-get update
sudo apt-get install postgresql postgresql-contrib

# Iniciar serviço
sudo systemctl start postgresql
```

### Criar Banco de Dados

```bash
# Conectar como usuário postgres
psql -U postgres

# Criar banco de dados
CREATE DATABASE empresapro;
CREATE USER empresapro WITH PASSWORD 'empresapro123';
ALTER ROLE empresapro SET client_encoding TO 'utf8';
ALTER ROLE empresapro SET default_transaction_isolation TO 'read committed';
ALTER ROLE empresapro SET default_transaction_deferrable TO on;
ALTER ROLE empresapro SET default_transaction_read_only TO off;
GRANT ALL PRIVILEGES ON DATABASE empresapro TO empresapro;
\q
```

### Executar Migrações

```bash
cd backend
pnpm db:push
```

---

## Variáveis de Ambiente

### Backend (.env)

```env
# Database
DATABASE_URL=postgresql://user:password@localhost:5432/empresapro

# JWT
JWT_SECRET=sua-chave-secreta-muito-segura-aqui
JWT_EXPIRES_IN=7d

# API
PORT=3000
NODE_ENV=development

# CORS
ALLOWED_ORIGINS=http://localhost:3001,http://localhost:3000

# Email
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=seu-email@gmail.com
SMTP_PASS=sua-senha-app
SMTP_FROM=noreply@empresapro.com

# AWS S3
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=sua-chave
AWS_SECRET_ACCESS_KEY=sua-chave-secreta
AWS_S3_BUCKET=empresapro-bucket

# Redis (opcional)
REDIS_URL=redis://localhost:6379

# Logging
LOG_LEVEL=info
```

### Frontend (.env.local)

```env
NEXT_PUBLIC_API_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME=EmpresaPro
```

---

## Testando a Aplicação

### 1. Teste de Autenticação

```bash
# Login
curl -X POST http://localhost:3000/api/trpc/auth.login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "seu@email.com",
    "password": "sua-senha"
  }'

# Resposta esperada:
# {
#   "result": {
#     "data": {
#       "user": {...},
#       "token": "jwt-token-aqui"
#     }
#   }
# }
```

### 2. Teste de Criação de Cliente

```bash
curl -X POST http://localhost:3000/api/trpc/clientes.create \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer seu-jwt-token" \
  -d '{
    "tenantId": 1,
    "nome": "Cliente Teste",
    "email": "cliente@teste.com",
    "cpfCnpj": "12345678901234",
    "telefone": "11999999999",
    "endereco": "Rua Teste, 123",
    "cidade": "São Paulo",
    "estado": "SP"
  }'
```

### 3. Teste no Frontend

1. Abrir http://localhost:3001
2. Fazer login
3. Navegar pelos módulos
4. Criar clientes, produtos, pedidos
5. Verificar dashboard

---

## Deploy no GitHub

### 1. Criar Repositório

```bash
# Inicializar git
git init

# Adicionar origin
git remote add origin https://github.com/seu-usuario/empresapro.git

# Criar arquivo .gitignore
cat > .gitignore << EOF
# Dependencies
node_modules/
.pnp
.pnp.js

# Testing
coverage/

# Production
dist/
build/
.next/
out/

# Misc
.DS_Store
*.pem

# Debug
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Local env files
.env
.env.local
.env.*.local

# IDE
.vscode/
.idea/
*.swp
*.swo
*~
EOF

# Criar arquivo .gitattributes
cat > .gitattributes << EOF
* text=auto
*.js eol=lf
*.ts eol=lf
*.tsx eol=lf
*.json eol=lf
EOF
```

### 2. Fazer Commit Inicial

```bash
git add .
git commit -m "Initial commit: EmpresaPro SaaS v1.0.0"
git branch -M main
git push -u origin main
```

### 3. Adicionar Badges e Documentação

Criar `README.md` na raiz:

```markdown
# EmpresaPro - Sistema SaaS de Gestão Empresarial

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D20.0.0-brightgreen)](https://nodejs.org/)
[![React Version](https://img.shields.io/badge/react-18.0-blue)](https://react.dev/)

Sistema completo de gestão empresarial com CRM, Vendas, Financeiro e mais.

## 🚀 Quick Start

### Com Docker
\`\`\`bash
docker-compose up -d
\`\`\`

### Local
\`\`\`bash
# Backend
cd backend && pnpm install && pnpm dev

# Frontend
cd frontend && pnpm install && pnpm dev
\`\`\`

## 📖 Documentação

- [Tutorial Completo](./docs/TUTORIAL_COMPLETO.md)
- [Referência da API](./docs/API_REFERENCE.md)
- [Guia de Deploy](./docs/DEPLOYMENT.md)

## 📝 Licença

MIT - Veja LICENSE para detalhes
```

### 4. Adicionar GitHub Actions (CI/CD)

Criar `.github/workflows/test.yml`:

```yaml
name: Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    
    services:
      postgres:
        image: postgres:15
        env:
          POSTGRES_PASSWORD: postgres
          POSTGRES_DB: empresapro_test
        options: >-
          --health-cmd pg_isready
          --health-interval 10s
          --health-timeout 5s
          --health-retries 5
        ports:
          - 5432:5432

    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '20'
          cache: 'pnpm'
      
      - name: Install pnpm
        run: npm install -g pnpm
      
      - name: Install dependencies
        run: |
          cd backend && pnpm install
          cd ../frontend && pnpm install
      
      - name: Run tests
        run: |
          cd backend && pnpm test
          cd ../frontend && pnpm test
```

---

## Deploy em Produção

### Opção 1: Vercel (Frontend)

```bash
# Instalar Vercel CLI
npm i -g vercel

# Fazer deploy
cd frontend
vercel

# Configurar variáveis de ambiente na dashboard do Vercel
# NEXT_PUBLIC_API_URL=https://api.seu-dominio.com
```

### Opção 2: Railway (Backend + Frontend)

1. Conectar repositório GitHub em https://railway.app
2. Criar novo projeto
3. Adicionar PostgreSQL
4. Configurar variáveis de ambiente
5. Deploy automático

### Opção 3: Docker Hub + AWS

```bash
# Build da imagem
docker build -t seu-usuario/empresapro-backend:latest -f backend/Dockerfile.backend backend/

# Push para Docker Hub
docker push seu-usuario/empresapro-backend:latest

# Deploy em AWS ECS, Google Cloud Run, etc.
```

### Opção 4: Render.com

1. Conectar repositório GitHub
2. Criar novo Web Service
3. Selecionar branch `main`
4. Configurar build command: `pnpm install && pnpm build`
5. Configurar start command: `pnpm start`
6. Adicionar variáveis de ambiente
7. Deploy

---

## Troubleshooting

### Erro: "Cannot find module 'next'"

```bash
cd frontend
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### Erro: "Database connection refused"

```bash
# Verificar se PostgreSQL está rodando
psql -U postgres -c "SELECT 1"

# Se não estiver, iniciar:
# Windows: Services > PostgreSQL
# macOS: brew services start postgresql@15
# Linux: sudo systemctl start postgresql
```

### Erro: "Port 3000 already in use"

```bash
# Encontrar processo usando a porta
lsof -i :3000

# Matar processo
kill -9 <PID>

# Ou usar porta diferente
PORT=3001 pnpm dev
```

### Erro: "JWT_SECRET not set"

```bash
# Adicionar em .env
JWT_SECRET=sua-chave-secreta-muito-segura-aqui
```

### Erro: "CORS policy"

```bash
# Verificar ALLOWED_ORIGINS em .env
ALLOWED_ORIGINS=http://localhost:3001,http://localhost:3000
```

### Erro: "Migration failed"

```bash
# Resetar banco (cuidado - apaga dados)
cd backend
pnpm db:push --force

# Ou fazer push manual
pnpm drizzle-kit generate
pnpm drizzle-kit migrate
```

---

## Próximos Passos

1. ✅ Instalar e testar localmente
2. ✅ Fazer deploy no GitHub
3. ✅ Configurar CI/CD com GitHub Actions
4. ✅ Deploy em produção
5. ✅ Configurar domínio customizado
6. ✅ Adicionar SSL/HTTPS
7. ✅ Configurar backups automáticos
8. ✅ Monitoramento e alertas

---

## Suporte

- 📧 Email: suporte@empresapro.com
- 💬 Issues: https://github.com/seu-usuario/empresapro/issues
- 📚 Docs: https://docs.empresapro.com

---

**Versão:** 1.0.0
**Última Atualização:** Junho 2026
**Licença:** MIT
