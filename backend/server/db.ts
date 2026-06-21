import { eq, and } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import {
  InsertUser,
  users,
  tenants,
  InsertTenant,
  Tenant,
  tenantUsers,
  InsertTenantUser,
  usuariosEmpresa,
  InsertUsuarioEmpresa,
  UsuarioEmpresa,
  departamentos,
  InsertDepartamento,
  clientes,
  InsertCliente,
  produtos,
  InsertProduto,
  pedidos,
  InsertPedido,
  orcamentos,
  InsertOrcamento,
  contasReceber,
  InsertContaReceber,
  contasPagar,
  InsertContaPagar,
  auditoria,
  InsertAuditoria,
} from "../drizzle/schema";
import { ENV } from "./_core/env";

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = "admin";
      updateSet.role = "admin";
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// ============================================================================
// TENANT (EMPRESA) - Funções de gestão de tenants
// ============================================================================

export async function createTenant(data: InsertTenant): Promise<Tenant | null> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot create tenant: database not available");
    return null;
  }

  try {
    const result = await db.insert(tenants).values(data);
    const tenantId = (result as any).insertId as number;
    const created = await db.select().from(tenants).where(eq(tenants.id, tenantId)).limit(1);
    return created.length > 0 ? created[0] : null;
  } catch (error) {
    console.error("[Database] Failed to create tenant:", error);
    throw error;
  }
}

export async function getTenantById(tenantId: number): Promise<Tenant | null> {
  const db = await getDb();
  if (!db) return null;

  const result = await db.select().from(tenants).where(eq(tenants.id, tenantId)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function getTenantBySubdominio(subdominio: string): Promise<Tenant | null> {
  const db = await getDb();
  if (!db) return null;

  const result = await db.select().from(tenants).where(eq(tenants.subdominio, subdominio)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function updateTenant(tenantId: number, data: Partial<InsertTenant>): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(tenants).set({ ...data, updatedAt: new Date() }).where(eq(tenants.id, tenantId));
}

// ============================================================================
// TENANT_USER - Relacionamento usuários-tenants com RBAC
// ============================================================================

export async function createTenantUser(data: InsertTenantUser): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.insert(tenantUsers).values(data);
}

export async function getTenantUsersByUserId(userId: number) {
  const db = await getDb();
  if (!db) return [];

  return db.select().from(tenantUsers).where(eq(tenantUsers.userId, userId));
}

export async function getTenantUsersByTenantId(tenantId: number) {
  const db = await getDb();
  if (!db) return [];

  return db.select().from(tenantUsers).where(eq(tenantUsers.tenantId, tenantId));
}

// ============================================================================
// USUARIO_EMPRESA - Usuários dentro de um tenant
// ============================================================================

export async function createUsuarioEmpresa(data: InsertUsuarioEmpresa): Promise<UsuarioEmpresa | null> {
  const db = await getDb();
  if (!db) return null;

  try {
    const result = await db.insert(usuariosEmpresa).values(data);
    const usuarioId = (result as any).insertId as number;
    const created = await db.select().from(usuariosEmpresa).where(eq(usuariosEmpresa.id, usuarioId)).limit(1);
    return created.length > 0 ? created[0] : null;
  } catch (error) {
    console.error("[Database] Failed to create usuario empresa:", error);
    throw error;
  }
}

export async function getUsuariosEmpresaByTenantId(tenantId: number) {
  const db = await getDb();
  if (!db) return [];

  return db.select().from(usuariosEmpresa).where(eq(usuariosEmpresa.tenantId, tenantId));
}

export async function updateUsuarioEmpresa(usuarioId: number, data: Partial<InsertUsuarioEmpresa>): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(usuariosEmpresa).set({ ...data, updatedAt: new Date() }).where(eq(usuariosEmpresa.id, usuarioId));
}

// ============================================================================
// DEPARTAMENTO - Departamentos por tenant
// ============================================================================

export async function createDepartamento(data: InsertDepartamento) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(departamentos).values(data);
  return (result as any).insertId;
}

export async function getDepartamentosByTenantId(tenantId: number) {
  const db = await getDb();
  if (!db) return [];

  return db.select().from(departamentos).where(eq(departamentos.tenantId, tenantId));
}

// ============================================================================
// CLIENTE - Clientes por tenant
// ============================================================================

export async function createCliente(data: InsertCliente) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(clientes).values(data);
  return (result as any).insertId;
}

export async function getClientesByTenantId(tenantId: number) {
  const db = await getDb();
  if (!db) return [];

  return db.select().from(clientes).where(eq(clientes.tenantId, tenantId));
}

export async function getClienteById(clienteId: number) {
  const db = await getDb();
  if (!db) return null;

  const result = await db.select().from(clientes).where(eq(clientes.id, clienteId)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function updateCliente(clienteId: number, data: Partial<InsertCliente>): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(clientes).set({ ...data, updatedAt: new Date() }).where(eq(clientes.id, clienteId));
}

// ============================================================================
// PRODUTO - Produtos/Serviços por tenant
// ============================================================================

export async function createProduto(data: InsertProduto) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(produtos).values(data);
  return (result as any).insertId;
}

export async function getProdutosByTenantId(tenantId: number) {
  const db = await getDb();
  if (!db) return [];

  return db.select().from(produtos).where(eq(produtos.tenantId, tenantId));
}

export async function getProdutoById(produtoId: number) {
  const db = await getDb();
  if (!db) return null;

  const result = await db.select().from(produtos).where(eq(produtos.id, produtoId)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function updateProduto(produtoId: number, data: Partial<InsertProduto>): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(produtos).set({ ...data, updatedAt: new Date() }).where(eq(produtos.id, produtoId));
}

// ============================================================================
// PEDIDO - Pedidos por tenant
// ============================================================================

export async function createPedido(data: InsertPedido) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(pedidos).values(data);
  return (result as any).insertId;
}

export async function getPedidosByTenantId(tenantId: number) {
  const db = await getDb();
  if (!db) return [];

  return db.select().from(pedidos).where(eq(pedidos.tenantId, tenantId));
}

export async function getPedidoById(pedidoId: number) {
  const db = await getDb();
  if (!db) return null;

  const result = await db.select().from(pedidos).where(eq(pedidos.id, pedidoId)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function updatePedido(pedidoId: number, data: Partial<InsertPedido>): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(pedidos).set({ ...data, updatedAt: new Date() }).where(eq(pedidos.id, pedidoId));
}

// ============================================================================
// ORCAMENTO - Orçamentos por tenant
// ============================================================================

export async function createOrcamento(data: InsertOrcamento) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(orcamentos).values(data);
  return (result as any).insertId;
}

export async function getOrcamentosByTenantId(tenantId: number) {
  const db = await getDb();
  if (!db) return [];

  return db.select().from(orcamentos).where(eq(orcamentos.tenantId, tenantId));
}

export async function getOrcamentoById(orcamentoId: number) {
  const db = await getDb();
  if (!db) return null;

  const result = await db.select().from(orcamentos).where(eq(orcamentos.id, orcamentoId)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function updateOrcamento(orcamentoId: number, data: Partial<InsertOrcamento>): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(orcamentos).set({ ...data, updatedAt: new Date() }).where(eq(orcamentos.id, orcamentoId));
}

// ============================================================================
// CONTA_RECEBER - Contas a receber por tenant
// ============================================================================

export async function createContaReceber(data: InsertContaReceber) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(contasReceber).values(data);
  return (result as any).insertId;
}

export async function getContasReceberByTenantId(tenantId: number) {
  const db = await getDb();
  if (!db) return [];

  return db.select().from(contasReceber).where(eq(contasReceber.tenantId, tenantId));
}

export async function updateContaReceber(contaId: number, data: Partial<InsertContaReceber>): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(contasReceber).set({ ...data, updatedAt: new Date() }).where(eq(contasReceber.id, contaId));
}

// ============================================================================
// CONTA_PAGAR - Contas a pagar por tenant
// ============================================================================

export async function createContaPagar(data: InsertContaPagar) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(contasPagar).values(data);
  return (result as any).insertId;
}

export async function getContasPagarByTenantId(tenantId: number) {
  const db = await getDb();
  if (!db) return [];

  return db.select().from(contasPagar).where(eq(contasPagar.tenantId, tenantId));
}

export async function updateContaPagar(contaId: number, data: Partial<InsertContaPagar>): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(contasPagar).set({ ...data, updatedAt: new Date() }).where(eq(contasPagar.id, contaId));
}

// ============================================================================
// AUDITORIA - Log de alterações
// ============================================================================

export async function createAuditLog(data: InsertAuditoria): Promise<void> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot create audit log: database not available");
    return;
  }

  try {
    await db.insert(auditoria).values(data);
  } catch (error) {
    console.error("[Database] Failed to create audit log:", error);
  }
}
