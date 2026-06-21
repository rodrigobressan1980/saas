import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, decimal, boolean, date, json } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * TENANT (EMPRESA) - Multi-tenant isolation
 * Cada empresa é um tenant isolado no sistema
 */
export const tenants = mysqlTable("tenants", {
  id: int("id").autoincrement().primaryKey(),
  razaoSocial: varchar("razaoSocial", { length: 150 }).notNull(),
  nomeFantasia: varchar("nomeFantasia", { length: 100 }).notNull(),
  cnpj: varchar("cnpj", { length: 14 }).notNull().unique(),
  email: varchar("email", { length: 320 }).notNull(),
  telefone: varchar("telefone", { length: 20 }),
  cep: varchar("cep", { length: 8 }),
  logradouro: varchar("logradouro", { length: 255 }),
  numero: varchar("numero", { length: 10 }),
  complemento: varchar("complemento", { length: 255 }),
  bairro: varchar("bairro", { length: 100 }),
  cidade: varchar("cidade", { length: 100 }),
  estado: varchar("estado", { length: 2 }),
  pais: varchar("pais", { length: 100 }).default("Brasil"),
  ramoAtividade: json("ramoAtividade"), // Array de ramos
  logoUrl: varchar("logoUrl", { length: 500 }),
  plano: mysqlEnum("plano", ["free", "starter", "pro", "enterprise"]).default("free").notNull(),
  subdominio: varchar("subdominio", { length: 50 }).notNull().unique(),
  status: mysqlEnum("status", ["pendente", "ativo", "suspenso", "cancelado"]).default("pendente").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Tenant = typeof tenants.$inferSelect;
export type InsertTenant = typeof tenants.$inferInsert;

/**
 * TENANT_USER - Relacionamento entre usuários e tenants
 * Um usuário pode ter acesso a múltiplos tenants
 */
export const tenantUsers = mysqlTable("tenant_users", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  tenantId: int("tenantId").notNull(),
  role: mysqlEnum("role", ["admin", "gerente", "vendedor", "operacional", "financeiro", "viewer"]).default("viewer").notNull(),
  status: mysqlEnum("status", ["ativo", "inativo", "bloqueado", "aguardando_confirmacao"]).default("ativo").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type TenantUser = typeof tenantUsers.$inferSelect;
export type InsertTenantUser = typeof tenantUsers.$inferInsert;

/**
 * DEPARTAMENTO - Departamentos dentro de um tenant
 */
export const departamentos = mysqlTable("departamentos", {
  id: int("id").autoincrement().primaryKey(),
  tenantId: int("tenantId").notNull(),
  nome: varchar("nome", { length: 100 }).notNull(),
  descricao: text("descricao"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Departamento = typeof departamentos.$inferSelect;
export type InsertDepartamento = typeof departamentos.$inferInsert;

/**
 * USUARIO_EMPRESA - Usuários dentro de um tenant
 */
export const usuariosEmpresa = mysqlTable("usuarios_empresa", {
  id: int("id").autoincrement().primaryKey(),
  tenantId: int("tenantId").notNull(),
  userId: int("userId"),
  nome: varchar("nome", { length: 150 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  cpf: varchar("cpf", { length: 11 }).notNull(),
  telefone: varchar("telefone", { length: 20 }),
  fotoUrl: varchar("fotoUrl", { length: 500 }),
  cargo: varchar("cargo", { length: 100 }),
  departamentoId: int("departamentoId"),
  dataAdmissao: date("dataAdmissao"),
  status: mysqlEnum("status", ["ativo", "inativo", "bloqueado", "aguardando_confirmacao"]).default("ativo").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type UsuarioEmpresa = typeof usuariosEmpresa.$inferSelect;
export type InsertUsuarioEmpresa = typeof usuariosEmpresa.$inferInsert;

/**
 * CLIENTE - Clientes de um tenant
 */
export const clientes = mysqlTable("clientes", {
  id: int("id").autoincrement().primaryKey(),
  tenantId: int("tenantId").notNull(),
  nome: varchar("nome", { length: 150 }).notNull(),
  email: varchar("email", { length: 320 }),
  cpfCnpj: varchar("cpfCnpj", { length: 14 }),
  telefone: varchar("telefone", { length: 20 }),
  cep: varchar("cep", { length: 8 }),
  logradouro: varchar("logradouro", { length: 255 }),
  numero: varchar("numero", { length: 10 }),
  complemento: varchar("complemento", { length: 255 }),
  bairro: varchar("bairro", { length: 100 }),
  cidade: varchar("cidade", { length: 100 }),
  estado: varchar("estado", { length: 2 }),
  status: mysqlEnum("status", ["ativo", "inativo", "bloqueado"]).default("ativo").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Cliente = typeof clientes.$inferSelect;
export type InsertCliente = typeof clientes.$inferInsert;

/**
 * CATEGORIA_PRODUTO - Categorias de produtos
 */
export const categoriasProduto = mysqlTable("categorias_produto", {
  id: int("id").autoincrement().primaryKey(),
  tenantId: int("tenantId").notNull(),
  nome: varchar("nome", { length: 100 }).notNull(),
  descricao: text("descricao"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type CategoriaProduto = typeof categoriasProduto.$inferSelect;
export type InsertCategoriaProduto = typeof categoriasProduto.$inferInsert;

/**
 * PRODUTO - Produtos/Serviços
 */
export const produtos = mysqlTable("produtos", {
  id: int("id").autoincrement().primaryKey(),
  tenantId: int("tenantId").notNull(),
  categoriaId: int("categoriaId"),
  nome: varchar("nome", { length: 150 }).notNull(),
  descricao: text("descricao"),
  codigo: varchar("codigo", { length: 50 }).notNull(),
  preco: decimal("preco", { precision: 10, scale: 2 }).notNull(),
  estoque: int("estoque").default(0).notNull(),
  imagemUrl: varchar("imagemUrl", { length: 500 }),
  status: mysqlEnum("status", ["ativo", "inativo"]).default("ativo").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Produto = typeof produtos.$inferSelect;
export type InsertProduto = typeof produtos.$inferInsert;

/**
 * PEDIDO - Pedidos de venda
 */
export const pedidos = mysqlTable("pedidos", {
  id: int("id").autoincrement().primaryKey(),
  tenantId: int("tenantId").notNull(),
  clienteId: int("clienteId").notNull(),
  numero: varchar("numero", { length: 50 }).notNull(),
  data: date("data").notNull(),
  subtotal: decimal("subtotal", { precision: 10, scale: 2 }).notNull(),
  desconto: decimal("desconto", { precision: 10, scale: 2 }).default("0"),
  total: decimal("total", { precision: 10, scale: 2 }).notNull(),
  status: mysqlEnum("status", ["rascunho", "pendente", "confirmado", "enviado", "entregue", "cancelado"]).default("rascunho").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Pedido = typeof pedidos.$inferSelect;
export type InsertPedido = typeof pedidos.$inferInsert;

/**
 * ITEM_PEDIDO - Itens de um pedido
 */
export const itensPedido = mysqlTable("itens_pedido", {
  id: int("id").autoincrement().primaryKey(),
  pedidoId: int("pedidoId").notNull(),
  produtoId: int("produtoId").notNull(),
  quantidade: int("quantidade").notNull(),
  precoUnitario: decimal("precoUnitario", { precision: 10, scale: 2 }).notNull(),
  desconto: decimal("desconto", { precision: 10, scale: 2 }).default("0"),
  total: decimal("total", { precision: 10, scale: 2 }).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type ItemPedido = typeof itensPedido.$inferSelect;
export type InsertItemPedido = typeof itensPedido.$inferInsert;

/**
 * ORCAMENTO - Orçamentos
 */
export const orcamentos = mysqlTable("orcamentos", {
  id: int("id").autoincrement().primaryKey(),
  tenantId: int("tenantId").notNull(),
  clienteId: int("clienteId").notNull(),
  numero: varchar("numero", { length: 50 }).notNull(),
  data: date("data").notNull(),
  dataValidade: date("dataValidade"),
  subtotal: decimal("subtotal", { precision: 10, scale: 2 }).notNull(),
  desconto: decimal("desconto", { precision: 10, scale: 2 }).default("0"),
  total: decimal("total", { precision: 10, scale: 2 }).notNull(),
  status: mysqlEnum("status", ["rascunho", "enviado", "aceito", "rejeitado", "expirado"]).default("rascunho").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Orcamento = typeof orcamentos.$inferSelect;
export type InsertOrcamento = typeof orcamentos.$inferInsert;

/**
 * ITEM_ORCAMENTO - Itens de um orçamento
 */
export const itensOrcamento = mysqlTable("itens_orcamento", {
  id: int("id").autoincrement().primaryKey(),
  orcamentoId: int("orcamentoId").notNull(),
  produtoId: int("produtoId").notNull(),
  quantidade: int("quantidade").notNull(),
  precoUnitario: decimal("precoUnitario", { precision: 10, scale: 2 }).notNull(),
  desconto: decimal("desconto", { precision: 10, scale: 2 }).default("0"),
  total: decimal("total", { precision: 10, scale: 2 }).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type ItemOrcamento = typeof itensOrcamento.$inferSelect;
export type InsertItemOrcamento = typeof itensOrcamento.$inferInsert;

/**
 * CONTA_RECEBER - Contas a receber
 */
export const contasReceber = mysqlTable("contas_receber", {
  id: int("id").autoincrement().primaryKey(),
  tenantId: int("tenantId").notNull(),
  pedidoId: int("pedidoId"),
  clienteId: int("clienteId").notNull(),
  numero: varchar("numero", { length: 50 }).notNull(),
  dataEmissao: date("dataEmissao").notNull(),
  dataVencimento: date("dataVencimento").notNull(),
  dataPagamento: date("dataPagamento"),
  valor: decimal("valor", { precision: 10, scale: 2 }).notNull(),
  juros: decimal("juros", { precision: 10, scale: 2 }).default("0"),
  multa: decimal("multa", { precision: 10, scale: 2 }).default("0"),
  valorPago: decimal("valorPago", { precision: 10, scale: 2 }).default("0"),
  status: mysqlEnum("status", ["pendente", "pago", "atrasado", "cancelado"]).default("pendente").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type ContaReceber = typeof contasReceber.$inferSelect;
export type InsertContaReceber = typeof contasReceber.$inferInsert;

/**
 * CONTA_PAGAR - Contas a pagar
 */
export const contasPagar = mysqlTable("contas_pagar", {
  id: int("id").autoincrement().primaryKey(),
  tenantId: int("tenantId").notNull(),
  numero: varchar("numero", { length: 50 }).notNull(),
  fornecedor: varchar("fornecedor", { length: 150 }).notNull(),
  dataEmissao: date("dataEmissao").notNull(),
  dataVencimento: date("dataVencimento").notNull(),
  dataPagamento: date("dataPagamento"),
  valor: decimal("valor", { precision: 10, scale: 2 }).notNull(),
  juros: decimal("juros", { precision: 10, scale: 2 }).default("0"),
  multa: decimal("multa", { precision: 10, scale: 2 }).default("0"),
  valorPago: decimal("valorPago", { precision: 10, scale: 2 }).default("0"),
  status: mysqlEnum("status", ["pendente", "pago", "atrasado", "cancelado"]).default("pendente").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type ContaPagar = typeof contasPagar.$inferSelect;
export type InsertContaPagar = typeof contasPagar.$inferInsert;

/**
 * AUDITORIA - Log de todas as alterações no sistema
 */
export const auditoria = mysqlTable("auditoria", {
  id: int("id").autoincrement().primaryKey(),
  tenantId: int("tenantId").notNull(),
  usuarioId: int("usuarioId"),
  acao: varchar("acao", { length: 50 }).notNull(), // CREATE, UPDATE, DELETE, etc
  tabela: varchar("tabela", { length: 50 }).notNull(),
  registroId: int("registroId"),
  valorAnterior: json("valorAnterior"),
  valorNovo: json("valorNovo"),
  descricao: text("descricao"),
  ipAddress: varchar("ipAddress", { length: 45 }),
  userAgent: varchar("userAgent", { length: 500 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Auditoria = typeof auditoria.$inferSelect;
export type InsertAuditoria = typeof auditoria.$inferInsert;
