# EmpresaPro - Referência da API tRPC

## 📚 Índice

1. [Autenticação](#autenticação)
2. [Tenant](#tenant)
3. [Usuários](#usuários)
4. [Clientes](#clientes)
5. [Produtos](#produtos)
6. [Pedidos](#pedidos)
7. [Orçamentos](#orçamentos)
8. [Contas a Receber](#contas-a-receber)
9. [Contas a Pagar](#contas-a-pagar)
10. [Dashboard](#dashboard)
11. [Configurações](#configurações)

---

## Autenticação

### auth.login

Fazer login com email e senha.

**Request:**
```typescript
{
  email: string;
  password: string;
}
```

**Response:**
```typescript
{
  user: {
    id: number;
    email: string;
    nome: string;
    role: string;
    tenantId: number;
  };
  token: string;
}
```

**Exemplo:**
```bash
curl -X POST http://localhost:3000/api/trpc/auth.login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "usuario@empresa.com",
    "password": "senha123"
  }'
```

### auth.logout

Fazer logout (limpar sessão).

**Request:** (vazio)

**Response:**
```typescript
{
  success: boolean;
}
```

### auth.me

Obter dados do usuário autenticado.

**Request:** (vazio)

**Response:**
```typescript
{
  id: number;
  email: string;
  nome: string;
  role: string;
  tenantId: number;
}
```

---

## Tenant

### tenant.create

Criar nova empresa (tenant).

**Request:**
```typescript
{
  razaoSocial: string;
  nomeFantasia: string;
  cnpj: string;
  email: string;
  telefone: string;
  password: string;
}
```

**Response:**
```typescript
{
  id: number;
  razaoSocial: string;
  nomeFantasia: string;
  cnpj: string;
  plano: string;
  status: string;
}
```

### tenant.getById

Obter dados de uma empresa.

**Request:**
```typescript
{
  tenantId: number;
}
```

**Response:**
```typescript
{
  id: number;
  razaoSocial: string;
  nomeFantasia: string;
  cnpj: string;
  email: string;
  telefone: string;
  plano: string;
  status: string;
  createdAt: Date;
  updatedAt: Date;
}
```

### tenant.update

Atualizar dados de uma empresa.

**Request:**
```typescript
{
  tenantId: number;
  data: {
    nomeFantasia?: string;
    email?: string;
    telefone?: string;
    plano?: string;
  };
}
```

**Response:**
```typescript
{
  id: number;
  razaoSocial: string;
  nomeFantasia: string;
  cnpj: string;
  email: string;
  telefone: string;
  plano: string;
  status: string;
}
```

---

## Usuários

### usuariosEmpresa.create

Criar novo usuário na empresa.

**Request:**
```typescript
{
  tenantId: number;
  nome: string;
  email: string;
  role: "admin" | "gerente" | "vendedor" | "operacional" | "financeiro" | "viewer";
  password: string;
}
```

**Response:**
```typescript
{
  id: number;
  tenantId: number;
  nome: string;
  email: string;
  role: string;
  status: string;
  createdAt: Date;
}
```

### usuariosEmpresa.listByTenant

Listar usuários da empresa.

**Request:**
```typescript
{
  tenantId: number;
  limit?: number;
  offset?: number;
}
```

**Response:**
```typescript
{
  usuarios: Array<{
    id: number;
    nome: string;
    email: string;
    role: string;
    status: string;
    createdAt: Date;
  }>;
  total: number;
}
```

### usuariosEmpresa.update

Atualizar usuário.

**Request:**
```typescript
{
  tenantId: number;
  usuarioId: number;
  data: {
    nome?: string;
    email?: string;
    role?: string;
    status?: string;
  };
}
```

**Response:**
```typescript
{
  id: number;
  nome: string;
  email: string;
  role: string;
  status: string;
}
```

---

## Clientes

### clientes.create

Criar novo cliente.

**Request:**
```typescript
{
  tenantId: number;
  nome: string;
  email: string;
  cpfCnpj: string;
  telefone: string;
  endereco: string;
  numero: string;
  bairro: string;
  cidade: string;
  estado: string;
  cep: string;
}
```

**Response:**
```typescript
{
  id: number;
  tenantId: number;
  nome: string;
  email: string;
  cpfCnpj: string;
  status: string;
  createdAt: Date;
}
```

### clientes.listByTenant

Listar clientes da empresa.

**Request:**
```typescript
{
  tenantId: number;
  limit?: number;
  offset?: number;
  status?: string;
  search?: string;
}
```

**Response:**
```typescript
{
  clientes: Array<{
    id: number;
    nome: string;
    email: string;
    cpfCnpj: string;
    telefone: string;
    status: string;
    createdAt: Date;
  }>;
  total: number;
}
```

### clientes.getById

Obter dados de um cliente.

**Request:**
```typescript
{
  tenantId: number;
  clienteId: number;
}
```

**Response:**
```typescript
{
  id: number;
  tenantId: number;
  nome: string;
  email: string;
  cpfCnpj: string;
  telefone: string;
  endereco: string;
  numero: string;
  bairro: string;
  cidade: string;
  estado: string;
  cep: string;
  status: string;
  createdAt: Date;
  updatedAt: Date;
}
```

### clientes.update

Atualizar cliente.

**Request:**
```typescript
{
  tenantId: number;
  clienteId: number;
  data: {
    nome?: string;
    email?: string;
    telefone?: string;
    endereco?: string;
    status?: string;
  };
}
```

**Response:**
```typescript
{
  id: number;
  nome: string;
  email: string;
  status: string;
}
```

### clientes.delete

Deletar (inativar) cliente.

**Request:**
```typescript
{
  tenantId: number;
  clienteId: number;
}
```

**Response:**
```typescript
{
  success: boolean;
}
```

### clientes.stats

Obter estatísticas de clientes.

**Request:**
```typescript
{
  tenantId: number;
}
```

**Response:**
```typescript
{
  total: number;
  ativos: number;
  inativos: number;
  bloqueados: number;
}
```

---

## Produtos

### produtos.create

Criar novo produto.

**Request:**
```typescript
{
  tenantId: number;
  nome: string;
  descricao: string;
  codigo: string;
  preco: string;
  estoque: number;
  categoriaId: number;
  imagem?: string;
}
```

**Response:**
```typescript
{
  id: number;
  tenantId: number;
  nome: string;
  codigo: string;
  preco: string;
  estoque: number;
  status: string;
  createdAt: Date;
}
```

### produtos.listByTenant

Listar produtos da empresa.

**Request:**
```typescript
{
  tenantId: number;
  limit?: number;
  offset?: number;
  categoriaId?: number;
  status?: string;
  search?: string;
}
```

**Response:**
```typescript
{
  produtos: Array<{
    id: number;
    nome: string;
    codigo: string;
    preco: string;
    estoque: number;
    status: string;
  }>;
  total: number;
}
```

### produtos.getById

Obter dados de um produto.

**Request:**
```typescript
{
  tenantId: number;
  produtoId: number;
}
```

**Response:**
```typescript
{
  id: number;
  nome: string;
  descricao: string;
  codigo: string;
  preco: string;
  estoque: number;
  categoriaId: number;
  imagem: string;
  status: string;
  createdAt: Date;
}
```

### produtos.update

Atualizar produto.

**Request:**
```typescript
{
  tenantId: number;
  produtoId: number;
  data: {
    nome?: string;
    preco?: string;
    estoque?: number;
    status?: string;
  };
}
```

**Response:**
```typescript
{
  id: number;
  nome: string;
  preco: string;
  estoque: number;
}
```

### produtos.delete

Deletar (inativar) produto.

**Request:**
```typescript
{
  tenantId: number;
  produtoId: number;
}
```

**Response:**
```typescript
{
  success: boolean;
}
```

### produtos.stats

Obter estatísticas de produtos.

**Request:**
```typescript
{
  tenantId: number;
}
```

**Response:**
```typescript
{
  total: number;
  ativos: number;
  inativos: number;
  estoqueTotal: number;
  semEstoque: number;
  precoMedio: string;
}
```

---

## Pedidos

### pedidos.create

Criar novo pedido.

**Request:**
```typescript
{
  tenantId: number;
  clienteId: number;
  numero: string;
  data: Date;
  itens: Array<{
    produtoId: number;
    quantidade: number;
    preco: string;
  }>;
  desconto?: string;
}
```

**Response:**
```typescript
{
  id: number;
  numero: string;
  clienteId: number;
  total: string;
  status: string;
  createdAt: Date;
}
```

### pedidos.listByTenant

Listar pedidos da empresa.

**Request:**
```typescript
{
  tenantId: number;
  limit?: number;
  offset?: number;
  status?: string;
  clienteId?: number;
}
```

**Response:**
```typescript
{
  pedidos: Array<{
    id: number;
    numero: string;
    clienteId: number;
    data: Date;
    total: string;
    status: string;
  }>;
  total: number;
}
```

### pedidos.getById

Obter dados de um pedido.

**Request:**
```typescript
{
  tenantId: number;
  pedidoId: number;
}
```

**Response:**
```typescript
{
  id: number;
  numero: string;
  clienteId: number;
  data: Date;
  subtotal: string;
  desconto: string;
  total: string;
  status: string;
  itens: Array<{
    produtoId: number;
    quantidade: number;
    preco: string;
  }>;
}
```

### pedidos.changeStatus

Mudar status do pedido.

**Request:**
```typescript
{
  tenantId: number;
  pedidoId: number;
  status: "rascunho" | "pendente" | "confirmado" | "enviado" | "entregue" | "cancelado";
}
```

**Response:**
```typescript
{
  id: number;
  status: string;
  updatedAt: Date;
}
```

### pedidos.stats

Obter estatísticas de pedidos.

**Request:**
```typescript
{
  tenantId: number;
}
```

**Response:**
```typescript
{
  total: number;
  rascunho: number;
  pendente: number;
  confirmado: number;
  enviado: number;
  entregue: number;
  cancelado: number;
  totalVendas: string;
}
```

---

## Orçamentos

### orcamentos.create

Criar novo orçamento.

**Request:**
```typescript
{
  tenantId: number;
  clienteId: number;
  numero: string;
  data: Date;
  dataValidade: Date;
  itens: Array<{
    produtoId: number;
    quantidade: number;
    preco: string;
  }>;
  desconto?: string;
}
```

**Response:**
```typescript
{
  id: number;
  numero: string;
  clienteId: number;
  total: string;
  status: string;
  createdAt: Date;
}
```

### orcamentos.listByTenant

Listar orçamentos da empresa.

**Request:**
```typescript
{
  tenantId: number;
  limit?: number;
  offset?: number;
  status?: string;
}
```

**Response:**
```typescript
{
  orcamentos: Array<{
    id: number;
    numero: string;
    clienteId: number;
    data: Date;
    total: string;
    status: string;
  }>;
  total: number;
}
```

### orcamentos.changeStatus

Mudar status do orçamento.

**Request:**
```typescript
{
  tenantId: number;
  orcamentoId: number;
  status: "rascunho" | "enviado" | "aceito" | "rejeitado" | "expirado";
}
```

**Response:**
```typescript
{
  id: number;
  status: string;
  updatedAt: Date;
}
```

### orcamentos.stats

Obter estatísticas de orçamentos.

**Request:**
```typescript
{
  tenantId: number;
}
```

**Response:**
```typescript
{
  total: number;
  rascunho: number;
  enviado: number;
  aceito: number;
  rejeitado: number;
  expirado: number;
  totalOrcado: string;
}
```

---

## Contas a Receber

### contasReceber.listByTenant

Listar contas a receber.

**Request:**
```typescript
{
  tenantId: number;
  limit?: number;
  offset?: number;
  status?: string;
  clienteId?: number;
}
```

**Response:**
```typescript
{
  contas: Array<{
    id: number;
    numero: string;
    clienteId: number;
    valor: string;
    dataVencimento: Date;
    status: string;
  }>;
  total: number;
}
```

### contasReceber.update

Atualizar conta a receber (registrar pagamento).

**Request:**
```typescript
{
  tenantId: number;
  contaId: number;
  data: {
    status?: string;
    dataPagamento?: Date;
    valorPago?: string;
    juros?: string;
    multa?: string;
  };
}
```

**Response:**
```typescript
{
  id: number;
  status: string;
  valorPago: string;
  updatedAt: Date;
}
```

### contasReceber.stats

Obter estatísticas de contas a receber.

**Request:**
```typescript
{
  tenantId: number;
}
```

**Response:**
```typescript
{
  total: number;
  pendente: number;
  pago: number;
  atrasado: number;
  totalReceber: string;
  totalRecebido: string;
  saldoPendente: string;
  percentualRecebimento: number;
}
```

---

## Contas a Pagar

### contasPagar.listByTenant

Listar contas a pagar.

**Request:**
```typescript
{
  tenantId: number;
  limit?: number;
  offset?: number;
  status?: string;
}
```

**Response:**
```typescript
{
  contas: Array<{
    id: number;
    numero: string;
    valor: string;
    dataVencimento: Date;
    status: string;
  }>;
  total: number;
}
```

### contasPagar.update

Atualizar conta a pagar (registrar pagamento).

**Request:**
```typescript
{
  tenantId: number;
  contaId: number;
  data: {
    status?: string;
    dataPagamento?: Date;
    valorPago?: string;
    juros?: string;
    multa?: string;
  };
}
```

**Response:**
```typescript
{
  id: number;
  status: string;
  valorPago: string;
  updatedAt: Date;
}
```

### contasPagar.stats

Obter estatísticas de contas a pagar.

**Request:**
```typescript
{
  tenantId: number;
}
```

**Response:**
```typescript
{
  total: number;
  pendente: number;
  pago: number;
  atrasado: number;
  totalPagar: string;
  totalPago: string;
  saldoPendente: string;
  percentualPagamento: number;
}
```

---

## Dashboard

### dashboard.summary

Obter resumo executivo do dashboard.

**Request:**
```typescript
{
  tenantId: number;
}
```

**Response:**
```typescript
{
  clientes: {
    total: number;
    ativos: number;
  };
  produtos: {
    total: number;
    ativos: number;
  };
  pedidos: {
    total: number;
    confirmados: number;
  };
  vendas: string;
  receber: string;
  pagar: string;
  saldoLiquido: string;
}
```

### dashboard.vendasPorPeriodo

Obter vendas por período.

**Request:**
```typescript
{
  tenantId: number;
  periodo: "dia" | "semana" | "mes" | "ano";
  dataInicio?: Date;
  dataFim?: Date;
}
```

**Response:**
```typescript
{
  periodo: string;
  vendas: Array<{
    data: Date;
    total: string;
    quantidade: number;
  }>;
}
```

### dashboard.topClientes

Obter top 10 clientes por vendas.

**Request:**
```typescript
{
  tenantId: number;
}
```

**Response:**
```typescript
{
  clientes: Array<{
    id: number;
    nome: string;
    totalVendas: string;
    quantidadePedidos: number;
  }>;
}
```

---

## Configurações

### configuracoes.get

Obter configurações da empresa.

**Request:**
```typescript
{
  tenantId: number;
}
```

**Response:**
```typescript
{
  id: number;
  nomeFantasia: string;
  email: string;
  telefone: string;
  plano: string;
  logo?: string;
}
```

### configuracoes.update

Atualizar configurações da empresa.

**Request:**
```typescript
{
  tenantId: number;
  data: {
    nomeFantasia?: string;
    email?: string;
    telefone?: string;
    plano?: string;
    logo?: string;
  };
}
```

**Response:**
```typescript
{
  id: number;
  nomeFantasia: string;
  email: string;
  telefone: string;
  plano: string;
}
```

---

## Códigos de Status HTTP

| Código | Significado |
|--------|------------|
| 200 | OK - Requisição bem-sucedida |
| 201 | Created - Recurso criado |
| 400 | Bad Request - Dados inválidos |
| 401 | Unauthorized - Não autenticado |
| 403 | Forbidden - Sem permissão |
| 404 | Not Found - Recurso não encontrado |
| 500 | Internal Server Error - Erro no servidor |

---

## Tratamento de Erros

Todas as respostas de erro seguem este formato:

```typescript
{
  error: {
    code: string;
    message: string;
    details?: any;
  }
}
```

**Exemplo:**
```json
{
  "error": {
    "code": "INVALID_EMAIL",
    "message": "Email inválido",
    "details": {
      "field": "email",
      "value": "invalid-email"
    }
  }
}
```

---

**Versão da API:** 1.0.0
**Última Atualização:** Junho 2026
