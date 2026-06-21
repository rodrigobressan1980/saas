CREATE TABLE `auditoria` (
	`id` int AUTO_INCREMENT NOT NULL,
	`tenantId` int NOT NULL,
	`usuarioId` int,
	`acao` varchar(50) NOT NULL,
	`tabela` varchar(50) NOT NULL,
	`registroId` int,
	`valorAnterior` json,
	`valorNovo` json,
	`descricao` text,
	`ipAddress` varchar(45),
	`userAgent` varchar(500),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `auditoria_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `categorias_produto` (
	`id` int AUTO_INCREMENT NOT NULL,
	`tenantId` int NOT NULL,
	`nome` varchar(100) NOT NULL,
	`descricao` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `categorias_produto_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `clientes` (
	`id` int AUTO_INCREMENT NOT NULL,
	`tenantId` int NOT NULL,
	`nome` varchar(150) NOT NULL,
	`email` varchar(320),
	`cpfCnpj` varchar(14),
	`telefone` varchar(20),
	`cep` varchar(8),
	`logradouro` varchar(255),
	`numero` varchar(10),
	`complemento` varchar(255),
	`bairro` varchar(100),
	`cidade` varchar(100),
	`estado` varchar(2),
	`status` enum('ativo','inativo','bloqueado') NOT NULL DEFAULT 'ativo',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `clientes_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `contas_pagar` (
	`id` int AUTO_INCREMENT NOT NULL,
	`tenantId` int NOT NULL,
	`numero` varchar(50) NOT NULL,
	`fornecedor` varchar(150) NOT NULL,
	`dataEmissao` date NOT NULL,
	`dataVencimento` date NOT NULL,
	`dataPagamento` date,
	`valor` decimal(10,2) NOT NULL,
	`juros` decimal(10,2) DEFAULT '0',
	`multa` decimal(10,2) DEFAULT '0',
	`valorPago` decimal(10,2) DEFAULT '0',
	`status` enum('pendente','pago','atrasado','cancelado') NOT NULL DEFAULT 'pendente',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `contas_pagar_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `contas_receber` (
	`id` int AUTO_INCREMENT NOT NULL,
	`tenantId` int NOT NULL,
	`pedidoId` int,
	`clienteId` int NOT NULL,
	`numero` varchar(50) NOT NULL,
	`dataEmissao` date NOT NULL,
	`dataVencimento` date NOT NULL,
	`dataPagamento` date,
	`valor` decimal(10,2) NOT NULL,
	`juros` decimal(10,2) DEFAULT '0',
	`multa` decimal(10,2) DEFAULT '0',
	`valorPago` decimal(10,2) DEFAULT '0',
	`status` enum('pendente','pago','atrasado','cancelado') NOT NULL DEFAULT 'pendente',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `contas_receber_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `departamentos` (
	`id` int AUTO_INCREMENT NOT NULL,
	`tenantId` int NOT NULL,
	`nome` varchar(100) NOT NULL,
	`descricao` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `departamentos_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `itens_orcamento` (
	`id` int AUTO_INCREMENT NOT NULL,
	`orcamentoId` int NOT NULL,
	`produtoId` int NOT NULL,
	`quantidade` int NOT NULL,
	`precoUnitario` decimal(10,2) NOT NULL,
	`desconto` decimal(10,2) DEFAULT '0',
	`total` decimal(10,2) NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `itens_orcamento_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `itens_pedido` (
	`id` int AUTO_INCREMENT NOT NULL,
	`pedidoId` int NOT NULL,
	`produtoId` int NOT NULL,
	`quantidade` int NOT NULL,
	`precoUnitario` decimal(10,2) NOT NULL,
	`desconto` decimal(10,2) DEFAULT '0',
	`total` decimal(10,2) NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `itens_pedido_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `orcamentos` (
	`id` int AUTO_INCREMENT NOT NULL,
	`tenantId` int NOT NULL,
	`clienteId` int NOT NULL,
	`numero` varchar(50) NOT NULL,
	`data` date NOT NULL,
	`dataValidade` date,
	`subtotal` decimal(10,2) NOT NULL,
	`desconto` decimal(10,2) DEFAULT '0',
	`total` decimal(10,2) NOT NULL,
	`status` enum('rascunho','enviado','aceito','rejeitado','expirado') NOT NULL DEFAULT 'rascunho',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `orcamentos_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `pedidos` (
	`id` int AUTO_INCREMENT NOT NULL,
	`tenantId` int NOT NULL,
	`clienteId` int NOT NULL,
	`numero` varchar(50) NOT NULL,
	`data` date NOT NULL,
	`subtotal` decimal(10,2) NOT NULL,
	`desconto` decimal(10,2) DEFAULT '0',
	`total` decimal(10,2) NOT NULL,
	`status` enum('rascunho','pendente','confirmado','enviado','entregue','cancelado') NOT NULL DEFAULT 'rascunho',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `pedidos_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `produtos` (
	`id` int AUTO_INCREMENT NOT NULL,
	`tenantId` int NOT NULL,
	`categoriaId` int,
	`nome` varchar(150) NOT NULL,
	`descricao` text,
	`codigo` varchar(50) NOT NULL,
	`preco` decimal(10,2) NOT NULL,
	`estoque` int NOT NULL DEFAULT 0,
	`imagemUrl` varchar(500),
	`status` enum('ativo','inativo') NOT NULL DEFAULT 'ativo',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `produtos_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `tenant_users` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`tenantId` int NOT NULL,
	`role` enum('admin','gerente','vendedor','operacional','financeiro','viewer') NOT NULL DEFAULT 'viewer',
	`status` enum('ativo','inativo','bloqueado','aguardando_confirmacao') NOT NULL DEFAULT 'ativo',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `tenant_users_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `tenants` (
	`id` int AUTO_INCREMENT NOT NULL,
	`razaoSocial` varchar(150) NOT NULL,
	`nomeFantasia` varchar(100) NOT NULL,
	`cnpj` varchar(14) NOT NULL,
	`email` varchar(320) NOT NULL,
	`telefone` varchar(20),
	`cep` varchar(8),
	`logradouro` varchar(255),
	`numero` varchar(10),
	`complemento` varchar(255),
	`bairro` varchar(100),
	`cidade` varchar(100),
	`estado` varchar(2),
	`pais` varchar(100) DEFAULT 'Brasil',
	`ramoAtividade` json,
	`logoUrl` varchar(500),
	`plano` enum('free','starter','pro','enterprise') NOT NULL DEFAULT 'free',
	`subdominio` varchar(50) NOT NULL,
	`status` enum('pendente','ativo','suspenso','cancelado') NOT NULL DEFAULT 'pendente',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `tenants_id` PRIMARY KEY(`id`),
	CONSTRAINT `tenants_cnpj_unique` UNIQUE(`cnpj`),
	CONSTRAINT `tenants_subdominio_unique` UNIQUE(`subdominio`)
);
--> statement-breakpoint
CREATE TABLE `usuarios_empresa` (
	`id` int AUTO_INCREMENT NOT NULL,
	`tenantId` int NOT NULL,
	`userId` int,
	`nome` varchar(150) NOT NULL,
	`email` varchar(320) NOT NULL,
	`cpf` varchar(11) NOT NULL,
	`telefone` varchar(20),
	`fotoUrl` varchar(500),
	`cargo` varchar(100),
	`departamentoId` int,
	`dataAdmissao` date,
	`status` enum('ativo','inativo','bloqueado','aguardando_confirmacao') NOT NULL DEFAULT 'ativo',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `usuarios_empresa_id` PRIMARY KEY(`id`)
);
