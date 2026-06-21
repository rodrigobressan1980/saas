# 🚀 EmpresaPro - Sistema SaaS de Gestão Empresarial

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D20.0.0-brightgreen)](https://nodejs.org/)
[![React Version](https://img.shields.io/badge/react-18.0-blue)](https://react.dev/)
[![Next.js Version](https://img.shields.io/badge/next.js-14.0-black)](https://nextjs.org/)
[![PostgreSQL Version](https://img.shields.io/badge/postgresql-%3E%3D15.0-336791)](https://www.postgresql.org/)

Sistema completo de gestão empresarial com CRM, Vendas, Financeiro, Catálogo de Produtos e Dashboard integrado.

---

## 📋 Características

### ✅ Módulos Implementados

- **Autenticação e Tenant** - Multi-tenant com isolamento de dados
- **CRM** - Gestão completa de clientes
- **Vendas** - Pedidos, orçamentos e cotações
- **Financeiro** - Contas a receber e pagar
- **Catálogo** - Produtos e serviços com estoque
- **Dashboard** - KPIs e relatórios em tempo real
- **Configurações** - Gerenciamento de empresa e usuários

### 🔐 Segurança

- Autenticação JWT com expiracao configurável
- RBAC (Role-Based Access Control) com 6 níveis
- Isolamento de dados por tenant
- Validação de entrada com Zod
- Criptografia de senhas com bcrypt
- Auditoria completa de alterações

### ⚡ Performance

- Paginação de resultados
- Índices de banco de dados otimizados
- Caching inteligente
- Code splitting no frontend
- Lazy loading de componentes
- Compressão de assets

### 🏗️ Arquitetura

- **Backend:** Node.js + Express + tRPC
- **Frontend:** React 18 + Next.js 14
- **Banco:** PostgreSQL 15
- **ORM:** Drizzle
- **Estilização:** Tailwind CSS
- **Estado:** Zustand
- **Containerização:** Docker + Docker Compose

---

## 🚀 Quick Start

### Com Docker (Recomendado)

```bash
# Clonar repositório
git clone https://github.com/seu-usuario/empresapro.git
cd empresapro

# Iniciar containers
cd backend
docker-compose up -d

# Acessar
# Frontend: http://localhost:3001
# Backend: http://localhost:3000
# Database: localhost:5432
```

### Instalação Local

**Backend:**
```bash
cd backend
pnpm install
pnpm db:push
pnpm dev
```

**Frontend (novo terminal):**
```bash
cd frontend
pnpm install
pnpm dev
```

---

## 📖 Documentação

| Documento | Descrição |
|-----------|-----------|
| [TUTORIAL_COMPLETO.md](./docs/TUTORIAL_COMPLETO.md) | Guia passo-a-passo de instalação e uso |
| [API_REFERENCE.md](./docs/API_REFERENCE.md) | Referência completa da API tRPC |
| [DEPLOYMENT.md](./docs/DEPLOYMENT.md) | Guia de deployment em produção |

---

## 📁 Estrutura do Projeto

```
empresapro/
├── backend/                    # API Backend
│   ├── server/                 # Código da API
│   │   ├── _core/              # Núcleo (auth, context, etc)
│   │   ├── db.ts               # Funções de BD
│   │   └── routers.ts          # 50+ rotas tRPC
│   ├── drizzle/                # Banco de dados
│   │   ├── schema.ts           # 15 tabelas
│   │   └── migrations/         # Migrações SQL
│   ├── shared/                 # Código compartilhado
│   ├── package.json
│   ├── docker-compose.yml
│   └── Dockerfile.backend
│
├── frontend/                   # Interface Web
│   ├── app/
│   │   ├── auth/               # Login/Signup
│   │   ├── dashboard/          # Dashboard
│   │   ├── clientes/           # CRM
│   │   ├── produtos/           # Catálogo
│   │   ├── pedidos/            # Vendas
│   │   ├── orcamentos/         # Orçamentos
│   │   ├── financeiro/         # Financeiro
│   │   ├── configuracoes/      # Configurações
│   │   ├── components/         # Componentes
│   │   └── lib/                # Utilitários
│   ├── package.json
│   ├── tailwind.config.ts
│   └── Dockerfile
│
└── docs/                       # Documentação
    ├── TUTORIAL_COMPLETO.md
    ├── API_REFERENCE.md
    └── DEPLOYMENT.md
```

---

## 🔧 Configuração

### Variáveis de Ambiente

**Backend (.env):**
```env
DATABASE_URL=postgresql://user:password@localhost:5432/empresapro
JWT_SECRET=sua-chave-secreta-muito-segura
PORT=3000
NODE_ENV=development
ALLOWED_ORIGINS=http://localhost:3001
```

**Frontend (.env.local):**
```env
NEXT_PUBLIC_API_URL=http://localhost:3000
```

---

## 🗄️ Banco de Dados

### Tabelas Implementadas

| Tabela | Descrição |
|--------|-----------|
| `tenants` | Empresas |
| `usuarios_empresa` | Usuários |
| `departamentos` | Departamentos |
| `clientes` | Clientes |
| `produtos` | Produtos/Serviços |
| `pedidos` | Pedidos de venda |
| `orcamentos` | Orçamentos |
| `contas_receber` | Contas a receber |
| `contas_pagar` | Contas a pagar |
| `auditoria` | Log de alterações |

### Executar Migrações

```bash
cd backend
pnpm db:push
```

---

## 🔌 API tRPC

### Endpoints Principais

**Autenticação:**
- `auth.login` - Fazer login
- `auth.logout` - Fazer logout
- `auth.me` - Obter usuário autenticado

**Clientes:**
- `clientes.create` - Criar cliente
- `clientes.listByTenant` - Listar clientes
- `clientes.getById` - Obter cliente
- `clientes.update` - Atualizar cliente
- `clientes.delete` - Deletar cliente

**Produtos:**
- `produtos.create` - Criar produto
- `produtos.listByTenant` - Listar produtos
- `produtos.getById` - Obter produto
- `produtos.update` - Atualizar produto
- `produtos.delete` - Deletar produto

**Pedidos:**
- `pedidos.create` - Criar pedido
- `pedidos.listByTenant` - Listar pedidos
- `pedidos.changeStatus` - Mudar status
- `pedidos.stats` - Estatísticas

**Dashboard:**
- `dashboard.summary` - Resumo executivo
- `dashboard.vendasPorPeriodo` - Vendas por período
- `dashboard.topClientes` - Top clientes

Veja [API_REFERENCE.md](./docs/API_REFERENCE.md) para documentação completa.

---

## 🧪 Testando

### Teste de Autenticação

```bash
curl -X POST http://localhost:3000/api/trpc/auth.login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "seu@email.com",
    "password": "sua-senha"
  }'
```

### Teste no Frontend

1. Abrir http://localhost:3001
2. Clicar em "Cadastrar"
3. Preencher dados da empresa
4. Fazer login
5. Navegar pelos módulos

---

## 🚀 Deploy

### Vercel (Frontend)

```bash
# Conectar repositório GitHub
# Vercel faz deploy automático

git push origin main
```

### Railway/Render (Backend)

1. Conectar repositório GitHub
2. Configurar variáveis de ambiente
3. Deploy automático

Veja [DEPLOYMENT.md](./docs/DEPLOYMENT.md) para guia completo.

---

## 📊 Roadmap

- [ ] Integracao com gateway de pagamento
- [ ] Notificacoes por email
- [ ] Aplicativo mobile (React Native)
- [ ] Relatorios PDF
- [ ] Integracao com contabilidade
- [ ] API publica para integradores
- [ ] Webhooks
- [ ] Automacoes
- [ ] IA para previsoes de vendas
- [ ] Marketplace de plugins

---

## 🤝 Contribuindo

Contribuicoes sao bem-vindas! Por favor:

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudancas (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

---

## 📝 Licença

Este projeto esta licenciado sob a Licenca MIT - veja o arquivo [LICENSE](./LICENSE) para detalhes.

---

## 📞 Suporte

- 📧 Email: suporte@empresapro.com
- 💬 Issues: https://github.com/seu-usuario/empresapro/issues
- 📚 Documentacao: https://docs.empresapro.com

---

## 👨‍💻 Desenvolvido por

**EmpresaPro Team**

---

## 🙏 Agradecimentos

- [Node.js](https://nodejs.org/)
- [React](https://react.dev/)
- [Next.js](https://nextjs.org/)
- [PostgreSQL](https://www.postgresql.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [tRPC](https://trpc.io/)

---

**Versão:** 1.0.0
**Última Atualização:** Junho 2026
**Status:** ✅ Pronto para Produção

---

## ⭐ Se este projeto foi útil, deixe uma estrela!

```
git star https://github.com/seu-usuario/empresapro
```
