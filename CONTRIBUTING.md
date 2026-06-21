# Contribuindo para o EmpresaPro

Obrigado por considerar contribuir para o EmpresaPro! Este documento fornece diretrizes e instruções para contribuir.

## 📋 Índice

1. [Código de Conduta](#código-de-conduta)
2. [Como Começar](#como-começar)
3. [Processo de Contribuição](#processo-de-contribuição)
4. [Padrões de Código](#padrões-de-código)
5. [Commit Messages](#commit-messages)
6. [Pull Requests](#pull-requests)

---

## Código de Conduta

Este projeto e todos os participantes estão sujeitos ao nosso Código de Conduta. Ao participar, você concorda em cumprir seus termos.

### Nossa Promessa

Nos comprometemos a fornecer um ambiente acolhedor e inspirador para todos.

### Nossos Padrões

Exemplos de comportamento que contribuem para criar um ambiente positivo incluem:

- Usar linguagem acolhedora e inclusiva
- Ser respeitoso com pontos de vista e experiências diferentes
- Aceitar críticas construtivas graciosamente
- Focar no que é melhor para a comunidade
- Mostrar empatia com outros membros da comunidade

---

## Como Começar

### 1. Fork o Repositório

Clicar em "Fork" no GitHub para criar uma cópia do repositório em sua conta.

### 2. Clonar Repositório Local

```bash
git clone https://github.com/seu-usuario/empresapro.git
cd empresapro
```

### 3. Criar Branch

```bash
# Criar branch para sua feature
git checkout -b feature/sua-feature

# Ou para bugfix
git checkout -b fix/seu-bug
```

### 4. Instalar Dependências

```bash
# Backend
cd backend
pnpm install

# Frontend
cd frontend
pnpm install
```

---

## Processo de Contribuição

### 1. Fazer Mudanças

Editar arquivos, testar mudanças e verificar linting.

### 2. Commit

```bash
# Adicionar mudanças
git add .

# Fazer commit com mensagem descritiva
git commit -m "feat: adicionar nova funcionalidade"
```

### 3. Push

```bash
# Fazer push para seu fork
git push origin feature/sua-feature
```

### 4. Abrir Pull Request

1. Ir para https://github.com/seu-usuario/empresapro
2. Clicar em "Compare & pull request"
3. Descrever suas mudanças
4. Clicar em "Create pull request"

---

## Padrões de Código

### TypeScript

```typescript
// ✅ Bom
interface User {
  id: number;
  email: string;
  nome: string;
}

const createUser = async (data: User): Promise<User> => {
  // implementação
};

// ❌ Ruim
const createUser = async (data: any): Promise<any> => {
  // implementação
};
```

### React/Next.js

```typescript
// ✅ Bom
export default function MyComponent() {
  const [state, setState] = useState(0);
  
  return (
    <div className="p-4">
      <h1>Título</h1>
    </div>
  );
}

// ❌ Ruim
export default function MyComponent() {
  return (
    <div style={{ padding: '16px' }}>
      <h1>Título</h1>
    </div>
  );
}
```

### Naming Conventions

- **Variáveis:** camelCase
- **Constantes:** UPPER_SNAKE_CASE
- **Classes:** PascalCase
- **Arquivos:** kebab-case (exceto componentes React: PascalCase)

### Linting

```bash
# Backend
cd backend
pnpm lint

# Frontend
cd frontend
pnpm lint
```

---

## Commit Messages

Usar o padrão Conventional Commits:

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types

- `feat:` Nova funcionalidade
- `fix:` Correção de bug
- `docs:` Mudanças na documentação
- `style:` Formatação, sem mudanças de lógica
- `refactor:` Refatoração de código
- `perf:` Melhorias de performance
- `test:` Adição ou modificação de testes
- `chore:` Mudanças em dependências, build, etc

### Exemplos

```bash
# Boa
git commit -m "feat(clientes): adicionar busca por email"
git commit -m "fix(pedidos): corrigir cálculo de total"
git commit -m "docs: atualizar README"

# Ruim
git commit -m "mudanças"
git commit -m "fix bug"
git commit -m "WIP"
```

---

## Pull Requests

### Checklist Antes de Submeter

- [ ] Código segue os padrões do projeto
- [ ] Testes foram adicionados/atualizados
- [ ] Documentação foi atualizada
- [ ] Commit messages são descritivas
- [ ] Sem conflitos com a branch main
- [ ] Sem console.log ou código de debug

### Descrição do PR

```markdown
## Descrição

Breve descrição do que foi mudado.

## Tipo de Mudança

- [ ] Bug fix
- [ ] Nova funcionalidade
- [ ] Breaking change
- [ ] Documentação

## Como Testar

Passos para testar as mudanças:
1. ...
2. ...

## Screenshots (se aplicável)

[Adicionar screenshots]

## Checklist

- [ ] Meu código segue os padrões do projeto
- [ ] Executei linting localmente
- [ ] Adicionei testes
- [ ] Atualizei a documentação
```

---

## Áreas de Contribuição

### 🐛 Bugs

Se encontrar um bug:

1. Verificar se já foi reportado
2. Abrir uma issue com:
   - Descrição clara do bug
   - Passos para reproduzir
   - Comportamento esperado
   - Comportamento atual
   - Screenshots (se aplicável)

### ✨ Features

Para sugerir uma nova funcionalidade:

1. Abrir uma issue com:
   - Descrição da feature
   - Casos de uso
   - Possível implementação

2. Aguardar feedback antes de começar

### 📚 Documentação

Melhorias na documentação são sempre bem-vindas:

1. Corrigir erros de digitação
2. Adicionar exemplos
3. Melhorar clareza
4. Traduzir para outros idiomas

---

## Perguntas?

- 📧 Email: dev@empresapro.com
- 💬 Discussões: https://github.com/seu-usuario/empresapro/discussions
- 📚 Docs: https://docs.empresapro.com

---

**Obrigado por contribuir! 🎉**
