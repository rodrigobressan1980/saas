# EmpresaPro - Guia de Deployment

## 📋 Índice

1. [Deployment no Vercel](#deployment-no-vercel)
2. [Deployment no Railway](#deployment-no-railway)
3. [Deployment no Render](#deployment-no-render)
4. [Deployment no AWS](#deployment-no-aws)
5. [Deployment no Google Cloud](#deployment-no-google-cloud)
6. [Deployment no DigitalOcean](#deployment-no-digitalocean)
7. [Configuração de Domínio](#configuração-de-domínio)
8. [SSL/HTTPS](#sslhttps)
9. [Backups e Recuperação](#backups-e-recuperação)
10. [Monitoramento](#monitoramento)

---

## Deployment no Vercel

### Frontend

**Passo 1: Conectar Repositório**

1. Ir para https://vercel.com
2. Clicar em "New Project"
3. Selecionar repositório GitHub
4. Selecionar branch `main`

**Passo 2: Configurar Variáveis de Ambiente**

```
NEXT_PUBLIC_API_URL=https://api.seu-dominio.com
NEXT_PUBLIC_APP_NAME=EmpresaPro
```

**Passo 3: Deploy**

```bash
# Vercel detecta automaticamente
git push origin main
```

**Passo 4: Configurar Domínio**

1. Em Vercel Dashboard → Settings → Domains
2. Adicionar domínio customizado
3. Configurar DNS records

### Backend (Não recomendado no Vercel - use Railway ou Render)

---

## Deployment no Railway

### Setup Inicial

**Passo 1: Criar Conta**

1. Ir para https://railway.app
2. Fazer login com GitHub
3. Criar novo projeto

**Passo 2: Adicionar PostgreSQL**

```bash
# Na dashboard do Railway
1. Clicar em "Add Service"
2. Selecionar "PostgreSQL"
3. Configurar credenciais
```

**Passo 3: Configurar Backend**

```bash
# Na dashboard do Railway
1. Clicar em "Add Service"
2. Selecionar "GitHub Repo"
3. Selecionar seu repositório
4. Configurar build command: pnpm install && pnpm build
5. Configurar start command: pnpm start
6. Adicionar variáveis de ambiente
```

**Variáveis de Ambiente:**

```env
DATABASE_URL=postgresql://user:password@host:port/database
JWT_SECRET=sua-chave-secreta
PORT=3000
NODE_ENV=production
ALLOWED_ORIGINS=https://seu-frontend.vercel.app,https://seu-dominio.com
```

**Passo 4: Deploy**

```bash
git push origin main
# Railway faz deploy automático
```

---

## Deployment no Render

### Setup Inicial

**Passo 1: Criar Conta**

1. Ir para https://render.com
2. Fazer login com GitHub
3. Criar novo projeto

**Passo 2: Adicionar PostgreSQL**

```bash
# Na dashboard do Render
1. Clicar em "New +"
2. Selecionar "PostgreSQL"
3. Configurar nome e região
4. Criar banco de dados
```

**Passo 3: Configurar Backend**

```bash
# Na dashboard do Render
1. Clicar em "New +"
2. Selecionar "Web Service"
3. Conectar repositório GitHub
4. Configurar:
   - Name: empresapro-api
   - Environment: Node
   - Build Command: pnpm install && pnpm build
   - Start Command: pnpm start
   - Region: São Paulo (Brazil)
```

**Passo 4: Adicionar Variáveis de Ambiente**

```env
DATABASE_URL=postgresql://user:password@host:port/database
JWT_SECRET=sua-chave-secreta
PORT=3000
NODE_ENV=production
ALLOWED_ORIGINS=https://seu-frontend.vercel.app
```

**Passo 5: Deploy**

```bash
git push origin main
# Render faz deploy automático
```

---

## Deployment no AWS

### Usando AWS Elastic Container Service (ECS)

**Passo 1: Criar Cluster ECS**

```bash
# Via AWS CLI
aws ecs create-cluster --cluster-name empresapro

# Ou via Console AWS
1. Ir para ECS
2. Clicar em "Create Cluster"
3. Selecionar "EC2"
4. Configurar instâncias
```

**Passo 2: Criar Task Definition**

```bash
# Arquivo: task-definition.json
{
  "family": "empresapro-api",
  "networkMode": "bridge",
  "containerDefinitions": [
    {
      "name": "empresapro-api",
      "image": "seu-usuario/empresapro-backend:latest",
      "memory": 512,
      "cpu": 256,
      "essential": true,
      "portMappings": [
        {
          "containerPort": 3000,
          "hostPort": 3000,
          "protocol": "tcp"
        }
      ],
      "environment": [
        {
          "name": "DATABASE_URL",
          "value": "postgresql://user:password@host:5432/db"
        },
        {
          "name": "JWT_SECRET",
          "value": "sua-chave-secreta"
        }
      ]
    }
  ]
}

# Registrar task definition
aws ecs register-task-definition --cli-input-json file://task-definition.json
```

**Passo 3: Criar Serviço**

```bash
aws ecs create-service \
  --cluster empresapro \
  --service-name empresapro-api \
  --task-definition empresapro-api \
  --desired-count 2 \
  --launch-type EC2
```

**Passo 4: Configurar Load Balancer**

```bash
# Criar Application Load Balancer
aws elbv2 create-load-balancer \
  --name empresapro-alb \
  --subnets subnet-12345678 subnet-87654321 \
  --security-groups sg-12345678 \
  --scheme internet-facing \
  --type application
```

**Passo 5: Configurar RDS para PostgreSQL**

```bash
aws rds create-db-instance \
  --db-instance-identifier empresapro-db \
  --db-instance-class db.t3.micro \
  --engine postgres \
  --master-username empresapro \
  --master-user-password sua-senha-segura \
  --allocated-storage 20
```

---

## Deployment no Google Cloud

### Usando Google Cloud Run

**Passo 1: Criar Projeto**

```bash
gcloud projects create empresapro
gcloud config set project empresapro
```

**Passo 2: Habilitar APIs**

```bash
gcloud services enable run.googleapis.com
gcloud services enable sql-component.googleapis.com
gcloud services enable sqladmin.googleapis.com
```

**Passo 3: Criar Cloud SQL (PostgreSQL)**

```bash
gcloud sql instances create empresapro-db \
  --database-version POSTGRES_15 \
  --tier db-f1-micro \
  --region us-central1

# Criar banco de dados
gcloud sql databases create empresapro \
  --instance=empresapro-db

# Criar usuário
gcloud sql users create empresapro \
  --instance=empresapro-db \
  --password=sua-senha-segura
```

**Passo 4: Build e Deploy no Cloud Run**

```bash
# Build da imagem
gcloud builds submit --tag gcr.io/empresapro/api

# Deploy no Cloud Run
gcloud run deploy empresapro-api \
  --image gcr.io/empresapro/api \
  --platform managed \
  --region us-central1 \
  --memory 512Mi \
  --cpu 1 \
  --set-env-vars DATABASE_URL=postgresql://user:pass@host/db,JWT_SECRET=sua-chave
```

**Passo 5: Configurar Domínio**

```bash
# Mapear domínio customizado
gcloud run domain-mappings create \
  --service=empresapro-api \
  --domain=api.seu-dominio.com
```

---

## Deployment no DigitalOcean

### Usando DigitalOcean App Platform

**Passo 1: Criar Conta**

1. Ir para https://www.digitalocean.com
2. Criar conta e fazer login
3. Ir para "Apps" → "Create App"

**Passo 2: Conectar Repositório GitHub**

1. Selecionar "GitHub"
2. Autorizar acesso
3. Selecionar repositório
4. Selecionar branch `main`

**Passo 3: Configurar Serviços**

**Backend:**
```yaml
name: empresapro-api
services:
  - name: api
    github:
      repo: seu-usuario/empresapro
      branch: main
    build_command: pnpm install && pnpm build
    run_command: pnpm start
    http_port: 3000
    envs:
      - key: DATABASE_URL
        value: postgresql://user:pass@host/db
      - key: JWT_SECRET
        value: sua-chave-secreta
    health_check:
      http_path: /health
```

**Database (PostgreSQL):**
```yaml
databases:
  - name: empresapro-db
    engine: PG
    version: "15"
    production: true
```

**Passo 4: Deploy**

```bash
# DigitalOcean detecta automaticamente
git push origin main
```

---

## Configuração de Domínio

### Registrar Domínio

1. Ir para registrador (GoDaddy, Namecheap, etc)
2. Registrar domínio `seu-dominio.com`
3. Acessar configurações de DNS

### Configurar DNS Records

**Para Frontend (Vercel):**

```
Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

**Para Backend (Railway/Render):**

```
Type: CNAME
Name: api
Value: seu-servico.railway.app (ou seu-servico.onrender.com)
```

**Para Email (opcional):**

```
Type: MX
Priority: 10
Value: mail.seu-dominio.com
```

---

## SSL/HTTPS

### Vercel

SSL é automático e gratuito no Vercel.

### Railway/Render

SSL é automático para domínios customizados.

### AWS/Google Cloud

```bash
# Usar AWS Certificate Manager (ACM)
aws acm request-certificate \
  --domain-name seu-dominio.com \
  --validation-method DNS

# Ou usar Let's Encrypt com Certbot
sudo certbot certonly --standalone -d seu-dominio.com
```

---

## Backups e Recuperação

### Backup Automático do PostgreSQL

**No Railway/Render:**
- Backups automáticos diários
- Retenção de 7-30 dias
- Restauração via dashboard

**No AWS RDS:**

```bash
# Criar snapshot manual
aws rds create-db-snapshot \
  --db-instance-identifier empresapro-db \
  --db-snapshot-identifier empresapro-backup-2024-01-15

# Restaurar de snapshot
aws rds restore-db-instance-from-db-snapshot \
  --db-instance-identifier empresapro-db-restored \
  --db-snapshot-identifier empresapro-backup-2024-01-15
```

**No Google Cloud SQL:**

```bash
# Criar backup
gcloud sql backups create \
  --instance=empresapro-db

# Listar backups
gcloud sql backups list --instance=empresapro-db

# Restaurar backup
gcloud sql backups restore BACKUP_ID \
  --instance=empresapro-db
```

### Backup Manual do Banco

```bash
# Fazer dump
pg_dump -U empresapro -h localhost empresapro > backup.sql

# Comprimir
gzip backup.sql

# Fazer upload para S3
aws s3 cp backup.sql.gz s3://seu-bucket/backups/
```

---

## Monitoramento

### Logs

**Vercel:**
```bash
# Via CLI
vercel logs
```

**Railway:**
```bash
# Via dashboard
1. Ir para Logs
2. Filtrar por serviço
3. Buscar por mensagens
```

**Google Cloud:**
```bash
# Via CLI
gcloud logging read "resource.type=cloud_run_revision" --limit 50

# Via Console
Cloud Logging → Logs Explorer
```

### Métricas

**Monitorar:**
- CPU usage
- Memory usage
- Request latency
- Error rate
- Database connections

**Ferramentas:**
- Datadog
- New Relic
- CloudWatch (AWS)
- Cloud Monitoring (Google Cloud)

### Alertas

**Configurar alertas para:**
- Erro rate > 5%
- Latência > 2s
- CPU > 80%
- Memory > 90%
- Database connections > 80%

---

## Checklist de Deployment

- [ ] Variáveis de ambiente configuradas
- [ ] Banco de dados criado e migrado
- [ ] SSL/HTTPS ativo
- [ ] Domínio configurado
- [ ] Backups automáticos ativados
- [ ] Logs configurados
- [ ] Alertas configurados
- [ ] Health checks funcionando
- [ ] Rate limiting ativo
- [ ] CORS configurado
- [ ] Testes executados
- [ ] Performance testada
- [ ] Segurança verificada

---

## Troubleshooting

### Erro: "Database connection refused"

```bash
# Verificar connection string
echo $DATABASE_URL

# Testar conexão
psql $DATABASE_URL -c "SELECT 1"

# Verificar firewall
# Adicionar IP do serviço à whitelist do banco
```

### Erro: "Port already in use"

```bash
# Mudar porta em .env
PORT=3001
```

### Erro: "CORS policy"

```bash
# Verificar ALLOWED_ORIGINS em .env
ALLOWED_ORIGINS=https://seu-frontend.vercel.app,https://seu-dominio.com
```

### Erro: "Out of memory"

```bash
# Aumentar memória alocada
# No Railway/Render: aumentar via dashboard
# No AWS: aumentar instance size
```

---

**Versão:** 1.0.0
**Última Atualização:** Junho 2026
