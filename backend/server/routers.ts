import { z } from "zod";
import { COOKIE_NAME } from "../shared/const.js";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import * as db from "./db";

// ============================================================================
// VALIDAÇÃO DE SCHEMAS
// ============================================================================

const tenantCreateSchema = z.object({
  razaoSocial: z.string().min(1).max(150),
  nomeFantasia: z.string().min(1).max(100),
  cnpj: z.string().length(14),
  email: z.string().email(),
  telefone: z.string().optional(),
  cep: z.string().optional(),
  logradouro: z.string().optional(),
  numero: z.string().optional(),
  complemento: z.string().optional(),
  bairro: z.string().optional(),
  cidade: z.string().optional(),
  estado: z.string().optional(),
  pais: z.string().optional(),
  ramoAtividade: z.array(z.string()).optional(),
  logoUrl: z.string().optional(),
  plano: z.enum(["free", "starter", "pro", "enterprise"]).optional(),
  subdominio: z.string().min(3).max(50),
});

const departamentoCreateSchema = z.object({
  tenantId: z.number(),
  nome: z.string().min(1).max(100),
  descricao: z.string().optional(),
});

const tenantUserCreateSchema = z.object({
  userId: z.number(),
  tenantId: z.number(),
  role: z.enum(["admin", "gerente", "vendedor", "operacional", "financeiro", "viewer"]),
});

const usuarioEmpresaCreateSchema = z.object({
  tenantId: z.number(),
  nome: z.string().min(1).max(150),
  email: z.string().email(),
  cpf: z.string().length(11),
  telefone: z.string().optional(),
  cargo: z.string().optional(),
  departamentoId: z.number().optional(),
  dataAdmissao: z.date().optional(),
});

const clienteCreateSchema = z.object({
  tenantId: z.number(),
  nome: z.string().min(1).max(150),
  email: z.string().email().optional(),
  cpfCnpj: z.string().optional(),
  telefone: z.string().optional(),
  cep: z.string().optional(),
  logradouro: z.string().optional(),
  numero: z.string().optional(),
  complemento: z.string().optional(),
  bairro: z.string().optional(),
  cidade: z.string().optional(),
  estado: z.string().optional(),
});

const produtoCreateSchema = z.object({
  tenantId: z.number(),
  categoriaId: z.number().optional(),
  nome: z.string().min(1).max(150),
  descricao: z.string().optional(),
  codigo: z.string().min(1).max(50),
  preco: z.string().regex(/^\d+(\.\d{2})?$/),
  estoque: z.number().int().default(0),
  imagemUrl: z.string().optional(),
});

const pedidoCreateSchema = z.object({
  tenantId: z.number(),
  clienteId: z.number(),
  numero: z.string().min(1).max(50),
  data: z.date(),
  subtotal: z.string().regex(/^\d+(\.\d{2})?$/),
  desconto: z.string().regex(/^\d+(\.\d{2})?$/).optional(),
  total: z.string().regex(/^\d+(\.\d{2})?$/),
});

// ============================================================================
// ROUTERS
// ============================================================================

export const appRouter = router({
  system: systemRouter,

  // ========================================================================
  // AUTH - Autenticação
  // ========================================================================
  auth: router({
    me: publicProcedure.query((opts) => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),

  // ========================================================================
  // TENANT - Gestão de Empresas
  // ========================================================================
  tenant: router({
    // Criar novo tenant (empresa)
    create: publicProcedure.input(tenantCreateSchema).mutation(async ({ input }) => {
      const tenant = await db.createTenant({
        razaoSocial: input.razaoSocial,
        nomeFantasia: input.nomeFantasia,
        cnpj: input.cnpj,
        email: input.email,
        telefone: input.telefone,
        cep: input.cep,
        logradouro: input.logradouro,
        numero: input.numero,
        complemento: input.complemento,
        bairro: input.bairro,
        cidade: input.cidade,
        estado: input.estado,
        pais: input.pais || "Brasil",
        ramoAtividade: input.ramoAtividade ? JSON.stringify(input.ramoAtividade) : null,
        logoUrl: input.logoUrl,
        plano: (input.plano || "free") as any,
        subdominio: input.subdominio,
        status: "pendente" as any,
      });
      return tenant;
    }),

    // Obter tenant por ID
    getById: protectedProcedure.input(z.object({ tenantId: z.number() })).query(async ({ input }) => {
      return db.getTenantById(input.tenantId);
    }),

    // Obter tenant por subdomínio
    getBySubdominio: publicProcedure.input(z.object({ subdominio: z.string() })).query(async ({ input }) => {
      return db.getTenantBySubdominio(input.subdominio);
    }),

    // Atualizar tenant
    update: protectedProcedure
      .input(z.object({ tenantId: z.number(), data: tenantCreateSchema.partial() }))
      .mutation(async ({ input }) => {
        await db.updateTenant(input.tenantId, input.data);
        return { success: true };
      }),
  }),

  // ========================================================================
  // DEPARTAMENTOS - Gestão de Departamentos
  // ========================================================================
  departamentos: router({
    // Criar departamento
    create: protectedProcedure.input(departamentoCreateSchema).mutation(async ({ input }) => {
      return db.createDepartamento(input);
    }),

    // Listar departamentos de uma empresa
    listByTenant: protectedProcedure.input(z.object({ tenantId: z.number() })).query(async ({ input }) => {
      return db.getDepartamentosByTenantId(input.tenantId);
    }),
  }),

  // ========================================================================
  // TENANT_USERS - Gestão de Acesso de Usuários a Tenants
  // ========================================================================
  tenantUsers: router({
    // Criar acesso de usuário a tenant
    create: protectedProcedure.input(tenantUserCreateSchema).mutation(async ({ input }) => {
      await db.createTenantUser({
        userId: input.userId,
        tenantId: input.tenantId,
        role: input.role as any,
        status: "ativo" as any,
      });
      return { success: true };
    }),

    // Listar tenants de um usuário
    listByUser: protectedProcedure.input(z.object({ userId: z.number() })).query(async ({ input }) => {
      return db.getTenantUsersByUserId(input.userId);
    }),

    // Listar usuários de um tenant
    listByTenant: protectedProcedure.input(z.object({ tenantId: z.number() })).query(async ({ input }) => {
      return db.getTenantUsersByTenantId(input.tenantId);
    }),
  }),

  // ========================================================================
  // USUARIOS_EMPRESA - Gestão de Usuários
  // ========================================================================
  usuariosEmpresa: router({
    // Criar usuário de empresa
    create: protectedProcedure.input(usuarioEmpresaCreateSchema).mutation(async ({ input }) => {
      return db.createUsuarioEmpresa({
        tenantId: input.tenantId,
        nome: input.nome,
        email: input.email,
        cpf: input.cpf,
        telefone: input.telefone,
        cargo: input.cargo,
        departamentoId: input.departamentoId,
        dataAdmissao: input.dataAdmissao,
        status: "ativo" as any,
      });
    }),

    // Listar usuários de uma empresa
    listByTenant: protectedProcedure.input(z.object({ tenantId: z.number() })).query(async ({ input }) => {
      return db.getUsuariosEmpresaByTenantId(input.tenantId);
    }),

    // Atualizar usuário
    update: protectedProcedure
      .input(z.object({ usuarioId: z.number(), data: usuarioEmpresaCreateSchema.partial() }))
      .mutation(async ({ input }) => {
        await db.updateUsuarioEmpresa(input.usuarioId, input.data);
        return { success: true };
      }),
  }),

  // ========================================================================
  // CLIENTES - Gestão de Clientes
  // ========================================================================
  clientes: router({
    // Criar cliente
    create: protectedProcedure.input(clienteCreateSchema).mutation(async ({ input }) => {
      return db.createCliente(input);
    }),

    // Listar clientes de uma empresa
    listByTenant: protectedProcedure.input(z.object({ tenantId: z.number() })).query(async ({ input }) => {
      return db.getClientesByTenantId(input.tenantId);
    }),

    // Obter cliente por ID
    getById: protectedProcedure.input(z.object({ clienteId: z.number() })).query(async ({ input }) => {
      return db.getClienteById(input.clienteId);
    }),

    // Atualizar cliente
    update: protectedProcedure
      .input(z.object({ clienteId: z.number(), tenantId: z.number(), data: clienteCreateSchema.partial() }))
      .mutation(async ({ input }) => {
        const clienteAnterior = await db.getClienteById(input.clienteId);
        await db.updateCliente(input.clienteId, input.data);
        
        // Registrar em auditoria
        await db.createAuditLog({
          tenantId: input.tenantId,
          usuarioId: undefined,
          acao: "UPDATE" as any,
          tabela: "clientes",
          registroId: input.clienteId,
          valorAnterior: clienteAnterior ? JSON.stringify(clienteAnterior) : null,
          valorNovo: JSON.stringify(input.data),
          descricao: `Cliente atualizado: ${clienteAnterior?.nome}`,
        });
        
        return { success: true };
      }),

    // Deletar cliente (soft delete)
    delete: protectedProcedure
      .input(z.object({ clienteId: z.number(), tenantId: z.number() }))
      .mutation(async ({ input }) => {
        const cliente = await db.getClienteById(input.clienteId);
        await db.updateCliente(input.clienteId, { status: "inativo" as any });
        
        // Registrar em auditoria
        await db.createAuditLog({
          tenantId: input.tenantId,
          usuarioId: undefined,
          acao: "DELETE" as any,
          tabela: "clientes",
          registroId: input.clienteId,
          valorAnterior: cliente ? JSON.stringify(cliente) : null,
          valorNovo: null,
          descricao: `Cliente deletado: ${cliente?.nome}`,
        });
        
        return { success: true };
      }),

    // Obter estatísticas de clientes
    stats: protectedProcedure.input(z.object({ tenantId: z.number() })).query(async ({ input }) => {
      const clientes = await db.getClientesByTenantId(input.tenantId);
      
      return {
        total: clientes.length,
        ativos: clientes.filter(c => c.status === "ativo").length,
        inativos: clientes.filter(c => c.status === "inativo").length,
        bloqueados: clientes.filter(c => c.status === "bloqueado").length,
      };
    }),
  }),

  // ========================================================================
  // PRODUTOS - Gestão de Produtos e Serviços
  // ========================================================================
  produtos: router({
    // Criar produto
    create: protectedProcedure.input(produtoCreateSchema).mutation(async ({ input }) => {
      return db.createProduto({
        tenantId: input.tenantId,
        categoriaId: input.categoriaId,
        nome: input.nome,
        descricao: input.descricao,
        codigo: input.codigo,
        preco: input.preco as any,
        estoque: input.estoque,
        imagemUrl: input.imagemUrl,
        status: "ativo" as any,
      });
    }),

    // Listar produtos de uma empresa
    listByTenant: protectedProcedure.input(z.object({ tenantId: z.number() })).query(async ({ input }) => {
      return db.getProdutosByTenantId(input.tenantId);
    }),

    // Obter produto por ID
    getById: protectedProcedure.input(z.object({ produtoId: z.number() })).query(async ({ input }) => {
      return db.getProdutoById(input.produtoId);
    }),

    // Atualizar produto
    update: protectedProcedure
      .input(z.object({ produtoId: z.number(), tenantId: z.number(), data: produtoCreateSchema.partial() }))
      .mutation(async ({ input }) => {
        const produtoAnterior = await db.getProdutoById(input.produtoId);
        await db.updateProduto(input.produtoId, input.data);

        // Registrar em auditoria
        await db.createAuditLog({
          tenantId: input.tenantId,
          usuarioId: undefined,
          acao: "UPDATE" as any,
          tabela: "produtos",
          registroId: input.produtoId,
          valorAnterior: produtoAnterior ? JSON.stringify(produtoAnterior) : null,
          valorNovo: JSON.stringify(input.data),
          descricao: `Produto atualizado: ${produtoAnterior?.nome}`,
        });

        return { success: true };
      }),

    // Deletar produto (soft delete)
    delete: protectedProcedure
      .input(z.object({ produtoId: z.number(), tenantId: z.number() }))
      .mutation(async ({ input }) => {
        const produto = await db.getProdutoById(input.produtoId);
        await db.updateProduto(input.produtoId, { status: "inativo" as any });

        // Registrar em auditoria
        await db.createAuditLog({
          tenantId: input.tenantId,
          usuarioId: undefined,
          acao: "DELETE" as any,
          tabela: "produtos",
          registroId: input.produtoId,
          valorAnterior: produto ? JSON.stringify(produto) : null,
          valorNovo: null,
          descricao: `Produto deletado: ${produto?.nome}`,
        });

        return { success: true };
      }),

    // Obter estatísticas de estoque
    stats: protectedProcedure.input(z.object({ tenantId: z.number() })).query(async ({ input }) => {
      const produtos = await db.getProdutosByTenantId(input.tenantId);

      const totalEstoque = produtos.reduce((sum, p) => sum + p.estoque, 0);
      const produtosAtivos = produtos.filter(p => p.status === "ativo").length;
      const produtosSemEstoque = produtos.filter(p => p.estoque === 0).length;

      return {
        total: produtos.length,
        ativos: produtosAtivos,
        inativos: produtos.filter(p => p.status === "inativo").length,
        totalEstoque,
        semEstoque: produtosSemEstoque,
        precoMedio: produtos.length > 0 ? (produtos.reduce((sum, p) => sum + parseFloat(p.preco as any), 0) / produtos.length).toFixed(2) : "0.00",
      };
    }),
  }),

  // ========================================================================
  // PEDIDOS - Gestão de Pedidos
  // ========================================================================
  pedidos: router({
    // Criar pedido
    create: protectedProcedure.input(pedidoCreateSchema).mutation(async ({ input }) => {
      return db.createPedido({
        tenantId: input.tenantId,
        clienteId: input.clienteId,
        numero: input.numero,
        data: input.data,
        subtotal: input.subtotal as any,
        desconto: input.desconto as any,
        total: input.total as any,
        status: "rascunho" as any,
      });
    }),

    // Listar pedidos de uma empresa
    listByTenant: protectedProcedure.input(z.object({ tenantId: z.number() })).query(async ({ input }) => {
      return db.getPedidosByTenantId(input.tenantId);
    }),

    // Obter pedido por ID
    getById: protectedProcedure.input(z.object({ pedidoId: z.number() })).query(async ({ input }) => {
      return db.getPedidoById(input.pedidoId);
    }),

    // Atualizar pedido
    update: protectedProcedure
      .input(z.object({ pedidoId: z.number(), tenantId: z.number(), data: pedidoCreateSchema.partial() }))
      .mutation(async ({ input }) => {
        const pedidoAnterior = await db.getPedidoById(input.pedidoId);
        await db.updatePedido(input.pedidoId, input.data);

        // Registrar em auditoria
        await db.createAuditLog({
          tenantId: input.tenantId,
          usuarioId: undefined,
          acao: "UPDATE" as any,
          tabela: "pedidos",
          registroId: input.pedidoId,
          valorAnterior: pedidoAnterior ? JSON.stringify(pedidoAnterior) : null,
          valorNovo: JSON.stringify(input.data),
          descricao: `Pedido atualizado: ${pedidoAnterior?.numero}`,
        });

        return { success: true };
      }),

    // Mudar status do pedido
    changeStatus: protectedProcedure
      .input(z.object({ pedidoId: z.number(), tenantId: z.number(), status: z.enum(["rascunho", "pendente", "confirmado", "enviado", "entregue", "cancelado"]) }))
      .mutation(async ({ input }) => {
        const pedidoAnterior = await db.getPedidoById(input.pedidoId);
        await db.updatePedido(input.pedidoId, { status: input.status as any });

        // Registrar em auditoria
        await db.createAuditLog({
          tenantId: input.tenantId,
          usuarioId: undefined,
          acao: "UPDATE" as any,
          tabela: "pedidos",
          registroId: input.pedidoId,
          valorAnterior: pedidoAnterior ? JSON.stringify(pedidoAnterior) : null,
          valorNovo: JSON.stringify({ status: input.status }),
          descricao: `Status do pedido alterado para: ${input.status}`,
        });

        return { success: true };
      }),

    // Obter estatísticas de pedidos
    stats: protectedProcedure.input(z.object({ tenantId: z.number() })).query(async ({ input }) => {
      const pedidos = await db.getPedidosByTenantId(input.tenantId);

      const totalVendas = pedidos.reduce((sum, p) => sum + parseFloat(p.total as any), 0);
      const totalDesconto = pedidos.reduce((sum, p) => sum + parseFloat(p.desconto as any || "0"), 0);

      return {
        total: pedidos.length,
        rascunho: pedidos.filter(p => p.status === "rascunho").length,
        pendente: pedidos.filter(p => p.status === "pendente").length,
        confirmado: pedidos.filter(p => p.status === "confirmado").length,
        enviado: pedidos.filter(p => p.status === "enviado").length,
        entregue: pedidos.filter(p => p.status === "entregue").length,
        cancelado: pedidos.filter(p => p.status === "cancelado").length,
        totalVendas: totalVendas.toFixed(2),
        totalDesconto: totalDesconto.toFixed(2),
      };
    }),
  }),

  // ========================================================================
  // ORCAMENTOS - Gestão de Orçamentos
  // ========================================================================
  orcamentos: router({
    // Criar orçamento
    create: protectedProcedure.input(pedidoCreateSchema).mutation(async ({ input }) => {
      return db.createOrcamento({
        tenantId: input.tenantId,
        clienteId: input.clienteId,
        numero: input.numero,
        data: input.data,
        dataValidade: new Date(input.data.getTime() + 30 * 24 * 60 * 60 * 1000), // 30 dias
        subtotal: input.subtotal as any,
        desconto: input.desconto as any,
        total: input.total as any,
        status: "rascunho" as any,
      });
    }),

    // Listar orçamentos de uma empresa
    listByTenant: protectedProcedure.input(z.object({ tenantId: z.number() })).query(async ({ input }) => {
      return db.getOrcamentosByTenantId(input.tenantId);
    }),

    // Obter orçamento por ID
    getById: protectedProcedure.input(z.object({ orcamentoId: z.number() })).query(async ({ input }) => {
      return db.getOrcamentoById(input.orcamentoId);
    }),

    // Atualizar orçamento
    update: protectedProcedure
      .input(z.object({ orcamentoId: z.number(), tenantId: z.number(), data: pedidoCreateSchema.partial() }))
      .mutation(async ({ input }) => {
        const orcamentoAnterior = await db.getOrcamentoById(input.orcamentoId);
        await db.updateOrcamento(input.orcamentoId, input.data);

        // Registrar em auditoria
        await db.createAuditLog({
          tenantId: input.tenantId,
          usuarioId: undefined,
          acao: "UPDATE" as any,
          tabela: "orcamentos",
          registroId: input.orcamentoId,
          valorAnterior: orcamentoAnterior ? JSON.stringify(orcamentoAnterior) : null,
          valorNovo: JSON.stringify(input.data),
          descricao: `Orçamento atualizado: ${orcamentoAnterior?.numero}`,
        });

        return { success: true };
      }),

    // Mudar status do orçamento
    changeStatus: protectedProcedure
      .input(z.object({ orcamentoId: z.number(), tenantId: z.number(), status: z.enum(["rascunho", "enviado", "aceito", "rejeitado", "expirado"]) }))
      .mutation(async ({ input }) => {
        const orcamentoAnterior = await db.getOrcamentoById(input.orcamentoId);
        await db.updateOrcamento(input.orcamentoId, { status: input.status as any });

        // Registrar em auditoria
        await db.createAuditLog({
          tenantId: input.tenantId,
          usuarioId: undefined,
          acao: "UPDATE" as any,
          tabela: "orcamentos",
          registroId: input.orcamentoId,
          valorAnterior: orcamentoAnterior ? JSON.stringify(orcamentoAnterior) : null,
          valorNovo: JSON.stringify({ status: input.status }),
          descricao: `Status do orçamento alterado para: ${input.status}`,
        });

        return { success: true };
      }),

    // Obter estatísticas de orçamentos
    stats: protectedProcedure.input(z.object({ tenantId: z.number() })).query(async ({ input }) => {
      const orcamentos = await db.getOrcamentosByTenantId(input.tenantId);

      const totalOrcado = orcamentos.reduce((sum, o) => sum + parseFloat(o.total as any), 0);
      const totalDesconto = orcamentos.reduce((sum, o) => sum + parseFloat(o.desconto as any || "0"), 0);

      return {
        total: orcamentos.length,
        rascunho: orcamentos.filter(o => o.status === "rascunho").length,
        enviado: orcamentos.filter(o => o.status === "enviado").length,
        aceito: orcamentos.filter(o => o.status === "aceito").length,
        rejeitado: orcamentos.filter(o => o.status === "rejeitado").length,
        expirado: orcamentos.filter(o => o.status === "expirado").length,
        totalOrcado: totalOrcado.toFixed(2),
        totalDesconto: totalDesconto.toFixed(2),
      };
    }),
  }),

  // ========================================================================
  // CONTAS_RECEBER - Gestão de Contas a Receber
  // ========================================================================
  contasReceber: router({
    // Listar contas a receber de uma empresa
    listByTenant: protectedProcedure.input(z.object({ tenantId: z.number() })).query(async ({ input }) => {
      return db.getContasReceberByTenantId(input.tenantId);
    }),

    // Atualizar conta a receber
    update: protectedProcedure
      .input(
        z.object({
          contaId: z.number(),
          tenantId: z.number(),
          data: z.object({
            status: z.enum(["pendente", "pago", "atrasado", "cancelado"]).optional(),
            dataPagamento: z.date().optional(),
            valorPago: z.string().optional(),
            juros: z.string().optional(),
            multa: z.string().optional(),
          }),
        })
      )
      .mutation(async ({ input }) => {
        await db.updateContaReceber(input.contaId, input.data as any);
        
        // Registrar em auditoria
        await db.createAuditLog({
          tenantId: input.tenantId,
          usuarioId: undefined,
          acao: "UPDATE" as any,
          tabela: "contas_receber",
          registroId: input.contaId,
          valorAnterior: null,
          valorNovo: JSON.stringify(input.data),
          descricao: `Conta a receber atualizada`,
        });
        
        return { success: true };
      }),

    // Obter estatísticas de contas a receber
    stats: protectedProcedure.input(z.object({ tenantId: z.number() })).query(async ({ input }) => {
      const contas = await db.getContasReceberByTenantId(input.tenantId);
      
      const totalReceber = contas.reduce((sum, c) => sum + parseFloat(c.valor as any), 0);
      const totalRecebido = contas.reduce((sum, c) => sum + parseFloat(c.valorPago as any || "0"), 0);
      const atrasadas = contas.filter(c => c.status === "atrasado").length;
      
      return {
        total: contas.length,
        pendente: contas.filter(c => c.status === "pendente").length,
        pago: contas.filter(c => c.status === "pago").length,
        atrasado: atrasadas,
        cancelado: contas.filter(c => c.status === "cancelado").length,
        totalReceber: totalReceber.toFixed(2),
        totalRecebido: totalRecebido.toFixed(2),
        saldoPendente: (totalReceber - totalRecebido).toFixed(2),
        percentualRecebimento: totalReceber > 0 ? ((totalRecebido / totalReceber) * 100).toFixed(2) : "0.00",
      };
    }),
  }),

  // ========================================================================
  // CONTAS_PAGAR - Gestão de Contas a Pagar
  // ========================================================================
  contasPagar: router({
    // Listar contas a pagar de uma empresa
    listByTenant: protectedProcedure.input(z.object({ tenantId: z.number() })).query(async ({ input }) => {
      return db.getContasPagarByTenantId(input.tenantId);
    }),

    // Atualizar conta a pagar
    update: protectedProcedure
      .input(
        z.object({
          contaId: z.number(),
          tenantId: z.number(),
          data: z.object({
            status: z.enum(["pendente", "pago", "atrasado", "cancelado"]).optional(),
            dataPagamento: z.date().optional(),
            valorPago: z.string().optional(),
            juros: z.string().optional(),
            multa: z.string().optional(),
          }),
        })
      )
      .mutation(async ({ input }) => {
        await db.updateContaPagar(input.contaId, input.data as any);
        
        // Registrar em auditoria
        await db.createAuditLog({
          tenantId: input.tenantId,
          usuarioId: undefined,
          acao: "UPDATE" as any,
          tabela: "contas_pagar",
          registroId: input.contaId,
          valorAnterior: null,
          valorNovo: JSON.stringify(input.data),
          descricao: `Conta a pagar atualizada`,
        });
        
        return { success: true };
      }),

    // Obter estatísticas de contas a pagar
    stats: protectedProcedure.input(z.object({ tenantId: z.number() })).query(async ({ input }) => {
      const contas = await db.getContasPagarByTenantId(input.tenantId);
      
      const totalPagar = contas.reduce((sum, c) => sum + parseFloat(c.valor as any), 0);
      const totalPago = contas.reduce((sum, c) => sum + parseFloat(c.valorPago as any || "0"), 0);
      const atrasadas = contas.filter(c => c.status === "atrasado").length;
      
      return {
        total: contas.length,
        pendente: contas.filter(c => c.status === "pendente").length,
        pago: contas.filter(c => c.status === "pago").length,
        atrasado: atrasadas,
        cancelado: contas.filter(c => c.status === "cancelado").length,
        totalPagar: totalPagar.toFixed(2),
        totalPago: totalPago.toFixed(2),
        saldoPendente: (totalPagar - totalPago).toFixed(2),
        percentualPagamento: totalPagar > 0 ? ((totalPago / totalPagar) * 100).toFixed(2) : "0.00",
      };
    }),
  }),

  // ========================================================================
  // DASHBOARD - Dashboard e Relatórios
  // ========================================================================
  dashboard: router({
    // Obter resumo do dashboard
    summary: protectedProcedure.input(z.object({ tenantId: z.number() })).query(async ({ input }) => {
      const clientes = await db.getClientesByTenantId(input.tenantId);
      const produtos = await db.getProdutosByTenantId(input.tenantId);
      const pedidos = await db.getPedidosByTenantId(input.tenantId);
      const contasReceber = await db.getContasReceberByTenantId(input.tenantId);
      const contasPagar = await db.getContasPagarByTenantId(input.tenantId);

      const totalVendas = pedidos.reduce((sum, p) => sum + parseFloat(p.total as any), 0);
      const totalReceber = contasReceber.reduce((sum, c) => sum + parseFloat(c.valor as any), 0);
      const totalPagar = contasPagar.reduce((sum, c) => sum + parseFloat(c.valor as any), 0);

      return {
        clientes: { total: clientes.length, ativos: clientes.filter(c => c.status === "ativo").length },
        produtos: { total: produtos.length, ativos: produtos.filter(p => p.status === "ativo").length },
        pedidos: { total: pedidos.length, confirmados: pedidos.filter(p => p.status === "confirmado").length },
        vendas: totalVendas.toFixed(2),
        receber: totalReceber.toFixed(2),
        pagar: totalPagar.toFixed(2),
        saldoLiquido: (totalReceber - totalPagar).toFixed(2),
      };
    }),

    // Obter dados para gráfico de vendas por período
    vendasPorPeriodo: protectedProcedure
      .input(z.object({ tenantId: z.number(), periodo: z.enum(["dia", "semana", "mes", "ano"]) }))
      .query(async ({ input }) => {
        const pedidos = await db.getPedidosByTenantId(input.tenantId);
        const agrupado: Record<string, number> = {};

        pedidos.forEach((p) => {
          const data = new Date(p.data);
          let chave = "";
          if (input.periodo === "dia") chave = data.toISOString().split("T")[0];
          else if (input.periodo === "semana") chave = `Semana ${Math.ceil(data.getDate() / 7)}`;
          else if (input.periodo === "mes") chave = `${data.getMonth() + 1}/${data.getFullYear()}`;
          else chave = `${data.getFullYear()}`;

          agrupado[chave] = (agrupado[chave] || 0) + parseFloat(p.total as any);
        });

        return Object.entries(agrupado).map(([periodo, total]) => ({ periodo, total: total.toFixed(2) }));
      }),

    // Obter top 10 clientes por vendas
    topClientes: protectedProcedure.input(z.object({ tenantId: z.number() })).query(async ({ input }) => {
      const pedidos = await db.getPedidosByTenantId(input.tenantId);
      const agrupado: Record<number, { nome: string; total: number }> = {};

      for (const p of pedidos) {
        const cliente = await db.getClienteById(p.clienteId);
        if (!agrupado[p.clienteId]) {
          agrupado[p.clienteId] = { nome: cliente?.nome || "Desconhecido", total: 0 };
        }
        agrupado[p.clienteId].total += parseFloat(p.total as any);
      }

      return Object.values(agrupado)
        .sort((a, b) => b.total - a.total)
        .slice(0, 10)
        .map((c) => ({ ...c, total: c.total.toFixed(2) }));
    }),
  }),

  // ========================================================================
  // CONFIGURACOES - Configurações do Tenant
  // ========================================================================
  configuracoes: router({
    // Obter configurações do tenant
    get: protectedProcedure.input(z.object({ tenantId: z.number() })).query(async ({ input }) => {
      return db.getTenantById(input.tenantId);
    }),

    // Atualizar configurações do tenant
    update: protectedProcedure
      .input(
        z.object({
          tenantId: z.number(),
          data: z.object({
            nomeFantasia: z.string().optional(),
            email: z.string().email().optional(),
            telefone: z.string().optional(),
            logoUrl: z.string().optional(),
            plano: z.enum(["free", "starter", "pro", "enterprise"]).optional(),
          }),
        })
      )
      .mutation(async ({ input }) => {
        await db.updateTenant(input.tenantId, input.data as any);
        return { success: true };
      }),
  }),
});

export type AppRouter = typeof appRouter;
